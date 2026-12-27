import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createWorkerHarness, extractCookie } from './helpers.mjs';

const coreSrc = await readFile(new URL('../../src/client/app/parts/00-core.js', import.meta.url), 'utf8');
const actionsSrc = await readFile(new URL('../../src/client/app/parts/20-actions.js', import.meta.url), 'utf8');
const navPagesSrc = await readFile(new URL('../../src/client/app/parts/30-nav-pages.js', import.meta.url), 'utf8');
const reqdbStudioSrc = await readFile(new URL('../../src/client/app/parts/38-reqdb-studio.js', import.meta.url), 'utf8');
const diyBootSrc = await readFile(new URL('../../src/client/app/parts/40-diy-boot.js', import.meta.url), 'utf8');

const SAMPLE_TAXONOMY = {
  levels: [{ id: 'UG', zh: '本科' }, { id: 'PG', zh: '研究生' }],
  countries: [
    { id: 'UK', zh: '英国' },
    { id: 'US', zh: '美国' },
    { id: 'DE', zh: '德国' }
  ],
  majors: [
    { id: 'piano', zh: '钢琴', group: 'performance', sub: 'classical' },
    { id: 'popvoice', zh: '流行演唱', group: 'performance', sub: 'pop' },
    { id: 'production', zh: '音乐制作', group: 'creative', sub: 'tech' },
    { id: 'composition', zh: '作曲', group: 'creative', sub: 'classical' },
    { id: 'musicbiz', zh: '音乐商业 / 艺术管理', group: 'academic', sub: 'industry' },
    { id: 'musicology', zh: '音乐学 / 音乐理论', group: 'academic', sub: 'theory' },
    { id: 'conducting', zh: '指挥', group: 'performance', sub: 'classical' }
  ],
  cats: [
    { id: 'process', zh: '申请流程' },
    { id: 'audition', zh: '曲目与面试' },
    { id: 'portfolio', zh: '作品集' },
    { id: 'english', zh: '语言要求' },
    { id: 'academic', zh: '学历材料' }
  ],
  stages: [
    { id: 'pre', zh: '预审录像' },
    { id: 'rec', zh: '录像提交' },
    { id: 'final', zh: '终试 / 现场考试' },
    { id: 'int', zh: '面试' }
  ]
};

const SAMPLE_SCHOOLS = [
  {
    id: 'rcm',
    zh: '皇家音乐学院',
    en: 'Royal College of Music',
    abbr: 'RCM',
    country: 'UK',
    web: 'https://www.rcm.ac.uk/',
    system: 'UCAS Conservatoires + Acceptd（录像初筛）',
    portals: [
      { id: 'p-ucas', platform: 'ucas_conservatoires', label: 'UCAS Conservatoires', role: 'primary', levels: ['UG', 'PG'], url: 'https://www.ucas.com/conservatoires' },
      { id: 'p-acc', platform: 'acceptd', label: 'Acceptd 预审端口', role: 'media', levels: ['UG', 'PG'], url: 'https://app.getacceptd.com/rcm' }
    ],
    offers: { UG: ['piano', 'composition'], PG: ['piano', 'composition'] },
    notOffered: { 'ALL:@pop': '古典音乐学院，不开设流行演唱等现代流行专业', 'PG:conducting': '本季暂停招收硕士指挥' },
    deadlines: [
      { d: '2026-10-02', lv: 'ALL', k: ['app'], mj: ['*'], p: 'UCAS Conservatoires 主网申截止' },
      { d: '2026-12-01', lv: 'ALL', k: ['pre', 'rec'], mj: ['*'], p: 'Acceptd 预审视频截止' },
      { d: '2026-09-15', lv: 'PG', k: ['app'], mj: ['piano'], p: 'Artist Diploma 演奏家文凭提前批' },
      { d: '2027-01-15', lv: 'PG', k: ['app'], mj: ['piano'], p: 'MMus Piano 常规轮截止' }
    ]
  },
  {
    id: 'guildhall',
    zh: '市政厅音乐戏剧学院',
    en: 'Guildhall School of Music & Drama',
    abbr: 'Guildhall',
    country: 'UK',
    web: 'https://www.gsmd.ac.uk/',
    system: '学校自有申请系统（非 UCAS）',
    offers: { UG: ['piano', 'production'], PG: ['piano', 'production'] },
    deadlines: [
      { d: '2026-10-01', lv: 'PG', k: ['app'], mj: ['*'], p: '音乐类常规截止' },
      { d: '2027-01-05', lv: 'PG', k: ['app'], mj: ['production'], p: 'Electronic & Produced Music 截止' }
    ]
  },
  {
    id: 'berklee',
    zh: '伯克利音乐学院',
    en: 'Berklee College of Music',
    abbr: 'Berklee',
    country: 'US',
    web: 'https://www.berklee.edu/',
    system: '学校自有申请系统（不接受 Common App）',
    offers: { UG: ['popvoice', 'piano', 'production', 'musicbiz'], PG: ['production', 'musicbiz'] },
    deadlines: [
      { d: '2026-11-01', lv: 'UG', k: 'app', mj: ['*'], p: 'Early Action 提前批截止' },
      { d: '2027-01-15', lv: 'UG', k: 'app', mj: ['*'], p: 'Regular Decision 常规批截止' }
    ]
  },
  {
    id: 'leedsuni',
    zh: '利兹大学音乐学院',
    en: 'University of Leeds School of Music',
    abbr: 'Leeds',
    country: 'UK',
    web: 'https://ahc.leeds.ac.uk/music',
    system: 'UG：UCAS Undergraduate；PG：利兹大学研究生直申网申系统',
    portals: [
      { id: 'p-leeds-ug', platform: 'ucas_ug', label: 'UCAS 本科申请', role: 'primary', levels: ['UG'], url: 'https://www.ucas.com/' },
      { id: 'p-leeds-pg', platform: 'school_portal', label: '利兹研究生网申系统', role: 'primary', levels: ['PG'], url: 'https://application.leeds.ac.uk/' }
    ],
    offers: { UG: ['piano', 'musicology'], PG: ['piano', 'musicology'] },
    deadlines: [
      { d: '2027-01-29', lv: 'UG', k: ['app'], mj: ['*'], p: 'UCAS 本科截止' },
      { d: '2027-03-31', lv: 'PG', k: ['app'], mj: ['*'], p: '国际硕士申请截止' }
    ]
  },
  {
    id: 'nyu',
    zh: '纽约大学 Steinhardt',
    en: 'NYU Steinhardt',
    abbr: 'NYU',
    country: 'US',
    web: 'https://steinhardt.nyu.edu/',
    system: '本科 Common App；硕士 NYU 研究生院网申 + Acceptd（仅表演/作曲方向）',
    portals: [
      { id: 'p-nyu-ug', platform: 'common_app', label: 'Common App', role: 'primary', levels: ['UG'], url: 'https://apply.commonapp.org/' },
      { id: 'p-nyu-pg', platform: 'school_portal', label: 'NYU Graduate Portal', role: 'primary', levels: ['PG'], url: 'https://apply.steinhardt.nyu.edu/' }
    ],
    offers: { UG: ['piano', 'musicbiz'], PG: ['piano', 'musicbiz'] },
    deadlines: [
      { d: '2027-01-05', lv: 'UG', k: ['app'], mj: ['*'], p: 'Common App RD 截止' },
      { d: '2027-01-15', lv: 'PG', k: ['app'], mj: ['*'], p: 'Graduate Application 截止' }
    ]
  },
  {
    id: 'trinity',
    zh: '圣三一拉邦音乐舞蹈学院',
    en: 'Trinity Laban Conservatoire',
    abbr: 'Trinity Laban',
    country: 'UK',
    web: 'https://www.trinitylaban.ac.uk/',
    system: 'UCAS Conservatoires',
    offers: { PG: ['piano', 'production'] },
    deadlines: [
      { d: '2026-10-02', lv: 'PG', k: ['app'], mj: ['*'], p: 'UCAS Conservatoires 主轮截止' },
      { d: '', lv: 'PG', k: ['app'], mj: ['production'], p: '全年滚动补录视名额开放（无固定日期备注）' },
      { d: '2026-11-20', lv: 'PG', k: ['pre'], mj: ['production'], p: '作品集初审提交截止' }
    ]
  },
  {
    id: 'udk',
    zh: '柏林艺术大学',
    en: 'Universität der Künste Berlin',
    abbr: 'UdK Berlin',
    country: 'DE',
    web: 'https://www.udk-berlin.de/',
    system: '学校自有网申系统',
    offers: { UG: ['piano'], PG: ['piano'] },
    deadlines: [
      { d: '2027-02-15', lv: 'PG', k: ['app'], mj: ['*'], p: '冬季学期网申截止' }
    ]
  }
];

