import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const read = rel => fs.readFileSync(path.join(ROOT, rel), "utf8");

function createStudioSandbox({ role = "supervisor", studentId = "stu-1", appliedSchoolIds = ["rcm"], diyOpenIds = ["rcm"], diyQuota = 3, diyAll = false, isServer = false } = {}) {
  const studioCode = read("src/client/app/parts/38-reqdb-studio.js");
  const reqdbFixture = {
    taxonomy: {
      version: 3,
      countries: [
        { id: "UK", zh: "英国", en: "United Kingdom" },
        { id: "US", zh: "美国", en: "United States" }
      ],
      levels: [
        { id: "UG", zh: "本科", en: "Undergraduate" },
        { id: "PG", zh: "研究生", en: "Postgraduate" }
      ],
      groups: [
        { id: "classical", zh: "古典" },
        { id: "pop", zh: "流行与现代" }
      ],
      majors: [
        { id: "piano", zh: "钢琴", en: "Piano", group: "classical" },
        { id: "popvocal", zh: "流行演唱", en: "Pop Voice", group: "pop" }
      ],
      cats: [
        { id: "academic", zh: "学术", en: "Academic" },
        { id: "english", zh: "语言", en: "English Language" },
        { id: "audition", zh: "考试 / 面试", en: "Audition" }
      ],
      stages: [
        { id: "all", zh: "各轮通用", en: "All rounds" },
        { id: "pre", zh: "第一轮 · 预审", en: "Pre-screening" },
        { id: "live", zh: "现场考试 / 面试", en: "Live audition" }
      ],
      platforms: []
    },
    schools: [
      {
        id: "rcm",
        order: 1,
        country: "UK",
        abbr: "RCM",
        zh: "皇家音乐学院",
        en: "Royal College of Music",
        city_zh: "伦敦",
        city_en: "London",
        web: "https://www.rcm.ac.uk",
        system: "UCAS Conservatoires",
        verified: "2026-10-01",
        logo: "/school-logos/rcm.webp",
        offers: { UG: ["piano"], PG: ["piano"] },
        related: { UG: [], PG: [] },
        notOffered: {},
        deadlines: [{ k: ["app", "pre"], lv: "UG", mj: ["*"], d: "2026-10-01", p: "UCAS 主截止" }],
        portals: [{ id: "p1", platform: "ucas_conservatoires", label: "UCAS", role: "primary", levels: ["UG", "PG"], url: "https://www.ucas.com/conservatoires", code: "R56" }],
        portalCount: 1,
        recordCount: 2
      },
      {
        id: "ram",
        order: 2,
        country: "UK",
        abbr: "RAM",
        zh: "英国皇家音乐学院",
        en: "Royal Academy of Music",
        city_zh: "伦敦",
        city_en: "London",
        web: "https://www.ram.ac.uk",
        system: "UCAS Conservatoires",
        verified: "2026-10-01",
        logo: "/school-logos/ram.webp",
        offers: { UG: ["piano"], PG: ["piano"] },
        related: { UG: [], PG: [] },
        notOffered: {},
        deadlines: [{ k: "app", lv: "UG", mj: ["*"], d: "2026-10-02", p: "RAM SECRET DEADLINE" }],
        portals: [{ id: "p2", platform: "ucas_conservatoires", label: "RAM Secret Portal", role: "primary", levels: ["UG", "PG"], url: "https://secret.ram.ac.uk/apply", code: "RAM99" }],
        portalCount: 1,
        recordCount: 1
      }
    ],
    records: [
      {
        id: "rcm-ug-aud-1",
        school: "rcm",
        country: "UK",
        level: "UG",
        majors: ["piano"],
        cat: "audition",
        order: 1,
        prog: "BMus Piano",
        zh: "## 曲目要求\n- 巴赫前奏曲与赋格\n- **古典奏鸣曲**",
        en: "Two contrasting pieces",
        enType: "original",
        src: ["https://www.rcm.ac.uk/apply", "javascript:alert(1)"],
        verified: "2026-10-01",
        note: "INTERNAL_ADVISOR_NOTE_RCM_SECRET",
        updatedBy: "u-sup",
        stages: [
          { k: "pre", t: "预审录像", zh: "上传两首对比作品", en: "Upload two pieces", enType: "summary" }
        ]
      },
      {
        id: "rcm-ug-eng-1",
        school: "rcm",
        country: "UK",
        level: "UG",
        majors: ["*"],
        cat: "english",
        order: 2,
        prog: "BMus",
        zh: "雅思总分 5.5，单项 5.5",
        en: "IELTS 5.5 overall, 5.5 each",
        enType: "original",
        src: ["https://www.rcm.ac.uk/english"],
        verified: "2026-10-01",
        ielts: [{ p: "BMus", pen: "BMus", o: "5.5", m: "5.5" }]
      },
      {
        id: "ram-ug-aud-1",
        school: "ram",
        country: "UK",
        level: "UG",
        majors: ["piano"],
        cat: "audition",
        order: 1,
        prog: "BMus RAM",
        zh: "RAM_LOCKED_SECRET_REPERTOIRE_DATA",
        en: "RAM_LOCKED_SECRET_ENGLISH",
        enType: "original",
        src: ["https://www.ram.ac.uk/secret-audition"],
        verified: "2026-10-01",
        note: "INTERNAL_ADVISOR_NOTE_RAM_SECRET"
      }
    ]
  };

  const fetchedPaths = [];
  const escapeHtml = s => String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const validHttp = u => {
    const str = String(u || "").trim();
    try {
      const parsed = new URL(str);
      return parsed.protocol === "https:" || parsed.protocol === "http:" ? str : "";
    } catch {
      return "";
    }
  };
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    URL,
    CSS: { escape: s => String(s) },
    localStorage: { getItem: () => null, setItem: () => {} },
    t: isServer,
    Zs: isServer,
    e: "/logo.png",
    a: escapeHtml,
    S: validHttp,
    fqValidHttpUrl: validHttp,
    fqSchoolLogo: (sch, sz = 40, cls = "") => `<span class="fq-sch-logo fq-sch-logo-${sz}${cls ? " " + cls : ""}" data-logo-id="${sch?.id || ""}">${sch?.abbr || ""}</span>`,
    fqPortalStripHtml: (sch) => (sch?.portals || []).length ? `<div class="fq-portal-strip" data-portals-for="${sch.id}">${sch.portals.map(p => `<a href="${p.url}">${p.label}</a>`).join("")}</div>` : "",
    st: { reqdb: structuredClone(reqdbFixture) },
    ea: { reqdb: structuredClone(reqdbFixture) },
    it: () => sandbox.st.reqdb,
    ca: () => sandbox.st.reqdb.schools,
    dt: id => sandbox.st.reqdb.schools.find(s => s.id === id) || null,
    ae: () => ({ id: "u-1", role, name: "测试账号", studentId }),
    de: () => role === "supervisor",
    ne: () => role === "advisor",
    le: () => role === "student",
    oe: () => role === "writer",
    re: () => ["supervisor", "advisor", "writer"].includes(role),
    bt: {
      appsOf: sid => sid === studentId ? appliedSchoolIds.map((schoolId, i) => ({ id: "app-" + i, studentId, schoolId })) : [],
      student: sid => sid === studentId ? { id: sid, level: "UG", majorId: "piano" } : null
    },
    ua: {
      school: (_acct, sid) => diyAll || diyOpenIds.includes(sid)
    },
    diyEnt: () => ({
      schoolQuota: diyQuota,
      unlockedSchoolIds: diyOpenIds,
      readOnly: false,
      allSchools: diyAll
    }),
    diyNextQuotaHint: () => ({ tier: "starter_599", btn: "升级启航版解锁 5 所", desc: "升级可解锁更多名校" }),
    diyWatermarks: new Map(),
    diyLoadedSchools: new Set(),
    diyMaskPhone: () => "138****0000",
    ye: { loaded: new Set() },
    Ae: () => {},
    ge: {
      async call(method, ep) {
        fetchedPaths.push(`${method} ${ep}`);
        if (ep.startsWith("/diy/reqdb/query")) return { ok: true, records: reqdbFixture.records.filter(r => diyAll || diyOpenIds.includes(r.school)) };
        if (ep.startsWith("/reqdb/query")) return { ok: true, head: reqdbFixture, records: reqdbFixture.records };
        const err = new Error("not found");
        err.status = 404;
        throw err;
      }
    }
  };
  vm.createContext(sandbox);
  vm.runInContext(
    `${studioCode}\nthis.__exports = { fqReqdbStudioPage, fqReqState, fqReqRich, fqReqPerms, fqReqInvalidateCache, fqReqLoadData, fqReqRndVar, fqReqTax, fqReqMergeHead, fqReqTopbarActionsHTML, fqReqTopbarStatusHTML, fqReqOnRouteLeave, fqReqBuildView, fqReqExpModel, fqReqExpMeta };`,
    sandbox
  );
  return { ...sandbox.__exports, sandbox, fetchedPaths };
}

