import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

const root = new URL('../../', import.meta.url);
const readText = (rel) => readFile(new URL(rel, root), 'utf8');
const readBin = (rel) => readFile(new URL(rel, root));

function pngDimensions(buf) {
  assert.equal(buf.toString('hex', 0, 8), '89504e470d0a1a0a', 'File must be a valid PNG');
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

test('WeChat Share & PWA 1: square brand PNG icons, manifest.webmanifest, sw.js, and pwa-guide.js serve publicly with zero D1 queries', async () => {
  // Verify exact PNG square dimensions required by WeChat (>=300x300) and PWA/iOS specs
  assert.deepEqual(pngDimensions(await readBin('public/apply/share-logo.png')), { width: 512, height: 512 });
  assert.deepEqual(pngDimensions(await readBin('public/apply/icon-512.png')), { width: 512, height: 512 });
  assert.deepEqual(pngDimensions(await readBin('public/apply/icon-192.png')), { width: 192, height: 192 });
  assert.deepEqual(pngDimensions(await readBin('public/apply/apple-touch-icon.png')), { width: 180, height: 180 });

  const brokenDb = {
    prepare() { throw new Error('D1 must NOT be queried for PWA/share static assets'); },
    batch() { throw new Error('D1 must NOT be queried for PWA/share static assets'); },
  };
  const h = await createWorkerHarness({ APPLY_DB: brokenDb });

  // 1. /manifest.webmanifest
  const manifestRes = await h.call('/manifest.webmanifest', { headers: { 'X-FQ': null, Origin: null } });
  assert.equal(manifestRes.status, 200);
  assert.equal(manifestRes.headers.get('Content-Type'), 'application/manifest+json; charset=utf-8');
  assert.equal(manifestRes.headers.get('X-Robots-Tag'), null);
  const manifest = JSON.parse(manifestRes.text);
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, '/?source=pwa');
  assert.ok(manifest.icons.some(i => i.sizes === '192x192' && i.src === '/icon-192.png'));
  assert.ok(manifest.icons.some(i => i.sizes === '512x512' && i.src === '/icon-512.png'));

  // 2. /sw.js (privacy-safe: only public icons cached, zero API/HTML caching)
  const swRes = await h.call('/sw.js', { headers: { 'X-FQ': null, Origin: null } });
  assert.equal(swRes.status, 200);
  assert.equal(swRes.headers.get('Content-Type'), 'text/javascript; charset=utf-8');
  assert.equal(swRes.headers.get('Service-Worker-Allowed'), '/');
  assert.equal(swRes.headers.get('Cache-Control'), 'no-cache');
  assert.match(swRes.text, /if \(!PUBLIC_ICONS\.has\(url\.pathname\)\) return;/);

  // 3. Public brand icons + pwa-guide.js directly and via /cdn-assets/*
  for (const p of ['/share-logo.png', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png']) {
    const direct = await h.call(p, { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(direct.status, 200, `${p} must return 200`);
    assert.equal(direct.headers.get('X-Robots-Tag'), null, `${p} must remain crawler/WeChat readable`);

    const cdn = await h.call('/cdn-assets' + p, { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(cdn.status, 200, `/cdn-assets${p} must return 200`);
    assert.equal(cdn.headers.get('Access-Control-Allow-Origin'), '*');
  }
  const guideDirect = await h.call('/pwa-guide.js?v=20261224-cdn4', { headers: { 'X-FQ': null, Origin: null } });
  assert.equal(guideDirect.status, 200);
  const guideCdn = await h.call('/cdn-assets/pwa-guide.js?v=20261224-cdn4', { headers: { 'X-FQ': null, Origin: null } });
  assert.equal(guideCdn.status, 200);
});

test('WeChat Share & PWA 2: concise WeChat share title/description (no truncation), 300x300 DOM thumb, and Shanghai CDN rewrite on /login and authenticated /', async () => {
  const CDN = 'https://fq-static.yijiexingtu.com';
  const h = await createWorkerHarness({ STATIC_CDN_ORIGIN: CDN });
  try {
    const loginRes = await h.call('/login', { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(loginRes.status, 200);

    // Concise WeChat-safe title (<= 24 chars) and description (<= 36 chars)
    const ogTitle = loginRes.text.match(/<meta property="og:title" content="([^"]+)">/)?.[1] || '';
    const ogDesc = loginRes.text.match(/<meta property="og:description" content="([^"]+)">/)?.[1] || '';
    assert.ok(ogTitle.length > 0 && ogTitle.length <= 24, `og:title must fit WeChat 2 lines cleanly (${ogTitle.length} chars)`);
    assert.ok(ogDesc.length > 0 && ogDesc.length <= 36, `og:description must fit WeChat 2 lines cleanly (${ogDesc.length} chars)`);

    // Shanghai CDN fast share-logo + 300x300 DOM thumbnail hook + manifest + pwa-guide.js
    assert.ok(loginRes.text.includes(`<meta property="og:image" content="${CDN}/cdn-assets/share-logo.png">`));
    assert.ok(loginRes.text.includes(`<meta itemprop="image" content="${CDN}/cdn-assets/share-logo.png">`));
    assert.ok(loginRes.text.includes(`<img src="${CDN}/cdn-assets/share-logo.png" data-fallback="/share-logo.png" class="fq-wx-thumb" width="300" height="300"`));
    assert.ok(loginRes.text.includes('<link rel="manifest" href="/manifest.webmanifest">'));
    assert.ok(loginRes.text.includes(`<link rel="apple-touch-icon" sizes="180x180" href="${CDN}/cdn-assets/apple-touch-icon.png">`));
    assert.match(loginRes.text, /<script src="https:\/\/fq-static\.yijiexingtu\.com\/cdn-assets\/pwa-guide\.js\?v=[^"]+" data-fallback="\/pwa-guide\.js\?v=[^"]+" defer><\/script>/);

    // Authenticated workbench (/) also carries full WeChat share card metadata & PWA hooks
    const setup = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup_pwa', password: 'SupPassword2026', demo: false },
    });
    const supCookie = extractCookie(setup.headers);
    const appRes = await h.call('/', { cookie: supCookie });
    assert.equal(appRes.status, 200);
    assert.ok(appRes.text.includes(`<meta property="og:image" content="${CDN}/cdn-assets/share-logo.png">`));
    assert.ok(appRes.text.includes('class="fq-wx-thumb" width="300" height="300"'));
    assert.ok(appRes.text.includes('<link rel="manifest" href="/manifest.webmanifest">'));
    assert.ok(appRes.text.includes('pwa-guide.js'));
  } finally {
    h.db.close();
  }
});

test('WeChat Share & PWA 3: pwa-guide.js renders tailored banners & guides for WeChat, iOS Safari, Android Chrome, Desktop Chrome, and skips /embed-login', async () => {
  const guideSrc = await readText('public/apply/pwa-guide.js');

  function runGuide({ ua, pathname = '/login', standalone = false, maxTouchPoints = 0, innerWidth = 1280, embedded = false }) {
    const winListeners = {};
    const docListeners = {};
    let swRegistered = false;
    const elementsById = new Map();
    const appendedToBody = [];
    const insertedIntoWrap = [];
    const storage = new Map();

    function makeEl(tag) {
      const classes = new Set();
      const el = {
        tagName: tag.toUpperCase(),
        id: '',
        _innerHTML: '',
        textContent: '',
        dataset: {},
        style: {},
        attrs: {},
        parentNode: null,
        firstChild: null,
        nextSibling: null,
        classList: {
          add(c) { classes.add(c); },
          remove(c) { classes.delete(c); },
          toggle(c, f) { if (f === undefined) { if (classes.has(c)) classes.delete(c); else classes.add(c); } else if (f) classes.add(c); else classes.delete(c); },
          contains(c) { return classes.has(c); },
        },
        set className(v) { classes.clear(); String(v || '').split(/\s+/).filter(Boolean).forEach(c => classes.add(c)); },
        get className() { return [...classes].join(' '); },
        set innerHTML(v) { this._innerHTML = String(v); },
        get innerHTML() { return this._innerHTML; },
        setAttribute(k, v) { this.attrs[k] = v; },
        addEventListener(type, fn) { this['_on_' + type] = fn; },
        remove() {
          if (this.id) elementsById.delete(this.id);
          const idx = appendedToBody.indexOf(this);
          if (idx >= 0) appendedToBody.splice(idx, 1);
        },
      };
      return new Proxy(el, {
        set(target, prop, val) {
          target[prop] = val;
          if (prop === 'id' && val) elementsById.set(val, target);
          return true;
        },
      });
    }

    const wrapEl = {
      firstChild: null,
      insertBefore(node) { insertedIntoWrap.push(node); return node; },
    };
    const bodyEl = makeEl('body');
    if (embedded) bodyEl.classList.add('fq-embedded');
    bodyEl.appendChild = (node) => { appendedToBody.push(node); return node; };
    bodyEl.insertBefore = (node) => { appendedToBody.push(node); return node; };

    const headEl = { appendChild(node) { if (node.id) elementsById.set(node.id, node); return node; } };
    const docEl = makeEl('html');
    docEl.dataset.cdn = 'https://fq-static.yijiexingtu.com';

    const sandbox = {
      Date,
      setTimeout,
      clearTimeout,
      localStorage: {
        getItem: (k) => storage.get(k) ?? null,
        setItem: (k, v) => storage.set(k, String(v)),
        removeItem: (k) => storage.delete(k),
      },
      location: { protocol: 'https:', hostname: 'apply.fantasmearts.com', origin: 'https://apply.fantasmearts.com', pathname },
      navigator: {
        userAgent: ua,
        platform: /iPhone|iPad/.test(ua) ? 'iPhone' : /Macintosh/.test(ua) ? 'MacIntel' : 'Win32',
        maxTouchPoints,
        standalone,
        serviceWorker: {
          register() { swRegistered = true; return Promise.resolve({}); },
        },
      },
      window: {
        innerWidth,
        navigator: null,
        matchMedia: () => ({ matches: standalone }),
        addEventListener(type, fn) { (winListeners[type] ||= []).push(fn); },
      },
      document: {
        readyState: 'complete',
        documentElement: docEl,
        head: headEl,
        body: bodyEl,
        createElement: makeEl,
        getElementById: (id) => elementsById.get(id) || null,
        querySelector: (sel) => (sel === '.wrap' || sel === '.auth-shell') ? wrapEl : null,
        addEventListener(type, fn) { (docListeners[type] ||= []).push(fn); },
      },
    };
    sandbox.window.navigator = sandbox.navigator;
    sandbox.window.document = sandbox.document;
    sandbox.window.location = sandbox.location;

    vm.createContext(sandbox);
    vm.runInContext(guideSrc, sandbox);
    for (const fn of (winListeners.load || [])) fn();

    return {
      sandbox,
      host: () => elementsById.get('fqEnvHost') || null,
      modal: () => elementsById.get('fqPwaModal') || null,
      winListeners,
      swRegistered,
      docEl,
    };
  }

  // 1. WeChat Mobile -> shows open-in-browser + mobile desktop hint, arrow modal, skips SW
  const wx = runGuide({
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 MicroMessenger/8.0.48',
    maxTouchPoints: 5,
    innerWidth: 390,
  });
  assert.equal(wx.swRegistered, false, 'WeChat WebView should skip SW registration');
  assert.match(wx.host().innerHTML, /微信中打开.*在浏览器打开.*安装到手机桌面/);
  assert.match(wx.host().innerHTML, /建议电脑端打开/);
  wx.sandbox.window.FQPWA.openGuide();
  assert.match(wx.modal().innerHTML, /fq-wx-arrow/);
  assert.match(wx.modal().innerHTML, /在默认浏览器中打开/);

  // 2. iOS Safari -> shows Add to Home Screen + desktop recommendation
  const ios = runGuide({
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1',
    maxTouchPoints: 5,
    innerWidth: 390,
  });
  assert.equal(ios.swRegistered, true);
  assert.match(ios.host().innerHTML, /安装到手机桌面/);
  assert.match(ios.host().innerHTML, /建议电脑端打开/);
  ios.sandbox.window.FQPWA.openGuide();
  assert.match(ios.modal().innerHTML, /添加到主屏幕/);

  // 3. Desktop Chrome -> captures beforeinstallprompt, prompts 1-click desktop install, hides after appinstalled
  const desk = runGuide({
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36',
    innerWidth: 1440,
  });
  assert.equal(desk.swRegistered, true);
  assert.match(desk.host().innerHTML, /电脑桌面应用/);
  assert.equal(desk.host().innerHTML.includes('建议电脑端打开'), false, 'Desktop must not show mobile desktop tip');

  let prompted = false;
  const bipEvent = {
    preventDefault() {},
    prompt() { prompted = true; },
    userChoice: Promise.resolve({ outcome: 'accepted' }),
  };
  for (const fn of (desk.winListeners.beforeinstallprompt || [])) fn(bipEvent);
  assert.match(desk.host().innerHTML, /立即安装桌面应用/);
  const ok = await desk.sandbox.window.FQPWA.install();
  assert.equal(prompted, true);
  assert.equal(ok, true);
  assert.equal(desk.host().innerHTML, '', 'Desktop banner must hide immediately after PWA installation');
  assert.equal(desk.docEl.classList.contains('fq-pwa-installed'), true);

  // 4. /embed-login -> renders ZERO guide banner
  const embed = runGuide({
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0.0.0',
    pathname: '/embed-login',
    embedded: true,
  });
  assert.equal(embed.host(), null);
});
