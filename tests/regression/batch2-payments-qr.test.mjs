import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {LocalR2} from '../../scripts/local-r2.mjs';
import {createWorkerHarness,extractCookie} from './helpers.mjs';

const PNG_BYTES = Buffer.from([137,80,78,71,13,10,26,10]);
const PDF_BYTES = Buffer.from('%PDF-1.4\n%synthetic\n');

async function fixture() {
  const dir = await mkdtemp(join(tmpdir(), 'fq-batch2-fees-'));
  const files = new LocalR2(join(dir, 'files'));
  const h = await createWorkerHarness({FILES: files});
  const setup = await h.call('/api/setup', {
    method: 'POST',
    body: {setupKey: h.env.APPLY_SETUP_KEY, name: 'Supervisor', username: 'sup', password: 'Supervisor2026', demo: false}
  });
  const sup = extractCookie(setup.headers);
  async function account(username, role, studentId) {
    const r = await h.call('/api/users', {method: 'POST', cookie: sup, body: {username, name: username, role, studentId}});
    assert.equal(r.status, 200, r.text);
    const c = extractCookie((await h.call('/api/login', {method: 'POST', body: {username, password: r.data.password}})).headers);
    assert.equal((await h.call('/api/password', {method: 'POST', cookie: c, body: {old: r.data.password, new: 'ChangedPassword2026'}})).status, 200);
    return {id: r.data.user.id, cookie: c};
  }
  const advisor = await account('advisor', 'advisor');
  const other = await account('other', 'advisor');
  assert.equal((await h.call('/api/t/students/student-one', {
    method: 'PUT', cookie: sup, body: {id: 'student-one', name: 'Student One', advisorId: advisor.id, writerIds: []}
  })).status, 200);
  const student = await account('student.one', 'student', 'student-one');
  const create = (extra = {}, cookie = advisor.cookie) => h.call('/api/fees', {
    method: 'POST', cookie,
    body: {studentId: 'student-one', title: 'Synthetic bill', items: [{label: 'Fee', amountFen: 50000}], ...extra}
  });
  const act = (id, what, cookie = advisor.cookie, body = {}) => h.call('/api/fees/' + id + '/' + what, {method: 'POST', cookie, body});
  const upload = (billId, purpose, cookie = advisor.cookie, bytes = PNG_BYTES, headers = {}) => h.call('/api/files?' + new URLSearchParams({...(billId ? {billId} : {}), purpose}), {
    method: 'POST', cookie, rawBody: bytes,
    headers: {'Content-Type': 'image/png', 'X-File-Name': 'proof.png', ...headers}
  });
  const row = id => JSON.parse(h.db.raw.prepare("SELECT data FROM records WHERE tbl='feeBills' AND id=?").get(id).data);
  return {...h, files, sup, advisor, other, student, create, act, upload, row, cleanup: async () => { h.db.close(); await rm(dir, {recursive: true, force: true}); }};
}

