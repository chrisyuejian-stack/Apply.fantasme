import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createWorkerHarness,extractCookie} from './helpers.mjs';

async function fixture(extraEnv = {}) {
  const h = await createWorkerHarness(extraEnv);
  const setup = await h.call('/api/setup', {
    method: 'POST',
    body: {setupKey: h.env.APPLY_SETUP_KEY, name: 'Supervisor', username: 'sup', password: 'Supervisor2026', demo: false}
  });
  const sup = extractCookie(setup.headers);
  async function account(username, role, studentId) {
    const r = await h.call('/api/users', {method: 'POST', cookie: sup, body: {username, name: username, role, studentId}});
    assert.equal(r.status, 200, r.text);
    const c = extractCookie((await h.call('/api/login', {method: 'POST', body: {username, password: r.data.password}})).headers);
    assert.equal((await h.call('/api/password', {method: 'POST', cookie: c, body: {old: r.data.password, new: 'ChangedPassword2026'}})).status, 200);
    return {id: r.data.user.id, cookie: c};
  }
  const advisor = await account('advisor', 'advisor');
  const otherAdv = await account('other.adv', 'advisor');
  const writer = await account('writer', 'writer');
  const writer2 = await account('writer2', 'writer');
  assert.equal((await h.call('/api/t/students/stu-1', {
    method: 'PUT', cookie: sup,
    body: {id: 'stu-1', name: '林同学', advisorId: advisor.id, writerIds: [writer.id], status: 'active'}
  })).status, 200);
  assert.equal((await h.call('/api/t/students/stu-2', {
    method: 'PUT', cookie: sup,
    body: {id: 'stu-2', name: '其他同学', advisorId: otherAdv.id, writerIds: [], status: 'active'}
  })).status, 200);
  const student = await account('student.one', 'student', 'stu-1');
  return {...h, sup, advisor, otherAdv, writer, writer2, student, cleanup: () => h.db.close()};
}

