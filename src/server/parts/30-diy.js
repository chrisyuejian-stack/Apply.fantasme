var ce = [{
  id: "dt-ps",
  title: "\u5B8C\u6210\u4E2A\u4EBA\u9648\u8FF0",
  cat: "\u6587\u4E66",
  offset: 0
}, {
  id: "dt-ref",
  title: "\u9080\u8BF7\u63A8\u8350\u4EBA\u5E76\u8DDF\u8FDB\u63D0\u4EA4",
  cat: "\u6750\u6599",
  offset: 0
}, {
  id: "dt-submit",
  title: "\u590D\u6838\u7533\u8BF7\u8868\u5E76\u6B63\u5F0F\u63D0\u4EA4",
  cat: "\u63D0\u4EA4",
  offset: 0
}, {
  id: "dt-cv",
  title: "\u51C6\u5907\u7B80\u5386 CV",
  cat: "\u6587\u4E66",
  offset: 0
}, {
  id: "dt-lang",
  title: "\u8BED\u8A00\u8003\u8BD5\u62A5\u540D\u4E0E\u9001\u5206",
  cat: "\u6750\u6599",
  offset: 0
}, {
  id: "dt-docs",
  title: "\u6536\u96C6\u62A4\u7167\u3001\u6210\u7EE9\u5355\u4E0E\u8BC1\u660E\u6750\u6599",
  cat: "\u6750\u6599",
  offset: 0
}, {
  id: "dt-account",
  title: "\u6CE8\u518C\u7533\u8BF7\u7CFB\u7EDF\u8D26\u53F7\u5E76\u6838\u5BF9\u4FE1\u606F",
  cat: "\u63D0\u4EA4",
  offset: 0
}, {
  id: "dt-rep",
  title: "\u786E\u5B9A\u672C\u6821\u66F2\u76EE / \u4F5C\u54C1",
  cat: "\u8003\u8BD5",
  offset: 0
}, {
  id: "dt-rec",
  title: "\u5F55\u5236\u9884\u5BA1\u5F55\u50CF",
  cat: "\u8003\u8BD5",
  offset: 0
}, {
  id: "dt-upload",
  title: "\u4E0A\u4F20\u5F55\u50CF / \u4F5C\u54C1\u96C6",
  cat: "\u8003\u8BD5",
  offset: 0
}, {
  id: "dt-live",
  title: "\u51C6\u5907\u73B0\u573A / \u7EBF\u4E0A\u9762\u8BD5\uFF08\u884C\u7A0B\u3001\u4F34\u594F\u3001\u5F69\u6392\uFF09",
  cat: "\u8003\u8BD5",
  offset: null
}, {
  id: "dt-offer",
  title: "\u8DDF\u8FDB\u5F55\u53D6\u7ED3\u679C\u4E0E Offer \u6761\u4EF6",
  cat: "\u7ED3\u679C",
  offset: null
}];
var Ht = ["CREATE TABLE IF NOT EXISTS diy_accounts (id TEXT PRIMARY KEY, phone TEXT NOT NULL UNIQUE, name TEXT NOT NULL, pw_hash TEXT, pw_salt TEXT, active INTEGER NOT NULL DEFAULT 1, must_change INTEGER NOT NULL DEFAULT 0, profile TEXT, grants TEXT, requests TEXT, converted_to TEXT, created_at TEXT, last_login TEXT)", "CREATE TABLE IF NOT EXISTS diy_sessions (token_hash TEXT PRIMARY KEY, acct TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER)", "CREATE TABLE IF NOT EXISTS diy_records (tbl TEXT NOT NULL, id TEXT NOT NULL, acct TEXT NOT NULL, data TEXT NOT NULL, updated_at TEXT NOT NULL, PRIMARY KEY (tbl, id))", "CREATE INDEX IF NOT EXISTS diy_records_acct ON diy_records (acct, tbl)"],
  Kt = "__Host-fq_diy",
  ze = 12,
  Gt = ["apps", "tasks", "docs", "mats", "submissions", "rounds", "repertoire", "recommenders", "refRequests", "versions", "activity"],
  On = 300,
  Dn = /^[A-Za-z0-9_-]{2,80}$/,
  Un = /^1\d{10}$/,
  Bn = /^\d{4}-\d{2}-\d{2}$/,
  _n = ["todo", "doing", "done"],
  zn = ["todo", "doing", "done"],
  Nn = ["school", "template", "report", "library", "service"],
  _e = () => new Date().toISOString(),
  U = (t, e) => String(t ?? "").trim().slice(0, e),
  jt = t => Bn.test(String(t || "")) ? String(t) : "",
  Ft = t => {
    let e = U(t, 500);
    return /^https?:\/\//i.test(e) ? e : "";
  },
  xn = t => typeof Ln === "function" ? Ln(t) : ((String(t || "").match(/[A-Za-z0-9À-ÖØ-öø-ÿ]+(?:['’-][A-Za-z0-9À-ÖØ-öø-ÿ]+)*/g) || []).length + (String(t || "").match(/[㐀-鿿豈-﫿぀-ヿ가-힯]/g) || []).length),
  et = (t, e) => `${Kt}=${t}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${e}`;
var fqDiyDefaultMajorSchools = {
  popvoice: ["berklee", "leeds", "rncm", "trinity", "guildhall", "rbc"],
  popinst: ["berklee", "leeds", "rncm", "trinity", "guildhall", "rbc"],
  songwriting: ["berklee", "leeds", "rncm", "guildhall", "trinity", "msm"],
  production: ["berklee", "peabody", "leeds", "rbc", "guildhall", "rncm"],
  musictech: ["berklee", "peabody", "leeds", "rbc", "guildhall", "rwcmd"],
  piano: ["juilliard", "rcm", "ram", "curtis", "nec", "msm", "guildhall", "rncm"],
  voice: ["juilliard", "rcm", "ram", "curtis", "msm", "nec", "guildhall", "rncm"],
  collab: ["juilliard", "rcm", "ram", "nec", "msm", "peabody", "guildhall", "rncm"],
  violin: ["juilliard", "curtis", "rcm", "ram", "nec", "msm", "peabody", "guildhall"],
  viola: ["juilliard", "curtis", "rcm", "ram", "nec", "msm", "peabody", "guildhall"],
  cello: ["juilliard", "curtis", "rcm", "ram", "nec", "msm", "peabody", "guildhall"],
  doublebass: ["juilliard", "curtis", "rcm", "ram", "nec", "msm", "peabody", "guildhall"],
  percussion: ["juilliard", "curtis", "eastman", "rice", "colburn", "cim", "rcm", "ram"],
  composition: ["juilliard", "curtis", "eastman", "yale", "rice", "indiana", "rcm", "ram"],
  conducting: ["juilliard", "curtis", "eastman", "umich", "rice", "indiana", "rcm", "ram"],
  jazzvoice: ["berklee", "msm", "nec", "newschool", "unt", "frost", "guildhall", "ram"],
  jazzinst: ["juilliard", "berklee", "msm", "nec", "unt", "frost", "msu", "guildhall"],
  filmscoring: ["berklee", "usc", "nyu", "berkleevalencia", "ucla", "rcm", "guildhall"],
  musicaltheatre: ["umich", "cmu", "nyu", "boco", "ccm", "hartt", "ccpa", "ram", "rcs"],
  musiced: ["tccolumbia", "uclioe", "eduhk", "hkbu", "eastman", "indiana", "umich", "northwestern", "nyu", "msu", "fsu", "uiuc", "vanderbilt", "trinity", "rcs", "rncm"],
  musicbiz: ["nyu", "berklee", "usc", "belmont", "ucla", "frost", "fsu", "berkleevalencia", "hkbu", "eduhk"],
  musicology: ["cuhk", "hkbu", "eduhk", "kcl", "edinburgh", "manchester", "mcgill", "utoronto", "ubc", "stonybrook", "cuboulder", "eastman", "indiana", "umich", "northwestern", "nyu"]
};
function Gn(t) {
  return {
    quotaModelVersion: 2,
    qr: "",
    advisorWechat: "",
    shopUrl: "",
    shopLabel: "",
    freeSchools: [],
    freeTemplates: ["dt-ps", "dt-ref", "dt-submit"],
    freeSchoolQuota: 3,
    starterSchoolQuota: 5,
    proSchoolQuota: 8,
    escortSchoolQuota: 0,
    majorSchools: Object.assign({}, fqDiyDefaultMajorSchools),
    openRegister: !0,
    serviceTitle: "\u67AB\u7434\u97F3\u4E50\u7559\u5B66\u5168\u7A0B\u670D\u52A1",
    serviceText: "\u4E13\u5C5E\u987E\u95EE + \u6587\u4E66\u8001\u5E08\u5168\u7A0B\u966A\u8DD1\uFF1A\u9009\u6821\u5B9A\u4F4D\u3001\u6587\u4E66\u9010\u7A3F\u4FEE\u6539\u3001\u66F2\u76EE\u4E0E\u5F55\u50CF\u6307\u5BFC\u3001\u9762\u8BD5\u8F85\u5BFC\u3002"
  };
}
async function nt(t, e) {
  let i = await t.DB.prepare("SELECT value FROM meta WHERE key = 'diy:config'").first(),
    n = Gn(e);
  if (!i || !i.value) return n;
  let o = JSON.parse(i.value),
    r = Object.assign({}, n, o);
  r.majorSchools = Object.assign({}, fqDiyDefaultMajorSchools, o.majorSchools && typeof o.majorSchools === "object" && !Array.isArray(o.majorSchools) ? o.majorSchools : {});
  if (!o.quotaModelVersion) {
    if (Number(o.freeSchoolQuota) === 15 || o.freeSchoolQuota === undefined) r.freeSchoolQuota = 3;
    let s = (e?.schools || []).slice().sort((a, d) => (a.order || 0) - (d.order || 0)).slice(0, 3).map(a => a.id);
    if (Array.isArray(o.freeSchools) && o.freeSchools.length === 3 && o.freeSchools.every((a, d) => a === s[d])) r.freeSchools = [];
  }
  return r;
}
var tt = (t, e) => {
  try {
    return t ? JSON.parse(t) : e;
  } catch {
    return e;
  }
};
function it(t) {
  let e = tt(t.profile, {});
  return {
    id: t.id,
    phone: t.phone,
    name: t.name,
    active: !!t.active,
    mustChange: !!t.must_change,
    level: e.level || "PG",
    majorId: e.majorId || "",
    season: e.season || "",
    currentSchool: e.currentSchool || "",
    grade: e.grade || "",
    countries: e.countries || "",
    lang: e.lang || "",
    wechat: e.wechat || "",
    wechatAdded: !!e.wechatAdded,
    budgetNote: e.budgetNote || "",
    utm: e.utm && typeof e.utm === "object" && !Array.isArray(e.utm) ? e.utm : {},
    onboarding: e.onboarding && typeof e.onboarding === "object" && !Array.isArray(e.onboarding) ? e.onboarding : null,
    grants: Object.assign({
      schools: [],
      templates: [],
      report: !1,
      all: !1
    }, tt(t.grants, {})),
    requests: tt(t.requests, []),
    convertedTo: t.converted_to || "",
    createdAt: t.created_at,
    lastLogin: t.last_login
  };
}
var qt = (cfg, acct, id) => { const ent=fqDiyEntitlements(cfg,acct);return !!id&&(ent.allSchools||ent.unlockedSchoolIds.includes(id)); },
  jn = (cfg, acct, id) => {const ent=fqDiyEntitlements(cfg,acct);return ent.allTemplates||(cfg.freeTemplates||[]).includes(id)||(acct.grants.templates||[]).includes(id);};
async function Ne(t, e) {
  let i = Xe(e, Kt);
  if (!i) return null;
  let n = await ge(i),
    o = Date.now(),
    r = await t.DB.prepare("SELECT s.expires_at, a.* FROM diy_sessions s JOIN diy_accounts a ON a.id = s.acct WHERE s.token_hash = ?").bind(n).first();
  return !r || r.expires_at < o || !r.active ? null : (r.expires_at - o < ze * 18e5 && (await t.DB.prepare("UPDATE diy_sessions SET expires_at = ? WHERE token_hash = ?").bind(o + ze * 36e5, n).run()), {
    tokenHash: n,
    acct: it(r)
  });
}
async function Vt(t, e, i, n, o) {
  let {
      json: r,
      HttpError: s,
      body: a,
      audit: d
    } = o,
    p = t.headers.get("CF-Connecting-IP") || "local";
  if (i.startsWith("/diy-admin/")) {
    let l = await o.readSession(e, t);
    if (!l || l.user.role !== "supervisor") throw new s(403, "\u53EA\u6709\u7533\u8BF7\u4E3B\u7BA1\u53EF\u4EE5\u7BA1\u7406 DIY \u514D\u8D39\u7248");
    if (l.user.mustChange) throw new s(403, "\u8BF7\u5148\u4FEE\u6539\u521D\u59CB\u5BC6\u7801", { mustChange: !0 });
    return Fn(t, e, i.slice(10), n, l.user, o);
  }
  if (!i.startsWith("/diy/")) return null;
  let f = i.slice(4);
  if (f === "/login" && n === "POST") {
    let l = await a(t),
      v = U(l.phone, 20),
      T = "diy:" + v + "|" + p,
      A = await Le(e, T);
    if (A) throw new s(429, `\u767B\u5F55\u5931\u8D25\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7 ${A} \u5206\u949F\u540E\u518D\u8BD5`);
    let S = await e.DB.prepare("SELECT * FROM diy_accounts WHERE phone = ?").bind(v).first();
    if (!(S && S.active && (await ae(String(l.password || ""), S.pw_hash, S.pw_salt)))) throw await Re(e, T), new s(401, "\u624B\u673A\u53F7\u6216\u5BC6\u7801\u4E0D\u6B63\u786E");
    await Oe(e, T);
    let m = fe(),
      g = Date.now();
    return await e.DB.batch([e.DB.prepare("DELETE FROM diy_sessions WHERE expires_at < ?").bind(g), e.DB.prepare("INSERT INTO diy_sessions (token_hash, acct, expires_at, created_at) VALUES (?,?,?,?)").bind(await ge(m), S.id, g + ze * 36e5, g), e.DB.prepare("UPDATE diy_accounts SET last_login = ? WHERE id = ?").bind(_e(), S.id), e.DB.prepare("DELETE FROM diy_sessions WHERE acct=? AND token_hash NOT IN (SELECT token_hash FROM diy_sessions WHERE acct=? AND expires_at>=? ORDER BY created_at DESC,rowid DESC LIMIT 2)").bind(S.id,S.id,g)]), r({
      ok: !0
    }, 200, {
      "Set-Cookie": et(m, ze * 3600)
    });
  }
  let u = await o.reqdbHead(e),
    c = await nt(e, u);
  if (f === "/status" && n === "GET") return r({
    openRegister: !!c.openRegister,
    majors: (u?.taxonomy?.majors || []).map(l => ({
      id: l.id,
      zh: l.zh,
      en: l.en
    }))
  });
  if (f === "/register" && n === "POST") {
    if (!c.openRegister) throw new s(403, "\u6682\u672A\u5F00\u653E\u6CE8\u518C\uFF0C\u8BF7\u8054\u7CFB\u67AB\u7434\u987E\u95EE");
    let l = "diyreg|" + p,
      v = Date.now(),
      T = await e.DB.prepare("SELECT count, updated_at FROM login_attempts WHERE key = ?").bind(l).first(),
      A = T && v - T.updated_at < 36e5 ? T.count : 0;
    if (A >= 5) throw new s(429, "\u6CE8\u518C\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");
    let S = await a(t),
      E = U(S.phone, 20);
    if (!Un.test(E)) throw new s(400, "\u8BF7\u8F93\u5165 11 \u4F4D\u624B\u673A\u53F7");
    let m = U(S.name, 40);
    if (!m) throw new s(400, "\u8BF7\u586B\u5199\u59D3\u540D");
    let g = re(S.password);
    if (g) throw new s(400, g);
    if (!S.agree) throw new s(400, "请先同意枫琴规划老师就留学申请事宜与你联系");
    if (await e.DB.prepare("SELECT 1 FROM diy_accounts WHERE phone = ?").bind(E).first()) throw new s(409, "\u8BE5\u624B\u673A\u53F7\u5DF2\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55");
    let k = (u?.taxonomy?.majors || []).map(C => C.id),
      rawUtm = S.utm && typeof S.utm === "object" && !Array.isArray(S.utm) ? S.utm : {},
      cleanUtm = {
        utm_source: U(rawUtm.utm_source, 80),
        utm_medium: U(rawUtm.utm_medium, 80),
        utm_campaign: U(rawUtm.utm_campaign, 120),
        utm_content: U(rawUtm.utm_content, 120)
      },
      majorId = k.includes(S.majorId) ? S.majorId : k[0] || "",
      majorObj = (u?.taxonomy?.majors || []).find(C => C.id === majorId),
      M = {
        level: ["UG", "PG"].includes(S.level) ? S.level : "PG",
        majorId,
        season: U(S.season, 30),
        wechat: U(S.wechat, 60),
        utm: cleanUtm,
        onboarding: { step: 1, appId: "", skipped: !1, dismissed: !1, tasksDone: !1, aiDone: !1, completedAt: "" }
      },
      P = await H(S.password),
      R = "diy-" + fe(9).replace(/[^A-Za-z0-9]/g, "").slice(0, 12),
      nowIso = _e(),
      leadPayload = {
        lead_type: "diy_register",
        product: "apply",
        name: m,
        contact: M.wechat && M.wechat !== E ? `${E} / 微信:${M.wechat}` : E,
        stage: [M.level === "UG" ? "本科" : "硕士/研究生", M.season].filter(Boolean).join(" · "),
        direction: majorObj ? majorObj.zh : majorId,
        note: "新注册申请工作站免费体验版",
        ...cleanUtm,
        landing: "/login"
      };
    if (S.autoLogin === !0) {
      let tok = fe();
      await e.DB.batch([
        e.DB.prepare("INSERT INTO diy_accounts (id, phone, name, pw_hash, pw_salt, active, must_change, profile, grants, requests, created_at, last_login) VALUES (?,?,?,?,?,1,0,?,?,?,?,?)").bind(R, E, m, P.hash, P.salt, JSON.stringify(M), JSON.stringify({plan:"free",cycle_key:"free",unlocked_school_ids:c.freeSchools||[]}), "[]", nowIso, nowIso),
        e.DB.prepare("INSERT INTO login_attempts (key, count, locked_until, updated_at) VALUES (?,?,0,?) ON CONFLICT(key) DO UPDATE SET count = excluded.count, updated_at = excluded.updated_at").bind(l, A + 1, A ? T.updated_at : v),
        e.DB.prepare("DELETE FROM diy_sessions WHERE expires_at < ?").bind(v),
        e.DB.prepare("INSERT INTO diy_sessions (token_hash, acct, expires_at, created_at) VALUES (?,?,?,?)").bind(await ge(tok), R, v + ze * 36e5, v)
      ]);
      await d(e, "diy:" + R, "diy-register", "diy", R, E.slice(0, 3) + "****" + E.slice(-4));
      fqBrandHubRelay(e, o.ctx, "/t/lead", leadPayload, t);
      return r({
        ok: !0,
        autoLogin: !0
      }, 200, {
        "Set-Cookie": et(tok, ze * 3600)
      });
    }
    await e.DB.batch([e.DB.prepare("INSERT INTO diy_accounts (id, phone, name, pw_hash, pw_salt, active, must_change, profile, grants, requests, created_at, last_login) VALUES (?,?,?,?,?,1,0,?,?,?,?,NULL)").bind(R, E, m, P.hash, P.salt, JSON.stringify(M), JSON.stringify({plan:"free",cycle_key:"free",unlocked_school_ids:c.freeSchools||[]}), "[]", nowIso), e.DB.prepare("INSERT INTO login_attempts (key, count, locked_until, updated_at) VALUES (?,?,0,?) ON CONFLICT(key) DO UPDATE SET count = excluded.count, updated_at = excluded.updated_at").bind(l, A + 1, A ? T.updated_at : v)]);
    await d(e, "diy:" + R, "diy-register", "diy", R, E.slice(0, 3) + "****" + E.slice(-4));
    fqBrandHubRelay(e, o.ctx, "/t/lead", leadPayload, t);
    return r({
      ok: !0
    });
  }
  let h = await Ne(e, t);
  if (!h) throw new s(401, "\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55");
  let y = h.acct;
  y.entitlements=fqDiyEntitlements(c,y);
  if (f === "/logout" && n === "POST") return await e.DB.prepare("DELETE FROM diy_sessions WHERE token_hash = ?").bind(h.tokenHash).run(), r({
    ok: !0
  }, 200, {
    "Set-Cookie": et("", 0)
  });
  if (f === "/password" && n === "POST") {
    let l = await a(t),
      v = await e.DB.prepare("SELECT pw_hash, pw_salt FROM diy_accounts WHERE id = ?").bind(y.id).first();
    if (!(await ae(String(l.old || ""), v.pw_hash, v.pw_salt))) throw new s(400, "\u5F53\u524D\u5BC6\u7801\u4E0D\u6B63\u786E");
    let T = re(l.new);
    if (T) throw new s(400, T);
    let A = await H(l.new);
    return await e.DB.batch([e.DB.prepare("UPDATE diy_accounts SET pw_hash = ?, pw_salt = ?, must_change = 0 WHERE id = ?").bind(A.hash, A.salt, y.id), e.DB.prepare("DELETE FROM diy_sessions WHERE acct = ? AND token_hash != ?").bind(y.id, h.tokenHash)]), r({
      ok: !0
    });
  }
  if (f === "/bootstrap" && n === "GET") {
    const openKey = y.entitlements.allSchools ? "ALL" : (u?.schools || []).filter(sch => qt(c, y, sch.id)).map(sch => sch.id).join(","),
      diyRev = u?._rawRev ? `diy:${y.id}:${u._rawRev}:${fqFastRev(openKey)}` : "",
      clientRev = new URL(t.url).searchParams.get("reqRev") || "";
    let T = (await e.DB.prepare("SELECT tbl, data FROM diy_records WHERE acct = ?").bind(y.id).all()).results,
      A = Object.fromEntries(Gt.map(E => [E, []]));
    for (let E of T) A[E.tbl] && A[E.tbl].push(JSON.parse(E.data));
    let S = ce.filter(E => jn(c, y, E.id));
    const cfgOut = {
      qr: c.qr,
      advisorWechat: U(c.advisorWechat, 60),
      shopUrl: Ft(c.shopUrl),
      shopLabel: U(c.shopLabel, 40),
      serviceTitle: c.serviceTitle,
      serviceText: c.serviceText,
      freeSchools: c.freeSchools,
      freeSchoolQuota: Math.min(100, Math.max(1, Number(c.freeSchoolQuota) || 3)),
      starterSchoolQuota: Math.min(100, Math.max(1, Number(c.starterSchoolQuota) || 5)),
      proSchoolQuota: Math.min(100, Math.max(1, Number(c.proSchoolQuota) || 8)),
      escortSchoolQuota: Math.max(0, Math.min(500, Math.floor(Number(c.escortSchoolQuota) || 0))),
      majorSchools: c.majorSchools || fqDiyDefaultMajorSchools,
      freeTemplates: c.freeTemplates.filter(E => S.some(m => m.id === E))
    };
    if (diyRev && clientRev === diyRev) {
      return r({
        me: y,
        data: A,
        templates: S,
        lockedTemplates: ce.length - S.length,
        config: cfgOut,
        reqdb: null,
        reqdbUnchanged: !0,
        reqRev: diyRev
      });
    }
    const l=(u?.schools||[]).map(school=>{
      if(qt(c,y,school.id)) {const result={...fqReqdbStudentSchool(school),open:true};delete result.recordCount;return result;}
      const lockedNotOffered=school.notOffered&&typeof school.notOffered==='object'?Object.fromEntries(Object.keys(school.notOffered).map(k=>[k,true])):{};
      return {id:school.id,abbr:school.abbr,en:school.en,zh:school.zh,country:school.country,city_zh:school.city_zh,system:school.system,majors:school.majors,levels:school.levels,order:school.order,offers:school.offers,related:school.related,notOffered:lockedNotOffered,recordCount:school.recordCount,logo:school.logo||'',logoBg:school.logoBg||'',portalCount:(school.portals||[]).length,portalPlatforms:[...new Set((school.portals||[]).map(portal=>portal.platform))],open:false};
    });
    const v=[];
    return r({
      me: y,
      data: A,
      templates: S,
      lockedTemplates: ce.length - S.length,
      config: cfgOut,
      reqRev: diyRev,
      reqdb: {
        taxonomy: {...(u?.taxonomy || {
          majors: [],
          levels: [],
          cats: []
        }), platforms:fqValidatePlatforms(u?.taxonomy?.platforms ?? undefined)},
        schools: l,
        records: v
      }
    });
  }
  if (y.mustChange) throw new s(403, '请先修改初始密码', {mustChange:true});
  if (n==='GET' && (f==='/export'||f.startsWith('/reqdb/school/'))) return fqDiyMemberRoute(t,e,f,n,y,c,u,o);
  const routed=await fqDiyMemberRoute(t,e,f,n,y,c,u,o);
  if(routed)return routed;
  if(n!=='GET'&&y.entitlements.readOnly&&!['/redeem','/request','/delete-self'].includes(f))throw new s(403,'会员已到期，当前只读',{expired:true});
  throw new s(404, "\u63A5\u53E3\u4E0D\u5B58\u5728");
}
async function fqDiyLegacyAdmin(t, e, i, n, o, r) {
  let {
      json: s,
      HttpError: a,
      body: d,
      audit: p
    } = r,
    f = await r.reqdbHead(e);
  if (i === "/config" && n === "PUT") {
    let c = await d(t),
      h = await nt(e, f),
      y = new Set((f?.schools || []).map(l => l.id)),
      w = new Set(ce.map(l => l.id)),
      mIds = new Set((f?.taxonomy?.majors || []).map(l => l.id));
    h.quotaModelVersion = 2;
    if ("qr" in c) {
      let l = String(c.qr || "");
      if (l && !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(l)) throw new a(400, "\u4E8C\u7EF4\u7801\u56FE\u7247\u683C\u5F0F\u4E0D\u5BF9");
      if (l.length > 6e5) throw new a(400, "\u4E8C\u7EF4\u7801\u56FE\u7247\u8BF7\u5C0F\u4E8E 400 KB");
      h.qr = l;
    }
    if ("advisorWechat" in c) h.advisorWechat = U(c.advisorWechat, 60);
    if ("shopUrl" in c) {
      let l = String(c.shopUrl || "").trim();
      if (l) {
        fqDiyUrls(l, "shopUrl");
        h.shopUrl = l.slice(0, 500);
      } else h.shopUrl = "";
    }
    if ("shopLabel" in c) h.shopLabel = U(c.shopLabel, 40);
    if ("freeSchoolQuota" in c && c.freeSchoolQuota !== "" && c.freeSchoolQuota !== null && c.freeSchoolQuota !== undefined) {
      h.freeSchoolQuota = fqDiyInt(Number(c.freeSchoolQuota), 1, 100, 3);
    }
    if ("starterSchoolQuota" in c && c.starterSchoolQuota !== "" && c.starterSchoolQuota !== null && c.starterSchoolQuota !== undefined) {
      h.starterSchoolQuota = fqDiyInt(Number(c.starterSchoolQuota), 1, 100, 5);
    }
    if ("proSchoolQuota" in c && c.proSchoolQuota !== "" && c.proSchoolQuota !== null && c.proSchoolQuota !== undefined) {
      h.proSchoolQuota = fqDiyInt(Number(c.proSchoolQuota), 1, 100, 8);
    }
    if ("escortSchoolQuota" in c && c.escortSchoolQuota !== "" && c.escortSchoolQuota !== null && c.escortSchoolQuota !== undefined) {
      h.escortSchoolQuota = fqDiyInt(Number(c.escortSchoolQuota), 0, 500, 0);
    }
    if ("majorSchools" in c && c.majorSchools && typeof c.majorSchools === "object" && !Array.isArray(c.majorSchools)) {
      let nextMaj = Object.assign({}, h.majorSchools || fqDiyDefaultMajorSchools);
      for (let [mk, arr] of Object.entries(c.majorSchools)) {
        if ((mIds.size === 0 || mIds.has(mk)) && Array.isArray(arr)) {
          nextMaj[mk] = [...new Set(arr.filter(sid => typeof sid === "string" && y.has(sid)))].slice(0, 20);
        }
      }
      h.majorSchools = nextMaj;
    }
    return Array.isArray(c.freeSchools) && (h.freeSchools = c.freeSchools.filter(l => y.has(l))), Array.isArray(c.freeTemplates) && (h.freeTemplates = c.freeTemplates.filter(l => w.has(l))), "openRegister" in c && (h.openRegister = !!c.openRegister), "serviceTitle" in c && (h.serviceTitle = U(c.serviceTitle, 60) || "\u67AB\u7434\u97F3\u4E50\u7559\u5B66\u5168\u7A0B\u670D\u52A1"), "serviceText" in c && (h.serviceText = U(c.serviceText, 300)), await e.DB.prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('diy:config', ?)").bind(JSON.stringify(h)).run(), await p(e, o.id, "diy-config"), s({
      ok: !0,
      config: h
    });
  }
  let u;
  if (u = i.match(/^\/accounts\/([A-Za-z0-9_-]+)(?:\/([a-z]+))?$/)) {
    let [, c, h] = u,
      y = await e.DB.prepare("SELECT * FROM diy_accounts WHERE id = ?").bind(c).first();
    if (!y) throw new a(404, "\u627E\u4E0D\u5230\u8BE5 DIY \u5B66\u5458");
    let w = it(y);
    if (h === "reset" && n === "POST") {
      let l = ee(),
        v = await H(l);
      return await e.DB.batch([e.DB.prepare("UPDATE diy_accounts SET pw_hash = ?, pw_salt = ?, must_change = 1 WHERE id = ?").bind(v.hash, v.salt, c), e.DB.prepare("DELETE FROM diy_sessions WHERE acct = ?").bind(c)]), await p(e, o.id, "diy-reset", "diy", c, w.name), s({
        ok: !0,
        password: l
      });
    }
    if (!h && n === "DELETE") return await e.DB.batch([e.DB.prepare("DELETE FROM diy_records WHERE acct = ?").bind(c), e.DB.prepare("DELETE FROM diy_sessions WHERE acct = ?").bind(c), e.DB.prepare("DELETE FROM diy_accounts WHERE id = ?").bind(c)]), await p(e, o.id, "diy-delete", "diy", c, w.name), s({
      ok: !0
    });
  }
  throw new a(404, "\u63A5\u53E3\u4E0D\u5B58\u5728");
}

// DIY 2.0: pure entitlement contract shared with the isolated DIY AI adapter.
const fqDiyPlans=['free','starter_599','pro_899','escort_1299'];
const fqDiyDayMs=86400000;
function fqDiyEntitlements(cfg,acct,nowMs=Date.now()) {
  cfg=cfg||{};const grants=typeof acct?.grants==='string'?tt(acct.grants,{}):(acct?.grants||{});
  const plan=fqDiyPlans.includes(grants.plan)?grants.plan:'free',rank=fqDiyPlans.indexOf(plan);
  const legacy=grants.all===true&&(!grants.plan||(plan==='free'&&!grants.expires_at));
  const exp=Date.parse(grants.expires_at),expired=!legacy&&rank>0&&(!Number.isFinite(exp)||exp<=nowMs);
  const effective=legacy?2:expired?0:rank,paid=effective>0;
  const ids=[...(expired?[]:(Array.isArray(cfg.freeSchools)?cfg.freeSchools:[])),...(Array.isArray(grants.schools)?grants.schools:[]),...(Array.isArray(grants.unlocked_school_ids)?grants.unlocked_school_ids:[])];
  const unlockedSchoolIds=[...new Set(ids.filter(id=>typeof id==='string'&&Dn.test(id)))];
  const daysLeft=rank>0&&Number.isFinite(exp)?Math.max(0,Math.ceil((exp-nowMs)/fqDiyDayMs)):null;
  const addon=value=>Number.isSafeInteger(value)&&value>0?Math.min(value,100000):0;
  const clampQ=(val,fb)=>{const n=Number(val);return Number.isFinite(n)&&n>=1?Math.min(100,Math.floor(n)):fb;};
  const escortQ=Number(cfg.escortSchoolQuota)||0;
  const allSchools=!expired&&(grants.all===true||legacy||(effective===3&&escortQ<=0));
  const schoolQuota=allSchools?9999:effective===3?Math.min(500,Math.max(1,Math.floor(escortQ))):effective===2?clampQ(cfg.proSchoolQuota,8):effective===1?clampQ(cfg.starterSchoolQuota,5):clampQ(cfg.freeSchoolQuota,3);
  return {plan,planEffective:expired?'expired':legacy?'pro_899':plan,expiresAt:Number.isFinite(exp)?new Date(exp).toISOString():null,daysLeft,renewingWindow:daysLeft>0&&daysLeft<=30,expired,readOnly:expired,
    cycleKey:typeof grants.cycle_key==='string'&&grants.cycle_key?grants.cycle_key:'free',appLimit:paid||expired?30:3,schoolQuota,allSchools,allTemplates:paid,multiSubmission:paid,
    hasRepertoire:effective>=2,hasRecommenders:effective>=2,hasEssayVersions:effective>=2,cleanPdf:paid||(!expired&&grants.report===true),hasVoucher:effective===3,
    aiFlashLimit:expired?0:([2,15,80,200][effective]+addon(grants.addon_ai_flash)),aiProLimit:expired?0:([0,0,20,60][effective]+addon(grants.addon_ai_pro)),unlockedSchoolIds,voucherState:grants.voucher_state||null,deductionCredit:grants.deduction_credit||null};
}
function fqDiyAccount(row,cfg){const acct=it(row);acct.entitlements=fqDiyEntitlements(cfg,acct);return acct;}
async function fqDiyRaw(env,id){const row=await env.DB.prepare('SELECT * FROM diy_accounts WHERE id=?').bind(id).first();if(!row)throw new I(404,'DIY账号不存在');return row;}
function fqDiyMask(phone){return String(phone||'').slice(0,3)+'****'+String(phone||'').slice(-4);}
function fqDiyObject(value){if(!value||typeof value!=='object'||Array.isArray(value))throw new I(400,'请求格式无效');return value;}
function fqDiyInt(value,min,max,fallback){if(value===undefined)return fallback;if(!Number.isSafeInteger(value)||value<min||value>max)throw new I(400,'数值超出允许范围');return value;}
function fqDiyAudit(env,actor,action,accountId,detail={}) {
  const key='diy:audit:'+Date.now()+':'+fqDiyRandom(6);
  const value={at:_e(),actor,action,accountId,...detail};
  return {key,value,statement:env.DB.prepare('INSERT INTO meta(key,value) VALUES(?,?)').bind(key,JSON.stringify(value))};
}
function fqDiyRandom(length){const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return Array.from(crypto.getRandomValues(new Uint8Array(length)),value=>alphabet[value&31]).join('');}
async function fqDiyHash(text){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))),value=>value.toString(16).padStart(2,'0')).join('');}
// Account revision is the transaction fence for all member mutations and conversion.
// Every following statement is conditional on this token; a failed CAS changes nothing.
async function fqDiyTxn(env,row,patch,actor,action,detail={},extra=()=>[],extraGuard={sql:'',values:[]},allowMustChange=false) {
  if(!allowMustChange&&(!row.active||row.converted_to))throw new I(409,'账号已停用或转正');
  const token=crypto.randomUUID(),grants={...tt(row.grants,{}),...(patch.grants||{}),_revision:token};
  const profile=patch.profile===undefined?row.profile:JSON.stringify(patch.profile),requests=patch.requests===undefined?row.requests:JSON.stringify(patch.requests);
  const active=patch.active===undefined?row.active:patch.active,converted=patch.convertedTo===undefined?row.converted_to:patch.convertedTo;
  const audit=fqDiyAudit(env,actor,action,row.id,detail);
  const guard="EXISTS(SELECT 1 FROM diy_accounts WHERE id=? AND json_extract(grants,'$._revision')=?)",bind=[row.id,token];
  const context={guard,bind,token,grants};
  const first=env.DB.prepare("UPDATE diy_accounts SET grants=?,profile=?,requests=?,active=?,converted_to=?,name=? WHERE id=? AND grants IS ? AND profile IS ? AND requests IS ? AND active=? AND converted_to IS ?"+(allowMustChange?'':' AND must_change=0')+" AND must_change=?"+extraGuard.sql)
    .bind(JSON.stringify(grants),profile,requests,active,converted,patch.name??row.name,row.id,row.grants,row.profile,row.requests,row.active,row.converted_to,row.must_change,...extraGuard.values);
  const statements=[first,...extra(context),env.DB.prepare('INSERT INTO meta(key,value) SELECT ?,? WHERE '+guard).bind(audit.key,JSON.stringify(audit.value),...bind),env.DB.prepare("INSERT INTO audit(at,user_id,action,tbl,rec_id,detail) SELECT ?,?,?,'diy',?,? WHERE "+guard).bind(audit.value.at,actor,'diy-'+action,row.id,JSON.stringify(detail).slice(0,500),...bind)];
  if(patch.deleteSelf)statements.push(env.DB.prepare('DELETE FROM diy_accounts WHERE id=? AND '+guard).bind(row.id,...bind));
  const result=await env.DB.batch(statements);
  if(result[0].meta.changes!==1)throw new I(409,'账号或权益已变化，请刷新后重试');
  return patch.deleteSelf?null:fqDiyRaw(env,row.id);
}
async function fqDiyRate(env,key,limit,windowMs=3600000) {
  const now=Date.now();
  const result=await env.DB.prepare('INSERT INTO login_attempts(key,count,locked_until,updated_at) VALUES(?,1,0,?) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN updated_at<=? THEN 1 ELSE count+1 END,updated_at=CASE WHEN updated_at<=? THEN excluded.updated_at ELSE updated_at END WHERE updated_at<=? OR count<?').bind(key,now,now-windowMs,now-windowMs,now-windowMs,limit).run();
  if(!result.meta.changes)throw new I(429,'操作过于频繁，请稍后再试');
}
async function fqDiyWatermark(env,o,id,acct){
  const records=await o.reqdbSchool(env,id),hash=await fqDiyHash(acct.id+':'+id),bits=parseInt(hash.slice(0,4),16).toString(2).padStart(16,'0'),mark=[...bits].map(bit=>bit==='0'?'\u200b':'\u200c').join('');
  return records.map(record=>{record=fqSanitizeStudentRecord(record);const text=String(record.zh||''),at=text.indexOf('\n');return {...record,zh:at<0?text+mark:text.slice(0,at)+mark+text.slice(at)};});
}
async function fqDiyRenew(row,cfg,plan,days,orderId,mode='extend',allowAdminOverride=false,reissueVoucher=false) {
  const old=tt(row.grants,{}),ent=fqDiyEntitlements(cfg,{grants:old}),now=Date.now(),nowIso=new Date(now).toISOString(),rank=fqDiyPlans.indexOf(plan);
  if(allowAdminOverride&&plan==='free')return {...old,all:false,plan:'free',expires_at:null,cycle_key:'free',unlocked_school_ids:ent.unlockedSchoolIds};
  if(rank<1)throw new I(400,'会员档位无效');
  const currentRank=old.all&&!old.expires_at?2:fqDiyPlans.indexOf(ent.plan);
  if(!ent.expired&&currentRank>rank&&!(allowAdminOverride&&mode==='reset'))throw new I(400,'当前已享有更高档位会员，无需降级兑换');
  const extend=mode==='extend'&&!ent.expired&&ent.plan===plan&&Number.isFinite(Date.parse(old.expires_at));
  const next={...old,plan,expires_at:new Date((extend?Date.parse(old.expires_at):now)+days*fqDiyDayMs).toISOString(),cycle_key:extend?(old.cycle_key||orderId):orderId,unlocked_school_ids:ent.unlockedSchoolIds};
  if(plan==='escort_1299'){
    const prevV=old.voucher_state&&typeof old.voucher_state==='object'?old.voucher_state:null;
    if(!prevV){
      next.voucher_state={orderId,status:'available',issuedAt:nowIso};
    }else if(prevV.status==='available'||prevV.status==='booked'){
      next.voucher_state=prevV;
    }else if(prevV.status==='used'&&allowAdminOverride&&reissueVoucher&&orderId&&orderId!==prevV.orderId){
      next.voucher_history=[...(Array.isArray(old.voucher_history)?old.voucher_history:[]),prevV];
      next.voucher_state={orderId,status:'available',issuedAt:nowIso,reissuedFromOrderId:prevV.orderId};
    }else{
      next.voucher_state=prevV;
    }
    const prevC=old.deduction_credit&&typeof old.deduction_credit==='object'?old.deduction_credit:null;
    const prevActiveCredit=prevC&&prevC.status==='available'&&!prevC.appliedStudentId&&Number.isFinite(Date.parse(prevC.expiresAt))&&Date.parse(prevC.expiresAt)>now;
    if(!prevC){
      next.deduction_credit={orderId,accountId:row.id,amount:1299,issuedAt:nowIso,expiresAt:new Date(now+548*fqDiyDayMs).toISOString(),status:'available',appliedStudentId:null};
    }else if(prevC.status==='applied'||prevC.appliedStudentId||prevActiveCredit||!orderId||orderId===prevC.orderId){
      next.deduction_credit=prevC;
    }else{
      next.deduction_history=[...(Array.isArray(old.deduction_history)?old.deduction_history:[]),{...prevC,status:prevC.status==='available'?'expired':prevC.status}];
      next.deduction_credit={orderId,accountId:row.id,amount:1299,issuedAt:nowIso,expiresAt:new Date(now+548*fqDiyDayMs).toISOString(),status:'available',appliedStudentId:null};
    }
  }
  return next;
}
async function fqDiyMemberRoute(request,env,path,method,acct,cfg,head,o) {
  const ent=acct.entitlements||fqDiyEntitlements(cfg,acct),ip=request.headers.get('CF-Connecting-IP')||'local';
  if(path==='/reqdb/query'&&method==='GET'){
    if(acct.mustChange)throw new I(403,'请先修改初始密码',{mustChange:true});
    await fqDiyRate(env,'diyreq|'+acct.id,80);
    const country=new URL(request.url).searchParams.get('country')||'',schools=(head?.schools||[]).filter(s=>(!country||s.country===country)&&qt(cfg,acct,s.id)),blobs=await fqReqdbBlobs(env,schools.map(s=>s.id)),records=[],watermarks={};
    for(const school of schools){watermarks[school.id]=fqDiyMask(acct.phone);records.push(...await fqDiyWatermark(env,{reqdbSchool:async()=>fqReqdbBlobRecords(blobs,school.id).filter(r=>r.school===school.id)},school.id,acct));}
    return o.json({ok:true,records,watermarks});
  }
  if(path==='/export'&&method==='GET'){
    await fqDiyRate(env,'diyexport|'+acct.id,10);
    const data=await fqDiyData(env,acct.id),event=fqDiyAudit(env,'diy:'+acct.id,'export',acct.id);
    await env.DB.batch([event.statement,env.DB.prepare("INSERT INTO audit(at,user_id,action,tbl,rec_id,detail) VALUES(?,?,'diy-export','diy',?,'')").bind(event.value.at,'diy:'+acct.id,acct.id)]);
    const account=Object.fromEntries(['id','name','level','majorId','season','currentSchool','grade','countries','lang','wechat','wechatAdded','budgetNote','entitlements'].map(key=>[key,acct[key]]));account.phone=fqDiyMask(acct.phone);
    return o.json({format:'fq-diy-backup-v2',exportedAt:_e(),account,data},200,{'Content-Disposition':'attachment; filename="diy-backup.json"'});
  }
  const schoolMatch=path.match(/^\/reqdb\/school\/([A-Za-z0-9_-]+)$/);
  if(schoolMatch&&method==='GET'){
    const id=schoolMatch[1];if(!(head?.schools||[]).some(school=>school.id===id))throw new I(404,'院校不存在');
    if(!qt(cfg,acct,id))throw new I(403,'该院校尚未开通');
    await fqDiyRate(env,'diyreq|'+acct.id,80);
    if(ent.allSchools&&!ent.unlockedSchoolIds.includes(id)){
      for(let attempt=0;attempt<2;attempt++){
        try{
          const row=await fqDiyRaw(env,acct.id);
          await fqDiyTxn(env,row,{grants:{unlocked_school_ids:[...new Set([...fqDiyEntitlements(cfg,it(row)).unlockedSchoolIds,id])]}},'diy:'+acct.id,'school-view',{schoolId:id});
          break;
        }catch(error){if(error.status===409)continue;throw error;}
      }
    }
    return o.json({ok:true,schoolId:id,watermark:fqDiyMask(acct.phone),records:await fqDiyWatermark(env,o,id,acct)});
  }
  if(acct.mustChange)return undefined;
  if(path==='/redeem'&&method==='POST')return fqDiyRedeem(request,env,acct,cfg,o,ip);
  if(ent.readOnly&&method!=='GET'&&!['/request','/delete-self'].includes(path))throw new I(403,'会员已到期，当前只读',{expired:true});
  if(path==='/reqdb/unlock'&&method==='POST'){
    const body=fqDiyObject(await fqDiyReadBody(request,64*1024)),id=body.schoolId;
    if(typeof id!=='string'||!(head?.schools||[]).some(school=>school.id===id))throw new I(400,'院校不存在');
    await fqDiyRate(env,'diyunlock|'+acct.id,20);
    for(let attempt=0;attempt<3;attempt++){
      const row=await fqDiyRaw(env,acct.id),fresh=fqDiyEntitlements(cfg,it(row));
      if(fresh.readOnly)throw new I(403,'会员已到期，当前只读',{expired:true});
      if(fresh.unlockedSchoolIds.includes(id))return o.json({ok:true,unlockedSchoolIds:fresh.unlockedSchoolIds,school:{...fqReqdbStudentSchool(head.schools.find(s=>s.id===id)),open:true},records:await fqDiyWatermark(env,o,id,acct)});
      if(!fresh.allSchools&&fresh.unlockedSchoolIds.length>=fresh.schoolQuota)throw new I(403,fresh.planEffective==='free'?`免费体验版最多自选解锁 ${fresh.schoolQuota} 所院校要求，升级启航版（${Number(cfg.starterSchoolQuota)||5} 所）、联申进阶版（${Number(cfg.proSchoolQuota)||8} 所）或尊享护航版（全库不限）即可继续解锁`:fresh.planEffective==='starter_599'?`当前启航版最多解锁 ${fresh.schoolQuota} 所院校要求，升级联申进阶版（${Number(cfg.proSchoolQuota)||8} 所）或尊享护航版（全库不限）即可继续解锁`:`当前套餐最多解锁 ${fresh.schoolQuota} 所院校要求，升级尊享护航版即可解锁整座院校库`);
      const ids=[...fresh.unlockedSchoolIds,id];
      try{await fqDiyTxn(env,row,{grants:{unlocked_school_ids:ids}},'diy:'+acct.id,'school-unlock',{schoolId:id});}catch(error){if(error.status===409&&attempt<2)continue;throw error;}
      return o.json({ok:true,unlockedSchoolIds:ids,school:{...fqReqdbStudentSchool(head.schools.find(s=>s.id===id)),open:true},records:await fqDiyWatermark(env,o,id,acct)});
    }
  }
  if(path==='/voucher/book'&&method==='POST'){
    const body=fqDiyObject(await fqDiyReadBody(request,64*1024)),row=await fqDiyRaw(env,acct.id),g=tt(row.grants,{}),current=fqDiyEntitlements(cfg,it(row));
    if(!current.hasVoucher||current.readOnly)throw new I(403,'当前套餐没有可用专家体检券');
    if(g.voucher_state?.status!=='available')throw new I(409,'该订单的专家体检券已预约或已核销');
    if(!['repertoire_schools','essay'].includes(body.choice))throw new I(400,'体检类型无效');
    const requests=tt(row.requests,[]);if(requests.length>=100)throw new I(409,'预约登记已达上限，请直接联系枫琴顾问');
    const voucher={...g.voucher_state,status:'booked',choice:body.choice,note:U(body.note,1000),bookedAt:_e()};
    requests.push({id:'req-'+crypto.randomUUID(),kind:'voucher',orderId:voucher.orderId,choice:body.choice,note:voucher.note,at:_e(),done:false});
    const saved=await fqDiyTxn(env,row,{grants:{voucher_state:voucher},requests},'diy:'+acct.id,'voucher-book',{orderId:voucher.orderId});
    fqBrandHubRelay(env,o.ctx,'/t/lead',{
      lead_type:'diy_request',
      product:'apply',
      name:acct.name,
      contact:acct.wechat&&acct.wechat!==acct.phone?`${acct.phone} / 微信:${acct.wechat}`:acct.phone,
      stage:[acct.level==='UG'?'本科':'硕士/研究生',acct.season].filter(Boolean).join(' · '),
      direction:acct.majorId||'',
      note:`预约尊享专家体检券（${body.choice==='essay'?'文书精评':'选校与曲目评估'}）${voucher.note?' · '+voucher.note:''}`,
      ...(acct.utm||{}),
      landing:'/app/#voucher'
    },request);
    return o.json({ok:true,me:fqDiyAccount(saved,cfg)});
  }
  if(path==='/profile'&&method==='POST'){
    const body=fqDiyObject(await fqDiyReadBody(request,64*1024));
    for(let attempt=0;attempt<3;attempt++){
      const row=await fqDiyRaw(env,acct.id),fresh=it(row),profile={...tt(row.profile,{})};
      if(fqDiyEntitlements(cfg,fresh).readOnly)throw new I(403,'会员已到期，当前只读',{expired:true});
      const name=Object.hasOwn(body,'name')?U(body.name,40):fresh.name;if(!name)throw new I(400,'请填写姓名');
      profile.level=['UG','PG'].includes(body.level)?body.level:fresh.level;profile.majorId=(head?.taxonomy?.majors||[]).some(major=>major.id===body.majorId)?body.majorId:fresh.majorId;
      for(const [key,max] of [['season',30],['currentSchool',120],['grade',60],['countries',80],['lang',2000],['wechat',60],['budgetNote',300]])if(Object.hasOwn(body,key))profile[key]=U(body[key],max);
      if(Object.hasOwn(body,'wechatAdded'))profile.wechatAdded=!!body.wechatAdded;
      if(Object.hasOwn(body,'onboarding')){
        if(body.onboarding===null){delete profile.onboarding;}
        else{
          const ob=fqDiyObject(body.onboarding),prev=profile.onboarding&&typeof profile.onboarding==='object'&&!Array.isArray(profile.onboarding)?profile.onboarding:{};
          profile.onboarding={
            step:fqDiyInt(ob.step===undefined?prev.step||1:Number(ob.step),1,5,1),
            appId:ob.appId===undefined?(prev.appId||''):(typeof ob.appId==='string'&&(!ob.appId||Dn.test(ob.appId))?ob.appId:''),
            skipped:ob.skipped===undefined?!!prev.skipped:!!ob.skipped,
            dismissed:ob.dismissed===undefined?!!prev.dismissed:!!ob.dismissed,
            tasksDone:ob.tasksDone===undefined?!!prev.tasksDone:!!ob.tasksDone,
            aiDone:ob.aiDone===undefined?!!prev.aiDone:!!ob.aiDone,
            completedAt:ob.completedAt===undefined?(prev.completedAt||''):U(ob.completedAt,40)
          };
        }
      }
      let saved;
      try{saved=await fqDiyTxn(env,row,{name,profile},'diy:'+acct.id,'profile');}catch(error){if(error.status===409&&attempt<2)continue;throw error;}
      return o.json({ok:true,me:fqDiyAccount(saved,cfg)});
    }
  }
  if(path==='/delete-self'&&method==='POST'){
    const row=await fqDiyRaw(env,acct.id);
    await fqDiyTxn(env,row,{deleteSelf:true},'diy:'+acct.id,'delete-self',{},({guard,bind})=>[
      env.DB.prepare('DELETE FROM diy_records WHERE acct=? AND '+guard).bind(acct.id,...bind),
      env.DB.prepare('DELETE FROM diy_sessions WHERE acct=? AND '+guard).bind(acct.id,...bind)
    ]);
    return o.json({ok:true},200,{'Set-Cookie':et('',0)});
  }
  if(path==='/request'&&method==='POST'){
    const body=fqDiyObject(await fqDiyReadBody(request,64*1024));
    for(let attempt=0;attempt<3;attempt++){
      const row=await fqDiyRaw(env,acct.id),requests=tt(row.requests,[]),kind=Nn.includes(body.kind)?body.kind:'library',ref=kind==='school'?((head?.schools||[]).some(school=>school.id===body.ref)?body.ref:''):U(body.ref,40);
      if(!requests.some(item=>!item.done&&item.kind===kind&&item.ref===ref)){
        if(requests.length>=100)throw new I(409,'预约登记已达上限，请直接联系枫琴顾问');requests.push({id:'req-'+crypto.randomUUID(),kind,ref,at:_e(),done:false});
        try{await fqDiyTxn(env,row,{requests},'diy:'+acct.id,'request',{kind});}catch(error){if(error.status===409&&attempt<2)continue;throw error;}
        const kindZh={school:'解锁院校要求',template:'解锁申请模板',report:'导出无水印报告',library:'解锁院校库',service:'全程申请服务/升级咨询'}[kind]||kind;
        fqBrandHubRelay(env,o.ctx,'/t/lead',{
          lead_type:'diy_request',
          product:'apply',
          name:acct.name,
          contact:acct.wechat&&acct.wechat!==acct.phone?`${acct.phone} / 微信:${acct.wechat}`:acct.phone,
          stage:[acct.level==='UG'?'本科':'硕士/研究生',acct.season].filter(Boolean).join(' · '),
          direction:acct.majorId||'',
          note:`工作站内发起顾问/升级请求：${kindZh}${ref?'（'+ref+'）':''}`,
          ...(acct.utm||{}),
          landing:'/app/#request'
        },request);
      }
      return o.json({ok:true,requests});
    }
  }
  const recordMatch=path.match(/^\/t\/([A-Za-z]+)\/([A-Za-z0-9_-]+)$/);
  if(recordMatch)return fqDiyRecord(request,env,acct,cfg,head,recordMatch[1],recordMatch[2],method,o);
}
async function fqDiyData(env,id){const data=Object.fromEntries(Gt.map(table=>[table,[]]));for(const row of (await env.DB.prepare('SELECT tbl,data FROM diy_records WHERE acct=?').bind(id).all()).results)if(data[row.tbl])data[row.tbl].push(JSON.parse(row.data));return data;}

