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
  assert.equal((await h.call('/api/diy/reqdb/unlock', { method: 'POST', cookie: diyA, body: { schoolId: 'rcm' } })).status, 200);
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

  await t.test('6. 全栈跨切片集成回归：字符串 wordLimit、级联删除、mustChange 封锁、主管纠偏与 1:1 转正正式端流转', async () => {
    const { h, sup, diyA, diyB, acctA, acctB, bootA } = await setupDiyAiEnv();
    try {
      // 6a. Free tier: save essay with empty & string wordLimit + accented music terms, and replace 3rd app cleanly
      assert.equal((await h.call('/api/diy/t/docs/free-doc-1', {
        method: 'PUT',
        cookie: diyB,
        body: { title: '个人陈述初稿', type: 'ps', wordLimit: '', text: 'Chopin Étude — Dvořák Cello Concerto.' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/docs/free-doc-1', {
        method: 'PUT',
        cookie: diyB,
        body: { title: '个人陈述初稿', type: 'ps', wordLimit: '800 words', text: 'Chopin Étude — Dvořák Cello Concerto.' },
      })).status, 200);

      for (const n of [1, 2, 3]) {
        assert.equal((await h.call(`/api/diy/t/submissions/fsub-${n}`, {
          method: 'PUT', cookie: diyB, body: { platform: 'school_portal', name: `Portal ${n}`, status: 'not_started' },
        })).status, 200);
        assert.equal((await h.call(`/api/diy/t/apps/fapp-${n}`, {
          method: 'PUT', cookie: diyB, body: { name: `Custom Conservatory ${n}`, parts: [{ id: `fp-${n}`, label: '主申请', submissionId: `fsub-${n}`, deadline: { date: '2027-01-10', verified: false } }] },
        })).status, 200);
      }
      assert.equal((await h.call('/api/diy/t/activity/fact-3', {
        method: 'PUT', cookie: diyB, body: { applicationId: 'fapp-3', text: '已确认官网曲目要求', at: new Date().toISOString() },
      })).status, 200);
      // Deleting fapp-3 cascades activity + exclusive submission fsub-3 so replacement 3rd app succeeds
      assert.equal((await h.call('/api/diy/t/apps/fapp-3', { method: 'DELETE', cookie: diyB })).status, 200);
      assert.equal((await h.call('/api/diy/t/submissions/fsub-4', {
        method: 'PUT', cookie: diyB, body: { platform: 'school_portal', name: 'Portal 4', status: 'not_started' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/apps/fapp-4', {
        method: 'PUT', cookie: diyB, body: { name: 'Replacement Conservatory 4', parts: [{ id: 'fp-4', label: '主申请', submissionId: 'fsub-4' }] },
      })).status, 200);

      // 6b. mustChange blocks GET /export and GET /reqdb/school/:id until password is changed
      const openSchoolId = bootA.reqdb.schools.find(s => s.open).id;
      const rst = await h.call(`/api/diy-admin/accounts/${acctB.id}/reset`, { method: 'POST', cookie: sup });
      assert.equal(rst.status, 200);
      const loginReset = await h.call('/api/diy/login', { method: 'POST', body: { phone: '13812340002', password: rst.data.password } });
      const diyBReset = extractCookie(loginReset.headers, '__Host-fq_diy');
      assert.equal((await h.call('/api/diy/export', { cookie: diyBReset })).status, 403);
      assert.equal((await h.call(`/api/diy/reqdb/school/${openSchoolId}`, { cookie: diyBReset })).status, 403);

      // 6c. Supervisor config freeSchoolQuota + tier activation/reset/free + service request ref
      const cfgRes = await h.call('/api/diy-admin/config', { method: 'PUT', cookie: sup, body: { freeSchoolQuota: 20 } });
      assert.equal(cfgRes.status, 200);
      assert.equal(cfgRes.data.config.freeSchoolQuota, 20);
      assert.equal((await h.call('/api/diy/request', {
        method: 'POST', cookie: diyA, body: { kind: 'service', ref: 'escort_1299' },
      })).data.requests[0].ref, 'escort_1299');

      // Activate escort_1299, test reset-downgrade to pro_899, then re-activate escort_1299 for full conversion
      assert.equal((await h.call(`/api/diy-admin/accounts/${acctA.id}/activate`, {
        method: 'POST', cookie: sup, body: { plan: 'escort_1299', days: 365 },
      })).status, 200);
      assert.equal((await h.call(`/api/diy-admin/accounts/${acctA.id}/activate`, {
        method: 'POST', cookie: sup, body: { plan: 'pro_899', days: 365, mode: 'reset' },
      })).status, 200);
      const actVip = await h.call(`/api/diy-admin/accounts/${acctA.id}/activate`, {
        method: 'POST', cookie: sup, body: { plan: 'escort_1299', days: 365, mode: 'reset' },
      });
      assert.equal(actVip.status, 200);

      // Concurrent GET /reqdb/school/:id and PUT /t/tasks/:id on paid account both succeed without CAS 409
      const lockedSchoolId = bootA.reqdb.schools.find(s => !s.open).id;
      const [schView, taskPut] = await Promise.all([
        h.call(`/api/diy/reqdb/school/${lockedSchoolId}`, { cookie: diyA }),
        h.call('/api/diy/t/tasks/race-t1', { method: 'PUT', cookie: diyA, body: { title: '核对曲目单', status: 'todo' } }),
      ]);
      assert.equal(schView.status, 200);
      assert.equal(taskPut.status, 200);

      // 6d. Doc + Version currentVersionId delete cascade
      assert.equal((await h.call('/api/diy/t/docs/del-doc', {
        method: 'PUT', cookie: diyA, body: { title: '待删草稿', type: 'cv', wordLimit: '500 words', text: 'Temp CV draft.' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/versions/del-ver', {
        method: 'PUT', cookie: diyA, body: { documentId: 'del-doc', no: 1, kind: 'text', text: 'Temp CV draft.' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/docs/del-doc', {
        method: 'PUT', cookie: diyA, body: { title: '待删草稿', type: 'cv', wordLimit: '500 words', text: 'Temp CV draft.', currentVersionId: 'del-ver' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/docs/del-doc', { method: 'DELETE', cookie: diyA })).status, 200);

      // 6e. Populate rich DIY 2.0 portfolio across all tables & execute 1:1 convert-full -> verify formal writer/advisor workflow
      assert.equal((await h.call('/api/diy/profile', {
        method: 'POST', cookie: diyA, body: { name: '林小雨', level: 'PG', majorId: 'piano', season: '2027 Fall', currentSchool: '中央音乐学院', lang: 'IELTS 7.0 (6.5)' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/submissions/sub-ucas', {
        method: 'PUT', cookie: diyA, body: { platform: 'ucas_conservatoires', name: 'UCAS Conservatoires', status: 'in_progress' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/apps/app-rcm', {
        method: 'PUT', cookie: diyA, body: {
          schoolId: openSchoolId, name: 'Royal College of Music', program: 'MMus Piano',
          parts: [{ id: 'prt-1', label: '主申请', submissionId: 'sub-ucas', deadline: { date: '2026-10-02', verified: true, note: 'UCAS 统一截止' } }],
        },
      })).status, 200);
      // Legacy-style custom app without parts[]
      assert.equal((await h.call('/api/diy/t/apps/app-legacy', {
        method: 'PUT', cookie: diyA, body: { name: 'Curtis Institute of Music', system: 'Common App', deadline: '2026-12-01', stage: 2 },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/recommenders/rec-1', {
        method: 'PUT', cookie: diyA, body: { name: '张教授', title: '钢琴系主任', email: 'zhang@ccom.edu.cn', relation: '主课导师' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/refRequests/rr-sub', {
        method: 'PUT', cookie: diyA, body: { recommenderId: 'rec-1', target: 'sub:sub-ucas', status: 'submitted' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/refRequests/rr-app', {
        method: 'PUT', cookie: diyA, body: { recommenderId: 'rec-1', target: 'app:app-legacy', status: 'invited' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/refRequests/rr-plat', {
        method: 'PUT', cookie: diyA, body: { recommenderId: 'rec-1', target: 'plat:Common App', status: 'invited' },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/docs/doc-ps', {
        method: 'PUT', cookie: diyA, body: {
          title: 'RCM 个人陈述', type: 'ps', wordLimit: '800 words',
          link: 'https://drive.google.com/file/d/ps-cloud', text: 'My musical journey began with Bach and Chopin.',
          applicationIds: ['app-rcm'],
        },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/versions/ver-ps-1', {
        method: 'PUT', cookie: diyA, body: {
          documentId: 'doc-ps', no: 1, kind: 'text',
          link: 'https://drive.google.com/file/d/ps-cloud', text: 'My musical journey began with Bach and Chopin.',
        },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/docs/doc-ps', {
        method: 'PUT', cookie: diyA, body: {
          title: 'RCM 个人陈述', type: 'ps', wordLimit: '800 words',
          link: 'https://drive.google.com/file/d/ps-cloud', text: 'My musical journey began with Bach and Chopin.',
          applicationIds: ['app-rcm'], currentVersionId: 'ver-ps-1',
        },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/mats/mat-1', {
        method: 'PUT', cookie: diyA, body: { title: '本科中英文成绩单', status: 'done', link: 'https://pan.baidu.com/s/transcript1', applicationIds: ['app-rcm'] },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/repertoire/rep-1', {
        method: 'PUT', cookie: diyA, body: { composer: 'J.S. Bach', title: 'Prelude & Fugue BWV 849', status: 'todo', link: 'https://youtu.be/bwv849', applicationIds: ['app-rcm'] },
      })).status, 200);
      assert.equal((await h.call('/api/diy/t/tasks/tsk-1', {
        method: 'PUT', cookie: diyA, body: { appId: 'app-rcm', title: '核对推荐信状态', due: '2026-09-20', status: 'todo' },
      })).status, 200);

      // Create formal advisor & writer accounts
      const advUser = (await h.call('/api/users', {
        method: 'POST', cookie: sup, body: { name: '李顾问', username: 'adv1', role: 'advisor' },
      })).data;
      const wrtUser = (await h.call('/api/users', {
        method: 'POST', cookie: sup, body: { name: '王文书', username: 'wrt1', role: 'writer' },
      })).data;
      // Clear must_change on wrt1 so writer can immediately work on converted essay
      h.db.raw.prepare('UPDATE users SET must_change = 0 WHERE id IN (?, ?)').run(advUser.user.id, wrtUser.user.id);
      const wrtLogin = await h.call('/api/login', { method: 'POST', body: { username: 'wrt1', password: wrtUser.password } });
      const wrtCookie = extractCookie(wrtLogin.headers);

      const conv = await h.call(`/api/diy-admin/accounts/${acctA.id}/convert-full`, {
        method: 'POST',
        cookie: sup,
        body: { advisorId: advUser.user.id, writerIds: [wrtUser.user.id], applyDeduction: true },
      });
      assert.equal(conv.status, 200, conv.text);
      const newSid = conv.data.studentId;
      assert.ok(newSid.startsWith('s-'));
      assert.equal(conv.data.deductionCredit.status, 'applied');

      // Verify converted formal records via supervisor /api/bootstrap
      const fBoot = (await h.call('/api/bootstrap', { cookie: sup })).data.data;
      const fStu = fBoot.students.find(s => s.id === newSid);
      assert.equal(fStu.season, '2027 Fall');
      assert.equal(fStu.intake.status, 'not_started');
      assert.equal(fStu.profile.tests[0].type, 'IELTS');
      assert.equal(fStu.profile.tests[0].overall, '7.0');
      assert.equal(fStu.profile.testNote, 'IELTS 7.0 (6.5)');

      const fApps = fBoot.applications.filter(a => a.studentId === newSid);
      const fLegacyApp = fApps.find(a => a.schoolName === 'Curtis Institute of Music');
      assert.ok(fLegacyApp.parts[0].id.startsWith('p-'));
      assert.equal(fLegacyApp.parts[0].deadline.date, '2026-12-01');
      const fCommonSub = fBoot.submissions.find(s => s.id === fLegacyApp.parts[0].submissionId);
      assert.equal(fCommonSub.platform, 'common_app');
      assert.equal(fCommonSub.status, 'submitted');

      const fRefs = fBoot.refRequests.filter(r => r.studentId === newSid);
      assert.equal(fRefs.length, 3);
      assert.ok(fRefs.every(r => !r.target.includes('sub-ucas') && !r.target.includes('app-legacy') && !r.target.startsWith('plat:')));
      assert.ok(fRefs.some(r => r.target === 'app:' + fLegacyApp.id));
      assert.ok(fRefs.some(r => r.target === 'sub:' + fCommonSub.id));

      const fMat = fBoot.materials.find(m => m.studentId === newSid);
      assert.equal(fMat.status, 'approved');
      assert.equal(fMat.versions[0].link, 'https://pan.baidu.com/s/transcript1');

      const fRep = fBoot.repertoire.find(r => r.studentId === newSid);
      assert.equal(fRep.status, 'selected');
      assert.ok(fRep.note.includes('https://youtu.be/bwv849'));

      const fTasks = fBoot.tasks.filter(tk => tk.studentId === newSid);
      assert.ok(fTasks.every(tk => tk.assigneeId === advUser.user.id));

      const fDoc = fBoot.documents.find(d => d.studentId === newSid);
      assert.equal(fDoc.status, 'drafting');
      assert.equal(fDoc.workflowMode, 'standard');
      assert.equal(fDoc.needStudentConfirm, true);
      const fDocVers = fBoot.versions.filter(v => v.documentId === fDoc.id);
      assert.equal(fDocVers.filter(v => v.kind === 'text').length, 1, 'Must not duplicate existing DIY text version');
      assert.equal(fDocVers.filter(v => v.kind === 'file' && v.link === 'https://drive.google.com/file/d/ps-cloud').length, 1, 'Must preserve DIY cloud link as file version');

      // Real formal writer uploads new version & advances converted document drafting -> advisor_review!
      const newVerId = 'v-formal-2';
      const putVer = await h.call(`/api/t/versions/${newVerId}`, {
        method: 'PUT',
        cookie: wrtCookie,
        body: { id: newVerId, studentId: newSid, documentId: fDoc.id, no: 3, kind: 'text', text: 'Polished formal statement by writer.', words: 6 },
      });
      assert.equal(putVer.status, 200, putVer.text);
      const advanceDoc = await h.call(`/api/t/documents/${fDoc.id}`, {
        method: 'PUT',
        cookie: wrtCookie,
        body: { ...fDoc, _base: fDoc.updatedAt, currentVersionId: newVerId, status: 'advisor_review' },
      });
      assert.equal(advanceDoc.status, 200, advanceDoc.text);
    } finally {
      h.db.close();
    }
  });

  await t.test('7. 红队 Must-fix 回归：escort_1299 同档续期/再开通严禁回滚 booked/used 体检券或覆写未过期/已核销抵扣券', async () => {
    const { h, sup, diyA, acctA } = await setupDiyAiEnv();
    try {
      // Initial escort_1299 activation issues orderId #1
      const act1 = await h.call(`/api/diy-admin/accounts/${acctA.id}/activate`, {
        method: 'POST', cookie: sup, body: { plan: 'escort_1299', days: 365 },
      });
      assert.equal(act1.status, 200);
      const ord1 = act1.data.orderId;
      assert.equal(act1.data.me.entitlements.voucherState.orderId, ord1);
      assert.equal(act1.data.me.entitlements.deductionCredit.orderId, ord1);

      // Book voucher -> extending escort_1299 must preserve booked status & original orderId
      assert.equal((await h.call('/api/diy/voucher/book', {
        method: 'POST', cookie: diyA, body: { choice: 'essay', note: '请帮看 PS 结构' },
      })).status, 200);
      const extBooked = await h.call(`/api/diy-admin/accounts/${acctA.id}/activate`, {
        method: 'POST', cookie: sup, body: { plan: 'escort_1299', days: 30, mode: 'extend' },
      });
      assert.equal(extBooked.status, 200);
      assert.equal(extBooked.data.me.entitlements.voucherState.status, 'booked', 'Booked voucher must not roll back to available');
      assert.equal(extBooked.data.me.entitlements.voucherState.orderId, ord1);
      assert.equal(extBooked.data.me.entitlements.deductionCredit.orderId, ord1, 'Active unused deduction credit must keep original orderId');

      // Consume voucher -> normal renewal (both supervisor activate & student VIP1299 code redeem) must NOT roll back used -> available
      assert.equal((await h.call(`/api/diy-admin/accounts/${acctA.id}/voucher`, {
        method: 'POST', cookie: sup, body: { action: 'consume', note: '已完成首次体检' },
      })).status, 200);

      const genVip = await h.call('/api/diy-admin/codes/generate', {
        method: 'POST', cookie: sup, body: { plan: 'escort_1299', channel: 'WX', count: 1, days: 365 },
      });
      const vipCode = genVip.data.codes[0];
      const redeemExtend = await h.call('/api/diy/redeem', {
        method: 'POST', cookie: diyA, body: { code: vipCode },
      });
      assert.equal(redeemExtend.status, 200);
      assert.equal(redeemExtend.data.me.entitlements.voucherState.status, 'used', 'Used voucher must NOT roll back on VIP1299 extension redeem');
      assert.equal(redeemExtend.data.me.entitlements.deductionCredit.orderId, ord1, 'Active deduction credit must not swap orderId');

      // Explicit supervisor reissueVoucher: true issues new orderId AND archives previous used voucher in voucher_history + audit
      const actReissue = await h.call(`/api/diy-admin/accounts/${acctA.id}/activate`, {
        method: 'POST', cookie: sup, body: { plan: 'escort_1299', days: 365, mode: 'extend', reissueVoucher: true, reason: '单独增购第二次专家体检' },
      });
      assert.equal(actReissue.status, 200);
      const ordReissue = actReissue.data.orderId;
      assert.notEqual(ordReissue, ord1);
      assert.equal(actReissue.data.me.entitlements.voucherState.status, 'available');
      assert.equal(actReissue.data.me.entitlements.voucherState.orderId, ordReissue);
      assert.equal(actReissue.data.me.entitlements.voucherState.reissuedFromOrderId, ord1);
      const rawGrants = JSON.parse(h.db.raw.prepare('SELECT grants FROM diy_accounts WHERE id = ?').get(acctA.id).grants);
      assert.equal(rawGrants.voucher_history.length, 1);
      assert.equal(rawGrants.voucher_history[0].orderId, ord1);
      assert.equal(rawGrants.voucher_history[0].status, 'used');

      // Applied deduction credit must NEVER roll back even if grants had status='applied' before renewal
      setDiyGrants(h, acctA.id, {
        ...rawGrants,
        deduction_credit: { ...rawGrants.deduction_credit, status: 'applied', appliedStudentId: 's-already-used' },
      });
      const extAfterApplied = await h.call(`/api/diy-admin/accounts/${acctA.id}/activate`, {
        method: 'POST', cookie: sup, body: { plan: 'escort_1299', days: 30, mode: 'extend', reissueVoucher: true },
      });
      assert.equal(extAfterApplied.status, 200);
      assert.equal(extAfterApplied.data.me.entitlements.deductionCredit.status, 'applied', 'Applied deduction credit must never roll back');
    } finally {
      h.db.close();
    }
  });
});