const SAMPLE_RECORDS = [
  {
    id: 'rcm-piano-aud',
    school: 'rcm',
    level: 'ALL',
    majors: ['piano'],
    cat: 'audition',
    prog: 'BMus / MMus Piano',
    zh: '需通过 Acceptd 上传 15 分钟预审录像，通过后参加现场终试背谱演奏三首不同时期作品。',
    stages: [
      { k: ['pre', 'rec'], t: '预审录像', zh: '录制并上传 15 分钟初筛视频' },
      { k: 'final', t: '现场终试', zh: '20 分钟现场演奏与视奏' }
    ]
  },
  {
    id: 'rcm-eng',
    school: 'rcm',
    level: 'PG',
    majors: ['*'],
    cat: 'english',
    prog: 'Postgraduate English Requirement',
    zh: 'MMus 要求 IELTS 6.0（单项 5.5）；Artist Diploma 要求 IELTS 7.0（单项 6.5）。',
    ielts: [
      { p: 'Artist Diploma', pen: 'Artist Diploma', o: '7.0', m: '6.5' },
      { p: 'MMus', pen: 'Master of Music', o: '6.0', m: '5.5' }
    ]
  },
  {
    id: 'rcm-proc',
    school: 'rcm',
    level: 'ALL',
    majors: ['*'],
    cat: 'process',
    prog: 'General Application Process',
    zh: '通过 UCAS Conservatoires 提交网申，准备两位推荐人、英文成绩单及语言成绩单。'
  },
  {
    id: 'gsmd-prod-port',
    school: 'guildhall',
    level: 'PG',
    majors: ['production'],
    cat: 'portfolio',
    prog: 'MMus Electronic & Produced Music',
    zh: '提交 3–4 首原创制作工程音频、混音说明与创作阐述（Artist Statement），初审通过后安排线上面试。',
    stages: [
      { k: 'int', t: '作品集问答面试', zh: '围绕工程文件与创作理念进行 25 分钟线上面试' }
    ]
  },
  {
    id: 'gsmd-eng',
    school: 'guildhall',
    level: 'PG',
    majors: ['*'],
    cat: 'english',
    prog: 'Guildhall English Requirement',
    zh: '仅接受 IELTS for UKVI (SELT) 5.5；不接受 TOEFL（2026 入学政策）。',
    ielts: [{ p: 'MMus', o: '5.5', m: '5.5' }]
  },
  {
    id: 'berk-ug-aud',
    school: 'berklee',
    level: 'UG',
    majors: ['popvoice', 'piano'],
    cat: 'audition',
    prog: 'BM Performance',
    zh: '免预审直通面试：所有申请者直接预约现场或线上 Live Audition（自选曲目、即兴、视奏与练耳）及 15 分钟英文 Interview。',
    stages: [
      { k: ['final', 'int'], t: 'Live Audition & Interview', zh: '自选曲目演奏/演唱 + 英文面试' }
    ]
  },
  {
    id: 'nyu-mbiz-acad',
    school: 'nyu',
    level: 'PG',
    majors: ['musicbiz'],
    cat: 'audition',
    prog: 'MA Music Business',
    zh: '无需试音（No audition required）：不设乐器演奏考试，需提交个人陈述、行业案例分析补充短文及 Kira 线上面试问答。',
    stages: [
      { k: 'int', t: 'Kira Video Interview', zh: '线上商业案例与动机面试' }
    ]
  },
  {
    id: 'nyu-eng',
    school: 'nyu',
    level: 'PG',
    majors: ['*'],
    cat: 'english',
    prog: 'Graduate English Proficiency',
    zh: '接受 TOEFL iBT 100 或 IELTS 7.0 或 Duolingo (DET) 125。',
    ielts: [{ p: 'MA / MM', o: '7.0', m: '6.5' }]
  },
  {
    id: 'udk-eng',
    school: 'udk',
    level: 'PG',
    majors: ['*'],
    cat: 'english',
    prog: 'Deutschkenntnisse',
    zh: '入学须提供德语 B2 水平证明（TestDaF TDN 3 / Goethe-Zertifikat B2 / telc Deutsch B2 / DSH-1）。'
  },
  {
    id: 'udk-aud',
    school: 'udk',
    level: 'PG',
    majors: ['piano'],
    cat: 'audition',
    prog: 'Master Klavier',
    zh: '提交初筛视频链接，通过后赴柏林参加现场终试。',
    stages: [{ k: 'pre', t: '视频初筛', zh: '上传 20 分钟演奏录像' }, { k: 'final', t: '柏林现场考试', zh: '现场两轮演奏' }]
  }
];

