import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

const navPagesSrc = await readFile(new URL('../../src/client/app/parts/30-nav-pages.js', import.meta.url), 'utf8');
const diyBootSrc = await readFile(new URL('../../src/client/app/parts/40-diy-boot.js', import.meta.url), 'utf8');
const reqdbSrc = await readFile(new URL('../../src/client/app/parts/38-reqdb-studio.js', import.meta.url), 'utf8');
const clientAiSrc = await readFile(new URL('../../public/apply/app/ai.js', import.meta.url), 'utf8');
const serverAiSrc = await readFile(new URL('../../src/server/ai.js', import.meta.url), 'utf8');

function createDiyClientHarness() {
  const store = {
    apps: [],
    submissions: [],
    tasks: [],
    docs: [],
    mats: [],
    repertoire: [],
    recommenders: [],
    refRequests: [],
    rounds: [],
    versions: [],
    activity: []
  };
  const schools = {
    rcm: { id: 'rcm', zh: '皇家音乐学院', en: 'Royal College of Music', abbr: 'RCM', country: 'UK', system: 'UCAS Conservatoires' },
    ram: { id: 'ram', zh: '皇家音乐专科学院', en: 'Royal Academy of Music', abbr: 'RAM', country: 'UK', system: 'UCAS Conservatoires' },
    guildhall: { id: 'guildhall', zh: '市政厅音乐戏剧学院', en: 'Guildhall School', abbr: 'GSMD', country: 'UK', system: 'UCAS Conservatoires' },
    juilliard: { id: 'juilliard', zh: '茱莉亚学院', en: 'The Juilliard School', abbr: 'Juilliard', country: 'US', system: '学校官网网申' },
    berklee: { id: 'berklee', zh: '伯克利音乐学院', en: 'Berklee College of Music', abbr: 'Berklee', country: 'US', system: '学校官网网申' }
  };
  const deadlinesBySchool = {
    rcm: [
      { d: '2027-10-01', lv: 'PG', k: ['app'], mj: ['*'], p: 'UCAS Conservatoires 主轮截止' },
      { d: '2027-11-01', lv: 'PG', k: ['pre', 'rec'], mj: ['*'], p: 'Acceptd 预审视频截止' }
    ],
    ram: [
      { d: '2027-10-01', lv: 'PG', k: ['app'], mj: ['*'], p: 'UCAS Conservatoires 主轮截止' },
      { d: '2027-11-10', lv: 'PG', k: ['rec'], mj: ['*'], p: '预审录像提交截止' }
    ],
    guildhall: [
      { d: '2027-10-01', lv: 'PG', k: ['app'], mj: ['*'], p: 'UCAS Conservatoires 主轮截止' },
      { d: '2027-11-15', lv: 'PG', k: ['pre'], mj: ['*'], p: '初筛录像截止' }
    ],
    juilliard: [
      { d: '2027-12-01', lv: 'PG', k: ['app', 'pre'], mj: ['*'], p: '主申请及预审截止' },
      { d: '2027-12-15', lv: 'PG', k: ['doc'], mj: ['*'], p: '语言及成绩单补交截止' }
    ],
    berklee: [
      { d: '2027-11-01', lv: 'PG', k: ['app'], mj: ['*'], p: 'EA 申请截止' }
    ]
  };
  const recordsBySchool = {
    rcm: [
      { id: 'rcm-aud', school: 'rcm', cat: 'audition', zh: '需提交 15 分钟录像初筛并参加现场面试' },
      { id: 'rcm-eng', school: 'rcm', cat: 'english', zh: 'IELTS 6.0 (5.5)', ielts: [{ o: '6.0', m: '5.5', p: 'MMus 直录' }] },
      { id: 'rcm-acad', school: 'rcm', cat: 'academic', zh: '本科学位证与中英文成绩单' }
    ],
    ram: [
      { id: 'ram-aud', school: 'ram', cat: 'audition', zh: '需提交预审视频录像' },
      { id: 'ram-eng', school: 'ram', cat: 'english', zh: 'IELTS 6.0 (5.5)', ielts: [{ o: '6.0', m: '5.5', p: 'MMus 直录' }] },
      { id: 'ram-acad', school: 'ram', cat: 'academic', zh: '在读证明与中英文成绩单' }
    ],
    guildhall: [
      { id: 'gsmd-aud', school: 'guildhall', cat: 'audition', zh: '需上传初筛录像' },
      { id: 'gsmd-eng', school: 'guildhall', cat: 'english', zh: 'IELTS 6.0 (5.5)', ielts: [{ o: '6.0', m: '5.5', p: 'MMus 直录' }] }
    ],
    juilliard: [
      { id: 'jui-aud', school: 'juilliard', cat: 'audition', zh: '需提交 Prescreening 预审录像' },
      { id: 'jui-eng', school: 'juilliard', cat: 'english', zh: 'TOEFL 89 / IELTS 6.5', ielts: [{ o: '6.5', m: '6.0', p: 'MM 直录' }] },
      { id: 'jui-acad', school: 'juilliard', cat: 'academic', zh: '官方英文成绩单' }
    ],
    berklee: [
      { id: 'berk-aud', school: 'berklee', cat: 'audition', zh: '现场或线上面试 Audition' },
      { id: 'berk-port', school: 'berklee', cat: 'portfolio', zh: '需提交个人作品集与创作阐述' }
    ]
  };
  const C = {
    ucas_conservatoires: { label: 'UCAS Conservatoires', shared: true },
    ucas_ug: { label: 'UCAS Undergraduate', shared: true },
    common_app: { label: 'Common App', shared: true },
    acceptd: { label: 'Acceptd', shared: false },
    school_portal: { label: '学校官网网申', shared: false }
  };
  let idSeq = 1;
  const appEl = { innerHTML: '' };
  const ctx = vm.createContext({
    store,
    appEl,
    recordsEnabled: true,
    _route: { name: 'home' },
    document: {
      getElementById: id => (id === 'app' ? appEl : null),
      querySelector: () => null,
      querySelectorAll: () => [],
      body: { dataset: { diy: '1' }, classList: { remove: () => {}, toggle: () => {}, add: () => {} } }
    },
    window: {},
    C,
    B: { pending: ['待公布', 'plain'], offer: ['已录取', 'ok'] },
    P: { pending: ['待决定', 'plain'], accept: ['确认入读', 'ok'] },
    F: { ps: { label: '个人陈述' }, cv: { label: '音乐简历' }, supplemental: { label: '补充文书' }, other: { label: '其他文书' } },
    V: { prescreen: '预审录像', live: '现场面试' },
    G: { not_invited: ['未邀请', 'warn'], invited: ['已邀请', 'info'], submitted: ['已提交', 'ok'] },
    H: { preparing: ['准备中', 'warn'], ready: ['已齐备', 'ok'] },
    J: { official: '成绩单/证明', other: '其他材料' },
    U: { not_started: ['未开始', 'plain'], in_progress: ['填写中', 'info'], submitted: ['已提交', 'ok'], received: ['已收件', 'ok'] },
    q: { todo: ['待办', 'warn'], doing: ['进行中', 'info'], done: ['已完成', 'ok'], na: ['不适用', 'plain'] },
    O: { todo: ['待办', 'warn'], doing: ['进行中', 'info'], done: ['已完成', 'ok'], na: ['不适用', 'plain'] },
    Ws: { todo: '待开始', doing: '进行中', done: '已完成', na: '不适用' },
    us: [['UG', '本科'], ['PG', '研究生']],
    Ks: 0,
    diyLibFilter: { country: '', q: '' },
    e: '/logo.png',
    a: s => String(s ?? ''),
    y: s => String(s ?? ''),
    p: s => String(s ?? '—'),
    m: s => String(s ?? '—'),
    b: s => String(s ?? '—'),
    h: () => '',
    v: () => '',
    S: s => (/^https?:\/\//i.test(String(s || '')) ? String(s) : ''),
    X: (obj, k) => (Array.isArray(obj?.[k]) ? obj[k][0] : (obj?.[k] || k || '')),
    Ye: () => '你好',
    diyWmLogo: () => '',
    fqGlobalPlatformsBarHtml: () => '',
    fqReqRenderRoute: () => '<div class="reqdb"></div>',
    l: () => '2027-01-10',
    u: d => Math.round((Date.parse(d + 'T00:00:00Z') - Date.parse('2027-01-10T00:00:00Z')) / 86400000),
    c: (date, offset) => new Date(Date.parse(date + 'T00:00:00Z') + offset * 86400000).toISOString().slice(0, 10),
    $: (x, y) => String(x || '9999').localeCompare(String(y || '9999')),
    ct: (arr, mj) => !arr || arr.includes('*') || arr.includes(mj),
    i: prefix => `${prefix}_${idSeq++}`,
    d: () => '2027-01-10T00:00:00Z',
    w: txt => (String(txt || '').match(/\S+/g) || []).length,
    I: () => '',
    Qs: () => '',
    Je: (k, v, s) => `<div class="stat">${k}:${v}:${s || ''}</div>`,
    Me: msg => `<div class="empty">${msg}</div>`,
    Ne: () => '',
    Ve: s => `<span>${s || ''}</span>`,
    Le: (name, label) => `<label>${label}<input name="${name}"></label>`,
    dt: id => schools[id] || null,
    ca: () => Object.values(schools),
    cs: () => [['piano', '钢琴']],
    ot: () => '钢琴',
    mt: ({ schoolId }) => deadlinesBySchool[schoolId] || [],
    pt: ({ schoolId }) => (ctx.recordsEnabled ? (recordsBySchool[schoolId] || []) : []),
    fqSchoolBadge: s => `<span class="badge">${s?.abbr || ''}</span>`,
    fqPortalLinks: () => ({ primary: null, secondary: [] }),
    fqRenderPortalAction: () => '',
    Ys: [
      { id: 'dt-ps', title: '完成个人陈述 / 申请文书定稿', offset: 0, cat: '文书' },
      { id: 'dt-ref', title: '联系推荐人并确认推荐信已提交', offset: 0, cat: '推荐信' },
      { id: 'dt-submit', title: '复核申请表并正式提交', offset: 0, cat: '网申' },
      { id: 'dt-lang', title: '报名语言考试并确认送分完成', offset: 0, cat: '语言' },
      { id: 'dt-docs', title: '准备护照、在读证明、成绩单扫描件', offset: 0, cat: '材料' },
      { id: 'dt-account', title: '注册申请系统账号并核对申请专业', offset: 0, cat: '网申' },
      { id: 'dt-rep', title: '确定本校考试曲目并完成背谱', offset: 0, cat: '专业' },
      { id: 'dt-rec', title: '录制并检查预审录像（画质、音质、时长、分轨）', offset: 0, cat: '专业' },
      { id: 'dt-live', title: '准备现场 / 线上考试与行程安排', offset: null, cat: '面试' },
      { id: 'dt-offer', title: '跟进录取结果与奖学金 / Offer 条件', offset: null, cat: '录取' }
    ],
    Js: ['核对要求', '准备材料', '提交申请', '考试 / 面试', '录取结果', '最终决定'],
    Xs: '',
    ea: {
      cfg: { qr: '', advisorWechat: 'Fantasme_Music', shopUrl: '', shopLabel: '', serviceTitle: '枫琴音乐留学全程服务', serviceText: '全程护航', freeSchools: [], freeTemplates: ['dt-ps', 'dt-ref', 'dt-submit'] },
      d: { config: {}, apps: store.apps, tasks: store.tasks, docs: store.docs, mats: store.mats, submissions: store.submissions, rounds: store.rounds, repertoire: store.repertoire, recommenders: store.recommenders, refRequests: store.refRequests, versions: store.versions, activity: store.activity },
      of: tbl => store[tbl] || [],
      put: (tbl, row) => {
        const arr = store[tbl] || (store[tbl] = []);
        const idx = arr.findIndex(x => x.id === row.id);
        if (idx >= 0) arr[idx] = row;
        else arr.push(row);
        return row;
      },
      remove: (tbl, id) => {
        if (!store[tbl]) return;
        store[tbl] = store[tbl].filter(x => x.id !== id);
      },
      save: () => {}
    },
    ua: {
      school: () => true,
      openSchools: () => Object.values(schools),
      template: () => true
    },
    pa: () => [],
    diyNeedSchoolLoad: () => false,
    diyTierQuotas: () => ({ free: 3, starter: 5, pro: 8, escort: 0 }),
    diyEnt: () => ({
      plan: 'pro_899',
      planEffective: 'pro_899',
      readOnly: false,
      allSchools: false,
      allTemplates: true,
      multiSubmission: true,
      schoolQuota: 8,
      appLimit: 30,
      aiFlashLimit: 80,
      aiProLimit: 20,
      hasDualPlatform: true,
      hasRepertoire: true,
      hasRecommenders: true,
      hasEssayVersions: true,
      cleanPdf: true,
      hasVoucher: false,
      voucherState: null,
      deductionCredit: null,
      unlockedSchoolIds: Object.keys(schools)
    }),
    diyPlanMeta: () => ({ name: '联申进阶版', short: '进阶版', cls: 'pro', priceLabel: '¥899 / 365 天' }),
    diyAiUsage: null,
    ha: () => ctx.acct,
    ba: () => '<div class="qr"></div>',
    Ps: () => ctx._route,
    Zs: false
  });
  ctx.acct = {
    id: 'acct_multi',
    name: '林知音',
    phone: '13900001111',
    wechat: 'lin_music',
    level: 'PG',
    majorId: 'piano',
    season: '2027 Fall',
    countries: '英国、美国',
    lang: 'IELTS 5.5 (5.0)',
    onboarding: { step: 5, dismissed: true, tasksDone: true, completedAt: '2027-01-10' }
  };

  // Load DIY helpers + page renderers (through xa at the end of 30-nav-pages.js)
  const navStart = navPagesSrc.indexOf('  function diyObState(');
  vm.runInContext(navPagesSrc.slice(navStart), ctx);

  // Load diyCandidateTasks from 40-diy-boot.js
  const candStart = diyBootSrc.indexOf('  function diyCandidateTasks(');
  const candEnd = diyBootSrc.indexOf('  function diyOpenTaskPreviewModal(');
  vm.runInContext(diyBootSrc.slice(candStart, candEnd), ctx);

  return { ctx, store, appEl, schools };
}

test('1. Multi-school layered semantic deduplication: 3 UK UCAS schools + 2 US independent schools produce zero duplicate student/UCAS tasks', () => {
  const { ctx, store } = createDiyClientHarness();
  store.submissions.push({ id: 'sub_ucas', acct: ctx.acct.id, platform: 'ucas_conservatoires', name: 'UCAS Conservatoires', status: 'not_started' });
  store.submissions.push({ id: 'sub_jui', acct: ctx.acct.id, platform: 'school_portal', name: '茱莉亚学院 · 网申', status: 'not_started' });
  store.submissions.push({ id: 'sub_berk', acct: ctx.acct.id, platform: 'school_portal', name: '伯克利音乐学院 · 网申', status: 'not_started' });

  const apps = [
    { id: 'app_rcm', acct: ctx.acct.id, schoolId: 'rcm', name: '皇家音乐学院', program: 'MMus Piano', system: 'UCAS Conservatoires', deadline: '2027-10-01', parts: [{ id: 'p_rcm_1', label: '主申请', submissionId: 'sub_ucas', deadline: { date: '2027-10-01', verified: true } }, { id: 'p_rcm_2', label: '预审视频', submissionId: '', deadline: { date: '2027-11-01', verified: true } }] },
    { id: 'app_ram', acct: ctx.acct.id, schoolId: 'ram', name: '皇家音乐专科学院', program: 'MMus Piano', system: 'UCAS Conservatoires', deadline: '2027-10-01', parts: [{ id: 'p_ram_1', label: '主申请', submissionId: 'sub_ucas', deadline: { date: '2027-10-01', verified: true } }, { id: 'p_ram_2', label: '预审视频', submissionId: '', deadline: { date: '2027-11-10', verified: true } }] },
    { id: 'app_gsmd', acct: ctx.acct.id, schoolId: 'guildhall', name: '市政厅音乐戏剧学院', program: 'MMus Piano', system: 'UCAS Conservatoires', deadline: '2027-10-01', parts: [{ id: 'p_gsmd_1', label: '主申请', submissionId: 'sub_ucas', deadline: { date: '2027-10-01', verified: true } }] },
    { id: 'app_jui', acct: ctx.acct.id, schoolId: 'juilliard', name: '茱莉亚学院', program: 'MM Piano', system: '学校官网网申', deadline: '2027-12-01', parts: [{ id: 'p_jui_1', label: '主申请', submissionId: 'sub_jui', deadline: { date: '2027-12-01', verified: true } }] },
    { id: 'app_berk', acct: ctx.acct.id, schoolId: 'berklee', name: '伯克利音乐学院', program: 'MM Contemporary', system: '学校官网网申', deadline: '2027-11-01', parts: [{ id: 'p_berk_1', label: '主申请', submissionId: 'sub_berk', deadline: { date: '2027-11-01', verified: true } }] }
  ];

  for (const app of apps) {
    store.apps.push(app);
    const cands = ctx.diyCandidateTasks(ctx.acct, app);
    for (const c of cands) {
      store.tasks.push({
        id: ctx.i('tk'),
        acct: ctx.acct.id,
        appId: c.appId || '',
        applicationId: c.appId || null,
        submissionId: c.submissionId || null,
        title: c.title,
        due: c.due,
        dueDate: c.due,
        category: c.category,
        status: 'todo',
        note: c.note,
        semanticKey: c.semanticKey
      });
    }
    assert.equal(ctx.diyCandidateTasks(ctx.acct, app).length, 0, `idempotent re-run for ${app.id}`);
  }

  const byKey = new Map();
  for (const tk of store.tasks) {
    assert.ok(tk.semanticKey, `every generated task has semanticKey: ${tk.title}`);
    assert.equal(byKey.has(tk.semanticKey), false, `unique semanticKey ${tk.semanticKey}`);
    byKey.set(tk.semanticKey, tk);
    assert.equal(tk.note, '', 'generated tasks carry zero provisional reminder noise');
  }

  // Student-global tasks created ONCE across 5 schools (even though 4 schools have english & 3 have academic)
  assert.equal(store.tasks.filter(t => t.semanticKey === 'stu:acct_multi:lang').length, 1);
  assert.equal(store.tasks.filter(t => t.semanticKey === 'stu:acct_multi:docs').length, 1);

  // Shared UCAS platform tasks created ONCE across all 3 UK UCAS schools
  for (const intent of ['ref', 'ps', 'submit']) {
    const ucasTasks = store.tasks.filter(t => t.semanticKey === `sub:sub_ucas:${intent}`);
    assert.equal(ucasTasks.length, 1, `shared UCAS ${intent} task created exactly once`);
    assert.equal(ucasTasks[0].appId, '', 'shared UCAS task is bound to submissionId, not a single school');
    assert.equal(ucasTasks[0].submissionId, 'sub_ucas');
    assert.equal(ucasTasks[0].due, '2027-10-01', 'shared UCAS task uses exact official UCAS deadline');
  }

  // Shared UCAS tasks still appear under each UCAS school's diyAppTasks view
  for (const ukAppId of ['app_rcm', 'app_ram', 'app_gsmd']) {
    const schoolViewTasks = ctx.diyAppTasks(ctx.acct, ukAppId);
    assert.ok(schoolViewTasks.some(t => t.semanticKey === 'sub:sub_ucas:submit'), `${ukAppId} includes shared UCAS submit task`);
    assert.ok(schoolViewTasks.some(t => t.semanticKey === `app:${ukAppId}:rep`), `${ukAppId} includes its own repertoire task`);
  }

  // Per-school audition tasks align directly with each school's official media/prescreen deadline (0 offset)
  assert.equal(byKey.get('app:app_rcm:rec').due, '2027-11-01');
  assert.equal(byKey.get('app:app_ram:rec').due, '2027-11-10');
  assert.equal(byKey.get('app:app_gsmd:rec').due, '2027-11-15');
  assert.equal(byKey.get('app:app_jui:submit').due, '2027-12-01');
  assert.equal(byKey.get('app:app_berk:portfolio').due, '2027-11-01');
  assert.equal(byKey.get('app:app_berk:portfolio').category, 'audition');

  // Custom school without official deadline leaves due empty instead of fabricating today+75 / today+60
  const customApp = { id: 'app_custom', acct: ctx.acct.id, schoolId: '', name: '自定义音乐学院', program: 'MM Piano', system: '学校官网网申', deadline: '', parts: [] };
  store.apps.push(customApp);
  const customCands = ctx.diyCandidateTasks(ctx.acct, customApp);
  assert.ok(customCands.length > 0);
  assert.ok(customCands.every(c => c.due === ''), 'no fabricated deadline when school has no official date');
});

test('2. Bootstrap lazy-load fallback (Ys -> records) and Onboarding Step 3 -> Step 4 produce zero duplicate tasks', () => {
  const { ctx, store } = createDiyClientHarness();
  ctx.acct.onboarding = { step: 3, appId: 'app_rcm', skipped: false, dismissed: false, tasksDone: false, aiDone: false, completedAt: '' };
  store.submissions.push({ id: 'sub_ucas', acct: ctx.acct.id, platform: 'ucas_conservatoires', name: 'UCAS Conservatoires', status: 'not_started' });
  const app = {
    id: 'app_rcm',
    acct: ctx.acct.id,
    schoolId: 'rcm',
    name: '皇家音乐学院',
    program: 'MMus Piano',
    system: 'UCAS Conservatoires',
    deadline: '2027-10-01',
    parts: [{ id: 'p1', label: '主申请', submissionId: 'sub_ucas', deadline: { date: '2027-10-01', verified: true } }]
  };
  store.apps.push(app);

  // Phase 1: school records not loaded yet -> Ys template fallback
  ctx.recordsEnabled = false;
  const fallbackCands = ctx.diyCandidateTasks(ctx.acct, app);
  assert.ok(fallbackCands.length >= 6);
  for (const c of fallbackCands) {
    store.tasks.push({
      id: ctx.i('tk'),
      acct: ctx.acct.id,
      appId: c.appId || '',
      applicationId: c.appId || null,
      submissionId: c.submissionId || null,
      title: c.title,
      due: c.due,
      dueDate: c.due,
      category: c.category,
      status: 'todo',
      note: c.note,
      semanticKey: c.semanticKey
    });
  }
  assert.equal(store.tasks.filter(t => t.semanticKey === 'sub:sub_ucas:account').length, 1);

  // Phase 2: school records loaded -> re-running diyCandidateTasks must NOT duplicate any existing semanticKey
  ctx.recordsEnabled = true;
  const afterLoadCands = ctx.diyCandidateTasks(ctx.acct, app);
  const existingKeys = new Set(store.tasks.map(t => t.semanticKey));
  for (const c of afterLoadCands) {
    assert.equal(existingKeys.has(c.semanticKey), false, `no overlap with fallback tasks: ${c.semanticKey}`);
  }

  // Phase 3: Onboarding Step 4 recognizes tasks already created in Step 3 via semanticKey
  ctx.acct.onboarding.step = 4;
  ctx.acct.onboarding.tasksDone = true;
  const step4Html = ctx.diyOnboardingPage(ctx.acct, ctx.diyEnt(), ctx.acct.onboarding);
  assert.match(step4Html, /✓ 已包含在清单/, 'Step 4 marks tasks already in checklist as included');
});

test('3. Server DIY templates (ce), cascade GC of shared submission tasks, and AI doc tag persistence', async () => {
  const h = await createWorkerHarness();
  try {
    const setupRes = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup', password: 'Supervisor2026!', demo: false }
    });
    assert.equal(setupRes.status, 200);
    const staffCookie = extractCookie(setupRes.headers);

    // Verify all 12 server DIY templates in admin state have 0 offset (or null for post-submission live/offer)
    const adminBoot = await h.call('/api/diy-admin/state', { cookie: staffCookie });
    assert.equal(adminBoot.status, 200);
    const allTpls = adminBoot.data.templates || [];
    assert.equal(allTpls.length, 12);
    for (const tpl of allTpls) {
      if (tpl.id === 'dt-live' || tpl.id === 'dt-offer') {
        assert.equal(tpl.offset, null, `${tpl.id} has null post-submission offset`);
      } else {
        assert.equal(tpl.offset, 0, `${tpl.id} uses 0-offset official deadline`);
      }
    }

    const reg = await h.call('/api/diy/register', {
      method: 'POST',
      body: { phone: '13922223333', name: '测试学员', password: 'SyntheticDiy2026!', agree: true, autoLogin: true }
    });
    assert.equal(reg.status, 200);
    const cookie = extractCookie(reg.headers, '__Host-fq_diy');

    const boot = await h.call('/api/diy/bootstrap', { cookie });
    assert.equal(boot.status, 200);
    assert.ok((boot.data.templates || []).every(tpl => tpl.offset === 0));

    await h.call('/api/diy/reqdb/unlock', { cookie, method: 'POST', body: { schoolId: 'rcm' } });
    await h.call('/api/diy/reqdb/unlock', { cookie, method: 'POST', body: { schoolId: 'ram' } });

    // Create shared UCAS submission + 2 UCAS apps + 1 shared submission task
    assert.equal((await h.call('/api/diy/t/submissions/sub_ucas_1', {
      cookie,
      method: 'PUT',
      body: { platform: 'ucas_conservatoires', name: 'UCAS Conservatoires', status: 'not_started' }
    })).status, 200);

    for (const [appId, schoolId, name] of [['app_uk_1', 'rcm', '皇家音乐学院'], ['app_uk_2', 'ram', '皇家音乐专科学院']]) {
      assert.equal((await h.call(`/api/diy/t/apps/${appId}`, {
        cookie,
        method: 'PUT',
        body: {
          schoolId,
          name,
          program: 'MMus Piano',
          system: 'UCAS Conservatoires',
          deadline: '2027-10-01',
          parts: [{ id: `part_${appId}`, submissionId: 'sub_ucas_1', label: '主申请', deadline: { date: '2027-10-01', verified: true } }]
        }
      })).status, 200);
    }

    assert.equal((await h.call('/api/diy/t/tasks/tk_shared_ref', {
      cookie,
      method: 'PUT',
      body: {
        appId: '',
        submissionId: 'sub_ucas_1',
        title: '联系推荐人并确认 UCAS Conservatoires 推荐信提交方式',
        due: '2027-10-01',
        dueDate: '2027-10-01',
        category: 'materials',
        status: 'todo',
        semanticKey: 'sub:sub_ucas_1:ref'
      }
    })).status, 200);

    // Persist AI essay metadata on DIY docs
    const docPut = await h.call('/api/diy/t/docs/doc_ai_1', {
      cookie,
      method: 'PUT',
      body: {
        title: 'UCAS 个人陈述',
        type: 'ps',
        submissionId: 'sub_ucas_1',
        dueDate: '2027-10-01',
        ai: { key: 'essay:acct:sub_ucas_1:ps', kind: 'essay', at: '2027-01-10T00:00:00Z' }
      }
    });
    assert.equal(docPut.status, 200);
    assert.equal(docPut.data.record.ai?.key, 'essay:acct:sub_ucas_1:ps');

    // Deleting 1st UCAS app preserves shared submission & shared task because 2nd UCAS app & doc still reference it
    assert.equal((await h.call('/api/diy/t/apps/app_uk_1', { cookie, method: 'DELETE' })).status, 200);
    let snap = (await h.call('/api/diy/bootstrap', { cookie })).data.data;
    assert.equal(snap.submissions.some(s => s.id === 'sub_ucas_1'), true);
    assert.equal(snap.tasks.some(t => t.id === 'tk_shared_ref'), true);

    // Remove the doc referencing sub_ucas_1, then delete the last UCAS app -> shared submission & shared task are atomically cleaned up
    assert.equal((await h.call('/api/diy/t/docs/doc_ai_1', { cookie, method: 'DELETE' })).status, 200);
    assert.equal((await h.call('/api/diy/t/apps/app_uk_2', { cookie, method: 'DELETE' })).status, 200);
    snap = (await h.call('/api/diy/bootstrap', { cookie })).data.data;
    assert.equal(snap.submissions.some(s => s.id === 'sub_ucas_1'), false, 'orphaned shared submission deleted');
    assert.equal(snap.tasks.some(t => t.id === 'tk_shared_ref'), false, 'orphaned shared submission task deleted');
  } finally {
    h.db.close();
  }
});