test('batch2: supervisor-only unconfirm reverts confirmed -> claimed/sent with CAS, reason & audit', async () => {
  const h = await fixture();
  try {
    // Path 1: sent -> claimed -> confirmed -> unconfirm -> claimed
    const b1 = (await h.create()).data.record;
    await h.act(b1.id, 'send');
    await h.act(b1.id, 'claim', h.student.cookie);
    const c1 = (await h.act(b1.id, 'confirm', h.advisor.cookie)).data.record;
    assert.equal(c1.status, 'confirmed');

    // Advisor and student cannot unconfirm.
    assert.equal((await h.act(b1.id, 'unconfirm', h.advisor.cookie, {_base: c1.updatedAt, reason: 'mistake'})).status, 403);
    assert.equal((await h.act(b1.id, 'unconfirm', h.student.cookie, {_base: c1.updatedAt, reason: 'mistake'})).status, 403);
    // Supervisor missing _base or stale _base -> 409; missing reason -> 400.
    assert.equal((await h.act(b1.id, 'unconfirm', h.sup, {reason: 'no base'})).status, 409);
    assert.equal((await h.act(b1.id, 'unconfirm', h.sup, {_base: 'stale', reason: 'stale base'})).status, 409);
    assert.equal((await h.act(b1.id, 'unconfirm', h.sup, {_base: c1.updatedAt, reason: '   '})).status, 400);

    const u1 = await h.act(b1.id, 'unconfirm', h.sup, {_base: c1.updatedAt, reason: '核对流水后发现金额未到账'});
    assert.equal(u1.status, 200, u1.text);
    assert.equal(u1.data.record.status, 'claimed');
    assert.equal(u1.data.record.confirmedAt, null);
    assert.equal(u1.data.record.confirmedBy, null);
    assert.equal(u1.data.record.history.at(-1).action, 'unconfirm');
    assert.equal(h.db.raw.prepare("SELECT COUNT(*) n FROM audit WHERE tbl='feeBills' AND rec_id=? AND action='fee-unconfirm'").get(b1.id).n, 1);

    // Path 2: sent -> (supervisor direct) confirmed -> unconfirm -> sent (and QR access restored!)
    const b2 = (await h.create({title: 'Direct confirm bill'})).data.record;
    await h.act(b2.id, 'send');
    const c2 = (await h.act(b2.id, 'confirm', h.sup)).data.record;
    assert.equal(c2.status, 'confirmed');
    assert.equal((await h.call('/api/fees/collect', {cookie: h.student.cookie})).status, 403);

    const u2 = await h.act(b2.id, 'unconfirm', h.sup, {_base: c2.updatedAt, reason: '误点了直接确认'});
    assert.equal(u2.status, 200, u2.text);
    assert.equal(u2.data.record.status, 'sent');
    assert.equal((await h.call('/api/fees/collect', {cookie: h.student.cookie})).status, 200);

    // Disbursed bills cannot be unconfirmed by supervisor (409), and advisor still gets 403.
    const c3 = (await h.act(b2.id, 'confirm', h.sup)).data.record;
    const d3 = (await h.act(b2.id, 'disburse', h.sup, {_base: c3.updatedAt})).data.record;
    assert.equal((await h.act(b2.id, 'unconfirm', h.sup, {_base: d3.updatedAt, reason: 'too late'})).status, 409);
    assert.equal((await h.act(b2.id, 'unconfirm', h.advisor.cookie, {_base: d3.updatedAt, reason: 'not sup'})).status, 403);

    // Path 3 (P1-1): sent -> claim -> reject -> (supervisor) direct confirm -> unconfirm -> sent (with QR access restored!)
    const b3 = (await h.create({title: 'Reject then direct confirm'})).data.record;
    await h.act(b3.id, 'send');
    await h.act(b3.id, 'claim', h.student.cookie);
    const r3 = (await h.act(b3.id, 'reject', h.advisor.cookie, {reason: '请补传凭证'})).data.record;
    assert.equal(r3.status, 'sent');
    assert.equal(r3.claimedAt, null);
    const c4 = (await h.act(b3.id, 'confirm', h.sup)).data.record;
    assert.equal((await h.call('/api/fees/collect', {cookie: h.student.cookie})).status, 403);
    const u4 = await h.act(b3.id, 'unconfirm', h.sup, {_base: c4.updatedAt, reason: '误操作撤销'});
    assert.equal(u4.status, 200, u4.text);
    assert.equal(u4.data.record.status, 'sent');
    assert.equal((await h.call('/api/fees/collect', {cookie: h.student.cookie})).status, 200);
  } finally {
    await h.cleanup();
  }
});

test('batch2: claim preserves/replaces single proof, confirm clears lastReject, disburse updates proof only when provided', async () => {
  const h = await fixture();
  try {
    const b = (await h.create()).data.record;
    await h.act(b.id, 'send');
    const p1 = (await h.upload(b.id, 'payment', h.student.cookie)).data.upload;
    const claim1 = await h.act(b.id, 'claim', h.student.cookie, {paymentProof: {key: p1.key}});
    assert.equal(claim1.status, 200, claim1.text);
    // Response to student is redacted (no history/createdBy/confirmedBy/disbursedBy).
    assert.equal(claim1.data.record.history, undefined);
    assert.equal(claim1.data.record.createdBy, undefined);
    const firstClaimedAt = claim1.data.record.claimedAt;
    assert.ok(firstClaimedAt);

    // While claimed, empty claim without new paymentProof is rejected (400), preventing spam.
    assert.equal((await h.act(b.id, 'claim', h.student.cookie, {})).status, 400);

    // Student replaces single payment proof while claimed.
    const p2 = (await h.upload(b.id, 'payment', h.student.cookie, PNG_BYTES, {'X-File-Name': 'proof2.png'})).data.upload;
    const claim2 = await h.act(b.id, 'claim', h.student.cookie, {paymentProof: {key: p2.key}});
    assert.equal(claim2.status, 200, claim2.text);
    assert.equal(claim2.data.record.paymentProof.key, p2.key);
    assert.equal(claim2.data.record.claimedAt, firstClaimedAt);

    // Reject -> student sees redacted lastReject (without `by`) -> re-claim without file preserves p2!
    await h.act(b.id, 'reject', h.advisor.cookie, {reason: '截图不清晰'});
    const stuBoot = await h.call('/api/bootstrap', {cookie: h.student.cookie});
    const stuBill = stuBoot.data.data.feeBills.find(x => x.id === b.id);
    assert.equal(stuBill.history, undefined);
    assert.equal(stuBill.createdBy, undefined);
    assert.equal(stuBill.lastReject.reason, '截图不清晰');
    assert.equal(stuBill.lastReject.by, undefined);

    const claim3 = await h.act(b.id, 'claim', h.student.cookie, {});
    assert.equal(claim3.status, 200, claim3.text);
    assert.equal(claim3.data.record.paymentProof.key, p2.key);

    // Confirm clears lastReject.
    const conf = await h.act(b.id, 'confirm', h.advisor.cookie);
    assert.equal(conf.status, 200, conf.text);
    assert.equal(conf.data.record.lastReject, null);

    // Disburse without proof -> succeeds; subsequent disburse without proof -> 400; with proof -> 200 and updates proof!
    const disb1 = await h.act(b.id, 'disburse', h.advisor.cookie, {});
    assert.equal(disb1.status, 200, disb1.text);
    const firstDisbursedAt = disb1.data.record.disbursedAt;
    assert.equal((await h.act(b.id, 'disburse', h.advisor.cookie, {reason: 'no proof'})).status, 400);

    const dp = (await h.upload(b.id, 'disburse', h.advisor.cookie, PNG_BYTES, {'X-File-Name': 'receipt.png'})).data.upload;
    const disb2 = await h.act(b.id, 'disburse', h.advisor.cookie, {disburseProof: {key: dp.key}});
    assert.equal(disb2.status, 200, disb2.text);
    assert.equal(disb2.data.record.disburseProof.key, dp.key);
    assert.equal(disb2.data.record.disbursedAt, firstDisbursedAt);
  } finally {
    await h.cleanup();
  }
});