test('batch3: Fast-Track advisor finalization, task auto-close, PS guard, and mid-review mode lock', async () => {
  const h = await fixture();
  try {
    // 1. Advisor cannot create PS with workflowMode=fast
    const badPs = await h.call('/api/t/documents/doc-bad-ps', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-bad-ps', studentId: 'stu-1', type: 'ps', title: 'Main PS', writerId: h.writer.id, workflowMode: 'fast', needStudentConfirm: false}
    });
    assert.equal(badPs.status, 403);

    // 2. Advisor creates CV with workflowMode=fast & needStudentConfirm=false + linked open task
    const d0 = (await h.call('/api/t/documents/doc-cv', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-cv', studentId: 'stu-1', type: 'cv', title: '音乐简历 CV', submissionId: null, applicationIds: [], writerId: h.writer.id, workflowMode: 'fast', needStudentConfirm: false}
    })).data.record;
    assert.equal(d0.workflowMode, 'fast');

    const t0 = (await h.call('/api/t/tasks/tsk-cv', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'tsk-cv', studentId: 'stu-1', documentId: 'doc-cv', title: '撰写音乐简历 CV', status: 'todo', dueDate: '2027-01-10'}
    })).data.record;
    assert.equal(t0.status, 'todo');

    const v1 = (await h.call('/api/t/versions/v-cv-1', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {id: 'v-cv-1', documentId: 'doc-cv', studentId: 'stu-1', no: 1, kind: 'text', text: 'Violin performance CV draft content.'}
    })).data.record;
    const d1 = (await h.call('/api/t/documents/doc-cv', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {...d0, currentVersionId: v1.id, status: 'advisor_review', _base: d0.updatedAt}
    })).data.record;

    // Advisor approves fast-track CV -> straight to final & atomically closes linked task!
    const rev = await h.call('/api/documents/doc-cv/review', {
      method: 'POST', cookie: h.advisor.cookie,
      body: {base: d1.updatedAt, versionId: v1.id, stage: 'advisor', decision: 'approve', comment: '格式清晰，定稿'}
    });
    assert.equal(rev.status, 200, rev.text);
    assert.equal(rev.data.document.status, 'final');

    const taskAfter = JSON.parse(h.db.raw.prepare("SELECT data FROM records WHERE tbl='tasks' AND id='tsk-cv'").get().data);
    assert.equal(taskAfter.status, 'done');
    assert.ok(taskAfter.doneAt);

    // 3. Fast-Track with needStudentConfirm=true goes advisor_review -> student_review
    const dAs0 = (await h.call('/api/t/documents/doc-as', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-as', studentId: 'stu-1', type: 'artist_statement', title: '作品说明', writerId: h.writer.id, workflowMode: 'fast', needStudentConfirm: true}
    })).data.record;
    const vAs = (await h.call('/api/t/versions/v-as-1', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {id: 'v-as-1', documentId: 'doc-as', studentId: 'stu-1', no: 1, kind: 'text', text: 'Artist statement draft.'}
    })).data.record;
    const dAs1 = (await h.call('/api/t/documents/doc-as', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {...dAs0, currentVersionId: vAs.id, status: 'advisor_review', _base: dAs0.updatedAt}
    })).data.record;
    const revAs = await h.call('/api/documents/doc-as/review', {
      method: 'POST', cookie: h.advisor.cookie,
      body: {base: dAs1.updatedAt, versionId: vAs.id, stage: 'advisor', decision: 'approve'}
    });
    assert.equal(revAs.status, 200, revAs.text);
    assert.equal(revAs.data.document.status, 'student_review');

    // 4. Advisor cannot flip standard doc to fast mid-review (advisor_review) OR after rejecting to revising (P1-1)!
    const dStd0 = (await h.call('/api/t/documents/doc-std', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-std', studentId: 'stu-1', type: 'supplemental', title: '补充文书', writerId: h.writer.id, workflowMode: 'standard'}
    })).data.record;
    const vStd = (await h.call('/api/t/versions/v-std-1', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {id: 'v-std-1', documentId: 'doc-std', studentId: 'stu-1', no: 1, kind: 'text', text: 'Supplemental essay draft.'}
    })).data.record;
    const dStd1 = (await h.call('/api/t/documents/doc-std', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {...dStd0, currentVersionId: vStd.id, status: 'advisor_review', _base: dStd0.updatedAt}
    })).data.record;
    assert.equal((await h.call('/api/t/documents/doc-std', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {...dStd1, workflowMode: 'fast', _base: dStd1.updatedAt}
    })).status, 403);
    const dStdRej = (await h.call('/api/documents/doc-std/review', {
      method: 'POST', cookie: h.advisor.cookie,
      body: {base: dStd1.updatedAt, versionId: vStd.id, stage: 'advisor', decision: 'changes', comment: '先改再审'}
    })).data.document;
    assert.equal((await h.call('/api/t/documents/doc-std', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {...dStdRej, workflowMode: 'fast', _base: dStdRej.updatedAt}
    })).status, 403);

    // 5. Legacy production doc (no workflowMode property in DB) must still allow student PUT confirmation
    const legacyDoc = {id: 'doc-legacy', studentId: 'stu-1', type: 'ps', title: '历史主文书', writerId: h.writer.id, status: 'student_review', currentVersionId: vStd.id, needStudentConfirm: true, createdAt: '2026-10-01T00:00:00.000Z', updatedAt: '2026-10-01T00:00:00.000Z'};
    h.db.raw.prepare("INSERT INTO records(tbl,id,student_id,data,updated_at) VALUES('documents',?,?,?,?)").run(legacyDoc.id, legacyDoc.studentId, JSON.stringify(legacyDoc), legacyDoc.updatedAt);
    const stuConfirmLegacy = await h.call('/api/t/documents/doc-legacy', {
      method: 'PUT', cookie: h.student.cookie,
      body: {...legacyDoc, status: 'final', _base: legacyDoc.updatedAt}
    });
    assert.equal(stuConfirmLegacy.status, 200, stuConfirmLegacy.text);
    assert.equal(stuConfirmLegacy.data.record.status, 'final');
  } finally {
    h.cleanup();
  }
});

