import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

async function setupDiyAiEnv(extraEnv = {}) {
  const h = await createWorkerHarness({ DEEPSEEK_API_KEY: 'sk-test-diy2', ...extraEnv });
  const supSetup = await h.call('/api/setup', {
    method: 'POST',
    body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup', password: 'SupPassword2026', demo: false },
  });
  const sup = extractCookie(supSetup.headers);

  await h.call('/api/diy/register', {
    method: 'POST',
    body: { phone: '13812340001', name: '林小雨', password: 'DiyPassword2026', level: 'PG', majorId: 'piano', season: '2027 Fall', agree: true },
  });
  await h.call('/api/diy/register', {
    method: 'POST',
    body: { phone: '13812340002', name: '陈一凡', password: 'DiyPassword2026', level: 'UG', majorId: 'violin', season: '2027 Fall', agree: true },
  });

  const loginA = await h.call('/api/diy/login', { method: 'POST', body: { phone: '13812340001', password: 'DiyPassword2026' } });
  const diyA = extractCookie(loginA.headers, '__Host-fq_diy');
  const bootA = (await h.call('/api/diy/bootstrap', { cookie: diyA })).data;
  const acctA = bootA.me;

  const loginB = await h.call('/api/diy/login', { method: 'POST', body: { phone: '13812340002', password: 'DiyPassword2026' } });
  const diyB = extractCookie(loginB.headers, '__Host-fq_diy');
  const bootB = (await h.call('/api/diy/bootstrap', { cookie: diyB })).data;
  const acctB = bootB.me;

  return { h, sup, diyA, diyB, acctA, acctB, bootA };
}

function setDiyGrants(h, acctId, grants) {
  h.db.raw.prepare('UPDATE diy_accounts SET grants = ? WHERE id = ?').run(JSON.stringify(grants), acctId);
}

function parseSseEvents(text) {
  return String(text || '')
    .split('\n\n')
    .map(chunk => chunk.trim())
    .filter(chunk => chunk.startsWith('data: '))
    .map(chunk => JSON.parse(chunk.slice(6)));
}