test("unified reqdb assets, local vendors, scoped CSS, and strict CSP hygiene", () => {
  const studioSrc = read("src/client/app/parts/38-reqdb-studio.js");
  const appJs = read("public/apply/app/app.js");
  const reqdbCss = read("public/apply/app/reqdb.css");
  const indexHtml = read("public/apply/app/index.html");

  for (const sym of [
    "fqReqdbStudioPage",
    "fqReqLoadData",
    "fqReqInvalidateCache",
    "fqReqOpenExportDlg",
    "fqReqOpenRecEditor",
    "fqReqOpenSchoolEditor",
    "fqReqOpenDataDlg"
  ]) {
    assert.ok(appJs.includes(sym), `built app.js should contain ${sym}`);
  }

  // Zero inline event handlers (strict script-src 'self')
  assert.equal(/<[a-z][^>]*\bon(click|error|change|input|load)\s*=/i.test(studioSrc), false, "38-reqdb-studio.js must have zero inline HTML event handlers");
  assert.equal(/<[a-z][^>]*\bonerror\s*=/i.test(appJs), false, "built app.js must have zero inline onerror handlers");

  // Zero external CDN URLs in studio, reqdb.css, or index.html
  for (const [label, content] of [["38-reqdb-studio.js", studioSrc], ["reqdb.css", reqdbCss], ["index.html", indexHtml]]) {
    assert.equal(/https?:\/\/(cdnjs|cdn\.jsdelivr|unpkg|fonts\.googleapis)/i.test(content), false, `${label} must not reference external CDNs`);
  }

  // Local vendor libraries exist and are non-empty
  for (const vendor of ["exceljs.min.js", "jspdf.umd.min.js", "html2canvas.min.js"]) {
    const stat = fs.statSync(path.join(ROOT, "public/apply/app/vendor", vendor));
    assert.ok(stat.size > 50_000, `vendor/${vendor} should exist and be non-empty`);
  }

  // index.html loads scoped reqdb.css
  assert.match(indexHtml, /\/app\/reqdb\.css\?v=\d{8}-[a-z0-9-]+/, "index.html should load reqdb.css");

  // reqdb.css uses scoped .fqreq-root selectors and does not declare bare global .shell/.main/.row/.btn rules
  assert.ok(reqdbCss.includes(".fqreq-root"), "reqdb.css should scope styles under .fqreq-root");
  assert.equal(/^\.(shell|main|row|btn)\s*\{/m.test(reqdbCss), false, "reqdb.css must not declare unscoped global .shell/.main/.row/.btn rules");
});

test("role isolation: supervisor vs advisor vs writer in staff mode", () => {
  // 1. Supervisor: edit starts OFF by default on first entry; topbar actions hold edit-toggle & open-data (zero duplicate .fqreq-top)
  const sup = createStudioSandbox({ role: "supervisor" });
  const supInitHtml = sup.fqReqdbStudioPage({ mode: "staff" });
  const supTopActions = sup.fqReqTopbarActionsHTML("staff");
  assert.equal(supInitHtml.includes("fqreq-top"), false, "studio page must NOT render duplicate second header (.fqreq-top)");
  assert.ok(supTopActions.includes('data-fqreq="edit-toggle"'), "supervisor topbar sees edit mode toggle");
  assert.ok(supTopActions.includes('data-fqreq="open-data"'), "supervisor topbar sees data management");
  assert.ok(supInitHtml.includes('data-fqreq="open-export"'), "supervisor sees student export button");
  assert.equal(supInitHtml.includes('data-fqreq="edit-school"'), false, "edit controls stay hidden until edit mode toggled ON");

  sup.fqReqState.edit = true;
  const supHtml = sup.fqReqdbStudioPage({ mode: "staff" });
  assert.ok(supHtml.includes('data-fqreq="edit-school"'), "supervisor sees edit school button in edit mode");
  assert.ok(supHtml.includes('data-act="reqdb-school-edit"'), "supervisor sees Logo·Portal button in edit mode");
  assert.ok(supHtml.includes('data-fqreq="add-rec"'), "supervisor sees add record button in edit mode");
  assert.ok(supHtml.includes('data-fqreq="edit-rec"'), "supervisor sees edit record button in edit mode");
  assert.ok(supHtml.includes("INTERNAL_ADVISOR_NOTE_RCM_SECRET"), "supervisor sees advisor note");
  assert.ok(supHtml.includes('data-logo-id="rcm"'), "school logo rendered for RCM");
  assert.ok(supHtml.includes('data-logo-id="ram"'), "school logo rendered for RAM");

  // 2. Advisor: export + notes, ZERO edit mode / data management even if state.edit tampered
  const adv = createStudioSandbox({ role: "advisor" });
  adv.fqReqdbStudioPage({ mode: "staff" });
  adv.fqReqState.edit = true;
  const advHtml = adv.fqReqdbStudioPage({ mode: "staff" });
  const advTopActions = adv.fqReqTopbarActionsHTML("staff");
  assert.equal(advTopActions, "", "advisor topbar actions must be empty");
  assert.equal(advHtml.includes('data-fqreq="edit-toggle"'), false, "advisor must NOT see edit toggle");
  assert.equal(advHtml.includes('data-fqreq="open-data"'), false, "advisor must NOT see data management");
  assert.equal(advHtml.includes('data-fqreq="edit-school"'), false, "advisor must NOT see edit school button");
  assert.equal(advHtml.includes('data-fqreq="add-rec"'), false, "advisor must NOT see add rec button");
  assert.ok(advHtml.includes('data-fqreq="open-export"'), "advisor sees export button");
  assert.ok(advHtml.includes("INTERNAL_ADVISOR_NOTE_RCM_SECRET"), "advisor sees internal note");

  // 3. Writer: read-only + notes, ZERO edit and ZERO export
  const wri = createStudioSandbox({ role: "writer" });
  const wriHtml = wri.fqReqdbStudioPage({ mode: "staff" });
  assert.equal(wri.fqReqTopbarActionsHTML("staff"), "", "writer topbar actions must be empty");
  assert.equal(wriHtml.includes('data-fqreq="edit-toggle"'), false, "writer must NOT see edit toggle");
  assert.equal(wriHtml.includes('data-fqreq="open-export"'), false, "writer must NOT see export button");
  assert.equal(wriHtml.includes('data-fqreq="sel-rec"'), false, "writer must NOT see export checkboxes");
  assert.ok(wriHtml.includes("INTERNAL_ADVISOR_NOTE_RCM_SECRET"), "writer sees internal note");
});

test("DIY server fallback NEVER fetches locked school endpoints", async () => {
  const diy = createStudioSandbox({ role: "diy", diyOpenIds: ["rcm"], diyQuota: 3, isServer: true });
  // Simulate 404 on /diy/reqdb/query so fallback per-school loader executes
  diy.sandbox.ge.call = async (method, ep) => {
    diy.fetchedPaths.push(`${method} ${ep}`);
    if (ep.startsWith("/diy/reqdb/query")) {
      const err = new Error("not found");
      err.status = 404;
      throw err;
    }
    if (ep === "/diy/reqdb/school/rcm") return { records: [] };
    throw new Error("Unexpected fetch: " + ep);
  };
  await diy.fqReqLoadData("diy", { id: "diy-1" }, "UK", { force: true });
  assert.ok(diy.fetchedPaths.includes("GET /diy/reqdb/school/rcm"), "fallback fetches unlocked RCM");
  assert.equal(diy.fetchedPaths.some(p => p.includes("/school/ram")), false, "fallback must NEVER fetch locked RAM");
});

test("role isolation: formal student sees ONLY applied schools with ZERO export, edit, or internal notes", () => {
  const stu = createStudioSandbox({ role: "student", appliedSchoolIds: ["rcm"] });
  const html = stu.fqReqdbStudioPage({ mode: "student" });
  assert.ok(html.includes('data-logo-id="rcm"'), "student sees applied school RCM logo");
  assert.ok(html.includes("巴赫前奏曲与赋格"), "student sees applied school RCM requirements");
  assert.ok(html.includes('data-portals-for="rcm"'), "student sees applied school portals");

  assert.equal(html.includes('data-logo-id="ram"'), false, "student must NOT see unapplied school RAM");
  assert.equal(html.includes("RAM_LOCKED_SECRET_REPERTOIRE_DATA"), false, "student must NOT see unapplied school data");
  assert.equal(html.includes("INTERNAL_ADVISOR_NOTE_RCM_SECRET"), false, "student must NOT see internal advisor notes");
  assert.equal(html.includes('data-fqreq="open-export"'), false, "student must NOT see export button");
  assert.equal(html.includes('data-fqreq="sel-rec"'), false, "student must NOT see export checkboxes");
  assert.equal(html.includes('data-fqreq="edit-toggle"'), false, "student must NOT see edit toggle");
  assert.equal(html.includes('data-fqreq="open-data"'), false, "student must NOT see data management");
});

test("role isolation: DIY student sees unlocked details + frosted-glass locked schools with ZERO leaked data or export", () => {
  const diy = createStudioSandbox({ role: "diy", diyOpenIds: ["rcm"], diyQuota: 3 });
  const acct = { id: "diy-1", level: "UG", majorId: "piano" };
  const listHtml = diy.fqReqdbStudioPage({ mode: "diy", account: acct });

  // Unlocked school RCM rendered cleanly without internal notes
  assert.ok(listHtml.includes('data-logo-id="rcm"'), "DIY sees unlocked RCM logo");
  assert.ok(listHtml.includes("巴赫前奏曲与赋格"), "DIY sees unlocked RCM requirements");
  assert.ok(listHtml.includes('data-portals-for="rcm"'), "DIY sees unlocked RCM portals");
  assert.equal(listHtml.includes("INTERNAL_ADVISOR_NOTE_RCM_SECRET"), false, "DIY must NOT see internal notes");

  // Locked school RAM shows logo + blurred cover + unlock CTA, ZERO actual data/portals/deadlines
  assert.ok(listHtml.includes('data-logo-id="ram"'), "DIY sees locked RAM logo");
  assert.ok(listHtml.includes("fqreq-sch is-locked"), "DIY renders locked school card");
  assert.ok(listHtml.includes("diy-cover") && listHtml.includes("diy-blur"), "DIY renders frosted-glass blur mask");
  assert.ok(listHtml.includes('data-act="diy-unlock-school" data-school="ram"'), "DIY renders unlock CTA for locked RAM");
  assert.equal(listHtml.includes("RAM_LOCKED_SECRET_REPERTOIRE_DATA"), false, "DIY must NOT render locked RAM requirements");
  assert.equal(listHtml.includes("RAM_LOCKED_SECRET_ENGLISH"), false, "DIY must NOT render locked RAM English text");
  assert.equal(listHtml.includes("https://secret.ram.ac.uk/apply"), false, "DIY must NOT render locked RAM portal URL");
  assert.equal(listHtml.includes("RAM SECRET DEADLINE"), false, "DIY must NOT render locked RAM deadline");
  assert.equal(listHtml.includes('data-fqreq="open-export"'), false, "DIY must NOT see export button");
  assert.equal(listHtml.includes('data-fqreq="edit-toggle"'), false, "DIY must NOT see edit toggle");

  // Compare matrix view keeps locked RAM blurred with zero data
  diy.fqReqState.ui.view = "mx";
  const mxHtml = diy.fqReqdbStudioPage({ mode: "diy", account: acct });
  assert.ok(mxHtml.includes("fqreq-mx-locked"), "matrix view renders locked blur cell for RAM");
  assert.equal(mxHtml.includes("RAM_LOCKED_SECRET_REPERTOIRE_DATA"), false, "matrix view must NOT leak locked RAM data");

  // Summary view excludes locked RAM from IELTS & deadlines tables
  diy.fqReqState.ui.view = "sum";
  const sumHtml = diy.fqReqdbStudioPage({ mode: "diy", account: acct });
  assert.ok(sumHtml.includes("UCAS 主截止"), "summary view includes unlocked RCM deadline");
  assert.equal(sumHtml.includes("RAM SECRET DEADLINE"), false, "summary view must NOT leak locked RAM deadline");
});

test("XSS escaping in Markdown/search highlight, round CSS-var allowlist, and javascript: URL rejection", () => {
  const sup = createStudioSandbox({ role: "supervisor" });
  const xssHtml = sup.fqReqRich("## <script>alert(1)</script>\n- **<img src=x onerror=alert(1)>** test", "<img");
  assert.equal(xssHtml.includes("<script>"), false, "script tag must be escaped");
  assert.equal(xssHtml.includes("<img"), false, "img tag must be escaped");
  assert.ok(xssHtml.includes("&lt;script&gt;"), "escaped script text preserved");
  assert.ok(xssHtml.includes("<mark>&lt;img</mark>"), "search highlight wraps escaped entity safely");

  // Entity preservation when searching "amp"
  const entityHtml = sup.fqReqRich("R&B & Pop amp test", "amp");
  assert.ok(entityHtml.includes("R&amp;B"), "HTML entity &amp; must not be broken by search highlight");
  assert.ok(entityHtml.includes("<mark>amp</mark>"), "plain word amp is still highlighted");

  // Round CSS variable key allowlist prevents style attribute breakout
  assert.equal(sup.fqReqRndVar({ k: 'pre"><img src=x onerror=alert(1)>' }), "var(--r-all, var(--fq-accent))");
  assert.equal(sup.fqReqRndVar({ k: "pre" }), "var(--r-pre, var(--fq-accent))");

  const pageHtml = sup.fqReqdbStudioPage({ mode: "staff" });
  assert.equal(pageHtml.includes("javascript:alert(1)"), false, "javascript: source link must be stripped");
  assert.ok(pageHtml.includes('href="https://www.rcm.ac.uk/apply"'), "valid https source link preserved");
});

test("fqReqTax preserves version metadata and fqReqMergeHead preserves other countries on country-scoped query", () => {
  const sup = createStudioSandbox({ role: "supervisor" });
  assert.equal(sup.fqReqTax().version, 3, "fqReqTax must preserve taxonomy.version");

  // Seed US school alongside UK schools
  sup.sandbox.st.reqdb.schools.push({ id: "juilliard", country: "US", abbr: "Juilliard", zh: "茱莉亚学院", en: "The Juilliard School" });
  // Simulate a country-filtered head response returning only UK schools
  sup.fqReqMergeHead("staff", {
    taxonomy: sup.sandbox.st.reqdb.taxonomy,
    schools: [{ id: "rcm", country: "UK", abbr: "RCM", zh: "皇家音乐学院（更新）", en: "Royal College of Music" }]
  }, { country: "UK" });
  const ids = sup.sandbox.st.reqdb.schools.map(s => s.id);
  assert.ok(ids.includes("juilliard"), "country-scoped merge must preserve US school");
  assert.ok(ids.includes("rcm"), "country-scoped merge must include updated UK school");
});

test("sidebar, routes, student home, internal app requirements, and DIY cache sync are wired", () => {
  const actionsJs = read("src/client/app/parts/20-actions.js");
  const apiRenderJs = read("src/client/app/parts/10-api-render.js");
  const navPagesJs = read("src/client/app/parts/30-nav-pages.js");
  const diyBootJs = read("src/client/app/parts/40-diy-boot.js");

  // Sidebar item in Fs() for student, writer, advisor/supervisor
  assert.ok((actionsJs.match(/\["library", "book", "院校要求库"\]/g) || []).length >= 3, "Fs() should add 院校要求库 for student, writer, and advisor/supervisor");
  assert.ok(actionsJs.includes('case "library":'), "Vs() should handle #/library route");
  assert.ok(actionsJs.includes('["home", "library", "intake", "fees", "doc"]'), "formal student breadcrumb allowlist should include library");
  assert.ok(actionsJs.includes("#/library/${a(d.id)}"), "internal #/app/:id/requirements should link to full library");

  // Formal student home link + audit labels
  assert.ok(apiRenderJs.includes("#/library/${a(t.schoolId)}"), "formal student home card should link to #/library/:schoolId");
  assert.ok(apiRenderJs.includes('"reqdb-import-merge"'), "audit labels should include reqdb-import-merge");

  // DIY library page delegates to unified studio
  assert.ok(navPagesJs.includes('fqReqdbStudioPage({ mode: "diy", account: t, schoolId: e || "" })'), "diyLibraryPage should delegate to fqReqdbStudioPage");

  // DIY unlock invalidates studio cache
  assert.ok((diyBootJs.match(/fqReqInvalidateCache\(\)/g) || []).length >= 4, "diy-unlock-school and onboarding unlock should invalidate studio cache");
});

test("export notes defaults to false without persisting to localStorage and boolean notOffered returns empty note", () => {
  const studioSrc = read("src/client/app/parts/38-reqdb-studio.js");
  assert.ok(studioSrc.includes('fqReqLsGet(FQREQ_LS_EXP) || {}, { notes: false }'), "exp.notes must be forced false on load");
  assert.ok(studioSrc.includes('const { notes: _omitNotes, ...safeExp } = fqReqState.exp;'), "fqReqSaveExp must strip notes before saving");
  assert.ok(studioSrc.includes('fqReqState.exp.notes = false;'), "fqReqOpenExportDlg must reset notes to false");

  const adv = createStudioSandbox({ role: "advisor" });
  assert.equal(adv.fqReqState.exp.notes, false);
  const note = adv.sandbox.fqReqNoteOf
    ? adv.sandbox.fqReqNoteOf({ notOffered: { "UG:piano": true } }, "UG", "piano")
    : vm.runInContext('fqReqNoteOf({ notOffered: { "UG:piano": true } }, "UG", "piano")', adv.sandbox);
  assert.equal(note, "", "boolean notOffered flag must not render as 'true'");
});

test("fqReqdbRunChunkedImport auto-chunks by school count & 1.2MB budget, supports multi-file merge, safe replace pruneMissingExcept, progress & error recovery", async () => {
  const studioSrc = read("src/client/app/parts/38-reqdb-studio.js");
  const actionsSrc = read("src/client/app/parts/20-actions.js");
  assert.ok(studioSrc.includes('id="fqreqImportFile" accept=".json,application/json" multiple'), "studio import input must support multiple files");
  assert.ok(actionsSrc.includes("fqReqdbRunChunkedImport"), "settings/reqdb must share fqReqdbRunChunkedImport");
  assert.ok(studioSrc.includes("fqreqDataExportCompact"), "Data Management modal must offer compact JSON export");
  assert.ok(studioSrc.includes("D1 索引水位"), "Data Management modal must show D1 capacity watermark");

  const makeSchool = (idx, recCount = 2, pad = 0) => ({
    school: { id: `sch-${idx}`, country: "UK", abbr: `S${idx}`, zh: `院校${idx}`, en: `School ${idx}` },
    records: Array.from({ length: recCount }, (_, r) => ({
      id: `sch-${idx}-r-${r}`,
      school: `sch-${idx}`,
      country: "UK",
      cat: "academic",
      level: "UG",
      majors: ["piano"],
      zh: `要求内容 ${idx}-${r}` + (pad ? "x".repeat(pad) : ""),
      en: `Req ${idx}-${r}`
    }))
  });

  // 1. 25 schools -> 3 batches (10 + 10 + 5) in merge mode with progress callbacks
  const sup = createStudioSandbox({ role: "supervisor", isServer: true });
  const calls = [];
  sup.sandbox.ge.call = async (method, ep, body) => {
    calls.push({ method, ep, body });
    return {
      ok: true,
      head: { taxonomy: body.data.taxonomy, schools: body.data.schools },
      counts: { schools: body.data.schools.length, records: body.data.records.length },
      metrics: { headBytes: 256000, headLimitBytes: 2097152, maxSchoolBytes: 64000 }
    };
  };
  const items25 = Array.from({ length: 25 }, (_, i) => makeSchool(i + 1));
  const bundle25 = {
    format: "fantasme-reqdb",
    version: 3,
    taxonomy: sup.sandbox.st.reqdb.taxonomy,
    schools: items25.map(x => x.school),
    records: items25.flatMap(x => x.records)
  };
  const progEvents = [];
  const mergeRes = await vm.runInContext("fqReqdbRunChunkedImport", sup.sandbox)([bundle25], "merge", p => progEvents.push(p));
  assert.equal(mergeRes.batches, 3);
  assert.equal(calls.length, 3);
  assert.deepEqual(calls.map(c => c.body.data.schools.length), [10, 10, 5]);
  assert.ok(calls.every(c => c.method === "POST" && c.ep === "/reqdb/import" && c.body.mode === "merge"));
  assert.ok(calls.every(c => c.body.pruneMissingExcept === undefined), "merge mode must never send pruneMissingExcept");
  assert.ok(progEvents.some(e => /正在导入第 2 \/ 3 批/.test(e.message)), "progress message should include batch index");
  assert.equal(progEvents[progEvents.length - 1].pct, 100);

  // 2. Multi-file replace mode -> ALL batches use merge + replaceSchoolRecords, ONLY final batch sends pruneMissingExcept with all IDs
  calls.length = 0;
  const shardA = { format: "fantasme-reqdb", taxonomy: sup.sandbox.st.reqdb.taxonomy, schools: items25.slice(0, 6).map(x => x.school), records: items25.slice(0, 6).flatMap(x => x.records) };
  const shardB = { format: "fantasme-reqdb", taxonomy: sup.sandbox.st.reqdb.taxonomy, schools: items25.slice(6, 13).map(x => x.school), records: items25.slice(6, 13).flatMap(x => x.records) };
  const repRes = await vm.runInContext("fqReqdbRunChunkedImport", sup.sandbox)([shardA, shardB], "replace");
  assert.equal(repRes.batches, 2);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].body.mode, "merge");
  assert.equal(calls[0].body.replaceSchoolRecords, true);
  assert.equal(calls[0].body.pruneMissingExcept, undefined, "non-final batch must NOT prune");
  assert.equal(calls[1].body.mode, "merge");
  assert.equal(calls[1].body.replaceSchoolRecords, true);
  assert.deepEqual(Array.from(calls[1].body.pruneMissingExcept), items25.slice(0, 13).map(x => x.school.id), "final batch must send full incoming ID whitelist");

  // 3. Volume-based chunking (<= 1.2 MB): 3 heavy schools (~500 KB each) split into >= 2 batches even though count < 10
  calls.length = 0;
  const heavy3 = Array.from({ length: 3 }, (_, i) => makeSchool(100 + i, 5, 100000));
  const heavyBundle = { format: "fantasme-reqdb", taxonomy: sup.sandbox.st.reqdb.taxonomy, schools: heavy3.map(x => x.school), records: heavy3.flatMap(x => x.records) };
  const heavyRes = await vm.runInContext("fqReqdbRunChunkedImport", sup.sandbox)([heavyBundle], "merge");
  assert.ok(heavyRes.batches >= 2, `expected >=2 batches for 1.5MB payload, got ${heavyRes.batches}`);

  // 4. Mid-flight failure on batch 2 preserves completed progress info and reassures live DB untouched
  let attempt = 0;
  sup.sandbox.ge.call = async (method, ep, body) => {
    attempt++;
    if (attempt === 2) throw new Error("网络波动");
    return { ok: true, head: { taxonomy: body.data.taxonomy, schools: body.data.schools }, counts: { schools: body.data.schools.length, records: body.data.records.length } };
  };
  await assert.rejects(
    () => vm.runInContext("fqReqdbRunChunkedImport", sup.sandbox)([bundle25], "replace"),
    err => err.completedBatches === 1 && err.doneSchools === 10 && /第 2 \/ 3 批导入失败/.test(err.message) && /线上库未被清空/.test(err.message)
  );
});

