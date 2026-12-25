import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness } from './helpers.mjs';

test('UTM QR redirect preserves query string, /api/utm same-origin proxy works, and CSP connect-src stays self-only', async () => {
  const h = await createWorkerHarness();
  const qs = '?utm_source=wechat_moments&utm_medium=qr_poster&utm_campaign=CMP-NY2026&utm_content=MP-NY26-W1-P';

  // 1. Anonymous root redirect preserves full UTM query string
  const redir = await h.call('/' + qs);
  assert.equal(redir.status, 302);
  assert.equal(redir.headers.get('location'), 'https://apply.test/login' + qs);

  // 2. /login keeps strict connect-src 'self'
  const loginRes = await h.call('/login' + qs);
  assert.equal(loginRes.status, 200);
  const csp = loginRes.headers.get('content-security-policy') || '';
  assert.match(csp, /connect-src 'self'/);

  // 3. Same-origin POST /api/utm requires X-FQ: 1 and accepts beacons cleanly
  const blocked = await h.call('/api/utm', {
    method: 'POST',
    headers: { 'X-FQ': null },
    body: { event_type: 'pageview' }
  });
  assert.equal(blocked.status, 403);

  const ok = await h.call('/api/utm', {
    method: 'POST',
    body: { event_type: 'pageview', utm_source: 'wechat_moments', utm_campaign: 'CMP-NY2026', utm_content: 'MP-NY26-W1-P' }
  });
  assert.equal(ok.status, 200);
  assert.deepEqual(ok.data, { ok: true });

  // 4. login.js captures first-touch UTM and passes it into /diy/register
  const loginJs = await readFile(new URL('../../public/apply/login.js', import.meta.url), 'utf8');
  assert.match(loginJs, /fq_utm_v1/);
  assert.match(loginJs, /\/api\/utm/);
  assert.match(loginJs, /autoLogin:\s*true,\s*utm/);
  h.db.close();
});

test('entry.js forwards ctx.waitUntil, BRAND_HUB_ORIGIN, and BRAND_BRIDGE_KEY to Brand Hub relay on /api/utm and /api/diy/register', async () => {
  const h = await createWorkerHarness({
    BRAND_HUB_ORIGIN: 'https://brand-hub.test',
    BRAND_BRIDGE_KEY: 'bridge-secret-2026',
  });
  const calls = [];
  const waitTasks = [];
  const origFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), method: init?.method, headers: init?.headers || {}, body: JSON.parse(init?.body || '{}') });
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const ctx = { waitUntil(p) { waitTasks.push(Promise.resolve(p)); } };
  try {
    const utmReq = new Request('https://apply.test/api/utm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-FQ': '1', Origin: 'https://apply.test', 'User-Agent': 'MicroMessenger/8.0' },
      body: JSON.stringify({ event_type: 'engage', utm_source: 'wechat_moments', utm_campaign: 'CMP-NY2026' }),
    });
    const utmRes = await h.worker.fetch(utmReq, h.env, ctx);
    assert.equal(utmRes.status, 200);

    const regReq = new Request('https://apply.test/api/diy/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-FQ': '1', Origin: 'https://apply.test' },
      body: JSON.stringify({
        phone: '13922224444',
        name: '留资测试学员',
        wechat: 'wx_lead_2026',
        password: 'DiyPassword2026',
        level: 'PG',
        season: '2027 Fall',
        majorId: 'piano',
        agree: true,
        autoLogin: true,
        utm: { utm_source: 'wechat_moments', utm_medium: 'qr_poster', utm_campaign: 'CMP-NY2026', utm_content: 'MP-NY26-W1-P' },
      }),
    });
    const regRes = await h.worker.fetch(regReq, h.env, ctx);
    assert.equal(regRes.status, 200);

    await Promise.all(waitTasks);
    assert.equal(waitTasks.length, 2, 'Both /api/utm and /api/diy/register must register relay fetch via ctx.waitUntil');
    assert.equal(calls.length, 2);

    const utmCall = calls.find(c => c.url === 'https://brand-hub.test/t/e');
    assert.ok(utmCall);
    assert.equal(utmCall.headers['X-FQ-Bridge-Key'], 'bridge-secret-2026');
    assert.equal(utmCall.headers['X-FQ-Source'], 'apply');
    assert.equal(utmCall.body.is_wechat, true);
    assert.equal(utmCall.body.event_type, 'engage');

    const leadCall = calls.find(c => c.url === 'https://brand-hub.test/t/lead');
    assert.ok(leadCall);
    assert.equal(leadCall.headers['X-FQ-Bridge-Key'], 'bridge-secret-2026');
    assert.equal(leadCall.body.lead_type, 'diy_register');
    assert.equal(leadCall.body.utm_source, 'wechat_moments');
    assert.equal(leadCall.body.utm_campaign, 'CMP-NY2026');
    assert.match(leadCall.body.contact, /13922224444.*wx_lead_2026/);
  } finally {
    globalThis.fetch = origFetch;
    h.db.close();
  }
});

