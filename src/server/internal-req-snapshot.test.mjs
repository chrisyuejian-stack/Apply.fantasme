import test from 'node:test';
import assert from 'node:assert/strict';
import { createWorkerHarness, extractCookie } from '../../tests/regression/helpers.mjs';

const VALID_TOKEN = 'test-internal-req-snapshot-token-2026-abcdef1234567890';

async function setupHarness(extraEnv = { REQ_API_TOKEN: VALID_TOKEN }) {
  const h = await createWorkerHarness(extraEnv);
  const setupRes = await h.call('/api/setup', {
    method: 'POST',
    body: {
      setupKey: h.env.APPLY_SETUP_KEY,
      name: 'Synthetic Supervisor',
      username: 'sup',
      password: 'Supervisor2026',
      demo: false,
    },
  });
  assert.equal(setupRes.status, 200, setupRes.text);
  h.sup = extractCookie(setupRes.headers);
  return h;
}

test('internal req-snapshot rejects unconfigured token, missing/bad auth, and non-GET methods', async () => {
  for (const badEnv of [{}, { REQ_API_TOKEN: '' }, { REQ_API_TOKEN: '   ' }]) {
    const h = await setupHarness(badEnv);
    try {
      const res = await h.call('/api/internal/req-snapshot', {
        method: 'GET',
        headers: { Authorization: `Bearer ${VALID_TOKEN}`, 'X-FQ': null, Origin: null },
      });
      assert.equal(res.status, 401);
      assert.equal(res.data?.error, 'Unauthorized');
      assert.equal(res.headers.get('access-control-allow-origin'), null);
      assert.equal(res.headers.get('cache-control'), 'no-store');
    } finally {
      h.db.close();
    }
  }

  const h = await setupHarness();
  try {
    const badHeaders = [
      {},
      { Authorization: '' },
      { Authorization: 'Basic ' + Buffer.from('a:b').toString('base64') },
      { Authorization: 'Bearer ' },
      { Authorization: 'Bearer wrong-token' },
      { Authorization: `Bearer ${VALID_TOKEN.slice(0, -1)}x` },
      { Authorization: `Bearer ${VALID_TOKEN} extra` },
    ];
    for (const extra of badHeaders) {
      const res = await h.call('/api/internal/req-snapshot', {
        method: 'GET',
        headers: { 'X-FQ': null, Origin: null, ...extra },
      });
      assert.equal(res.status, 401, `expected 401 for ${JSON.stringify(extra)}`);
      assert.equal(res.data?.error, 'Unauthorized');
      assert.equal(res.headers.get('access-control-allow-origin'), null);
    }

    for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']) {
      const res = await h.call('/api/internal/req-snapshot', {
        method,
        headers: { Authorization: `Bearer ${VALID_TOKEN}`, 'X-FQ': null, Origin: null },
      });
      assert.equal(res.status, 405, `expected 405 for ${method}`);
      assert.equal(res.headers.get('allow'), 'GET');
      assert.equal(res.headers.get('access-control-allow-origin'), null);
    }
  } finally {
    h.db.close();
  }
});

