import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

async function setupDiy21Env() {
  const h = await createWorkerHarness();
  const supSetup = await h.call('/api/setup', {
    method: 'POST',
    body: {
      setupKey: h.env.APPLY_SETUP_KEY,
      name: '主管',
      username: 'sup',
      password: 'SupPassword2026',
      demo: false,
    },
  });
  assert.equal(supSetup.status, 200);
  const sup = extractCookie(supSetup.headers);
  return { h, sup };
}

test('DIY 2.1 新手首校向导、原子注册自动登录、店铺链接配置与营销视觉契约', async (t) => {
  await t.test('1. POST /api/diy/register 支持 autoLogin: true 原子签发会话并初始化 onboarding，缺省保持向后兼容', async () => {
    const { h } = await setupDiy21Env();
    try {
      // Legacy call without autoLogin: no Set-Cookie issued
      const legacyReg = await h.call('/api/diy/register', {
        method: 'POST',
        body: {
          phone: '13900001111',
          name: '向后兼容学员',
          password: 'DiyPassword2026',
          level: 'UG',
          majorId: 'piano',
          season: '2027 Fall',
          agree: true,
        },
      });
      assert.equal(legacyReg.status, 200);
      assert.equal(legacyReg.data.ok, true);
      assert.equal(Boolean(legacyReg.data.autoLogin), false);
      assert.equal(extractCookie(legacyReg.headers, '__Host-fq_diy'), '');

      // New onboarding flow with autoLogin: true
      const autoReg = await h.call('/api/diy/register', {
        method: 'POST',
        body: {
          phone: '13900002222',
          name: '首校通关新学员',
          password: 'DiyPassword2026',
          level: 'PG',
          majorId: 'violin',
          season: '2027 Fall',
          agree: true,
          autoLogin: true,
        },
      });
      assert.equal(autoReg.status, 200);
      assert.equal(autoReg.data.ok, true);
      assert.equal(autoReg.data.autoLogin, true);

      const rawSetCookie = autoReg.headers.get('set-cookie') || '';
      assert.match(rawSetCookie, /__Host-fq_diy=/);
      assert.match(rawSetCookie, /HttpOnly/i);
      assert.match(rawSetCookie, /Secure/i);
      assert.match(rawSetCookie, /SameSite=Strict/i);

      const diyCookie = extractCookie(autoReg.headers, '__Host-fq_diy');
      assert.ok(diyCookie, 'autoLogin: true must issue __Host-fq_diy cookie');

      const boot = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      assert.equal(boot.status, 200);
      assert.equal(boot.data.me.name, '首校通关新学员');
      assert.deepEqual(boot.data.me.onboarding, {
        step: 1,
        appId: '',
        skipped: false,
        dismissed: false,
        tasksDone: false,
        aiDone: false,
        completedAt: '',
      });
    } finally {
      h.db.close();
    }
  });

  await t.test('2. POST /api/diy/profile 支持 onboarding 分步持久化、免重传 name 局部更新、边界校验与到期只读拦截', async () => {
    const { h } = await setupDiy21Env();
    try {
      const reg = await h.call('/api/diy/register', {
        method: 'POST',
        body: {
          phone: '13900003333',
          name: '周小琴',
          password: 'DiyPassword2026',
          level: 'PG',
          majorId: 'piano',
          season: '2027 Fall',
          agree: true,
          autoLogin: true,
        },
      });
      const diyCookie = extractCookie(reg.headers, '__Host-fq_diy');

      // Partial onboarding update without passing name preserves existing name
      const skipStep = await h.call('/api/diy/profile', {
        method: 'POST',
        cookie: diyCookie,
        body: {
          onboarding: { step: 2, skipped: true },
        },
      });
      assert.equal(skipStep.status, 200);
      assert.equal(skipStep.data.me.name, '周小琴');
      assert.equal(skipStep.data.me.onboarding.step, 2);
      assert.equal(skipStep.data.me.onboarding.skipped, true);

      // Explicit empty name is still rejected with 400
      const emptyName = await h.call('/api/diy/profile', {
        method: 'POST',
        cookie: diyCookie,
        body: { name: '   ' },
      });
      assert.equal(emptyName.status, 400);

      // Out-of-range onboarding.step rejected with 400
      const badStep = await h.call('/api/diy/profile', {
        method: 'POST',
        cookie: diyCookie,
        body: { onboarding: { step: 9 } },
      });
      assert.equal(badStep.status, 400);

      // Unsafe appId sanitized to empty string, valid appId and step 5 completion persisted
      const badAppId = await h.call('/api/diy/profile', {
        method: 'POST',
        cookie: diyCookie,
        body: { onboarding: { step: 3, appId: '../bad/id' } },
      });
      assert.equal(badAppId.status, 200);
      assert.equal(badAppId.data.me.onboarding.appId, '');

      const finish = await h.call('/api/diy/profile', {
        method: 'POST',
        cookie: diyCookie,
        body: {
          currentSchool: '上海音乐学院',
          countries: '英国, 美国',
          lang: 'IELTS 6.0 (5.5)',
          onboarding: {
            step: 5,
            appId: 'dapp_rcm_01',
            skipped: false,
            dismissed: true,
            tasksDone: true,
            aiDone: true,
            completedAt: '2026-12-08T12:00:00.000Z',
          },
        },
      });
      assert.equal(finish.status, 200);
      assert.equal(finish.data.me.currentSchool, '上海音乐学院');
      assert.equal(finish.data.me.countries, '英国, 美国');
      assert.equal(finish.data.me.lang, 'IELTS 6.0 (5.5)');
      assert.deepEqual(finish.data.me.onboarding, {
        step: 5,
        appId: 'dapp_rcm_01',
        skipped: false,
        dismissed: true,
        tasksDone: true,
        aiDone: true,
        completedAt: '2026-12-08T12:00:00.000Z',
      });

      const boot = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      assert.equal(boot.data.me.onboarding.step, 5);
      assert.equal(boot.data.me.onboarding.appId, 'dapp_rcm_01');
      assert.equal(boot.data.me.onboarding.completedAt, '2026-12-08T12:00:00.000Z');

      // Expired paid account (readOnly) cannot mutate profile/onboarding
      h.db.raw
        .prepare('UPDATE diy_accounts SET grants = ? WHERE id = ?')
        .run(JSON.stringify({ plan: 'pro_899', expires_at: '2020-01-01T00:00:00.000Z' }), boot.data.me.id);
      const roRes = await h.call('/api/diy/profile', {
        method: 'POST',
        cookie: diyCookie,
        body: { onboarding: { dismissed: false } },
      });
      assert.equal(roRes.status, 403);
    } finally {
      h.db.close();
    }
  });

  await t.test('3. PUT /api/diy-admin/config 严格校验 shopUrl 协议并向学生 bootstrap 下发 shopUrl / shopLabel', async () => {
    const { h, sup } = await setupDiy21Env();
    try {
      const reg = await h.call('/api/diy/register', {
        method: 'POST',
        body: {
          phone: '13900004444',
          name: '测试购码链接',
          password: 'DiyPassword2026',
          level: 'UG',
          majorId: 'piano',
          season: '2027 Fall',
          agree: true,
          autoLogin: true,
        },
      });
      const diyCookie = extractCookie(reg.headers, '__Host-fq_diy');

      // DIY student cannot call /api/diy-admin/config
      assert.equal(
        (
          await h.call('/api/diy-admin/config', {
            method: 'PUT',
            cookie: diyCookie,
            body: { shopUrl: 'https://weidian.com/item.html?itemID=1' },
          })
        ).status,
        403,
      );

      // Malicious protocols rejected with 400
      for (const badUrl of ['javascript:alert(1)', 'data:text/html,<script>alert(1)</script>', 'ftp://files.example.com/code']) {
        const badRes = await h.call('/api/diy-admin/config', {
          method: 'PUT',
          cookie: sup,
          body: { shopUrl: badUrl },
        });
        assert.equal(badRes.status, 400, `Expected 400 for unsafe shopUrl: ${badUrl}`);
      }

      // Valid https shopUrl + shopLabel saved and exposed in student bootstrap
      const saveRes = await h.call('/api/diy-admin/config', {
        method: 'PUT',
        cookie: sup,
        body: {
          shopUrl: 'https://weidian.com/item.html?itemID=88991299',
          shopLabel: '前往枫琴微店自助拍码（24h自动发码）',
        },
      });
      assert.equal(saveRes.status, 200);
      assert.equal(saveRes.data.config.shopUrl, 'https://weidian.com/item.html?itemID=88991299');
      assert.equal(saveRes.data.config.shopLabel, '前往枫琴微店自助拍码（24h自动发码）');

      const boot = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      assert.equal(boot.status, 200);
      assert.equal(boot.data.config.shopUrl, 'https://weidian.com/item.html?itemID=88991299');
      assert.equal(boot.data.config.shopLabel, '前往枫琴微店自助拍码（24h自动发码）');

      // Empty string clears shopUrl cleanly
      const clearRes = await h.call('/api/diy-admin/config', {
        method: 'PUT',
        cookie: sup,
        body: { shopUrl: '', shopLabel: '' },
      });
      assert.equal(clearRes.status, 200);
      assert.equal(clearRes.data.config.shopUrl, '');
      assert.equal((await h.call('/api/diy/bootstrap', { cookie: diyCookie })).data.config.shopUrl, '');
    } finally {
      h.db.close();
    }
  });

  await t.test('4. 登录营销着陆页、/embed-login 嵌入兼容、枫琴 Logo 水印与前端向导/付费墙契约检查', async () => {
    const { h } = await setupDiy21Env();
    try {
      const loginPage = await h.call('/login');
      assert.equal(loginPage.status, 200);
      assert.ok(loginPage.text.includes('<body>'), '/login must retain literal <body> tag');
      assert.ok(loginPage.text.includes('hero-poster'), '/login must render left marketing hero poster');
      assert.ok(loginPage.text.includes('class="fq-wm" src="/logo.png"'), '/login hero must render Fantasme logo watermark');
      assert.ok(loginPage.text.includes('id="heroGoReg"'), '/login hero must include direct register CTA');

      const embedPage = await h.call('/embed-login');
      assert.equal(embedPage.status, 200);
      assert.ok(embedPage.text.includes('<body class="fq-embedded"'), '/embed-login must inject fq-embedded class on body');

      const loginJs = await readFile(new URL('../../public/apply/login.js', import.meta.url), 'utf8');
      assert.ok(loginJs.includes('autoLogin: true'), 'login.js register call must request autoLogin: true');
      assert.ok(loginJs.includes("enterApp('#/onboarding')"), 'login.js autoLogin must enter #/onboarding directly');

      const appJs = await readFile(new URL('../../public/apply/app/app.js', import.meta.url), 'utf8');
      for (const symbol of [
        'diyOnboardingPage',
        'diyOpenPaywall',
        'diyPaywallSpecs',
        'diyWmLogo',
        'fq-wm-logo',
        'fq-grad-plum',
        'fq-grad-gold',
        'diyHomeRedeemForm',
        'diyModalRedeemInput',
        'diyObStep1Form',
        'diyObStep2Form',
        'diyObStep3Form',
        'diyShopBtn',
      ]) {
        assert.ok(appJs.includes(symbol), `Built app.js must include DIY 2.1 symbol: ${symbol}`);
      }
      // Verify Step 3 escapes custom school system field and diySaveOnboarding serializes onto sa queue
      assert.ok(appJs.includes('a(firstApp.system || "学校网申")'), 'Step 3 must HTML-escape firstApp.system');
      assert.ok(appJs.includes('sa.then(() => ge.call("POST", "/diy/profile"'), 'diySaveOnboarding must serialize onto sa queue');
    } finally {
      h.db.close();
    }
  });

  await t.test('5. 并发 PUT /api/diy/t/apps/:id 与 POST /api/diy/profile 走 CAS 自动重试不丢状态', async () => {
    const { h } = await setupDiy21Env();
    try {
      const reg = await h.call('/api/diy/register', {
        method: 'POST',
        body: {
          phone: '13900005555',
          name: '并发回归学员',
          password: 'DiyPassword2026',
          level: 'PG',
          majorId: 'piano',
          season: '2027 Fall',
          agree: true,
          autoLogin: true,
        },
      });
      const diyCookie = extractCookie(reg.headers, '__Host-fq_diy');

      const [appRes, profRes] = await Promise.all([
        h.call('/api/diy/t/apps/dapp_race_1', {
          method: 'PUT',
          cookie: diyCookie,
          body: {
            id: 'dapp_race_1',
            name: 'Custom Conservatory',
            system: '<img src=x onerror=alert(1)>',
            program: 'MMus Piano',
            stage: 0,
            parts: [],
          },
        }),
        h.call('/api/diy/profile', {
          method: 'POST',
          cookie: diyCookie,
          body: {
            onboarding: { step: 3, appId: 'dapp_race_1', skipped: false },
          },
        }),
      ]);

      assert.equal(appRes.status, 200);
      assert.equal(profRes.status, 200);

      const boot = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      assert.equal(boot.data.data.apps.length, 1);
      assert.equal(boot.data.me.onboarding.step, 3);
      assert.equal(boot.data.me.onboarding.appId, 'dapp_race_1');
    } finally {
      h.db.close();
    }
  });
});