test('4. AI DIY vs Internal Staff isolation: DIY clamps negative offsets to 0 and deduplicates layered tasks while staff preserves advance buffer days', async () => {
  const prevHook = globalThis.__fqaiModelHook;
  const h = await createWorkerHarness({ DEEPSEEK_API_KEY: 'synthetic-test-key', AI_WEB: 'off' });
  try {
    const setupRes = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup', password: 'Supervisor2026!', demo: false }
    });
    assert.equal(setupRes.status, 200);
    const staffCookie = extractCookie(setupRes.headers);

    // Register & upgrade DIY account so AI tasks & recommenders are enabled
    const reg = await h.call('/api/diy/register', {
      method: 'POST',
      body: { phone: '13966667777', name: '林知音', password: 'SyntheticDiy2026!', agree: true, autoLogin: true }
    });
    const diyCookie = extractCookie(reg.headers, '__Host-fq_diy');
    const diyBoot = (await h.call('/api/diy/bootstrap', { cookie: diyCookie })).data;
    const diyId = diyBoot.me.id;

    assert.equal((await h.call(`/api/diy-admin/accounts/${diyId}/activate`, {
      cookie: staffCookie,
      method: 'POST',
      body: { plan: 'pro_899', days: 365, mode: 'reset', reason: 'regression test' }
    })).status, 200);

    await h.call('/api/diy/reqdb/unlock', { cookie: diyCookie, method: 'POST', body: { schoolId: 'rcm' } });
    await h.call('/api/diy/t/submissions/sub_ucas', {
      cookie: diyCookie,
      method: 'PUT',
      body: { platform: 'ucas_conservatoires', name: 'UCAS Conservatoires', status: 'not_started' }
    });
    await h.call('/api/diy/t/apps/app_rcm', {
      cookie: diyCookie,
      method: 'PUT',
      body: {
        schoolId: 'rcm',
        name: '皇家音乐学院',
        program: 'MMus Piano',
        level: 'PG',
        majorId: 'piano',
        system: 'UCAS Conservatoires',
        deadline: '2027-10-01',
        parts: [{ id: 'p_rcm', submissionId: 'sub_ucas', label: '主申请', deadline: { date: '2027-10-01', verified: false } }]
      }
    });
    // Existing tasks: completed student-global lang task + shared UCAS ref task + school rep task
    await h.call('/api/diy/t/tasks/tk_lang_done', {
      cookie: diyCookie,
      method: 'PUT',
      body: { appId: '', title: '报名语言考试并确认送分完成', due: '2027-10-01', category: 'materials', status: 'done', semanticKey: `stu:${diyId}:lang` }
    });
    await h.call('/api/diy/t/tasks/tk_ucas_ref', {
      cookie: diyCookie,
      method: 'PUT',
      body: { appId: '', submissionId: 'sub_ucas', title: '联系推荐人并确认 UCAS Conservatoires 推荐信提交方式', due: '2027-10-01', category: 'materials', status: 'todo', semanticKey: 'sub:sub_ucas:ref' }
    });
    await h.call('/api/diy/t/tasks/tk_rcm_rep', {
      cookie: diyCookie,
      method: 'PUT',
      body: { appId: 'app_rcm', title: '敲定 皇家音乐学院 预审与面试曲目单', due: '2027-10-01', category: 'audition', status: 'todo', semanticKey: 'app:app_rcm:rep' }
    });
    // Uninvited recommender due 2027-10-01
    await h.call('/api/diy/t/recommenders/rec_prof', {
      cookie: diyCookie,
      method: 'PUT',
      body: { name: '陈教授', title: '钢琴系主任', relation: '主课导师' }
    });
    await h.call('/api/diy/t/refRequests/rr_1', {
      cookie: diyCookie,
      method: 'PUT',
      body: { recommenderId: 'rec_prof', target: 'app:app_rcm', status: 'not_invited', dueAt: '2027-10-01' }
    });

    const parseRunResult = res => {
      assert.equal(res.status, 200, res.text);
      const evt = res.text.split('\n').map(l => l.trim()).filter(l => l.startsWith('data:')).map(l => JSON.parse(l.replace(/^data:\s*/, ''))).find(e => e.type === 'result');
      assert.ok(evt?.result, 'SSE stream contains result event: ' + res.text);
      return evt.result;
    };

    // 4a. Non-AI DIY check report has zero defensive "免费基础进度自检" or "截止日期未核实" noise
    const checkFreeRes = parseRunResult(await h.call('/api/diy/ai/run', {
      cookie: diyCookie,
      method: 'POST',
      body: { action: 'check', studentId: diyId, generate: false }
    }));
    assert.equal(checkFreeRes.note, '');
    assert.equal(JSON.stringify(checkFreeRes).includes('截止日期未核实'), false);
    assert.equal(JSON.stringify(checkFreeRes).includes('免费基础进度自检'), false);

    // 4b. DIY AI tasks action deduplicates stu/sub/app tasks and clamps negative anchor offset (-14) to 0 (2027-10-01)
    let capturedDiyPrompt = '';
    globalThis.__fqaiModelHook = async (_cfg, body) => {
      const sys = body.messages?.[0]?.content || '';
      const usr = JSON.parse(body.messages?.[1]?.content || '{}');
      capturedDiyPrompt = sys;
      const anchorId = usr.data?.keyDates?.find(d => d.date === '2027-10-01')?.id || 'D1';
      return {
        choices: [{
          message: {
            content: JSON.stringify({
              summary: '当前需补充伦敦现场面试行程规划。',
              cards: [
                { kind: 'add', title: '报名雅思考试并确认送分', application: 'app_rcm', category: 'materials', due: { anchor: anchorId, offset: -30 }, reason: '重复语言任务' },
                { kind: 'add', title: '联系推荐老师确认推荐信上传', application: 'app_rcm', category: 'materials', due: { anchor: anchorId, offset: -14 }, reason: '重复 UCAS 推荐信任务' },
                { kind: 'add', title: '确定皇家音乐学院考试曲目单', application: 'app_rcm', category: 'audition', due: { anchor: anchorId, offset: -21 }, reason: '重复曲目任务' },
                { kind: 'add', title: '确认伦敦现场伴奏预约要求', application: 'app_rcm', category: 'audition', due: { anchor: anchorId, offset: -14 }, reason: '新增事项' }
              ],
              manual: []
            })
          }
        }]
      };
    };

    const diyTasksOut = parseRunResult(await h.call('/api/diy/ai/run', {
      cookie: diyCookie,
      method: 'POST',
      body: { action: 'tasks', studentId: diyId }
    }));
    assert.match(capturedDiyPrompt, /"offset":0/);
    const diyCards = diyTasksOut.cards;
    assert.equal(diyCards.length, 1, 'all 3 duplicate stu/sub/app tasks filtered out');
    assert.equal(diyCards[0].task.title, '确认伦敦现场伴奏预约要求');
    assert.equal(diyCards[0].task.dueDate, '2027-10-01', 'negative offset -14 clamped to 0 (exact official deadline)');

    // 4c. DIY refs action emits fine-grained cards per uninvited recommender (not swallowed by generic ref task or 0.72 title similarity) with exact 0-offset dueAt
    await h.call('/api/diy/reqdb/unlock', { cookie: diyCookie, method: 'POST', body: { schoolId: 'juilliard' } });
    await h.call('/api/diy/t/apps/app_jui', {
      cookie: diyCookie,
      method: 'PUT',
      body: {
        schoolId: 'juilliard',
        name: '茱莉亚学院',
        program: 'MM Piano',
        level: 'PG',
        majorId: 'piano',
        system: '学校官网网申',
        deadline: '2027-12-01'
      }
    });
    await h.call('/api/diy/t/recommenders/rec_prof2', {
      cookie: diyCookie,
      method: 'PUT',
      body: { name: '王教授', title: '室内乐教授', relation: '室内乐导师' }
    });
    await h.call('/api/diy/t/recommenders/rec_prof3', {
      cookie: diyCookie,
      method: 'PUT',
      body: { name: '张教授', title: '作曲系教授', relation: '曲式导师' }
    });
    await h.call('/api/diy/t/refRequests/rr_2', {
      cookie: diyCookie,
      method: 'PUT',
      body: { recommenderId: 'rec_prof2', target: 'app:app_jui', status: 'not_invited', dueAt: '2027-12-01' }
    });
    await h.call('/api/diy/t/refRequests/rr_3', {
      cookie: diyCookie,
      method: 'PUT',
      body: { recommenderId: 'rec_prof3', target: 'app:app_jui', status: 'not_invited', dueAt: '2027-12-01' }
    });
    globalThis.__fqaiModelHook = async () => ({
      choices: [{ message: { content: JSON.stringify({ drafts: [{ id: 'rr_1', body: '陈教授您好' }, { id: 'rr_2', body: '王教授您好' }, { id: 'rr_3', body: '张教授您好' }] }) } }]
    });
    const diyRefsOut = parseRunResult(await h.call('/api/diy/ai/run', {
      cookie: diyCookie,
      method: 'POST',
      body: { action: 'refs', studentId: diyId }
    }));
    assert.equal(diyRefsOut.note, '');
    assert.equal(diyRefsOut.drafts.length, 3, 'all 3 recommender email drafts generated');
    assert.equal(diyRefsOut.cards.length, 3, 'all 3 uninvited recommenders emit fine-grained cards even with generic ref task present');
    assert.deepEqual(diyRefsOut.cards.map(c => c.task.dueDate), ['2027-10-01', '2027-12-01', '2027-12-01'], 'DIY recommender invites use exact official dueAt without -21 buffer');

    // Adopting Wang on app_jui must deduplicate Wang on re-run while still emitting Zhang on the same school (despite >0.84 title similarity)
    await h.call('/api/diy/t/tasks/tk_jui_wang', {
      cookie: diyCookie,
      method: 'PUT',
      body: {
        appId: 'app_jui',
        title: diyRefsOut.cards[1].task.title,
        due: '2027-12-01',
        category: 'materials',
        status: 'todo',
        semanticKey: diyRefsOut.cards[1].task.semanticKey
      }
    });
    const diyRefsAfterAdopt = parseRunResult(await h.call('/api/diy/ai/run', {
      cookie: diyCookie,
      method: 'POST',
      body: { action: 'refs', studentId: diyId }
    }));
    assert.equal(diyRefsAfterAdopt.cards.length, 2, 'only adopted Wang is deduplicated; Chen and Zhang still emitted');
    assert.ok(diyRefsAfterAdopt.cards.some(c => c.task.title.includes('张教授')), 'Zhang on same school is not swallowed by title similarity');

    // 4d. Internal staff workbench (/api/ai/run) STILL preserves negative advance offsets (-14 and -21)!
    await h.call('/api/t/students/stu_internal', {
      cookie: staffCookie,
      method: 'PUT',
      body: { id: 'stu_internal', name: '内部学员', level: 'PG', majorId: 'piano', season: '2027 Fall', status: 'active' }
    });
    await h.call('/api/t/submissions/sub_int', {
      cookie: staffCookie,
      method: 'PUT',
      body: { id: 'sub_int', studentId: 'stu_internal', platform: 'ucas_conservatoires', name: 'UCAS', status: 'not_started' }
    });
    await h.call('/api/t/applications/app_int', {
      cookie: staffCookie,
      method: 'PUT',
      body: {
        id: 'app_int',
        studentId: 'stu_internal',
        schoolId: 'rcm',
        program: 'MMus Piano',
        level: 'PG',
        majorId: 'piano',
        parts: [{ id: 'p_int', submissionId: 'sub_int', label: '主申请', required: true, deadline: { date: '2027-10-01', verified: true } }]
      }
    });
    await h.call('/api/t/recommenders/rec_int', {
      cookie: staffCookie,
      method: 'PUT',
      body: { id: 'rec_int', studentId: 'stu_internal', name: '李教授', title: '教授' }
    });
    await h.call('/api/t/refRequests/rr_int', {
      cookie: staffCookie,
      method: 'PUT',
      body: { id: 'rr_int', studentId: 'stu_internal', recommenderId: 'rec_int', target: 'sub:sub_int', status: 'not_invited', dueAt: '2027-10-01' }
    });

    let capturedStaffPrompt = '';
    globalThis.__fqaiModelHook = async (_cfg, body) => {
      capturedStaffPrompt = body.messages?.[0]?.content || '';
      const usr = JSON.parse(body.messages?.[1]?.content || '{}');
      const anchorId = usr.data?.keyDates?.find(d => d.date === '2027-10-01')?.id || 'D1';
      return {
        choices: [{
          message: {
            content: JSON.stringify({
              summary: '内部顾问排期建议。',
              cards: [{ kind: 'add', title: '提前核对伴奏曲谱清单', application: 'app_int', category: 'audition', due: { anchor: anchorId, offset: -14 }, reason: '提前两周准备' }],
              manual: []
            })
          }
        }]
      };
    };
    const staffTasksOut = parseRunResult(await h.call('/api/ai/run', {
      cookie: staffCookie,
      method: 'POST',
      body: { action: 'tasks', studentId: 'stu_internal' }
    }));
    assert.match(capturedStaffPrompt, /"offset":-3/, 'internal staff prompt preserves negative offset rule');
    assert.equal(staffTasksOut.cards[0]?.task?.dueDate, '2027-09-17', 'internal staff preserves -14 day advance offset');

    globalThis.__fqaiModelHook = async () => ({
      choices: [{ message: { content: JSON.stringify({ drafts: [{ id: 'rr_int', body: '李教授您好' }] }) } }]
    });
    const staffRefsOut = parseRunResult(await h.call('/api/ai/run', {
      cookie: staffCookie,
      method: 'POST',
      body: { action: 'refs', studentId: 'stu_internal' }
    }));
    assert.equal(staffRefsOut.cards[0]?.task?.dueDate, '2027-09-10', 'internal staff recommender invite preserves -21 day advance offset');
    assert.ok(staffRefsOut.note.includes('推荐信本身须由推荐老师亲自撰写并提交'));
  } finally {
    globalThis.__fqaiModelHook = prevHook;
    h.db.close();
  }
});

