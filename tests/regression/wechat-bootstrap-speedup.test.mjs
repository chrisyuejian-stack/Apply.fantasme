import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

const root = new URL('../../', import.meta.url);
const readText = (rel) => readFile(new URL(rel, root), 'utf8');

test('WeChat Speedup 1: anonymous GET / and /index.html redirect 302 -> /login with zero D1 queries', async () => {
  const brokenDb = {
    prepare() { throw new Error('D1 must NOT be queried on anonymous GET / or /index.html'); },
    batch() { throw new Error('D1 must NOT be queried on anonymous GET / or /index.html'); },
  };
  const h = await createWorkerHarness({ APPLY_DB: brokenDb });

  for (const path of ['/', '/index.html']) {
    const res = await h.call(path, { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(res.status, 302, `${path} must return 302 without touching D1`);
    assert.equal(res.headers.get('Location'), 'https://apply.test/login');
    assert.equal(res.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');
  }
});

test('WeChat Speedup 2: Cloudflare D1Database per-request wrapper runs 0 DDLs on warm & cold isolates for both Hn() and fqaiTables()', async () => {
  const h = await createWorkerHarness();
  try {
    // Seed initial system (supervisor + reqdb:head)
    const setup = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup_d1perf', password: 'SupPassword2026', demo: false },
    });
    assert.equal(setup.status, 200);
    const supCookie = extractCookie(setup.headers);

    // Simulate Cloudflare Workers' per-request D1Database binding class (new instance on every request!)
    const sqlLog = [];
    class D1Database {
      constructor(inner) {
        this._inner = inner;
      }
      prepare(sql) {
        sqlLog.push(sql);
        return this._inner.prepare(sql);
      }
      batch(stmts) {
        sqlLog.push(`BATCH(${stmts.length})`);
        return this._inner.batch(stmts);
      }
    }

    globalThis.__fqResetCfD1Ready?.();
    globalThis.__fqResetCfAiD1Ready?.();

    const callWithFreshCfBinding = async (path, opts = {}) => {
      h.env.APPLY_DB = new D1Database(h.db);
      return h.call(path, opts);
    };

    // 1st request after deploy: runs one-time initialization and writes fq:boot_ready + fq:ai_tables_ready
    assert.equal((await callWithFreshCfBinding('/api/setup-status')).status, 200);
    assert.equal((await callWithFreshCfBinding('/api/ai/status', { cookie: supCookie })).status, 200);

    // 2nd request on warm isolate (with brand-new D1Database wrapper!): ZERO CREATE TABLE, ZERO PRAGMA, ZERO reqdb:head read!
    sqlLog.length = 0;
    const warmSetup = await callWithFreshCfBinding('/api/setup-status');
    assert.equal(warmSetup.status, 200);
    assert.equal(sqlLog.some(s => /CREATE TABLE|reqdb:head|fq:boot_ready/i.test(s)), false, `Warm isolate must run 0 init queries, got: ${sqlLog.join(' | ')}`);

    sqlLog.length = 0;
    const warmAi = await callWithFreshCfBinding('/api/ai/status', { cookie: supCookie });
    assert.equal(warmAi.status, 200);
    assert.equal(sqlLog.some(s => /CREATE TABLE|PRAGMA|fq:ai_tables_ready/i.test(s)), false, `Warm AI isolate must run 0 DDL/PRAGMA queries, got: ${sqlLog.join(' | ')}`);

    // 3rd request on simulated cold isolate start: checks 1 PK meta key and skips all 23 DDLs + PRAGMA + 800KB reqdb:head!
    globalThis.__fqResetCfD1Ready?.();
    globalThis.__fqResetCfAiD1Ready?.();

    sqlLog.length = 0;
    const coldSetup = await callWithFreshCfBinding('/api/setup-status');
    assert.equal(coldSetup.status, 200);
    assert.equal(sqlLog.some(s => /CREATE TABLE|reqdb:head/i.test(s)), false, `Cold isolate with fq:boot_ready must skip all DDLs and reqdb:head parse, got: ${sqlLog.join(' | ')}`);
    assert.equal(sqlLog.some(s => /fq:boot_ready/.test(s)), true);

    sqlLog.length = 0;
    const coldAi = await callWithFreshCfBinding('/api/ai/status', { cookie: supCookie });
    assert.equal(coldAi.status, 200);
    assert.equal(sqlLog.some(s => /CREATE TABLE|PRAGMA/i.test(s)), false, `Cold AI isolate with fq:ai_tables_ready must skip all DDLs and PRAGMA, got: ${sqlLog.join(' | ')}`);
    assert.equal(sqlLog.some(s => /fq:ai_tables_ready/.test(s)), true);
  } finally {
    globalThis.__fqResetCfD1Ready?.();
    globalThis.__fqResetCfAiD1Ready?.();
    h.db.close();
  }
});

test('WeChat Speedup 3: /api/bootstrap and /api/diy/bootstrap reqRev incremental caching, payload reduction, and strict role/account scope isolation', async () => {
  const h = await createWorkerHarness();
  try {
    const setup = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup_rev', password: 'SupPassword2026', demo: true },
    });
    assert.equal(setup.status, 200);
    const supCookie = extractCookie(setup.headers);

    // 1. Staff bootstrap: 1st call returns full reqdb + staff:... reqRev; 2nd call with reqRev returns reqdbUnchanged: true
    const boot1 = await h.call('/api/bootstrap', { cookie: supCookie });
    assert.equal(boot1.status, 200);
    assert.match(boot1.data.reqRev, /^staff:/);
    assert.ok(Array.isArray(boot1.data.reqdb?.schools) && boot1.data.reqdb.schools.length >= 15);

    const boot2 = await h.call(`/api/bootstrap?reqRev=${encodeURIComponent(boot1.data.reqRev)}`, { cookie: supCookie });
    assert.equal(boot2.status, 200);
    assert.equal(boot2.data.reqdbUnchanged, true);
    assert.equal(boot2.data.reqdb, null);
    assert.equal(boot2.data.reqRev, boot1.data.reqRev);
    assert.ok(boot1.text.length - boot2.text.length > 20_000, `Cached bootstrap payload (${boot2.text.length}B) must omit full reqdb (${boot1.text.length}B)`);

    // 2. Formal student cannot reuse staff reqRev, and gets fresh reqdb when their applied schools change
    const demoAccounts = setup.data.accounts || [];
    const stuAcct = demoAccounts.find(a => a.role === 'student');
    assert.ok(stuAcct, 'Demo setup should create a student account');
    const stuLogin = await h.call('/api/login', {
      method: 'POST',
      body: { username: stuAcct.username, password: stuAcct.password },
    });
    const stuCookie = extractCookie(stuLogin.headers);
    await h.call('/api/password', {
      method: 'POST',
      cookie: stuCookie,
      body: { old: stuAcct.password, new: 'StuNewPass2026' },
    });

    // Sending staff reqRev as student MUST NOT match
    const stuSpoof = await h.call(`/api/bootstrap?reqRev=${encodeURIComponent(boot1.data.reqRev)}`, { cookie: stuCookie });
    assert.equal(stuSpoof.status, 200);
    assert.equal(stuSpoof.data.reqdbUnchanged, undefined);
    assert.match(stuSpoof.data.reqRev, /^stu:/);
    assert.ok(stuSpoof.data.reqdb.schools.length < boot1.data.reqdb.schools.length, 'Student must only see their own applied schools');

    // Student repeat call with their own stu:... reqRev hits cache
    const stuHit = await h.call(`/api/bootstrap?reqRev=${encodeURIComponent(stuSpoof.data.reqRev)}`, { cookie: stuCookie });
    assert.equal(stuHit.status, 200);
    assert.equal(stuHit.data.reqdbUnchanged, true);
    assert.equal(stuHit.data.reqdb, null);

    // Supervisor adds a new school application for this student -> student's old reqRev automatically invalidates!
    const stuUser = stuSpoof.data.me;
    const appliedSet = new Set(stuSpoof.data.reqdb.schools.map(s => s.id));
    const extraSchool = boot1.data.reqdb.schools.find(s => !appliedSet.has(s.id));
    assert.ok(extraSchool);
    const putApp = await h.call('/api/t/applications/app-speedup-extra', {
      method: 'PUT',
      cookie: supCookie,
      body: { id: 'app-speedup-extra', studentId: stuUser.studentId, schoolId: extraSchool.id, schoolName: extraSchool.en, program: 'MM', stage: 0 },
    });
    assert.equal(putApp.status, 200);

    const stuAfterNewApp = await h.call(`/api/bootstrap?reqRev=${encodeURIComponent(stuSpoof.data.reqRev)}`, { cookie: stuCookie });
    assert.equal(stuAfterNewApp.status, 200);
    assert.equal(stuAfterNewApp.data.reqdbUnchanged, undefined, 'New application school must invalidate student reqRev');
    assert.ok(stuAfterNewApp.data.reqdb.schools.some(s => s.id === extraSchool.id));

    // 3. DIY bootstrap reqRev caching, cross-account isolation, and automatic invalidation on school unlock
    const diy1 = await h.call('/api/diy/register', {
      method: 'POST',
      body: { phone: '13911112222', name: 'DIY甲', password: 'DiyPassword2026', agree: true, level: 'PG', autoLogin: true },
    });
    const diy1Cookie = extractCookie(diy1.headers, '__Host-fq_diy');

    const diy2 = await h.call('/api/diy/register', {
      method: 'POST',
      body: { phone: '13911113333', name: 'DIY乙', password: 'DiyPassword2026', agree: true, level: 'PG', autoLogin: true },
    });
    const diy2Cookie = extractCookie(diy2.headers, '__Host-fq_diy');

    const diyBoot1 = await h.call('/api/diy/bootstrap', { cookie: diy1Cookie });
    assert.equal(diyBoot1.status, 200);
    assert.match(diyBoot1.data.reqRev, /^diy:/);
    assert.ok(Array.isArray(diyBoot1.data.reqdb?.schools));

    const diyBootHit = await h.call(`/api/diy/bootstrap?reqRev=${encodeURIComponent(diyBoot1.data.reqRev)}`, { cookie: diy1Cookie });
    assert.equal(diyBootHit.status, 200);
    assert.equal(diyBootHit.data.reqdbUnchanged, true);
    assert.equal(diyBootHit.data.reqdb, null);
    assert.ok(diyBootHit.text.length < diyBoot1.text.length * 0.35, `Cached DIY bootstrap (${diyBootHit.text.length}B) must cut >65% of full payload (${diyBoot1.text.length}B)`);

    // DIY乙 cannot hit DIY甲's reqRev
    const diyCross = await h.call(`/api/diy/bootstrap?reqRev=${encodeURIComponent(diyBoot1.data.reqRev)}`, { cookie: diy2Cookie });
    assert.equal(diyCross.status, 200);
    assert.equal(diyCross.data.reqdbUnchanged, undefined);

    // DIY甲 unlocks rcm -> old reqRev automatically misses and returns rcm with open: true
    const unlock = await h.call('/api/diy/reqdb/unlock', {
      method: 'POST',
      cookie: diy1Cookie,
      body: { schoolId: 'rcm' },
    });
    assert.equal(unlock.status, 200);

    const diyAfterUnlock = await h.call(`/api/diy/bootstrap?reqRev=${encodeURIComponent(diyBoot1.data.reqRev)}`, { cookie: diy1Cookie });
    assert.equal(diyAfterUnlock.status, 200);
    assert.equal(diyAfterUnlock.data.reqdbUnchanged, undefined);
    assert.equal(diyAfterUnlock.data.reqdb.schools.find(s => s.id === 'rcm')?.open, true);
  } finally {
    h.db.close();
  }
});