test('batch3: direct return-to-supervisor on revising, 5000-word cap, Master Doc derivation, and advisor writerIds assignment', async () => {
  const h = await fixture();
  try {
    // 1. Advisor assigns writer2 in writerIds (valid), cannot assign supervisor/invalid ID (400), cannot change advisorId
    const stuRow = JSON.parse(h.db.raw.prepare("SELECT data FROM records WHERE tbl='students' AND id='stu-1'").get().data);
    const badWriter = await h.call('/api/t/students/stu-1', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {...stuRow, writerIds: [h.otherAdv.id], _base: stuRow.updatedAt}
    });
    assert.equal(badWriter.status, 400);

    const okWriter = await h.call('/api/t/students/stu-1', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {...stuRow, advisorId: h.otherAdv.id, writerIds: [h.writer.id, h.writer2.id], _base: stuRow.updatedAt}
    });
    assert.equal(okWriter.status, 200, okWriter.text);
    assert.equal(okWriter.data.record.advisorId, h.advisor.id); // advisorId stays locked
    assert.deepEqual(okWriter.data.record.writerIds, [h.writer.id, h.writer2.id]);

    // P1-2: Deactivating writer2 later must NOT break advisor edits to student record
    assert.equal((await h.call('/api/users/' + h.writer2.id, {method: 'PUT', cookie: h.sup, body: {active: false}})).status, 200);
    const stuEditAfterDeactivate = await h.call('/api/t/students/stu-1', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {...okWriter.data.record, currentSchool: '上海音乐学院附中', _base: okWriter.data.record.updatedAt}
    });
    assert.equal(stuEditAfterDeactivate.status, 200, stuEditAfterDeactivate.text);

    // 2. Master Doc & variant parentDocumentId validation (same student ok, cross-student 403, deleted parent doesn't brick writer submit)
    const master = (await h.call('/api/t/documents/doc-master', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-master', studentId: 'stu-1', type: 'supplemental', title: '通用主稿', submissionId: null, applicationIds: [], writerId: h.writer.id}
    })).data.record;
    const otherDoc = (await h.call('/api/t/documents/doc-other', {
      method: 'PUT', cookie: h.otherAdv.cookie,
      body: {id: 'doc-other', studentId: 'stu-2', type: 'cv', title: 'Other Student Doc', writerId: h.writer.id}
    })).data.record;
    assert.equal((await h.call('/api/t/documents/doc-bad-parent', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-bad-parent', studentId: 'stu-1', type: 'supplemental', title: 'Cross', parentDocumentId: otherDoc.id, writerId: h.writer.id}
    })).status, 403);
    const variant = await h.call('/api/t/documents/doc-variant', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-variant', studentId: 'stu-1', type: 'supplemental', title: 'RCM 变体', parentDocumentId: master.id, writerId: h.writer.id}
    });
    assert.equal(variant.status, 200, variant.text);
    assert.equal(variant.data.record.parentDocumentId, master.id);

    // P1-3: Even if parent is deleted, writer can still submit variant without 403/500
    const master2 = (await h.call('/api/t/documents/doc-master-del', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-master-del', studentId: 'stu-1', type: 'cv', title: '临时主稿', writerId: h.writer.id}
    })).data.record;
    const variant2 = (await h.call('/api/t/documents/doc-variant-del', {
      method: 'PUT', cookie: h.advisor.cookie,
      body: {id: 'doc-variant-del', studentId: 'stu-1', type: 'cv', title: '衍生 CV', parentDocumentId: master2.id, writerId: h.writer.id}
    })).data.record;
    assert.equal((await h.call('/api/t/documents/' + master2.id, {method: 'DELETE', cookie: h.sup})).status, 200);
    const vVar2 = (await h.call('/api/t/versions/v-var2', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {id: 'v-var2', documentId: variant2.id, studentId: 'stu-1', no: 1, kind: 'text', text: 'Derived CV content'}
    })).data.record;
    assert.equal((await h.call('/api/t/documents/' + variant2.id, {
      method: 'PUT', cookie: h.writer.cookie,
      body: {...variant2, currentVersionId: vVar2.id, status: 'advisor_review', _base: variant2.updatedAt}
    })).status, 200);

    // 3. 5000-word essay text accepted (2500w ok, 5001w -> 400)
    const words2500 = Array.from({length: 2500}, (_, idx) => 'word' + idx).join(' ');
    const words5001 = Array.from({length: 5001}, (_, idx) => 'w' + idx).join(' ');
    const vTooLong = await h.call('/api/t/versions/v-long-bad', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {id: 'v-long-bad', documentId: master.id, studentId: 'stu-1', no: 1, kind: 'text', text: words5001}
    });
    assert.equal(vTooLong.status, 400);

    const v2500 = await h.call('/api/t/versions/v-long-ok', {
      method: 'PUT', cookie: h.writer.cookie,
      body: {id: 'v-long-ok', documentId: master.id, studentId: 'stu-1', no: 1, kind: 'text', text: words2500}
    });
    assert.equal(v2500.status, 200, v2500.text);
    assert.equal(v2500.data.record.words, 2500);

    // 4. Direct return-to-supervisor only allowed when supervisor rejected
    const dAdv = (await h.call('/api/t/documents/' + master.id, {
      method: 'PUT', cookie: h.writer.cookie,
      body: {...master, currentVersionId: v2500.data.record.id, status: 'advisor_review', _base: master.updatedAt}
    })).data.record;

    // Advisor rejects -> writer CANNOT jump straight to supervisor_review (403)
    const dAdvRej = (await h.call('/api/documents/' + master.id + '/review', {
      method: 'POST', cookie: h.advisor.cookie,
      body: {base: dAdv.updatedAt, versionId: v2500.data.record.id, stage: 'advisor', decision: 'changes', comment: '顾问意见'}
    })).data.document;
    assert.equal((await h.call('/api/t/documents/' + master.id, {
      method: 'PUT', cookie: h.writer.cookie,
      body: {...dAdvRej, status: 'supervisor_review', _base: dAdvRej.updatedAt}
    })).status, 403);

    // Writer submits to advisor -> advisor approves -> supervisor rejects -> writer CAN return directly to supervisor_review!
    const dAdv2 = (await h.call('/api/t/documents/' + master.id, {
      method: 'PUT', cookie: h.writer.cookie,
      body: {...dAdvRej, status: 'advisor_review', _base: dAdvRej.updatedAt}
    })).data.record;
    const dSup = (await h.call('/api/documents/' + master.id + '/review', {
      method: 'POST', cookie: h.advisor.cookie,
      body: {base: dAdv2.updatedAt, versionId: v2500.data.record.id, stage: 'advisor', decision: 'approve'}
    })).data.document;
    assert.equal(dSup.status, 'supervisor_review');

    // Supervisor can also revise with 2500+ words via /revise
    const revised = await h.call('/api/documents/' + master.id + '/revise', {
      method: 'POST', cookie: h.sup,
      body: {base: dSup.updatedAt, versionId: v2500.data.record.id, text: words2500 + ' revised', note: '长文修订'}
    });
    assert.equal(revised.status, 200, revised.text);
    const dSup2 = revised.data.document;

    const dSupRej = (await h.call('/api/documents/' + master.id + '/review', {
      method: 'POST', cookie: h.sup,
      body: {base: dSup2.updatedAt, versionId: dSup2.currentVersionId, stage: 'supervisor', decision: 'changes', comment: '主管意见：精简结尾'}
    })).data.document;
    assert.equal(dSupRej.status, 'revising');

    const dDirect = await h.call('/api/t/documents/' + master.id, {
      method: 'PUT', cookie: h.writer.cookie,
      body: {...dSupRej, status: 'supervisor_review', _base: dSupRej.updatedAt}
    });
    assert.equal(dDirect.status, 200, dDirect.text);
    assert.equal(dDirect.data.record.status, 'supervisor_review');
  } finally {
    h.cleanup();
  }
});