test('5. DIY UI de-noising audit & internal staff UI preservation', () => {
  const { ctx, store, appEl } = createDiyClientHarness();
  store.submissions.push({ id: 'sub_ucas', acct: ctx.acct.id, platform: 'ucas_conservatoires', name: 'UCAS Conservatoires', status: 'not_started' });
  store.apps.push({
    id: 'app_rcm',
    acct: ctx.acct.id,
    schoolId: 'rcm',
    name: '皇家音乐学院',
    program: 'MMus Piano',
    system: 'UCAS Conservatoires',
    deadline: '2027-10-01',
    parts: [{ id: 'p_rcm', label: '主申请', submissionId: 'sub_ucas', deadline: { date: '2027-10-01', verified: false } }]
  });
  store.tasks.push({
    id: 'tk_1',
    acct: ctx.acct.id,
    appId: 'app_rcm',
    title: '复核申请表并正式提交',
    due: '2027-10-01',
    category: 'submission',
    status: 'todo',
    note: '',
    semanticKey: 'app:app_rcm:submit'
  });

  const routes = [
    { name: 'home' },
    { name: 'apps' },
    { name: 'app', a: 'app_rcm', b: 'overview' },
    { name: 'app', a: 'app_rcm', b: 'requirements' },
    { name: 'app', a: 'app_rcm', b: 'rounds' },
    { name: 'app', a: 'app_rcm', b: 'submissions' },
    { name: 'tasks' },
    { name: 'timeline' },
    { name: 'docs' },
    { name: 'recommenders' },
    { name: 'ai' },
    { name: 'files' },
    { name: 'report' },
    { name: 'profile' }
  ];

  const bannedDiyPhrases = [
    '按待核对日期暂排',
    '不代写',
    '尚未核实本季官网',
    '尚未勾选确认适用条款',
    '杜绝无据猜测',
    '隐私与使用说明'
  ];

  store.tasks.push({
    id: 'tk_legacy',
    acct: ctx.acct.id,
    appId: 'app_rcm',
    title: '历史遗留任务',
    due: '2027-10-01',
    category: 'materials',
    status: 'todo',
    note: '按待核对日期暂排',
    semanticKey: 'app:app_rcm:ps'
  });

  for (const r of routes) {
    ctx._route = r;
    appEl.innerHTML = '';
    ctx.ka();
    assert.ok(appEl.innerHTML.length > 0, `rendered DIY route ${r.name}`);
    for (const phrase of bannedDiyPhrases) {
      assert.equal(appEl.innerHTML.includes(phrase), false, `DIY route ${r.name}${r.b ? '/' + r.b : ''} must not contain noisy phrase "${phrase}"`);
    }
  }

  // Source-level verification: DIY code removed noise (only 1 legacy filter guard remains in xa), while internal staff strings remain intact
  assert.equal((navPagesSrc.match(/按待核对日期暂排/g) || []).length, 1, 'only legacy task-note filter guard remains in 30-nav-pages.js');
  assert.equal(navPagesSrc.includes('不代写'), false);
  assert.equal(diyBootSrc.includes('按待核对日期暂排'), false);
  assert.equal(diyBootSrc.includes('不代写'), false);
  assert.equal(reqdbSrc.includes('切换专业或学位自动联动核对'), false);

  assert.equal(clientAiSrc.includes('隐私保护：AI 仅结合你的选校进度'), false);
  assert.equal(clientAiSrc.includes('不代写 · 每条建议需点击「采纳」后才会写入待办'), false);
  assert.equal(clientAiSrc.includes('仅润色你本人撰写的文字，不代写新段落'), false);
  assert.ok(clientAiSrc.includes('只提建议 · 每项修改都需你确认'), 'internal staff AI header preserved');
  assert.ok(clientAiSrc.includes('fqai-foot-privacy'), 'internal staff AI privacy footer preserved');
  assert.ok(clientAiSrc.includes('只修改学生自己写的内容的语言，不代写新段落。'), 'internal staff essay footer preserved');
  assert.ok(serverAiSrc.includes('建议提前至少 3 周联系推荐老师'), 'internal staff recommender advance hint preserved');
});