function createClientVmHarness(today = '2026-11-15') {
  const reqdb = {
    exportedAt: '2026-12-25',
    taxonomy: SAMPLE_TAXONOMY,
    schools: structuredClone(SAMPLE_SCHOOLS),
    records: structuredClone(SAMPLE_RECORDS)
  };
  const internalData = {
    students: [{ id: 'stu-1', name: '陈同学', level: 'PG', majorId: 'piano', advisorId: 'adv-1', skipTpl: [] }],
    applications: [],
    submissions: [],
    rounds: [],
    tasks: [],
    templates: [
      { id: 'tpl-account', title: '注册申请平台账号并核对信息', category: 'submission', scope: 'submission', cond: 'all', offset: -40, effect: '', active: true },
      { id: 'tpl-docs', title: '收集护照、在读/学位证明与中英文成绩单', category: 'materials', scope: 'student', cond: 'all', offset: -35, effect: '', active: true },
      { id: 'tpl-rep', title: '确定考试与预审曲目单', category: 'audition', scope: 'application', cond: 'media', offset: -30, effect: '', active: true },
      { id: 'tpl-ref', title: '邀请推荐人并跟进推荐信提交', category: 'materials', scope: 'submission', cond: 'all', offset: -21, effect: '', active: true },
      { id: 'tpl-teacher', title: '专业老师审核预审录像', category: 'audition', scope: 'application', cond: 'media', offset: -14, effect: '', active: true },
      { id: 'tpl-live', title: '准备现场/线上考试与行程安排', category: 'audition', scope: 'application', cond: 'live', offset: -10, effect: '', active: true },
      { id: 'tpl-submit', title: '复核申请表并正式提交', category: 'submission', scope: 'submission', cond: 'all', offset: -5, effect: 'submission:submitted', active: true },
      { id: 'tpl-upload', title: '上传预审录像并确认转码成功', category: 'audition', scope: 'application', cond: 'media', offset: -3, effect: '', active: true },
      { id: 'tpl-received', title: '确认学校已收到全部申请材料', category: 'submission', scope: 'submission', cond: 'all', offset: 10, effect: 'submission:received', active: true },
      { id: 'tpl-offer', title: '跟进录取结果与奖学金通知', category: 'offer', scope: 'application', cond: 'all', offset: 75, effect: '', active: true }
    ]
  };
  const diyStore = {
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
  let seq = 1;
  let lastModal = null;
  const ctx = vm.createContext({
    console,
    structuredClone,
    Set, Map, Object, Array, Number, String, Boolean, RegExp, Math, Date, JSON,
    encodeURIComponent,
    a: s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    i: p => `${p}_${seq++}`,
    d: () => today + 'T00:00:00.000Z',
    l: () => today,
    c: (iso, days) => new Date(Date.parse(iso + 'T00:00:00Z') + days * 864e5).toISOString().slice(0, 10),
    u: iso => Math.round((Date.parse(String(iso).slice(0, 10) + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 864e5),
    p: iso => iso || '—',
    $: (x, y) => String(x || '').localeCompare(String(y || '')),
    I: () => '',
    it: () => reqdb,
    ot: () => reqdb.taxonomy.levels,
    rt: k => (Array.isArray(k) ? k : [k]).map(x => reqdb.taxonomy.stages.find(s => s.id === x)?.zh || x).join(' / '),
    nt: id => reqdb.taxonomy.majors.find(m => m.id === id) || null,
    lt: id => reqdb.taxonomy.majors.find(m => m.id === id)?.zh || id || '',
    at: id => reqdb.taxonomy.countries.find(c => c.id === id)?.zh || id || '',
    dt: id => reqdb.schools.find(s => s.id === id) || null,
    ht: s => s ? `${s.zh}（${s.abbr || s.en}）` : '',
    qt: (_cfg, acct, sid) => !acct.lockedSet || !acct.lockedSet.has(sid),
    diyCfg: { freeSchools: SAMPLE_SCHOOLS.map(s => s.id), freeSchoolQuota: 3 },
    Ys: [
      { id: 'dt-lang', title: '确认各校语言直录线并规划考试/送分', cat: 'requirements', scope: 'student', free: true },
      { id: 'dt-docs', title: '准备中英文成绩单、在读/学位证明与护照', cat: 'materials', scope: 'student', free: true },
      { id: 'dt-cv', title: '整理英文音乐履历 / CV', cat: 'materials', scope: 'student', free: false },
      { id: 'dt-account', title: '注册申请系统账号并核对填写项', cat: 'submission', scope: 'submission', free: true },
      { id: 'dt-ref', title: '联系推荐老师并跟进推荐信上传', cat: 'materials', scope: 'submission', free: false },
      { id: 'dt-ps', title: '撰写并定稿个人陈述（PS）/ 补充文书', cat: 'materials', scope: 'submission', free: false },
      { id: 'dt-submit', title: '复核并正式提交主网申', cat: 'submission', scope: 'submission', free: true },
      { id: 'dt-rep', title: '按官网要求敲定预审与面试曲目单', cat: 'audition', scope: 'application', free: true },
      { id: 'dt-rec', title: '预约录音棚完成预审录像录制', cat: 'audition', scope: 'application', free: false },
      { id: 'dt-upload', title: '上传预审录像 / 作品集并核对播放', cat: 'audition', scope: 'application', free: false },
      { id: 'dt-live', title: '确认现场/线上面试排期与行程准备', cat: 'audition', scope: 'application', free: false },
      { id: 'dt-offer', title: '跟进录取结果、奖学金与 Offer 条件', cat: 'offer', scope: 'application', free: false }
    ],
    ca: () => reqdb.schools,
    S: s => (/^https?:\/\//i.test(String(s || '')) ? String(s) : ''),
    diyNeedSchoolLoad: () => false,
    ea: {
      cfg: { qr: '', advisorWechat: 'Fantasme_Music', freeSchools: SAMPLE_SCHOOLS.map(s => s.id), freeTemplates: ['dt-lang', 'dt-docs', 'dt-account', 'dt-submit', 'dt-rep'] },
      d: { config: {}, apps: diyStore.apps, tasks: diyStore.tasks, docs: diyStore.docs, mats: diyStore.mats, submissions: diyStore.submissions, rounds: diyStore.rounds, repertoire: diyStore.repertoire, recommenders: diyStore.recommenders, refRequests: diyStore.refRequests, versions: diyStore.versions, activity: diyStore.activity },
      of: tbl => diyStore[tbl] || [],
      put: (tbl, rec) => {
        const arr = diyStore[tbl] || (diyStore[tbl] = []);
        const idx = arr.findIndex(x => x.id === rec.id);
        if (idx >= 0) arr[idx] = rec; else arr.push(rec);
        return rec;
      },
      remove: (tbl, id) => { if (diyStore[tbl]) diyStore[tbl] = diyStore[tbl].filter(x => x.id !== id); },
      save: () => {}
    },
    ua: {
      school: (_acct, sid) => !_acct?.lockedSet || !_acct.lockedSet.has(sid),
      openSchools: _acct => reqdb.schools.filter(s => !_acct?.lockedSet || !_acct.lockedSet.has(s.id)),
      template: (acct, tplId) => Boolean(acct?.entitlements?.allTemplates || ['dt-lang', 'dt-docs', 'dt-account', 'dt-submit', 'dt-rep'].includes(tplId))
    },
    diyEnt: acct => Object.assign({
      plan: 'pro_899',
      planEffective: 'pro_899',
      readOnly: false,
      allSchools: false,
      allTemplates: true,
      multiSubmission: true,
      schoolQuota: 8,
      appLimit: 30,
      unlockedSchoolIds: SAMPLE_SCHOOLS.map(s => s.id)
    }, acct?.entitlements || {}),
    store: diyStore,
    Qs: tbl => diyStore[tbl] || [],
    Zs: false,
    ta: async (tbl, rec) => {
      const arr = diyStore[tbl] || (diyStore[tbl] = []);
      const idx = arr.findIndex(x => x.id === rec.id);
      if (idx >= 0) arr[idx] = rec; else arr.push(rec);
      return rec;
    },
    na: () => {},
    oa: () => {},
    ra: () => {},
    Ae: () => {},
    Oe: opts => { lastModal = opts; },
    Vs: () => {},
    Jt: () => {},
    ae: () => ({ id: 'adv-1', role: 'advisor' }),
    document: { getElementById: () => ({ innerHTML: '' }), querySelectorAll: () => [], body: { dataset: {} } },
    localStorage: { getItem: () => null, setItem: () => {} },
    sessionStorage: { getItem: () => null, setItem: () => {} },
    location: { hash: '#/diy/tasks', origin: 'https://apply.fantasmearts.com', pathname: '/' },
    window: { FQAI: null }
  });

  // Load q, O, C, L, portal helpers, deadline/channel/profile helpers, pt/mt/vt, fqResolveSchoolPortals from 00-core.js
  const cStart = coreSrc.indexOf('  const j = "V1.2",');
  const lEnd = coreSrc.indexOf(',\n    M = t =>');
  vm.runInContext(coreSrc.slice(cStart, lEnd) + '; this.C = C; this.L = L;', ctx);

  const ctStart = coreSrc.indexOf('  function ct(t, e) {');
  const coreHelperEnd = coreSrc.indexOf('  function fqGlobalPlatformsBarHtml(');
  vm.runInContext(coreSrc.slice(ctStart, coreHelperEnd), ctx);

  // Wire lightweight internal bt / st / helpers needed by fqTaskSemanticKey & gs()
  ctx.st = {
    all: tbl => internalData[tbl] || [],
    get: (tbl, id) => (internalData[tbl] || []).find(x => x.id === id) || null,
    where: (tbl, fn) => (internalData[tbl] || []).filter(fn),
    put: (tbl, rec) => {
      const arr = internalData[tbl] || (internalData[tbl] = []);
      const idx = arr.findIndex(x => x.id === rec.id);
      if (idx >= 0) arr[idx] = rec; else arr.push(rec);
      return rec;
    },
    patch: (tbl, id, patch) => {
      const row = ctx.st.get(tbl, id);
      if (row) Object.assign(row, patch);
      return row;
    }
  };
  ctx.bt = {
    stu: id => ctx.st.get('students', id),
    student: id => ctx.st.get('students', id),
    app: id => ctx.st.get('applications', id),
    sub: id => ctx.st.get('submissions', id),
    roundsOf: appId => ctx.st.where('rounds', r => r.applicationId === appId),
    tasksOf: sid => ctx.st.where('tasks', t => t.studentId === sid),
    activeAppsOf: sid => ctx.st.where('applications', a => a.studentId === sid && !a.withdrawn)
  };
  ctx.kt = sub => Boolean(sub && ctx.C[sub.platform]?.shared);
  ctx.It = sub => sub ? (sub.name || ctx.C[sub.platform]?.label || sub.platform) : '';
  ctx.ft = app => app ? (ctx.dt(app.schoolId)?.abbr || app.schoolName || app.id) : '';
  ctx.yt = app => app ? `${ctx.ft(app)} ${app.program || ''}`.trim() : '';
  ctx.Qt = () => {};
  ctx.se = { user: { id: 'adv-1' } };
  ctx.X = (obj, k) => (Array.isArray(obj?.[k]) ? obj[k][0] : (obj?.[k] || k || ''));
  ctx.Rs = () => {};
  ctx.xt = sub => Boolean(sub && ['submitted', 'received'].includes(sub.status));
  ctx.jt = part => ctx.xt(ctx.bt.sub(part?.submissionId));
  ctx.St = app => (app?.parts || []).map(part => Object.assign({}, part, { sub: ctx.bt.sub(part.submissionId) }));
  ctx.Ot = app => (app?.parts || []).length > 0 && (app.parts || []).every(p => p.required === false || ctx.jt(p));
  ctx.Ct = subId => {
    const dates = internalData.applications.filter(a => !a.withdrawn).flatMap(a => (a.parts || []).filter(p => p.submissionId === subId && p.deadline?.date).map(p => p.deadline.date)).sort();
    return dates[0] || '';
  };
  ctx.te = sid => {
    const dates = internalData.applications.filter(a => a.studentId === sid && !a.withdrawn).flatMap(a => (a.parts || []).map(p => p.deadline?.date).filter(Boolean)).sort();
    return dates[0] || '';
  };
  ctx.wt = sub => internalData.applications.filter(a => !a.withdrawn && (a.parts || []).some(p => p.submissionId === sub.id)).map(a => ctx.ft(a)).join(' / ');
  ctx.Xt = scopeKey => {
    const [kind, id] = String(scopeKey || '').split(':');
    return kind === 'stu' ? ctx.bt.stu(id) : kind === 'sub' ? ctx.bt.sub(id) : ctx.bt.app(id);
  };
  ctx.Le = () => '';
  ctx.gt = id => id || '';

  const semStart = actionsSrc.indexOf('  function fqTaskSemanticKey(');
  const gsEnd = actionsSrc.indexOf('  function ys(');
  vm.runInContext(actionsSrc.slice(semStart, gsEnd), ctx);

  // Load fqReqDeadlineRows from 38-reqdb-studio.js
  const dlRowsStart = reqdbStudioSrc.indexOf('  function fqReqDeadlineRows(');
  const dlRowsEnd = reqdbStudioSrc.indexOf('  function fqReqSchoolLogoHtml(');
  if (dlRowsStart > 0 && dlRowsEnd > dlRowsStart) {
    ctx.fqReqMatchLevel = (lv, target) => !target || target === 'ALL' || !lv || lv === 'ALL' || lv === target;
    ctx.fqReqMatchMajors = (mjs, target) => !target || target === 'ALL' || ctx.ct(mjs || ['*'], target);
    vm.runInContext(reqdbStudioSrc.slice(dlRowsStart, dlRowsEnd), ctx);
  }

  // Load DIY_DEFAULT_MAJOR_SCHOOLS + DIY helpers from 30-nav-pages.js + diyCandidateTasks from 40-diy-boot.js
  const defMajStart = navPagesSrc.indexOf('  const DIY_DEFAULT_MAJOR_SCHOOLS = {');
  const defMajEnd = navPagesSrc.indexOf('  };', defMajStart) + 4;
  vm.runInContext(navPagesSrc.slice(defMajStart, defMajEnd), ctx);
  const navStart = navPagesSrc.indexOf('  function diyObState(');
  vm.runInContext(navPagesSrc.slice(navStart), ctx);
  const candStart = diyBootSrc.indexOf('  function diyCandidateTasks(');
  const candEnd = diyBootSrc.indexOf('  function diyOpenTaskPreviewModal(');
  vm.runInContext(diyBootSrc.slice(candStart, candEnd), ctx);

  return { ctx, reqdb, internalData, diyStore, getLastModal: () => lastModal };
}

function parseSseResult(text) {
  const events = [];
  for (const chunk of String(text || '').split('\n\n')) {
    const line = chunk.split('\n').find(x => x.startsWith('data: '));
    if (line) {
      try { events.push(JSON.parse(line.slice(6))); } catch {}
    }
  }
  return {
    result: [...events].reverse().find(e => e.type === 'result')?.result || null,
    err: events.find(e => e.type === 'error')?.text || null
  };
}

test('1. School-type & level platform detection + Internal gs() template noise suppression', () => {
  const { ctx, internalData, getLastModal } = createClientVmHarness('2026-11-15');

  // Negated substring protection: Guildhall ("非 UCAS") & Berklee ("不接受 Common App")
  const gsmdUg = ctx.fqDetectSchoolChannels('guildhall', 'UG');
  assert.equal(gsmdUg.primaryPlatform, 'school_portal', 'Guildhall "非 UCAS" must NOT match ucas_ug');
  assert.equal(gsmdUg.isShared, false);

  const berkUg = ctx.fqDetectSchoolChannels('berklee', 'UG');
  assert.equal(berkUg.primaryPlatform, 'school_portal', 'Berklee "不接受 Common App" must NOT match common_app');
  assert.equal(berkUg.isShared, false);

  // Comprehensive UK & US universities: UG uses shared portal, PG uses school_portal
  assert.equal(ctx.fqDetectSchoolChannels('leedsuni', 'UG').primaryPlatform, 'ucas_ug');
  assert.equal(ctx.fqDetectSchoolChannels('leedsuni', 'PG').primaryPlatform, 'school_portal');
  assert.equal(ctx.fqDetectSchoolChannels('nyu', 'UG').primaryPlatform, 'common_app');
  assert.equal(ctx.fqDetectSchoolChannels('nyu', 'PG').primaryPlatform, 'school_portal');

  // Dual-channel UK conservatoire: RCM -> UCAS Conservatoires + Acceptd media portal
  const rcmCh = ctx.fqDetectSchoolChannels('rcm', 'PG');
  assert.equal(rcmCh.primaryPlatform, 'ucas_conservatoires');
  assert.equal(rcmCh.isShared, true);
  assert.equal(rcmCh.mediaPortals.length, 1);
  assert.equal(rcmCh.mediaPortals[0].platform, 'acceptd');
  assert.equal(ctx.vt('rcm', 'PG'), 'Acceptd 预审端口');

  // DIY standalone VM wrapper parity
  assert.equal(ctx.diyDetectSchoolChannels('guildhall', 'UG').primaryPlatform, 'school_portal');
  assert.equal(ctx.diyDetectSchoolChannels('leedsuni', 'PG').primaryPlatform, 'school_portal');
  assert.equal(ctx.diyDetectSchoolChannels('nyu', 'PG').primaryPlatform, 'school_portal');

  // Internal gs() template generator:
  // - Dual-part app (Guildhall own portal + Acceptd media portal)
  // - Unscheduled live round (no r.date yet)
  // - Past account offset (-40d from 2026-12-01 is 2026-10-22 < today 2026-11-15)
  internalData.submissions.push(
    { id: 'sub-gsmd', studentId: 'stu-1', platform: 'school_portal', name: 'Guildhall 申请系统', status: 'not_started' },
    { id: 'sub-acc', studentId: 'stu-1', platform: 'acceptd', name: 'Acceptd', status: 'not_started' }
  );
  const appGsmd = {
    id: 'app-gsmd',
    studentId: 'stu-1',
    schoolId: 'guildhall',
    level: 'PG',
    majorId: 'piano',
    program: 'MMus Piano',
    parts: [
      { id: 'p-1', submissionId: 'sub-gsmd', label: '主申请', required: true, deadline: { date: '2026-12-01', verified: true } },
      { id: 'p-2', submissionId: 'sub-acc', label: '视频端口', required: true, deadline: { date: '2026-12-05', verified: true } }
    ]
  };
  internalData.applications.push(appGsmd);
  internalData.rounds.push(
    { id: 'rd-pre', studentId: 'stu-1', applicationId: 'app-gsmd', kind: 'prescreen', status: 'preparing', deadline: '2026-12-05', date: '' },
    { id: 'rd-live', studentId: 'stu-1', applicationId: 'app-gsmd', kind: 'live', status: 'waiting', deadline: '', date: '' }
  );

  ctx.gs(appGsmd);
  const modal = getLastModal();
  assert.ok(modal, 'gs() should open template modal');
  // Media-only secondary platform (Acceptd) must NOT generate tpl-ref or tpl-received
  assert.ok(!modal.body.includes('tpl-ref|sub:sub-acc'), 'Media-only platform must not generate recommender task');
  assert.ok(!modal.body.includes('tpl-received|sub:sub-acc'), 'Media-only platform must not generate material-receipt task');
  // Double school prefix ("Guildhall · Guildhall 申请系统") must be prevented
  assert.ok(!modal.body.includes('Guildhall · Guildhall'), 'Must not double-prefix school name when submission name already starts with school');
  // Unscheduled live round must show deferReason ("待预审通过或排期后") & "无截止日期可参考" instead of mainDeadline - 10d (2026-11-21)
  const liveLabelPos = modal.body.indexOf('tpl-live|app:app-gsmd');
  assert.ok(liveLabelPos > 0, 'tpl-live option should exist in modal');
  const liveRowHtml = modal.body.slice(liveLabelPos, liveLabelPos + 450);
  assert.ok(liveRowHtml.includes('待预审通过或排期后'), 'Unscheduled tpl-live must be deferred until scheduled');
  assert.ok(liveRowHtml.includes('无截止日期可参考'), 'Unscheduled tpl-live must show no-reference-date instead of borrowing mainDeadline');
  assert.ok(!liveRowHtml.includes('2026-11-21'), 'Unscheduled tpl-live must NOT default to mainDeadline - 10d (2026-11-21)');
  // Submit checked items via modal.onSubmit and inspect generated tasks
  modal.onSubmit({
    keys: [
      'tpl-docs|stu:stu-1',
      'tpl-account|sub:sub-gsmd',
      'tpl-rep|app:app-gsmd',
      'tpl-live|app:app-gsmd'
    ]
  });
  const liveTask = internalData.tasks.find(t => t.templateId === 'tpl-live');
  assert.ok(liveTask, 'tpl-live should be created if explicitly picked');
  assert.notEqual(liveTask.dueDate, '2026-11-21', 'Unscheduled live round must NOT compute mainDeadline - 10d');
  const acctTask = internalData.tasks.find(t => t.templateId === 'tpl-account');
  assert.ok(acctTask);
  assert.equal(acctTask.note, '', 'Must NOT write permanent noisy "模板日期…已过" text into task.note');
});

test('2. Major-type & live-only task accuracy across performance, portfolio, and academic majors', () => {
  const { ctx, diyStore } = createClientVmHarness('2026-09-01');

  // 2A. Live-only performance (Berklee UG popvoice): repertoire + live audition, ZERO prescreen video task
  const berkRecs = ctx.pt({ schoolId: 'berklee', level: 'UG', majorId: 'popvoice' });
  const berkProf = ctx.fqMajorTaskProfile('popvoice', berkRecs, 'berklee', 'UG');
  assert.equal(berkProf.kind, 'performance');
  assert.equal(berkProf.needsRepertoire, true);
  assert.equal(berkProf.hasPrescreenVideo, false, 'Berklee live-only audition must NOT flag hasPrescreenVideo');
  assert.ok(!berkProf.suggestedRounds.includes('prescreen'));

  const acctBerk = { id: 'diy-berk', level: 'UG', majorId: 'popvoice', entitlements: { allTemplates: true, multiSubmission: false } };
  diyStore.submissions.push({ id: 'sub-berk', acct: acctBerk.id, platform: 'school_portal', name: 'Berklee Portal', status: 'not_started' });
  const appBerk = {
    id: 'app-berk', acct: acctBerk.id, schoolId: 'berklee', level: 'UG', majorId: 'popvoice',
    name: '伯克利音乐学院', program: 'BM Vocal Performance',
    parts: [{ id: 'pb1', label: '主申请', submissionId: 'sub-berk', deadline: { date: '2027-01-15', verified: true } }]
  };
  diyStore.apps.push(appBerk);
  const berkTasks = ctx.diyCandidateTasks(acctBerk, appBerk);
  assert.ok(berkTasks.some(t => t.semanticKey === 'app:app-berk:rep'), 'Live-only performance needs repertoire task');
  assert.ok(!berkTasks.some(t => t.semanticKey === 'app:app-berk:rec'), 'Live-only performance must NOT generate prescreen recording task');
  assert.ok(!berkTasks.some(t => t.semanticKey === 'app:app-berk:upload'), 'Live-only performance without media portal must NOT generate video upload task');

  // 2B. Portfolio / creative major (Guildhall PG production): portfolio task, ZERO solo repertoire or prescreen video task
  diyStore.apps.length = 0; diyStore.submissions.length = 0; diyStore.tasks.length = 0;
  const gsmdRecs = ctx.pt({ schoolId: 'guildhall', level: 'PG', majorId: 'production' });
  const gsmdProf = ctx.fqMajorTaskProfile('production', gsmdRecs, 'guildhall', 'PG');
  assert.equal(gsmdProf.kind, 'portfolio');
  assert.equal(gsmdProf.hasPortfolio, true);
  assert.equal(gsmdProf.needsRepertoire, false, 'Electronic production must NOT require solo memorization repertoire');
  assert.equal(gsmdProf.hasPrescreenVideo, false);

  const acctProd = { id: 'diy-prod', level: 'PG', majorId: 'production', entitlements: { allTemplates: true, multiSubmission: true } };
  diyStore.submissions.push({ id: 'sub-gsmd-p', acct: acctProd.id, platform: 'school_portal', name: 'Guildhall Portal', status: 'not_started' });
  const appProd = {
    id: 'app-prod', acct: acctProd.id, schoolId: 'guildhall', level: 'PG', majorId: 'production',
    name: '市政厅音乐戏剧学院', program: 'MMus Electronic & Produced Music',
    parts: [{ id: 'pg1', label: '主申请', submissionId: 'sub-gsmd-p', deadline: { date: '2027-01-05', verified: true } }]
  };
  diyStore.apps.push(appProd);
  const prodTasks = ctx.diyCandidateTasks(acctProd, appProd);
  assert.ok(prodTasks.some(t => t.semanticKey === 'app:app-prod:portfolio'), 'Portfolio major must generate portfolio preparation task');
  assert.ok(!prodTasks.some(t => t.semanticKey === 'app:app-prod:rep'), 'Portfolio major must NOT generate solo repertoire task');
  assert.ok(!prodTasks.some(t => t.semanticKey === 'app:app-prod:rec'), 'Portfolio major must NOT generate prescreen video studio task');
  assert.equal(
    ctx.fqTaskSemanticKey({ applicationId: 'app-prod', title: 'Guildhall EPM · 准备并提交作品集（CV/EPK、5–10 分钟作品、作品说明）' }, 'stu-1'),
    'app:app-prod:portfolio',
    'Portfolio title mentioning (CV/EPK) must map to per-application portfolio intent, not student-global cv'
  );
  assert.equal(
    ctx.diyTaskSemanticKey(acctProd.id, { appId: 'app-prod', submissionId: 'sub-gsmd-p', title: '完成 Guildhall 主申请并缴纳申请费' }),
    'app:app-prod:submit',
    'School-name-infixed submit phrasing must map to submit intent'
  );

  // 2C. Academic / music business major (NYU PG musicbiz): no audition, ZERO repertoire or prescreen video task, tailored onboarding pitfalls
  diyStore.apps.length = 0; diyStore.submissions.length = 0; diyStore.tasks.length = 0;
  const nyuRecs = ctx.pt({ schoolId: 'nyu', level: 'PG', majorId: 'musicbiz' });
  const nyuProf = ctx.fqMajorTaskProfile('musicbiz', nyuRecs, 'nyu', 'PG');
  assert.equal(nyuProf.kind, 'academic');
  assert.equal(nyuProf.noAudition, true);
  assert.equal(nyuProf.needsRepertoire, false);
  assert.equal(nyuProf.hasPrescreenVideo, false);

  const acctBiz = { id: 'diy-biz', level: 'PG', majorId: 'musicbiz', entitlements: { allTemplates: true, multiSubmission: true } };
  const nyuSch = ctx.dt('nyu');
  const nyuDlInfo = ctx.diyOfficialDeadlines(acctBiz, { schoolId: 'nyu', level: 'PG', majorId: 'musicbiz', program: 'MA Music Business' });
  const bizInitialParts = ctx.diyBuildInitialAppParts(acctBiz, acctBiz.entitlements, nyuSch, nyuDlInfo, 'PG', 'musicbiz');
  assert.equal(bizInitialParts.length, 1, 'Paid multiSubmission academic major must NOT auto-create secondary SlideRoom/Acceptd submission part');
  assert.equal(bizInitialParts[0].label, '主申请');
  const appBiz = {
    id: 'app-biz', acct: acctBiz.id, schoolId: 'nyu', level: 'PG', majorId: 'musicbiz',
    name: '纽约大学 Steinhardt', program: 'MA Music Business',
    parts: bizInitialParts
  };
  diyStore.apps.push(appBiz);
  const bizTasks = ctx.diyCandidateTasks(acctBiz, appBiz);
  assert.ok(!bizTasks.some(t => ['app:app-biz:rep', 'app:app-biz:rec', 'app:app-biz:upload'].includes(t.semanticKey) || String(t.semanticKey || '').endsWith(':upload')), 'Music business must NOT generate repertoire, prescreen video, or media upload tasks');
  const bizTips = ctx.diyBuildObPitfalls(acctBiz, appBiz);
  assert.ok(!/UCAS/.test(bizTips[0].title) && /独立网申/.test(bizTips[0].title), `NYU PG pitfall 1 must describe independent portal, not UCAS: ${bizTips[0].title}`);
  assert.ok(!/SlideRoom|Acceptd/i.test(bizTips[0].desc), `Academic major pitfall 1 must NOT advertise secondary media portal: ${bizTips[0].desc}`);
  assert.match(bizTips[1].title, /写作样本|行业案例|线上面试/, `NYU PG Music Business pitfall 2 must target academic/interview prep: ${bizTips[1].title}`);

  // Paid multiSubmission on live-only performance school that also has a school-level Acceptd portal configured must NOT create secondary media part
  const berkWithPortal = Object.assign({}, ctx.dt('berklee'), { portals: [{ id: 'acc', label: 'Acceptd', platform: 'acceptd', role: 'media', url: 'https://app.getacceptd.com' }] });
  const berkDlInfo = ctx.diyOfficialDeadlines(acctBerk, { schoolId: 'berklee', level: 'UG', majorId: 'popvoice', program: 'BM Vocal Performance' });
  const berkPaidParts = ctx.diyBuildInitialAppParts(acctBerk, { multiSubmission: true }, berkWithPortal, berkDlInfo, 'UG', 'popvoice');
  assert.equal(berkPaidParts.length, 1, 'Paid multiSubmission live-only major must NOT auto-create secondary Acceptd submission part');

  // Paid multiSubmission on prescreen performance school (RCM PG piano) MUST still create secondary Acceptd submission part
  const rcmDlInfo = ctx.diyOfficialDeadlines({ id: 'diy-rcm-pro', level: 'PG', majorId: 'piano' }, { schoolId: 'rcm', level: 'PG', majorId: 'piano', program: 'MMus Piano' });
  const rcmPaidParts = ctx.diyBuildInitialAppParts({ id: 'diy-rcm-pro', level: 'PG', majorId: 'piano' }, { multiSubmission: true }, ctx.dt('rcm'), rcmDlInfo, 'PG', 'piano');
  assert.equal(rcmPaidParts.length, 2, 'Paid multiSubmission prescreen performance major must create primary + secondary media submission parts');

  // 2D. Single-part Free DIY plan on dual-channel RCM piano STILL generates media upload task (no silent missing upload!)
  diyStore.apps.length = 0; diyStore.submissions.length = 0; diyStore.tasks.length = 0;
  const acctFreeRcm = { id: 'diy-rcm-free', level: 'PG', majorId: 'piano', entitlements: { allTemplates: false, multiSubmission: false } };
  diyStore.submissions.push({ id: 'sub-ucas-c', acct: acctFreeRcm.id, platform: 'ucas_conservatoires', name: 'UCAS Conservatoires', status: 'not_started' });
  const appFreeRcm = {
    id: 'app-rcm-free', acct: acctFreeRcm.id, schoolId: 'rcm', level: 'PG', majorId: 'piano',
    name: '皇家音乐学院', program: 'MMus Piano',
    parts: [{ id: 'pr1', label: '主申请', submissionId: 'sub-ucas-c', deadline: { date: '2027-01-15', verified: true } }]
  };
  diyStore.apps.push(appFreeRcm);
  const rcmFreeTasks = ctx.diyCandidateTasks(acctFreeRcm, appFreeRcm);
  assert.ok(rcmFreeTasks.some(t => t.semanticKey === 'stu:diy-rcm-free:lang'), 'Process-bundled lang requirement must still trigger student lang task');
  assert.ok(rcmFreeTasks.some(t => t.semanticKey === 'stu:diy-rcm-free:docs'), 'Process-bundled academic docs must still trigger student docs task');
  assert.ok(rcmFreeTasks.some(t => t.semanticKey === 'app:app-rcm-free:upload' && /Acceptd/.test(t.title)), 'Single-part free DIY user on dual-channel RCM must STILL get Acceptd media upload task');
});

test('3. Per-kind dated deadline specificity, non-niche selection & notOffered 6-key wildcard guard', () => {
  const { ctx, diyStore } = createClientVmHarness('2026-11-15');

  // 3A. Undated major-specific note (Trinity PG production d: "") must NOT wipe out generic 2026-10-02 app deadline
  const trinDls = ctx.mt({ schoolId: 'trinity', level: 'PG', majorId: 'production' });
  assert.ok(trinDls.some(d => d.d === '2026-10-02'), 'Undated major note must NOT erase dated generic app deadline in mt()');
  assert.ok(trinDls.some(d => d.d === '2026-11-20'), 'Dated pre deadline for production must also be preserved');
  if (typeof ctx.fqReqDeadlineRows === 'function') {
    const studioRows = ctx.fqReqDeadlineRows(ctx.dt('trinity'), 'PG', 'production');
    assert.ok(studioRows.some(d => d.d === '2026-10-02'), 'fqReqDeadlineRows must also preserve dated generic app deadline');
  }

  // 3B. Dated major-specific deadline (Guildhall PG production 2027-01-05) overrides generic 2026-10-01
  const gsmdDls = ctx.mt({ schoolId: 'guildhall', level: 'PG', majorId: 'production' });
  assert.equal(gsmdDls.length, 1);
  assert.equal(gsmdDls[0].d, '2027-01-05');

  // 3C. fqPickBestDeadline & diyOfficialDeadlines skip niche Artist Diploma (2026-09-15) & expired EA (2026-11-01) in favor of upcoming standard RD
  const rcmBest = ctx.fqPickBestDeadline(ctx.mt({ schoolId: 'rcm', level: 'PG', majorId: 'piano' }), ['app'], '2026-11-15', 'MMus Piano');
  assert.equal(rcmBest?.d, '2027-01-15', 'Must pick MMus regular deadline over expired Artist Diploma');

  const berkOff = ctx.diyOfficialDeadlines({ level: 'UG', majorId: 'popvoice' }, { schoolId: 'berklee', level: 'UG', majorId: 'popvoice', program: 'BM Vocal Performance' });
  assert.equal(berkOff.mainDate, '2027-01-15', 'String k:"app" must be recognized and upcoming RD chosen over expired EA 2026-11-01');

  // 3D. 6-key wildcard notOffered ("ALL:@pop" & "PG:conducting") blocks recommendation and bogus task generation
  const rcmPopReason = ctx.fqSchoolNotOfferedReason('rcm', 'UG', 'popvoice');
  assert.match(rcmPopReason, /不开设流行/);
  assert.equal(ctx.diySchoolNotOfferedReason('rcm', 'UG', 'popvoice'), rcmPopReason);
  assert.match(ctx.fqSchoolNotOfferedReason('rcm', 'PG', 'conducting'), /暂停招收/);

  const popRecs = ctx.diyRecommendSchools({ level: 'UG', majorId: 'popvoice', countries: '英国、美国' });
  assert.ok(!popRecs.recommended.some(x => x.school.id === 'rcm'), 'RCM (notOffered ALL:@pop) must never be recommended for popvoice');
  assert.ok(popRecs.recommended.some(x => x.school.id === 'berklee'), 'Berklee must be recommended for popvoice');

  const bogusApp = { id: 'app-bogus', acct: 'diy-pop', schoolId: 'rcm', level: 'UG', majorId: 'popvoice', parts: [] };
  diyStore.apps.push(bogusApp);
  const bogusTasks = ctx.diyCandidateTasks({ id: 'diy-pop', level: 'UG', majorId: 'popvoice', entitlements: { allTemplates: true } }, bogusApp);
  assert.equal(bogusTasks.length, 1, 'Unoffered major on school must NOT generate rep/rec/submit tasks from majors:["*"] general records');
  assert.equal(bogusTasks[0].semanticKey, 'app:app-bogus:reqcheck');
  assert.match(bogusTasks[0].title, /专业开设情况/);
});

async function setupSupervisor(h) {
  const res = await h.call('/api/setup', {
    method: 'POST',
    body: { setupKey: 'HarnessSetupKey2026!', name: '主管', username: 'admin', password: 'SupervisorPassword123!' }
  });
  assert.equal(res.status, 200, res.text);
  const cookie = extractCookie(res.headers);
  const boot = await h.call('/api/bootstrap', { cookie });
  return { cookie, user: boot.data.me };
}

test('4. Country/language diversity (TOEFL/Duolingo/German certs), multi-school AI ReqDB fairness, closed-app suppression & essay+add dedup', async () => {
  const seenPayloads = [];
  const prevHook = globalThis.__fqaiModelHook;
  globalThis.__fqaiModelHook = async (_cfg, body) => {
    const sys = body.messages?.[0]?.content || '';
    let userPayload = {};
    try { userPayload = JSON.parse(body.messages?.[1]?.content || '{}'); } catch {}
    seenPayloads.push({ action: body.fqAction, sys, userPayload });

    if (body.fqAction === 'tasks') {
      const a0 = userPayload.data?.applications?.[0];
      const rec0 = userPayload.data?.schoolRecords?.[0];
      return {
        choices: [{
          message: {
            content: JSON.stringify({
              summary: '已核对任务与文书。',
              cards: [
                {
                  kind: 'add',
                  title: '完成已标记不适用的预审录像录制',
                  application: a0?.id || null,
                  category: 'audition',
                  due: { date: '2027-01-10' },
                  reason: '测试不适用任务不应复活',
                  evidence: a0 ? [{ ref: 'app:' + a0.id }] : []
                },
                {
                  kind: 'add',
                  title: '撰写并定稿个人陈述 Personal Statement',
                  application: a0?.id || null,
                  category: 'materials',
                  due: { date: '2027-01-10' },
                  reason: '测试同批文书与任务去重',
                  evidence: a0 ? [{ ref: 'app:' + a0.id }] : []
                },
                ...(a0 && rec0 ? [{
                  kind: 'essay',
                  mode: 'new',
                  application: a0.id,
                  type: 'ps',
                  title: 'Personal Statement',
                  wordLimit: '500 words',
                  brief: '阐述个人音乐背景',
                  due: { date: '2027-01-10' },
                  reason: '官网要求提交个人陈述',
                  evidence: [{ rec: rec0.id, quote: String(rec0.zh || '').slice(0, 10) }]
                }] : [])
              ],
              manual: []
            })
          }
        }],
        usage: { prompt_tokens: 20, completion_tokens: 20 }
      };
    }
    return {
      choices: [{ message: { content: JSON.stringify({ summary: 'OK', table: '', excluded: '', cards: [], manual: [] }) } }],
      usage: { prompt_tokens: 10, completion_tokens: 10 }
    };
  };

  const h = await createWorkerHarness({ AI_ENABLED: '1', DEEPSEEK_API_KEY: 'synthetic-key' });
  try {
    const sup = await setupSupervisor(h);
    // Import our 7-school international ReqDB fixture
    const imp = await h.call('/api/reqdb/import', {
      method: 'POST',
      cookie: sup.cookie,
      body: {
        mode: 'replace',
        data: {
          exportedAt: '2026-12-25',
          taxonomy: SAMPLE_TAXONOMY,
          schools: SAMPLE_SCHOOLS,
          records: SAMPLE_RECORDS
        }
      }
    });
    assert.equal(imp.status, 200, imp.text);

    // Create active student with 7 open apps + 1 rejected closed app, TOEFL 105 + TestDaF TDN 4, and an 'na' task
    await h.call('/api/t/students/stu-intl', {
      method: 'PUT',
      cookie: sup.cookie,
      body: {
        id: 'stu-intl',
        name: '周国际',
        season: '2027 Fall',
        level: 'PG',
        majorId: 'piano',
        status: 'active',
        advisorId: sup.user.id,
        profile: {
          tests: [
            { type: 'TOEFL', overall: '105', date: '2026-09-10' },
            { type: 'TestDaF', overall: 'TDN4', date: '2026-08-01' }
          ],
          testNote: '已考出托福 105 与德福 TDN 4，不考雅思'
        }
      }
    });
    // Also create a paused student with an overdue task — must NOT pollute auditAll or brief/queue
    await h.call('/api/t/students/stu-paused', {
      method: 'PUT',
      cookie: sup.cookie,
      body: { id: 'stu-paused', name: '暂停生', season: '2027 Fall', level: 'PG', majorId: 'piano', status: 'paused', advisorId: sup.user.id }
    });
    await h.call('/api/t/tasks/tsk-paused-od', {
      method: 'PUT',
      cookie: sup.cookie,
      body: { id: 'tsk-paused-od', studentId: 'stu-paused', title: '暂停生的旧逾期任务', status: 'todo', dueDate: '2025-01-01' }
    });

    // Add 7 active applications (ending with #7 UdK Berlin & #6 NYU Music Business) + 1 closed (rejected) application
    const schoolOrder = ['rcm', 'guildhall', 'berklee', 'leedsuni', 'trinity', 'nyu', 'udk'];
    for (let idx = 0; idx < schoolOrder.length; idx++) {
      const sid = schoolOrder[idx];
      const subId = `sub-i-${idx}`;
      const appId = `app-i-${idx}`;
      await h.call(`/api/t/submissions/${subId}`, {
        method: 'PUT', cookie: sup.cookie,
        body: { id: subId, studentId: 'stu-intl', platform: 'school_portal', name: `${sid} portal`, status: 'in_progress' }
      });
      await h.call(`/api/t/applications/${appId}`, {
        method: 'PUT', cookie: sup.cookie,
        body: {
          id: appId,
          studentId: 'stu-intl',
          schoolId: sid,
          level: 'PG',
          majorId: sid === 'nyu' ? 'musicbiz' : sid === 'guildhall' ? 'production' : 'piano',
          program: sid === 'rcm' ? 'MMus Piano' : sid === 'nyu' ? 'MA Music Business' : 'Master Programme',
          parts: [{ id: `pt-${idx}`, submissionId: subId, label: '主申请', required: true, deadline: { date: '2027-02-15', verified: true } }]
        }
      });
    }
    // Add portfolio + interview rounds on Guildhall production (app-i-1) without repertoire
    await h.call('/api/t/rounds/rd-gsmd-port', {
      method: 'PUT', cookie: sup.cookie,
      body: { id: 'rd-gsmd-port', studentId: 'stu-intl', applicationId: 'app-i-1', kind: 'portfolio', status: 'preparing', deadline: '2027-01-05' }
    });
    // Add a closed (rejected) application with an open task — must be excluded from default AI context
    await h.call('/api/t/submissions/sub-closed', {
      method: 'PUT', cookie: sup.cookie,
      body: { id: 'sub-closed', studentId: 'stu-intl', platform: 'school_portal', name: 'Closed Portal', status: 'submitted' }
    });
    await h.call('/api/t/applications/app-closed', {
      method: 'PUT', cookie: sup.cookie,
      body: {
        id: 'app-closed', studentId: 'stu-intl', schoolName: 'Rejected Conservatory', level: 'PG', majorId: 'piano',
        outcome: { type: 'rejected' },
        parts: [{ id: 'pt-closed', submissionId: 'sub-closed', label: '主申请', required: true, deadline: { date: '2026-12-30', verified: true } }]
      }
    });
    // Mark prescreen recording on app-i-0 as 'na' so AI must NEVER resurrect it
    await h.call('/api/t/tasks/tsk-na-rec', {
      method: 'PUT', cookie: sup.cookie,
      body: { id: 'tsk-na-rec', studentId: 'stu-intl', applicationId: 'app-i-0', templateId: 'dt-rec', title: '预约录音棚完成预审录像录制', status: 'na' }
    });

    // 4A. Precheck on NYU (US TOEFL 105, no IELTS): must NOT warn "没有 IELTS 成绩"!
    const preNyu = parseSseResult((await h.call('/api/ai/run', {
      method: 'POST', cookie: sup.cookie,
      body: { action: 'precheck', studentId: 'stu-intl', applicationId: 'app-i-5', web: false }
    })).text);
    assert.equal(preNyu.err, null);
    const nyuLangCheck = preNyu.result.checks.find(c => c.label.startsWith('语言成绩'));
    assert.ok(nyuLangCheck, 'NYU precheck should emit a language check');
    assert.ok(!nyuLangCheck.text.includes('没有 IELTS 成绩'), `US TOEFL student must NOT get false missing-IELTS warning: ${nyuLangCheck.text}`);
    assert.match(nyuLangCheck.text, /TOEFL 105/);

    // 4B. Precheck on UdK Berlin (#7 school, German TestDaF TDN4):
    seenPayloads.length = 0;
    const preUdk = parseSseResult((await h.call('/api/ai/run', {
      method: 'POST', cookie: sup.cookie,
      body: { action: 'precheck', studentId: 'stu-intl', applicationId: 'app-i-6', web: false }
    })).text);
    assert.equal(preUdk.err, null);
    const udkPayload = seenPayloads.find(p => p.action === 'precheck')?.userPayload;
    assert.ok(udkPayload?.data?.schoolRecords?.some(r => r.id === 'udk-eng'), '7th school precheck must receive its own ReqDB english record');
    assert.ok(udkPayload?.data?.schoolRecords?.some(r => r.id === 'udk-aud'), '7th school precheck must receive its own ReqDB audition record');
    const udkLang = preUdk.result.checks.find(c => c.label.startsWith('语言成绩'));
    assert.ok(udkLang && /TestDaF/.test(udkLang.text) && !['warn', 'bad'].includes(udkLang.level) && !udkLang.text.includes('没有 IELTS'), `German TestDaF student should not get missing-IELTS warning: ${JSON.stringify(udkLang)}`);

    // 4C. Precheck on Guildhall PG production (portfolio round, zero repertoire, "不接受 TOEFL（2026 入学）"):
    // - ZERO "曲目表中没有这所学校的曲目" warning
    // - NEVER slices "2026" into bogus "要求 202"! Instead warns that TOEFL is not accepted/restricted.
    const preGsmd = parseSseResult((await h.call('/api/ai/run', {
      method: 'POST', cookie: sup.cookie,
      body: { action: 'precheck', studentId: 'stu-intl', applicationId: 'app-i-1', web: false }
    })).text);
    assert.equal(preGsmd.err, null);
    assert.ok(!preGsmd.result.checks.some(c => /曲目表中没有/.test(c.text)), 'Portfolio-only major must NOT warn about empty repertoire table');
    const gsmdLang = preGsmd.result.checks.find(c => c.label.startsWith('语言成绩'));
    assert.ok(gsmdLang && !gsmdLang.text.includes('202') && /不接受或受限/.test(gsmdLang.text), `Negated TOEFL + 2026 year must NOT parse as requirement 202: ${JSON.stringify(gsmdLang)}`);

    // 4D. Precheck on RCM MMus Piano with IELTS 6.5 (6.0) matches MMus tier (6.0/5.5 -> ok), NOT Artist Diploma (7.0/6.5 -> warn)!
    await h.call('/api/t/students/stu-uk', {
      method: 'PUT', cookie: sup.cookie,
      body: {
        id: 'stu-uk', name: '林英皇', season: '2027 Fall', level: 'PG', majorId: 'piano', status: 'active', advisorId: sup.user.id,
        profile: { tests: [{ type: 'IELTS', overall: '6.5', L: '6.0', R: '6.0', W: '6.0', S: '6.0', date: '2026-10-01' }] }
      }
    });
    await h.call('/api/t/submissions/sub-uk-1', {
      method: 'PUT', cookie: sup.cookie,
      body: { id: 'sub-uk-1', studentId: 'stu-uk', platform: 'ucas_conservatoires', name: 'UCAS Conservatoires', status: 'in_progress' }
    });
    await h.call('/api/t/applications/app-uk-1', {
      method: 'PUT', cookie: sup.cookie,
      body: {
        id: 'app-uk-1', studentId: 'stu-uk', schoolId: 'rcm', level: 'PG', majorId: 'piano', program: 'MMus Piano',
        parts: [{ id: 'p-uk-1', submissionId: 'sub-uk-1', label: '主申请', required: true, deadline: { date: '2027-01-15', verified: true } }]
      }
    });
    const preRcm = parseSseResult((await h.call('/api/ai/run', {
      method: 'POST', cookie: sup.cookie,
      body: { action: 'precheck', studentId: 'stu-uk', applicationId: 'app-uk-1', web: false }
    })).text);
    const rcmLang = preRcm.result.checks.find(c => c.label.startsWith('语言成绩'));
    assert.ok(rcmLang && rcmLang.level === 'ok' && rcmLang.text.includes('6') && !rcmLang.text.includes('总分 7'), `MMus Piano with IELTS 6.5 must pass 6.0 tier instead of failing Artist Diploma 7.0: ${JSON.stringify(rcmLang)}`);

    // 4E. Tasks action: fair-share schoolRecords includes UdK (#7), excludes closed app-closed, suppresses 'na' rec card, and deduplicates add(ps) against essay(new)
    seenPayloads.length = 0;
    const tasksRes = parseSseResult((await h.call('/api/ai/run', {
      method: 'POST', cookie: sup.cookie,
      body: { action: 'tasks', studentId: 'stu-intl', web: false }
    })).text);
    assert.equal(tasksRes.err, null);
    const tasksPayload = seenPayloads.find(p => p.action === 'tasks')?.userPayload;
    assert.ok(!tasksPayload.data.applications.some(a => a.id === 'app-closed'), 'Rejected closed application must be excluded from AI tasks context');
    assert.ok(tasksPayload.data.schoolRecords.some(r => r.id === 'udk-aud' || r.id === 'udk-eng'), 'Fair-share context must retain 7th school records');
    const outCards = tasksRes.result.cards || [];
    assert.ok(!outCards.some(c => c.kind === 'add' && /预审录像/.test(c.task?.title || '')), 'Task marked na must NEVER be resurrected by AI');
    assert.equal(outCards.filter(c => c.kind === 'essay').length, 1, 'Essay(mode:new) card should be emitted');
    assert.ok(!outCards.some(c => c.kind === 'add' && /Personal Statement|个人陈述/.test(c.task?.title || '')), 'Redundant add(ps) card must be suppressed when essay(mode:new) is in same batch');

    // 4F. Paused student excluded from auditAll & queue
    const auditAllRes = parseSseResult((await h.call('/api/ai/run', {
      method: 'POST', cookie: sup.cookie,
      body: { action: 'auditAll' }
    })).text);
    assert.ok(!auditAllRes.result.md.includes('暂停生'), 'Paused student must NOT appear in auditAll');
    const queueRes = await h.call('/api/ai/queue', { cookie: sup.cookie });
    assert.equal(queueRes.status, 200);
    assert.ok(!(queueRes.data.items || []).some(it => it.studentName === '暂停生'), 'Paused student must NOT appear in AI queue');

    // 4G. Schools recommendation excludes wildcard notOffered (RCM ALL:@pop for popvoice student)
    await h.call('/api/t/students/stu-pop', {
      method: 'PUT', cookie: sup.cookie,
      body: { id: 'stu-pop', name: '流行生', season: '2027 Fall', level: 'UG', majorId: 'popvoice', status: 'active', advisorId: sup.user.id }
    });
    seenPayloads.length = 0;
    await h.call('/api/ai/run', { method: 'POST', cookie: sup.cookie, body: { action: 'schools', studentId: 'stu-pop' } });
    const schPayload = seenPayloads.find(p => p.action === 'schools')?.userPayload;
    assert.ok(!schPayload.data.candidates.some(c => c.school === 'rcm'), 'RCM (notOffered ALL:@pop) must be excluded from AI schools candidates');
    assert.ok(schPayload.data.candidates.some(c => c.school === 'berklee'), 'Berklee must be included in AI schools candidates for popvoice');
  } finally {
    globalThis.__fqaiModelHook = prevHook;
    h.db.close();
  }
});

test('5. DIY AI persona, stage>=2 submission status sync, European/TOEFL DIY lang parsing & fqDiyConvert semanticKey remapping without mutating existing progression', async () => {
  const seenSysPrompts = [];
  const prevHook = globalThis.__fqaiModelHook;
  globalThis.__fqaiModelHook = async (_cfg, body) => {
    seenSysPrompts.push({ action: body.fqAction, sys: body.messages?.[0]?.content || '' });
    let req = {};
    try { req = JSON.parse(body.messages?.[1]?.content || '{}'); } catch {}
    const a0 = (req.data?.applications || []).find(a => a.school === 'nyu') || req.data?.applications?.[0];
    return {
      choices: [{
        message: {
          content: JSON.stringify({
            summary: 'OK',
            cards: a0 ? [
              { kind: 'add', title: '收集护照与中英文成绩单', application: null, category: 'materials', due: { date: '2027-01-10' }, reason: '测试转正后学生级去重', evidence: [{ ref: 'app:' + a0.id }] },
              { kind: 'add', title: '复核并正式提交主网申', application: a0.id, category: 'submission', due: { date: '2027-01-10' }, reason: '测试转正后提交级去重', evidence: [{ ref: 'app:' + a0.id }] },
              { kind: 'add', title: '确定考试与预审曲目单', application: a0.id, category: 'audition', due: { date: '2027-01-10' }, reason: '测试转正后院校级去重', evidence: [{ ref: 'app:' + a0.id }] }
            ] : [],
            manual: []
          })
        }
      }],
      usage: { prompt_tokens: 10, completion_tokens: 10 }
    };
  };

  const h = await createWorkerHarness({ AI_ENABLED: '1', DEEPSEEK_API_KEY: 'synthetic-key' });
  try {
    const sup = await setupSupervisor(h);
    await h.call('/api/reqdb/import', {
      method: 'POST',
      cookie: sup.cookie,
      body: { mode: 'replace', data: { exportedAt: '2026-12-25', taxonomy: SAMPLE_TAXONOMY, schools: SAMPLE_SCHOOLS, records: SAMPLE_RECORDS } }
    });

    const reg = await h.call('/api/diy/register', {
      method: 'POST',
      body: { name: '林自助', phone: '13812345678', password: 'Password123!', agree: true }
    });
    assert.equal(reg.status, 200, reg.text);
    const loginDiy = await h.call('/api/diy/login', {
      method: 'POST',
      body: { phone: '13812345678', password: 'Password123!' }
    });
    const diyCookie = extractCookie(loginDiy.headers, '__Host-fq_diy');
    const diyBoot = (await h.call('/api/diy/bootstrap', { cookie: diyCookie })).data;
    const acctId = diyBoot.me.id;

    // Activate starter_599 & unlock nyu + rcm
    await h.call(`/api/diy-admin/accounts/${acctId}/activate`, {
      method: 'POST', cookie: sup.cookie, body: { plan: 'starter_599', days: 365 }
    });
    await h.call(`/api/diy-admin/accounts/${acctId}/grants`, {
      method: 'PUT', cookie: sup.cookie, body: { grants: { schools: ['nyu', 'rcm', 'guildhall'] } }
    });

    // Save DIY profile with Duolingo 130 (no IELTS)
    await h.call('/api/diy/profile', {
      method: 'POST', cookie: diyCookie,
      body: { name: '林自助', level: 'PG', majorId: 'piano', season: '2027 Fall', lang: '多邻国 130' }
    });

    // Create DIY submission (left at default not_started) + DIY app with stage: 2 (already submitted in DIY Kanban!)
    await h.call('/api/diy/t/submissions/sub-diy-nyu', {
      method: 'PUT', cookie: diyCookie,
      body: { platform: 'school_portal', name: 'NYU Graduate Portal', status: 'not_started' }
    });
    await h.call('/api/diy/t/apps/app-diy-nyu', {
      method: 'PUT', cookie: diyCookie,
      body: {
        schoolId: 'nyu', level: 'PG', majorId: 'piano', name: '纽约大学 Steinhardt', program: 'MM Piano', stage: 2,
        parts: [{ id: 'p-nyu-1', label: '主申请', submissionId: 'sub-diy-nyu', deadline: { date: '2027-01-15', verified: true } }]
      }
    });

    // Create 3 DIY tasks across stu / sub / app scopes with distinct statuses (done, doing, na) & notes
    await h.call('/api/diy/t/tasks/tk-stu-docs', {
      method: 'PUT', cookie: diyCookie,
      body: { title: '准备中英文成绩单、在读/学位证明与护照', status: 'done', due: '2026-12-01', note: '已开具密封件', semanticKey: `stu:${acctId}:docs` }
    });
    await h.call('/api/diy/t/tasks/tk-sub-submit', {
      method: 'PUT', cookie: diyCookie,
      body: { submissionId: 'sub-diy-nyu', title: '复核并正式提交主网申', status: 'doing', due: '2027-01-15', note: '等待缴费', semanticKey: 'sub:sub-diy-nyu:submit' }
    });
    await h.call('/api/diy/t/tasks/tk-app-rep', {
      method: 'PUT', cookie: diyCookie,
      body: { appId: 'app-diy-nyu', title: '按官网要求敲定预审与面试曲目单', status: 'na', due: '2027-01-15', note: '已与导师单独确认', semanticKey: 'app:app-diy-nyu:rep' }
    });

    // 5A. DIY precheck uses 2nd-person DIY base rules, recognizes Duolingo 130, and maps stage>=2 non-shared submission to submitted
    seenSysPrompts.length = 0;
    const diyPre = parseSseResult((await h.call('/api/diy/ai/run', {
      method: 'POST', cookie: diyCookie,
      body: { action: 'precheck', applicationId: 'app-diy-nyu' }
    })).text);
    assert.equal(diyPre.err, null);
    const preSys = seenSysPrompts.find(x => x.action === 'precheck')?.sys || '';
    assert.ok(preSys.includes('直接服务正在自主申请音乐学院的学生本人'), 'DIY AI actions must use 2nd-person DIY base rules, not internal consultant persona');
    assert.ok(!preSys.includes('服务对象是枫琴内部的申请顾问'), 'DIY AI actions must NOT tell model it serves internal consultants');
    const diyLang = diyPre.result.checks.find(c => c.label.startsWith('语言成绩'));
    assert.ok(diyLang && /Duolingo 130/.test(diyLang.text) && !diyLang.text.includes('没有 IELTS'), `DIY Duolingo score must be recognized: ${JSON.stringify(diyLang)}`);
    const diySubCheck = diyPre.result.checks.find(c => c.label.includes('主申请'));
    assert.ok(diySubCheck && diySubCheck.text.includes('已提交'), `stage>=2 DIY app should map non-shared submission status to submitted: ${JSON.stringify(diySubCheck)}`);

    // Legacy ReqDB-linked app without parts[] and without source.level on a PG profile account -> must inherit profile.level ('PG') and normalize UCAS Undergraduate to school_portal
    await h.call('/api/diy/t/apps/app-diy-legacy-linked', {
      method: 'PUT', cookie: diyCookie,
      body: { schoolId: 'guildhall', name: '市政厅音乐戏剧学院', program: 'MMus Electronic', system: 'UCAS Undergraduate / Guildhall Portal', deadline: '2027-01-05', stage: 0 }
    });

    // 5B. Convert DIY account to formal student -> verify semanticKey remapping AND zero mutation of existing task statuses/dueDates/notes
    const conv = await h.call(`/api/diy-admin/accounts/${acctId}/convert-full`, {
      method: 'POST', cookie: sup.cookie,
      body: { advisorId: sup.user.id, writerIds: [] }
    });
    assert.equal(conv.status, 200, conv.text);
    const newSid = conv.data.studentId;

    const boot = (await h.call('/api/bootstrap', { cookie: sup.cookie })).data.data;
    const convStu = boot.students.find(s => s.id === newSid);
    assert.equal(convStu.profile.tests[0].type, 'Duolingo');
    assert.equal(convStu.profile.tests[0].overall, '130');

    const convApp = boot.applications.find(a => a.studentId === newSid && a.schoolId === 'nyu');
    const convLegacyLinked = boot.applications.find(a => a.studentId === newSid && a.schoolId === 'guildhall');
    const convLegacySub = boot.submissions.find(s => s.id === convLegacyLinked.parts[0].submissionId);
    assert.equal(convLegacySub.platform, 'school_portal', 'Legacy ReqDB-linked PG app without source.level must inherit profile.level PG and normalize UCAS Undergraduate to school_portal');
    const convSub = boot.submissions.find(s => s.id === convApp.parts[0].submissionId);
    const convTasks = boot.tasks.filter(t => t.studentId === newSid);
    assert.equal(convTasks.length, 3);

    const tDocs = convTasks.find(t => t.note === '已开具密封件');
    const tSub = convTasks.find(t => t.note === '等待缴费');
    const tRep = convTasks.find(t => t.note === '已与导师单独确认');
    assert.equal(tDocs.status, 'done');
    assert.equal(tDocs.dueDate, '2026-12-01');
    assert.equal(tDocs.semanticKey, `stu:${newSid}:docs`);
    assert.equal(tSub.status, 'doing');
    assert.equal(tSub.dueDate, '2027-01-15');
    assert.equal(tSub.semanticKey, `sub:${convSub.id}:submit`);
    assert.equal(tRep.status, 'na');
    assert.equal(tRep.dueDate, '2027-01-15');
    assert.equal(tRep.semanticKey, `app:${convApp.id}:rep`);

    // Post-conversion Internal AI tasks produces ZERO duplicate cards for all 3 remapped tasks (done, doing, and na)!
    const postConvTasks = parseSseResult((await h.call('/api/ai/run', {
      method: 'POST', cookie: sup.cookie,
      body: { action: 'tasks', studentId: newSid, web: false }
    })).text);
    assert.equal(postConvTasks.err, null);
    assert.equal(postConvTasks.result.cards.length, 0, `Remapped stu/sub/app semanticKeys (done/doing/na) must block post-conversion duplicates, got: ${JSON.stringify(postConvTasks.result.cards)}`);
  } finally {
    globalThis.__fqaiModelHook = prevHook;
    h.db.close();
  }
});
