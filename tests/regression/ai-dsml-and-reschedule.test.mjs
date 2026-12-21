import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

function parseSse(text) {
  return String(text || '')
    .split('\n\n')
    .map(s => s.trim())
    .filter(Boolean)
    .map(chunk => {
      const line = chunk.split('\n').find(l => l.startsWith('data:'));
      return line ? JSON.parse(line.slice(5).trim()) : null;
    })
    .filter(Boolean);
}

function addDaysIso(iso, n) {
  return new Date(Date.parse(iso + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
}

function bjtToday() {
  return new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);
}

function seedVoiceReqdb(db) {
  const head = {
    exportedAt: '2026-12-20',
    taxonomy: {
      majors: [{ id: 'voice', zh: '声乐' }],
      cats: [{ id: 'audition', zh: '考试' }, { id: 'process', zh: '申请流程' }],
      levels: [{ id: 'PG', zh: '研究生' }],
      stages: []
    },
    schools: [
      { id: 'temple', abbr: 'Temple', zh: '天普大学博耶音乐学院', en: 'Temple University Boyer College of Music', country: 'US', offers: { PG: ['voice'] }, deadlines: [{ lv: 'PG', mj: ['voice'], k: ['app'], d: '2027-02-15', p: 'MM Voice' }] },
      { id: 'longy', abbr: 'Longy', zh: '隆基音乐学院', en: 'Longy School of Music', country: 'US', offers: { PG: ['voice'] }, deadlines: [{ lv: 'PG', mj: ['voice'], k: ['app'], d: '2027-03-01', p: 'MM Voice' }] }
    ]
  };
  db.raw.prepare('INSERT OR REPLACE INTO meta(key, value) VALUES(?, ?)').run('reqdb:head', JSON.stringify(head));
  db.raw.prepare('INSERT OR REPLACE INTO meta(key, value) VALUES(?, ?)').run('reqdb:school:temple', JSON.stringify([
    { id: 'temple-pg-voice', school: 'temple', country: 'US', level: 'PG', majors: ['voice'], cat: 'audition', prog: 'MM Voice', zh: '需准备歌剧咏叹调与德法意艺术歌曲。' }
  ]));
  db.raw.prepare('INSERT OR REPLACE INTO meta(key, value) VALUES(?, ?)').run('reqdb:school:longy', JSON.stringify([
    { id: 'longy-voice-aud', school: 'longy', country: 'US', level: 'PG', majors: ['voice'], cat: 'audition', prog: 'MM Vocal Studies', zh: '需提交三首不同语言自选曲目录像。' }
  ]));
}

test('DSML fallback & sanitization: parses < | | DSML | | calls> and <｜DSML｜function_calls> as tool calls and never leaks DSML markup', async () => {
  const h = await createWorkerHarness({
    DEEPSEEK_API_KEY: 'synthetic-offline-hook-key',
    AI_WEB: 'off',
    AI_MAX_CHAT_ROUNDS: '3'
  });
  const prevModel = globalThis.__fqaiModelHook;
  try {
    const setup = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup', password: 'Supervisor2026', demo: false }
    });
    assert.equal(setup.status, 200);
    const sup = extractCookie(setup.headers);
    seedVoiceReqdb(h.db);

    // 1) Non-final round emits raw `< | | DSML | | calls>` in content without tool_calls -> must execute get_records and return clean answer
    let turn = 0;
    const seenMessages = [];
    globalThis.__fqaiModelHook = async (_cfg, body) => {
      turn++;
      seenMessages.push(structuredClone(body.messages));
      if (turn === 1) {
        return {
          choices: [{
            message: {
              role: 'assistant',
              content: `< | | DSML | | calls>\n< | | DSML | | invoke name="get_records">\n< | | DSML | | parameter name="ids" string="false">["temple-pg-voice", "longy-voice-aud"]</ | | DSML | | parameter>\n</ | | DSML | | invoke>\n</ | | DSML | | calls>`
            }
          }],
          usage: { prompt_tokens: 20, completion_tokens: 15 }
        };
      }
      return {
        choices: [{
          message: {
            role: 'assistant',
            content: '已读取两校要求：Temple 需歌剧咏叹调 [[temple-pg-voice]]，Longy 需三首不同语言曲目 [[longy-voice-aud]]。'
          }
        }],
        usage: { prompt_tokens: 40, completion_tokens: 20 }
      };
    };

    const res1 = await h.call('/api/ai/chat', {
      method: 'POST',
      cookie: sup,
      body: { message: '对比 Temple 和 Longy 研究生声乐曲目要求', web: false }
    });
    assert.equal(res1.status, 200);
    const evs1 = parseSse(res1.text);
    const ans1 = evs1.find(e => e.type === 'answer');
    assert.ok(ans1, 'must emit answer event');
    assert.equal(turn, 2, 'must execute DSML tool call and continue to round 2');
    assert.doesNotMatch(ans1.text, /DSML|invoke|parameter/i);
    assert.match(ans1.text, /\[\[temple-pg-voice\]\]/);
    assert.match(ans1.text, /\[\[longy-voice-aud\]\]/);
    const toolMsg = seenMessages[1].find(m => m.role === 'tool');
    assert.ok(toolMsg && toolMsg.content.includes('歌剧咏叹调') && toolMsg.content.includes('三首不同语言'), 'get_records output must be fed back to model');

    // 2) Final round (last === true, tools: undefined): if model stubbornly outputs fullwidth `<｜DSML｜function_calls>`, DSML must be stripped cleanly
    let finalRoundPrompts = [];
    globalThis.__fqaiModelHook = async (_cfg, body) => {
      finalRoundPrompts = body.messages;
      if (body.tools) {
        return {
          choices: [{
            message: {
              role: 'assistant',
              content: '<｜DSML｜function_calls><｜DSML｜invoke name="get_records"><｜DSML｜parameter name="ids" string="false">["temple-pg-voice"]</｜DSML｜parameter></｜DSML｜invoke></｜DSML｜function_calls>'
            }
          }],
          usage: { prompt_tokens: 10, completion_tokens: 10 }
        };
      }
      // Final round (body.tools === undefined) still hallucinates DSML
      return {
        choices: [{
          message: {
            role: 'assistant',
            content: '< | | DSML | | calls>\n< | | DSML | | invoke name="get_records">\n< | | DSML | | parameter name="ids" string="false">["longy-voice-aud"]</ | | DSML | | parameter>\n</ | | DSML | | invoke>\n</ | | DSML | | calls>'
          }
        }],
        usage: { prompt_tokens: 10, completion_tokens: 10 }
      };
    };

    const res2 = await h.call('/api/ai/chat', {
      method: 'POST',
      cookie: sup,
      body: { message: '测试末轮 DSML 拦截', web: false }
    });
    const evs2 = parseSse(res2.text);
    const ans2 = evs2.find(e => e.type === 'answer');
    assert.ok(ans2);
    assert.doesNotMatch(ans2.text, /DSML|invoke|parameter/i, 'raw DSML markup must never leak on final round');
    assert.ok(finalRoundPrompts.some(m => m.role === 'user' && m.content.includes('工具查询轮次已达上限')), 'final round must nudge model not to call tools');
  } finally {
    globalThis.__fqaiModelHook = prevModel;
    h.db.close();
  }
});