test('6. Grok-Ops #149 red-team regressions: P1-1 schema/size bounds, P1-2 multi-channel upload, P2-1 empty/non-ISO deadlines, P2-2 structure tip, P2-3 mutual-dep cascade delete', async () => {
  // P2-2: DIY essay structure button tooltip has zero '不代写' and restores ¥899 anchor
  assert.ok(clientAiSrc.includes("x.op === 'structure' ? '梳理段落逻辑、音乐经历主线与修改方向'"));
  assert.ok(clientAiSrc.includes('联申进阶版 ¥899 开放逐句润色'));

  const prevHook = globalThis.__fqaiModelHook;
  const h = await createWorkerHarness({ DEEPSEEK_API_KEY: 'synthetic-test-key', AI_WEB: 'off' });
  try {
    const setupRes = await h.call('/api/setup', {
      method: 'POST',
      body: { setupKey: h.env.APPLY_SETUP_KEY, name: '主管', username: 'sup', password: 'Supervisor2026!', demo: false }
    });
    const staffCookie = extractCookie(setupRes.headers);
    const reg = await h.call('/api/diy/register', {
      method: 'POST',
      body: { phone: '13988889999', name: '红队合成学员', password: 'SyntheticDiy2026!', agree: true, autoLogin: true }
    });
    const diyCookie = extractCookie(reg.headers, '__Host-fq_diy');
    const diyId = (await h.call('/api/diy/bootstrap', { cookie: diyCookie })).data.me.id;
    assert.equal((await h.call(`/api/diy-admin/accounts/${diyId}/activate`, {
      cookie: staffCookie,
      method: 'POST',
      body: { plan: 'pro_899', days: 365, mode: 'reset', reason: 'redteam regression' }
    })).status, 200);

    // P1-1: Reject oversized/illegal docs.ai, tasks.ai, non-string semanticKey, non-string scalar fields, and >256KB body
    assert.equal((await h.call('/api/diy/t/docs/doc-big-ai', {
      cookie: diyCookie,
      method: 'PUT',
      body: { title: 'Test', ai: { blob: 'A'.repeat(120000) } }
    })).status, 400);
    assert.equal((await h.call('/api/diy/t/docs/doc-arr-ai', {
      cookie: diyCookie,
      method: 'PUT',
      body: { title: 'Test', ai: [1, 2, 3] }
    })).status, 400);
    assert.equal((await h.call('/api/diy/t/docs/doc-nested-ai', {
      cookie: diyCookie,
      method: 'PUT',
      body: { title: 'Test', ai: { key: { nested: 'x' } } }
    })).status, 400);
    assert.equal((await h.call('/api/diy/t/tasks/task-obj-sem', {
      cookie: diyCookie,
      method: 'PUT',
      body: { title: 'Test', semanticKey: { evil: 'B'.repeat(120000) } }
    })).status, 400);
    assert.equal((await h.call('/api/diy/t/tasks/task-arr-sem', {
      cookie: diyCookie,
      method: 'PUT',
      body: { title: 'Test', semanticKey: ['arr'] }
    })).status, 400);
    assert.equal((await h.call('/api/diy/t/tasks/task-obj-note', {
      cookie: diyCookie,
      method: 'PUT',
      body: { title: 'Test', note: { evil: 'C'.repeat(5000) } }
    })).status, 400);
    assert.equal((await h.call('/api/diy/t/tasks/task-oversize-stream', {
      cookie: diyCookie,
      method: 'PUT',
      rawBody: JSON.stringify({ title: 'Test', note: 'X'.repeat(300000) })
    })).status, 413);
    const truncSem = await h.call('/api/diy/t/tasks/task-long-sem', {
      cookie: diyCookie,
      method: 'PUT',
      body: { title: 'Valid task', semanticKey: 's'.repeat(400), ai: { key: 'add:1', kind: 'add', by: diyId, at: '2027-01-10' } }
    });
    assert.equal(truncSem.status, 200);
    assert.equal(truncSem.data.record.semanticKey.length, 160);

    // P1-2: Multi-channel upload on the same school (Acceptd + Slideroom) must NOT collide
    await h.call('/api/diy/t/submissions/sub_acceptd', { cookie: diyCookie, method: 'PUT', body: { platform: 'acceptd', name: 'Acceptd', status: 'not_started' } });
    await h.call('/api/diy/t/submissions/sub_slideroom', { cookie: diyCookie, method: 'PUT', body: { platform: 'slideroom', name: 'SlideRoom', status: 'not_started' } });
    await h.call('/api/diy/t/apps/app_dual', {
      cookie: diyCookie,
      method: 'PUT',
      body: {
        name: '双通道测试学院',
        program: 'MM Composition',
        parts: [
          { id: 'p_acc', submissionId: 'sub_acceptd', label: '预审录像', deadline: { date: '', verified: false } },
          { id: 'p_sli', submissionId: 'sub_slideroom', label: '作品集', deadline: { date: 'TBD', verified: false } }
        ]
      }
    });
    // Existing upload task for channel 1 (Acceptd)
    await h.call('/api/diy/t/tasks/tk_up_acc', {
      cookie: diyCookie,
      method: 'PUT',
      body: { appId: 'app_dual', applicationId: 'app_dual', submissionId: 'sub_acceptd', title: '上传 Acceptd 预审录像', due: '2027-11-01', category: 'audition', status: 'todo', semanticKey: 'sub:sub_acceptd:upload' }
    });

    const parseSse = res => {
      assert.equal(res.status, 200, res.text);
      return res.text.split('\n').map(l => l.trim()).filter(l => l.startsWith('data:')).map(l => JSON.parse(l.replace(/^data:\s*/, ''))).find(e => e.type === 'result').result;
    };

    // P2-1: Empty deadline ("") and non-ISO deadline ("TBD") emit zero "截止日期未核实" and zero "NaN 天"
    const preOut = parseSse(await h.call('/api/diy/ai/run', {
      cookie: diyCookie,
      method: 'POST',
      body: { action: 'check', studentId: diyId, applicationId: 'app_dual', generate: false }
    }));
    const preJson = JSON.stringify(preOut);
    assert.equal(preJson.includes('截止日期未核实'), false, 'no unverified noise on empty DIY deadline');
    assert.equal(preJson.includes('NaN'), false, 'no NaN days on non-ISO TBD deadline');

    // AI suggests channel 2 (SlideRoom) upload -> must NOT be swallowed by channel 1 (Acceptd) upload
    globalThis.__fqaiModelHook = async () => ({
      choices: [{
        message: {
          content: JSON.stringify({
            summary: '需补充 SlideRoom 作品集上传。',
            cards: [
              { kind: 'add', title: '上传 Acceptd 录像文件', application: 'app_dual', submission: 'sub_acceptd', category: 'audition', due: { date: '2027-11-01' }, reason: '重复通道1' },
              { kind: 'add', title: '上传 SlideRoom 作品集', application: 'app_dual', submission: 'sub_slideroom', category: 'audition', due: { date: '2027-11-15' }, reason: '通道2新任务' }
            ],
            manual: []
          })
        }
      }]
    });
    const dualOut = parseSse(await h.call('/api/diy/ai/run', {
      cookie: diyCookie,
      method: 'POST',
      body: { action: 'tasks', studentId: diyId, applicationId: 'app_dual' }
    }));
    assert.equal(dualOut.cards.length, 1, 'channel 1 deduplicated while channel 2 SlideRoom upload is preserved');
    assert.equal(dualOut.cards[0].submissionId, 'sub_slideroom');
    assert.equal(dualOut.cards[0].task.semanticKey, 'sub:sub_slideroom:upload');

    // P2-3: Order-independent cascade delete when sub_b task dependsOn sub_a task under the same deleted app
    await h.call('/api/diy/t/tasks/tk_up_sli', {
      cookie: diyCookie,
      method: 'PUT',
      body: { appId: '', submissionId: 'sub_slideroom', title: '上传 SlideRoom 作品集', due: '2027-11-15', category: 'audition', status: 'todo', dependsOn: ['tk_up_acc'], semanticKey: 'sub:sub_slideroom:upload' }
    });
    // Also convert tk_up_acc to submission-only task (appId: '') so its cleanup relies purely on candidateSubs
    await h.call('/api/diy/t/tasks/tk_up_acc', {
      cookie: diyCookie,
      method: 'PUT',
      body: { appId: '', submissionId: 'sub_acceptd', title: '上传 Acceptd 预审录像', due: '2027-11-01', category: 'audition', status: 'todo', semanticKey: 'sub:sub_acceptd:upload' }
    });
    assert.equal((await h.call('/api/diy/t/apps/app_dual', { cookie: diyCookie, method: 'DELETE' })).status, 200);
    const afterDel = (await h.call('/api/diy/bootstrap', { cookie: diyCookie })).data.data;
    assert.equal(afterDel.submissions.some(s => s.id === 'sub_acceptd' || s.id === 'sub_slideroom'), false, 'both mutually-dependent orphan submissions cleaned');
    assert.equal(afterDel.tasks.some(t => t.id === 'tk_up_acc' || t.id === 'tk_up_sli'), false, 'both mutually-dependent orphan tasks cleaned');
  } finally {
    globalThis.__fqaiModelHook = prevHook;
    h.db.close();
  }
});
