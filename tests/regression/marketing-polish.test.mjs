import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';

const root = new URL('../../', import.meta.url);
const read = (rel) => readFile(new URL(rel, root), 'utf8');

test('C-01..C-04 & V-01/V-04: login marketing poster copy, pure-graphic SVG watermark, and mobile card-first order', async () => {
  const loginHtml = await read('public/apply/login.html');

  // C-01 / C-22 unified brand
  assert.ok(loginHtml.includes('Fantasme Application Center'), 'login.html must use unified Fantasme Application Center');
  assert.equal(loginHtml.includes('Admissions Workspace'), false, 'login.html must not contain Admissions Workspace');
  assert.ok(loginHtml.includes('英·美·欧·亚·澳 75+ 所顶尖音乐学院'), 'C-01 badge must show 75+ global conservatories');

  // C-02 exact owner-locked headline & subcopy
  assert.ok(loginHtml.includes('申请音乐学院，'), 'C-02 headline prefix');
  assert.ok(loginHtml.includes('别靠备忘录硬扛——'), 'C-02 headline line 1');
  assert.ok(loginHtml.includes('曲目、院校、截止日，枫琴申请助手管到底'), 'C-02 headline line 2');
  assert.ok(loginHtml.includes('伯克利现场 Audition 与 Acceptd 作品集提交错位？院校曲目要求版本众多？——<b>DIY 拒绝头脑爆炸。</b>'), 'C-02 subcopy');

  // C-03 exact owner-locked cards
  assert.ok(loginHtml.includes('免费注册，申请助手先体验'), 'C-03 section heading');
  assert.ok(loginHtml.includes('算清语言要求 + 截止日期'), 'C-03 card 2 subcopy');
  assert.ok(loginHtml.includes('送 2 次 AI 流程排雷'), 'C-03 card 3 title');
  assert.equal(loginHtml.includes('送 2 次 AI 试听'), false, 'must remove legacy 试听 typo');

  // C-04 bottom tier bar
  assert.ok(loginHtml.includes('覆盖英·美·欧·加·澳·新·港 75+ 所（Berklee · Juilliard · RCM · RAM · Curtis · NEC · Guildhall 等）'), 'C-04 global school list');

  // V-01 inline pure-graphic SVG watermark (no embedded text)
  const wmMatch = loginHtml.match(/<svg class="fq-wm"[\s\S]*?<\/svg>/);
  assert.ok(wmMatch, 'V-01 login.html must embed pure-graphic inline SVG watermark');
  assert.equal(/<text/i.test(wmMatch[0]), false, 'V-01 SVG watermark must not embed <text>');

  // V-04 mobile login form above hero
  assert.match(loginHtml, /@media\s*\(max-width:\s*860px\)[\s\S]*?\.card\s*\{\s*order:\s*-1\s*;?\s*\}/, 'V-04 mobile must place .card above hero poster');
});