test('WeChat Speedup 4: async cdn-fallback.js does NOT double-inject app.js/ai.js when Shanghai CDN finished before cdn-fallback.js arrived', async () => {
  const fallbackSrc = await readText('public/apply/cdn-fallback.js');
  const appendedScripts = [];
  const timers = [];
  const winListeners = [];

  const scriptApp = {
    tagName: 'SCRIPT',
    src: 'https://fq-static.yijiexingtu.com/cdn-assets/app/app.js?v=2',
    dataset: { fallback: '/app/app.js?v=2' },
    parentNode: { appendChild(node) { appendedScripts.push(node); } },
  };
  const scriptAi = {
    tagName: 'SCRIPT',
    src: 'https://fq-static.yijiexingtu.com/cdn-assets/app/ai.js?v=2',
    dataset: { fallback: '/app/ai.js?v=2' },
    parentNode: { appendChild(node) { appendedScripts.push(node); } },
  };

  const sandbox = {
    WeakSet,
    window: {
      FQAPP: {},
      __fqai: true,
      addEventListener(type, fn, capture) { winListeners.push({ type, fn, capture }); },
    },
    document: {
      readyState: 'complete',
      head: { appendChild(node) { appendedScripts.push(node); } },
      body: { appendChild(node) { appendedScripts.push(node); } },
      addEventListener() {},
      createElement(tag) { return { tagName: tag.toUpperCase(), dataset: {} }; },
      querySelectorAll(sel) {
        if (sel === 'script[data-fallback]') return [scriptApp, scriptAi];
        return [];
      },
    },
    setTimeout(fn, ms) { timers.push({ fn, ms }); return timers.length; },
  };
  sandbox.window.document = sandbox.document;

  vm.createContext(sandbox);
  vm.runInContext(fallbackSrc, sandbox);

  for (const t of timers) t.fn();
  assert.equal(appendedScripts.length, 0, 'Already-initialized FQAPP + __fqai must never be re-injected when async cdn-fallback.js arrives late');
});

