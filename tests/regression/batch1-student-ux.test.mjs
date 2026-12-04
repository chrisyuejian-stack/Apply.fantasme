import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createWorkerHarness,extractCookie} from './helpers.mjs';

test('Batch 1 backend: student bootstrap sets _locked on referenced recommenders without exposing refRequests, includes redacted supervisor in Nt, and preserves BUG-04', async () => {
  const h = await createWorkerHarness();
  try {
    const sup = extractCookie((await h.call('/api/setup', {
      method: 'POST',
      body: {setupKey: h.env.APPLY_SETUP_KEY, name: '总主管', username: 'sup', password: 'Supervisor2026', demo: false}
    })).headers);
    const put = (tbl, row, cookie = sup) => h.call('/api/t/' + tbl + '/' + row.id, {method: 'PUT', cookie, body: row});
    const advCreated = await h.call('/api/users', {method: 'POST', cookie: sup, body: {username: 'adv1', name: '李顾问', role: 'advisor'}});
    assert.equal(advCreated.status, 200);
    assert.equal((await put('students', {id: 'stu-1', name: '张同学', advisorId: advCreated.data.user.id})).status, 200);
    const stuCreated = await h.call('/api/users', {method: 'POST', cookie: sup, body: {username: '13800138000', name: '张同学', role: 'student', studentId: 'stu-1'}});
    assert.equal(stuCreated.status, 200);
    const stuCookie = extractCookie((await h.call('/api/login', {method: 'POST', body: {username: '13800138000', password: stuCreated.data.password}})).headers);
    assert.equal((await h.call('/api/password', {method: 'POST', cookie: stuCookie, body: {old: stuCreated.data.password, new: 'StudentNew2026'}})).status, 200);

    // Seed recommenders (1 locked with refRequest, 1 editable own intake, 1 staff-owned) + repertoire + materials
    assert.equal((await put('recommenders', {id: 'rc-locked', studentId: 'stu-1', name: '王教授', note: '内部备注', fromIntake: true})).status, 200);
    assert.equal((await put('recommenders', {id: 'rc-open', studentId: 'stu-1', name: '陈教授', fromIntake: true})).status, 200);
    assert.equal((await put('recommenders', {id: 'rc-staff', studentId: 'stu-1', name: '顾问录入老师', fromIntake: false})).status, 200);
    assert.equal((await put('refRequests', {id: 'rr-1', studentId: 'stu-1', recommenderId: 'rc-locked', target: 'sub:sub-1', status: 'invited'})).status, 200);
    assert.equal((await put('repertoire', {id: 'rep-1', studentId: 'stu-1', composer: 'Chopin', title: 'Ballade'})).status, 200);
    assert.equal((await put('materials', {id: 'mat-1', studentId: 'stu-1', title: '录像', feedback: [{text: '内部意见'}]})).status, 200);

    const boot = (await h.call('/api/bootstrap', {cookie: stuCookie})).data;
    // Decision #1: tasks, refRequests, repertoire, materials remain strictly hidden from students
    assert.deepEqual(boot.data.tasks, []);
    assert.deepEqual(boot.data.refRequests, []);
    assert.deepEqual(boot.data.repertoire, []);
    assert.deepEqual(boot.data.materials, []);
    // Recommenders receive _locked boolean ONLY for rc-locked, with note stripped
    const byId = Object.fromEntries(boot.data.recommenders.map(r => [r.id, r]));
    assert.equal(byId['rc-locked']._locked, true);
    assert.equal(byId['rc-locked'].note, undefined);
    assert.equal(byId['rc-open']._locked, undefined);
    assert.equal(byId['rc-staff']._locked, undefined);
    // Supervisor appears in redacted form so proxy-confirm resolves name instead of 未分配
    const supUser = boot.users.find(u => u.role === 'supervisor');
    assert.ok(supUser, 'supervisor must be in student bootstrap.users');
    assert.equal(supUser.name, '总主管');
    assert.equal(supUser.username, undefined);
    assert.equal(supUser.pw_hash, undefined);

    // Server strips _locked on save and preserves BUG-04 409/403 protections
    const saveOpen = await put('recommenders', {...byId['rc-open'], name: '陈教授（更新）', _locked: true, _base: byId['rc-open'].updatedAt}, stuCookie);
    assert.equal(saveOpen.status, 200, saveOpen.text);
    assert.equal(saveOpen.data.record._locked, undefined);
    assert.equal((await put('recommenders', {...byId['rc-locked'], name: '篡改', _base: byId['rc-locked'].updatedAt}, stuCookie)).status, 409);
    assert.equal((await put('recommenders', {...byId['rc-staff'], name: '篡改', _base: byId['rc-staff'].updatedAt}, stuCookie)).status, 403);
  } finally { h.db.close(); }
});

test('Batch 1 frontend: built app.js, login.js, and app.css include progress accuracy, intake read-only, review redirect, nav badge & mobile fixes', async () => {
  const [appJs, loginJs, appCss] = await Promise.all([
    readFile(new URL('../../public/apply/app/app.js', import.meta.url), 'utf8'),
    readFile(new URL('../../public/apply/login.js', import.meta.url), 'utf8'),
    readFile(new URL('../../public/apply/app/app.css', import.meta.url), 'utf8')
  ]);
  // Progress accuracy & waitlist/declined/rejected/zt fixes
  assert.match(appJs, /if \("waitlist" === s\) return \{\s*idx: 4/);
  assert.match(appJs, /declined: "declined" === e/);
  assert.match(appJs, /stopAt: 4/);
  assert.match(appJs, /return !!t\.submissionId && xt\(bt\.sub\(t\.submissionId\)\);/);
  // Student review changes redirect to #/home + friendly toasts
  assert.match(appJs, /if \("student" === s && "changes" === a\) \{\s*Rs\("#\/home"\);/);
  assert.match(appJs, /修改意见已发送给顾问与文书老师/);
  assert.match(appJs, /"已确认定稿"/);
  // Intake recommender save-chain protection + read-only card
  assert.match(appJs, /if \(isStu && \(e\.fromIntake !== !0 \|\| e\._locked\)\) continue;/);
  assert.match(appJs, /const readOnly = n && \(hasReq \|\| rec\.fromIntake !== !0\);/);
  // Nav badges omit 0 and student home shows fee banner & overdue deadlines
  assert.match(appJs, /sentFeeCnt \? \{n: sentFeeCnt, hot: !0\} : null/);
  assert.match(appJs, /claimedCnt \? \{n: claimedCnt, hot: !0\} : null/);
  assert.match(appJs, /待付款费用单/);
  assert.match(appJs, /当前无需你操作，老师正在按计划推进/);
  assert.match(appJs, /已撤回院校/);
  assert.match(appJs, /copy: '<rect x="9" y="9"/);
  // Login 11-digit phone fallback to formal /login on 401 or 429
  assert.match(loginJs, /if \(diyErr && \(diyErr\.status === 401 \|\| diyErr\.status === 429\)\)/);
  assert.match(loginJs, /await call\('\/login', \{ username: name, password: pw \}\)/);
  // Mobile bottom nav, backdrop, 100dvh, 16px input anti-zoom (including .intake-table specificity)
  assert.match(appCss, /\.sidebar-backdrop/);
  assert.match(appCss, /\.student-bottom-nav/);
  assert.match(appCss, /height:100dvh/);
  assert.match(appCss, /\.input,\.select,\.textarea,\.intake-table \.input,\.intake-table \.select\{font-size:16px\}/);
});