test('Advisor deadline update -> reschedule tasks via Chat (propose_task_schedule) and programmatic /api/ai/run (reschedule)', async () => {
  const h = await createWorkerHarness({
    DEEPSEEK_API_KEY: 'synthetic-offline-hook-key',
    AI_WEB: 'off'
  });
  const prevModel = globalThis.__fqaiModelHook;
  try {
    const setup = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup', password: 'Supervisor2026', demo: false }
    });
    const sup = extractCookie(setup.headers);

    const advA = await h.call('/api/users', { method: 'POST', cookie: sup, body: { username: 'adv.a', name: '顾问甲', role: 'advisor' } });
    const advB = await h.call('/api/users', { method: 'POST', cookie: sup, body: { username: 'adv.b', name: '顾问乙', role: 'advisor' } });
    const wrt = await h.call('/api/users', { method: 'POST', cookie: sup, body: { username: 'writer.a', name: '文书老师', role: 'writer' } });

    const loginAndChange = async (u, res, pwd) => {
      const ck = extractCookie((await h.call('/api/login', { method: 'POST', body: { username: u, password: res.data.password } })).headers);
      assert.equal((await h.call('/api/password', { method: 'POST', cookie: ck, body: { old: res.data.password, new: pwd } })).status, 200);
      return ck;
    };
    const ckA = await loginAndChange('adv.a', advA, 'AdvisorA2026!');
    const ckB = await loginAndChange('adv.b', advB, 'AdvisorB2026!');
    const ckW = await loginAndChange('writer.a', wrt, 'WriterA2026!');

    seedVoiceReqdb(h.db);

    const today = bjtToday();
    // School 1 (Temple): plenty of time (+70 days -> exact template offsets)
    const templeNewDl = addDaysIso(today, 70);
    const templeMediaDl = addDaysIso(today, 60);
    // School 2 (Longy): tight deadline (+18 days -> monotonic compressed offsets within [today+1 .. anchor], preserving step order)
    const longyTightDl = addDaysIso(today, 18);
    const oldDl = addDaysIso(today, 25);

    assert.equal((await h.call('/api/t/students/stu-rs', {
      method: 'PUT',
      cookie: sup,
      body: {
        id: 'stu-rs',
        name: '测试生甲',
        advisorId: advA.data.user.id,
        writerIds: [wrt.data.user.id],
        status: 'active',
        level: 'PG',
        majorId: 'voice',
        season: 'Fall 2027'
      }
    })).status, 200);

    // Custom supervisor template override (-7 instead of -5 for tpl-submit) to verify workspace template sync
    const prevTpl = JSON.parse(h.db.raw.prepare("SELECT data FROM records WHERE tbl = 'templates' AND id = 'tpl-submit'").get().data);
    assert.equal((await h.call('/api/t/templates/tpl-submit', {
      method: 'PUT',
      cookie: sup,
      body: Object.assign({}, prevTpl, { _base: prevTpl.updatedAt, offset: -7, active: true })
    })).status, 200);

    assert.equal((await h.call('/api/t/submissions/sub-temple', {
      method: 'PUT', cookie: ckA,
      body: { id: 'sub-temple', studentId: 'stu-rs', platform: 'school_portal', name: 'Temple Portal', status: 'in_progress' }
    })).status, 200);
    assert.equal((await h.call('/api/t/submissions/sub-longy', {
      method: 'PUT', cookie: ckA,
      body: { id: 'sub-longy', studentId: 'stu-rs', platform: 'school_portal', name: 'Longy Portal', status: 'not_started' }
    })).status, 200);

    assert.equal((await h.call('/api/t/applications/app-temple', {
      method: 'PUT', cookie: ckA,
      body: {
        id: 'app-temple', studentId: 'stu-rs', schoolId: 'temple', program: 'MM Voice', level: 'PG', majorId: 'voice',
        parts: [{ id: 'p-t1', submissionId: 'sub-temple', label: '主申请', required: true, deadline: { date: templeNewDl, verified: true } }]
      }
    })).status, 200);
    assert.equal((await h.call('/api/t/rounds/rd-temple-pre', {
      method: 'PUT', cookie: ckA,
      body: { id: 'rd-temple-pre', studentId: 'stu-rs', applicationId: 'app-temple', kind: 'prescreen', platform: 'Acceptd', status: 'preparing', deadline: templeMediaDl }
    })).status, 200);

    assert.equal((await h.call('/api/t/applications/app-longy', {
      method: 'PUT', cookie: ckA,
      body: {
        id: 'app-longy', studentId: 'stu-rs', schoolId: 'longy', program: 'MM Vocal Studies', level: 'PG', majorId: 'voice',
        parts: [{ id: 'p-l1', submissionId: 'sub-longy', label: '主申请', required: true, deadline: { date: longyTightDl, verified: true } }]
      }
    })).status, 200);

    // Seed tasks still sitting on stale old dates
    const seedTasks = [
      { id: 't-docs', title: '收集护照、成绩单与语言成绩单', category: 'materials', templateId: 'tpl-docs', dueDate: addDaysIso(oldDl, -10), status: 'todo' },
      { id: 't-t-acc', applicationId: 'app-temple', submissionId: 'sub-temple', title: 'Temple · 注册申请平台账号并核对个人信息', category: 'submission', templateId: 'tpl-account', dueDate: addDaysIso(oldDl, -15), status: 'todo' },
      { id: 't-t-ref', applicationId: 'app-temple', submissionId: 'sub-temple', title: 'Temple · 邀请推荐人并跟进提交', category: 'materials', templateId: 'tpl-ref', dueDate: addDaysIso(oldDl, -10), status: 'doing' },
      { id: 't-t-sub', applicationId: 'app-temple', submissionId: 'sub-temple', title: 'Temple · 复核申请表并正式提交', category: 'submission', templateId: 'tpl-submit', dependsOn: ['t-t-acc', 't-t-ref', 't-docs'], dueDate: addDaysIso(oldDl, -5), status: 'todo' },
      { id: 't-t-rep', applicationId: 'app-temple', roundId: 'rd-temple-pre', title: 'Temple · 确定本校曲目 / 作品并安排录制', category: 'audition', templateId: 'tpl-rep', dueDate: addDaysIso(oldDl, -12), status: 'todo' },
      { id: 't-t-tea', applicationId: 'app-temple', roundId: 'rd-temple-pre', title: 'Temple · 专业老师审核本校录像 / 作品', category: 'audition', templateId: 'tpl-teacher', dependsOn: ['t-t-rep'], dueDate: addDaysIso(oldDl, -7), status: 'todo' },
      { id: 't-t-upl', applicationId: 'app-temple', roundId: 'rd-temple-pre', title: 'Temple · 上传本校录像 / 作品集', category: 'audition', templateId: 'tpl-upload', dependsOn: ['t-t-tea'], dueDate: addDaysIso(oldDl, -2), status: 'todo' },
      { id: 't-t-done', applicationId: 'app-temple', title: '已完成任务不应被改期', category: 'other', dueDate: addDaysIso(oldDl, -20), status: 'done' },
      // Tight deadline school (Longy: +18d, where -40d/-30d/-21d would otherwise be in the past!)
      { id: 't-l-acc', applicationId: 'app-longy', submissionId: 'sub-longy', title: 'Longy · 注册申请平台账号并核对个人信息', category: 'submission', templateId: 'tpl-account', dueDate: addDaysIso(today, 25), status: 'todo' },
      { id: 't-l-ref', applicationId: 'app-longy', submissionId: 'sub-longy', title: 'Longy · 邀请推荐人并跟进提交', category: 'materials', templateId: 'tpl-ref', dueDate: addDaysIso(today, 25), status: 'todo' },
      { id: 't-l-sub', applicationId: 'app-longy', submissionId: 'sub-longy', title: 'Longy · 复核申请表并正式提交', category: 'submission', templateId: 'tpl-submit', dependsOn: ['t-l-acc', 't-l-ref'], dueDate: addDaysIso(today, 26), status: 'todo' }
    ];
    for (const tk of seedTasks) {
      assert.equal((await h.call('/api/t/tasks/' + tk.id, {
        method: 'PUT', cookie: ckA,
        body: Object.assign({ studentId: 'stu-rs', assigneeId: advA.data.user.id, dependsOn: [] }, tk)
      })).status, 200);
    }

    // 1) Advisor types exact prompt in Chat; model invokes propose_task_schedule via raw DSML!
    let chatTurn = 0;
    globalThis.__fqaiModelHook = async () => {
      chatTurn++;
      if (chatTurn === 1) {
        return {
          choices: [{
            message: {
              role: 'assistant',
              content: '< | | DSML | | calls>\n< | | DSML | | invoke name="propose_task_schedule"/>\n</ | | DSML | | calls>'
            }
          }],
          usage: { prompt_tokens: 30, completion_tokens: 12 }
        };
      }
      return {
        choices: [{
          message: {
            role: 'assistant',
            content: '已根据刚刚更新的院校与预审截止日期，重新计算并生成了未完成任务的改期建议卡片，请在上方逐张确认并点击「采纳」。'
          }
        }],
        usage: { prompt_tokens: 50, completion_tokens: 24 }
      };
    };

    const tasksBefore = h.db.raw.prepare("SELECT id, data FROM records WHERE tbl = 'tasks' ORDER BY id").all();
    const chatRes = await h.call('/api/ai/chat', {
      method: 'POST',
      cookie: ckA,
      body: {
        message: '根据刚刚更新的截止日期，重新设置每个任务的截止日期',
        studentId: 'stu-rs',
        web: false,
        history: []
      }
    });
    assert.equal(chatRes.status, 200);
    const chatEvs = parseSse(chatRes.text);
    const resEv = chatEvs.find(e => e.type === 'result');
    const ansEv = chatEvs.find(e => e.type === 'answer');
    assert.ok(resEv, 'chat must emit result event with update suggestion cards');
    assert.ok(ansEv && !/DSML/i.test(ansEv.text), 'chat must emit clean assistant answer');

    // Read-only guarantee: server NEVER directly mutates tasks table before advisor clicks Adopt
    const tasksAfterChat = h.db.raw.prepare("SELECT id, data FROM records WHERE tbl = 'tasks' ORDER BY id").all();
    assert.deepEqual(tasksAfterChat, tasksBefore, 'AI server must remain strictly read-only on records table');

    const cards = resEv.result.cards;
    assert.equal(cards.length, 10, 'all 10 open tasks (excluding done task) should receive update cards');
    assert.ok(cards.every(c => c.kind === 'update' && c.action === 'reschedule'));
    assert.ok(!cards.some(c => c.targetId === 't-t-done'), 'completed task must never be rescheduled');

    const byTarget = new Map(cards.map(c => [c.targetId, c.changes.dueDate.to]));
    // Temple (+70d main, +60d prescreen) -> exact template & customized (-7) offsets!
    assert.equal(byTarget.get('t-t-acc'), addDaysIso(templeNewDl, -40), 'Temple account = main - 40d');
    assert.equal(byTarget.get('t-t-ref'), addDaysIso(templeNewDl, -21), 'Temple ref = main - 21d');
    assert.equal(byTarget.get('t-t-sub'), addDaysIso(templeNewDl, -7), 'Temple submit honors customized workspace template offset (-7d)');
    assert.equal(byTarget.get('t-t-rep'), addDaysIso(templeMediaDl, -30), 'Temple rep = prescreen round - 30d');
    assert.equal(byTarget.get('t-t-tea'), addDaysIso(templeMediaDl, -14), 'Temple teacher review = prescreen round - 14d');
    assert.equal(byTarget.get('t-t-upl'), addDaysIso(templeMediaDl, -3), 'Temple upload = prescreen round - 3d');

    // Longy (+18d tight deadline) -> never in the past, never > deadline, and monotonic order: acc <= ref <= sub <= deadline!
    const lAcc = byTarget.get('t-l-acc');
    const lRef = byTarget.get('t-l-ref');
    const lSub = byTarget.get('t-l-sub');
    assert.ok(lAcc > today, `Longy account (${lAcc}) must be strictly in the future (> ${today})`);
    assert.ok(lAcc <= lRef && lRef <= lSub && lSub <= longyTightDl, `Longy order must hold: ${lAcc} <= ${lRef} <= ${lSub} <= ${longyTightDl}`);

    // Feedback endpoint accepts action: 'reschedule' when advisor clicks Adopt
    const adoptFb = await h.call('/api/ai/feedback', {
      method: 'POST',
      cookie: ckA,
      body: {
        studentId: 'stu-rs',
        key: cards[0].key,
        action: 'reschedule',
        kind: 'update',
        decision: 'adopt',
        targetId: cards[0].targetId
      }
    });
    assert.equal(adoptFb.status, 200);

    // 2) Programmatic /api/ai/run { action: 'reschedule' } consumes ZERO AI quota and makes ZERO model calls (even scoped to single application)
    let modelCalled = false;
    globalThis.__fqaiModelHook = async () => { modelCalled = true; throw new Error('must not invoke LLM'); };
    const usageBefore = h.db.raw.prepare('SELECT COALESCE(SUM(n), 0) AS total FROM fq_ai_usage').get().total;

    const scopedRun = await h.call('/api/ai/run', {
      method: 'POST',
      cookie: ckA,
      body: { action: 'reschedule', studentId: 'stu-rs', applicationId: 'app-longy' }
    });
    assert.equal(scopedRun.status, 200);
    assert.equal(modelCalled, false, 'programmatic reschedule must not call LLM');
    assert.equal(h.db.raw.prepare('SELECT COALESCE(SUM(n), 0) AS total FROM fq_ai_usage').get().total, usageBefore, 'programmatic reschedule must consume 0 AI quota');
    const scopedEvs = parseSse(scopedRun.text);
    const scopedCards = scopedEvs.find(e => e.type === 'result')?.result?.cards || [];
    assert.deepEqual(scopedCards.map(c => c.targetId).sort(), ['t-l-acc', 't-l-ref', 't-l-sub']);

    // 3) RBAC boundaries: other advisor (advB) and writer (wrt) cannot reschedule stu-rs (403 / tool denied)
    const crossAdv = parseSse((await h.call('/api/ai/run', {
      method: 'POST', cookie: ckB, body: { action: 'reschedule', studentId: 'stu-rs' }
    })).text);
    assert.ok(crossAdv.some(e => e.type === 'error' && e.text.includes('权限')));

    let writerToolsSeen = [];
    globalThis.__fqaiModelHook = async (_cfg, body) => {
      writerToolsSeen = (body.tools || []).map(t => t.function?.name);
      return { choices: [{ message: { role: 'assistant', content: '无修改权限' } }], usage: { prompt_tokens: 5, completion_tokens: 5 } };
    };
    await h.call('/api/ai/chat', {
      method: 'POST', cookie: ckW, body: { message: '重排任务', studentId: 'stu-rs', web: false }
    });
    assert.ok(!writerToolsSeen.includes('propose_task_schedule'), 'read-only writer must not receive propose_task_schedule tool');

    // 4) Client UI contract check
    const clientAi = await readFile(new URL('../../public/apply/app/ai.js', import.meta.url), 'utf8');
    assert.match(clientAi, /id:\s*'reschedule'/);
    assert.match(clientAi, /action !== 'reschedule'/);
    assert.match(clientAi, /applicationId:\s*sel\.applicationId\s*\|\|\s*''/);
  } finally {
    globalThis.__fqaiModelHook = prevModel;
    h.db.close();
  }
});