test('WeChat Speedup 5: login free-registration tab renders immediately in initial HTML and supervisor DIY admin routes never flash 404/error while loading', async () => {
  const loginHtml = await readText('public/apply/login.html');
  const loginJs = await readText('public/apply/login.js');
  const actionsSrc = await readText('src/client/app/parts/20-actions.js');
  const diyBootSrc = await readText('src/client/app/parts/40-diy-boot.js');

  // 1. Login page shows #seg and #heroGoReg on frame 1 (zero hidden attribute waiting for /api/diy/status) and pre-populates majors
  assert.ok(loginHtml.includes('<div class="seg" id="seg">'), '#seg must be visible in initial HTML without hidden attribute');
  assert.ok(loginHtml.includes('<button type="button" class="hero-cta" id="heroGoReg">'), '#heroGoReg must be visible in initial HTML without hidden attribute');
  const optionCount = (loginHtml.match(/<select id="rm">[\s\S]*?<\/select>/)?.[0].match(/<option /g) || []).length;
  assert.ok(optionCount >= 19, `Initial login.html #rm must pre-populate majors (got ${optionCount})`);
  assert.match(loginJs, /let openRegister = true;/);
  assert.match(loginJs, /if \(!openRegister\)/, 'login.js must still hide registration if supervisor disables openRegister');

  // 2. Supervisor DIY admin routes never flash "页面不存在。" in Ua() or Vs()
  assert.match(actionsSrc, /case "diy-students":\s*case "diy-student":\s*case "diy-settings":\s*d = de\(\) \? '<div class="panel"><div class="panel-body small muted">正在加载 DIY 运营数据…<\/div><\/div>' : Qe\("页面不存在。"\);/);
  assert.match(diyBootSrc, /if \(!ea\.d\) \{\s*const c = document\.querySelector\("\.content"\);\s*c && \(c\.innerHTML = '<div class="panel"><div class="panel-body small muted">正在加载 DIY 运营数据…<\/div><\/div>'\);\s*return;\s*\}/);
});