test("UI overhaul regressions: single topbar, container queries, auto-refresh modal guard, DIY unoffered filter, bilingual matrix, and route leave cleanup", () => {
  const actionsJs = read("src/client/app/parts/20-actions.js");
  const apiRenderJs = read("src/client/app/parts/10-api-render.js");
  const navPagesJs = read("src/client/app/parts/30-nav-pages.js");
  const reqdbCss = read("public/apply/app/reqdb.css");

  // P0-1: Single merged topbar (staff & DIY), no global-search on #/library, dynamic --fq-shell-top sync
  assert.ok(actionsJs.includes('id="fqreqTopStatus"') && actionsJs.includes('id="fqreqTopActions"'), "staff topbar mounts merged status and supervisor actions");
  assert.ok(actionsJs.includes("fqReqSyncTopOffset"), "staff topbar syncs --fq-shell-top");
  assert.ok(navPagesJs.includes('id="fqreqTopStatus"') && navPagesJs.includes("sidebar-backdrop"), "DIY topbar mounts merged status and sidebar backdrop");
  assert.ok(navPagesJs.includes("fqReqOnRouteLeave"), "hashchange invokes fqReqOnRouteLeave");
  assert.equal(reqdbCss.includes(".fqreq-top {"), false, "reqdb.css must not keep removed .fqreq-top header styles");

  // P0-2 & P0-3: Container queries + full specificity override for lang-zh / lang-en / no-cb
  assert.ok(reqdbCss.includes("container-name: fqreq-main;"), "reqdb.css enables container query on .fqreq-main");
  assert.ok(reqdbCss.includes("@container fqreq-main (max-width: 920px)"), "reqdb.css uses @container for row layout");
  assert.ok(reqdbCss.includes("@container fqreq-main (max-width: 680px)"), "reqdb.css uses @container for single-column mobile layout");
  const narrowBlock = reqdbCss.slice(reqdbCss.indexOf("@container fqreq-main (max-width: 680px)"));
  assert.ok(narrowBlock.includes(".fqreq-row.no-cb.lang-zh .fqreq-stg-wrap"), "reqdb.css overrides .no-cb.lang-zh specificity on narrow containers");

  // P0-4: Background auto-refresh must NOT destroy open #fqreqDlgRoot modal
  assert.ok(apiRenderJs.includes('document.getElementById("fqreqDlgRoot")?.innerHTML'), "we() must skip rerender while #fqreqDlgRoot modal is open");

  // P0-6: DIY unoffered locked school is hidden when showNone is false and flagged when showNone is true
  const diy = createStudioSandbox({ role: "diy", diyOpenIds: ["rcm"], diyQuota: 3 });
  const ram = diy.sandbox.st.reqdb.schools.find(s => s.id === "ram");
  ram.offers = { UG: [], PG: [] };
  ram.none = { UG: ["piano"], PG: [] };
  diy.fqReqState.ui.showNone = false;
  const hiddenView = diy.fqReqBuildView("diy", { id: "diy-1", level: "UG", majorId: "piano" });
  assert.equal(hiddenView.items.some(x => x.s.id === "ram"), false, "unoffered locked school must be hidden when showNone=false");
  diy.fqReqState.ui.showNone = true;
  const shownHtml = diy.fqReqdbStudioPage({ mode: "diy", account: { id: "diy-1", level: "UG", majorId: "piano" } });
  assert.ok(shownHtml.includes("当前方向未开设") && shownHtml.includes("建议优先解锁开设目标专业的院校"), "unoffered locked DIY school warns before spending unlock quota");

  // P1-2: Compare matrix renders bilingual (Chinese + English) when ui.lang === 'both'
  const sup = createStudioSandbox({ role: "supervisor" });
  sup.fqReqState.ui.lang = "both";
  sup.fqReqState.ui.view = "mx";
  const mxHtml = sup.fqReqdbStudioPage({ mode: "staff" });
  assert.ok(mxHtml.includes("巴赫前奏曲与赋格"), "matrix both mode includes Chinese text");
  assert.ok(mxHtml.includes("fqreq-mx-en") && mxHtml.includes("Two contrasting pieces"), "matrix both mode also includes English text");

  // P1-3: Export inclNone works even when left-rail showNone is false
  const sup2 = createStudioSandbox({ role: "supervisor" });
  const ram2 = sup2.sandbox.st.reqdb.schools.find(s => s.id === "ram");
  ram2.offers = { UG: [], PG: [] };
  ram2.none = { UG: ["piano"], PG: [] };
  sup2.fqReqState.ui.showNone = false;
  sup2.fqReqState.exp.inclNone = true;
  const expBuilt = sup2.fqReqExpModel();
  assert.ok(expBuilt.model.some(x => x.s.id === "ram" && x.st === "none"), "export inclNone includes unoffered school even when showNone=false");

  // P2: Route leave closes mobile rail
  sup2.fqReqState.railOpen = true;
  sup2.fqReqOnRouteLeave();
  assert.equal(sup2.fqReqState.railOpen, false, "fqReqOnRouteLeave resets railOpen");

  // Grok-Ops G-02: Reset rules use zero-specificity :where() so active chips / primary buttons keep white text contrast
  assert.ok(reqdbCss.includes(":where(.fqreq-root, .fqreq-dlg-bg) :where(button:not(.fq-code-chip):not(.fq-portal-btn):not(.btn), input, select, textarea)"), "G-02: button/input reset must use zero-specificity :where()");
  assert.equal(/^\.fqreq-root button:not\(/m.test(reqdbCss), false, "G-02: high-specificity .fqreq-root button:not(...) reset must be removed");

  // Grok-Ops G-01 / G-08 / G-10 / G-11: 100dvh only, unified 院校要求库 label, ResizeObserver, AI FAB clearance, meta nowrap
  assert.equal(reqdbCss.includes("100vh"), false, "G-01: reqdb.css should use 100dvh instead of 100vh");
  assert.ok(navPagesJs.includes('["library", "search", "院校要求库"'), "G-08: DIY sidebar label unified to 院校要求库");
  assert.ok(reqdbCss.includes("body:has(.fqreq-root) .fqai-fab"), "G-10: AI FAB compacts on narrow screens in #/library");
  assert.ok(reqdbCss.includes(".fqreq-mx-lock-bar"), "G-05: matrix locked row uses sticky left-aligned lock bar");

  // Grok-Ops G-05: DIY compare matrix locked row renders fqreq-mx-lock-bar instead of row between
  const diyMx = createStudioSandbox({ role: "diy", diyOpenIds: ["rcm"], diyQuota: 3 });
  diyMx.fqReqState.ui.view = "mx";
  const diyMxHtml = diyMx.fqReqdbStudioPage({ mode: "diy", account: { id: "diy-1", level: "UG", majorId: "piano" } });
  assert.ok(diyMxHtml.includes('class="fqreq-mx-lock-bar"'), "G-05: locked DIY row uses left-aligned sticky lock bar");
  assert.equal(diyMxHtml.includes('class="row between"'), false, "G-05: locked DIY row must not push unlock CTA to far right via row between");
});

test("ai.js start() deduplicates in-flight init, retries on failure, and refresh() bootstraps unbuilt panel", () => {
  const aiJs = read("public/apply/app/ai.js");
  const indexHtml = read("public/apply/app/index.html");
  assert.ok(aiJs.includes("if (startPromise && startForId === id) return startPromise;"), "start() must await in-flight init promise");
  assert.ok(aiJs.includes("await start(!built);"), "FQAI.open() must force retry when panel is not yet built");
  assert.ok(aiJs.includes("if (!built) return start(true);"), "refreshStatus() must bootstrap unbuilt panel");
  assert.equal(aiJs.includes("AI 助手正在初始化，请稍后重试"), false, "stuck misleading init toast should be replaced with real status/retry");
  assert.match(indexHtml, /\/app\/ai\.js\?v=2026\d{4}-/, "index.html should keep a dated ai.js cache-busting version");

  // Guard against diyAppPage shadowing outer m() datetime formatter with an Array
  const navPagesJs = read("src/client/app/parts/30-nav-pages.js");
  const diyAppFn = navPagesJs.slice(navPagesJs.indexOf("function diyAppPage("), navPagesJs.indexOf("function diyDocsPage(") > 0 ? navPagesJs.indexOf("function diyDocsPage(") : navPagesJs.indexOf("function diyAppPage(") + 20000);
  assert.equal(/\bm\s*=\s*diyPartsOf\(/.test(diyAppFn), false, "diyAppPage must not shadow outer m() formatter with diyPartsOf array");
  assert.ok(diyAppFn.includes("w_parts = diyPartsOf("), "diyAppPage should bind diyPartsOf to w_parts");
});

test("AI <-> #/library bidirectional bridge: role-gated ask/verify buttons, fqReqLocateRecord filter sync, and ai.js integration", () => {
  const aiJs = read("public/apply/app/ai.js");
  const reqdbCss = read("public/apply/app/reqdb.css");

  // 1. Role gating on school card ✨ 问 AI and record 核实官网
  const sup = createStudioSandbox({ role: "supervisor" });
  const supHtml = sup.fqReqdbStudioPage({ mode: "staff" });
  assert.ok(supHtml.includes('data-fqreq="ask-school"'), "supervisor sees ask-school AI button");
  assert.ok(supHtml.includes('data-fqreq="verify-rec"'), "supervisor sees verify-rec official check button");

  const adv = createStudioSandbox({ role: "advisor" });
  const advHtml = adv.fqReqdbStudioPage({ mode: "staff" });
  assert.ok(advHtml.includes('data-fqreq="ask-school"'), "advisor sees ask-school AI button");
  assert.ok(advHtml.includes('data-fqreq="verify-rec"'), "advisor sees verify-rec button");

  const wri = createStudioSandbox({ role: "writer" });
  const wriHtml = wri.fqReqdbStudioPage({ mode: "staff" });
  assert.equal(wriHtml.includes('data-fqreq="ask-school"'), false, "writer must NOT see ask-school AI button");
  assert.equal(wriHtml.includes('data-fqreq="verify-rec"'), false, "writer must NOT see verify-rec button");

  const stu = createStudioSandbox({ role: "student", appliedSchoolIds: ["rcm"] });
  const stuHtml = stu.fqReqdbStudioPage({ mode: "student" });
  assert.equal(stuHtml.includes('data-fqreq="ask-school"'), false, "formal student must NOT see ask-school AI button");
  assert.equal(stuHtml.includes('data-fqreq="verify-rec"'), false, "formal student must NOT see verify-rec button");

  const diy = createStudioSandbox({ role: "diy", diyOpenIds: ["rcm"], diyQuota: 3 });
  const diyHtml = diy.fqReqdbStudioPage({ mode: "diy", account: { id: "diy-1", level: "UG", majorId: "piano" } });
  assert.ok(diyHtml.includes('data-fqreq="ask-school" data-id="rcm"'), "DIY sees ask-school AI button on unlocked RCM");
  assert.equal(diyHtml.includes('data-fqreq="ask-school" data-id="ram"'), false, "DIY must NOT see ask-school AI button on locked RAM");
  assert.equal(diyHtml.includes('data-fqreq="verify-rec"'), false, "DIY must NOT see staff verify-rec button");

  // 2. fqReqLocateRecord updates UI filters (level, major, cat, schoolsOff, view) and sets pendingScrollRecordId
  sup.fqReqState.ui.level = "PG";
  sup.fqReqState.ui.major = "vocal";
  sup.fqReqState.ui.cats = ["academic"];
  sup.fqReqState.ui.schoolsOff = ["rcm"];
  sup.fqReqState.ui.view = "mx";
  const okLoc = vm.runInContext("fqReqLocateRecord", sup.sandbox)({
    id: "rcm-ug-aud-1",
    schoolId: "rcm",
    country: "UK",
    level: "UG",
    majorIds: ["piano"],
    cat: "audition"
  });
  assert.equal(okLoc, true);
  assert.equal(sup.fqReqState.ui.level, "UG");
  assert.equal(sup.fqReqState.ui.major, "piano");
  assert.ok(sup.fqReqState.ui.cats.includes("audition"));
  assert.equal(sup.fqReqState.ui.schoolsOff.includes("rcm"), false);
  assert.equal(sup.fqReqState.ui.view, "list");
  assert.equal(sup.fqReqState.pendingScrollRecordId, "rcm-ug-aud-1");

  // 3. ai.js wires data-locate, opts.recordId, and #/library quick prompts; reqdb.css has flash animation
  assert.ok(aiJs.includes("window.FQREQ_BRIDGE.locate"), "ai.js invokes FQREQ_BRIDGE.locate");
  assert.ok(aiJs.includes("if (opts.recordId) openRecord(opts.recordId);"), "FQAI.open supports recordId");
  assert.ok(aiJs.includes("院校要求库快捷提问"), "ai.js renders #/library context quick prompts");
  assert.ok(reqdbCss.includes(".fqreq-row.fqai-flash"), "reqdb.css defines .fqai-flash highlight animation");
});