test('batch2: collect rejects PDF (415), HEAD works without X-FQ, Content-Disposition has extension, and removed fee files return 404', async () => {
  const h = await fixture();
  try {
    // Reject PDF for collect QR upload.
    const badCollect = await h.upload(null, 'collect', h.sup, PDF_BYTES, {'Content-Type': 'application/pdf', 'X-File-Name': 'qr.pdf'});
    assert.equal(badCollect.status, 415);

    const b = (await h.create()).data.record;
    const att1 = (await h.upload(b.id, 'attachment', h.advisor.cookie, PNG_BYTES, {'X-File-Name': encodeURIComponent('发票.png')})).data.upload;
    const att2 = (await h.upload(b.id, 'attachment', h.advisor.cookie, PNG_BYTES, {'X-File-Name': 'unused.png'})).data.upload;

    // Before saving draft: uploader advisor CAN preview unattached attachment in draft, supervisor CANNOT (404).
    const getFile = (key, cookie, method = 'GET') => h.worker.fetch(
      new Request('https://apply.test/api/files/' + encodeURIComponent(key), {method, headers: {Cookie: cookie}}),
      h.env
    );
    assert.equal((await getFile(att2.key, h.advisor.cookie, 'GET')).status, 200);
    assert.equal((await getFile(att2.key, h.sup, 'GET')).status, 404);

    // Save bill referencing only att1, then send.
    const patched = await h.call('/api/fees/' + b.id, {
      method: 'PATCH', cookie: h.advisor.cookie,
      body: {_base: b.updatedAt, attachments: [{key: att1.key, note: '缴费截图'}]}
    });
    assert.equal(patched.status, 200, patched.text);
    await h.act(b.id, 'send');

    // HEAD without X-FQ succeeds and Content-Disposition includes extension.
    const headRes = await getFile(att1.key, h.student.cookie, 'HEAD');
    assert.equal(headRes.status, 200);
    assert.match(headRes.headers.get('Content-Disposition'), /^attachment; filename="download\.png"; filename\*=UTF-8''/);

    // Student cannot fetch unreferenced att2 (404).
    assert.equal((await getFile(att2.key, h.student.cookie, 'GET')).status, 404);

    // Once claimed, even uploader advisor cannot fetch unreferenced att2 (404).
    const p1 = (await h.upload(b.id, 'payment', h.student.cookie)).data.upload;
    const p2 = (await h.upload(b.id, 'payment', h.student.cookie)).data.upload;
    await h.act(b.id, 'claim', h.student.cookie, {paymentProof: {key: p2.key}});
    assert.equal((await getFile(att2.key, h.advisor.cookie, 'GET')).status, 404);
    assert.equal((await getFile(p1.key, h.student.cookie, 'GET')).status, 404);
    assert.equal((await getFile(p2.key, h.student.cookie, 'GET')).status, 200);
  } finally {
    await h.cleanup();
  }
});

test('batch2: built frontend includes lightbox, copy-amount, soft reject presets, unconfirm, and payment audit labels', async () => {
  const built = await readFile(new URL('../../public/apply/app/app.js', import.meta.url), 'utf8');
  assert.match(built, /fqFeeOpenLightbox/);
  assert.match(built, /id='lightbox'|box\.id='lightbox'/);
  assert.match(built, /data-act="fee-copy-amount"/);
  assert.match(built, /data-act="fee-reject-preset"/);
  assert.match(built, /退回核实 \/ 补传凭证/);
  assert.match(built, /撤销收款确认/);
  assert.match(built, /"fee-unconfirm":\s*"撤销收款确认"/);
  assert.match(built, /data-note="/);
});