// Validate URLs before truncating or selecting fields, including nested parts/versions.
function fqDiyUrls(value,key='',depth=0){
  if(depth>20)throw new I(400,'嵌套内容过深');
  if(value&&typeof value==='object'){for(const [k,v] of Object.entries(value))fqDiyUrls(v,k,depth+1);return;}
  if(/(?:url|link|web)$/i.test(key)&&value!==undefined&&value!==null&&String(value).trim()){
    const text=String(value).trim();let url;try{url=new URL(text);}catch{}
    if(!/^https?:\/\//i.test(text)||!url||!['http:','https:'].includes(url.protocol))throw new I(400,'链接仅支持 http:// 或 https://');
  }
}
const fqDiyFields={
  apps:'schoolId name schoolName program majorId level system deadline stage note customReqUrl customReqNote parts reqConfirmed outcome decision',
  submissions:'platform name status submittedAt receivedAt ref note applicationId portalUrl',
  rounds:'applicationId kind platform deadline date location status note',
  repertoire:'composer title duration applicationIds round status link note',
  recommenders:'name title phone email relation course duration bio note',
  refRequests:'recommenderId target status invitedAt dueAt note',
  docs:'title type link text wordLimit brief dueDate submissionId applicationIds parentDocumentId currentVersionId ai',
  versions:'documentId no kind text words link fileName note',
  mats:'title kind status link note applicationIds roundIds versions',
  tasks:'appId applicationId submissionId roundId documentId title due dueDate category status src note dependsOn semanticKey ai',
  activity:'applicationId text at'
};
const fqDiyRefTables={appId:'apps',applicationId:'apps',applicationIds:'apps',submissionId:'submissions',roundId:'rounds',roundIds:'rounds',documentId:'docs',parentDocumentId:'docs',currentVersionId:'versions',recommenderId:'recommenders',dependsOn:'tasks'};
function fqDiyRefs(record,table,data,errorStatus=400){
  for(const [key,target] of Object.entries(fqDiyRefTables)){
    if(record[key]===undefined||record[key]===null||record[key]==='')continue;
    const ids=key.endsWith('Ids')||key==='dependsOn'?record[key]:[record[key]];
    if(!Array.isArray(ids)||ids.length>300||ids.some(id=>typeof id!=='string'||!Dn.test(id)||!data[target].some(item=>item.id===id)))throw new I(errorStatus,'关联记录不存在或不属于本账号');
  }
  if(table==='apps')for(const part of record.parts||[]){
    fqDiyObject(part);
    for(const key of ['submissionId','roundId','documentId'])if(part[key]&&!data[fqDiyRefTables[key]].some(item=>item.id===part[key]))throw new I(errorStatus,'提交项关联记录不属于本账号');
  }
  if(table==='versions'&&data.docs.some(doc=>doc.currentVersionId===record.id&&doc.id!==record.documentId))throw new I(errorStatus,'当前版本不能移到其他文书');
  if(table==='docs'&&record.currentVersionId&&!data.versions.some(v=>v.id===record.currentVersionId&&v.documentId===record.id))throw new I(errorStatus,'文书版本关联无效');
}
function fqDiySanitizeAi(value){
  if(value===undefined||value===null)return null;
  if(typeof value==='boolean')return value;
  fqDiyObject(value);
  if(JSON.stringify(value).length>2048)throw new I(400,'AI 标记超出长度限制');
  const allowed=new Set(['key','kind','by','from','at','action','batch']),out={};
  for(const k of Object.getOwnPropertyNames(value)){
    if(!allowed.has(k))throw new I(400,'AI 标记包含非法字段');
    const v=value[k];
    if(v===undefined||v===null)continue;
    if(!['string','number','boolean'].includes(typeof v))throw new I(400,'AI 标记字段类型无效');
    out[k]=typeof v==='string'?U(v,k==='key'?200:120):v;
  }
  return out;
}
async function fqDiyReadBody(request,limit=256*1024){
  const bytes=await fqReadLimitedBody(request,limit);
  try{return JSON.parse(new TextDecoder().decode(bytes));}
  catch{throw new I(400,'请求内容不是有效的 JSON');}
}
const fqDiyStructuredKeys=new Set(['parts','reqConfirmed','outcome','decision','applicationIds','roundIds','dependsOn','versions','ai']);
function fqDiyValidate(table,body,ent,cfg,head,acct,id){
  fqDiyObject(body);if(body.id!==undefined&&body.id!==id)throw new I(400,'记录编号不一致');fqDiyUrls(body);if(table==='submissions'&&body.portalUrl!==undefined)fqReqdbUrl(body.portalUrl);
  const result={id,acct:acct.id};
  for(const key of fqDiyFields[table].split(' '))if(Object.hasOwn(body,key))result[key]=body[key];
  if(Object.hasOwn(result,'semanticKey')&&result.semanticKey!==undefined&&result.semanticKey!==null){
    if(typeof result.semanticKey!=='string')throw new I(400,'任务语义键格式无效');
    result.semanticKey=U(result.semanticKey,160);
  }
  if(Object.hasOwn(result,'ai'))result.ai=fqDiySanitizeAi(result.ai);
  for(const [key,value] of Object.entries(result)){
    if(['id','acct','text'].includes(key))continue;
    if(!fqDiyStructuredKeys.has(key)&&value!==undefined&&value!==null&&typeof value==='object')throw new I(400,'字段格式无效');
    if(typeof value==='string')result[key]=U(value,({name:table==='recommenders'?80:120,title:table==='tasks'?200:table==='repertoire'?200:120,composer:120,duration:40,round:80,wordLimit:120,semanticKey:160,note:500,customReqNote:4000,brief:4000,link:2000,customReqUrl:2000,bio:4000})[key]||500);
  }
  const required={apps:'',tasks:'title',docs:'title',mats:'title',repertoire:'composer title',recommenders:'name',versions:'documentId',refRequests:'recommenderId'}[table]||'',fieldZh={title:'标题',composer:'作曲家',name:'姓名',documentId:'关联文书',recommenderId:'推荐人'};
  for(const key of required.split(' ').filter(Boolean))if(typeof result[key]!=='string'||!result[key].trim())throw new I(400,'请填写'+(fieldZh[key]||'必填项'));
  if(['rounds','repertoire'].includes(table)&&!ent.hasRepertoire||['recommenders','refRequests'].includes(table)&&!ent.hasRecommenders||table==='versions'&&!ent.hasEssayVersions||table==='docs'&&result.parentDocumentId&&!ent.hasEssayVersions)throw new I(403,'请升级联申进阶版以使用此功能');
  if(table==='apps'){
    if(result.schoolId&&(!(head?.schools||[]).some(s=>s.id===result.schoolId)||!qt(cfg,acct,result.schoolId)))throw new I(403,'该院校尚未开通');
    if(!result.schoolId&&!U(result.name||result.schoolName,120))throw new I(400,'请填写院校名称');
    result.parts=result.parts??[];if(!Array.isArray(result.parts)||result.parts.length>300)throw new I(400,'提交项格式无效');
    if(!ent.multiSubmission&&result.parts.length>1)throw new I(403,'免费体验版每校最多一个提交项');
    result.stage=fqDiyInt(result.stage,0,5,0);
    for(const key of ['reqConfirmed','outcome','decision'])if(result[key]!==undefined&&result[key]!==null)fqDiyObject(result[key]);
  }
  if(['docs','versions'].includes(table)){
    const text=String(body.text??'');if(text.length>100000)throw new I(400,'正文超过 100000 字符');if(xn(text)>5000)throw new I(400,'正文超过 5000 词');result.text=text;
    if(table==='versions'){if(!['text','file'].includes(result.kind))throw new I(400,'版本仅支持 text 或 file，禁止 upload');result.words=xn(text);result.no=fqDiyInt(result.no,1,100000,1);}
    if(result.wordLimit!==undefined){
      if(typeof result.wordLimit!=='string'&&typeof result.wordLimit!=='number')throw new I(400,'字数限制格式无效');
      result.wordLimit=U(result.wordLimit,120);
    }
  }
  const states={tasks:['todo','doing','done','na'],mats:['todo','doing','done','collecting','approved'],refRequests:['not_invited','invited','submitted']};
  if(states[table]){result.status=result.status||states[table][0];if(!states[table].includes(result.status))throw new I(400,'状态无效');}
  if(table==='mats'&&result.versions!==undefined){if(!Array.isArray(result.versions)||result.versions.length>300)throw new I(400,'版本格式无效');for(const v of result.versions)fqDiyObject(v);}
  if(table==='activity')result.text=U(body.text,300);
  if(new TextEncoder().encode(JSON.stringify(Object.assign({},result,{text:''}))).byteLength>32768)throw new I(400,'记录内容超出大小限制');
  return result;
}
async function fqDiyRecord(request,env,acct,cfg,head,table,id,method,o){
  if(!Gt.includes(table)||!Dn.test(id))throw new I(400,'数据类型或编号无效');
  if(!['PUT','DELETE'].includes(method))throw new I(405,'不支持的操作');
  const rawBody=method==='PUT'?await fqDiyReadBody(request,['docs','versions'].includes(table)?512*1024:256*1024):null;
  for(let attempt=0;attempt<3;attempt++){
    const row=await fqDiyRaw(env,acct.id),fresh=fqDiyAccount(row,cfg),ent=fresh.entitlements;
    if(!row.active||row.converted_to)throw new I(409,'账号已停用或转正');
    if(row.must_change)throw new I(403,'请先修改初始密码',{mustChange:true});
    if(ent.readOnly)throw new I(403,'会员已到期，当前只读',{expired:true});
    const existing=await env.DB.prepare('SELECT acct,data FROM diy_records WHERE tbl=? AND id=?').bind(table,id).first();
    if(existing&&existing.acct!==acct.id)throw new I(403,'不能操作其他账号记录');
    const data=await fqDiyData(env,acct.id),count=data[table].length;
    let record;
    const extraDeletes=[];
    if(method==='PUT'){
      record=fqDiyValidate(table,rawBody,ent,cfg,head,fresh,id);fqDiyRefs(record,table,data);
      if(!existing&&(count>=On||table==='apps'&&count>=ent.appLimit||table==='submissions'&&!ent.multiSubmission&&count>=Math.max(3,data.apps.length)))throw new I(403,'记录数量已达套餐上限');
      if(table==='submissions'&&!ent.multiSubmission&&record.applicationId&&data.submissions.some(s=>s.id!==id&&s.applicationId===record.applicationId))throw new I(403,'免费体验版每校最多一个提交项');
      record.createdAt=existing?JSON.parse(existing.data).createdAt||_e():_e();record.updatedAt=_e();
    }else{
      if(!existing)return o.json({ok:true});
      const removed=new Set([table+':'+id]);
      if(table==='docs')for(const item of data.versions)if(item.documentId===id)removed.add('versions:'+item.id);
      if(table==='apps'){
        for(const t of ['tasks','rounds','activity'])for(const item of data[t])if(item.appId===id||item.applicationId===id)removed.add(t+':'+item.id);
        for(const item of data.refRequests)if(item.target==='app:'+id){removed.add('refRequests:'+item.id);extraDeletes.push(['refRequests',item.id]);}
        const curApp=data.apps.find(a=>a.id===id);
        const candidateSubs=new Set([...(curApp?.parts||[]).map(p=>p.submissionId).filter(Boolean),...data.submissions.filter(s=>s.applicationId===id).map(s=>s.id)]);
        const deletableSubs=new Set([...candidateSubs].filter(subId=>!data.apps.some(a=>a.id!==id&&(a.parts||[]).some(p=>p.submissionId===subId))&&!data.docs.some(d=>!removed.has('docs:'+d.id)&&d.submissionId===subId)));
        let changed=true;
        while(changed){
          changed=false;
          for(const subId of [...deletableSubs]){
            const subTasks=data.tasks.filter(tk=>!removed.has('tasks:'+tk.id)&&tk.submissionId===subId);
            const depBlocked=subTasks.some(st=>data.tasks.some(other=>!removed.has('tasks:'+other.id)&&!deletableSubs.has(other.submissionId)&&Array.isArray(other.dependsOn)&&other.dependsOn.includes(st.id)));
            if(depBlocked){deletableSubs.delete(subId);changed=true;}
          }
        }
        for(const subId of deletableSubs){
          for(const st of data.tasks.filter(tk=>!removed.has('tasks:'+tk.id)&&tk.submissionId===subId)){removed.add('tasks:'+st.id);extraDeletes.push(['tasks',st.id]);}
          removed.add('submissions:'+subId);extraDeletes.push(['submissions',subId]);
          for(const item of data.refRequests)if(!removed.has('refRequests:'+item.id)&&item.target==='sub:'+subId){removed.add('refRequests:'+item.id);extraDeletes.push(['refRequests',item.id]);}
        }
      }
      for(const t of Gt)for(const item of data[t])if(!removed.has(t+':'+item.id)){
        for(const [key,target] of Object.entries(fqDiyRefTables)){
          if(t==='apps')continue;
          const ids=Array.isArray(item[key])?item[key]:[item[key]];
          if(ids.some(ref=>ref&&removed.has(target+':'+ref)))throw new I(409,'请先清理关联记录');
        }
        if(t==='apps'&&(item.parts||[]).some(p=>['submissionId','roundId','documentId'].some(key=>p[key]&&removed.has(fqDiyRefTables[key]+':'+p[key]))))throw new I(409,'请先清理关联记录');
      }
    }
    const guard=existing?{sql:' AND EXISTS(SELECT 1 FROM diy_records WHERE tbl=? AND id=? AND acct=? AND data=?)',values:[table,id,acct.id,existing.data]}:{sql:' AND NOT EXISTS(SELECT 1 FROM diy_records WHERE tbl=? AND id=?)',values:[table,id]};
    if(!existing){const limit=table==='apps'?ent.appLimit:table==='submissions'&&!ent.multiSubmission?Math.max(3,data.apps.length):On;guard.sql+=' AND (SELECT count(*) FROM diy_records WHERE tbl=? AND acct=?)<?';guard.values.push(table,acct.id,limit);}
    try{
      await fqDiyTxn(env,row,{},'diy:'+acct.id,method==='PUT'?'record-put':'record-delete',{table,id},({guard,bind})=>{
        if(method==='PUT')return [env.DB.prepare('INSERT INTO diy_records(tbl,id,acct,data,updated_at) SELECT ?,?,?,?,? WHERE '+guard+' ON CONFLICT(tbl,id) DO UPDATE SET data=excluded.data,updated_at=excluded.updated_at WHERE diy_records.acct=excluded.acct').bind(table,id,acct.id,JSON.stringify(record),record.updatedAt,...bind)];
        const statements=[];
        if(table==='docs')statements.push(env.DB.prepare("DELETE FROM diy_records WHERE acct=? AND tbl='versions' AND json_extract(data,'$.documentId')=? AND "+guard).bind(acct.id,id,...bind));
        if(table==='apps'){
          statements.push(env.DB.prepare("DELETE FROM diy_records WHERE acct=? AND tbl IN ('tasks','rounds','activity') AND (json_extract(data,'$.appId')=? OR json_extract(data,'$.applicationId')=?) AND "+guard).bind(acct.id,id,id,...bind));
          for(const [dTbl,dId] of extraDeletes)statements.push(env.DB.prepare('DELETE FROM diy_records WHERE acct=? AND tbl=? AND id=? AND '+guard).bind(acct.id,dTbl,dId,...bind));
        }
        statements.push(env.DB.prepare('DELETE FROM diy_records WHERE acct=? AND tbl=? AND id=? AND '+guard).bind(acct.id,table,id,...bind));return statements;
      },guard);
    }catch(error){
      if(error.status===409&&attempt<2){
        const nextRow=await env.DB.prepare('SELECT active,converted_to,must_change FROM diy_accounts WHERE id=?').bind(acct.id).first();
        const nextRec=await env.DB.prepare('SELECT data FROM diy_records WHERE tbl=? AND id=?').bind(table,id).first();
        if(nextRow&&nextRow.active===row.active&&nextRow.converted_to===row.converted_to&&nextRow.must_change===row.must_change&&(existing?nextRec?.data===existing.data:!nextRec))continue;
      }
      throw error;
    }
    return o.json(record?{ok:true,record}:{ok:true});
  }
}

async function fqDiyRedeem(request,env,acct,cfg,o,ip){
  const keys=['diyredeem_ip|'+ip,'diyredeem_acct|'+acct.id],now=Date.now();
  for(const key of keys){const r=await env.DB.prepare('SELECT locked_until FROM login_attempts WHERE key=?').bind(key).first();if(r?.locked_until>now)throw new I(429,'兑换失败次数过多，请 15 分钟后重试');}
  const fail=async()=>{
    await env.DB.batch(keys.map(key=>env.DB.prepare('INSERT INTO login_attempts(key,count,locked_until,updated_at) VALUES(?,1,0,?) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN updated_at<=? THEN 1 ELSE count+1 END,locked_until=CASE WHEN updated_at>? AND count>=4 THEN ? ELSE 0 END,updated_at=excluded.updated_at').bind(key,now,now-900000,now-900000,now+900000)));
    throw new I(400,'兑换码无效或不可用');
  };
  const body=fqDiyObject(await fqDiyReadBody(request,64*1024)),code=String(body.code||'').trim().toUpperCase(),hash=await fqDiyHash(code),key='diy:code:'+hash,idempotencyKey=U(body.idempotencyKey,120)||null;
  const checkRetry=async ledger=>{
    if(ledger.env!==String(env.DIY_CODE_ENV||'prod'))return null;
    if(ledger.status==='redeemed'&&ledger.redeemedBy===acct.id&&((idempotencyKey&&idempotencyKey===ledger.idempotencyKey)||(now-Date.parse(ledger.redeemedAt)>=0&&now-Date.parse(ledger.redeemedAt)<=30000)))return o.json({ok:true,idempotent:true,me:fqDiyAccount(await fqDiyRaw(env,acct.id),cfg)});
    return null;
  };
  const source=await env.DB.prepare('SELECT value FROM meta WHERE key=?').bind(key).first(),ledger=tt(source?.value,{});
  const retry=await checkRetry(ledger);if(retry)return retry;
  if(!source||ledger.env!==String(env.DIY_CODE_ENV||'prod')||ledger.status!=='unused'||!fqDiyPlans.slice(1).includes(ledger.plan)||!Number.isInteger(ledger.days)||ledger.days<1||ledger.days>730)return fail();
  const row=await fqDiyRaw(env,acct.id);if(!row.active||row.converted_to)throw new I(409,'账号已停用或转正');
  const grants=await fqDiyRenew(row,cfg,ledger.plan,ledger.days,ledger.orderId);
  const redeemedAt=_e(),used={...ledger,status:'redeemed',redeemedBy:acct.id,redeemedPhone:fqDiyMask(acct.phone),redeemedAt,idempotencyKey};
  grants.redeem_audit=[...(tt(row.grants,{}).redeem_audit||[]),{orderId:ledger.orderId,plan:ledger.plan,at:redeemedAt}];
  let saved;
  try{
    saved=await fqDiyTxn(env,row,{grants},'diy:'+acct.id,'redeem',{orderId:ledger.orderId,plan:ledger.plan,hash},({guard,bind})=>[
      env.DB.prepare('UPDATE meta SET value=? WHERE key=? AND value=? AND '+guard).bind(JSON.stringify(used),key,source.value,...bind),
      env.DB.prepare('DELETE FROM login_attempts WHERE key=? AND '+guard).bind(keys[1],...bind)
    ],{sql:' AND EXISTS(SELECT 1 FROM meta WHERE key=? AND value=? AND json_extract(value,\'$.status\')=\'unused\')',values:[key,source.value]});
  }catch(error){if(error.status!==409)throw error;const after=tt((await env.DB.prepare('SELECT value FROM meta WHERE key=?').bind(key).first())?.value,{});const response=await checkRetry(after);if(response)return response;if(after.status==='unused')throw error;return fail();}
  const planZh={starter_599:'启航版(599)',pro_899:'联申进阶版(899)',escort_1299:'尊享护航版(1299)'}[ledger.plan]||ledger.plan;
  fqBrandHubRelay(env,o.ctx,'/t/lead',{
    lead_type:'diy_redeem',
    product:'apply',
    name:acct.name,
    contact:acct.wechat&&acct.wechat!==acct.phone?`${acct.phone} / 微信:${acct.wechat}`:acct.phone,
    stage:[acct.level==='UG'?'本科':'硕士/研究生',acct.season].filter(Boolean).join(' · '),
    direction:acct.majorId||'',
    note:`兑换码激活 ${planZh}（${ledger.days} 天，渠道：${ledger.channel||'未知'}）`,
    ...(acct.utm||{}),
    landing:'/app/#redeem'
  },request);
  return o.json({ok:true,plan:ledger.plan,expiresAt:grants.expires_at,me:fqDiyAccount(saved,cfg)});
}

async function Fn(request,env,path,method,actor,o){
  const head=await o.reqdbHead(env),cfg=await nt(env,head);
  if(path==='/state'&&method==='GET'){
    const accounts=(await env.DB.prepare('SELECT * FROM diy_accounts ORDER BY created_at DESC').all()).results.map(row=>fqDiyAccount(row,cfg)),data=Object.fromEntries(Gt.map(t=>[t,[]])),codesSummary={unused:0,redeemed:0,revoked:0};
    for(const row of (await env.DB.prepare('SELECT tbl,data FROM diy_records').all()).results)if(data[row.tbl])data[row.tbl].push(JSON.parse(row.data));
    for(const row of (await env.DB.prepare("SELECT value FROM meta WHERE key GLOB 'diy:code:*'").all()).results){const code=tt(row.value,{});if(Object.hasOwn(codesSummary,code.status))codesSummary[code.status]++;}
    return o.json({config:cfg,templates:ce,accounts,data,counts:Object.fromEntries(Gt.map(t=>[t,data[t].length])),codesSummary});
  }
  if(path==='/codes'&&method==='GET'){
    const codes=(await env.DB.prepare("SELECT value FROM meta WHERE key GLOB 'diy:code:*' ORDER BY json_extract(value,'$.createdAt') DESC,key DESC LIMIT 200").all()).results.map(row=>JSON.parse(row.value));
    return o.json({codes});
  }
  if(path==='/codes/generate'&&method==='POST'){
    const body=fqDiyObject(await o.body(request)),count=fqDiyInt(body.count,1,100,1),days=fqDiyInt(body.days,1,730,365);
    if(!fqDiyPlans.slice(1).includes(body.plan)||!['XHS','WD','WX','GIFT','OTHER'].includes(body.channel))throw new I(400,'会员档位或渠道无效');
    const codes=[],statements=[],prefix={starter_599:'STAR599',pro_899:'PRO899',escort_1299:'VIP1299'}[body.plan];
    for(let index=0;index<count;index++){
      const code=body.channel+'-'+prefix+'-'+fqDiyRandom(6)+'-'+fqDiyRandom(6),hash=await fqDiyHash(code),orderId='dord-'+crypto.randomUUID();
      const ledger={hash,maskedCode:body.channel+'-'+prefix+'-****-'+code.slice(-4),channel:body.channel,plan:body.plan,days,env:String(env.DIY_CODE_ENV||'prod'),status:'unused',note:U(body.note,500),createdBy:actor.id,createdAt:_e(),orderId,redeemedBy:null,redeemedPhone:null,redeemedAt:null,idempotencyKey:null};
      statements.push(env.DB.prepare('INSERT INTO meta(key,value) VALUES(?,?)').bind('diy:code:'+hash,JSON.stringify(ledger)),fqDiyAudit(env,actor.id,'code-generate',null,{hash,orderId,plan:body.plan,channel:body.channel}).statement);codes.push(code);
    }
    // Each statement stays below D1's parameter limit, even for a 100-code batch.
    statements.push(env.DB.prepare("INSERT INTO audit(at,user_id,action,tbl,rec_id,detail) VALUES(?,?,'diy-code-generate','diy','',?)").bind(_e(),actor.id,JSON.stringify({plan:body.plan,count,channel:body.channel})));
    await env.DB.batch(statements);return o.json({ok:true,codes});
  }
  if(path==='/codes/revoke'&&method==='POST'){
    const body=fqDiyObject(await o.body(request));if(!/^[a-f0-9]{64}$/.test(body.hash||''))throw new I(400,'兑换码哈希无效');
    const key='diy:code:'+body.hash,row=await env.DB.prepare('SELECT value FROM meta WHERE key=?').bind(key).first(),code=tt(row?.value,{});
    if(code.status!=='unused')throw new I(409,'仅未使用的兑换码可以作废');
    const event=fqDiyAudit(env,actor.id,'code-revoke',null,{hash:body.hash,orderId:code.orderId}),token=crypto.randomUUID(),next={...code,status:'revoked',revokedAt:_e(),revokedBy:actor.id,revision:token};
    const guard="EXISTS(SELECT 1 FROM meta WHERE key=? AND json_extract(value,'$.revision')=?)";
    const result=await env.DB.batch([
      env.DB.prepare('UPDATE meta SET value=? WHERE key=? AND value=?').bind(JSON.stringify(next),key,row.value),
      env.DB.prepare('INSERT INTO meta(key,value) SELECT ?,? WHERE '+guard).bind(event.key,JSON.stringify(event.value),key,token),
      env.DB.prepare("INSERT INTO audit(at,user_id,action,tbl,rec_id,detail) SELECT ?,?,'diy-code-revoke','diy',?,'' WHERE "+guard).bind(_e(),actor.id,body.hash,key,token)
    ]);if(result[0].meta.changes!==1)throw new I(409,'兑换码状态已变化');return o.json({ok:true});
  }
  const match=path.match(/^\/accounts\/([A-Za-z0-9_-]+)\/([a-z-]+)$/);
  if(match){
    const [,id,action]=match,row=await fqDiyRaw(env,id),acct=fqDiyAccount(row,cfg);
    if(action==='preview-convert'&&method==='GET'){const data=await fqDiyData(env,id);return o.json({counts:Object.fromEntries(Gt.map(t=>[t,data[t].length])),deductionCredit:acct.entitlements.deductionCredit,alreadyConvertedTo:acct.convertedTo});}
    if(action==='convert-full'&&method==='POST')return fqDiyConvert(env,row,cfg,actor,fqDiyObject(await o.body(request)),o);
    if(['activate','voucher','grants','converted','active'].includes(action)&&['POST','PUT'].includes(method)){
      const body=fqDiyObject(await o.body(request));
      if(row.converted_to)throw new I(409,'该 DIY 账号已转正，请勿重复操作');
      if(action==='activate'&&method==='POST'){
        if(body.mode!==undefined&&!['extend','reset'].includes(body.mode))throw new I(400,'延期模式无效');
        const reissueVoucher=body.reissueVoucher===true,prevVoucherOrderId=acct.grants?.voucher_state?.orderId||null;
        const days=body.plan==='free'?0:fqDiyInt(body.days===undefined?undefined:Number(body.days),1,730,365),orderId='dord-'+crypto.randomUUID(),grants=await fqDiyRenew(row,cfg,body.plan,days,orderId,body.mode||'extend',true,reissueVoucher);
        const patch={grants};if(body.clearReq)patch.requests=acct.requests.map(item=>({...item,done:true}));
        const saved=await fqDiyTxn(env,row,patch,actor.id,'activate',{plan:body.plan,orderId,days,mode:body.mode||'extend',reissueVoucher,previousVoucherOrderId:reissueVoucher?prevVoucherOrderId:undefined,paymentRef:U(body.paymentRef,200),reason:U(body.reason,500)},()=>[],undefined,true);
        return o.json({ok:true,orderId,me:fqDiyAccount(saved,cfg)});
      }
      if(action==='voucher'&&method==='POST'){
        const voucher=acct.grants.voucher_state;if(body.action!=='consume')throw new I(400,'核销操作无效');if(!voucher||!['available','booked'].includes(voucher.status))throw new I(409,'无可核销体检券或已核销');
        const saved=await fqDiyTxn(env,row,{grants:{voucher_state:{...voucher,status:'used',usedAt:_e(),note:U(body.note,1000)}}},actor.id,'voucher-consume',{orderId:voucher.orderId},()=>[],undefined,true);return o.json({ok:true,me:fqDiyAccount(saved,cfg)});
      }
      if(action==='grants'&&method==='PUT'){
        const input=fqDiyObject(body.grants||{}),known=new Set((head?.schools||[]).map(s=>s.id)),templates=new Set(ce.map(t=>t.id));
        const grants={};for(const key of ['all','report'])if(Object.hasOwn(input,key))grants[key]=!!input[key];
        if(input.schools!==undefined){if(!Array.isArray(input.schools))throw new I(400,'院校授权格式无效');grants.schools=input.schools.filter(s=>known.has(s));}
        if(input.templates!==undefined){if(!Array.isArray(input.templates))throw new I(400,'模板授权格式无效');grants.templates=input.templates.filter(s=>templates.has(s));}
        grants.unlocked_school_ids=[...new Set([...acct.entitlements.unlockedSchoolIds,...(grants.schools||[])])];
        const patch={grants};if(body.clearReq)patch.requests=acct.requests.map(r=>({...r,done:true}));
        const saved=await fqDiyTxn(env,row,patch,actor.id,'grants',{},()=>[],undefined,true);return o.json({ok:true,me:fqDiyAccount(saved,cfg)});
      }
      if(action==='active'&&method==='POST'){
        await fqDiyTxn(env,row,{active:body.active?1:0},actor.id,body.active?'enable':'disable',{},({guard,bind})=>body.active?[]:[env.DB.prepare('DELETE FROM diy_sessions WHERE acct=? AND '+guard).bind(id,...bind)],undefined,true);return o.json({ok:true});
      }
      if(action==='converted'&&method==='POST'){
        const studentId=U(body.studentId,80);if(!Dn.test(studentId))throw new I(400,'学生编号无效');
        await fqDiyTxn(env,row,{active:0,convertedTo:studentId},actor.id,'convert',{studentId,legacy:true},({guard,bind})=>[env.DB.prepare('DELETE FROM diy_sessions WHERE acct=? AND '+guard).bind(id,...bind)],undefined,true);return o.json({ok:true});
      }
    }
  }
  return fqDiyLegacyAdmin(request,env,path,method,actor,o);
}

function fqDiyNormPlatform(sys, level=''){
  const raw=String(sys||'').trim(),lv=String(level||'').toUpperCase();
  if(['ucas_conservatoires','ucas_ug','common_app','school_portal','acceptd','slideroom','embark','decision_desk','direct','other'].includes(raw)){
    return lv==='PG'&&(raw==='ucas_ug'||raw==='common_app')?'school_portal':raw;
  }
  const s=raw.replace(/(?:非|不走|不通过|不接受|不使用|无需|not\s+(?:on|via|using)|non[-\s]*)\s*(?:ucas(?:\s*conservatoires|\s*undergraduate)?|common\s*app(?:lication)?|acceptd|slideroom|embark|decision\s*desk)/gi,' ');
  let p=/ucas\s*conserv/i.test(s)?'ucas_conservatoires':/ucas/i.test(s)?'ucas_ug':/common\s*app/i.test(s)?'common_app':/acceptd/i.test(s)?'acceptd':/slideroom/i.test(s)?'slideroom':/embark/i.test(s)?'embark':/decision\s*desk/i.test(s)?'decision_desk':'school_portal';
  if(lv==='PG'&&(p==='ucas_ug'||p==='common_app'))p='school_portal';
  return p;
}
function fqDiyParseLangTests(lang){
  const s=String(lang||'').trim();if(!s)return [];
  let m=s.match(/(?:ielts|雅思)[^0-9]*([0-9](?:\.[05])?)(?:[^0-9]+([0-9](?:\.[05])?))?/i)||(/^\s*[4-9]\.[05]/.test(s)?s.match(/^\s*([4-9]\.[05])(?:\s*[（(,/]\s*([4-9]\.[05]))?/):null);
  if(m)return [{type:'IELTS',date:'',overall:m[1],L:m[2]||'',R:m[2]||'',W:m[2]||'',S:m[2]||'',note:'DIY 语言成绩转入'}];
  m=s.match(/(?:toefl|托福)[^0-9]*([0-9]{2,3})/i);
  if(m)return [{type:'TOEFL',date:'',overall:m[1],note:'DIY 语言成绩转入'}];
  m=s.match(/(?:duolingo|det|多邻国)[^0-9]*([0-9]{2,3})/i);
  if(m)return [{type:'Duolingo',date:'',overall:m[1],note:'DIY 语言成绩转入'}];
  m=s.match(/(?:pte)[^0-9]*([0-9]{2,3})/i);
  if(m)return [{type:'PTE',date:'',overall:m[1],note:'DIY 语言成绩转入'}];
  m=s.match(/(testdaf|德福|goethe|歌德|dsh|telc|cils|celi|delf|dalf|tcf)\s*([A-C][12]|TDN\s*[3-5]|[1-5](?:x[3-5])?|\d{1,3})?/i);
  if(m)return [{type:m[1].toUpperCase(),date:'',overall:(m[2]||'已登记').trim(),note:'DIY 语言成绩转入'}];
  return [];
}
async function fqDiyConvert(env,row,cfg,actor,body,o){
  if(row.converted_to)throw new I(409,'该 DIY 账号已转正，请勿重复操作');
  const advisor=await env.DB.prepare("SELECT id FROM users WHERE id=? AND active=1 AND role IN ('advisor','supervisor')").bind(typeof body.advisorId==='string'?body.advisorId:'').first();
  if(!advisor)throw new I(400,'请选择有效主管或顾问');
  const writers=body.writerIds??[];if(!Array.isArray(writers)||writers.length>100||writers.some(id=>typeof id!=='string'))throw new I(400,'文书老师列表无效');
  const writerIds=[...new Set(writers)];for(const id of writerIds)if(!await env.DB.prepare("SELECT 1 FROM users WHERE id=? AND active=1 AND role='writer'").bind(id).first())throw new I(400,'文书老师选择无效或已停用');
  const data=await fqDiyData(env,row.id),grants=tt(row.grants,{}),credit=grants.deduction_credit,now=_e(),studentId='s-'+crypto.randomUUID();
  if(body.applyDeduction!==undefined&&typeof body.applyDeduction!=='boolean')throw new I(400,'抵扣选项无效');
  if(body.applyDeduction){
    if(!credit||credit.status!=='available'||credit.appliedStudentId||credit.amount!==1299||!Number.isFinite(Date.parse(credit.expiresAt))||Date.parse(credit.expiresAt)<=Date.now()||(credit.accountId&&credit.accountId!==row.id))throw new I(400,'无可用全额抵扣权益或已过期');
    // Immutable issuance audit ties the order to this account, including legacy credit JSON.
    const proof=await env.DB.prepare("SELECT 1 FROM meta WHERE key GLOB 'diy:audit:*' AND json_extract(value,'$.accountId')=? AND json_extract(value,'$.orderId')=? AND json_extract(value,'$.plan')='escort_1299' AND json_extract(value,'$.action') IN ('activate','redeem') LIMIT 1").bind(row.id,credit.orderId||'').first();
    if(!proof)throw new I(400,'抵扣权益订单与账号不匹配');
    const applied=await env.DB.prepare("SELECT 1 FROM records WHERE tbl='students' AND json_extract(data,'$.deductionCredit.orderId')=? AND json_extract(data,'$.deductionCredit.status')='applied' LIMIT 1").bind(credit.orderId).first();if(applied)throw new I(409,'该订单已抵扣');
  }
  for(const table of Gt)for(const record of data[table])fqDiyRefs(record,table,data,409);
  const tables={apps:'applications',docs:'documents',mats:'materials'},maps=Object.fromEntries(Gt.map(table=>[table,new Map(data[table].map(record=>[record.id,(table==='apps'?'a':table==='docs'?'d':table.slice(0,2))+'-'+crypto.randomUUID()]))]));
  const remap=(id,table)=>{if(!id)return id;const mapped=maps[table]?.get(id);if(!mapped)throw new I(409,'存在无法映射的关联记录，请先整理');return mapped;};
  const migrated=[],convSubs=[],push=(table,record)=>migrated.push({table,record:{...record,studentId,createdAt:record.createdAt||now,updatedAt:now}});
  let appliedCredit=credit||null;if(body.applyDeduction)appliedCredit={...credit,accountId:row.id,status:'applied',appliedStudentId:studentId,appliedAt:now};
  const profile=tt(row.profile,{}),langStr=String(profile.lang||'').trim(),parsedTests=Array.isArray(profile.tests)&&profile.tests.length?profile.tests:fqDiyParseLangTests(langStr);
  const stuProfile={
    nameZh:profile.nameZh||row.name,
    nameEn:profile.nameEn||profile.englishName||'',
    guardians:Array.isArray(profile.guardians)?profile.guardians:[],
    education:Array.isArray(profile.education)&&profile.education.length?profile.education:[{stage:'初中'},{stage:'高中 / 当前学校',schoolZh:profile.currentSchool||''}],
    tests:parsedTests,
    testNote:profile.testNote||langStr,
    activities:Array.isArray(profile.activities)?profile.activities:[],
    awards:Array.isArray(profile.awards)?profile.awards:[],
    files:profile.files&&typeof profile.files==='object'?profile.files:{},
    accounts:Array.isArray(profile.accounts)?profile.accounts:[],
    ...profile,
    phone:row.phone
  };
  stuProfile.nameZh=stuProfile.nameZh||row.name;
  if(!Array.isArray(stuProfile.tests)||!stuProfile.tests.length)stuProfile.tests=parsedTests;
  if(!stuProfile.testNote&&langStr)stuProfile.testNote=langStr;
  push('students',{
    ...profile,
    id:studentId,
    name:row.name,
    englishName:profile.englishName||'',
    season:profile.season||'',
    level:profile.level||'PG',
    majorId:profile.majorId||'',
    currentSchool:profile.currentSchool||'',
    phone:row.phone,
    advisorId:advisor.id,
    writerIds,
    intake:profile.intake&&typeof profile.intake==='object'?profile.intake:{status:'not_started',changes:[]},
    skipTpl:Array.isArray(profile.skipTpl)?profile.skipTpl:[],
    profile:stuProfile,
    diySourceAcctId:row.id,
    deductionCredit:appliedCredit,
    diyOriginal:{profile,grants},
    status:'active'
  });
  for(const table of Gt)for(const source of data[table]){
    const record={...source,id:maps[table].get(source.id),studentId,diyOriginal:source};delete record.acct;
    for(const [key,target] of Object.entries(fqDiyRefTables))if(record[key])record[key]=Array.isArray(record[key])?record[key].map(id=>remap(id,target)):remap(record[key],target);
    if(table==='apps'){
      record.schoolName=source.schoolName||source.name||'';
      record.name=source.name||record.schoolName;
      record.level=source.level||profile.level||'PG';
      record.majorId=source.majorId||profile.majorId||'';
      record.outcome=source.outcome&&typeof source.outcome==='object'?source.outcome:{type:'pending'};
      record.decision=source.decision&&typeof source.decision==='object'?source.decision:{type:'pending'};
      record.parts=(source.parts||[]).map((part,idx)=>{
        const mapped={...part};
        for(const key of ['submissionId','roundId','documentId'])if(part[key])mapped[key]=remap(part[key],fqDiyRefTables[key]);
        mapped.id=part.id?(maps.submissions.has(part.id)?remap(part.id,'submissions'):part.id):'p-'+crypto.randomUUID();
        mapped.label=part.label||(idx===0?'主申请':'提交项 '+(idx+1));
        mapped.required=part.required??true;
        mapped.deadline=part.deadline&&typeof part.deadline==='object'?{date:String(part.deadline.date||''),verified:!!part.deadline.verified,note:String(part.deadline.note||'')}:{date:String(part.deadline||(idx===0?source.deadline||'':'')),verified:!!(idx===0&&source.deadlineVerified),note:''};
        return mapped;
      });
      if(!record.parts.length&&(source.system||source.deadline)){
        const submissionId='sub-'+crypto.randomUUID(),plat=fqDiyNormPlatform(source.system,source.schoolId?(source.level||profile.level||''):''),subStatus=(source.stage||0)>=2?'submitted':'not_started';
        const synthSub={id:submissionId,applicationId:record.id,platform:plat,name:source.system||source.name||'主申请',status:subStatus};
        push('submissions',synthSub);convSubs.push(synthSub);
        record.parts=[{id:'p-'+crypto.randomUUID(),label:'主申请',required:true,submissionId,platformName:source.system||'主申请',deadline:{date:String(source.deadline||''),verified:!!source.deadlineVerified,note:''}}];
      }
    }
    if(table==='submissions'){
      record.platform=fqDiyNormPlatform(source.platform||source.name||'');
      record.status=['not_started','in_progress','submitted','received'].includes(source.status)?source.status:(source.status==='done'?'submitted':'not_started');
      convSubs.push(record);
    }
    if(table==='rounds'){
      if(!record.status)record.status=['prescreen','portfolio'].includes(record.kind)?'preparing':'waiting';
      else if(!['prescreen','portfolio'].includes(record.kind)&&record.status==='preparing')record.status='waiting';
    }
    if(table==='repertoire'){
      if(!record.status||record.status==='todo')record.status='selected';
      if(source.link&&!String(record.note||'').includes(source.link))record.note=[record.note,'录像外链：'+source.link].filter(Boolean).join(' · ');
    }
    if(table==='refRequests'&&typeof source.target==='string'){
      if(source.target.startsWith('app:')){const oldApp=source.target.slice(4);if(maps.apps.has(oldApp))record.target='app:'+maps.apps.get(oldApp);}
      else if(source.target.startsWith('sub:')){const oldSub=source.target.slice(4);if(maps.submissions.has(oldSub))record.target='sub:'+maps.submissions.get(oldSub);}
      else if(source.target.startsWith('plat:')){
        const rawPlat=source.target.slice(5),normPlat=fqDiyNormPlatform(rawPlat);
        const matched=convSubs.find(s=>s.platform===normPlat||String(s.name||'').toLowerCase()===rawPlat.toLowerCase());
        if(matched)record.target='sub:'+matched.id;
      }
    }
    if(table==='tasks'){
      record.applicationId=record.applicationId||record.appId||'';
      record.dueDate=record.dueDate||record.due||'';
      record.category=record.category||'other';
      record.assigneeId=record.assigneeId||(record.documentId&&writerIds[0]?writerIds[0]:advisor.id);
      if(typeof source.semanticKey==='string'&&source.semanticKey){
        const segs=source.semanticKey.split(':');
        if(segs[0]==='stu')segs[1]=studentId;
        else if(segs[0]==='app'&&maps.apps.has(segs[1]))segs[1]=maps.apps.get(segs[1]);
        else if(segs[0]==='sub'&&maps.submissions.has(segs[1]))segs[1]=maps.submissions.get(segs[1]);
        if(segs[3]&&maps.recommenders?.has(segs[3]))segs[3]=maps.recommenders.get(segs[3]);
        else if(segs[3]&&maps.submissions.has(segs[3]))segs[3]=maps.submissions.get(segs[3]);
        record.semanticKey=segs.join(':');
        if(!record.scopeKey&&['stu','app','sub'].includes(segs[0])&&segs[1])record.scopeKey=`${segs[0]}:${segs[1]}`;
      }
    }
    if(table==='mats'){
      record.kind=source.kind||'other';
      record.status=['done','approved'].includes(source.status)?'approved':(['review','changes','collecting'].includes(source.status)?source.status:'collecting');
      record.feedback=Array.isArray(source.feedback)?source.feedback:[];
      record.versions=Array.isArray(source.versions)?source.versions.map(v=>({...v})):[];
      if(source.link&&!record.versions.some(v=>v.link===source.link)){
        record.versions.push({no:record.versions.length+1,link:source.link,fileName:source.title||'DIY 外链材料',note:source.note||'DIY 材料外链转入',by:actor.id,at:now});
      }
    }
    if(table==='activity'){record.studentVisible=true;record.userId=source.userId||'diy:'+row.id;}
    if(table==='recommenders')record.fromIntake=true;
    if(table==='versions'){
      record.createdBy=source.createdBy||actor.id;
      record.kind=source.kind||'text';
      if(record.kind==='text'&&record.words===undefined)record.words=xn(record.text||'');
    }
    if(table==='docs'){
      record.status='drafting';record.writerId=writerIds[0]||'';
      record.workflowMode=['cv','artist_statement','other'].includes(record.type)?'fast':'standard';
      record.needStudentConfirm=source.needStudentConfirm??true;
      if(source.link&&!String(record.brief||'').includes(source.link))record.brief=[record.brief,'DIY 云盘外链：'+source.link].filter(Boolean).join('\n');
      const versions=data.versions.filter(v=>v.documentId===source.id).sort((a,b)=>(Number(a.no)||0)-(Number(b.no)||0));
      let no=Math.max(0,...versions.map(v=>Number(v.no)||0))+1;
      if(source.link&&!versions.some(v=>v.kind==='file'&&v.link===source.link)){
        const id='v-'+crypto.randomUUID();push('versions',{id,documentId:record.id,no:no++,kind:'file',link:source.link,fileName:source.title||'DIY 文书外链',note:'DIY 文书外链转入',createdBy:actor.id});
        if(!record.currentVersionId&&!source.text)record.currentVersionId=id;
      }
      const matchingTextVer=source.text?[...versions].reverse().find(v=>(v.kind||'text')==='text'&&v.text===source.text):null;
      if(source.text&&!matchingTextVer){
        const id='v-'+crypto.randomUUID();push('versions',{id,documentId:record.id,no:no++,kind:'text',text:source.text,words:xn(source.text),note:'DIY 在线正文转入',createdBy:actor.id});record.currentVersionId=id;
      }else if(matchingTextVer&&!record.currentVersionId){
        record.currentVersionId=remap(matchingTextVer.id,'versions');
      }
    }
    push(tables[table]||table,record);
  }
  push('activity',{id:'ac-'+crypto.randomUUID(),userId:actor.id,text:'DIY 全案转正'+(body.applyDeduction?'，全额抵扣 ¥1299，订单 '+credit.orderId:''),at:now,studentVisible:true,kind:'diy-convert'});
  const extraGuard={sql:" AND COALESCE(converted_to,'')=''",values:[]};
  // Revalidate staff and credit uniqueness inside the same transaction as the migration.
  extraGuard.sql+=" AND EXISTS(SELECT 1 FROM users WHERE id=? AND active=1 AND role IN ('advisor','supervisor'))";extraGuard.values.push(advisor.id);
  for(const id of writerIds){extraGuard.sql+=" AND EXISTS(SELECT 1 FROM users WHERE id=? AND active=1 AND role='writer')";extraGuard.values.push(id);}
  if(body.applyDeduction){extraGuard.sql+=" AND NOT EXISTS(SELECT 1 FROM records WHERE tbl='students' AND json_extract(data,'$.deductionCredit.orderId')=? AND json_extract(data,'$.deductionCredit.status')='applied')";extraGuard.values.push(credit.orderId);}
  // Keep <= 100 bindings in the CAS statement; staff lists are intentionally bounded.
  if(extraGuard.values.length>50)throw new I(400,'转正最多选择 49 位文书老师');
  await fqDiyTxn(env,row,{active:0,convertedTo:studentId,grants:body.applyDeduction?{deduction_credit:appliedCredit}:{}},actor.id,'convert-full',{studentId,orderId:body.applyDeduction?credit.orderId:null,applyDeduction:!!body.applyDeduction,counts:Object.fromEntries(Gt.map(t=>[t,data[t].length]))},({guard,bind})=>[
    ...migrated.map(({table,record})=>env.DB.prepare('INSERT INTO records(tbl,id,student_id,data,updated_at) SELECT ?,?,?,?,? WHERE '+guard).bind(table,record.id,studentId,JSON.stringify(record),now,...bind)),
    env.DB.prepare('DELETE FROM diy_sessions WHERE acct=? AND '+guard).bind(row.id,...bind)
  ],extraGuard,true);
  return o.json({ok:true,studentId,counts:Object.fromEntries(Gt.map(t=>[t,data[t].length])),deductionCredit:appliedCredit});
}
