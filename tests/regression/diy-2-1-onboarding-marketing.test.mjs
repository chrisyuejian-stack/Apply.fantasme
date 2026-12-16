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
      assert.ok(loginPage.text.includes('<svg class="fq-wm"'), '/login hero must render inline pure-graphic Fantasme SVG watermark');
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
        'diyGetPaywallSpec',
        'diyRecommendSchools',
        'diyTierQuotas',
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
        assert.ok(appJs.includes(symbol), `Built app.js must include DIY 2.2 symbol: ${symbol}`);
      }
      // Verify Step 3 escapes custom school system field and diySaveOnboarding serializes onto sa queue
      assert.ok(appJs.includes('a(firstApp.system || "学校官网网申")'), 'Step 3 must HTML-escape firstApp.system');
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

  await t.test('6. DIY 2.2 线索深度收集与微信添加漏斗：wechat/wechatAdded/grade/budgetNote 持久化、主管 advisorWechat 与导出脱敏', async () => {
    const { h, sup } = await setupDiy21Env();
    try {
      const cfgSave = await h.call('/api/diy-admin/config', {
        method: 'PUT',
        cookie: sup,
        body: {
          advisorWechat: 'Fantasme_Music_01',
        },
      });
      assert.equal(cfgSave.status, 200);
      assert.equal(cfgSave.data.config.advisorWechat, 'Fantasme_Music_01');

      const reg = await h.call('/api/diy/register', {
        method: 'POST',
        body: {
          phone: '13900006666',
          wechat: 'pop_singer_wx',
          name: '林伯克',
          password: 'DiyPassword2026',
          level: 'UG',
          majorId: 'popvoice',
          season: '2027 Fall',
          agree: true,
          autoLogin: true,
        },
      });
      assert.equal(reg.status, 200);
      const diyCookie = extractCookie(reg.headers, '__Host-fq_diy');

      const prof = await h.call('/api/diy/profile', {
        method: 'POST',
        cookie: diyCookie,
        body: {
          wechat: '13900006666',
          wechatAdded: true,
          grade: '高二在读',
          budgetNote: '希望评估伯克利流行演唱奖学金与作品集曲风搭配',
          countries: '美国, 英国',
          lang: 'Duolingo 115 / IELTS 6.0',
        },
      });
      assert.equal(prof.status, 200);
      assert.equal(prof.data.me.wechat, '13900006666');
      assert.equal(prof.data.me.wechatAdded, true);
      assert.equal(prof.data.me.grade, '高二在读');
      assert.equal(prof.data.me.budgetNote, '希望评估伯克利流行演唱奖学金与作品集曲风搭配');

      const boot = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      assert.equal(boot.data.config.advisorWechat, 'Fantasme_Music_01');
      assert.equal(boot.data.me.wechat, '13900006666');
      assert.equal(boot.data.me.wechatAdded, true);

      // Supervisor DIY admin state sees full lead capture fields
      const adminState = await h.call('/api/diy-admin/state', { cookie: sup });
      const acctRow = adminState.data.accounts.find(a => a.phone === '13900006666');
      assert.ok(acctRow);
      assert.equal(acctRow.wechat, '13900006666');
      assert.equal(acctRow.wechatAdded, true);
      assert.equal(acctRow.grade, '高二在读');
      assert.equal(acctRow.budgetNote, '希望评估伯克利流行演唱奖学金与作品集曲风搭配');

      // Student backup export includes lead fields while masking phone
      const exp = await h.call('/api/diy/export', { cookie: diyCookie });
      assert.equal(exp.status, 200);
      assert.ok(exp.data.account.phone.includes('****'));
      assert.equal(exp.data.account.wechat, '13900006666');
      assert.equal(exp.data.account.wechatAdded, true);
      assert.equal(exp.data.account.grade, '高二在读');
    } finally {
      h.db.close();
    }
  });

  await t.test('7. DIY 2.2 15所英美音乐名校（含伯克利/茱莉亚）、旧库无损增量补齐、专业推荐配置与 3/5/8/全库四档阶梯', async () => {
    const { h, sup } = await setupDiy21Env();
    try {
      const reg = await h.call('/api/diy/register', {
        method: 'POST',
        body: {
          phone: '13900007777',
          name: '流行演唱学员',
          password: 'DiyPassword2026',
          level: 'UG',
          majorId: 'popvoice',
          season: '2027 Fall',
          agree: true,
          autoLogin: true,
        },
      });
      const diyCookie = extractCookie(reg.headers, '__Host-fq_diy');
      const boot1 = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      assert.equal(boot1.status, 200);

      const schoolIds = boot1.data.reqdb.schools.map(s => s.id);
      assert.equal(schoolIds.length, 15, 'Built-in reqdb must provide 15 UK + US conservatories');
      for (const usId of ['berklee', 'juilliard', 'nec', 'msm', 'curtis', 'peabody']) {
        assert.ok(schoolIds.includes(usId), `Built-in reqdb must include US conservatory: ${usId}`);
      }
      const berkleeMeta = boot1.data.reqdb.schools.find(s => s.id === 'berklee');
      assert.equal(berkleeMeta.country, 'US');
      assert.ok(Array.isArray(berkleeMeta.offers?.UG) && berkleeMeta.offers.UG.includes('popvoice'));
      assert.equal(boot1.data.config.majorSchools.popvoice[0], 'berklee', 'Berklee must be #1 recommended school for popvoice');

      // Simulate an existing production 9-school fantasme-reqdb head and verify additive sync restores the 6 US schools without clobbering existing schools
      const headRow = JSON.parse(h.db.raw.prepare("SELECT value FROM meta WHERE key='reqdb:head'").get().value);
      const legacyHead = {
        ...headRow,
        format: 'fantasme-reqdb',
        schools: headRow.schools.filter(s => !['berklee', 'juilliard', 'nec', 'msm', 'curtis', 'peabody'].includes(s.id)),
      };
      assert.equal(legacyHead.schools.length, 9);
      h.db.raw.prepare("UPDATE meta SET value=? WHERE key='reqdb:head'").run(JSON.stringify(legacyHead));
      h.db.raw.prepare("DELETE FROM meta WHERE key='reqdb:school:berklee'").run();
      // Simulate cold Worker isolate startup against the existing 9-school D1 database
      h.env.APPLY_DB = { prepare: h.db.prepare.bind(h.db), batch: h.db.batch.bind(h.db), exec: h.db.exec?.bind(h.db), raw: h.db.raw };

      const bootAfterSync = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      assert.equal(bootAfterSync.data.reqdb.schools.length, 15, 'Additive sync must backfill 6 US conservatories into legacy 9-school fantasme-reqdb');

      // Unlock Berklee on free tier and verify records include popvoice requirements
      const unlock1 = await h.call('/api/diy/reqdb/unlock', { method: 'POST', cookie: diyCookie, body: { schoolId: 'berklee' } });
      assert.equal(unlock1.status, 200);
      assert.ok(unlock1.data.records.length >= 2);
      assert.equal((await h.call('/api/diy/reqdb/unlock', { method: 'POST', cookie: diyCookie, body: { schoolId: 'leeds' } })).status, 200);
      assert.equal((await h.call('/api/diy/reqdb/unlock', { method: 'POST', cookie: diyCookie, body: { schoolId: 'trinity' } })).status, 200);
      // 4th unlock blocked on free tier (quota = 3)
      assert.equal((await h.call('/api/diy/reqdb/unlock', { method: 'POST', cookie: diyCookie, body: { schoolId: 'rncm' } })).status, 403);

      // Supervisor customizes quotas (4 / 6 / 9) and majorSchools recommendation order
      const customCfg = await h.call('/api/diy-admin/config', {
        method: 'PUT',
        cookie: sup,
        body: {
          freeSchoolQuota: 4,
          starterSchoolQuota: 6,
          proSchoolQuota: 9,
          majorSchools: { popvoice: ['berklee', 'msm', 'leeds'] },
        },
      });
      assert.equal(customCfg.status, 200);
      assert.equal(customCfg.data.config.freeSchoolQuota, 4);
      assert.equal(customCfg.data.config.starterSchoolQuota, 6);
      assert.equal(customCfg.data.config.proSchoolQuota, 9);
      assert.deepEqual(customCfg.data.config.majorSchools.popvoice, ['berklee', 'msm', 'leeds']);

      // Now 4th unlock succeeds under customized freeSchoolQuota=4, and 5th is blocked
      assert.equal((await h.call('/api/diy/reqdb/unlock', { method: 'POST', cookie: diyCookie, body: { schoolId: 'rncm' } })).status, 200);
      assert.equal((await h.call('/api/diy/reqdb/unlock', { method: 'POST', cookie: diyCookie, body: { schoolId: 'ram' } })).status, 403);
    } finally {
      h.db.close();
    }
  });

  await t.test('8. 商业化视觉与文案成熟度审计：端正内收水印、翡翠绿完成态、零内部/工程术语泄露', async () => {
    const loginHtml = await readFile(new URL('../../public/apply/login.html', import.meta.url), 'utf8');
    const appJs = await readFile(new URL('../../public/apply/app/app.js', import.meta.url), 'utf8');
    const aiJs = await readFile(new URL('../../public/apply/app/ai.js', import.meta.url), 'utf8');
    const serverAi = await readFile(new URL('../../src/server/ai.js', import.meta.url), 'utf8');

    // Watermark must be upright (no crooked -6deg rotation or negative -14px edge clipping)
    assert.ok(!loginHtml.includes('rotate(-6deg)'), 'login.html watermark must not be tilted -6deg');
    assert.ok(!appJs.includes('rotate(-6deg)'), 'app.js watermark must not be tilted -6deg');
    assert.ok(!appJs.includes('right:-14px;bottom:-14px'), 'app.js watermark must not clip card corner at -14px');

    // Emerald-green confirmation & completion UI classes present
    for (const cls of ['.toast.ok', '.btn.ok-done', '.diy-wx-card.done', '.diy-ob-step.done', '.diy-ob-chip.on', '.diy-task-row.done']) {
      assert.ok(appJs.includes(cls), `app.js must define emerald completion style: ${cls}`);
    }

    // Forbidden engineering / backend / internal jargon must never appear in student-facing bundles
    const forbiddenInStudentBundles = [
      '（主管后台上传）',
      '配置 DEEPSEEK_API_KEY',
      '专属防爬水印',
      '快照水印：',
      '点「保存」才会落盘',
      '正在按需加载该校要求',
      '零服务器传文件',
      '单事务完整迁入',
      '4-Tab 工作台',
      '二维矩阵',
      '历史快照回滚',
    ];
    for (const phrase of forbiddenInStudentBundles) {
      assert.ok(!loginHtml.includes(phrase), `login.html must not expose internal jargon: ${phrase}`);
      assert.ok(!appJs.includes(phrase), `app.js must not expose internal jargon: ${phrase}`);
      assert.ok(!aiJs.includes(phrase), `ai.js must not expose internal jargon: ${phrase}`);
    }
    assert.ok(!serverAi.includes('配置 DEEPSEEK_API_KEY'), 'server/ai.js must not leak DEEPSEEK_API_KEY env var name to clients');
  });

  await t.test('9. 预审 Must-fix 回归：AI 选校建议(@classical 美校匹配与 DIY 视角)、并发 /request+/profile CAS 重试与付费档位 grants.all 兼容', async () => {
    const h = await createWorkerHarness({ DEEPSEEK_API_KEY: 'sk-test-diy22' });
    const prevHook = globalThis.__fqaiModelHook;
    try {
      const supSetup = await h.call('/api/setup', {
        method: 'POST',
        body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup', password: 'SupPassword2026', demo: false },
      });
      const sup = extractCookie(supSetup.headers);

      const reg = await h.call('/api/diy/register', {
        method: 'POST',
        body: {
          phone: '13900008888',
          name: '古典钢琴学员',
          password: 'DiyPassword2026',
          level: 'UG',
          majorId: 'piano',
          season: '2027 Fall',
          agree: true,
          autoLogin: true,
        },
      });
      const diyCookie = extractCookie(reg.headers, '__Host-fq_diy');
      const boot0 = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      const acctId = boot0.data.me.id;

      // Unlock Juilliard (whose audition record uses majors: ['@classical']) and test /api/diy/ai/run action:'schools'
      assert.equal((await h.call('/api/diy/reqdb/unlock', { method: 'POST', cookie: diyCookie, body: { schoolId: 'juilliard' } })).status, 200);

      let seenSchoolPayload = null;
      globalThis.__fqaiModelHook = async (_cfg, body) => {
        seenSchoolPayload = JSON.parse(body.messages.find(m => m.role === 'user').content);
        return {
          choices: [{
            message: {
              content: JSON.stringify({
                summary: '建议优先关注茱莉亚音乐学院古典钢琴本科要求。',
                table: '| 学校 | 院校库条目 | 语言要求 | 下一个截止 | 差距 |\n|---|---|---|---|---|\n| Juilliard | [[juilliard-aud-classical]] | TOEFL 73 / IELTS 6.0 | 2026-12-01 | 待确认 |',
                excluded: '其余院校尚未解锁。',
                cards: [],
              }),
            },
          }],
          usage: { prompt_tokens: 40, completion_tokens: 30 },
        };
      };

      const aiRes = await h.call('/api/diy/ai/run', {
        method: 'POST',
        cookie: diyCookie,
        body: { action: 'schools', studentId: acctId },
      });
      assert.equal(aiRes.status, 200);
      assert.ok(aiRes.text.includes('我的选校定位与梯队建议'), 'DIY schools action must succeed with DIY student title');
      assert.ok(seenSchoolPayload?.data?.candidates?.some(c => c.school === 'juilliard'), 'fqaiActSchools must match @classical records on Juilliard for piano major');

      // Concurrent POST /api/diy/request and POST /api/diy/profile must both succeed via CAS retry
      const [reqRes, profRes] = await Promise.all([
        h.call('/api/diy/request', { method: 'POST', cookie: diyCookie, body: { kind: 'service', ref: 'pro_899' } }),
        h.call('/api/diy/profile', { method: 'POST', cookie: diyCookie, body: { wechatAdded: true } }),
      ]);
      assert.equal(reqRes.status, 200);
      assert.equal(profRes.status, 200);
      const boot1 = await h.call('/api/diy/bootstrap', { cookie: diyCookie });
      assert.equal(boot1.data.me.wechatAdded, true);
      assert.equal(boot1.data.me.requests.length, 1);

      // Active paid starter_599 with supervisor grants.all = true must receive allSchools = true
      assert.equal((await h.call(`/api/diy-admin/accounts/${acctId}/activate`, {
        method: 'POST', cookie: sup, body: { plan: 'starter_599', days: 365 },
      })).status, 200);
      const grantAll = await h.call(`/api/diy-admin/accounts/${acctId}/grants`, {
        method: 'PUT', cookie: sup, body: { grants: { all: true } },
      });
      assert.equal(grantAll.status, 200);
      assert.equal(grantAll.data.me.entitlements.allSchools, true);
      assert.equal((await h.call('/api/diy/ai/status', { cookie: diyCookie })).status, 200);
    } finally {
      globalThis.__fqaiModelHook = prevHook;
      h.db.close();
    }
  });
});