test('DIY 2.0 AI 隔离网关、365天配额、解锁范围与到期只读边界', async (t) => {
  await t.test('1. 认证隔离与 mustChange 门禁：/api/diy/ai/* 与内部 /api/ai/* 双向严格隔离', async () => {
    const { h, sup, diyA, acctA } = await setupDiyAiEnv();
    try {
      // Anonymous rejected
      assert.equal((await h.call('/api/diy/ai/status')).status, 401);
      // Staff session cookie rejected on DIY AI gateway
      assert.equal((await h.call('/api/diy/ai/status', { cookie: sup })).status, 401);
      // DIY cookie rejected on internal staff AI gateway
      assert.equal((await h.call('/api/ai/status', { cookie: diyA })).status, 401);

      // Valid DIY cookie succeeds on /api/diy/ai/status
      const st = await h.call('/api/diy/ai/status', { cookie: diyA });
      assert.equal(st.status, 200);
      assert.equal(st.data.user.role, 'diy');
      assert.equal(st.data.user.plan, 'free');
      assert.equal(st.data.web, false);
      assert.equal(st.data.usage.periodLabel, '会员期');
      assert.equal(st.data.usage.limit, 2);
      assert.equal(st.data.usage.proLimit, 0);

      // Staff-only / web-only endpoints strictly blocked for DIY
      assert.equal((await h.call('/api/diy/ai/verify', { method: 'POST', cookie: diyA, body: { id: 'rcm-ug-academic' } })).status, 403);
      assert.equal((await h.call('/api/diy/ai/survival?days=90', { cookie: diyA })).status, 403);
      assert.equal((await h.call('/api/diy/ai/review-checks', { method: 'POST', cookie: diyA, body: { docId: 'd1' } })).status, 403);
      assert.equal((await h.call('/api/diy/ai/run', { method: 'POST', cookie: diyA, body: { action: 'dbscan' } })).status, 403);
      assert.equal((await h.call('/api/diy/ai/run', { method: 'POST', cookie: diyA, body: { action: 'auditAll' } })).status, 403);
      assert.equal((await h.call('/api/diy/ai/run', { method: 'POST', cookie: diyA, body: { action: 'brief' } })).status, 403);

      // mustChange = 1 blocks all /api/diy/ai/* endpoints
      h.db.raw.prepare('UPDATE diy_accounts SET must_change = 1 WHERE id = ?').run(acctA.id);
      assert.equal((await h.call('/api/diy/ai/status', { cookie: diyA })).status, 403);
      assert.equal((await h.call('/api/diy/ai/queue', { cookie: diyA })).status, 403);
    } finally {
      h.db.close();
    }
  });

  await t.test('2. 院校库解锁范围隔离、防联网越权与联系方式 PII 自动脱敏', async () => {
    const { h, diyA, acctA, acctB, bootA } = await setupDiyAiEnv();
    const prevHook = globalThis.__fqaiModelHook;
    const seenBodies = [];
    try {
      const openSchool = bootA.reqdb.schools.find(s => s.open);
      const lockedSchool = bootA.reqdb.schools.find(s => !s.open);
      assert.ok(openSchool && lockedSchool, 'Should have both open and locked schools on fresh free account');

      const openRecs = JSON.parse(h.db.raw.prepare('SELECT value FROM meta WHERE key = ?').get('reqdb:school:' + openSchool.id).value);
      const lockedRecs = JSON.parse(h.db.raw.prepare('SELECT value FROM meta WHERE key = ?').get('reqdb:school:' + lockedSchool.id).value);
      assert.ok(openRecs.length && lockedRecs.length);

      assert.equal((await h.call(`/api/diy/ai/record/${encodeURIComponent(openRecs[0].id)}`, { cookie: diyA })).status, 200);
      assert.equal((await h.call(`/api/diy/ai/record/${encodeURIComponent(lockedRecs[0].id)}`, { cookie: diyA })).status, 403);

      // Cross-tenant studentId probe blocked (emits error event on SSE stream)
      const crossRes = await h.call('/api/diy/ai/run', {
        method: 'POST',
        cookie: diyA,
        body: { action: 'check', studentId: acctB.id },
      });
      const crossEvents = parseSseEvents(crossRes.text);
      assert.ok(crossEvents.some(e => e.type === 'error'), 'Cross-tenant studentId must be rejected');

      // Chat: verify_record tool stripped even if web:true passed; locked school tool call blocked; PII scrubbed
      let round = 0;
      globalThis.__fqaiModelHook = async (_cfg, body) => {
        seenBodies.push(body);
        round++;
        if (round === 1) {
          return {
            choices: [{
              message: {
                content: '',
                tool_calls: [{ id: 'tc1', function: { name: 'get_school', arguments: JSON.stringify({ school: lockedSchool.id }) } }],
              },
            }],
            usage: { prompt_tokens: 20, completion_tokens: 10 },
          };
        }
        return {
          choices: [{ message: { content: '该校尚未解锁，建议先解锁后查看具体条款。' } }],
          usage: { prompt_tokens: 30, completion_tokens: 15 },
        };
      };

      const chatRes = await h.call('/api/diy/ai/chat', {
        method: 'POST',
        cookie: diyA,
        body: {
          message: `我的手机号是 13812340001，邮箱 test@music.edu，请查 ${lockedSchool.id} 要求`,
          studentId: acctA.id,
          web: true,
        },
      });
      assert.equal(chatRes.status, 200);
      assert.equal(seenBodies.length, 2);

      // Tool list must NOT include verify_record
      const toolNames = (seenBodies[0].tools || []).map(t => t.function?.name);
      assert.ok(!toolNames.includes('verify_record'), 'DIY chat must never expose verify_record web tool');

      // User message sent to model must scrub phone & email
      const userMsg = seenBodies[0].messages.find(m => m.role === 'user').content;
      assert.ok(!userMsg.includes('13812340001'), 'Phone number must be scrubbed before model call');
      assert.ok(!userMsg.includes('test@music.edu'), 'Email must be scrubbed before model call');
      assert.ok(userMsg.includes(lockedSchool.id), 'Non-PII school query text must remain intact');

      // Tool result for locked school must be blocked error, zero leaked records
      const toolMsg = seenBodies[1].messages.find(m => m.role === 'tool');
      const toolPayload = JSON.parse(toolMsg.content);
      assert.ok(toolPayload.error && toolPayload.error.includes('尚未解锁'));
      assert.equal(toolPayload.records, undefined);
    } finally {
      globalThis.__fqaiModelHook = prevHook;
      h.db.close();
    }
  });

  await t.test('3. 365天周期 Flash/Pro 配额、零消耗程序检查、失败自动退回额度与档位升级切换', async () => {
    const { h, sup, diyA, acctA, bootA } = await setupDiyAiEnv();
    const prevHook = globalThis.__fqaiModelHook;
    let modelCalls = 0;
    try {
      const openSchoolId = bootA.reqdb.schools.find(s => s.open).id;
      await h.call('/api/diy/t/apps/dapp-1', {
        method: 'PUT',
        cookie: diyA,
        body: { schoolId: openSchoolId, name: 'Royal College of Music', program: 'Piano', deadline: '2027-01-15', stage: 0 },
      });

      // Programmatic check + queue + essay length consume 0 model calls and 0 quota
      assert.equal((await h.call('/api/diy/ai/queue', { cookie: diyA })).status, 200);
      const progCheck = await h.call('/api/diy/ai/run', {
        method: 'POST',
        cookie: diyA,
        body: { action: 'check', studentId: acctA.id },
      });
      assert.equal(progCheck.status, 200);
      assert.ok(parseSseEvents(progCheck.text).some(e => e.type === 'result'));

      const lenRes = await h.call('/api/diy/ai/essay', {
        method: 'POST',
        cookie: diyA,
        body: { op: 'length', docId: '__draft__', title: 'PS草稿', wordLimit: '500 words', text: 'Music shapes my artistic voice.' },
      });
      assert.equal(lenRes.status, 200);

      // Action early-return with 0 model invocations (e.g. empty repertoire) must auto-refund quota
      const emptyRep = await h.call('/api/diy/ai/run', {
        method: 'POST',
        cookie: diyA,
        body: { action: 'repertoire', studentId: acctA.id },
      });
      assert.equal(emptyRep.status, 200);
      assert.equal(h.db.raw.prepare('SELECT COALESCE(SUM(n), 0) AS total FROM fq_ai_usage').get().total, 0);

      // Free tier: Pro mode (0 limit) immediately returns 429 without invoking model
      globalThis.__fqaiModelHook = async () => {
        modelCalls++;
        return { choices: [{ message: { content: '{"summary":"ok","suggestions":[]}' } }] };
      };
      const proBlocked = await h.call('/api/diy/ai/essay', {
        method: 'POST',
        cookie: diyA,
        body: { op: 'grammar', docId: '__draft__', text: 'I plays piano every day.', mode: 'pro' },
      });
      assert.equal(proBlocked.status, 429);
      assert.equal(modelCalls, 0);

      // Free tier: polish op requires pro_899+ (403, 0 quota spent)
      const polishBlocked = await h.call('/api/diy/ai/essay', {
        method: 'POST',
        cookie: diyA,
        body: { op: 'polish', docId: '__draft__', text: 'I play piano every day.', mode: 'flash' },
      });
      assert.equal(polishBlocked.status, 403);
      assert.equal(modelCalls, 0);

      // Model 502 error automatically refunds DIY 365-day flash quota & daily global DIY counter
      globalThis.__fqaiModelHook = async () => {
        modelCalls++;
        throw Object.assign(new Error('Upstream model temporary failure'), { status: 502 });
      };
      const failedCall = await h.call('/api/diy/ai/essay', {
        method: 'POST',
        cookie: diyA,
        body: { op: 'grammar', docId: '__draft__', text: 'I plays piano.', mode: 'flash' },
      });
      assert.equal(failedCall.status, 502);
      const stAfterFail = (await h.call('/api/diy/ai/status', { cookie: diyA })).data;
      assert.equal(stAfterFail.usage.used, 0, 'Failed model call must refund DIY 365-day flash quota');

      // Free tier allows 2 Flash calls, blocks 3rd with 429
      globalThis.__fqaiModelHook = async () => {
        modelCalls++;
        return { choices: [{ message: { content: '{"summary":"语法检查完成","suggestions":[]}' } }] };
      };
      assert.equal((await h.call('/api/diy/ai/essay', {
        method: 'POST', cookie: diyA, body: { op: 'grammar', docId: '__draft__', text: 'First draft check.', mode: 'flash' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/ai/essay', {
        method: 'POST', cookie: diyA, body: { op: 'grammar', docId: '__draft__', text: 'Second draft check.', mode: 'flash' },
      })).status, 200);
      const thirdFlash = await h.call('/api/diy/ai/essay', {
        method: 'POST', cookie: diyA, body: { op: 'grammar', docId: '__draft__', text: 'Third draft check.', mode: 'flash' },
      });
      assert.equal(thirdFlash.status, 429);

      // Upgrade account to pro_899 with new cycle_key -> unlocks polish & Pro mode (80 Flash / 20 Pro)
      const futureIso = new Date(Date.now() + 365 * 86400000).toISOString();
      setDiyGrants(h, acctA.id, {
        schools: [], templates: [], report: true, all: false,
        plan: 'pro_899', expires_at: futureIso, cycle_key: 'dord-pro-test',
      });
      const polishOk = await h.call('/api/diy/ai/essay', {
        method: 'POST', cookie: diyA, body: { op: 'polish', docId: '__draft__', text: 'Polishing my conservatory statement.', mode: 'pro' },
      });
      assert.equal(polishOk.status, 200);
      const stPro = (await h.call('/api/diy/ai/status', { cookie: diyA })).data;
      assert.equal(stPro.user.plan, 'pro_899');
      assert.equal(stPro.usage.limit, 80);
      assert.equal(stPro.usage.proLimit, 20);
      assert.equal(stPro.usage.pro, 1);

      // DIY feedback recorded under diy:<id> and excluded from internal staff survival report
      const fb = await h.call('/api/diy/ai/feedback', {
        method: 'POST',
        cookie: diyA,
        body: { key: 'diy-k1', action: 'check', kind: 'add', decision: 'adopt', studentId: acctA.id },
      });
      assert.equal(fb.status, 200);
      const surv = await h.call('/api/ai/survival?days=90', { cookie: sup });
      assert.equal(surv.status, 200);
      assert.equal(surv.data.summary.adopted, 0, 'Internal supervisor survival report must exclude diy:* feedback');
    } finally {
      globalThis.__fqaiModelHook = prevHook;
      h.db.close();
    }
  });

  await t.test('4. 会员到期只读保护模式（expires_at <= now）：冻结全部 AI 模型消耗，保留零消耗只读检查', async () => {
    const { h, diyA, acctA } = await setupDiyAiEnv();
    const prevHook = globalThis.__fqaiModelHook;
    let called = 0;
    try {
      globalThis.__fqaiModelHook = async () => { called++; return { choices: [{ message: { content: 'ok' } }] }; };
      const pastIso = new Date(Date.now() - 86400000).toISOString();
      setDiyGrants(h, acctA.id, {
        schools: [], templates: [], report: false, all: false,
        plan: 'escort_1299', expires_at: pastIso, cycle_key: 'dord-expired-1',
        unlocked_school_ids: ['rcm'],
      });

      const st = (await h.call('/api/diy/ai/status', { cookie: diyA })).data;
      assert.equal(st.readOnly, true);
      assert.equal(st.user.plan, 'expired');
      assert.equal(st.enabled, false);
      assert.equal(st.usage.limit, 0);
      assert.equal(st.usage.proLimit, 0);

      // Model endpoints return 403 in read-only mode
      assert.equal((await h.call('/api/diy/ai/chat', {
        method: 'POST', cookie: diyA, body: { message: '你好', studentId: acctA.id },
      })).status, 403);
      assert.equal((await h.call('/api/diy/ai/essay', {
        method: 'POST', cookie: diyA, body: { op: 'grammar', docId: '__draft__', text: 'Hello world.' },
      })).status, 403);
      assert.equal((await h.call('/api/diy/ai/run', {
        method: 'POST', cookie: diyA, body: { action: 'schools', studentId: acctA.id },
      })).status, 403);
      assert.equal(called, 0);

      // Zero-cost programmatic check & length check remain usable for reading
      const progRes = await h.call('/api/diy/ai/run', {
        method: 'POST', cookie: diyA, body: { action: 'check', studentId: acctA.id },
      });
      assert.equal(progRes.status, 200);
      assert.ok(parseSseEvents(progRes.text).some(e => e.type === 'result'));

      assert.equal((await h.call('/api/diy/ai/essay', {
        method: 'POST', cookie: diyA, body: { op: 'length', docId: '__draft__', text: 'Hello world.' },
      })).status, 200);

      // Paid plan with missing/invalid expires_at must also fail closed as readOnly/expired
      setDiyGrants(h, acctA.id, {
        schools: [], templates: [], report: false, all: false,
        plan: 'pro_899', expires_at: '', cycle_key: 'dord-missing-exp',
      });
      const stMissingExp = (await h.call('/api/diy/ai/status', { cookie: diyA })).data;
      assert.equal(stMissingExp.readOnly, true);
      assert.equal(stMissingExp.user.plan, 'expired');
    } finally {
      globalThis.__fqaiModelHook = prevHook;
      h.db.close();
    }
  });

  await t.test('5. 前端同构 4-Tab 工作台、兑换码后台与 FQAPP 桥接构建契约校验', async () => {
    const appJs = await readFile(new URL('../../public/apply/app/app.js', import.meta.url), 'utf8');
    const aiJs = await readFile(new URL('../../public/apply/app/ai.js', import.meta.url), 'utf8');

    // Isomorphic 4-tab workbench & key DIY 2.0 surfaces
    assert.ok(appJs.includes('diyAppPage'), 'DIY 4-tab app workbench renderer must be bundled');
    assert.ok(appJs.includes('diyRecommendersPage'), 'DIY 2D recommenders matrix page must be bundled');
    assert.ok(appJs.includes('diyMembershipPage'), 'DIY membership & redemption center must be bundled');
    assert.ok(appJs.includes('diyRedeemForm'), 'Student high-entropy redemption form must be bundled');
    assert.ok(appJs.includes('diyCodeGenForm'), 'Supervisor batch channel code generator must be bundled');
    assert.ok(appJs.includes('diyActivateForm'), 'Supervisor 365-day manual activation form must be bundled');
    assert.ok(appJs.includes('/diy-admin/accounts/${s.id}/convert-full'), 'Supervisor 1:1 lossless conversion endpoint must be wired');
    assert.ok(appJs.includes('verTextArea'), 'DIY 5000-word essay editor must expose #verTextArea for inline AI hook');
    assert.ok(appJs.includes('data-diy-doc'), 'DIY essay editor must attach data-diy-doc so derived essays bind exact docId');
    assert.ok(appJs.includes('JSON.parse(JSON.stringify(e))'), 'ea.put must snapshot payload synchronously before async queue');
    assert.ok(appJs.includes('diyDeleteDocClean') && appJs.includes('diyGcSubmissions'), 'FK-ordered DIY deletion & orphan submission GC helpers must be bundled');
    assert.ok(appJs.includes('aiSt = new Proxy'), 'FQAPP isomorphic DIY proxy bridge must be present');

    // AI drawer DIY mode wiring
    assert.ok(aiJs.includes("'/api/diy/ai'"), 'AI drawer must route DIY sessions to /api/diy/ai');
    assert.ok(aiJs.includes('window.FQAI'), 'AI drawer must expose window.FQAI programmatic open/refresh hook');
  });
});
