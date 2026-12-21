import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

const actionsSrc = await readFile(new URL('../../src/client/app/parts/20-actions.js', import.meta.url), 'utf8');
const navPagesSrc = await readFile(new URL('../../src/client/app/parts/30-nav-pages.js', import.meta.url), 'utf8');
const diyBootSrc = await readFile(new URL('../../src/client/app/parts/40-diy-boot.js', import.meta.url), 'utf8');
const appBundleSrc = await readFile(new URL('../../public/apply/app/app.js', import.meta.url), 'utf8');
const clientAiSrc = await readFile(new URL('../../public/apply/app/ai.js', import.meta.url), 'utf8');

function extractSlice(src, startMarker, endMarker) {
  const start = src.indexOf(startMarker);
  assert.notEqual(start, -1, `Missing start marker: ${startMarker}`);
  const end = src.indexOf(endMarker, start);
  assert.notEqual(end, -1, `Missing end marker: ${endMarker}`);
  return src.slice(start, end);
}

test('Newly authorized supervisor first-login (mustChange=true): backend fail-closed & accurate 403 contract', async () => {
  const h = await createWorkerHarness();
  try {
    const setupRes = await h.call('/api/setup', {
      method: 'POST',
      body: {
        setupKey: h.env.APPLY_SETUP_KEY,
        username: 'sup_root',
        name: '系统主管',
        password: 'RootSupPass2026'
      }
    });
    assert.equal(setupRes.status, 200);
    const primarySupCookie = extractCookie(setupRes.headers);

    // Create a newly authorized supervisor account + an advisor account for comparison
    const createSup = await h.call('/api/users', {
      method: 'POST',
      cookie: primarySupCookie,
      body: { username: 'sup_new_test', name: '测试新主管', role: 'supervisor' }
    });
    assert.equal(createSup.status, 200);
    assert.ok(createSup.data?.password, 'Initial temporary password must be returned once');

    const createAdv = await h.call('/api/users', {
      method: 'POST',
      cookie: primarySupCookie,
      body: { username: 'adv_role_test', name: '测试顾问', role: 'advisor' }
    });
    assert.equal(createAdv.status, 200);
    const advLogin1 = await h.call('/api/login', {
      method: 'POST',
      body: { username: 'adv_role_test', password: createAdv.data.password }
    });
    assert.equal(advLogin1.status, 200);
    const advCookie = extractCookie(advLogin1.headers);
    const advPw = await h.call('/api/password', {
      method: 'POST',
      cookie: advCookie,
      body: { old: createAdv.data.password, new: 'AdvPass2026a' }
    });
    assert.equal(advPw.status, 200);

    // Non-supervisor (even after changing password) must still get role-based 403 message
    const advDiyState = await h.call('/api/diy-admin/state', { cookie: advCookie });
    assert.equal(advDiyState.status, 403);
    assert.equal(advDiyState.data?.error, '只有申请主管可以管理 DIY 免费版');

    // Newly authorized supervisor logs in for the first time (mustChange === true)
    const loginRes = await h.call('/api/login', {
      method: 'POST',
      body: { username: 'sup_new_test', password: createSup.data.password }
    });
    assert.equal(loginRes.status, 200);
    assert.equal(loginRes.data?.ok, true);
    assert.equal(loginRes.data?.mustChange, true);
    const newSupCookie = extractCookie(loginRes.headers);

    // /api/me must succeed so client can render #pwForm
    const meRes = await h.call('/api/me', { cookie: newSupCookie });
    assert.equal(meRes.status, 200);
    assert.equal(meRes.data?.me?.role, 'supervisor');
    assert.equal(meRes.data?.me?.mustChange, true);

    // Protected endpoints must fail-closed with 403 请先修改初始密码 (never misleading role error)
    const bootRes = await h.call('/api/bootstrap', { cookie: newSupCookie });
    assert.equal(bootRes.status, 403);
    assert.equal(bootRes.data?.mustChange, true);
    assert.equal(bootRes.data?.error, '请先修改初始密码');

    const diyAdminRes = await h.call('/api/diy-admin/state', { cookie: newSupCookie });
    assert.equal(diyAdminRes.status, 403);
    assert.equal(diyAdminRes.data?.mustChange, true);
    assert.equal(diyAdminRes.data?.error, '请先修改初始密码');

    const aiStatusRes = await h.call('/api/ai/status', { cookie: newSupCookie, headers: {} });
    assert.equal(aiStatusRes.status, 403);
    assert.equal(aiStatusRes.data?.error, '请先修改初始密码');

    // Changing initial password clears mustChange and unlocks supervisor endpoints
    const pwRes = await h.call('/api/password', {
      method: 'POST',
      cookie: newSupCookie,
      body: { old: createSup.data.password, new: 'NewSupPass2026' }
    });
    assert.equal(pwRes.status, 200);

    const bootAfter = await h.call('/api/bootstrap', { cookie: newSupCookie });
    assert.equal(bootAfter.status, 200);
    assert.equal(bootAfter.data?.me?.mustChange, false);

    const diyAfter = await h.call('/api/diy-admin/state', { cookie: newSupCookie });
    assert.equal(diyAfter.status, 200);

    const aiAfter = await h.call('/api/ai/status', { cookie: newSupCookie, headers: {} });
    assert.equal(aiAfter.status, 200);
  } finally {
    h.db.close();
  }
});

