import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const read = rel => fs.readFileSync(path.join(ROOT, rel), "utf8");

function loadLogoPortalHelpers(mockReqdb) {
  const coreSrc = read("src/client/app/parts/00-core.js");
  const start = coreSrc.indexOf("const FQ_DEFAULT_PLATFORMS =");
  const end = coreSrc.indexOf("  function ht() {");
  assert.ok(start > 0 && end > start, "should locate FQ_DEFAULT_PLATFORMS helper block in 00-core.js");
  const snippet = coreSrc.slice(start, end);

  const listeners = [];
  const sandbox = {
    URL,
    a: t => String(t ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]),
    S: t => {
      const e = String(t || "").trim();
      return /^https?:\/\//i.test(e) ? e : "";
    },
    I: name => `<svg data-icon="${name}"></svg>`,
    it: () => mockReqdb,
    dt: id => (mockReqdb.schools || []).find(s => s.id === id) || null,
    document: {
      addEventListener(type, fn, capture) {
        listeners.push({ type, fn, capture });
      }
    }
  };
  vm.createContext(sandbox);
  vm.runInContext(
    `${snippet}\nthis.__exports = { FQ_DEFAULT_PLATFORMS, FQ_PORTAL_ROLES, fqValidHttpUrl, fqAllPlatforms, fqPlatformInfo, fqSafeLogoUrl, fqSafeLogoBg, fqSchoolLogo, fqResolveSchoolPortals, fqResolveSubmissionUrl, fqPortalStripHtml, fqPortalCardsHtml, fqMediaPortalsHtml, fqGlobalPlatformsBarHtml };`,
    sandbox
  );
  return { ...sandbox.__exports, listeners };
}

test("built app.js bundles school logo & portal helpers with zero inline onerror handlers (CSP safe)", () => {
  const appJs = read("public/apply/app/app.js");
  const appCss = read("public/apply/app/app.css");
  const indexHtml = read("public/apply/app/index.html");

  for (const sym of [
    "FQ_DEFAULT_PLATFORMS",
    "FQ_PORTAL_ROLES",
    "fqAllPlatforms",
    "fqSafeLogoUrl",
    "fqSafeLogoBg",
    "fqSchoolLogo",
    "fqResolveSchoolPortals",
    "fqResolveSubmissionUrl",
    "fqPortalStripHtml",
    "fqPortalCardsHtml",
    "fqMediaPortalsHtml",
    "fqGlobalPlatformsBarHtml",
    "reqdb-school-edit",
    "reqdb-school-logo-clear",
    "fq-copy-code",
    "fqCompressSchoolLogo"
  ]) {
    assert.ok(appJs.includes(sym), `public/apply/app/app.js should contain ${sym}`);
  }

  // Strict CSP (script-src 'self'): never emit inline HTML onerror= attributes in built bundle
  assert.equal(/<[a-z][^>]*\bonerror\s*=/i.test(appJs), false, "app.js must not contain inline HTML onerror= attribute");

  // CSS classes exist
  for (const cls of [".fq-sch-logo", ".fq-portal-strip", ".fq-portal-btn", ".fq-code-chip", ".fq-portal-cards", ".fq-global-plats"]) {
    assert.ok(appCss.includes(cls), `app.css should define ${cls}`);
  }

  // Cache-bust query string present
  assert.match(indexHtml, /\/app\/app\.css\?v=\d{8}-[a-z0-9-]+/, "index.html should cache-bust app.css");
  assert.match(indexHtml, /\/app\/app\.js\?v=\d{8}-[a-z0-9-]+/, "index.html should cache-bust app.js");
});