test('internal req-snapshot returns strict req-provider protocol with zero student privacy data', async () => {
  const h = await setupHarness();
  try {
    // Seed synthetic private student, application, DIY account, and staff note/updatedBy
    const privateSentinel = 'PRIVATE_STUDENT_SECRET_NAME_998877';
    const staffSentinel = 'INTERNAL_STAFF_USERNAME_SECRET';
    await h.call('/api/t/students/stu-privacy-1', {
      method: 'PUT',
      cookie: h.sup,
      body: { id: 'stu-privacy-1', name: privateSentinel, phone: '13800138000', email: 'secret@student.test' },
    });
    await h.call('/api/diy/register', {
      method: 'POST',
      body: { phone: '13911112222', name: 'PRIVATE_DIY_USER_8877', password: 'DiyPassword2026', agree: true },
    });

    // Inject orphan school blob and staff updatedBy / internal metadata in head
    const head = JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);
    head._assetRevision = 'internal-rev-secret';
    head._schoolRevs = { rcm: 'abc123' };
    head.schools[0].updatedBy = staffSentinel;
    h.db.raw.prepare("UPDATE meta SET value=? WHERE key='reqdb:head'").run(JSON.stringify(head));
    h.db.raw.prepare("INSERT OR REPLACE INTO meta(key,value) VALUES('reqdb:school:orphan-deleted', ?)").run(
      JSON.stringify([{ id: 'orphan-rec-1', school: 'orphan-deleted', zh: 'SHOULD_NOT_APPEAR' }])
    );

    const res = await h.call('/api/internal/req-snapshot', {
      method: 'GET',
      headers: { Authorization: `Bearer ${VALID_TOKEN}`, 'X-FQ': null, Origin: null },
    });
    assert.equal(res.status, 200, res.text);
    assert.equal(res.headers.get('cache-control'), 'private, max-age=60');
    assert.equal(res.headers.get('access-control-allow-origin'), null);
    assert.equal(res.headers.get('set-cookie'), null);

    // Privacy & isolation assertions
    assert.equal(res.text.includes(privateSentinel), false);
    assert.equal(res.text.includes('PRIVATE_DIY_USER_8877'), false);
    assert.equal(res.text.includes('13800138000'), false);
    assert.equal(res.text.includes('13911112222'), false);
    assert.equal(res.text.includes(staffSentinel), false);
    assert.equal(res.text.includes('internal-rev-secret'), false);
    assert.equal(res.text.includes('SHOULD_NOT_APPEAR'), false);

    // Protocol shape assertions
    const snap = res.data;
    assert.match(snap.exportedAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
    for (const key of ['levels', 'countries', 'groups', 'majors', 'cats', 'stages']) {
      assert.ok(Array.isArray(snap.taxonomy[key]), `taxonomy.${key} must be array`);
    }
    assert.equal(snap.schools.length, 15);
    assert.equal(snap.records.length, 240);

    const schoolIds = new Set(snap.schools.map(s => s.id));
    for (const s of snap.schools) {
      assert.equal(typeof s.id, 'string');
      assert.equal(typeof s.zh, 'string');
      assert.equal(typeof s.en, 'string');
      assert.equal(typeof s.abbr, 'string');
      assert.equal(typeof s.country, 'string');
      assert.equal(typeof s.city_zh, 'string');
      assert.equal(typeof s.city_en, 'string');
      assert.match(s.web, /^https:\/\//);
      assert.equal(typeof s.order, 'number');
      assert.equal(typeof s.cycle, 'string');
      for (const mapKey of ['offers', 'related', 'pending', 'none']) {
        assert.ok(Array.isArray(s[mapKey].UG), `${s.id}.${mapKey}.UG must be array`);
        assert.ok(Array.isArray(s[mapKey].PG), `${s.id}.${mapKey}.PG must be array`);
      }
      assert.equal(typeof s.notOffered, 'object');
      assert.ok(Array.isArray(s.programmeCoverage));
      assert.ok(Array.isArray(s.deadlines));
      assert.equal(s.recordCount, undefined);
      assert.equal(s.updatedBy, undefined);
      for (const dl of s.deadlines) {
        assert.equal(typeof dl.d, 'string');
        assert.ok(['UG', 'PG', 'ALL'].includes(dl.lv));
        assert.ok(Array.isArray(dl.k) && dl.k.length >= 1);
        for (const k of dl.k) assert.ok(['app', 'pre', 'rec', 'doc', 'other'].includes(k));
        assert.ok(Array.isArray(dl.mj) && dl.mj.length >= 1);
        assert.equal(typeof dl.p, 'string');
        assert.equal(typeof dl.pen, 'string');
      }
    }

    for (const r of snap.records) {
      assert.ok(schoolIds.has(r.school), `record.school ${r.school} must exist in schools`);
      assert.ok(['UG', 'PG', 'ALL'].includes(r.level));
      assert.ok(Array.isArray(r.majors) && r.majors.length >= 1);
      assert.equal(typeof r.cat, 'string');
      assert.equal(typeof r.order, 'number');
      assert.equal(typeof r.prog, 'string');
      assert.equal(typeof r.zh, 'string');
      assert.equal(typeof r.en, 'string');
      assert.ok(Array.isArray(r.stages));
      assert.ok(Array.isArray(r.ielts));
      assert.ok(Array.isArray(r.src));
      assert.equal(typeof r.verified, 'string');
      assert.equal(typeof r.updated, 'string');
      assert.equal(typeof r.note, 'string');
      assert.equal(typeof r.advisorNote, 'string');
      assert.equal(typeof r.verification, 'object');
      assert.equal(typeof r.verification.cycle, 'string');
      assert.equal(r.updatedBy, undefined);
    }
  } finally {
    h.db.close();
  }
});

test('internal req-snapshot handles empty reqdb and batched 75-school datasets cleanly', async () => {
  const h = await createWorkerHarness({ REQ_API_TOKEN: VALID_TOKEN });
  try {
    // Before setup (no reqdb:head yet)
    const empty = await h.call('/api/internal/req-snapshot', {
      method: 'GET',
      headers: { Authorization: `Bearer ${VALID_TOKEN}`, 'X-FQ': null, Origin: null },
    });
    assert.equal(empty.status, 200);
    assert.deepEqual(empty.data.schools, []);
    assert.deepEqual(empty.data.records, []);
    assert.deepEqual(empty.data.taxonomy.levels, []);

    // Populate 75 synthetic schools to verify multi-chunk db.batch() reading (> 40 chunk size)
    const schools = [];
    for (let i = 1; i <= 75; i++) {
      const id = `school-${String(i).padStart(3, '0')}`;
      schools.push({
        id,
        zh: `测试院校 ${i}`,
        en: `Test Conservatory ${i}`,
        abbr: `TC${i}`,
        country: i % 2 === 0 ? 'US' : 'UK',
        city_zh: '测试城',
        city_en: 'Test City',
        web: `https://tc${i}.example.edu/`,
        order: i,
        cycle: '2026/27',
        offers: { UG: ['piano'], PG: ['piano'] },
        deadlines: [{ d: '2026-12-01', lv: 'UG', k: 'pre', mj: ['piano'], p: '预审截止' }],
      });
      h.db.raw.prepare('INSERT OR REPLACE INTO meta(key,value) VALUES(?,?)').run(
        'reqdb:school:' + id,
        JSON.stringify([
          { id: `${id}-ug-aud`, school: id, level: 'UG', majors: ['piano'], cat: 'audition', order: 1, prog: 'BMus Piano', zh: '测试曲目要求', en: 'Audition repertoire', src: [`https://tc${i}.example.edu/aud`] },
          { id: `${id}-pg-ielts`, school: id, level: 'PG', majors: ['*'], cat: 'ielts', order: 2, prog: 'MMus', zh: '雅思要求', ielts: [{ p: 'MMus', o: 6.5, m: 6.0 }] },
        ])
      );
    }
    h.db.raw.prepare("INSERT OR REPLACE INTO meta(key,value) VALUES('reqdb:head',?)").run(
      JSON.stringify({
        format: 'fantasme-reqdb',
        version: 2,
        taxonomy: { levels: [{ id: 'UG', zh: '本科' }, { id: 'PG', zh: '研究生' }], countries: [{ id: 'UK', zh: '英国' }, { id: 'US', zh: '美国' }], majors: [{ id: 'piano', zh: '钢琴' }] },
        schools,
      })
    );

    const res = await h.call('/api/internal/req-snapshot', {
      method: 'GET',
      headers: { Authorization: `Bearer ${VALID_TOKEN}`, 'X-FQ': null, Origin: null },
    });
    assert.equal(res.status, 200);
    assert.equal(res.data.schools.length, 75);
    assert.equal(res.data.records.length, 150);
    assert.deepEqual(res.data.schools[0].deadlines[0].k, ['pre']);
    assert.equal(res.data.records[1].ielts[0].o, '6.5');
    assert.equal(res.data.records[1].verification.cycle, '2026/27');
  } finally {
    h.db.close();
  }
});