test('Client Vs() + na() + st.refresh(): supervisor mustChange=true triggers zero /diy-admin/state loop, zero toasts, and preserves #pwForm input', async () => {
  const naSnippet = extractSlice(navPagesSrc, 'let da = null,', 'const DIY_DEFAULT_MAJOR_SCHOOLS =');
  const diyCodesSnippet = extractSlice(diyBootSrc, 'let diyLibTimer = null,', 'document.addEventListener("change"');
  const vsWrapperSnippet = extractSlice(diyBootSrc, 'const Ua = Vs;', 'if (Zs) {\n      st.load = () => ia();').replace(/,\s*t\)\s*\{\s*$/, ');');
  assert.ok(appBundleSrc.includes('!ae() || "supervisor" !== ae().role || ae().mustChange'), 'Built app.js must include supervisor mustChange guard');
  assert.ok(appBundleSrc.includes('!this.pending && !ae()?.mustChange'), 'Built app.js must include st.refresh() mustChange guard');

  const calls = [];
  const toasts = [];
  let diyStateResponder = async () => {
    const err = new Error('请先修改初始密码');
    err.status = 403;
    err.data = { mustChange: true };
    throw err;
  };

  let routeName = 'home';
  const appEl = {
    _html: '',
    renderCount: 0,
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = v; this.renderCount++; }
  };
  const contentEl = { innerHTML: '' };
  let pwFormNode = null;

  const ctx = {
    t: true,
    Zs: false,
    va: { acct: null, logout() {} },
    se: { user: { id: 'u-sup-new', name: '测试新主管', role: 'supervisor', mustChange: true } },
    ae() { return ctx.se.user; },
    de() { return ctx.se.user?.role === 'supervisor'; },
    rs(ok) { return !!ok; },
    Ps() { return { name: routeName, a: '' }; },
    la() { return { freeSchools: [], freeTemplates: [], openRegister: true }; },
    ea: {
      d: undefined,
      codesSummary: null,
      get cfg() { return this.d.config; },
      acct() { return null; },
      of() { return []; }
    },
    Ys: [],
    Ra: { tab: 'pending', q: '' },
    I: k => `[icon:${k}]`,
    a: s => String(s ?? ''),
    p: s => String(s ?? ''),
    Me: (title, sub = '') => `<div class="empty">${title}:${sub}</div>`,
    Je: (k, v) => `<div class="stat">${k}:${v}</div>`,
    Le: (n, l) => `<input name="${n}" placeholder="${l}">`,
    Ne: () => '',
    ba: () => '',
    ca: () => [],
    cs: () => [],
    dt: () => null,
    ot: s => s || '',
    wa: s => s || '',
    pa: () => [],
    diyEnt: () => ({ plan: 'free', cls: 'free', name: '免费版', short: '免费', schoolQuota: 3 }),
    diyPlanMeta: e => e,
    diyTierQuotas: () => ({ free: 3, starter: 5, pro: 8, escort: 0 }),
    ua: { openSchools: () => [], school: () => false },
    Js: ['核对要求'],
    DIY_DEFAULT_MAJOR_SCHOOLS: {},
    Ae(msg, opts) { toasts.push({ msg, opts }); },
    ge: {
      async call(method, path) {
        calls.push(`${method} ${path}`);
        if (path === '/diy-admin/state') return diyStateResponder();
        if (path === '/diy-admin/codes') {
          const err = new Error('Server Error');
          err.status = 500;
          throw err;
        }
        if (path === '/bootstrap') {
          const err = new Error('请先修改初始密码');
          err.status = 403;
          err.data = { mustChange: true };
          throw err;
        }
        return {};
      }
    },
    document: {
      getElementById(id) {
        if (id === 'app') return appEl;
        if (id === 'pwForm') return pwFormNode;
        return null;
      },
      querySelector(sel) {
        if (sel === '.content') return contentEl;
        return null;
      },
      querySelectorAll() { return []; }
    },
    window: {},
    console,
    Date,
    Promise,
    Set,
    Map,
    Object,
    Array,
    String,
    Number
  };

  // Base Vs (Ua) matching 20-actions.js #pwForm guard + st.refresh matching 10-api-render.js
  const bootstrapCode = `
    let Vs = function () {
      const s = document.getElementById("app");
      if (t && ae().mustChange) {
        if (document.getElementById("pwForm")?.dataset.uid === String(ae()?.id || "")) return;
        s.innerHTML = '<form id="pwForm" data-uid="' + a(ae()?.id || "") + '"><input name="new"></form>';
        return;
      }
      s.innerHTML = '<div class="shell"><main class="content"></main></div>';
    };
    const st = {
      pending: 0,
      async load() { return ge.call("GET", "/bootstrap"); },
      async refresh() {
        if (!this.pending && !ae()?.mustChange) {
          try { await this.load(); } catch (e) { return; }
          Vs();
        }
      }
    };
    ${naSnippet}
    ${diyCodesSnippet}
    ${vsWrapperSnippet}
    globalThis.__run = { Vs: () => Vs(), na, refresh: () => st.refresh(), getEa: () => ea };
  `;

  vm.createContext(ctx);
  vm.runInContext(bootstrapCode, ctx);

  // 1. First render as newly authorized supervisor (mustChange === true)
  ctx.__run.Vs();
  pwFormNode = { dataset: { uid: 'u-sup-new' }, typedPassword: 'UserTyping123' };
  await new Promise(r => setTimeout(r, 30));

  assert.equal(calls.length, 0, 'Must make 0 calls to /diy-admin/state while supervisor has mustChange=true');
  assert.equal(toasts.length, 0, 'Must show 0 error toasts while supervisor has mustChange=true');
  assert.equal(appEl.renderCount, 1, 'Must render #pwForm once');

  // 2. Re-calling Vs() (e.g. hashchange) or st.refresh() (e.g. window focus / 15s timer) while typing password
  ctx.__run.Vs();
  await ctx.__run.refresh();
  await new Promise(r => setTimeout(r, 20));

  assert.equal(appEl.renderCount, 1, 'Existing #pwForm DOM must not be wiped while user is typing password');
  assert.equal(calls.length, 0, 'st.refresh() and Vs() must make 0 background API calls during mustChange');
  assert.equal(toasts.length, 0);

  // 3. Even if /diy-admin/state returns 500 AFTER mustChange is cleared, Vs() must NOT enter an infinite retry loop
  ctx.se.user = { id: 'u-sup-new', name: '测试新主管', role: 'supervisor', mustChange: false };
  pwFormNode = null;
  routeName = 'diy-students';
  diyStateResponder = async () => {
    const err = new Error('D1 temporary error');
    err.status = 500;
    throw err;
  };

  ctx.__run.Vs();
  await new Promise(r => setTimeout(r, 40));

  const stateCalls = calls.filter(c => c === 'GET /diy-admin/state');
  assert.equal(stateCalls.length, 1, 'Failed /diy-admin/state must be throttled and NEVER loop infinitely');
  assert.equal(toasts.length, 1, 'Only a single error toast should be shown');
  assert.match(contentEl.innerHTML, /DIY 运营数据暂时无法加载/, 'Fallback notice must render cleanly without TypeError');

  // 4. Also verify diy-settings does not loop if /diy-admin/codes returns 500 after state succeeds
  diyStateResponder = async () => ({ config: {}, accounts: [], data: {}, templates: [] });
  const realNow = Date.now;
  ctx.Date = Object.assign(function (...args) { return new Date(...args); }, Date, { now: () => realNow() + 20_000 });
  routeName = 'diy-settings';
  ctx.__run.Vs();
  await new Promise(r => setTimeout(r, 40));

  const codeCalls = calls.filter(c => c === 'GET /diy-admin/codes');
  assert.equal(codeCalls.length, 1, 'Failed /diy-admin/codes on diy-settings must not loop infinitely');
});