test("fqSafeLogoUrl & fqSafeLogoBg enforce strict same-origin/no-SVG/hex allowlists", () => {
  const { fqSafeLogoUrl, fqSafeLogoBg } = loadLogoPortalHelpers({ taxonomy: {}, schools: [] });

  // Allowed static & R2 paths
  assert.equal(fqSafeLogoUrl("/school-logos/rcm.webp"), "/school-logos/rcm.webp");
  assert.equal(fqSafeLogoUrl("/school-logos/berklee_01.png"), "/school-logos/berklee_01.png");
  assert.equal(fqSafeLogoUrl("/school-logos/juilliard-ny.jpeg"), "/school-logos/juilliard-ny.jpeg");
  const r2Valid = "/api/reqdb/logo/logos/rcm/12345678-1234-4234-8234-123456789abc.webp";
  assert.equal(fqSafeLogoUrl(r2Valid), r2Valid);

  // Rejected paths: external URL, data URI, SVG, traversal, non-v4 UUID, javascript
  for (const bad of [
    "https://example.com/rcm.png",
    "http://example.com/rcm.png",
    "data:image/png;base64,iVBORw0KGgo=",
    "/school-logos/rcm.svg",
    "/school-logos/../logo.png",
    "/school-logos/UPPER.png",
    "/api/reqdb/logo/logos/rcm/not-a-uuid.png",
    "/api/reqdb/logo/docs/rcm/12345678-1234-4234-8234-123456789abc.png",
    "javascript:alert(1)"
  ]) {
    assert.equal(fqSafeLogoUrl(bad), "", `fqSafeLogoUrl should reject: ${bad}`);
  }

  // Background hex validation
  assert.equal(fqSafeLogoBg("#fff"), "#fff");
  assert.equal(fqSafeLogoBg("#FFFFFF"), "#FFFFFF");
  assert.equal(fqSafeLogoBg("#2E1f47"), "#2E1f47");
  for (const badBg of ["white", "#12345", "#GGGGGG", "url(https://evil.test)", "red;background:url(x)"]) {
    assert.equal(fqSafeLogoBg(badBg), "", `fqSafeLogoBg should reject: ${badBg}`);
  }
});

test("fqSchoolLogo renders img + hidden fallback + capturing error listener without inline JS", () => {
  const mockDb = {
    taxonomy: {},
    schools: [{
      id: "rcm",
      abbr: "RCM",
      zh: "英国皇家音乐学院",
      en: "Royal College of Music",
      logo: "/school-logos/rcm.webp",
      logoBg: "#FFFFFF"
    }, {
      id: "xss",
      abbr: "<script>alert(1)</script>",
      zh: '"><img src=x>',
      en: "Evil",
      logo: "https://evil.example/logo.svg"
    }]
  };
  const { fqSchoolLogo, listeners } = loadLogoPortalHelpers(mockDb);

  const htmlValid = fqSchoolLogo(mockDb.schools[0], 44);
  assert.ok(htmlValid.includes('src="/school-logos/rcm.webp"'));
  assert.ok(htmlValid.includes('class="fq-sch-logo-img"'));
  assert.ok(htmlValid.includes('class="fq-sch-logo-fb" hidden>RCM</span>'));
  assert.equal(/onerror/i.test(htmlValid), false);

  // Invalid external/SVG logo falls back to escaped monogram without <img>
  const htmlXss = fqSchoolLogo(mockDb.schools[1], 36);
  assert.equal(htmlXss.includes("<img"), false);
  assert.equal(htmlXss.includes("<script>"), false);
  assert.ok(htmlXss.includes("&lt;scrip"));

  // Capturing error listener toggles img hidden and unhides fallback sibling
  const errListener = listeners.find(l => l.type === "error" && l.capture === true);
  assert.ok(errListener, "capturing error listener should be registered on document");
  const fbEl = { hidden: true, classList: { contains: c => c === "fq-sch-logo-fb" } };
  const imgEl = { hidden: false, classList: { contains: c => c === "fq-sch-logo-img" }, nextElementSibling: fbEl };
  errListener.fn({ target: imgEl });
  assert.equal(imgEl.hidden, true);
  assert.equal(fbEl.hidden, false);
});

