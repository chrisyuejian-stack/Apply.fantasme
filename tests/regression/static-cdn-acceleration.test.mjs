import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

const root = new URL('../../', import.meta.url);
const readText = (rel) => readFile(new URL(rel, root), 'utf8');

test('Static CDN 1: /cdn-assets/* & /cdn-fallback.js serve allowlisted static bundles with zero D1 dependency and block private/vendor paths', async () => {
  const brokenDb = {
    prepare() { throw new Error('D1 must not be queried by /cdn-assets/* or /cdn-fallback.js'); },
    batch() { throw new Error('D1 must not be queried by /cdn-assets/* or /cdn-fallback.js'); },
  };
  const h = await createWorkerHarness({ APPLY_DB: brokenDb });

  // /cdn-fallback.js
  const fbRes = await h.call('/cdn-fallback.js?v=20261224-cdn1', { headers: { 'X-FQ': null, Origin: null } });
  assert.equal(fbRes.status, 200);
  assert.match(fbRes.headers.get('Content-Type') || '', /javascript/);
  assert.equal(fbRes.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');
  assert.equal(fbRes.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

  // Allowlisted static files under /cdn-assets/*
  for (const [assetPath, expectedMime] of [
    ['/cdn-assets/logo.png', 'image/png'],
    ['/cdn-assets/login.js?v=20261224-cdn1', 'text/javascript'],
    ['/cdn-assets/app/app.js?v=20261224-cdn1', 'text/javascript'],
    ['/cdn-assets/app/ai.js?v=20261224-cdn1', 'text/javascript'],
    ['/cdn-assets/app/app.css?v=20261224-cdn1', 'text/css'],
    ['/cdn-assets/app/reqdb.css?v=20261224-cdn1', 'text/css'],
    ['/cdn-assets/app/ai.css?v=20261224-cdn1', 'text/css'],
    ['/cdn-assets/school-logos/rcm.webp', 'text/html'], // helpers.mjs maps .js/.css/.png else text/html; real MIME handled by Pages/dev
  ]) {
    const res = await h.call(assetPath, { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(res.status, 200, `${assetPath} should return 200`);
    assert.match(res.headers.get('Content-Type') || '', new RegExp(expectedMime));
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
    assert.equal(res.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');
    if (assetPath.includes('?v=')) {
      assert.equal(res.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');
    } else {
      assert.equal(res.headers.get('Cache-Control'), 'public, max-age=604800');
    }
  }

  // HEAD request returns empty body
  const headRes = await h.call('/cdn-assets/app/app.js?v=20261224-cdn1', { method: 'HEAD', headers: { 'X-FQ': null, Origin: null } });
  assert.equal(headRes.status, 200);
  assert.equal(headRes.text, '');

  // Non-GET/HEAD returns 405
  assert.equal((await h.call('/cdn-assets/app/app.js', { method: 'POST', body: {} })).status, 405);
  assert.equal((await h.call('/cdn-fallback.js', { method: 'POST', body: {} })).status, 405);

  // Non-allowlisted / staff-only vendor / HTML shell / traversal paths strictly return 404
  for (const blocked of [
    '/cdn-assets',
    '/cdn-assets/',
    '/cdn-assets/login.html',
    '/cdn-assets/app/index.html',
    '/cdn-assets/app/vendor/exceljs.min.js',
    '/cdn-assets/app/vendor/jspdf.umd.min.js',
    '/cdn-assets/%2e%2e%2flogo.png',
    '/cdn-assets/%252e%252e/index.html',
    '/cdn-assets/school-logos/nonexistent_school_999.webp',
    '/cdn-assets/school-logos/bad.svg',
  ]) {
    const res = await h.call(blocked, { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(res.status, 404, `${blocked} must be blocked with 404`);
  }
});

test('Static CDN 2: STATIC_CDN_ORIGIN HTML rewriting, strict CSP (connect-src stays self), invalid-origin rejection, and immutable /app/* caching', async () => {
  const CDN = 'https://fq-static.yijiexingtu.com';
  const h = await createWorkerHarness({ STATIC_CDN_ORIGIN: CDN + '/' });
  try {
    // 1. Anonymous /login rewrites static assets to fq-static.yijiexingtu.com with data-fallback and extends CSP
    const loginRes = await h.call('/login', { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(loginRes.status, 200);
    const loginCsp = loginRes.headers.get('Content-Security-Policy') || '';
    assert.match(loginCsp, /script-src 'self' https:\/\/fq-static\.yijiexingtu\.com;/);
    assert.match(loginCsp, /style-src 'self' 'unsafe-inline' https:\/\/fq-static\.yijiexingtu\.com;/);
    assert.match(loginCsp, /img-src 'self' data: https:\/\/fq-static\.yijiexingtu\.com;/);
    assert.match(loginCsp, /connect-src 'self';/, 'connect-src must remain strictly self so zero API data goes to CDN');
    assert.ok(loginRes.text.includes(`<html lang="zh-CN" data-cdn="${CDN}">`));
    assert.ok(loginRes.text.includes('<script src="/cdn-fallback.js?v=20261224-cdn2" async></script>'));
    assert.ok(loginRes.text.includes(`src="${CDN}/cdn-assets/logo.png" data-fallback="/logo.png"`));
    assert.match(loginRes.text, /<script src="https:\/\/fq-static\.yijiexingtu\.com\/cdn-assets\/login\.js\?v=[^"]+" data-fallback="\/login\.js\?v=[^"]+"><\/script>/);

    // 2. /embed-login preserves frame-ancestors + noindex + CDN rewrite
    const embedRes = await h.call('/embed-login', { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(embedRes.status, 200);
    assert.match(embedRes.headers.get('Content-Security-Policy') || '', /frame-ancestors https:\/\/www\.fantasmearts\.com/);
    assert.match(embedRes.headers.get('Content-Security-Policy') || '', /script-src 'self' https:\/\/fq-static\.yijiexingtu\.com;/);
    assert.ok(embedRes.text.includes('meta name="robots" content="noindex,nofollow,noarchive"'));
    assert.ok(embedRes.text.includes(`data-cdn="${CDN}"`));

    // 3. Authenticated staff / and DIY / rewrite CSS & JS bundles and cache versioned /app/* immutably
    const setup = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '系统主管', username: 'sup_cdn', password: 'SupPassword2026', demo: false },
    });
    const supCookie = extractCookie(setup.headers);

    const staffHome = await h.call('/', { cookie: supCookie });
    assert.equal(staffHome.status, 200);
    assert.ok(staffHome.text.includes(`<html lang="zh-CN" data-cdn="${CDN}">`));
    assert.ok(staffHome.text.includes('<script src="/cdn-fallback.js?v=20261224-cdn2" async></script>'));
    assert.match(staffHome.text, /href="https:\/\/fq-static\.yijiexingtu\.com\/cdn-assets\/app\/app\.css\?v=[^"]+" data-fallback="\/app\/app\.css\?v=[^"]+"/);
    assert.match(staffHome.text, /src="https:\/\/fq-static\.yijiexingtu\.com\/cdn-assets\/app\/app\.js\?v=[^"]+" data-fallback="\/app\/app\.js\?v=[^"]+" defer/);
    assert.match(staffHome.text, /src="https:\/\/fq-static\.yijiexingtu\.com\/cdn-assets\/app\/ai\.js\?v=[^"]+" data-fallback="\/app\/ai\.js\?v=[^"]+" defer/);
    assert.match(staffHome.headers.get('Content-Security-Policy') || '', /connect-src 'self';/);

    // Direct /app/app.js remains 401 when anonymous, and immutable when authenticated with ?v=
    assert.equal((await h.call('/app/app.js?v=20261224-cdn1')).status, 401);
    const authedAppJs = await h.call('/app/app.js?v=20261224-cdn1', { cookie: supCookie });
    assert.equal(authedAppJs.status, 200);
    assert.equal(authedAppJs.headers.get('Cache-Control'), 'private, max-age=31536000, immutable');

    // DIY authenticated / also rewrites cleanly
    const diyReg = await h.call('/api/diy/register', {
      method: 'POST',
      body: { phone: '13900007766', name: '加速测试学员', password: 'DiyPassword2026', agree: true, level: 'PG', autoLogin: true },
    });
    assert.equal(diyReg.status, 200);
    const diyCookie = extractCookie(diyReg.headers, '__Host-fq_diy');
    const diyHome = await h.call('/', { cookie: diyCookie });
    assert.equal(diyHome.status, 200);
    assert.ok(diyHome.text.includes('<body data-diy="1">'));
    assert.ok(diyHome.text.includes(`data-cdn="${CDN}"`));
  } finally {
    h.db.close();
  }

  // 4. Malformed / non-HTTPS STATIC_CDN_ORIGIN values are safely ignored (fail-safe to same-origin)
  for (const badOrigin of [
    'http://fq-static.yijiexingtu.com',
    'https://fq-static.yijiexingtu.com/subpath',
    'https://user:pass@fq-static.yijiexingtu.com',
    "https://evil.test; script-src 'unsafe-inline'",
  ]) {
    const hBad = await createWorkerHarness({ STATIC_CDN_ORIGIN: badOrigin });
    try {
      const res = await hBad.call('/login', { headers: { 'X-FQ': null, Origin: null } });
      assert.equal(res.status, 200);
      assert.equal(res.text.includes('data-cdn='), false, `Malformed CDN origin must be ignored: ${badOrigin}`);
      assert.match(res.headers.get('Content-Security-Policy') || '', /script-src 'self';/);
    } finally {
      hBad.db.close();
    }
  }

  // 5. Production hostname apply.fantasmearts.com defaults to https://fq-static.yijiexingtu.com, while STATIC_CDN_ORIGIN="off" disables it
  const hProdDefault = await createWorkerHarness();
  try {
    const prodReq = new Request('https://apply.fantasmearts.com/login');
    const prodRes = await hProdDefault.worker.fetch(prodReq, hProdDefault.env);
    const prodHtml = await prodRes.text();
    assert.equal(prodRes.status, 200);
    assert.ok(prodHtml.includes('data-cdn="https://fq-static.yijiexingtu.com"'));
    assert.match(prodRes.headers.get('Content-Security-Policy') || '', /script-src 'self' https:\/\/fq-static\.yijiexingtu\.com;/);

    const hProdOff = await createWorkerHarness({ STATIC_CDN_ORIGIN: 'off' });
    try {
      const offRes = await hProdOff.worker.fetch(new Request('https://apply.fantasmearts.com/login'), hProdOff.env);
      const offHtml = await offRes.text();
      assert.equal(offRes.status, 200);
      assert.equal(offHtml.includes('data-cdn='), false, 'STATIC_CDN_ORIGIN=off must disable CDN rewriting immediately');
      assert.match(offRes.headers.get('Content-Security-Policy') || '', /script-src 'self';/);
    } finally {
      hProdOff.db.close();
    }
  } finally {
    hProdDefault.db.close();
  }
});

test('Static CDN 3: /cdn-fallback.js automatic failover preserves app.js -> ai.js execution order (async=false) and image/CSS fallback', async () => {
  const fallbackSrc = await readText('public/apply/cdn-fallback.js');
  const winListeners = [];
  const docListeners = [];
  const appendedScripts = [];
  const insertedLinks = [];

  const linkEl = {
    tagName: 'LINK',
    rel: 'stylesheet',
    href: 'https://fq-static.yijiexingtu.com/cdn-assets/app/app.css?v=1',
    dataset: { fallback: '/app/app.css?v=1' },
    sheet: null,
    nextSibling: null,
    parentNode: {
      insertBefore(node) { insertedLinks.push(node); },
    },
  };
  const imgEl = {
    tagName: 'IMG',
    src: 'https://fq-static.yijiexingtu.com/cdn-assets/school-logos/rcm.webp',
    dataset: { fallback: '/school-logos/rcm.webp' },
  };
  const scriptApp = {
    tagName: 'SCRIPT',
    src: 'https://fq-static.yijiexingtu.com/cdn-assets/app/app.js?v=1',
    dataset: { fallback: '/app/app.js?v=1' },
    parentNode: { appendChild(node) { appendedScripts.push(node); } },
  };
  const scriptAi = {
    tagName: 'SCRIPT',
    src: 'https://fq-static.yijiexingtu.com/cdn-assets/app/ai.js?v=1',
    dataset: { fallback: '/app/ai.js?v=1' },
    parentNode: { appendChild(node) { appendedScripts.push(node); } },
  };

  let timers = [];
  const sandbox = {
    WeakSet,
    window: {
      addEventListener(type, fn, capture) { winListeners.push({ type, fn, capture }); },
    },
    document: {
      head: { insertBefore(node) { insertedLinks.push(node); }, appendChild(node) { appendedScripts.push(node); } },
      body: { appendChild(node) { appendedScripts.push(node); } },
      addEventListener(type, fn, capture) { docListeners.push({ type, fn, capture }); },
      createElement(tag) {
        return { tagName: tag.toUpperCase(), async: true, rel: '', href: '', src: '', dataset: {} };
      },
      querySelectorAll(sel) {
        if (sel === 'script[data-fallback]') return [scriptApp, scriptAi];
        if (sel === 'link[rel="stylesheet"][data-fallback]') return [linkEl];
        return [];
      },
    },
    setTimeout(fn, ms) { timers.push({ fn, ms }); return 1; },
  };
  sandbox.window.document = sandbox.document;

  vm.createContext(sandbox);
  vm.runInContext(fallbackSrc, sandbox);

  const errHandler = winListeners.find(l => l.type === 'error' && l.capture === true);
  assert.ok(errHandler, 'cdn-fallback.js must register capturing error listener on window');

  // 1. Stylesheet CDN failure -> injects local /app/app.css?v=1
  errHandler.fn({ target: linkEl });
  assert.equal(insertedLinks.length, 1);
  assert.equal(insertedLinks[0].href, '/app/app.css?v=1');

  // 2. Image CDN failure -> rewrites img.src to local /school-logos/rcm.webp and stops immediate propagation once
  let stopped = false;
  errHandler.fn({ target: imgEl, stopImmediatePropagation() { stopped = true; } });
  assert.equal(imgEl.src, '/school-logos/rcm.webp');
  assert.equal(stopped, true);

  // 3. Script CDN failure -> recovers BOTH app.js and ai.js in exact order with async === false
  errHandler.fn({ target: scriptApp });
  assert.equal(appendedScripts.length, 2);
  assert.equal(appendedScripts[0].src, '/app/app.js?v=1');
  assert.equal(appendedScripts[0].async, false, 'Dynamic fallback script must set async=false to preserve app.js -> ai.js order');
  assert.equal(appendedScripts[1].src, '/app/ai.js?v=1');
  assert.equal(appendedScripts[1].async, false);

  // Subsequent error on scriptAi does NOT duplicate script injection
  errHandler.fn({ target: scriptAi });
  assert.equal(appendedScripts.length, 2);
});