test('FQAI client (ai.js) skips /status fetch during mustChange=true and initializes cleanly once mustChange clears', async () => {
  assert.ok(actionsSrc.includes('data-uid="${a(ae()?.id || "")}"'), '20-actions.js must tag #pwForm with data-uid');
  assert.ok(diyBootSrc.includes('mustChange: !!t.mustChange'), 'aiAe() must propagate mustChange for DIY accounts');

  const statusFetches = [];
  let currentUser = { id: 'u-sup-new', name: '测试新主管', role: 'supervisor', mustChange: true };

  function makeEl(tag = 'div') {
    return {
      tagName: tag.toUpperCase(),
      id: '',
      className: '',
      style: { setProperty() {} },
      dataset: {},
      children: [],
      innerHTML: '',
      textContent: '',
      appendChild(child) { this.children.push(child); return child; },
      remove() {},
      addEventListener() {},
      querySelector() { return null; },
      querySelectorAll() { return []; },
      classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
      setAttribute() {},
      getAttribute() { return null; }
    };
  }

  const win = {
    FQAPP: {
      ae: () => currentUser,
      st: { all: () => [], where: () => [], get: () => null, load: async () => {} },
      bt: { student: () => null },
      ce: { students: () => [] },
      Ps: () => ({ name: 'home', a: '' }),
      Rs: () => {},
      Vs: () => {},
      Ae: () => {}
    },
    location: { hash: '#/home', pathname: '/app/' },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    addEventListener() {},
    visualViewport: null
  };

  const doc = {
    body: Object.assign(makeEl('body'), { dataset: {} }),
    head: makeEl('head'),
    documentElement: makeEl('html'),
    getElementById() { return null; },
    createElement: tag => makeEl(tag),
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {}
  };

  const sandbox = {
    window: win,
    document: doc,
    location: win.location,
    sessionStorage: win.sessionStorage,
    localStorage: win.localStorage,
    MutationObserver: class { observe() {} disconnect() {} },
    fetch: async url => {
      statusFetches.push(String(url));
      return {
        ok: true,
        status: 200,
        async json() { return { assistant: true, essay: true, queue: [] }; }
      };
    },
    setTimeout,
    clearTimeout,
    setInterval: () => 1,
    clearInterval() {},
    console,
    Date,
    Promise,
    URLSearchParams
  };
  win.fetch = sandbox.fetch;
  win.MutationObserver = sandbox.MutationObserver;

  vm.createContext(sandbox);
  vm.runInContext(clientAiSrc, sandbox);
  await new Promise(r => setTimeout(r, 30));

  assert.equal(statusFetches.length, 0, 'FQAI must not fetch /api/ai/status while user.mustChange is true');

  // Once password is updated (mustChange -> false), FQAI.refresh() initializes cleanly
  currentUser = { id: 'u-sup-new', name: '测试新主管', role: 'supervisor', mustChange: false };
  await win.FQAI.refresh();
  await new Promise(r => setTimeout(r, 30));

  assert.ok(statusFetches.some(u => u.includes('/api/ai/status')), 'FQAI must fetch /api/ai/status once mustChange is false');
});