test("fqResolveSchoolPortals & fqResolveSubmissionUrl enforce 3-tier precedence, level filter, and DIY locked-school isolation", () => {
  const mockDb = {
    taxonomy: {
      platforms: [
        { id: "ucas_conservatoires", label: "UCAS Conservatoires", url: "https://www.ucas.com/conservatoires" }
      ]
    },
    schools: [{
      id: "rcm",
      abbr: "RCM",
      zh: "英国皇家音乐学院",
      en: "Royal College of Music",
      web: "https://www.rcm.ac.uk/",
      open: true,
      portals: [
        { id: "p-media", platform: "acceptd", label: "RCM Acceptd 预审", role: "media", levels: ["UG", "PG"], url: "https://app.getacceptd.com/rcm", code: "", note: "上传视频" },
        { id: "p-ug", platform: "ucas_conservatoires", label: "UCAS 主网申", role: "primary", levels: ["UG"], url: "https://www.ucas.com/conservatoires", code: "R54", note: "本科代码 R54" },
        { id: "p-pg", platform: "ucas_conservatoires", label: "UCAS PG 主网申", role: "primary", levels: ["PG"], url: "https://www.ucas.com/conservatoires/pg", code: "R54-PG", note: "" },
        { id: "p-evil", platform: "other", label: "XSS", role: "info", levels: ["UG", "PG"], url: "javascript:alert(1)" }
      ]
    }, {
      id: "locked-sch",
      abbr: "JUI",
      zh: "茱莉亚学院",
      en: "Juilliard",
      web: "https://www.juilliard.edu/",
      open: false,
      portals: [
        { id: "p1", platform: "school_portal", label: "Juilliard Portal", role: "primary", levels: ["UG", "PG"], url: "https://apply.juilliard.edu/", code: "SECRET" }
      ]
    }]
  };
  const { fqResolveSchoolPortals, fqResolveSubmissionUrl, fqPortalStripHtml, fqPortalCardsHtml } = loadLogoPortalHelpers(mockDb);

  // Level filter + role sorting + malicious protocol stripping
  const ugPortals = fqResolveSchoolPortals(mockDb.schools[0], "UG");
  assert.equal(ugPortals.length, 2);
  assert.equal(ugPortals[0].role, "primary");
  assert.equal(ugPortals[0].id, "p-ug");
  assert.equal(ugPortals[1].role, "media");

  // Locked school returns ZERO portals (defense-in-depth)
  assert.deepEqual(Array.from(fqResolveSchoolPortals(mockDb.schools[1], "UG")), []);
  assert.equal(fqPortalStripHtml(mockDb.schools[1], "UG"), "");
  assert.equal(fqPortalCardsHtml(mockDb.schools[1], "UG"), "");

  // 3-tier submission URL precedence
  // Tier 1: explicit valid sub.portalUrl wins
  assert.equal(
    fqResolveSubmissionUrl({ platform: "ucas_conservatoires", portalUrl: "https://custom.example/apply" }, { schoolId: "rcm", level: "UG" }),
    "https://custom.example/apply"
  );
  // Tier 1 rejects javascript: and falls through to Tier 2 (school level-matched portal)
  assert.equal(
    fqResolveSubmissionUrl({ platform: "ucas_conservatoires", portalUrl: "javascript:alert(1)" }, { schoolId: "rcm", level: "PG" }),
    "https://www.ucas.com/conservatoires/pg"
  );
  // Tier 2 matches media platform
  assert.equal(
    fqResolveSubmissionUrl({ platform: "acceptd" }, { schoolId: "rcm", level: "UG" }),
    "https://app.getacceptd.com/rcm"
  );
  // Tier 3 falls back to global platform URL when school is locked or has no matching portal
  assert.equal(
    fqResolveSubmissionUrl({ platform: "common_app" }, { schoolId: "rcm", level: "UG" }),
    "https://apply.commonapp.org"
  );
  assert.equal(
    fqResolveSubmissionUrl({ platform: "school_portal" }, { schoolId: "locked-sch", level: "UG" }),
    ""
  );

  // Strip HTML enforces noopener noreferrer & disabled preview mode
  const activeStrip = fqPortalStripHtml(mockDb.schools[0], "UG");
  assert.ok(activeStrip.includes('target="_blank" rel="noopener noreferrer"'));
  assert.ok(activeStrip.includes('data-act="fq-copy-code" data-code="R54"'));
  const previewStrip = fqPortalStripHtml(mockDb.schools[0], "UG", { disabled: true });
  assert.equal(previewStrip.includes("<a "), false);
  assert.ok(previewStrip.includes("is-disabled"));
});