test('batch3: AI semanticKey cross-source dedup, multi-recommender preservation, and app: refRequest resolution in precheck & refs', async () => {
  const prevHook = globalThis.__fqaiModelHook;
  globalThis.__fqaiModelHook = async (_cfg, body) => {
    const req = JSON.parse(body.messages[1].content);
    if (body.fqAction === 'refs') {
      return {
        choices: [{message: {content: JSON.stringify({drafts: req.items.map(it => ({id: it.id, body: `请为学生向 ${it.platform} 提交推荐信`}))})}}],
        usage: {prompt_tokens: 10, completion_tokens: 10}
      };
    }
    if (body.fqAction === 'precheck') {
      return {
        choices: [{message: {content: JSON.stringify({summary: 'OK', cards: [], manual: []})}}],
        usage: {prompt_tokens: 10, completion_tokens: 10}
      };
    }
    return {choices: [{message: {content: JSON.stringify({summary: 'OK', cards: []})}}], usage: {prompt_tokens: 5, completion_tokens: 5}};
  };
  const h = await fixture({AI_ENABLED: '1', DEEPSEEK_API_KEY: 'synthetic-test-key'});
  try {
    // Set up submission, application, two recommenders, sub: + two app: refRequests, and an existing tpl-ref task for sub:sub-1
    await h.call('/api/t/submissions/sub-1', {method: 'PUT', cookie: h.advisor.cookie, body: {id: 'sub-1', studentId: 'stu-1', platform: 'ucas_conservatoires', status: 'not_started'}});
    await h.call('/api/t/applications/app-1', {method: 'PUT', cookie: h.advisor.cookie, body: {id: 'app-1', studentId: 'stu-1', schoolName: 'Royal College of Music', program: 'BMus Piano', parts: [{id: 'p-1', submissionId: 'sub-1', label: '主申请', required: true, deadline: {date: '2027-02-01', verified: true}}]}});
    await h.call('/api/t/recommenders/rec-1', {method: 'PUT', cookie: h.advisor.cookie, body: {id: 'rec-1', studentId: 'stu-1', name: '王教授', title: '钢琴系主任'}});
    await h.call('/api/t/recommenders/rec-2', {method: 'PUT', cookie: h.advisor.cookie, body: {id: 'rec-2', studentId: 'stu-1', name: '陈老师', title: '专业导师'}});
    await h.call('/api/t/refRequests/rq-sub', {method: 'PUT', cookie: h.advisor.cookie, body: {id: 'rq-sub', studentId: 'stu-1', recommenderId: 'rec-1', target: 'sub:sub-1', status: 'not_invited', dueAt: '2027-02-01'}});
    await h.call('/api/t/refRequests/rq-app-1', {method: 'PUT', cookie: h.advisor.cookie, body: {id: 'rq-app-1', studentId: 'stu-1', recommenderId: 'rec-1', target: 'app:app-1', status: 'not_invited', dueAt: '2027-02-10'}});
    await h.call('/api/t/refRequests/rq-app-2', {method: 'PUT', cookie: h.advisor.cookie, body: {id: 'rq-app-2', studentId: 'stu-1', recommenderId: 'rec-2', target: 'app:app-1', status: 'not_invited', dueAt: '2027-02-12'}});
    // Existing template ref task for sub-1
    await h.call('/api/t/tasks/tsk-tpl-ref', {method: 'PUT', cookie: h.advisor.cookie, body: {id: 'tsk-tpl-ref', studentId: 'stu-1', submissionId: 'sub-1', templateId: 'tpl-ref', scopeKey: 'sub:sub-1', title: 'UCAS Conservatoires · 邀请推荐人并跟进提交', status: 'todo', dueDate: '2027-01-10'}});

    const parseSse = text => {
      const events = [];
      for (const chunk of String(text || '').split('\n\n')) {
        const line = chunk.split('\n').find(x => x.startsWith('data: '));
        if (line) { try { events.push(JSON.parse(line.slice(6))); } catch {} }
      }
      return {
        result: [...events].reverse().find(e => e.type === 'result')?.result || null,
        err: events.find(e => e.type === 'error')?.text || null
      };
    };

    // 1. AI precheck includes BOTH sub: and app: refRequests (all 3)
    const preRaw = await h.call('/api/ai/run', {method: 'POST', cookie: h.advisor.cookie, body: {action: 'precheck', studentId: 'stu-1', applicationId: 'app-1'}});
    assert.equal(preRaw.status, 200, preRaw.text);
    const pre = parseSse(preRaw.text);
    assert.equal(pre.err, null);
    const refChecks = (pre.result.checks || []).filter(c => String(c.label).startsWith('推荐信 · '));
    assert.equal(refChecks.length, 3);

    // 2. AI refs resolves app: school name (not "—"), deduplicates sub-1 against tpl-ref, AND preserves BOTH rec-1 & rec-2 on app-1 (P1-5)!
    const refsRaw = await h.call('/api/ai/run', {method: 'POST', cookie: h.advisor.cookie, body: {action: 'refs', studentId: 'stu-1'}});
    assert.equal(refsRaw.status, 200, refsRaw.text);
    const refs = parseSse(refsRaw.text);
    assert.equal(refs.err, null);
    assert.ok(refs.result.drafts.some(d => /皇家音乐学院|Royal College of Music/.test(d.body)), JSON.stringify(refs.result.drafts));
    assert.ok(refs.result.drafts.every(d => !d.body.includes('向 — ')));
    const addCards = (refs.result.cards || []).filter(c => c.kind === 'add');
    assert.ok(!addCards.some(c => c.submissionId === 'sub-1'), 'tpl-ref 已存在时，AI 不应重复生成 sub:sub-1 推荐人邀请卡片');
    const appCards = addCards.filter(c => c.applicationId === 'app-1');
    assert.equal(appCards.length, 2, '同一目标下多位未邀请推荐人不应被批内语义键误去重');
  } finally {
    globalThis.__fqaiModelHook = prevHook;
    h.cleanup();
  }
});

test('batch3: built frontend includes optimistic #101 checklist, 5000w cap, intake import, collecting material, and recommender matrix', async () => {
  const built = await readFile(new URL('../../public/apply/app/app.js', import.meta.url), 'utf8');
  assert.match(built, /const x = 5e3;/);
  assert.match(built, /data-act="mat-import-intake"/);
  assert.match(built, /data-act="ref-matrix-cell"/);
  assert.match(built, /act: "doc-derive"/);
  assert.match(built, /function fqTaskSemanticKey/);
  assert.match(built, /非「收集中」状态请填写以 http:\/\/ 或 https:\/\/ 开头的网盘链接/);
  // #101 optimistic checklist: fqReviewUIWrite should not call await st.load() before catch(error)
  const rcStart = built.indexOf('async function fqReviewUIWrite(');
  assert.ok(rcStart > 0);
  const rcTry = built.slice(rcStart, built.indexOf('}catch(error){', rcStart));
  assert.doesNotMatch(rcTry, /await st\.load\(\)/);
});