test('C-05..C-13, C-19..C-20 & V-01/V-03/V-05: onboarding, membership, docs escort suppression, and CSS contrast', async () => {
  const navPages = await read('src/client/app/parts/30-nav-pages.js');
  const appCss = await read('public/apply/app/app.css');

  // V-03 / K-07: fallback button high-contrast on dark gradient banners
  assert.match(appCss, /\.diy-promo\s+\.diy-contact-fallback[\s\S]*?color:\s*#fff/i, 'V-03 must override fallback button contrast on dark banners');

  // V-05: dead CSS blocks removed (while active .diy-cover-msg stays)
  for (const deadCls of ['.diy-shot', '.diy-xhs-card', '.diy-xhs-head', '.diy-xhs-school', '.diy-xhs-foot']) {
    assert.equal(navPages.includes(deadCls + '{'), false, `V-05 dead CSS selector ${deadCls} should be removed`);
  }

  // V-01: diyWmLogo returns pure-graphic inline SVG
  const wmFnStart = navPages.indexOf('const diyWmLogo =');
  const wmFnEnd = navPages.indexOf('  function diyShopBtn(', wmFnStart);
  const wmFn = navPages.slice(wmFnStart, wmFnEnd);
  assert.ok(wmFn.includes('<svg class="fq-wm-logo"'), 'V-01 diyWmLogo must render pure-graphic SVG');
  assert.equal(wmFn.includes('<img'), false, 'V-01 diyWmLogo must not render raster <img> watermark');

  // C-09 exact owner-locked membership headline
  assert.ok(navPages.includes('多所音乐学院联申，<br><span style="color:#FCD34D">曲目要求、面试、语言管理没问题！</span>'), 'C-09 exact owner headline');
  assert.ok(navPages.includes('覆盖英·美·欧·亚·澳 75+ 所音乐学院'), 'C-09 global 75+ scope');

  // C-11 essay rows distinguish syntax check vs line-by-line polish
  assert.ok(navPages.includes('文书语法 / 结构 / 篇幅检查'), 'C-11 syntax/structure check row');
  assert.ok(navPages.includes('文书 AI 逐句润色'), 'C-11 line-by-line polish row');
  assert.equal(navPages.includes('全库无限畅查'), false, 'must not contain 无限畅查');

  // C-13 FAQ & escort AI limits
  assert.ok(navPages.includes('200 次常规 + 60 次深度精修'), 'C-13 must display 200 regular + 60 pro AI limits for escort');
  assert.ok(navPages.includes('24 小时内'), 'C-13 must clarify 24h manual activation vs instant redeem');
  assert.ok(navPages.includes('到期后不会清空你的档案'), 'C-13 FAQ Q1 read-only archive protection');

  // C-19 & C-20 docs page exact copy & escort promo suppression
  assert.ok(navPages.includes('5,000 词在线写作 + AI 语法 / 结构 / 篇幅检查 + 云盘管理；联申进阶版开放逐句润色 + 分校定制稿'), 'C-19 docs header');
  assert.ok(navPages.includes('尊享护航版 享 <b>1 次资深导师 1v1 深度看稿</b>；<b>18 个月内签约枫琴全程服务，¥1,299 全额抵扣</b>。'), 'C-20 escort promo copy');
  assert.ok(navPages.includes('所有规划建议需点击「采纳」后才会写入，支持一键撤销。'), 'C-21 AI page subtitle');

  // Render diyDocsPage for free vs escort_1299 to verify C-20 suppression
  const ctx = vm.createContext({
    e: '/logo.png',
    a: String,
    p: String,
    I: () => '',
    w: () => 120,
    F: { ps: { label: '个人陈述 PS' } },
    ea: { of: () => [], cfg: { serviceTitle: '枫琴音乐留学全程服务' } },
    diyEnt: (acct) => ({
      planEffective: acct.plan,
      readOnly: false,
      hasEssayVersions: acct.plan === 'pro_899' || acct.plan === 'escort_1299',
      aiFlashLimit: acct.plan === 'free' ? 2 : 200,
      aiProLimit: acct.plan === 'escort_1299' ? 60 : 0,
      voucherState: acct.plan === 'escort_1299' ? { status: 'available' } : null,
      deductionCredit: acct.plan === 'escort_1299' ? { status: 'available' } : null,
    }),
    diyWmLogo: () => '',
    diyContactCta: () => '',
    ba: () => '',
    Me: () => '',
  });
  const docsFnStart = navPages.indexOf('  function diyDocsPage(');
  const docsFnEnd = navPages.indexOf('  function diyAiPage(', docsFnStart);
  vm.runInContext(navPages.slice(docsFnStart, docsFnEnd), ctx);

  const freeDocsHtml = ctx.diyDocsPage({ id: 'a1', plan: 'free' });
  const escortDocsHtml = ctx.diyDocsPage({ id: 'a2', plan: 'escort_1299' });
  assert.ok(freeDocsHtml.includes('diy-promo'), 'free tier sees escort upgrade promo on docs page');
  assert.equal(escortDocsHtml.includes('diy-promo'), false, 'C-20: escort_1299 must NOT see upgrade promo on docs page');

  // Render onboarding Step 5 for escort_1299 vs free
  const obCtx = vm.createContext({
    e: '/logo.png',
    a: String,
    y: String,
    p: String,
    I: () => '',
    diyWmLogo: () => '',
    ea: { of: (t) => (t === 'apps' ? [{ id: 'app1', name: 'RCM', schoolId: 'rcm', deadline: '2027-10-01' }] : []), cfg: {} },
    diyTierQuotas: () => ({ free: 3, starter: 5, pro: 8, escort: 0 }),
    ca: () => [],
    ua: { openSchools: () => ['rcm'], school: () => true },
    diyNeedSchoolLoad: () => false,
    fa: () => [],
    mt: () => [],
    diyLangCheck: () => ({ status: 'unknown', text: '待核对' }),
    diyCandidateTasks: () => [],
    diyAppTasks: () => [],
    diySafeDate: (x) => x || '',
    diyPrimaryDeadline: () => ({ date: '2027-10-01', verified: true }),
    diyPlanMeta: (ent) => ({ name: ent.planEffective === 'escort_1299' ? '尊享护航版' : '免费体验版' }),
    ot: () => '钢琴',
    wa: () => '研究生',
  });
  vm.runInContext(navPages.slice(navPages.indexOf('  function diyHasVisibleText('), navPages.indexOf('  function ka()')), obCtx);
  const obFree5 = obCtx.diyOnboardingPage({ id: 'u1', name: '甲' }, { planEffective: 'free', schoolQuota: 3, aiFlashLimit: 2 }, { step: 5, appId: 'app1' });
  const obEscort5 = obCtx.diyOnboardingPage({ id: 'u2', name: '乙' }, { planEffective: 'escort_1299', allSchools: true, schoolQuota: 0, aiFlashLimit: 200 }, { step: 5, appId: 'app1' });
  assert.ok(obFree5.includes('查看完整会员方案（多校联申主推 ¥899）'), 'free user sees membership CTA in Step 5');
  assert.equal(obEscort5.includes('多校联申主推 ¥899'), false, 'C-08: escort_1299 user must not see upsell banner in Step 5');
  assert.ok(obEscort5.includes('查看我的尊享护航权益与导师 1v1 预约'), 'C-08: escort_1299 user sees escort权益 CTA in Step 5');
});

test('C-14, C-15, C-18, C-19 & V-02/V-05: paywall scenario routing, share card unified copy, essay modal & dead handler cleanup', async () => {
  const boot = await read('src/client/app/parts/40-diy-boot.js');

  // V-05: dead diy-shot handler removed
  assert.equal(boot.includes('"diy-shot"('), false, 'V-05: dead diy-shot handler must be removed');

  // C-14/C-15: behavioral test of diyOpenPaywall scenario selection, tier progression & rendered checklist
  assert.ok(boot.includes('window.FQ_DIY_PAYWALL ='), 'C-19: window.FQ_DIY_PAYWALL must be exposed for ai.js locked polish CTA');
  let lastModal = null;
  let curPlan = 'free';
  const pwCtx = vm.createContext({
    t: false,
    a: String,
    ha: () => ({ id: 'u1', plan: curPlan }),
    diyTierQuotas: () => ({ free: 3, starter: 5, pro: 8, escort: 0 }),
    diyEnt: () => ({ planEffective: curPlan }),
    diyPaywallState: {},
    diyPaywallAlias: { school: 'library_quota', report: 'clean_pdf', service: 'escort_voucher' },
    dt: () => null,
    Ys: [],
    diyShopBtn: () => '',
    diyWxCopyBtn: () => '',
    ba: () => '',
    Oe: (cfg) => { lastModal = cfg; },
    window: {},
  });
  const specStart = boot.indexOf('  function diyGetPaywallSpec(');
  const specEnd = boot.indexOf('  const Nn_front =', specStart);
  vm.runInContext(boot.slice(specStart, specEnd), pwCtx);

  // dual_platform on free -> starter_599 (C-14 P0 fix)
  curPlan = 'free';
  pwCtx.diyOpenPaywall('dual_platform');
  assert.ok(lastModal.body.includes('data-tier="starter_599" aria-pressed="true"'), 'C-14: dual_platform on free defaults to starter_599');
  assert.ok(lastModal.body.includes('diy-check'), 'C-15: paywall renders pts checklist');
  assert.ok(lastModal.body.includes('多通道截止防漏 · 高频刚需'), 'C-15: paywall renders scenario badge');
  assert.ok(lastModal.body.includes('免费体验版每校仅追踪 1 个主截止日'), 'C-15: paywall renders scenario pain copy');

  // dual_platform on starter_599 -> advances to pro_899
  curPlan = 'starter_599';
  pwCtx.diyOpenPaywall('dual_platform');
  assert.ok(lastModal.body.includes('data-tier="pro_899" aria-pressed="true"'), 'C-14: already-owned starter tier advances to pro_899');

  // escort_voucher on free -> escort_1299
  curPlan = 'free';
  pwCtx.diyOpenPaywall('escort_voucher');
  assert.ok(lastModal.body.includes('data-tier="escort_1299" aria-pressed="true"'), 'C-14: escort_voucher defaults to escort_1299');
  assert.ok(typeof pwCtx.window.FQ_DIY_PAYWALL === 'function', 'C-19: window.FQ_DIY_PAYWALL is callable');

  // C-18 & V-02: share card unified header & Canvas Path2D watermark
  assert.ok(boot.includes('FANTASME APPLICATION CENTER · 选校打卡'), 'C-18: share card header locked verbatim');
  assert.ok(boot.includes('new Path2D("M22 92C26 56'), 'V-02: Canvas PNG export must draw dual-ribbon Path2D watermark');
  assert.ok(boot.includes('roundRect'), 'V-02: Canvas PNG export must draw rounded pill rows');

  // C-19: essay modal differentiates polish vs syntax check
  assert.ok(boot.includes('i.hasEssayVersions ? "文书写作与逐句润色 · " : "文书写作与语法检查 · "'), 'C-19: essay modal title must reflect tier');
  assert.equal(boot.includes('AI 智能润色'), false, 'C-19: remove blanket AI 智能润色 claim');
});

test('C-16, C-17, C-19, C-21, C-22 & V-07: reqdb blur placeholders, ai.js polish lock + quota wording, report logo, zero dev jargon', async () => {
  const reqdb = await read('src/client/app/parts/38-reqdb-studio.js');
  const aiJs = await read('public/apply/app/ai.js');
  const serverAi = await read('src/server/ai.js');
  const actions = await read('src/client/app/parts/20-actions.js');
  const apiRender = await read('src/client/app/parts/10-api-render.js');
  const serverDiy = await read('src/server/parts/30-diy.js');

  // C-16 & C-17
  assert.ok(reqdb.includes('完整曲目单、语言分数线与截止日，解锁后立即可查'), 'C-16 non-defensive matrix lock bar');
  assert.ok(reqdb.includes('function fqReqLockedBlurCopy('), 'C-17 dynamic major-aware blur placeholder helper');
  assert.equal(reqdb.includes('该院校尚未解锁，正文与曲目已按权限保护'), false, 'C-16 remove defensive compliance copy');

  // C-19 & C-21 in ai.js
  assert.ok(aiJs.includes('逐句润色 🔒'), 'C-19 locked polish button in ai.js');
  assert.ok(aiJs.includes("window.FQ_DIY_PAYWALL('essay_versions')"), 'C-19 locked polish triggers paywall');
  assert.ok(aiJs.includes('体验额度：避坑检查'), 'C-21 free tier quota wording');
  assert.ok(aiJs.includes('本周期额度：常规'), 'C-21 paid tier quota wording');
  assert.equal(aiJs.includes('年度额度'), false, 'C-21 remove 年度额度 mismatch');
  assert.equal(aiJs.includes('会员中心'), false, 'C-21 unify 会员与兑换码 in ai.js');

  // C-21 in server/ai.js
  assert.ok(serverAi.includes('会员与兑换码'), 'C-21 server ai.js nav name');
  assert.ok(serverAi.includes('¥1,299'), 'C-21 formatted ¥1,299');
  assert.ok(serverAi.includes('正在申请音乐学院的学生本人'), 'C-21 DIY essay prompt audience');

  // V-07 formal report logo & C-22 unified English subtitle + no dev jargon
  assert.ok(actions.includes('<img src="/logo.png" alt="Fantasme"'), 'V-07 formal student report includes Fantasme logo');
  assert.equal(actions.includes('Admissions Workspace'), false, 'C-22 no Admissions Workspace in 20-actions.js');
  assert.equal(actions.includes('阶段一'), false, 'C-22 no 阶段一 dev jargon in 20-actions.js');
  assert.equal(apiRender.includes('阶段二'), false, 'C-22 no 阶段二 dev jargon in 10-api-render.js');
  assert.equal(serverDiy.includes('\\u82F1\\u7F8E'), false, 'C-22 server default serviceTitle updated to global scope');
});