test("supervisor school editor & DIY unlock/part handlers preserve security contracts", () => {
  const actionsSrc = read("src/client/app/parts/20-actions.js");
  const diyBootSrc = read("src/client/app/parts/40-diy-boot.js");

  // Supervisor editor uses live school reference & upload flag so PATCH doesn't clobber freshly uploaded R2 logo
  assert.ok(actionsSrc.includes("const liveSch = dt(s.id) || s"), "reqdb-school-edit should read live school state on submit");
  assert.ok(actionsSrc.includes('dataset.logoUploaded = "1"'), "logo upload should mark modal session to prevent focus-refresh race");
  // Client-side SVG rejection & CSP-safe decoding (no URL.createObjectURL in fqCompressSchoolLogo)
  assert.ok(actionsSrc.includes('image/svg+xml'), "fqCompressSchoolLogo should explicitly reject SVG");
  const compStart = actionsSrc.indexOf("async function fqCompressSchoolLogo(");
  const compEnd = actionsSrc.indexOf("document.addEventListener(\"change\"", compStart);
  const compBody = actionsSrc.slice(compStart, compEnd);
  assert.ok(compBody.includes("createImageBitmap"), "fqCompressSchoolLogo should decode via createImageBitmap");
  assert.ok(compBody.includes("readAsDataURL"), "fqCompressSchoolLogo should fall back to FileReader data: URL");
  assert.equal(compBody.includes("createObjectURL"), false, "fqCompressSchoolLogo must not use blob: URLs blocked by img-src 'self' data:");
  // Binary upload endpoint & X-FQ header
  assert.ok(actionsSrc.includes('/api/reqdb/school/" + encodeURIComponent(i) + "/logo'), "logo upload should POST to /api/reqdb/school/:id/logo");

  // DIY unlock syncs returned school portals in both unlock action and onboarding Step 2
  assert.ok(diyBootSrc.includes("t.school && Object.assign(a, t.school)"), "diy-unlock-school should merge returned school metadata");
  assert.ok(diyBootSrc.includes("e.school && Object.assign(s, e.school)"), "diyObStep2Form unlock should merge returned school metadata");
  // DIY part modal validates portalUrl
  assert.ok(diyBootSrc.includes('Le("portalUrl"'), "diyOpenPartModal should include portalUrl input");
});

test("fqAllPlatforms normalizes server taxonomy.platforms schema (name/zh/hint/kind) and fqValidHttpUrl enforces URL & length", () => {
  const { fqAllPlatforms, fqPlatformInfo, fqValidHttpUrl, fqGlobalPlatformsBarHtml } = loadLogoPortalHelpers({
    taxonomy: {
      platforms: [
        { id: "ucas_conservatoires", name: "UCAS Conservatoires", zh: "英国音乐学院网申", kind: "shared", url: "https://www.ucas.com/conservatoires", hint: "一次填写覆盖全部英国音乐学院" },
        { id: "custom_plat", name: "MyCustomPortal", zh: "自定义艺术平台", kind: "media", url: "https://portal.example.org/apply", hint: "上传试音视频" }
      ]
    },
    schools: []
  });

  const ucas = fqPlatformInfo("ucas_conservatoires");
  assert.equal(ucas.label, "UCAS Conservatoires");
  assert.equal(ucas.defaultRole, "primary");
  assert.equal(ucas.shared, true);
  assert.equal(ucas.note, "一次填写覆盖全部英国音乐学院");

  const custom = fqPlatformInfo("custom_plat");
  assert.equal(custom.label, "MyCustomPortal");
  assert.equal(custom.short, "自定义艺术平台");
  assert.equal(custom.defaultRole, "media");
  assert.equal(custom.note, "上传试音视频");
  assert.ok(fqAllPlatforms().some(p => p.id === "custom_plat"));
  assert.ok(fqGlobalPlatformsBarHtml().includes("自定义艺术平台"));

  // fqValidHttpUrl checks real URL parse + 500-char limit
  assert.equal(fqValidHttpUrl("https://www.ucas.com/conservatoires"), "https://www.ucas.com/conservatoires");
  assert.equal(fqValidHttpUrl("https://"), "");
  assert.equal(fqValidHttpUrl("javascript:alert(1)"), "");
  assert.equal(fqValidHttpUrl("https://example.com/" + "a".repeat(500)), "");
});

