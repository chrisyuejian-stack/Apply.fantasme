import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

const root = new URL('../../', import.meta.url);
const readText = (rel) => readFile(new URL(rel, root), 'utf8');

test('SEO/GEO 1: /robots.txt, /sitemap.xml, /llms.txt return real non-HTML responses with zero D1 dependency and exact content', async () => {
  // Even when APPLY_DB is completely unavailable, crawler files must return 200 directly
  const brokenDb = {
    prepare() { throw new Error('D1 should not be touched by crawler endpoints'); },
    batch() { throw new Error('D1 should not be touched by crawler endpoints'); }
  };
  const h = await createWorkerHarness({ APPLY_DB: brokenDb });

  // 1. /robots.txt
  const robotsGet = await h.call('/robots.txt', { headers: { 'X-FQ': null, Origin: null } });
  assert.equal(robotsGet.status, 200);
  assert.equal(robotsGet.headers.get('Content-Type'), 'text/plain; charset=utf-8');
  assert.equal(robotsGet.headers.get('X-Robots-Tag'), null);
  assert.equal(robotsGet.text.includes('<!doctype html>'), false);
  assert.equal(robotsGet.text, await readText('public/robots.txt'));

  const requiredBots = [
    'Baiduspider',
    'Baiduspider-render',
    'Bytespider',
    'Sogou web spider',
    'Sogou inst spider',
    'YisouSpider',
    '360Spider',
    'Bingbot',
    'Googlebot',
    'OAI-SearchBot',
    'PerplexityBot',
    'Claude-SearchBot',
  ];
  for (const bot of requiredBots) {
    assert.ok(robotsGet.text.includes(`User-agent: ${bot}\n`), `robots.txt must declare User-agent: ${bot}`);
  }
  assert.ok(robotsGet.text.includes('Allow: /login\n'));
  for (const disallow of [
    '/api/',
    '/student/',
    '/staff/',
    '/admin/',
    '/advisor/',
    '/essay/',
    '/invite/',
    '/reset/',
    '/files/',
  ]) {
    assert.ok(robotsGet.text.includes(`Disallow: ${disallow}\n`), `robots.txt must disallow ${disallow}`);
  }
  assert.ok(robotsGet.text.includes('Sitemap: https://apply.fantasmearts.com/sitemap.xml'));
  assert.ok(robotsGet.text.includes('Sitemap: https://www.fantasmearts.com/sitemap.xml'));

  const robotsHead = await h.call('/robots.txt', { method: 'HEAD', headers: { 'X-FQ': null, Origin: null } });
  assert.equal(robotsHead.status, 200);
  assert.equal(robotsHead.headers.get('Content-Type'), 'text/plain; charset=utf-8');
  assert.equal(robotsHead.text, '');

  const robotsPost = await h.call('/robots.txt', { method: 'POST', body: {} });
  assert.equal(robotsPost.status, 405);
  assert.equal(robotsPost.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

  // 2. /sitemap.xml
  const sitemapGet = await h.call('/sitemap.xml', { headers: { 'X-FQ': null, Origin: null } });
  assert.equal(sitemapGet.status, 200);
  assert.equal(sitemapGet.headers.get('Content-Type'), 'application/xml; charset=utf-8');
  assert.equal(sitemapGet.headers.get('X-Robots-Tag'), null);
  assert.equal(sitemapGet.text, await readText('public/sitemap.xml'));
  const locs = [...sitemapGet.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(locs, ['https://apply.fantasmearts.com/login'], 'sitemap.xml must index ONLY /login');

  // 3. /llms.txt
  const llmsGet = await h.call('/llms.txt', { headers: { 'X-FQ': null, Origin: null } });
  assert.equal(llmsGet.status, 200);
  assert.equal(llmsGet.headers.get('Content-Type'), 'text/markdown; charset=utf-8');
  assert.equal(llmsGet.headers.get('X-Robots-Tag'), null);
  assert.equal(llmsGet.text, await readText('public/llms.txt'));
  assert.ok(llmsGet.text.includes('https://www.fantasmearts.com/'));
  assert.ok(llmsGet.text.includes('https://www.fantasmearts.com/platform'));
  assert.ok(llmsGet.text.includes('https://www.fantasmearts.com/llms-full.txt'));
  assert.ok(llmsGet.text.includes('6 阶段'));
  assert.ok(llmsGet.text.includes('0 密码留存'));
  assert.equal(llmsGet.text.includes('req-snapshot'), false, 'llms.txt must not expose internal req-snapshot endpoint');
});

test('SEO/GEO 2: strict X-Robots-Tag on all private/API/non-login routes, SPA 200 fallback eliminated, and internal req-snapshot stays protected', async () => {
  const h = await createWorkerHarness({ REQ_API_TOKEN: 'test-internal-req-token-2026-secure' });
  try {
    const setup = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '系统主管', username: 'sup_seo', password: 'SupPassword2026', demo: false },
    });
    assert.equal(setup.status, 200);
    assert.equal(setup.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');
    const supCookie = extractCookie(setup.headers);

    // Anonymous /login and its public render assets must NOT have X-Robots-Tag: noindex
    for (const pubPath of ['/login', '/login.js', '/logo.png', '/robots.txt', '/sitemap.xml', '/llms.txt']) {
      const res = await h.call(pubPath, { headers: { 'X-FQ': null, Origin: null } });
      assert.equal(res.status, 200, `${pubPath} should return 200`);
      assert.equal(res.headers.get('X-Robots-Tag'), null, `${pubPath} must not carry X-Robots-Tag`);
    }

    // Disallowed / private / nonexistent routes must return 404 (never 200 SPA HTML) + X-Robots-Tag
    for (const privPath of [
      '/student/',
      '/student/stu-1',
      '/staff/',
      '/admin/',
      '/advisor/',
      '/essay/',
      '/invite/',
      '/reset/',
      '/files/',
      '/nonexistent-spa-probe',
    ]) {
      for (const cookie of ['', supCookie]) {
        const res = await h.call(privPath, { cookie, headers: { 'X-FQ': null, Origin: null } });
        assert.equal(res.status, 404, `${privPath} (auth=${!!cookie}) must return 404, not 200 SPA shell`);
        assert.equal(res.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive', `${privPath} must carry X-Robots-Tag`);
        assert.equal(res.text.includes('<!doctype html>'), false);
      }
    }

    // Root, app assets, embed-login, login.html, __portal, and API endpoints must carry X-Robots-Tag
    const rootAnon = await h.call('/', { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(rootAnon.status, 302);
    assert.equal(rootAnon.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

    const rootAuth = await h.call('/', { cookie: supCookie });
    assert.equal(rootAuth.status, 200);
    assert.equal(rootAuth.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

    const loginWhenAuthed = await h.call('/login', { cookie: supCookie });
    assert.equal(loginWhenAuthed.status, 302);
    assert.equal(loginWhenAuthed.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

    for (const p of ['/login.html', '/embed-login', '/__portal', '/app/app.js', '/api/setup-status', '/api/diy/status', '/api/ai/status']) {
      const res = await h.call(p, { headers: { 'X-FQ': null, Origin: null } });
      assert.equal(res.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive', `${p} must carry X-Robots-Tag`);
    }

    const appAuthed = await h.call('/app/app.js', { cookie: supCookie });
    assert.equal(appAuthed.status, 200);
    assert.equal(appAuthed.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

    const aiAuthed = await h.call('/api/ai/status', { cookie: supCookie });
    assert.equal(aiAuthed.status, 200);
    assert.equal(aiAuthed.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

    // Internal req-snapshot remains strictly Bearer-protected and carries X-Robots-Tag
    const snapAnon = await h.call('/api/internal/req-snapshot', { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(snapAnon.status, 401);
    assert.equal(snapAnon.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

    const snapAuthed = await h.call('/api/internal/req-snapshot', {
      headers: { 'X-FQ': null, Origin: null, Authorization: 'Bearer test-internal-req-token-2026-secure' },
    });
    assert.equal(snapAuthed.status, 200);
    assert.equal(snapAuthed.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');
  } finally {
    h.db.close();
  }
});

test('SEO/GEO 3: /login HTML domestic SEO meta, Open Graph, WeChat itemprop, WebApplication JSON-LD, footer links, <noscript>, and /embed-login noindex isolation', async () => {
  const h = await createWorkerHarness();
  try {
    const loginRes = await h.call('/login', { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(loginRes.status, 200);
    const html = loginRes.text;

    // 1. /login must NOT have noindex meta, whereas /embed-login and app/index.html MUST keep noindex
    assert.equal(/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html), false, '/login must be indexable');

    const embedRes = await h.call('/embed-login', { headers: { 'X-FQ': null, Origin: null } });
    assert.equal(embedRes.status, 200);
    assert.match(embedRes.text, /<meta name="robots" content="noindex,nofollow,noarchive">/);
    assert.equal(embedRes.headers.get('X-Robots-Tag'), 'noindex, nofollow, noarchive');

    const appIndexHtml = await readText('public/apply/app/index.html');
    assert.match(appIndexHtml, /<meta name="robots" content="noindex,nofollow">/);

    // 2. Canonical, title, description, keywords
    assert.ok(html.includes('<link rel="canonical" href="https://apply.fantasmearts.com/login">'));
    assert.ok(html.includes('<title>登录 / 免费注册 · 枫琴申请工作站（音乐留学申请管理系统）· 枫琴国际艺术</title>'));
    assert.ok(html.includes('<meta name="description" content="枫琴申请工作站登录与免费自主注册入口：面向英美音乐留学学员、家长与DIY自主申请者的透明化申请工作台，6阶段逐校追踪选校、曲目、考试日程与文书定稿，0密码留存。">'));
    assert.ok(html.includes('<meta name="keywords" content="枫琴申请工作站,枫琴申请管理系统,音乐留学申请工作台,音乐留学DIY免费工具,枫琴国际艺术">'));

    // 3. Open Graph & WeChat/QQ itemprop
    assert.ok(html.includes('<meta property="og:type" content="website">'));
    assert.ok(html.includes('<meta property="og:site_name" content="枫琴国际艺术学院">'));
    assert.ok(html.includes('<meta property="og:locale" content="zh_CN">'));
    assert.ok(html.includes('<meta property="og:url" content="https://apply.fantasmearts.com/login">'));
    assert.ok(html.includes('<meta property="og:title" content="登录 / 免费注册 · 枫琴申请工作站（音乐留学申请管理系统）· 枫琴国际艺术">'));
    assert.ok(html.includes('<meta property="og:image" content="https://www.fantasmearts.com/assets/img/hero-hall.jpg">'));
    assert.ok(html.includes('<meta itemprop="name" content="登录 / 免费注册 · 枫琴申请工作站（音乐留学申请管理系统）· 枫琴国际艺术">'));
    assert.ok(html.includes('<meta itemprop="description" content="枫琴申请工作站登录与免费自主注册入口：面向英美音乐留学学员、家长与DIY自主申请者的透明化申请工作台，6阶段逐校追踪选校、曲目、考试日程与文书定稿，0密码留存。">'));
    assert.ok(html.includes('<meta itemprop="image" content="https://www.fantasmearts.com/assets/img/hero-hall.jpg">'));

    // 4. WebApplication JSON-LD valid JSON & linked to https://www.fantasmearts.com/platform
    const ldMatch = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
    assert.ok(ldMatch, 'Must embed application/ld+json block');
    const ld = JSON.parse(ldMatch[1]);
    assert.equal(ld['@type'], 'WebApplication');
    assert.equal(ld.url, 'https://apply.fantasmearts.com/login');
    assert.equal(ld.mainEntityOfPage, 'https://www.fantasmearts.com/platform');
    assert.equal(ld.isPartOf?.url, 'https://www.fantasmearts.com/platform');

    // 5. Bottom lightweight links & <noscript> Chinese summary
    assert.ok(html.includes('href="https://www.fantasmearts.com/platform"'));
    assert.ok(html.includes('了解枫琴申请工作站功能介绍'));
    assert.ok(html.includes('href="https://selftest.fantasmearts.com/"'));
    assert.ok(html.includes('3 分钟免费音乐留学测评'));
    assert.match(html, /<noscript>[\s\S]*?枫琴申请工作站[\s\S]*?6 阶段[\s\S]*?0 网申平台密码留存[\s\S]*?<\/noscript>/);
  } finally {
    h.db.close();
  }
});
