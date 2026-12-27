  /* ==================== 枫琴统一院校要求库（Unified ReqDB Studio） ==================== */
  const FQREQ_LS_UI = "fq-apply-reqdb-ui-v1",
    FQREQ_LS_EXP = "fq-apply-reqdb-exp-v1",
    FQREQ_LS_BRAND = "fq-apply-reqdb-brand-v1",
    FQREQ_DEF_BRAND = {
      org: "枫琴国际艺术学院",
      orgEn: "Fantasme Academy of Arts Shanghai",
      address: "上海市松江区顺庆路 500 号 河图公园 C 栋 6 层",
      phone: "+86 153-1797-9535",
      email: "Academic-affairs@fantasmearts.com",
      disclaimer: "以上信息整理自各院校官网，核实日期见每条来源。院校要求可能随申请季调整，递交申请前请以官网最新公布为准。"
    },
    FQREQ_CAT_HEX = {
      academic: "3D68A8",
      english: "19806F",
      audition: "6E36B5",
      portfolio: "C25B22",
      process: "5F5A72",
      fees: "9C7417"
    },
    FQREQ_CAT_VAR = {
      academic: "--c-academic",
      english: "--c-english",
      audition: "--c-audition",
      portfolio: "--c-portfolio",
      process: "--c-process",
      fees: "--c-fees"
    },
    FQREQ_ALL_RND = ["all", "pre", "rec", "live", "online"],
    FQREQ_RND_HEX = {
      all: "6B6680",
      pre: "6E36B5",
      rec: "3D68A8",
      live: "2E7D55",
      online: "C25B22"
    },
    FQREQ_RND_SHORT = {
      all: ["通用", "All"],
      pre: ["预审", "Pre-screen"],
      rec: ["录像", "Recorded"],
      live: ["现场", "In person"],
      online: ["线上", "Online"]
    },
    FQREQ_ST_LABEL = {
      offer: "开设",
      related: "相近方向",
      none: "未开设",
      pending: "待收录"
    },
    FQREQ_ST_EN = {
      offer: "Offered",
      related: "Related pathway",
      none: "Not offered",
      pending: "Not yet recorded"
    },
    FQREQ_ST_DEFAULT = {
      none: "该校在此级别未开设这个方向。",
      pending: "资料库还没有收录该校这个方向的资料（不代表学校未开设），请以官网为准。"
    },
    FQREQ_DL_KINDS = {
      app: ["申请", "Application"],
      pre: ["预审", "Pre-screening"],
      rec: ["录像 / 作品", "Recordings"],
      doc: ["材料", "Documents"],
      other: ["其他", "Other"]
    },
    FQREQ_DL_OPTS = [
      ["app", "申请"],
      ["app+pre", "申请 + 预审"],
      ["pre", "预审"],
      ["pre+doc", "预审 + 材料"],
      ["rec", "录像 / 作品"],
      ["doc", "材料"],
      ["other", "其他"]
    ],
    FQREQ_FALLBACK_STAGES = [
      { id: "all", zh: "各轮通用", en: "All rounds" },
      { id: "pre", zh: "第一轮 · 预审", en: "Pre-screening" },
      { id: "rec", zh: "录像 / 作品提交", en: "Recorded / Portfolio" },
      { id: "live", zh: "现场考试 / 面试", en: "Live audition" },
      { id: "online", zh: "线上考试 / 面试", en: "Online audition" }
    ],
    FQREQ_ICON = {
      edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
      plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
      dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
      x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
      search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
      db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
      menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>'
    },
    FQREQ_VENDOR_URLS = {
      xl: "/app/vendor/exceljs.min.js",
      pdf: "/app/vendor/jspdf.umd.min.js",
      h2c: "/app/vendor/html2canvas.min.js"
    };

  function fqReqLsGet(k) {
    try {
      const v = localStorage.getItem(k);
      return v ? JSON.parse(v) : null;
    } catch (err) {
      return null;
    }
  }
  function fqReqLsSet(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (err) {}
  }
  function fqReqToday() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function fqReqStamp() {
    return fqReqToday().replace(/-/g, "");
  }
  function fqReqDebounce(fn, ms) {
    let tm;
    return (...args) => {
      clearTimeout(tm);
      tm = setTimeout(() => fn(...args), ms);
    };
  }

  const fqReqState = {
    mode: "staff",
    account: null,
    edit: false,
    railOpen: false,
    railCollapsed: false,
    loadedKey: "",
    loadingKey: "",
    err: "",
    recordsByCountry: new Map(),
    desel: new Set(),
    expanded: new Set(),
    focusedSchoolId: "",
    pendingScrollSchoolId: "",
    pendingScrollRecordId: "",
    lastRouteSchool: "",
    initializedForRole: "",
    busyExport: false,
    lastMetrics: null,
    vendorPromises: {},
    ui: Object.assign({
      country: "UK",
      level: "UG",
      major: "piano",
      cats: ["academic", "english", "audition", "portfolio"],
      lang: "both",
      view: "list",
      q: "",
      showNone: false,
      schoolsOff: [],
      expandAll: false,
      rounds: FQREQ_ALL_RND.slice()
    }, fqReqLsGet(FQREQ_LS_UI) || {}),
    exp: Object.assign({
      student: "",
      advisor: "",
      target: "2027 年入学",
      lang: "both",
      src: true,
      notes: false,
      inclNone: false,
      title: "",
      ieltsTbl: true,
      dlTbl: true
    }, fqReqLsGet(FQREQ_LS_EXP) || {}, { notes: false }),
    brand: Object.assign({}, FQREQ_DEF_BRAND, fqReqLsGet(FQREQ_LS_BRAND) || {})
  };
  if (!Array.isArray(fqReqState.ui.rounds) || !fqReqState.ui.rounds.length) {
    fqReqState.ui.rounds = FQREQ_ALL_RND.slice();
  }
  if (!Array.isArray(fqReqState.ui.cats) || !fqReqState.ui.cats.length) {
    fqReqState.ui.cats = ["academic", "english", "audition", "portfolio"];
  }
  const fqReqSaveUI = fqReqDebounce(() => fqReqLsSet(FQREQ_LS_UI, fqReqState.ui), 250);
  const fqReqSaveExp = fqReqDebounce(() => {
    const { notes: _omitNotes, ...safeExp } = fqReqState.exp;
    fqReqLsSet(FQREQ_LS_EXP, safeExp);
    fqReqLsSet(FQREQ_LS_BRAND, fqReqState.brand);
  }, 250);

  function fqReqInvalidateCache() {
    fqReqState.loadedKey = "";
    fqReqState.loadingKey = "";
    fqReqState.recordsByCountry.clear();
    if (typeof fqClearReqHeadCache === "function") fqClearReqHeadCache();
    if (typeof ea === "object" && ea) ea.reqRev = "";
  }

  function fqReqPerms(mode) {
    const isStaff = mode === "staff" && typeof re === "function" && re();
    const isSupOrAdv = isStaff && ((typeof de === "function" && de()) || (typeof ne === "function" && ne()));
    return {
      isStaff,
      canEdit: isStaff && typeof de === "function" && de(),
      canExport: isSupOrAdv,
      canSeeNotes: isStaff,
      canAskAI: mode === "diy" || isSupOrAdv,
      canVerifyAI: isSupOrAdv
    };
  }

  function fqReqTax() {
    const raw = (typeof it === "function" ? it() : st.reqdb)?.taxonomy || {};
    const majors = Array.isArray(raw.majors) && raw.majors.length ? raw.majors : [];
    const groups = Array.isArray(raw.groups) && raw.groups.length
      ? raw.groups
      : [
        { id: "classical", zh: "古典" },
        { id: "pop", zh: "流行与现代" },
        { id: "jazz", zh: "爵士" },
        { id: "other", zh: "作曲与跨学科" }
      ];
    const countries = Array.isArray(raw.countries) && raw.countries.length
      ? raw.countries
      : [{ id: "UK", zh: "英国", en: "United Kingdom" }, { id: "US", zh: "美国", en: "United States" }];
    const levels = Array.isArray(raw.levels) && raw.levels.length
      ? raw.levels
      : [{ id: "UG", zh: "本科", en: "Undergraduate" }, { id: "PG", zh: "研究生", en: "Postgraduate" }];
    const cats = Array.isArray(raw.cats) && raw.cats.length
      ? raw.cats
      : [
        { id: "academic", zh: "学术", en: "Academic" },
        { id: "english", zh: "语言", en: "English Language" },
        { id: "audition", zh: "考试 / 面试", en: "Audition" },
        { id: "portfolio", zh: "作品集", en: "Portfolio" },
        { id: "process", zh: "流程", en: "Process" },
        { id: "fees", zh: "费用与奖学金", en: "Fees & Scholarships" }
      ];
    const stages = Array.isArray(raw.stages) && raw.stages.length ? raw.stages : FQREQ_FALLBACK_STAGES;
    return Object.assign({}, raw, { countries, levels, groups, majors, cats, stages, platforms: raw.platforms || [] });
  }

  function fqReqUserKey(mode, account) {
    return mode === "diy" ? (account?.id || "") : (typeof ae === "function" ? ae()?.id || "" : "");
  }
  function fqReqCacheKey(mode, account, country) {
    return `${mode}:${fqReqUserKey(mode, account)}:${country}`;
  }

  function fqReqAllSchools(mode) {
    const list = (typeof ca === "function" ? ca() : (st.reqdb?.schools || [])).slice();
    if (mode === "student") {
      const sid = typeof ae === "function" ? ae()?.studentId : "";
      const allowed = new Set((sid && typeof bt === "object" ? bt.appsOf(sid) : []).map(x => x.schoolId).filter(Boolean));
      return list.filter(s => allowed.has(s.id));
    }
    return list;
  }

  function fqReqIsSchoolOpen(mode, account, sch) {
    if (!sch) return false;
    if (mode === "diy") {
      if (account && typeof ua === "object" && typeof ua.school === "function") {
        return ua.school(account, sch.id);
      }
      return sch.open === true;
    }
    if (mode === "student") {
      const sid = typeof ae === "function" ? ae()?.studentId : "";
      const allowed = new Set((sid && typeof bt === "object" ? bt.appsOf(sid) : []).map(x => x.schoolId).filter(Boolean));
      return allowed.has(sch.id);
    }
    return true;
  }

  function fqReqCountryRecords(mode, account, country) {
    const cacheKey = fqReqCacheKey(mode, account, country);
    let recs = fqReqState.recordsByCountry.get(cacheKey);
    if (!recs) {
      const src = mode === "diy" ? (ea?.reqdb?.records || st.reqdb?.records || []) : (st.reqdb?.records || []);
      const schById = new Map(fqReqAllSchools(mode).map(s => [s.id, s]));
      recs = src.filter(r => {
        const sc = schById.get(r.school);
        return sc && sc.country === country;
      });
    }
    if (mode === "diy") {
      return recs.filter(r => fqReqIsSchoolOpen(mode, account, { id: r.school })).map(r => {
        if (r && (r.note || r.advisorNote || r.updatedBy)) {
          const cp = Object.assign({}, r);
          delete cp.note;
          delete cp.advisorNote;
          delete cp.updatedBy;
          return cp;
        }
        return r;
      });
    }
    if (mode === "student") {
      const allowed = new Set(fqReqAllSchools("student").map(s => s.id));
      return recs.filter(r => allowed.has(r.school)).map(r => {
        if (r && (r.note || r.advisorNote || r.updatedBy)) {
          const cp = Object.assign({}, r);
          delete cp.note;
          delete cp.advisorNote;
          delete cp.updatedBy;
          return cp;
        }
        return r;
      });
    }
    return recs;
  }

  function fqReqMergeHead(mode, head, { country = "" } = {}) {
    if (!head || typeof head !== "object") return;
    const target = mode === "diy" ? (ea.reqdb || (ea.reqdb = {})) : (st.reqdb || (st.reqdb = {}));
    if (head.taxonomy) target.taxonomy = head.taxonomy;
    if (Array.isArray(head.schools)) {
      if (country && Array.isArray(target.schools) && target.schools.length) {
        const hasOtherCountries = head.schools.some(s => s && s.country && s.country !== country);
        if (hasOtherCountries) {
          target.schools = head.schools;
        } else {
          const byId = new Map(head.schools.map(s => [s.id, s]));
          const others = target.schools.filter(s => s && s.country !== country && !byId.has(s.id));
          target.schools = others.concat(head.schools);
        }
      } else {
        target.schools = head.schools;
      }
    }
    if (head.version) target.version = head.version;
    if (head.exportedAt) target.exportedAt = head.exportedAt;
    if (mode === "diy") st.reqdb = target;
  }

  function fqReqMergeRecords(mode, account, country, records) {
    if (!Array.isArray(records)) return;
    const cacheKey = fqReqCacheKey(mode, account, country);
    fqReqState.recordsByCountry.set(cacheKey, records.slice());
    const target = mode === "diy" ? (ea.reqdb || (ea.reqdb = { records: [] })) : (st.reqdb || (st.reqdb = { records: [] }));
    const inCountry = new Set(fqReqAllSchools(mode).filter(s => s.country === country).map(s => s.id));
    const keep = (target.records || []).filter(r => !inCountry.has(r.school));
    target.records = keep.concat(records);
    if (mode === "diy") st.reqdb = target;
  }

  async function fqReqLoadData(mode, account, country, { force = false } = {}) {
    const key = fqReqCacheKey(mode, account, country);
    if (!force && fqReqState.loadedKey === key && fqReqState.recordsByCountry.has(key)) return;
    if (fqReqState.loadingKey === key) return;
    const isServer = mode === "diy" ? !!Zs : !!t;
    if (!isServer) {
      const src = (mode === "diy" ? (ea?.reqdb?.records || st.reqdb?.records) : st.reqdb?.records) || [];
      const inCountry = new Set(fqReqAllSchools(mode).filter(s => s.country === country).map(s => s.id));
      fqReqState.recordsByCountry.set(key, src.filter(r => inCountry.has(r.school)));
      fqReqState.loadedKey = key;
      fqReqState.err = "";
      return;
    }
    fqReqState.loadingKey = key;
    fqReqState.err = "";
    try {
      const path = mode === "diy"
        ? `/diy/reqdb/query?country=${encodeURIComponent(country)}`
        : `/reqdb/query?country=${encodeURIComponent(country)}`;
      const res = await ge.call("GET", path);
      if (res.head) fqReqMergeHead(mode, res.head, { country });
      if (res.metrics && mode === "staff") fqReqState.lastMetrics = res.metrics;
      if (res.watermarks && mode === "diy" && typeof diyWatermarks !== "undefined") {
        for (const [sid, wm] of Object.entries(res.watermarks)) diyWatermarks.set(sid, wm);
      }
      fqReqMergeRecords(mode, account, country, Array.isArray(res.records) ? res.records : []);
      if (mode === "staff" && typeof ye === "object" && ye.loaded) {
        fqReqAllSchools(mode).filter(s => s.country === country).forEach(s => ye.loaded.add(s.id));
      }
      if (mode === "diy" && typeof diyLoadedSchools !== "undefined") {
        fqReqAllSchools(mode).filter(s => s.country === country && fqReqIsSchoolOpen(mode, account, s)).forEach(s => diyLoadedSchools.add(s.id));
      }
      fqReqState.loadedKey = key;
    } catch (err) {
      if (err && (err.status === 404 || err.status === 405)) {
        // Progressive enhancement fallback when backend Phase A is not yet merged
        const targetSchools = fqReqAllSchools(mode).filter(s => s.country === country && fqReqIsSchoolOpen(mode, account, s));
        const allRecs = [];
        for (const sch of targetSchools) {
          try {
            const ep = mode === "diy"
              ? `/diy/reqdb/school/${encodeURIComponent(sch.id)}`
              : `/reqdb/school/${encodeURIComponent(sch.id)}`;
            const one = await ge.call("GET", ep);
            if (Array.isArray(one.records)) allRecs.push(...one.records);
            if (mode === "diy" && one.watermark && typeof diyWatermarks !== "undefined") diyWatermarks.set(sch.id, one.watermark);
          } catch (e2) {
            if (e2 && e2.status === 403) continue;
          }
        }
        fqReqMergeRecords(mode, account, country, allRecs);
        fqReqState.loadedKey = key;
      } else {
        fqReqState.err = (err && err.message) || "院校要求库数据加载失败，请重试。";
      }
    } finally {
      if (fqReqState.loadingKey === key) fqReqState.loadingKey = "";
      fqReqRepaint();
    }
  }

  /* ---------------- taxonomy & record helpers (verbatim v6.2 logic) ---------------- */
  const fqReqMajorById = id => fqReqTax().majors.find(m => m.id === id);
  const fqReqCatById = id => fqReqTax().cats.find(c => c.id === id) || { id, zh: id, en: id };
  const fqReqLevelById = id => fqReqTax().levels.find(l => l.id === id) || { id, zh: id, en: id };
  const fqReqCountryById = id => fqReqTax().countries.find(c => c.id === id) || { id, zh: id, en: id };
  const fqReqCatShortEn = c => String(c.en || "").split(/[\s&]/)[0];
  const fqReqCatHex = id => FQREQ_CAT_HEX[id] || "6E36B5";
  const fqReqCatVar = id => FQREQ_CAT_VAR[id] ? `var(${FQREQ_CAT_VAR[id]})` : "var(--fq-accent)";
  const fqReqIsOut = st => st === "none" || st === "pending";

  function fqReqExpandMajors(list) {
    const out = new Set(), majors = fqReqTax().majors;
    for (const m of list || []) {
      if (m === "*") majors.forEach(x => out.add(x.id));
      else if (String(m)[0] === "@") {
        const g = String(m).slice(1);
        majors.forEach(x => { if (x.group === g || x.sub === g) out.add(x.id); });
      } else out.add(m);
    }
    return out;
  }
  function fqReqNoteKeys(L, m) {
    const mj = fqReqMajorById(m), keys = [`${L}:${m}`, `ALL:${m}`];
    if (mj) {
      if (mj.sub) keys.push(`${L}:@${mj.sub}`, `ALL:@${mj.sub}`);
      if (mj.group) keys.push(`${L}:@${mj.group}`, `ALL:@${mj.group}`);
    }
    return keys;
  }
  function fqReqStatusOf(s, L, m) {
    if ((s.offers && s.offers[L] || []).includes(m)) return "offer";
    if ((s.related && s.related[L] || []).includes(m)) return "related";
    if ((s.pending && s.pending[L] || []).includes(m)) return "pending";
    if ((s.none && s.none[L] || []).includes(m)) return "none";
    const n = s.notOffered || {};
    return fqReqNoteKeys(L, m).some(k => n[k]) ? "none" : "pending";
  }
  function fqReqNoteOf(s, L, m) {
    const n = s.notOffered || {};
    for (const k of fqReqNoteKeys(L, m)) if (typeof n[k] === "string" && n[k]) return n[k];
    return "";
  }
  const fqReqRoundsT = () => fqReqTax().stages;
  const fqReqRndById = id => fqReqRoundsT().find(s => s.id === id) || { id, zh: id, en: id };
  const fqReqRndKinds = sg => Array.isArray(sg.k) ? sg.k : (sg.k ? [sg.k] : ["all"]);
  const fqReqRndVisible = sg => fqReqRndKinds(sg).some(k => fqReqState.ui.rounds.includes(k));
  const fqReqRndLabel = (sg, en) => en ? (sg.ten || fqReqRndKinds(sg).map(k => fqReqRndById(k).en).join(" / ")) : (sg.t || fqReqRndKinds(sg).map(k => fqReqRndById(k).zh).join(" / "));
  const fqReqSafeRndKey = k => Object.prototype.hasOwnProperty.call(FQREQ_RND_HEX, k) ? k : "all";
  const fqReqRndHex = sg => FQREQ_RND_HEX[fqReqSafeRndKey(fqReqRndKinds(sg)[0])];
  const fqReqRndVar = sg => `var(--r-${fqReqSafeRndKey(fqReqRndKinds(sg)[0])}, var(--fq-accent))`;
  const fqReqRndShort = (sg, en) => fqReqRndKinds(sg).map(k => (FQREQ_RND_SHORT[k] || [k, k])[en ? 1 : 0]).join(" / ");
  const fqReqRecRounds = r => (r.stages || []).filter(fqReqRndVisible);
  const fqReqIsLong = txt => String(txt || "").length > 360 || String(txt || "").split("\n").length > 9;
  const fqReqRecText = (r, includeNote) => [r.zh, r.en, r.prog, includeNote ? r.note : ""].concat((r.stages || []).flatMap(s => [s.t, s.ten, s.zh, s.en])).filter(Boolean).join("\n");
  const fqReqRecLong = (r, includeNote) => r.stages && r.stages.length ? fqReqRecText(r, includeNote).length > 700 : (fqReqIsLong(r.zh) || fqReqIsLong(r.en));
  const fqReqSortSchools = list => list.slice().sort((x, y) => (x.order || 99) - (y.order || 99) || String(x.abbr || "").localeCompare(String(y.abbr || "")));
  function fqReqSortRecs(list) {
    const cats = fqReqTax().cats;
    const ci = id => { const idx = cats.findIndex(c => c.id === id); return idx < 0 ? 99 : idx; };
    return list.slice().sort((x, y) => ci(x.cat) - ci(y.cat) || (x.order || 9) - (y.order || 9) || (x.level === "ALL") - (y.level === "ALL") || String(x.id || "").localeCompare(String(y.id || "")));
  }
  const fqReqDlKinds = d => {
    const ks = (Array.isArray(d.k) ? d.k : d.k ? [d.k] : []).filter(k => FQREQ_DL_KINDS[k]);
    return ks.length ? ks : ["app"];
  };
  const fqReqDlKindText = (d, en) => fqReqDlKinds(d).map(k => FQREQ_DL_KINDS[k][en ? 1 : 0]).join(" + ");
  const fqReqDlKindHTML = (d, en) => fqReqDlKinds(d).map(k => `<span class="fqreq-dk${k === "pre" ? " pre" : ""}">${a(FQREQ_DL_KINDS[k][en ? 1 : 0])}</span>`).join("");

  function fqReqIeltsRows(s, recs) {
    const ui = fqReqState.ui, out = [];
    recs.filter(r => r.school === s.id && r.cat === "english" && (r.level === ui.level || r.level === "ALL") && fqReqExpandMajors(r.majors).has(ui.major))
      .forEach(r => (r.ielts || []).forEach(row => {
        if (!row.mj || !row.mj.length || fqReqExpandMajors(row.mj).has(ui.major)) out.push(row);
      }));
    return out;
  }
  function fqReqDeadlineRows(s) {
    const ui = fqReqState.ui;
    if (typeof fqFilterSpecificDeadlines === "function") {
      return fqFilterSpecificDeadlines(s.deadlines || [], ui.level, ui.major).slice().sort((x, y) => (x.d || "9999").localeCompare(y.d || "9999"));
    }
    const mj = fqReqMajorById(ui.major) || {};
    const score = row => {
      if (!(row.lv === "ALL" || !row.lv || row.lv === ui.level)) return -1;
      let best = -1;
      for (const m of (row.mj && row.mj.length ? row.mj : ["*"])) {
        const sc = m === ui.major ? 3 : (mj.sub && m === "@" + mj.sub) ? 2 : m === "@" + mj.group ? 1 : m === "*" ? 0 : -1;
        best = Math.max(best, sc);
      }
      return best < 0 ? -1 : best * 2 + (row.lv === ui.level ? 1 : 0);
    };
    const rows = (s.deadlines || []).map(r => [score(r), r]).filter(x => x[0] >= 0);
    if (!rows.length) return [];
    const byKindDated = {}, byKindAll = {};
    for (const [sc, r] of rows) {
      const hasD = /^\d{4}-\d{2}-\d{2}/.test(String(r.d || ""));
      for (const k of fqReqDlKinds(r)) {
        byKindAll[k] = Math.max(byKindAll[k] ?? -1, sc);
        if (hasD) byKindDated[k] = Math.max(byKindDated[k] ?? -1, sc);
      }
    }
    return rows.filter(([sc, r]) => {
      const hasD = /^\d{4}-\d{2}-\d{2}/.test(String(r.d || ""));
      return fqReqDlKinds(r).some(k => {
        const mxD = byKindDated[k] ?? -1;
        return hasD ? sc >= mxD : mxD < 0 ? sc >= (byKindAll[k] ?? -1) : sc > mxD;
      });
    }).map(x => x[1]).sort((x, y) => (x.d || "9999").localeCompare(y.d || "9999"));
  }
  function fqReqPreModel(s, recs) {
    const ui = fqReqState.ui, items = [];
    fqReqSortRecs(recs.filter(r => r.school === s.id && (r.level === ui.level || r.level === "ALL") && fqReqExpandMajors(r.majors).has(ui.major) && r.stages && r.stages.length))
      .forEach(r => r.stages.forEach(sg => { if (fqReqRndKinds(sg).includes("pre")) items.push({ r, sg }); }));
    return { items, dls: fqReqDeadlineRows(s).filter(d => fqReqDlKinds(d).includes("pre")) };
  }
  function fqReqHasPre(s, recs) {
    const p = fqReqPreModel(s, recs);
    return !!(p.items.length || p.dls.length);
  }
  function fqReqPreFlagHTML(s, st, recs) {
    if (fqReqIsOut(st)) return "";
    const p = fqReqPreModel(s, recs);
    if (!p.items.length && !p.dls.length) return "";
    const d = p.dls.find(r => r.d);
    return `<span class="pre-flag" title="预审（pre-screening）的曲目与要求见下方考试条目中标“预审”的环节"><em>预审</em><b>需要</b>${d ? `<span>· 截止 <span class="mono">${a(d.d)}</span></span>` : ""}<span>· 曲目见考试条目</span></span>`;
  }
  function fqReqFmtDate(d, en) {
    if (!d) return en ? "TBC" : "待公布";
    const parts = String(d).split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return String(d);
    const [y, m, dd] = parts;
    if (en) return `${dd} ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m - 1] || m} ${y}`;
    return `${y} 年 ${m} 月 ${dd} 日`;
  }

  /* ---------------- XSS-safe Markdown + Search Highlight ---------------- */
  function fqReqParseLines(text) {
    const out = [];
    for (let ln of String(text || "").split("\n")) {
      ln = ln.trim();
      if (!ln) continue;
      if (ln.startsWith("## ")) out.push({ t: "h", s: ln.slice(3) });
      else if (/^[-•]\s+/.test(ln)) out.push({ t: "li", s: ln.replace(/^[-•]\s+/, "") });
      else out.push({ t: "p", s: ln });
    }
    return out;
  }
  const fqReqStripMd = s => String(s || "").replace(/\*\*(.+?)\*\*/g, "$1");
  function fqReqHl(escapedHtml, q) {
    if (!q) return escapedHtml;
    const re = new RegExp(a(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    const splitRe = /[&<>"']/.test(q) ? /(<[^>]+>)/ : /(<[^>]+>|&[a-z#0-9]+;)/i;
    return escapedHtml.split(splitRe).map(part => {
      if (!part || part[0] === "<" || (!/[&<>"']/.test(q) && part[0] === "&" && part.endsWith(";"))) return part;
      return part.replace(re, m => `<mark>${m}</mark>`);
    }).join("");
  }
  const fqReqInl = (s, q) => fqReqHl(a(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"), q);
  function fqReqRich(text, q) {
    let h = "", ul = false;
    for (const l of fqReqParseLines(text)) {
      if (l.t === "li") {
        if (!ul) { h += "<ul>"; ul = true; }
        h += `<li>${fqReqInl(l.s, q)}</li>`;
        continue;
      }
      if (ul) { h += "</ul>"; ul = false; }
      h += l.t === "h" ? `<div class="h">${fqReqInl(l.s, q)}</div>` : `<p>${fqReqInl(l.s, q)}</p>`;
    }
    if (ul) h += "</ul>";
    return h;
  }
  function fqReqPlain(text) {
    return fqReqParseLines(text).map(l => l.t === "h" ? `【${fqReqStripMd(l.s)}】` : l.t === "li" ? `• ${fqReqStripMd(l.s)}` : fqReqStripMd(l.s));
  }
  function fqReqShortUrl(u) {
    try {
      const x = new URL(u);
      let p = decodeURIComponent(x.pathname).replace(/\/$/, "");
      if (p.length > 34) p = "/…" + p.slice(p.lastIndexOf("/", p.length - 2));
      return x.hostname.replace(/^www\./, "") + p;
    } catch (err) {
      return u;
    }
  }

  /* ---------------- View Model ---------------- */
  function fqReqBuildView(mode, account, { forceShowNone = false } = {}) {
    const ui = fqReqState.ui,
      perms = fqReqPerms(mode),
      q = ui.q.trim(),
      showNone = forceShowNone || ui.showNone,
      schools = fqReqSortSchools(fqReqAllSchools(mode).filter(s => s.country === ui.country)),
      recsAll = fqReqCountryRecords(mode, account, ui.country),
      out = [];
    for (const s of schools) {
      if (ui.schoolsOff.includes(s.id)) continue;
      const stCode = fqReqStatusOf(s, ui.level, ui.major);
      if (fqReqIsOut(stCode) && !showNone) continue;
      const open = fqReqIsSchoolOpen(mode, account, s);
      if (mode === "diy" && !open) {
        if (q) {
          const hit = [s.abbr, s.zh, s.en, s.city_zh, s.city_en].some(x => String(x || "").toLowerCase().includes(q.toLowerCase()));
          if (!hit) continue;
        }
        out.push({ s, open: false, st: stCode, note: "", recs: [] });
        continue;
      }
      let recs = fqReqIsOut(stCode)
        ? []
        : recsAll.filter(r => r.school === s.id && (r.level === ui.level || r.level === "ALL") && fqReqExpandMajors(r.majors).has(ui.major) && ui.cats.includes(r.cat));
      recs = recs.filter(r => !r.stages || !r.stages.length || fqReqRecRounds(r).length);
      if (q) {
        const k = q.toLowerCase();
        recs = recs.filter(r => [fqReqRecText(r, perms.canSeeNotes), s.abbr, s.zh, s.en].some(x => String(x || "").toLowerCase().includes(k)));
        if (!recs.length) continue;
      }
      out.push({ s, open: true, st: stCode, note: stCode === "offer" ? "" : fqReqNoteOf(s, ui.level, ui.major), recs: fqReqSortRecs(recs) });
    }
    return { items: out, recsAll };
  }

  function fqReqSumSchools(mode, account) {
    const ui = fqReqState.ui;
    return fqReqSortSchools(fqReqAllSchools(mode).filter(s => s.country === ui.country && !ui.schoolsOff.includes(s.id) && fqReqIsSchoolOpen(mode, account, s)))
      .map(s => ({ s, st: fqReqStatusOf(s, ui.level, ui.major) }))
      .filter(x => !fqReqIsOut(x.st));
  }
  function fqReqSumModel(schoolList, recsAll) {
    const ielts = schoolList.map(x => ({ s: x.s, st: x.st, rows: fqReqIeltsRows(x.s, recsAll) }));
    const firstD = x => (x.rows.find(r => r.d) || {}).d || "9999";
    const dl = schoolList.map(x => ({ s: x.s, st: x.st, rows: fqReqDeadlineRows(x.s) }))
      .sort((x, y) => firstD(x).localeCompare(firstD(y)) || (x.s.order || 99) - (y.s.order || 99));
    return { ielts, dl };
  }

  /* ---------------- Single-Topbar Helpers & Renderers ---------------- */
  function fqReqTopbarStatusHTML(mode, account) {
    const ui = fqReqState.ui,
      perms = fqReqPerms(mode),
      allSchools = fqReqAllSchools(mode),
      countryRecs = fqReqCountryRecords(mode, account, ui.country),
      co = fqReqCountryById(ui.country),
      isLoading = !!fqReqState.loadingKey && !fqReqState.recordsByCountry.has(fqReqCacheKey(mode, account, ui.country)),
      statusAttr = fqReqState.err ? "error" : isLoading ? "loading" : "db";
    let statusText = "";
    if (isLoading) statusText = "正在读取院校要求库…";
    else if (fqReqState.err) statusText = "数据库读取失败";
    else if (mode === "student") statusText = `我的已申院校<span class="long"> · ${allSchools.length} 所 · ${countryRecs.length} 条（${a(co.zh)}）</span>`;
    else if (mode === "diy") {
      const ent = account && typeof diyEnt === "function" ? diyEnt(account) : null;
      const openCnt = allSchools.filter(s => fqReqIsSchoolOpen(mode, account, s)).length;
      statusText = ent?.allSchools
        ? `全库已解锁<span class="long"> · ${allSchools.length} 所 · ${countryRecs.length} 条（${a(co.zh)}）</span>`
        : `已解锁 ${openCnt}/${ent?.schoolQuota ?? openCnt} 所<span class="long"> · 共收录 ${allSchools.length} 所</span>`;
    } else {
      statusText = `共享库<span class="long"> · ${allSchools.length} 所 · ${countryRecs.length} 条（${a(co.zh)}）</span>${perms.canEdit ? "" : " · 只读"}`;
    }
    return `<div class="fqreq-src" data-s="${statusAttr}"><i class="dot"></i><span>${statusText}</span></div>`;
  }

  function fqReqTopbarActionsHTML(mode) {
    const perms = fqReqPerms(mode);
    if (!perms.canEdit) return "";
    return `<label class="fqreq-tog"><input type="checkbox" data-fqreq="edit-toggle" ${fqReqState.edit ? "checked" : ""}> 编辑模式</label>
      <button type="button" class="fqreq-btn sm" data-fqreq="open-data">${FQREQ_ICON.db}<span>数据管理</span></button>`;
  }

  let fqReqTopObserver = null, fqReqObservedBar = null, fqReqResizeBound = false;
  function fqReqSyncTopOffset() {
    if (typeof document === "undefined") return;
    const root = document.getElementById("fqreqRoot");
    const bar = document.querySelector(".topbar");
    if (root && bar && bar.offsetHeight) {
      root.style.setProperty("--fq-shell-top", bar.offsetHeight + "px");
    }
    if (bar && typeof ResizeObserver === "function" && fqReqObservedBar !== bar) {
      if (fqReqTopObserver) fqReqTopObserver.disconnect();
      fqReqObservedBar = bar;
      fqReqTopObserver = new ResizeObserver(() => {
        const r = document.getElementById("fqreqRoot");
        if (r && bar.offsetHeight) r.style.setProperty("--fq-shell-top", bar.offsetHeight + "px");
      });
      fqReqTopObserver.observe(bar);
    }
    if (!fqReqResizeBound && typeof window !== "undefined") {
      fqReqResizeBound = true;
      window.addEventListener("resize", fqReqSyncTopOffset);
    }
  }

  function fqReqCloseRail() {
    if (!fqReqState.railOpen) return;
    fqReqState.railOpen = false;
    if (typeof document !== "undefined") {
      const root = document.getElementById("fqreqRoot");
      if (root) root.classList.remove("rail-open");
    }
  }

  function fqReqOnRouteLeave() {
    fqReqState.railOpen = false;
    fqReqState.pendingScrollSchoolId = "";
    fqReqCloseDlg();
  }

  function fqReqRenderRail(mode, account) {
    const ui = fqReqState.ui,
      tax = fqReqTax(),
      allSchools = fqReqAllSchools(mode),
      inCountry = allSchools.filter(s => s.country === ui.country),
      recsAll = fqReqCountryRecords(mode, account, ui.country),
      cntCountry = cid => allSchools.filter(s => s.country === cid).length,
      majorCounts = mid => {
        let o = 0, r = 0;
        inCountry.forEach(s => {
          const stCode = fqReqStatusOf(s, ui.level, mid);
          if (stCode === "offer") o++;
          else if (stCode === "related") r++;
        });
        return { o, r };
      },
      inc = inCountry.filter(s => !ui.schoolsOff.includes(s.id) && fqReqIsSchoolOpen(mode, account, s) && (ui.showNone || !fqReqIsOut(fqReqStatusOf(s, ui.level, ui.major)))),
      catCount = cid => recsAll.filter(r => r.cat === cid && inc.some(s => s.id === r.school && !fqReqIsOut(fqReqStatusOf(s, ui.level, ui.major))) && (r.level === ui.level || r.level === "ALL") && fqReqExpandMajors(r.majors).has(ui.major)).length,
      rndPool = recsAll.filter(r => r.stages && (r.cat === "audition" || r.cat === "portfolio") && inc.some(s => s.id === r.school && !fqReqIsOut(fqReqStatusOf(s, ui.level, ui.major))) && (r.level === ui.level || r.level === "ALL") && fqReqExpandMajors(r.majors).has(ui.major)),
      rndCount = kid => rndPool.reduce((acc, r) => acc + r.stages.filter(sg => fqReqRndKinds(sg).includes(kid)).length, 0),
      anyCountryOff = inCountry.some(s => ui.schoolsOff.includes(s.id));

    const groupsHtml = tax.groups.map(g => {
      const mjs = tax.majors.filter(m => m.group === g.id);
      if (!mjs.length) return "";
      return `<div class="fqreq-mgrp">${a(g.zh)}</div>` + mjs.map(m => {
        const c = majorCounts(m.id);
        return `<button type="button" class="fqreq-mi${c.o + c.r ? "" : " zero"}" data-fqreq="major" data-val="${a(m.id)}" aria-pressed="${ui.major === m.id}"><span class="mn">${a(m.zh)}<i>${a(m.en)}</i></span><span class="ct">${c.o} 所${c.r ? ` +${c.r}` : ""}</span></button>`;
      }).join("");
    }).join("");

    const schoolItemsHtml = fqReqSortSchools(inCountry).map(s => {
      const open = fqReqIsSchoolOpen(mode, account, s);
      const stCode = fqReqStatusOf(s, ui.level, ui.major);
      const off = ui.schoolsOff.includes(s.id);
      const badge = mode === "diy" && !open
        ? `<span class="fqreq-st ${fqReqIsOut(stCode) ? stCode : "locked"}">${fqReqIsOut(stCode) ? (FQREQ_ST_LABEL[stCode] || stCode) : "未解锁"}</span>`
        : `<span class="fqreq-st ${stCode}">${FQREQ_ST_LABEL[stCode] || stCode}</span>`;
      return `<label class="fqreq-si${fqReqIsOut(stCode) && !ui.showNone ? " dim" : ""}">
        <input type="checkbox" data-fqreq="school-chk" data-val="${a(s.id)}" ${off ? "" : "checked"}>
        ${fqSchoolLogo(s, 24, mode === "diy" && !open ? "locked" : "")}
        <span class="sn"><b>${a(s.abbr)}</b><span>${a(s.zh)}</span></span>
        ${badge}
      </label>`;
    }).join("") || '<div class="fqreq-hint">该国家暂无可查看的院校。</div>';

    return `<aside class="fqreq-rail" aria-label="院校要求筛选">
      <div class="fqreq-search"><span aria-hidden="true">${FQREQ_ICON.search}</span><input id="fqreqSearchInput" data-fqreq="search" type="search" placeholder="搜索要求、曲目、院校…" value="${a(ui.q)}" aria-label="搜索"></div>
      <section class="fqreq-fs"><div class="fqreq-fs-h"><b>国家</b><i>Country</i></div>
        <div class="fqreq-chips">${tax.countries.map(c => {
          const n = cntCountry(c.id);
          return `<button type="button" class="fqreq-chip" data-fqreq="country" data-val="${a(c.id)}" aria-pressed="${ui.country === c.id}" ${n ? "" : 'disabled title="暂无院校"'}>${a(c.zh)} <small>${n ? n + " 所" : "暂无"}</small></button>`;
        }).join("")}</div></section>
      <section class="fqreq-fs"><div class="fqreq-fs-h"><b>申请级别</b><i>Level</i></div>
        <div class="fqreq-seg">${tax.levels.map(lv => `<button type="button" data-fqreq="level" data-val="${a(lv.id)}" aria-pressed="${ui.level === lv.id}">${a(lv.zh)}<i>${a(lv.en)}</i></button>`).join("")}</div></section>
      <section class="fqreq-fs"><div class="fqreq-fs-h"><b>专业</b><i>Major</i></div>
        <div class="fqreq-mlist">${groupsHtml}</div></section>
      <section class="fqreq-fs"><div class="fqreq-fs-h"><b>院校</b><i>Schools</i><button type="button" class="lnk" data-fqreq="school-all">${anyCountryOff ? "全选" : "清空"}</button></div>
        <div class="fqreq-slist">${schoolItemsHtml}</div>
        <label class="fqreq-tog"><input type="checkbox" data-fqreq="show-none" ${ui.showNone ? "checked" : ""}> 显示未开设 / 待收录该方向的院校</label></section>
      <section class="fqreq-fs"><div class="fqreq-fs-h"><b>内容类目</b><i>Contents</i></div>
        <div class="fqreq-seg mini"><button type="button" data-fqreq="preset" data-val="exam">考试·作品集</button><button type="button" data-fqreq="preset" data-val="acad">学术·语言</button><button type="button" data-fqreq="preset" data-val="all">全部</button></div>
        <div class="fqreq-clist">${tax.cats.map(c => `<label class="fqreq-ci" style="--cc:${fqReqCatVar(c.id)}"><input type="checkbox" data-fqreq="cat-chk" data-val="${a(c.id)}" ${ui.cats.includes(c.id) ? "checked" : ""}><span class="sw"></span><span>${a(c.zh)} <i>${a(fqReqCatShortEn(c))}</i></span><small>${catCount(c.id)}</small></label>`).join("")}</div></section>
      ${ui.cats.includes("audition") || ui.cats.includes("portfolio") ? `<section class="fqreq-fs"><div class="fqreq-fs-h"><b>考试环节</b><i>Rounds</i></div>
        <div class="fqreq-seg mini"><button type="button" data-fqreq="rpreset" data-val="online">录像 / 线上</button><button type="button" data-fqreq="rpreset" data-val="live">现场</button><button type="button" data-fqreq="rpreset" data-val="all">全部</button></div>
        <div class="fqreq-clist">${fqReqRoundsT().map(g => `<label class="fqreq-ci" style="--cc:var(--r-${fqReqSafeRndKey(g.id)}, var(--fq-accent))"><input type="checkbox" data-fqreq="rnd-chk" data-val="${a(g.id)}" ${ui.rounds.includes(g.id) ? "checked" : ""}><span class="sw"></span><span>${a(g.zh)}</span><small>${rndCount(g.id)}</small></label>`).join("")}</div>
        <div class="fqreq-hint">只影响考试 / 作品集类目；走线上路线时，可去掉“现场考试”。</div></section>` : ""}
      <div class="fqreq-rail-foot">${mode === "staff" ? "共享数据库与全站申请工作站实时同步，由申请主管统一维护。<br>递交申请前请始终以各院校官网最新公布为准。" : mode === "student" ? "仅展示你当前在申院校的官方核实要求；具体安排请以顾问同步为准。<br>递交申请前请始终以各院校官网最新公布为准。" : "已解锁院校中英双语要求永久在线可查。"}</div>
    </aside>`;
  }

  function fqReqEnTagHTML(et) {
    return `<span class="fqreq-tag${et === "original" ? " orig" : ""}">${et === "original" ? "官网原文" : "英文摘要"}</span>`;
  }

  function fqReqRoundsHTML(r, q, open, includeNote) {
    const L = fqReqState.ui.lang;
    const pair = (zh, en, et) => `<div class="fqreq-stg-b">${L !== "en" && zh ? `<div class="fqreq-cell-t zh-t"><div class="fqreq-tx">${fqReqRich(zh, q)}</div></div>` : ""}${L !== "zh" && en ? `<div class="fqreq-cell-t en-t">${et ? fqReqEnTagHTML(et) : ""}<div class="fqreq-tx">${fqReqRich(en, q)}</div></div>` : ""}</div>`;
    let h = "";
    if (r.zh || r.en) h += `<div class="fqreq-stg-intro">${pair(r.zh || "", r.en || "")}</div>`;
    for (const sg of fqReqRecRounds(r)) {
      h += `<div class="fqreq-stg" style="--sc:${fqReqRndVar(sg)}"><div class="fqreq-stg-h"><span class="k">${a(fqReqRndShort(sg, L === "en"))}</span><span>${fqReqHl(a(fqReqRndLabel(sg, L === "en")), q)}</span></div>${pair(sg.zh, sg.en, sg.enType)}</div>`;
    }
    const long = fqReqRecLong(r, includeNote);
    return `<div class="fqreq-stg-wrap"><div class="fqreq-stg-in${long && !open ? " clamp2" : ""}">${h}</div>${long && !fqReqState.ui.expandAll ? `<button type="button" class="fqreq-more" data-fqreq="more" data-id="${a(r.id)}">${open ? "收起" : "展开全文"}</button>` : ""}</div>`;
  }

  function fqReqRoundsMini(r, q) {
    const en = fqReqState.ui.lang === "en", pick = x => en ? x.en : x.zh;
    let h = (r.zh || r.en) && pick(r) ? `<div class="fqreq-tx">${fqReqRich(pick(r), q)}</div>` : "";
    for (const sg of fqReqRecRounds(r)) {
      h += `<div class="fqreq-mx-r" style="--sc:${fqReqRndVar(sg)}"><b>${a(fqReqRndLabel(sg, en))}</b><div class="fqreq-tx">${fqReqRich(pick(sg), q)}</div></div>`;
    }
    return h;
  }

  function fqReqRowHTML(r, perms) {
    const ui = fqReqState.ui,
      c = fqReqCatById(r.cat),
      off = perms.canExport && fqReqState.desel.has(r.id),
      q = ui.q.trim(),
      open = ui.expandAll || fqReqState.expanded.has(r.id);
    const cell = (txt, cls, tag) => {
      const long = fqReqIsLong(txt) && !open;
      return `<div class="fqreq-cell-t ${cls}">${tag || ""}<div class="fqreq-tx${long ? " fqreq-clamp" : ""}">${fqReqRich(txt, q)}</div>${fqReqIsLong(txt) && !ui.expandAll ? `<button type="button" class="fqreq-more" data-fqreq="more" data-id="${a(r.id)}">${open ? "收起" : "展开全文"}</button>` : ""}</div>`;
    };
    const staged = r.stages && r.stages.length;
    const body = staged
      ? fqReqRoundsHTML(r, q, open, perms.canSeeNotes)
      : `${ui.lang !== "en" ? cell(r.zh, "zh-t") : ""}${ui.lang !== "zh" ? cell(r.en, "en-t", fqReqEnTagHTML(r.enType)) : ""}`;
    const validSrcs = (r.src || []).map(u => fqValidHttpUrl(u)).filter(Boolean);
    return `<div class="fqreq-row lang-${a(ui.lang)}${perms.canExport ? "" : " no-cb"}${off ? " off" : ""}" data-rid="${a(r.id)}">
      ${perms.canExport ? `<input type="checkbox" data-fqreq="sel-rec" data-id="${a(r.id)}" ${off ? "" : "checked"} aria-label="导出此条">` : ""}
      <div class="fqreq-cat" style="--cc:${fqReqCatVar(r.cat)}"><b>${a(c.zh)}</b><i>${a(fqReqCatShortEn(c))}</i>${r.prog ? `<span class="prog">${fqReqHl(a(r.prog), q)}</span>` : ""}${r.level === "ALL" ? '<span class="lv">本科 / 研究生通用</span>' : ""}</div>
      ${body}
      <div class="fqreq-srcs">${validSrcs.map(u => `<a href="${a(u)}" target="_blank" rel="noopener noreferrer" title="${a(u)}">${a(fqReqShortUrl(u))}</a>`).join("")}<span class="vd">核实 <span class="mono">${a(r.verified || "")}</span></span>${perms.canVerifyAI && validSrcs.length ? `<button type="button" class="fqreq-btn sm fqreq-ai-btn" data-fqreq="verify-rec" data-id="${a(r.id)}">核实官网</button>` : ""}${perms.canEdit && fqReqState.edit ? `<span class="ed"><button type="button" class="fqreq-btn sm" data-fqreq="edit-rec" data-id="${a(r.id)}" data-sid="${a(r.school)}">${FQREQ_ICON.edit}编辑</button></span>` : ""}</div>
      ${perms.canSeeNotes && r.note ? `<div class="fqreq-note"><b>顾问备注</b>${a(r.note)}</div>` : ""}
    </div>`;
  }

  function fqReqLockedBlurCopy(majorId) {
    const m = String(majorId || "");
    if (/(voice|vocal|opera|sing)/i.test(m)) return "歌剧咏叹调与艺术歌曲语言配比、背谱与钢伴说明……";
    if (/(pop|jazz|prod|tech|song|film|audio|contemp|comm|modern)/i.test(m)) return "自选曲风格范围、原创作品集格式与伴奏轨要求……";
    if (/(comp|cond|theory)/i.test(m)) return "总谱 PDF 与音频提交规格、面试视奏/试听环节……";
    return "预审曲目时期与时长要求、背谱规定及录像机位说明……";
  }

  function fqReqLockedSchoolHTML(x, account) {
    const s = x.s,
      ent = account && typeof diyEnt === "function" ? diyEnt(account) : { schoolQuota: 3, unlockedSchoolIds: [], readOnly: false, allSchools: false },
      used = (ent.unlockedSchoolIds || []).length,
      canUnlock = !ent.readOnly && !ent.allSchools && used < ent.schoolQuota,
      upHint = typeof diyNextQuotaHint === "function" ? diyNextQuotaHint(ent) : { tier: "starter_599", btn: "升级解锁更多院校", desc: "升级档位即可扩展院校解锁名额" },
      pCnt = Number(s.portalCount) || 0,
      focused = fqReqState.focusedSchoolId === s.id,
      stOut = fqReqIsOut(x.st),
      curMajor = fqReqState?.ui?.major || account?.majorId || "";
    return `<section class="fqreq-sch is-locked${focused ? " is-focused" : ""}" data-sid="${a(s.id)}">
      <div class="fqreq-sch-h no-cb">
        <div class="fqreq-sch-logo-wrap">${fqSchoolLogo(s, 40, "locked")}</div>
        <div class="fqreq-sch-name"><span class="ab">${a(s.abbr)}</span><span class="zh">${a(s.zh)}</span><span class="enn">${a(s.en)}</span></div>
        <div class="fqreq-sch-r">
          <span class="fqreq-st ${x.st}">${FQREQ_ST_LABEL[x.st] || x.st}</span>
          <span class="fqreq-st locked">未解锁</span>
        </div>
        <div class="fqreq-sch-meta">
          <span><em>城市</em>${a(s.city_zh || "")} ${a(s.city_en || "")}</span>
          ${s.system ? `<span><em>申请</em>${a(s.system)}</span>` : ""}
          ${pCnt ? `<span><em>网申入口</em>解锁后直达 ${pCnt} 个官方平台</span>` : ""}
        </div>
      </div>
      <div class="fqreq-locked-body">
        <div class="diy-cover">
          <div class="diy-blur diy-req" style="padding:12px" aria-hidden="true">
            <h4>预审录像与现场面试要求（中英双语官方核实）</h4>
            <div>${a(fqReqLockedBlurCopy(curMajor))}</div>
            <h4>学术成绩、雅思总分与单项直录线</h4>
            <div>本科/研究生分档语言分数要求、最晚补交时间与官方豁免条件……</div>
            <h4>多平台网申入口与预审/主申请截止日</h4>
            <div>含 UCAS / Common App / Acceptd / 学院系统直达入口与院校代码……</div>
          </div>
          <div class="diy-cover-msg">
            <div>
              <span class="diy-badge">${stOut ? "当前方向" + (FQREQ_ST_LABEL[x.st] || "未开设") : "全球音乐学院要求库已收录"}</span>
              <h4 style="margin:6px 0 4px;color:var(--accent);font-size:15px">解锁「${a(s.zh || s.en)}」官方完整要求</h4>
              <div class="small muted">${stOut ? "提示：本校在当前所选专业/级别下标记为「" + (FQREQ_ST_LABEL[x.st] || "未开设") + "」，建议优先解锁开设目标专业的院校。" : canUnlock ? `当前档位可自选解锁 ${ent.schoolQuota} 所目标音乐学院（已用 ${used} / ${ent.schoolQuota} 所）` : ent.readOnly ? "会员已到期，目前保留查看已解锁院校；续期后可继续解锁" : `当前档位的 ${ent.schoolQuota} 所名额已用满；${upHint.desc}`}</div>
              <div class="row mt8" style="justify-content:center;gap:8px;flex-wrap:wrap">
                ${canUnlock ? `<button type="button" class="fqreq-btn sm pri" data-act="diy-unlock-school" data-school="${a(s.id)}">解锁本校（剩 ${ent.schoolQuota - used} 所）</button>` : `<button type="button" class="fqreq-btn sm pri" data-act="diy-paywall" data-key="library_quota" data-tier="${a(upHint.tier)}" data-ref="${a(s.id)}">${a(upHint.btn)}</button>`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  function fqReqSchoolHTML(x, mode, account, perms, recsAll) {
    if (mode === "diy" && !x.open) return fqReqLockedSchoolHTML(x, account);
    const s = x.s,
      ui = fqReqState.ui,
      allSel = x.recs.length && x.recs.every(r => !fqReqState.desel.has(r.id)),
      ed = perms.canEdit && fqReqState.edit,
      webUrl = fqValidHttpUrl(s.web),
      focused = fqReqState.focusedSchoolId === s.id,
      wmCode = mode === "diy" && typeof diyWatermarks !== "undefined" ? (diyWatermarks.get(s.id) || (typeof diyMaskPhone === "function" && account ? diyMaskPhone(account) : "")) : "";
    const meta = [
      `<span><em>城市</em>${a(s.city_zh || "")} ${a(s.city_en || "")}</span>`,
      s.system ? `<span><em>申请</em>${a(s.system)}</span>` : "",
      s.china ? `<span><em>中国考点</em>${a(s.china)}</span>` : "",
      fqReqPreFlagHTML(s, x.st, recsAll),
      `<span><em>核实</em><span class="mono">${a(s.verified || "")}</span></span>`,
      webUrl ? `<span><a href="${a(webUrl)}" target="_blank" rel="noopener noreferrer">官网 ↗</a></span>` : "",
      wmCode ? `<span><em>查阅编号</em><span class="mono">${a(wmCode)}</span></span>` : ""
    ].filter(Boolean).join("");
    const portalStrip = typeof fqPortalStripHtml === "function" ? fqPortalStripHtml(s, ui.level, { max: 4 }) : "";
    const diyAddBtn = mode === "diy" && account && typeof diyEnt === "function" && !diyEnt(account).readOnly
      ? `<button type="button" class="fqreq-btn sm pri" data-act="diy-app-new" data-school="${a(s.id)}">${FQREQ_ICON.plus}加入我的申请</button>`
      : "";
    const aiAskBtn = perms.canAskAI
      ? `<button type="button" class="fqreq-btn sm fqreq-ai-btn" data-fqreq="ask-school" data-id="${a(s.id)}">✨ 问 AI</button>`
      : "";
    return `<section class="fqreq-sch${focused ? " is-focused" : ""}" data-sid="${a(s.id)}">
      <div class="fqreq-sch-h${perms.canExport ? "" : " no-cb"}">
        ${perms.canExport ? (x.recs.length ? `<input type="checkbox" data-fqreq="sel-school" data-id="${a(s.id)}" ${allSel ? "checked" : ""} aria-label="选择 ${a(s.abbr)} 全部条目">` : "<span></span>") : ""}
        <div class="fqreq-sch-logo-wrap">${fqSchoolLogo(s, 40, mode === "diy" ? "ok" : "")}</div>
        <div class="fqreq-sch-name"><span class="ab">${a(s.abbr)}</span><span class="zh">${a(s.zh)}</span><span class="enn">${a(s.en)}</span></div>
        <div class="fqreq-sch-r">
          ${x.st !== "offer" ? `<span class="fqreq-st ${x.st}">${FQREQ_ST_LABEL[x.st] || x.st}</span>` : ""}
          ${aiAskBtn}
          ${diyAddBtn}
          ${ed ? `<button type="button" class="fqreq-btn sm" data-fqreq="edit-school" data-id="${a(s.id)}">${FQREQ_ICON.edit}院校</button><button type="button" class="fqreq-btn sm" data-act="reqdb-school-edit" data-id="${a(s.id)}">Logo·Portal</button><button type="button" class="fqreq-btn sm" data-fqreq="add-rec" data-id="${a(s.id)}">${FQREQ_ICON.plus}要求</button>` : ""}
        </div>
        <div class="fqreq-sch-meta">${meta}</div>
      </div>
      ${portalStrip ? `<div class="fqreq-sch-portals">${portalStrip}</div>` : ""}
      ${x.st !== "offer" ? `<p class="fqreq-callout ${x.st}"><b>${FQREQ_ST_LABEL[x.st] || x.st}</b>${a(x.note || FQREQ_ST_DEFAULT[x.st] || "")}</p>` : ""}
      ${x.recs.length ? `<div class="fqreq-rows">${x.recs.map(r => fqReqRowHTML(r, perms)).join("")}</div>` : ""}
    </section>`;
  }

  function fqReqMatrixCellHTML(r, q) {
    const L = fqReqState.ui.lang;
    if (r.stages && r.stages.length) {
      if (L !== "both") return fqReqRoundsMini(r, q);
      let h = (r.zh ? `<div class="fqreq-tx">${fqReqRich(r.zh, q)}</div>` : "") + (r.en ? `<div class="fqreq-tx fqreq-mx-en">${fqReqRich(r.en, q)}</div>` : "");
      for (const sg of fqReqRecRounds(r)) {
        h += `<div class="fqreq-mx-r" style="--sc:${fqReqRndVar(sg)}"><b>${a(fqReqRndLabel(sg, false))}</b>${sg.zh ? `<div class="fqreq-tx">${fqReqRich(sg.zh, q)}</div>` : ""}${sg.en ? `<div class="fqreq-tx fqreq-mx-en">${fqReqRich(sg.en, q)}</div>` : ""}</div>`;
      }
      return h;
    }
    if (L === "en") return `<div class="fqreq-tx">${fqReqRich(r.en || r.zh, q)}</div>`;
    if (L === "zh") return `<div class="fqreq-tx">${fqReqRich(r.zh || r.en, q)}</div>`;
    return `${r.zh ? `<div class="fqreq-tx">${fqReqRich(r.zh, q)}</div>` : ""}${r.en ? `<div class="fqreq-tx fqreq-mx-en">${fqReqRich(r.en, q)}</div>` : ""}`;
  }

  function fqReqMatrixHTML(items, mode, account, recsAll) {
    const ui = fqReqState.ui,
      cats = fqReqTax().cats.filter(c => ui.cats.includes(c.id)),
      q = ui.q.trim();
    if (!cats.length) return '<div class="fqreq-empty"><h2>请至少勾选 1 个内容类目</h2><p>在左侧勾选类目后即可横向对比多所院校。</p></div>';
    let h = `<div class="fqreq-mx-wrap"><div class="fqreq-mx" style="grid-template-columns: minmax(140px, 190px) repeat(${cats.length}, minmax(240px, 1fr))">`;
    h += `<div class="fqreq-mx-h fqreq-mx-s">院校<i>School</i></div>` + cats.map(c => `<div class="fqreq-mx-h" style="color:${fqReqCatVar(c.id)}">${a(c.zh)}<i>${a(fqReqCatShortEn(c))}</i></div>`).join("");
    for (const x of items) {
      if (mode === "diy" && !x.open) {
        const ent = account && typeof diyEnt === "function" ? diyEnt(account) : { schoolQuota: 3, unlockedSchoolIds: [], readOnly: false, allSchools: false };
        const used = (ent.unlockedSchoolIds || []).length;
        const canUnlock = !ent.readOnly && !ent.allSchools && used < ent.schoolQuota;
        const upHint = typeof diyNextQuotaHint === "function" ? diyNextQuotaHint(ent) : { tier: "starter_599", btn: "升级解锁" };
        h += `<div class="fqreq-mx-s"><div class="fqreq-mx-s-in">${fqSchoolLogo(x.s, 28, "locked")}<div><b>${a(x.s.abbr)}</b><span class="zh-sub">${a(x.s.zh)}</span><div><span class="fqreq-st ${x.st}">${FQREQ_ST_LABEL[x.st] || x.st}</span> <span class="fqreq-st locked">未解锁</span></div></div></div></div>`;
        h += `<div class="fqreq-mx-c fqreq-mx-locked" style="grid-column: span ${cats.length}">
          <div class="fqreq-mx-lock-bar">
            <span class="small muted">完整曲目单、语言分数线与截止日，解锁后立即可查</span>
            ${canUnlock ? `<button type="button" class="fqreq-btn sm pri" data-act="diy-unlock-school" data-school="${a(x.s.id)}">解锁本校（剩 ${ent.schoolQuota - used} 所）</button>` : `<button type="button" class="fqreq-btn sm pri" data-act="diy-paywall" data-key="library_quota" data-tier="${a(upHint.tier)}" data-ref="${a(x.s.id)}">${a(upHint.btn)}</button>`}
          </div>
        </div>`;
        continue;
      }
      h += `<div class="fqreq-mx-s"><div class="fqreq-mx-s-in">${fqSchoolLogo(x.s, 28)}<div><b>${a(x.s.abbr)}</b><span class="zh-sub">${a(x.s.zh)}</span>${x.st !== "offer" ? `<div><span class="fqreq-st ${x.st}">${FQREQ_ST_LABEL[x.st]}</span></div>` : ""}${!fqReqIsOut(x.st) && fqReqHasPre(x.s, recsAll) ? '<div><span class="fqreq-st pre">需预审</span></div>' : ""}</div></div></div>`;
      if (fqReqIsOut(x.st)) {
        h += `<div class="fqreq-mx-c" style="grid-column: span ${cats.length}"><span class="na">${a(x.note || FQREQ_ST_LABEL[x.st])}</span></div>`;
        continue;
      }
      for (const c of cats) {
        const rs = x.recs.filter(r => r.cat === c.id);
        h += `<div class="fqreq-mx-c">${rs.length ? rs.map(r => `<div class="blk">${r.prog ? `<div class="pg">${a(r.prog)}</div>` : ""}${fqReqMatrixCellHTML(r, q)}</div>`).join("") : '<span class="na">—</span>'}</div>`;
      }
    }
    return h + "</div></div>";
  }

  function fqReqSumTablesHTML(sm, en) {
    const todayStr = fqReqToday();
    const ie = sm.ielts.map(x => {
      const rows = x.rows.length ? x.rows : [null];
      return rows.map((row, k) => `<tr${k === 0 ? ' class="first"' : ""}>${k === 0 ? `<th scope="row" rowspan="${rows.length}"><div class="fqreq-sum-sch">${fqSchoolLogo(x.s, 24)}<div><b>${a(x.s.abbr)}</b>${en ? "" : `<span class="zh-sub">${a(x.s.zh)}</span>`}${x.st === "related" ? `<span class="fqreq-st related">${en ? "Related" : "相近方向"}</span>` : ""}</div></div></th>` : ""}${row ? `<td>${a(en ? row.pen || row.p : row.p)}</td><td class="num">${a(row.o)}</td><td class="num${/^[\d.—–-]{1,4}$/.test(en ? row.men || row.m : row.m) ? "" : " txt"}">${a(en ? row.men || row.m : row.m)}</td><td class="nt">${a(en ? row.nen || "" : row.n || "")}</td>` : `<td colspan="4" class="na">${en ? "No structured IELTS data" : "暂无结构化雅思数据，请查看语言要求"}</td>`}</tr>`).join("");
    }).join("");
    const past = d => d.d && d.d < todayStr ? `<span class="past" title="${en ? "This date has passed" : "该日期已过"}">${en ? "passed" : "已过"}</span>` : "";
    const dl = sm.dl.map(x => {
      const rows = x.rows.length ? x.rows : [null];
      return rows.map((d, k) => `<tr${k === 0 ? ' class="first"' : ""}>${k === 0 ? `<th scope="row" rowspan="${rows.length}"><div class="fqreq-sum-sch">${fqSchoolLogo(x.s, 24)}<div><b>${a(x.s.abbr)}</b>${en ? "" : `<span class="zh-sub">${a(x.s.zh)}</span>`}</div></div></th>` : ""}${d ? `<td class="kd">${fqReqDlKindHTML(d, en)}</td><td class="dt${d.d ? "" : " na"}">${a(fqReqFmtDate(d.d, en))}${past(d)}</td><td class="nt">${a(en ? d.pen || "" : d.p || "")}</td>` : `<td colspan="3" class="na">${en ? "Not recorded" : "暂无记录"}</td>`}</tr>`).join("");
    }).join("");
    return `<section class="fqreq-sumsec"><h2>${en ? "IELTS requirements" : "各校雅思要求汇总"}<i>IELTS Academic</i></h2>
      <div class="fqreq-sumwrap"><table class="fqreq-sumt"><thead><tr><th>${en ? "School" : "院校"}</th><th>${en ? "Programme" : "项目"}</th><th class="num">${en ? "Overall" : "总分"}</th><th class="num">${en ? "Each component" : "单项最低"}</th><th>${en ? "Note" : "备注"}</th></tr></thead><tbody>${ie}</tbody></table></div></section>
      <section class="fqreq-sumsec"><h2>${en ? "Application deadlines" : "申请截止日期"}<i>${en ? "earliest first" : "按日期排序"}</i></h2>
      <div class="fqreq-sumwrap"><table class="fqreq-sumt dl"><thead><tr><th>${en ? "School" : "院校"}</th><th>${en ? "Type" : "类型"}</th><th>${en ? "Deadline" : "截止日期"}</th><th>${en ? "Note" : "说明"}</th></tr></thead><tbody>${dl}</tbody></table></div></section>`;
  }

  function fqReqRenderMain(mode, account, perms) {
    const ui = fqReqState.ui,
      co = fqReqCountryById(ui.country),
      lv = fqReqLevelById(ui.level),
      mj = fqReqMajorById(ui.major) || { zh: ui.major, en: ui.major },
      allSchools = fqReqAllSchools(mode),
      isLoading = !!fqReqState.loadingKey && !fqReqState.recordsByCountry.has(fqReqCacheKey(mode, account, ui.country)),
      built = isLoading ? { items: [], recsAll: [] } : fqReqBuildView(mode, account),
      v = built.items,
      recsAll = built.recsAll,
      sumSchools = isLoading ? [] : fqReqSumSchools(mode, account),
      openItems = v.filter(x => x.open),
      lockedCount = v.length - openItems.length,
      nOffer = openItems.filter(x => x.st === "offer").length,
      nRel = openItems.filter(x => x.st === "related").length,
      nRec = openItems.reduce((acc, x) => acc + x.recs.length, 0),
      nSel = perms.canExport ? openItems.reduce((acc, x) => acc + x.recs.filter(r => !fqReqState.desel.has(r.id)).length, 0) : 0;

    const diyActBtns = mode === "diy" && account && typeof diyEnt === "function"
      ? (() => {
        const ent = diyEnt(account), upHint = typeof diyNextQuotaHint === "function" ? diyNextQuotaHint(ent) : null;
        return `<button type="button" class="fqreq-btn sm" data-act="diy-share-card">生成选校分享卡</button>${!ent.allSchools && upHint ? `<button type="button" class="fqreq-btn sm pri" data-act="diy-paywall" data-key="library_quota" data-tier="${a(upHint.tier)}">${a(upHint.btn)}</button>` : ""}`;
      })()
      : "";

    const statsHtml = isLoading ? "" : (ui.view === "sum"
      ? `<div class="fqreq-mh-stats"><span><b>${sumSchools.length}</b> 所院校纳入汇总</span><span>雅思分数线与申请截止日期总览</span></div>`
      : `<div class="fqreq-mh-stats">
        <span><b>${nOffer}</b> 所开设</span>
        ${nRel ? `<span><b>${nRel}</b> 所相近方向</span>` : ""}
        ${lockedCount ? `<span><b>${lockedCount}</b> 所待解锁</span>` : ""}
        <span><b>${nRec}</b> 条要求</span>
        ${perms.canExport ? `<span>已选 <b>${nSel}</b> 条用于导出</span>` : ""}
      </div>`);

    const head = `<div class="fqreq-mh"><div class="fqreq-mh-t"><div class="fqreq-mh-k">ENTRY REQUIREMENTS · 申请要求查询</div>
      <h1>${a(co.zh)}<span class="sep">/</span>${a(lv.zh)}<span class="sep">/</span>${a(mj.zh)}</h1>
      <div class="en-sub">${a(co.en)} · ${a(lv.en)} · ${a(mj.en)}</div>
      ${statsHtml}</div>
      <div class="fqreq-mh-act">
        <button type="button" class="fqreq-btn sm fqreq-only-m" data-fqreq="open-rail">${FQREQ_ICON.menu}筛选</button>
        <button type="button" class="fqreq-btn sm fqreq-only-d" data-fqreq="toggle-rail-desktop">${FQREQ_ICON.menu}${fqReqState.railCollapsed ? "展开筛选" : "收起筛选"}</button>
        <div class="fqreq-seg mini" role="group" aria-label="显示语言">
          <button type="button" data-fqreq="lang" data-val="both" aria-pressed="${ui.lang === "both"}">中英</button>
          <button type="button" data-fqreq="lang" data-val="zh" aria-pressed="${ui.lang === "zh"}">中文</button>
          <button type="button" data-fqreq="lang" data-val="en" aria-pressed="${ui.lang === "en"}">EN</button>
        </div>
        <div class="fqreq-seg mini" role="group" aria-label="视图">
          <button type="button" data-fqreq="view" data-val="list" aria-pressed="${ui.view === "list"}">列表</button>
          <button type="button" data-fqreq="view" data-val="mx" aria-pressed="${ui.view === "mx"}">对比</button>
          <button type="button" data-fqreq="view" data-val="sum" aria-pressed="${ui.view === "sum"}">雅思·截止汇总</button>
        </div>
        ${ui.view === "list" ? `<label class="fqreq-tog fqreq-hide-m"><input type="checkbox" data-fqreq="exp-all" ${ui.expandAll ? "checked" : ""}> 全部展开</label>` : ""}
        ${diyActBtns}
        ${perms.canExport ? `<button type="button" class="fqreq-btn sm pri" data-fqreq="open-export" ${!isLoading && (nSel || (ui.view === "sum" && sumSchools.length)) ? "" : "disabled"}>${FQREQ_ICON.dl}导出给学生</button>` : ""}
      </div></div>`;

    let body = "";
    if (fqReqState.err) {
      body = `<div class="fqreq-empty"><h2>暂时连不上院校要求库</h2><p>${a(fqReqState.err)}</p><div class="btns"><button type="button" class="fqreq-btn pri" data-fqreq="reload">重新加载</button></div></div>`;
    } else if (isLoading) {
      body = '<div class="fqreq-ledger"><div class="fqreq-skel"></div><div class="fqreq-skel"></div><div class="fqreq-skel"></div></div>';
    } else if (!allSchools.length) {
      body = mode === "student"
        ? '<div class="fqreq-empty"><h2>暂无已申请院校</h2><p>当顾问为你添加目标院校后，这里会自动展示你已申请院校的官方曲目、语言与截止要求。</p></div>'
        : `<div class="fqreq-empty"><h2>院校库暂无数据</h2><p>${perms.canEdit ? "点击右上角「数据管理」导入院校库 JSON 或新增院校。" : "请联系申请主管维护院校要求库。"}</p></div>`;
    } else if (ui.view === "sum") {
      const sc = sumSchools;
      const lockedInCountry = mode === "diy" ? allSchools.filter(s => s.country === ui.country && !ui.schoolsOff.includes(s.id) && !fqReqIsSchoolOpen(mode, account, s)).length : 0;
      if (!sc.length) {
        body = `<div class="fqreq-empty"><h2>没有可汇总的${mode === "diy" ? "已解锁" : ""}院校</h2><p>${mode === "diy" && lockedInCountry ? `当前国家还有 ${lockedInCountry} 所名校尚未解锁，切回「列表」解锁后即可查看其雅思与截止日汇总。` : "当前专业与级别下没有开设或相近方向的院校。"}</p></div>`;
      } else {
        body = `<div class="fqreq-sumv">${fqReqSumTablesHTML(fqReqSumModel(sc, recsAll), ui.lang === "en")}<p class="fqreq-hint">${mode === "diy" ? `汇总包含你已解锁且开设该方向的院校${lockedInCountry ? `（另有 ${lockedInCountry} 所待解锁）` : ""}。` : "汇总按左侧的国家、级别、专业与院校勾选生成；截止日期的“类型”标出申请 / 预审 / 录像等；预审（pre-screening）的曲目与要求在各校考试条目里标“预审”的环节中查看。"}</p></div>`;
      }
    } else if (!v.length) {
      body = `<div class="fqreq-empty"><h2>没有符合条件的内容</h2><p>${ui.q ? "换个关键词，或清空搜索。" : "该国家暂无开设此方向的院校，可勾选左侧“显示未开设 / 待收录该方向的院校”查看说明，或切换国家 / 专业。"}</p></div>`;
    } else if (ui.view === "mx") {
      body = fqReqMatrixHTML(v, mode, account, recsAll);
    } else {
      body = `<div class="fqreq-ledger">${v.map(x => fqReqSchoolHTML(x, mode, account, perms, recsAll)).join("")}</div>`;
    }
    return `<section class="fqreq-main">${head}${body}</section>`;
  }

  function fqReqInitDefaults(mode, account, schoolId) {
    const allSchools = fqReqAllSchools(mode),
      tax = fqReqTax(),
      roleKey = `${mode}:${fqReqUserKey(mode, account)}`;
    if (fqReqState.initializedForRole !== roleKey) {
      fqReqState.initializedForRole = roleKey;
      fqReqInvalidateCache();
      fqReqState.edit = false;
      fqReqState.desel.clear();
      fqReqState.expanded.clear();
      if (mode === "student") {
        const stu = typeof ae === "function" && typeof bt === "object" ? bt.student(ae()?.studentId) : null;
        if (stu?.level && tax.levels.some(l => l.id === stu.level)) fqReqState.ui.level = stu.level;
        if (stu?.majorId && tax.majors.some(m => m.id === stu.majorId)) fqReqState.ui.major = stu.majorId;
        fqReqState.ui.schoolsOff = [];
        fqReqState.ui.showNone = true;
      } else if (mode === "diy" && account) {
        if (account.level && tax.levels.some(l => l.id === account.level)) fqReqState.ui.level = account.level;
        if (account.majorId && tax.majors.some(m => m.id === account.majorId)) fqReqState.ui.major = account.majorId;
        fqReqState.ui.schoolsOff = [];
      }
    }
    if (schoolId) {
      fqReqState.focusedSchoolId = schoolId;
      fqReqState.pendingScrollSchoolId = schoolId;
      const target = allSchools.find(s => s.id === schoolId);
      if (target) {
        if (target.country) fqReqState.ui.country = target.country;
        fqReqState.ui.schoolsOff = fqReqState.ui.schoolsOff.filter(id => id !== schoolId);
        fqReqState.ui.q = "";
        fqReqState.ui.view = "list";
        if (fqReqIsOut(fqReqStatusOf(target, fqReqState.ui.level, fqReqState.ui.major))) {
          fqReqState.ui.showNone = true;
        }
      }
    } else if (!fqReqState.pendingScrollRecordId) {
      fqReqState.focusedSchoolId = "";
      fqReqState.pendingScrollSchoolId = "";
    }
    if (allSchools.length && !allSchools.some(s => s.country === fqReqState.ui.country)) {
      fqReqState.ui.country = allSchools[0].country || "UK";
    }
    if (tax.majors.length && !tax.majors.some(m => m.id === fqReqState.ui.major)) {
      fqReqState.ui.major = tax.majors[0].id;
    }
  }

  function fqReqdbStudioPage({ mode = "staff", account = null, schoolId = "" } = {}) {
    fqReqState.mode = mode;
    fqReqState.account = account || null;
    fqReqInitDefaults(mode, account, schoolId);
    const perms = fqReqPerms(mode);
    if (!perms.canEdit) fqReqState.edit = false;
    fqReqLoadData(mode, account, fqReqState.ui.country);
    return `<div class="fqreq-root${fqReqState.railOpen ? " rail-open" : ""}${fqReqState.railCollapsed ? " rail-collapsed" : ""}" id="fqreqRoot" data-mode="${a(mode)}">
      <div class="fqreq-scrim" data-fqreq="close-rail"></div>
      <div class="fqreq-shell">
        ${fqReqRenderRail(mode, account)}
        ${fqReqRenderMain(mode, account, perms)}
      </div>
      <div id="fqreqDlgRoot"></div>
      <input type="file" id="fqreqImportFile" accept=".json,application/json" multiple hidden>
    </div>`;
  }

  function fqReqRepaint() {
    if (typeof document === "undefined") return;
    const root = document.getElementById("fqreqRoot");
    if (!root) return;
    const active = document.activeElement;
    const keepSearchFocus = active && active.id === "fqreqSearchInput";
    const selStart = keepSearchFocus ? active.selectionStart : null;
    const selEnd = keepSearchFocus ? active.selectionEnd : null;
    const focusKey = !keepSearchFocus && active && root.contains(active) && active.dataset?.fqreq
      ? { act: active.dataset.fqreq, val: active.dataset.val || "", id: active.dataset.id || "" }
      : null;
    const prevRailScroll = root.querySelector(".fqreq-rail")?.scrollTop || 0;
    const mode = fqReqState.mode, account = fqReqState.account, perms = fqReqPerms(mode);
    if (!perms.canEdit) fqReqState.edit = false;
    root.classList.toggle("rail-open", !!fqReqState.railOpen);
    root.classList.toggle("rail-collapsed", !!fqReqState.railCollapsed);
    const topStatusEl = document.getElementById("fqreqTopStatus");
    if (topStatusEl) topStatusEl.innerHTML = fqReqTopbarStatusHTML(mode, account);
    const topActEl = document.getElementById("fqreqTopActions");
    if (topActEl) topActEl.innerHTML = fqReqTopbarActionsHTML(mode);
    fqReqSyncTopOffset();
    const dlg = document.getElementById("fqreqDlgRoot");
    const dlgHtml = dlg ? dlg.innerHTML : "";
    const shellEl = root.querySelector(".fqreq-shell");
    if (shellEl) shellEl.innerHTML = fqReqRenderRail(mode, account) + fqReqRenderMain(mode, account, perms);
    const nextRail = root.querySelector(".fqreq-rail");
    if (nextRail && prevRailScroll) nextRail.scrollTop = prevRailScroll;
    if (dlg && dlgHtml && !dlg.innerHTML) dlg.innerHTML = dlgHtml;
    if (keepSearchFocus) {
      const inp = document.getElementById("fqreqSearchInput");
      if (inp) {
        inp.focus();
        if (selStart != null) try { inp.setSelectionRange(selStart, selEnd); } catch (err) {}
      }
    } else if (focusKey) {
      const esc = s => (typeof CSS !== "undefined" && CSS.escape ? CSS.escape(s) : String(s).replace(/"/g, '\\"'));
      let sel = `[data-fqreq="${esc(focusKey.act)}"]`;
      if (focusKey.val) sel += `[data-val="${esc(focusKey.val)}"]`;
      if (focusKey.id) sel += `[data-id="${esc(focusKey.id)}"]`;
      const targetBtn = root.querySelector(sel);
      if (targetBtn && typeof targetBtn.focus === "function") {
        try { targetBtn.focus({ preventScroll: true }); } catch (err) { targetBtn.focus(); }
      }
    }
    const cssEsc = s => (typeof CSS !== "undefined" && CSS.escape ? CSS.escape(s) : String(s).replace(/"/g, '\\"'));
    if (fqReqState.pendingScrollRecordId) {
      const rid = fqReqState.pendingScrollRecordId;
      const rowEl = root.querySelector(`.fqreq-row[data-rid="${cssEsc(rid)}"]`);
      if (rowEl) {
        fqReqState.pendingScrollRecordId = "";
        fqReqState.pendingScrollSchoolId = "";
        if (typeof rowEl.scrollIntoView === "function") rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
        rowEl.classList.remove("fqai-flash");
        rowEl.classList.add("fqai-flash");
        setTimeout(() => rowEl.classList.remove("fqai-flash"), 2600);
      }
    }
    if (fqReqState.pendingScrollSchoolId) {
      const sid = fqReqState.pendingScrollSchoolId;
      const targetEl = root.querySelector(`.fqreq-sch[data-sid="${cssEsc(sid)}"]`);
      if (targetEl) {
        fqReqState.pendingScrollSchoolId = "";
        if (typeof targetEl.scrollIntoView === "function") targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function fqReqGetContext() {
    const ui = fqReqState.ui, co = fqReqCountryById(ui.country), lv = fqReqLevelById(ui.level), mj = fqReqMajorById(ui.major) || { id: ui.major, zh: ui.major, en: ui.major };
    return {
      mode: fqReqState.mode,
      country: ui.country,
      countryZh: co.zh,
      level: ui.level,
      levelZh: lv.zh,
      major: ui.major,
      majorZh: mj.zh,
      view: ui.view
    };
  }

  function fqReqLocateRecord(rec) {
    if (!rec || !rec.id) return false;
    const tax = fqReqTax(), ui = fqReqState.ui;
    const schoolId = rec.schoolId || "";
    const allSchools = (st.reqdb?.schools || []);
    const sch = schoolId ? allSchools.find(s => s.id === schoolId) : null;
    const country = rec.country || sch?.country || ui.country;
    if (country && tax.countries.some(c => c.id === country)) ui.country = country;
    if (rec.level === "UG" || rec.level === "PG") ui.level = rec.level;
    const rawMajors = Array.isArray(rec.majorIds) ? rec.majorIds : [];
    const expanded = rawMajors.length ? fqReqExpandMajors(rawMajors) : null;
    if (expanded && expanded.size && !expanded.has(ui.major)) {
      const firstValid = tax.majors.find(m => expanded.has(m.id))?.id;
      if (firstValid) ui.major = firstValid;
    }
    if (rec.cat && tax.cats.some(c => c.id === rec.cat) && !ui.cats.includes(rec.cat)) {
      ui.cats = tax.cats.map(c => c.id).filter(cid => ui.cats.includes(cid) || cid === rec.cat);
    }
    if (schoolId) {
      ui.schoolsOff = ui.schoolsOff.filter(id => id !== schoolId);
      fqReqState.focusedSchoolId = schoolId;
      fqReqState.pendingScrollSchoolId = schoolId;
      if (sch && fqReqIsOut(fqReqStatusOf(sch, ui.level, ui.major))) ui.showNone = true;
    }
    ui.q = "";
    ui.view = "list";
    fqReqState.expanded.add(rec.id);
    fqReqState.pendingScrollRecordId = rec.id;
    fqReqSaveUI();
    if (typeof document !== "undefined") {
      const root = document.getElementById("fqreqRoot");
      if (!root) {
        if (typeof location !== "undefined") location.hash = schoolId ? `#/library/${encodeURIComponent(schoolId)}` : "#/library";
        return true;
      }
      fqReqLoadData(fqReqState.mode, fqReqState.account, ui.country);
      fqReqRepaint();
    }
    return true;
  }

  if (typeof window !== "undefined") {
    try {
      window.FQREQ_BRIDGE = Object.freeze({ locate: fqReqLocateRecord, getContext: fqReqGetContext });
    } catch (_) {}
  }

  /* ==================== Dialogs (Supervisor CRUD + Staff Export) ==================== */
  function fqReqOpenDlg({ title, en, body, foot, narrow, keep }) {
    let root = document.getElementById("fqreqDlgRoot");
    if (!root) {
      root = document.createElement("div");
      root.id = "fqreqDlgRoot";
      document.body.appendChild(root);
    }
    root.innerHTML = `<div class="fqreq-dlg-bg"${keep ? ' data-keep="1"' : ""}><div class="fqreq-dlg${narrow ? " narrow" : ""}" role="dialog" aria-modal="true" aria-label="${a(title)}"><div class="fqreq-dlg-h"><h2>${a(title)}${en ? `<i>${a(en)}</i>` : ""}</h2><div class="grow"></div><button type="button" class="fqreq-ib" data-fqreq-close aria-label="关闭">${FQREQ_ICON.x}</button></div><div class="fqreq-dlg-b">${body}</div>${foot ? `<div class="fqreq-dlg-f">${foot}</div>` : ""}</div></div>`;
    const bg = root.firstChild;
    let downOnBg = false;
    bg.addEventListener("mousedown", ev => { downOnBg = ev.target === bg; });
    bg.addEventListener("click", ev => {
      if (ev.target.closest("[data-fqreq-close]") || (ev.target === bg && downOnBg && !keep)) fqReqCloseDlg();
      downOnBg = false;
    });
    return bg.querySelector(".fqreq-dlg");
  }
  function fqReqCloseDlg() {
    if (typeof document === "undefined") return;
    const root = document.getElementById("fqreqDlgRoot");
    if (root) root.innerHTML = "";
  }

  /* ---------- Supervisor CRUD Helpers ---------- */
  function fqReqMajorChips(sel) {
    const tax = fqReqTax(), has = v => (sel || []).includes(v);
    const opt = (v, label) => `<label><input type="checkbox" name="mj" value="${a(v)}" ${has(v) ? "checked" : ""}>${a(label)}</label>`;
    return `<div class="fqreq-mchips">${opt("*", "全部专业")}${tax.groups.map(g => opt("@" + g.id, "全部" + g.zh)).join("")}${opt("@strings", "全部弦乐")}${tax.majors.map(m => opt(m.id, m.zh)).join("")}</div>`;
  }
  function fqReqRndBlockHTML(sg) {
    sg = sg || { k: ["all"], zh: "", en: "", enType: "summary" };
    const ks = fqReqRndKinds(sg);
    return `<div class="fqreq-rb">
      <div class="fqreq-rb-h"><div class="fqreq-mchips">${fqReqRoundsT().map(g => `<label><input type="checkbox" data-rk value="${a(g.id)}" ${ks.includes(g.id) ? "checked" : ""}>${a(g.zh)}</label>`).join("")}</div>
        <div class="grow"></div><button type="button" class="fqreq-btn sm" data-rb-up>上移</button><button type="button" class="fqreq-btn sm danger" data-rb-del>删除环节</button></div>
      <div class="fqreq-form">
        <label class="fqreq-fld"><span>环节标题<small>可选，如“第一轮 · 预审录像”</small></span><input data-f="t" value="${a(sg.t || "")}"></label>
        <label class="fqreq-fld"><span>Round title<small>optional</small></span><input data-f="ten" value="${a(sg.ten || "")}"></label>
        <label class="fqreq-fld full"><span>中文</span><textarea data-f="zh" style="min-height:92px">${a(sg.zh || "")}</textarea></label>
        <label class="fqreq-fld full"><span>English</span><textarea data-f="en" style="min-height:92px">${a(sg.en || "")}</textarea></label>
        <label class="fqreq-fld"><span>英文类型</span><select data-f="enType"><option value="original" ${sg.enType === "original" ? "selected" : ""}>官网原文</option><option value="summary" ${sg.enType !== "original" ? "selected" : ""}>英文摘要</option></select></label>
      </div></div>`;
  }
  function fqReqIeltsRowHTML(row) {
    row = row || {};
    return `<tr data-mj="${a(JSON.stringify(row.mj || []))}" data-men="${a(row.men || "")}" data-m0="${a(row.m || "")}"><td><input data-i="p" value="${a(row.p || "")}" placeholder="如 MMus"></td><td><input data-i="pen" value="${a(row.pen || "")}" placeholder="English label"></td><td><input data-i="o" value="${a(row.o || "")}" style="width:56px"></td><td><input data-i="m" value="${a(row.m || "")}" style="width:90px"></td><td><input data-i="n" value="${a(row.n || "")}" placeholder="备注"></td><td><input data-i="nen" value="${a(row.nen || "")}" placeholder="Note (EN)"></td><td><button type="button" class="fqreq-ib" data-row-del aria-label="删除">${FQREQ_ICON.x}</button></td></tr>`;
  }
  function fqReqDlRowHTML(d) {
    d = d || { lv: "ALL", mj: ["*"], d: "" };
    const tax = fqReqTax(), mj = d.mj && d.mj.length ? d.mj : ["*"];
    const opt = (v, lb) => `<option value="${a(v)}" ${mj.includes(v) ? "selected" : ""}>${a(lb)}</option>`;
    const kv = fqReqDlKinds(d).join("+");
    const opts = FQREQ_DL_OPTS.some(o => o[0] === kv) ? FQREQ_DL_OPTS : FQREQ_DL_OPTS.concat([[kv, fqReqDlKindText(d, false)]]);
    return `<tr>
      <td><select data-d="lv"><option value="ALL" ${d.lv === "ALL" || !d.lv ? "selected" : ""}>通用</option>${tax.levels.map(lv => `<option value="${a(lv.id)}" ${d.lv === lv.id ? "selected" : ""}>${a(lv.zh)}</option>`).join("")}</select></td>
      <td><select data-d="mj" multiple size="3">${opt("*", "全部专业")}${tax.groups.map(g => opt("@" + g.id, "全部" + g.zh)).join("")}${opt("@strings", "全部弦乐")}${tax.majors.map(m => opt(m.id, m.zh)).join("")}</select></td>
      <td><select data-d="k">${opts.map(([v, lb]) => `<option value="${a(v)}" ${kv === v ? "selected" : ""}>${a(lb)}</option>`).join("")}</select></td>
      <td><input type="date" data-d="d" value="${a(d.d || "")}"></td>
      <td><input data-d="p" value="${a(d.p || "")}" placeholder="说明（可选）"></td>
      <td><input data-d="pen" value="${a(d.pen || "")}" placeholder="Note (EN)"></td>
      <td><button type="button" class="fqreq-ib" data-row-del aria-label="删除">${FQREQ_ICON.x}</button></td>
    </tr>`;
  }
  function fqReqBindRowTools(formEl) {
    formEl.addEventListener("click", ev => {
      const del = ev.target.closest("[data-row-del]");
      if (del) { del.closest("tr")?.remove(); return; }
      const rd = ev.target.closest("[data-rb-del]");
      if (rd) { rd.closest(".fqreq-rb")?.remove(); return; }
      const up = ev.target.closest("[data-rb-up]");
      if (up) {
        const b = up.closest(".fqreq-rb");
        if (b && b.previousElementSibling) b.parentNode.insertBefore(b, b.previousElementSibling);
      }
    });
  }

  function fqReqOpenRecEditor(rec, schoolId) {
    if (!fqReqPerms(fqReqState.mode).canEdit) return Ae("仅申请主管可编辑院校要求条目", { error: !0 });
    const isNew = !rec,
      tax = fqReqTax(),
      allSchools = fqReqSortSchools(fqReqAllSchools("staff"));
    rec = rec || {
      school: schoolId || (allSchools[0] && allSchools[0].id) || "",
      level: fqReqState.ui.level,
      majors: [fqReqState.ui.major],
      cat: fqReqState.ui.cats[0] || "academic",
      prog: "",
      zh: "",
      en: "",
      enType: "original",
      src: [],
      verified: fqReqToday(),
      note: ""
    };
    const sOpts = allSchools.map(s => `<option value="${a(s.id)}" ${s.id === rec.school ? "selected" : ""}>${a(s.abbr)} · ${a(s.zh)}</option>`).join("");
    const dlg = fqReqOpenDlg({
      title: isNew ? "添加要求" : "编辑要求",
      en: isNew ? "New requirement" : rec.id,
      keep: true,
      body: `<form class="fqreq-form" id="fqreqRecForm" autocomplete="off">
        <label class="fqreq-fld"><span>院校</span><select name="school" ${isNew ? "" : "disabled"}>${sOpts}</select></label>
        <label class="fqreq-fld"><span>类目</span><select name="cat">${tax.cats.map(c => `<option value="${a(c.id)}" ${c.id === rec.cat ? "selected" : ""}>${a(c.zh)} · ${a(c.en)}</option>`).join("")}</select></label>
        <label class="fqreq-fld"><span>级别</span><select name="level">${tax.levels.map(lv => `<option value="${a(lv.id)}" ${lv.id === rec.level ? "selected" : ""}>${a(lv.zh)}</option>`).join("")}<option value="ALL" ${rec.level === "ALL" ? "selected" : ""}>本科与研究生通用</option></select></label>
        <label class="fqreq-fld"><span>项目 / 学位<small>如 BMus (Hons) Piano</small></span><input name="prog" value="${a(rec.prog || "")}"></label>
        <div class="fqreq-fld full"><span>适用专业<small>可多选；“全部专业”会自动覆盖未来新增的专业</small></span>${fqReqMajorChips(rec.majors || [])}</div>
        <label class="fqreq-fld full"><span id="fqreqZhLbl">中文要求</span><small class="fqreq-hint">“## ”开头为小标题，“- ”开头为列表，**加粗**</small><textarea class="tall" name="zh">${a(rec.zh || "")}</textarea></label>
        <label class="fqreq-fld full"><span id="fqreqEnLbl">English requirement</span><textarea class="tall" name="en">${a(rec.en || "")}</textarea></label>
        <div class="fqreq-fld full" id="fqreqRndSec"><span>考试环节<small>按轮次 / 形式分开写：各轮通用、预审、录像、现场、线上</small></span>
          <div id="fqreqRndList" class="fqreq-rbl">${(rec.stages || []).map(fqReqRndBlockHTML).join("")}</div>
          <div><button type="button" class="fqreq-btn sm" id="fqreqRndAdd">${FQREQ_ICON.plus}添加环节</button></div></div>
        <div class="fqreq-fld full" id="fqreqIeSec"><span>雅思汇总<small>用于“各校雅思要求汇总”表</small></span>
          <div style="overflow-x:auto"><table class="fqreq-otable"><thead><tr><th>项目</th><th>Programme</th><th>总分</th><th>单项最低</th><th>备注</th><th>Note</th><th></th></tr></thead><tbody id="fqreqIeList">${(rec.ielts || []).map(fqReqIeltsRowHTML).join("")}</tbody></table></div>
          <div><button type="button" class="fqreq-btn sm" id="fqreqIeAdd">${FQREQ_ICON.plus}添加一行</button></div></div>
        <label class="fqreq-fld"><span>英文类型</span><select name="enType"><option value="original" ${rec.enType === "original" ? "selected" : ""}>官网原文</option><option value="summary" ${rec.enType !== "original" ? "selected" : ""}>英文摘要</option></select></label>
        <label class="fqreq-fld"><span>核实日期</span><input type="date" name="verified" value="${a(rec.verified || fqReqToday())}"></label>
        <label class="fqreq-fld full"><span>来源链接<small>每行一个 https:// 链接</small></span><textarea name="src" style="min-height:70px">${a((rec.src || []).join("\n"))}</textarea></label>
        <label class="fqreq-fld full"><span>顾问备注<small>仅内部可见，正式学生与 DIY 不可见，默认不导出</small></span><textarea name="note" style="min-height:60px">${a(rec.note || "")}</textarea></label>
      </form>`,
      foot: `${isNew ? "" : '<span id="fqreqRecDelWrap"><button class="fqreq-btn danger" type="button" id="fqreqRecDel">删除</button></span>'}<span class="fqreq-hint">${rec.updated ? `最近更新 ${a(rec.updated)}${rec.updatedBy ? " · " + a(rec.updatedBy) : ""}` : ""}</span><div class="grow"></div><button class="fqreq-btn" data-fqreq-close type="button">取消</button><button class="fqreq-btn pri" type="button" id="fqreqRecSave">保存</button>`
    });
    const form = dlg.querySelector("#fqreqRecForm");
    fqReqBindRowTools(form);
    const syncSecs = () => {
      const cat = form.cat.value, hasR = form.querySelectorAll(".fqreq-rb").length > 0;
      dlg.querySelector("#fqreqRndSec").hidden = !(cat === "audition" || cat === "portfolio" || hasR);
      dlg.querySelector("#fqreqIeSec").hidden = cat !== "english";
      dlg.querySelector("#fqreqZhLbl").textContent = hasR ? "中文说明（可选，显示在各环节之前）" : "中文要求";
      dlg.querySelector("#fqreqEnLbl").textContent = hasR ? "English intro (optional)" : "English requirement";
    };
    form.cat.addEventListener("change", syncSecs);
    dlg.querySelector("#fqreqRndAdd").addEventListener("click", () => {
      dlg.querySelector("#fqreqRndList").insertAdjacentHTML("beforeend", fqReqRndBlockHTML());
      syncSecs();
    });
    dlg.querySelector("#fqreqIeAdd").addEventListener("click", () => {
      dlg.querySelector("#fqreqIeList").insertAdjacentHTML("beforeend", fqReqIeltsRowHTML());
    });
    form.addEventListener("click", () => setTimeout(syncSecs, 0));
    syncSecs();

    dlg.querySelector("#fqreqRecSave").addEventListener("click", async () => {
      const fd = new FormData(form);
      const targetSchoolId = isNew ? String(fd.get("school") || "") : rec.school;
      const majors = fd.getAll("mj");
      const rawSrc = String(fd.get("src") || "").split("\n").map(x => x.trim()).filter(Boolean);
      for (const u of rawSrc) {
        if (!fqValidHttpUrl(u)) return Ae("来源链接必须为合法的 http:// 或 https:// 网址：" + u, { error: !0 });
      }
      const stages = [...form.querySelectorAll(".fqreq-rb")].map(b => {
        const g = f => (b.querySelector(`[data-f="${f}"]`)?.value || "").trim();
        const ks = [...b.querySelectorAll("[data-rk]")].filter(x => x.checked).map(x => x.value);
        const o = { k: ks.length > 1 ? ks : (ks[0] || "all"), zh: g("zh"), en: g("en"), enType: g("enType") };
        if (g("t")) o.t = g("t");
        if (g("ten")) o.ten = g("ten");
        return o;
      }).filter(o => o.zh || o.en);
      const payload = {
        school: targetSchoolId,
        level: String(fd.get("level") || "UG"),
        cat: String(fd.get("cat") || "academic"),
        majors,
        prog: String(fd.get("prog") || "").trim(),
        zh: String(fd.get("zh") || "").trim(),
        en: String(fd.get("en") || "").trim(),
        enType: String(fd.get("enType") || "original"),
        src: rawSrc,
        verified: String(fd.get("verified") || fqReqToday()),
        note: String(fd.get("note") || "").trim(),
        order: rec.order || ({ academic: 1, english: 2, audition: 3, portfolio: 4, process: 5, fees: 6 }[String(fd.get("cat"))] || 7)
      };
      if (stages.length || !isNew || payload.cat === "audition" || payload.cat === "portfolio") payload.stages = stages;
      if (payload.cat === "english") {
        payload.ielts = [...dlg.querySelectorAll("#fqreqIeList tr")].map(tr => {
          const g = f => (tr.querySelector(`[data-i="${f}"]`)?.value || "").trim();
          const o = { p: g("p"), pen: g("pen") || g("p"), o: g("o"), m: g("m") };
          if (g("n")) o.n = g("n");
          if (g("nen")) o.nen = g("nen");
          if (tr.dataset.men && o.m === tr.dataset.m0) o.men = tr.dataset.men;
          try { const mj = JSON.parse(tr.dataset.mj || "[]"); if (mj.length) o.mj = mj; } catch (err) {}
          return o;
        }).filter(o => o.p || o.o);
      }
      if (!targetSchoolId) return Ae("请选择院校", { error: !0 });
      if (!payload.zh && !payload.en && !stages.length) return Ae("请至少填写中文或英文要求，或添加考试环节", { error: !0 });
      if (!majors.length) return Ae("请至少勾选一个适用专业", { error: !0 });

      const btn = dlg.querySelector("#fqreqRecSave");
      btn.disabled = true;
      btn.textContent = "保存中…";
      try {
        if (t) {
          const ep = isNew
            ? `/reqdb/school/${encodeURIComponent(targetSchoolId)}/records`
            : `/reqdb/school/${encodeURIComponent(targetSchoolId)}/records/${encodeURIComponent(rec.id)}`;
          const res = await ge.call(isNew ? "POST" : "PUT", ep, payload);
          if (res.head) fqReqMergeHead("staff", res.head);
          if (Array.isArray(res.records)) {
            st.reqdb.records = (st.reqdb.records || []).filter(x => x.school !== targetSchoolId).concat(res.records);
          }
          fqReqInvalidateCache();
          await fqReqLoadData("staff", null, fqReqState.ui.country, { force: true });
        } else {
          const sc = dt(targetSchoolId);
          const id = isNew ? `${targetSchoolId}-${payload.level.toLowerCase()}-${payload.cat}-${Math.random().toString(36).slice(2, 7)}` : rec.id;
          const next = Object.assign({ id, country: sc?.country || fqReqState.ui.country, updated: fqReqToday() }, payload);
          st.reqdb.records = (st.reqdb.records || []).filter(x => x.id !== id).concat(next);
          fqReqInvalidateCache();
          await fqReqLoadData("staff", null, fqReqState.ui.country, { force: true });
        }
        fqReqCloseDlg();
        Ae("✓ 要求条目已保存", { ok: !0 });
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "保存";
        Ae(err.status === 404 ? "保存服务暂不可用，请刷新后重试" : (err.message || "保存失败"), { error: !0 });
      }
    });

    const delWrap = dlg.querySelector("#fqreqRecDelWrap");
    if (delWrap) {
      const bindRecDel = () => {
        const delBtn = delWrap.querySelector("#fqreqRecDel");
        if (!delBtn) return;
        delBtn.addEventListener("click", () => {
          delWrap.innerHTML = '<span class="fqreq-confirm">确定删除这条要求？<button class="fqreq-btn sm danger" type="button" id="fqreqRecDelYes">确认删除</button><button class="fqreq-btn sm" type="button" id="fqreqRecDelNo">取消</button></span>';
          delWrap.querySelector("#fqreqRecDelNo").addEventListener("click", () => {
            delWrap.innerHTML = '<button class="fqreq-btn danger" type="button" id="fqreqRecDel">删除这条要求</button>';
            bindRecDel();
          });
          delWrap.querySelector("#fqreqRecDelYes").addEventListener("click", async () => {
            try {
              if (t) {
                const res = await ge.call("DELETE", `/reqdb/school/${encodeURIComponent(rec.school)}/records/${encodeURIComponent(rec.id)}`);
                if (res.head) fqReqMergeHead("staff", res.head);
                if (Array.isArray(res.records)) {
                  st.reqdb.records = (st.reqdb.records || []).filter(x => x.school !== rec.school).concat(res.records);
                }
              } else {
                st.reqdb.records = (st.reqdb.records || []).filter(x => x.id !== rec.id);
              }
              fqReqInvalidateCache();
              await fqReqLoadData("staff", null, fqReqState.ui.country, { force: true });
              fqReqCloseDlg();
              Ae("✓ 要求条目已删除", { ok: !0 });
            } catch (err) {
              Ae(err.status === 404 ? "删除服务暂不可用，请刷新后重试" : (err.message || "删除失败"), { error: !0 });
            }
          });
        });
      };
      bindRecDel();
    }
  }

  function fqReqOpenSchoolEditor(sch) {
    if (!fqReqPerms(fqReqState.mode).canEdit) return Ae("仅申请主管可编辑院校信息", { error: !0 });
    const isNew = !sch, tax = fqReqTax(), allSchools = fqReqAllSchools("staff");
    sch = sch || {
      id: "",
      country: fqReqState.ui.country,
      abbr: "",
      zh: "",
      en: "",
      city_zh: "",
      city_en: "",
      web: "",
      system: "",
      china: "",
      verified: fqReqToday(),
      cycle: "",
      order: allSchools.length + 1,
      offers: { UG: [], PG: [] },
      related: { UG: [], PG: [] },
      pending: { UG: [], PG: [] },
      none: { UG: [], PG: [] },
      notOffered: {},
      deadlines: []
    };
    const stSel = (L, m) => {
      const stCode = fqReqStatusOf(sch, L, m);
      return `<select data-st="${L}:${a(m)}"><option value="offer" ${stCode === "offer" ? "selected" : ""}>开设</option><option value="related" ${stCode === "related" ? "selected" : ""}>相近</option><option value="none" ${stCode === "none" ? "selected" : ""}>未开设</option><option value="pending" ${stCode === "pending" ? "selected" : ""}>待收录</option></select>`;
    };
    const nt = (L, m) => {
      const stCode = fqReqStatusOf(sch, L, m);
      return `<input data-nt="${L}:${a(m)}" value="${a(stCode === "offer" ? "" : fqReqNoteOf(sch, L, m))}" ${stCode === "offer" ? "disabled" : ""} placeholder="说明（可选）">`;
    };
    const fld = (n, label, v, small) => `<label class="fqreq-fld"><span>${label}${small ? `<small>${small}</small>` : ""}</span><input name="${n}" value="${a(v || "")}"></label>`;
    const dlg = fqReqOpenDlg({
      title: isNew ? "新增院校" : `编辑院校 · ${sch.abbr}`,
      en: isNew ? "New School" : sch.id,
      keep: true,
      body: `<form class="fqreq-form" id="fqreqSchForm" autocomplete="off">
        ${isNew ? fld("id", "院校 ID（选填）", "", "小写字母/数字/-，留空按简称生成") : `<div class="fqreq-fld full"><div class="row between" style="gap:10px;align-items:center;padding:8px 12px;border:1px solid var(--fq-line);border-radius:10px;background:var(--fq-bg)"><div class="row" style="gap:10px;align-items:center">${fqSchoolLogo(sch, 36)}<div><b class="small">${a(sch.zh)} · ${a(sch.abbr)}</b><div class="fqreq-hint">ID: ${a(sch.id)} · 如需上传校徽 Logo 或配置多平台网申 Portal，请点右侧按钮</div></div></div><button type="button" class="fqreq-btn sm" id="fqreqSchLogoPortal">配置 Logo / Portal</button></div></div>`}
        <label class="fqreq-fld"><span>国家</span><select name="country">${tax.countries.map(c => `<option value="${a(c.id)}" ${c.id === sch.country ? "selected" : ""}>${a(c.zh)}</option>`).join("")}</select></label>
        ${fld("abbr", "简称 *", sch.abbr, "如 RCM")}
        ${fld("zh", "中文名 *", sch.zh)}
        ${fld("en", "英文名 *", sch.en)}
        ${fld("city_zh", "城市（中文）", sch.city_zh)}
        ${fld("city_en", "城市（英文）", sch.city_en)}
        ${fld("web", "官网", sch.web, "https://...")}
        ${fld("system", "申请系统", sch.system)}
        ${fld("china", "中国考点", sch.china)}
        ${fld("cycle", "申请周期", sch.cycle, "如 2027 Entry")}
        <label class="fqreq-fld"><span>核实日期</span><input type="date" name="verified" value="${a(sch.verified || fqReqToday())}"></label>
        <label class="fqreq-fld"><span>排序</span><input name="order" type="number" value="${a(sch.order || 1)}"></label>
        <div class="fqreq-fld full"><span>开设情况<small>“相近”表示无对口学位但有相近方向；“待收录”表示暂未整理</small></span>
          <div style="overflow-x:auto"><table class="fqreq-otable"><thead><tr><th>专业</th><th>本科</th><th>本科说明</th><th>研究生</th><th>研究生说明</th></tr></thead><tbody>
          ${tax.majors.map(m => `<tr><td>${a(m.zh)}</td><td>${stSel("UG", m.id)}</td><td>${nt("UG", m.id)}</td><td>${stSel("PG", m.id)}</td><td>${nt("PG", m.id)}</td></tr>`).join("")}
          </tbody></table></div></div>
        <div class="fqreq-fld full"><span>申请截止日期<small>不同专业截止不同时分行填写，专业越具体越优先；日期未公布可留空</small></span>
          <div style="overflow-x:auto"><table class="fqreq-otable"><thead><tr><th>级别</th><th>适用专业</th><th>类型</th><th>截止日期</th><th>说明</th><th>Note</th><th></th></tr></thead><tbody id="fqreqDlList">${(sch.deadlines || []).map(fqReqDlRowHTML).join("")}</tbody></table></div>
          <div><button type="button" class="fqreq-btn sm" id="fqreqDlAdd">${FQREQ_ICON.plus}添加截止日期</button></div></div>
      </form>`,
      foot: `${isNew ? "" : '<span id="fqreqSchDelWrap"><button class="fqreq-btn danger" type="button" id="fqreqSchDel">删除院校</button></span>'}<div class="grow"></div><button class="fqreq-btn" data-fqreq-close type="button">取消</button><button class="fqreq-btn pri" type="button" id="fqreqSchSave">保存</button>`
    });
    const form = dlg.querySelector("#fqreqSchForm");
    fqReqBindRowTools(form);
    const logoBtn = dlg.querySelector("#fqreqSchLogoPortal");
    if (logoBtn) {
      logoBtn.addEventListener("click", () => {
        fqReqCloseDlg();
        if (typeof ms === "object" && ms["reqdb-school-edit"]) ms["reqdb-school-edit"]({ dataset: { id: sch.id } });
      });
    }
    dlg.querySelector("#fqreqDlAdd").addEventListener("click", () => {
      dlg.querySelector("#fqreqDlList").insertAdjacentHTML("beforeend", fqReqDlRowHTML());
    });
    form.addEventListener("change", ev => {
      const stKey = ev.target.dataset.st;
      if (stKey) {
        const inp = form.querySelector(`[data-nt="${CSS.escape(stKey)}"]`);
        if (inp) inp.disabled = ev.target.value === "offer";
      }
    });

    dlg.querySelector("#fqreqSchSave").addEventListener("click", async () => {
      const fd = new FormData(form);
      const g = k => String(fd.get(k) || "").trim();
      if (!g("abbr") || !g("zh") || !g("en")) return Ae("请填写简称、中文名和英文名", { error: !0 });
      if (g("web") && !fqValidHttpUrl(g("web"))) return Ae("官网地址须为合法的 http:// 或 https:// 链接", { error: !0 });
      const rawId = isNew
        ? (g("id") || g("abbr")).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-|-$/g, "")
        : sch.id;
      if (!/^[a-z0-9_-]{2,64}$/.test(rawId)) return Ae("院校 ID 需为 2–64 位小写字母、数字、下划线或短横线", { error: !0 });
      const payload = {
        country: g("country"),
        abbr: g("abbr"),
        zh: g("zh"),
        en: g("en"),
        city_zh: g("city_zh"),
        city_en: g("city_en"),
        web: g("web"),
        system: g("system"),
        china: g("china"),
        cycle: g("cycle"),
        verified: g("verified") || fqReqToday(),
        order: Number(g("order")) || 99,
        offers: { UG: [], PG: [] },
        related: { UG: [], PG: [] },
        pending: { UG: [], PG: [] },
        none: { UG: [], PG: [] },
        notOffered: {}
      };
      if (isNew) payload.id = rawId;
      form.querySelectorAll("[data-st]").forEach(sel => {
        const [L, m] = sel.dataset.st.split(":");
        const bucket = { offer: "offers", related: "related", pending: "pending" }[sel.value] || "none";
        payload[bucket][L].push(m);
      });
      form.querySelectorAll("[data-nt]").forEach(inp => {
        if (!inp.disabled && inp.value.trim()) payload.notOffered[inp.dataset.nt] = inp.value.trim();
      });
      payload.deadlines = [...dlg.querySelectorAll("#fqreqDlList tr")].map(tr => {
        const q = f => tr.querySelector(`[data-d="${f}"]`);
        const kv = q("k").value;
        const o = {
          k: kv.includes("+") ? kv.split("+") : kv,
          lv: q("lv").value,
          mj: [...q("mj").selectedOptions].map(x => x.value),
          d: q("d").value
        };
        if (!o.mj.length) o.mj = ["*"];
        if (q("p").value.trim()) o.p = q("p").value.trim();
        if (q("pen").value.trim()) o.pen = q("pen").value.trim();
        return o;
      }).filter(o => o.d || o.p);

      const btn = dlg.querySelector("#fqreqSchSave");
      btn.disabled = true;
      btn.textContent = "保存中…";
      try {
        if (t) {
          const res = isNew
            ? await ge.call("POST", "/reqdb/schools", payload)
            : await ge.call("PATCH", `/reqdb/school/${encodeURIComponent(sch.id)}`, payload);
          if (res.head) fqReqMergeHead("staff", res.head);
          fqReqInvalidateCache();
          fqReqState.ui.country = payload.country;
          await fqReqLoadData("staff", null, fqReqState.ui.country, { force: true });
        } else {
          const list = st.reqdb.schools || [];
          const merged = Object.assign({}, isNew ? { id: rawId, recordCount: 0 } : sch, payload, { updated: fqReqToday() });
          st.reqdb.schools = isNew ? list.concat(merged) : list.map(x => x.id === sch.id ? merged : x);
          fqReqInvalidateCache();
          fqReqState.ui.country = payload.country;
          await fqReqLoadData("staff", null, fqReqState.ui.country, { force: true });
        }
        fqReqCloseDlg();
        Ae("✓ 院校信息已保存", { ok: !0 });
      } catch (err) {
        btn.disabled = false;
        btn.textContent = "保存";
        Ae(err.status === 404 ? "保存服务暂不可用，请刷新后重试" : (err.message || "保存失败"), { error: !0 });
      }
    });

    const delWrap = dlg.querySelector("#fqreqSchDelWrap");
    if (delWrap) {
      const bindSchDel = () => {
        const delBtn = delWrap.querySelector("#fqreqSchDel");
        if (!delBtn) return;
        delBtn.addEventListener("click", () => {
          delWrap.innerHTML = `<span class="fqreq-confirm">确认删除 ${a(sch.abbr)} 及其全部要求？<button class="fqreq-btn sm danger" type="button" id="fqreqSchDelYes">确认删除</button><button class="fqreq-btn sm" type="button" id="fqreqSchDelNo">取消</button></span>`;
          delWrap.querySelector("#fqreqSchDelNo").addEventListener("click", () => {
            delWrap.innerHTML = '<button class="fqreq-btn danger" type="button" id="fqreqSchDel">删除院校</button>';
            bindSchDel();
          });
          delWrap.querySelector("#fqreqSchDelYes").addEventListener("click", async () => {
            try {
              if (t) {
                const res = await ge.call("DELETE", `/reqdb/school/${encodeURIComponent(sch.id)}`);
                if (res.head) fqReqMergeHead("staff", res.head);
              } else {
                st.reqdb.schools = (st.reqdb.schools || []).filter(x => x.id !== sch.id);
                st.reqdb.records = (st.reqdb.records || []).filter(x => x.school !== sch.id);
              }
              fqReqInvalidateCache();
              await fqReqLoadData("staff", null, fqReqState.ui.country, { force: true });
              fqReqCloseDlg();
              Ae("✓ 院校已删除", { ok: !0 });
            } catch (err) {
              Ae(err.status === 404 ? "删除服务暂不可用，请刷新后重试" : (err.message || "删除失败"), { error: !0 });
            }
          });
        });
      };
      bindSchDel();
    }
  }

  const FQREQ_D1_LIMIT_BYTES = 2 * 1024 * 1024;
  const FQREQ_CHUNK_MAX_SCHOOLS = 10;
  const FQREQ_CHUNK_MAX_BYTES = Math.floor(1.2 * 1024 * 1024);

  function fqReqUtf8Bytes(str) {
    const text = String(str || "");
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(text).byteLength;
    return unescape(encodeURIComponent(text)).length;
  }

  function fqReqEstimateHeadMetrics() {
    if (fqReqState.lastMetrics && Number.isFinite(fqReqState.lastMetrics.headBytes)) {
      return {
        headBytes: fqReqState.lastMetrics.headBytes,
        headLimitBytes: fqReqState.lastMetrics.headLimitBytes || FQREQ_D1_LIMIT_BYTES,
        maxSchoolBytes: fqReqState.lastMetrics.maxSchoolBytes || 0,
        estimated: false
      };
    }
    const cur = st.reqdb || {};
    const headOnly = {
      format: cur.format || "fantasme-reqdb",
      version: cur.version,
      exportedAt: cur.exportedAt,
      taxonomy: fqReqTax(),
      schools: fqReqAllSchools("staff")
    };
    return {
      headBytes: fqReqUtf8Bytes(JSON.stringify(headOnly)),
      headLimitBytes: FQREQ_D1_LIMIT_BYTES,
      maxSchoolBytes: 0,
      estimated: true
    };
  }

  function fqReqMergeBundleTaxonomies(bundles) {
    const merged = {};
    const listKeys = ["countries", "groups", "majors", "levels", "cats", "stages", "platforms"];
    let maxVersion = 0;
    for (const b of bundles) {
      const tx = b && b.taxonomy && typeof b.taxonomy === "object" && !Array.isArray(b.taxonomy) ? b.taxonomy : null;
      if (!tx) continue;
      for (const [k, v] of Object.entries(tx)) {
        if (listKeys.includes(k)) continue;
        if (k === "version") {
          const n = Number(v) || 0;
          if (n > maxVersion) maxVersion = n;
        } else {
          merged[k] = v;
        }
      }
      for (const key of listKeys) {
        if (!Array.isArray(tx[key])) continue;
        const map = new Map((merged[key] || []).map(row => [row.id, row]));
        for (const row of tx[key]) {
          if (!row || !row.id) continue;
          map.set(row.id, Object.assign({}, map.get(row.id) || {}, row));
        }
        merged[key] = [...map.values()];
      }
    }
    if (maxVersion) merged.version = maxVersion;
    const baseTax = fqReqTax();
    for (const key of ["countries", "groups", "majors", "levels", "cats", "stages"]) {
      if (!Array.isArray(merged[key]) || !merged[key].length) merged[key] = baseTax[key];
    }
    if (!merged.version && baseTax.version) merged.version = baseTax.version;
    return merged;
  }

  async function fqReqdbRunChunkedImport(bundles, mode = "merge", onProgress) {
    const list = Array.isArray(bundles) ? bundles.filter(Boolean) : [bundles].filter(Boolean);
    if (!list.length) throw new Error("未提供可导入的 JSON 数据");
    const impMode = mode === "replace" ? "replace" : "merge";

    let format = "fantasme-reqdb", version, exportedAt;
    const schoolMap = new Map();
    const recordMap = new Map();
    for (const b of list) {
      if (!b || !Array.isArray(b.schools) || !Array.isArray(b.records)) {
        throw new Error("文件格式不对：需要包含 schools 与 records 数组");
      }
      if (b.format) format = b.format;
      if (b.version !== undefined) version = b.version;
      if (b.exportedAt !== undefined) exportedAt = b.exportedAt;
      for (const s of b.schools) {
        if (!s || !s.id) continue;
        const prev = schoolMap.get(s.id);
        const combined = Object.assign({}, prev || {}, s);
        if (prev) {
          for (const k of ["logo", "logoBg", "portals"]) {
            if (Object.prototype.hasOwnProperty.call(prev, k) && (s[k] === undefined || s[k] === "" || (Array.isArray(s[k]) && !s[k].length))) {
              combined[k] = prev[k];
            }
          }
        }
        schoolMap.set(s.id, combined);
      }
      for (const r of b.records) {
        if (!r || !r.id) continue;
        recordMap.set(r.id, Object.assign({}, recordMap.get(r.id) || {}, r));
      }
    }

    const taxonomy = fqReqMergeBundleTaxonomies(list);
    const allSchools = [...schoolMap.values()];
    const allRecords = [...recordMap.values()];
    const recsBySchool = new Map(allSchools.map(s => [s.id, []]));
    for (const r of allRecords) {
      if (!recsBySchool.has(r.school)) throw new Error(`要求条目 ${r.id} 所属院校 ${r.school || "（空）"} 不在导入院校列表中`);
      recsBySchool.get(r.school).push(r);
    }

    const baseShell = { format, ...(version !== undefined ? { version } : {}), ...(exportedAt !== undefined ? { exportedAt } : {}), taxonomy };
    const baseBytes = fqReqUtf8Bytes(JSON.stringify(baseShell)) + 512;
    const chunks = [];
    let curSchools = [], curRecords = [], curBytes = baseBytes;

    for (const s of allSchools) {
      const sRecs = recsBySchool.get(s.id) || [];
      const itemBytes = fqReqUtf8Bytes(JSON.stringify(s)) + fqReqUtf8Bytes(JSON.stringify(sRecs)) + 64;
      if (curSchools.length > 0 && (curSchools.length >= FQREQ_CHUNK_MAX_SCHOOLS || curBytes + itemBytes > FQREQ_CHUNK_MAX_BYTES)) {
        chunks.push({ schools: curSchools, records: curRecords });
        curSchools = [];
        curRecords = [];
        curBytes = baseBytes;
      }
      curSchools.push(s);
      for (const r of sRecs) curRecords.push(r);
      curBytes += itemBytes;
    }
    if (curSchools.length || !chunks.length) chunks.push({ schools: curSchools, records: curRecords });

    const allIncomingSchoolIds = allSchools.map(s => s.id);
    const totalBatches = chunks.length;
    const totalSchools = allSchools.length;
    const totalRecords = allRecords.length;
    let doneSchools = 0;
    let lastRes = null;

    if (!t) {
      if (typeof onProgress === "function") {
        onProgress({ phase: "uploading", batch: 1, totalBatches: 1, doneSchools: 0, totalSchools, pct: 45, message: `正在导入本地预览库（${totalSchools} 校）…` });
      }
      if (impMode === "merge" && st.reqdb && Array.isArray(st.reqdb.schools)) {
        const sm = new Map(st.reqdb.schools.map(s => [s.id, s]));
        for (const ns of allSchools) {
          const prev = sm.get(ns.id);
          const merged = Object.assign({}, prev || {}, ns);
          if (prev?.logo && !ns.logo) merged.logo = prev.logo;
          if (prev?.logoBg && !ns.logoBg) merged.logoBg = prev.logoBg;
          if (Array.isArray(prev?.portals) && prev.portals.length && (!Array.isArray(ns.portals) || !ns.portals.length)) merged.portals = prev.portals;
          sm.set(ns.id, merged);
        }
        const rm = new Map((st.reqdb.records || []).map(r => [r.id, r]));
        for (const nr of allRecords) rm.set(nr.id, nr);
        st.reqdb = Object.assign({}, st.reqdb, baseShell, { schools: [...sm.values()], records: [...rm.values()] });
      } else {
        st.reqdb = Object.assign({}, baseShell, { schools: allSchools, records: allRecords });
      }
      const metrics = fqReqEstimateHeadMetrics();
      if (typeof onProgress === "function") {
        onProgress({ phase: "done", batch: 1, totalBatches: 1, doneSchools: totalSchools, totalSchools, pct: 100, message: `导入完成：当前共 ${st.reqdb.schools.length} 所院校、${st.reqdb.records.length} 条要求。` });
      }
      return { ok: true, batches: 1, totalSchools, totalRecords, head: st.reqdb, counts: { schools: st.reqdb.schools.length, records: st.reqdb.records.length }, metrics };
    }

    for (let i = 0; i < totalBatches; i++) {
      const chunk = chunks[i];
      const isLast = i === totalBatches - 1;
      const pctStart = Math.min(95, Math.round((i / totalBatches) * 90) + 5);
      if (typeof onProgress === "function") {
        onProgress({
          phase: "uploading",
          batch: i + 1,
          totalBatches,
          doneSchools,
          totalSchools,
          pct: pctStart,
          message: `正在导入第 ${i + 1} / ${totalBatches} 批（已处理 ${doneSchools} / ${totalSchools} 校）…`
        });
      }
      const payload = {
        mode: "merge",
        data: Object.assign({}, baseShell, { schools: chunk.schools, records: chunk.records })
      };
      if (impMode === "replace") {
        payload.replaceSchoolRecords = true;
        if (isLast) payload.pruneMissingExcept = allIncomingSchoolIds;
      }
      try {
        lastRes = await ge.call("POST", "/reqdb/import", payload);
      } catch (err) {
        const wrapped = new Error(`第 ${i + 1} / ${totalBatches} 批导入失败（前 ${i} 批共 ${doneSchools} 校已安全写入，线上库未被清空）：${err?.message || "请重试"}。可直接重新选择文件重试。`);
        wrapped.cause = err;
        wrapped.completedBatches = i;
        wrapped.totalBatches = totalBatches;
        wrapped.doneSchools = doneSchools;
        wrapped.totalSchools = totalSchools;
        throw wrapped;
      }
      doneSchools += chunk.schools.length;
      if (lastRes?.head) fqReqMergeHead("staff", lastRes.head);
      if (lastRes?.metrics) fqReqState.lastMetrics = lastRes.metrics;
      if (typeof onProgress === "function") {
        const pctDone = Math.round(((i + 1) / totalBatches) * 100);
        onProgress({
          phase: isLast ? "done" : "batch-done",
          batch: i + 1,
          totalBatches,
          doneSchools,
          totalSchools,
          pct: pctDone,
          res: lastRes,
          message: isLast
            ? `导入完成（共 ${totalBatches} 批）：${lastRes?.counts?.schools ?? totalSchools} 所院校、${lastRes?.counts?.records ?? totalRecords} 条要求。`
            : `已完成第 ${i + 1} / ${totalBatches} 批（${doneSchools} / ${totalSchools} 校）…`
        });
      }
    }

    return {
      ok: true,
      batches: totalBatches,
      totalSchools,
      totalRecords,
      head: lastRes?.head || null,
      counts: lastRes?.counts || { schools: totalSchools, records: totalRecords },
      metrics: lastRes?.metrics || fqReqState.lastMetrics || null
    };
  }

  function fqReqOpenDataDlg(noticeMsg = "") {
    if (!fqReqPerms(fqReqState.mode).canEdit) return Ae("仅申请主管可管理院校要求库数据", { error: !0 });
    const tax = fqReqTax(),
      allSchools = fqReqAllSchools("staff"),
      recsCur = fqReqCountryRecords("staff", null, fqReqState.ui.country),
      totalRecCount = allSchools.reduce((acc, s) => acc + (Number(s.recordCount) || 0), 0) || recsCur.length,
      lastUp = recsCur.reduce((acc, r) => (r.updated && r.updated > acc ? r.updated : acc), ""),
      met = fqReqEstimateHeadMetrics(),
      headKB = Math.round(met.headBytes / 1024),
      limitKB = Math.round((met.headLimitBytes || FQREQ_D1_LIMIT_BYTES) / 1024),
      pctRaw = (met.headBytes / (met.headLimitBytes || FQREQ_D1_LIMIT_BYTES)) * 100,
      pctLabel = pctRaw.toFixed(1),
      pctWidth = Math.min(100, Math.max(2, Math.round(pctRaw))),
      capColor = pctRaw >= 90 ? "var(--fq-no)" : pctRaw > 75 ? "var(--fq-warn)" : "var(--fq-ok)",
      capWarn = pctRaw >= 90 ? "（接近 D1 2 MB 单行上限，请立即精简！）" : pctRaw > 75 ? "（已超 75% 水位，建议合并冗余截止日）" : "";
    const dlg = fqReqOpenDlg({
      title: "数据管理",
      en: "Database",
      narrow: true,
      body: `<dl class="fqreq-kv">
          <dt>数据来源</dt><dd>${t ? "云端共享数据库（D1 · 全站 4 类角色共用）" : "本地预览数据"}</dd>
          <dt>权限</dt><dd>申请主管（可读写、分片导入导出）</dd>
          <dt>院校</dt><dd>${allSchools.length} 所（${tax.countries.filter(c => allSchools.some(s => s.country === c.id)).map(c => a(c.zh)).join("、") || "—"}）</dd>
          <dt>要求条目</dt><dd>全库约 ${totalRecCount} 条（当前国家 ${a(fqReqCountryById(fqReqState.ui.country).zh)}：${recsCur.length} 条）</dd>
          <dt>D1 索引水位</dt><dd><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="mono">${headKB} KB / ${limitKB} KB（${pctLabel}%）</span>${met.estimated ? '<span style="font-size:11.5px;color:var(--fq-ink-3)">估算</span>' : ""}${capWarn ? `<span style="font-size:12px;font-weight:600;color:${capColor}">${capWarn}</span>` : ""}</div><div style="height:7px;border-radius:99px;background:var(--fq-line);overflow:hidden;margin-top:5px"><div style="height:100%;width:${pctWidth}%;background:${capColor};transition:width .2s"></div></div></dd>
          <dt>最近更新</dt><dd class="mono">${a(lastUp || "—")}</dd>
        </dl>
        <div style="margin-top:16px"><label class="fqreq-tog"><input type="checkbox" id="fqreqEditTog2" ${fqReqState.edit ? "checked" : ""}> 编辑模式（在列表中显示编辑院校 / Logo·Portal / 添加要求按钮）</label></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px">
          <button type="button" class="fqreq-btn" id="fqreqDataExportCompact">${FQREQ_ICON.dl}下载精简 JSON</button>
          <button type="button" class="fqreq-btn" id="fqreqDataExport">${FQREQ_ICON.dl}下载格式化备份</button>
          <button type="button" class="fqreq-btn" id="fqreqDataImport">导入 JSON（支持多选分片）</button>
          <button type="button" class="fqreq-btn pri" id="fqreqDataAddSchool">${FQREQ_ICON.plus}新增院校</button>
        </div>
        <div style="margin-top:14px" class="fqreq-hint">导入模式：<label><input type="radio" name="fqreqImpMode" value="merge" checked> 合并（自动分片，保留线上既有 Logo 与网申 Portal）</label>　<label><input type="radio" name="fqreqImpMode" value="replace"> 安全两段式替换（全部分片写入后再原子清理旧校）</label></div>
        <div class="fqreq-prog-bar" id="fqreqImpBar" style="margin-top:10px;display:none"><i></i></div>
        <div class="fqreq-hint" id="fqreqImpMsg" style="margin-top:6px">${a(noticeMsg)}</div>
        <h3 style="font-size:14px;margin:20px 0 8px">院校列表（${allSchools.length}）</h3>
        <div class="fqreq-slist">${fqReqSortSchools(allSchools).map(s => `<div class="fqreq-si no-cb fqreq-data-sch-row">
          ${fqSchoolLogo(s, 24)}
          <span class="sn"><b>${a(s.abbr)}</b><span>${a(s.zh)} · ${a(fqReqCountryById(s.country).zh)}</span></span>
          <button type="button" class="fqreq-btn sm" data-act="reqdb-school-edit" data-id="${a(s.id)}">Logo·Portal</button>
          <button type="button" class="fqreq-btn sm" data-fqreq="edit-school" data-id="${a(s.id)}">${FQREQ_ICON.edit}编辑</button>
        </div>`).join("")}</div>
        <h3 style="font-size:14px;margin:20px 0 8px">国家列表</h3>
        <div class="fqreq-chips">${tax.countries.map(c => `<span class="fqreq-chip">${a(c.zh)} <small>${a(c.id)}</small></span>`).join("")}</div>
        <div class="fqreq-form fqreq-country-add-row">
          <label class="fqreq-fld"><span>代码</span><input id="fqreqCId" placeholder="FR"></label>
          <label class="fqreq-fld"><span>中文</span><input id="fqreqCZh" placeholder="法国"></label>
          <label class="fqreq-fld"><span>英文</span><input id="fqreqCEn" placeholder="France"></label>
          <button type="button" class="fqreq-btn" id="fqreqCAdd">${FQREQ_ICON.plus}添加</button>
        </div>
        <p class="fqreq-hint" style="margin-top:16px">自动按每批 ≤10 校 / ≤1.2 MB 分片写入 Cloudflare D1，支持单选全量大包或一次多选多个区域分片包；合并导入自动保护线上已配校徽 Logo 与多平台 Portal。</p>`
    });

    dlg.querySelector("#fqreqEditTog2").addEventListener("change", ev => {
      fqReqState.edit = ev.target.checked;
      fqReqRepaint();
    });
    dlg.querySelector("#fqreqDataAddSchool").addEventListener("click", () => fqReqOpenSchoolEditor(null));
    dlg.querySelector("#fqreqDataImport").addEventListener("click", () => {
      const inp = document.getElementById("fqreqImportFile");
      if (inp) inp.click();
    });
    const runExport = async (btn, compact) => {
      btn.disabled = true;
      try {
        const data = t ? await ge.call("GET", "/reqdb") : st.reqdb;
        const json = compact ? JSON.stringify(data) : JSON.stringify(data, null, 2);
        const suffix = compact ? "精简备份" : "完整备份";
        fqReqSaveBlob(`枫琴院校要求库_${suffix}_${fqReqStamp()}.json`, new Blob([json], { type: "application/json" }));
      } catch (err) {
        Ae(err.message || "导出失败", { error: !0 });
      } finally {
        btn.disabled = false;
      }
    };
    dlg.querySelector("#fqreqDataExportCompact").addEventListener("click", ev => runExport(ev.currentTarget, true));
    dlg.querySelector("#fqreqDataExport").addEventListener("click", ev => runExport(ev.currentTarget, false));
    dlg.querySelector("#fqreqCAdd").addEventListener("click", async () => {
      const id = dlg.querySelector("#fqreqCId").value.trim().toUpperCase(),
        zh = dlg.querySelector("#fqreqCZh").value.trim(),
        en = dlg.querySelector("#fqreqCEn").value.trim();
      if (!/^[A-Z]{2,3}$/.test(id) || !zh) return Ae("请填写 2–3 位大写字母代码和中文名", { error: !0 });
      if (fqReqTax().countries.some(c => c.id === id)) return Ae("该国家已在列表中", { error: !0 });
      const nextTax = JSON.parse(JSON.stringify(fqReqTax()));
      nextTax.countries.push({ id, zh, en: en || id });
      try {
        if (t) {
          const res = await ge.call("PUT", "/reqdb/taxonomy", { taxonomy: nextTax });
          if (res.head) fqReqMergeHead("staff", res.head);
        } else {
          st.reqdb.taxonomy = nextTax;
        }
        Ae(`✓ 已添加国家：${zh}`, { ok: !0 });
        fqReqRepaint();
        fqReqOpenDataDlg();
      } catch (err) {
        Ae(err.status === 404 ? "分类保存服务暂不可用，请刷新后重试" : (err.message || "添加失败"), { error: !0 });
      }
    });
  }

  async function fqReqHandleImportFile(ev) {
    const files = Array.from(ev.target.files || []);
    ev.target.value = "";
    if (!files.length) return;
    if (!fqReqPerms(fqReqState.mode).canEdit) return Ae("仅申请主管可导入院校要求库", { error: !0 });
    const bundles = [];
    for (const file of files) {
      let parsed;
      try {
        parsed = JSON.parse(await file.text());
      } catch {
        return Ae(`${file.name} 不是有效的 JSON 格式`, { error: !0 });
      }
      if (!parsed || !Array.isArray(parsed.schools) || !Array.isArray(parsed.records)) {
        return Ae(`${file.name} 格式不对：需要包含 schools 与 records 数组`, { error: !0 });
      }
      bundles.push(parsed);
    }
    const modeRadio = document.querySelector('input[name="fqreqImpMode"]:checked');
    const impMode = modeRadio ? modeRadio.value : "merge";
    const bar = document.getElementById("fqreqImpBar"), msg = document.getElementById("fqreqImpMsg");
    if (bar) { bar.style.display = "block"; bar.firstChild.style.width = "5%"; }
    if (msg) msg.textContent = "正在分析与切分导入包…";
    try {
      const res = await fqReqdbRunChunkedImport(bundles, impMode, p => {
        if (bar) bar.firstChild.style.width = (p.pct || 0) + "%";
        if (msg) msg.textContent = p.message || "";
      });
      fqReqInvalidateCache();
      await fqReqLoadData("staff", null, fqReqState.ui.country, { force: true });
      const m = res.metrics || fqReqEstimateHeadMetrics();
      const capStr = m && m.headBytes
        ? ` · reqdb:head ${Math.round(m.headBytes / 1024)} KB / ${Math.round((m.headLimitBytes || FQREQ_D1_LIMIT_BYTES) / 1024)} KB（${((m.headBytes / (m.headLimitBytes || FQREQ_D1_LIMIT_BYTES)) * 100).toFixed(1)}%）`
        : "";
      const summary = `导入完成（${res.batches} 批）：共 ${res.counts?.schools ?? (st.reqdb?.schools?.length || 0)} 所院校、${res.counts?.records ?? res.totalRecords} 条要求${capStr}`;
      fqReqOpenDataDlg(summary);
      Ae("✓ 院校要求库导入完成", { ok: !0 });
    } catch (err) {
      if (msg) msg.textContent = err.message || "导入失败，请重试";
      Ae(err.message || "导入失败", { error: !0 });
    }
  }

  /* ==================== Student Export Engine (Supervisor & Advisor ONLY, same-origin vendor) ==================== */
  function fqReqSaveBlob(name, blob) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => { URL.revokeObjectURL(link.href); link.remove(); }, 4000);
    Ae("✓ 已下载：" + name, { ok: !0 });
  }
  function fqReqLoadVendor(key, checkFn) {
    if (!fqReqPerms(fqReqState.mode).canExport) return Promise.reject(new Error("仅主管与顾问支持导出学生方案包"));
    if (checkFn()) return Promise.resolve();
    if (fqReqState.vendorPromises[key]) return fqReqState.vendorPromises[key];
    const url = FQREQ_VENDOR_URLS[key];
    fqReqState.vendorPromises[key] = new Promise((resolve, reject) => {
      const sc = document.createElement("script");
      sc.src = url;
      sc.onload = () => checkFn() ? resolve() : reject(new Error("lib"));
      sc.onerror = () => reject(new Error("lib"));
      document.head.appendChild(sc);
    });
    fqReqState.vendorPromises[key].catch(() => { delete fqReqState.vendorPromises[key]; });
    return fqReqState.vendorPromises[key];
  }

  function fqReqExpModel() {
    const built = fqReqBuildView("staff", null, { forceShowNone: !!fqReqState.exp.inclNone }), out = [];
    for (const x of built.items) {
      const recs = x.recs.filter(r => !fqReqState.desel.has(r.id));
      if (fqReqIsOut(x.st)) {
        if (fqReqState.exp.inclNone) out.push({ s: x.s, st: x.st, note: x.note, recs: [] });
        continue;
      }
      if (!recs.length) continue;
      out.push({ s: x.s, st: x.st, note: x.note, recs });
    }
    return { model: out, recsAll: built.recsAll };
  }
  function fqReqExpSum(model, recsAll) {
    const exp = fqReqState.exp;
    if (!exp.ieltsTbl && !exp.dlTbl) return null;
    const list = model.filter(x => !fqReqIsOut(x.st));
    const sm = fqReqSumModel(list.length ? list : fqReqSumSchools("staff", null), recsAll);
    return sm.ielts.length ? sm : null;
  }
  function fqReqExpMeta() {
    const ui = fqReqState.ui, exp = fqReqState.exp;
    const co = fqReqCountryById(ui.country), lv = fqReqLevelById(ui.level), mj = fqReqMajorById(ui.major) || { zh: ui.major, en: ui.major };
    const en = exp.lang === "en";
    const title = exp.title.trim() || (en ? `${co.en} Conservatoire Entry Requirements` : `${co.zh}音乐学院申请要求`);
    const sub = en ? `${lv.en} · ${mj.en}` : `${co.en} · ${lv.en} · ${mj.en}`;
    const items = [];
    if (exp.student.trim()) items.push([en ? "Student" : "学生", exp.student.trim()]);
    items.push([en ? "Level" : "申请级别", en ? lv.en : `${lv.zh} ${lv.en}`]);
    items.push([en ? "Major" : "专业", en ? mj.en : `${mj.zh} ${mj.en}`]);
    if (exp.target.trim()) items.push([en ? "Intake" : "目标", exp.target.trim()]);
    if (exp.advisor.trim()) items.push([en ? "Advisor" : "顾问", exp.advisor.trim()]);
    const rs = ui.rounds.length < FQREQ_ALL_RND.length && (ui.cats.includes("audition") || ui.cats.includes("portfolio")) ? ui.rounds.filter(k => k !== "all") : null;
    if (rs && rs.length) items.push([en ? "Audition rounds" : "考试环节", rs.map(k => (FQREQ_RND_SHORT[k] || [k, k])[en ? 1 : 0]).join(" / ")]);
    items.push([en ? "Date" : "生成日期", fqReqToday()]);
    return { co, lv, mj, en, title, sub, items };
  }

  function fqReqSheetAtoms(model, M, sm, recsAll) {
    const en = M.en, atoms = [], exp = fqReqState.exp, L = exp.lang;
    const pushLines = (text, cls, cc, extra) => fqReqParseLines(text).forEach((ln, idx) => atoms.push({
      h: `<div class="s-ln ${cls} ${ln.t}${idx === 0 && cls.includes("le") ? " first" : ""}" style="--cc:${cc}${extra || ""}">${fqReqInl(ln.s, "")}</div>`
    }));
    for (const x of model) {
      const s = x.s;
      atoms.push({
        k: 1,
        h: `<div class="s-sch">${fqSchoolLogo(s, 28)}<span class="ab">${a(s.abbr)}</span>${en ? "" : `<span class="zh">${a(s.zh)}</span>`}<span class="se">${a(s.en)}</span>${!fqReqIsOut(x.st) && fqReqHasPre(s, recsAll) ? `<span class="s-pre">${en ? "Pre-screening" : "需预审"}</span>` : ""}<span class="ct">${en ? a(s.city_en || "") : a((s.city_zh || "") + " " + (s.city_en || ""))}</span></div>`
      });
      if (x.st !== "offer") {
        const nt = x.note || FQREQ_ST_DEFAULT[x.st] || "";
        atoms.push({ h: `<div class="s-st ${x.st}">${en ? FQREQ_ST_EN[x.st] : FQREQ_ST_LABEL[x.st]}${nt && !en ? "：" + a(nt) : ""}</div>` });
      }
      for (const r of x.recs) {
        const c = fqReqCatById(r.cat), cc = "#" + fqReqCatHex(r.cat);
        atoms.push({
          k: 1,
          h: `<div class="s-rh" style="--cc:${cc}"><span class="s-pill">${en ? a(fqReqCatShortEn(c)) : a(c.zh)}${en ? "" : `<i>${a(fqReqCatShortEn(c))}</i>`}</span>${r.prog ? `<span class="s-prog">${a(r.prog)}</span>` : ""}${r.level === "ALL" ? `<span class="s-prog">· ${en ? "UG & PG" : "本科 / 研究生通用"}</span>` : ""}</div>`
        });
        if (L !== "en") pushLines(r.zh, "lz", cc);
        if (L !== "zh") pushLines(r.en, "le", cc);
        for (const sg of (r.stages && r.stages.length ? fqReqRecRounds(r) : [])) {
          const sc = "#" + fqReqRndHex(sg);
          atoms.push({ k: 1, h: `<div class="s-rd" style="--sc:${sc}"><span class="s-rk">${a(fqReqRndShort(sg, en))}</span><span>${a(fqReqRndLabel(sg, en))}</span></div>` });
          if (L !== "en") pushLines(sg.zh, "lz rl", sc, `;--sc:${sc}`);
          if (L !== "zh") pushLines(sg.en, "le rl", sc, `;--sc:${sc}`);
        }
        if (exp.notes && r.note) atoms.push({ h: `<div class="s-ln nt">${en ? "Advisor note: " : "顾问备注："}${a(r.note)}</div>` });
        if (exp.src && (r.src || []).length) {
          atoms.push({ h: `<div class="s-ln lsrc">${en ? "Source" : "来源"}：${(r.src || []).map(u => a(fqReqShortUrl(u))).join("　")}　${en ? "Verified" : "核实"} ${a(r.verified || "")}</div>` });
        }
      }
    }
    if (sm) {
      const nm = s => `<b>${a(s.abbr)}</b>${en ? "" : `<em>${a(s.zh)}</em>`}`;
      if (exp.ieltsTbl) {
        atoms.push({ k: 1, h: `<div class="s-sum-h">${en ? "IELTS requirements" : "各校雅思要求汇总"}<i>IELTS Academic · ${en ? "overall / minimum in each component" : "总分 / 单项最低"}</i></div>` });
        atoms.push({ k: 1, thId: "ie", h: `<div class="s-tr s-ti s-th"><span>${en ? "School" : "院校"}</span><span>${en ? "Programme" : "项目"}</span><span>${en ? "Overall" : "总分"}</span><span>${en ? "Each component" : "单项最低"}</span><span>${en ? "Note" : "备注"}</span></div>` });
        sm.ielts.forEach(x => (x.rows.length ? x.rows : [null]).forEach((row, k) => atoms.push({
          th: "ie",
          h: `<div class="s-tr s-ti${k === 0 ? " first" : ""}"><span>${k === 0 ? nm(x.s) : ""}</span>${row ? `<span>${a(en ? row.pen || row.p : row.p)}</span><span class="n">${a(row.o)}</span><span class="n">${a(en ? row.men || row.m : row.m)}</span><span class="nt">${a(en ? row.nen || "" : row.n || "")}</span>` : `<span class="na" style="grid-column:span 4">${en ? "See English requirements" : "见语言要求"}</span>`}</div>`
        })));
      }
      if (exp.dlTbl) {
        atoms.push({ k: 1, h: `<div class="s-sum-h">${en ? "Application deadlines" : "申请截止日期"}<i>${en ? "earliest first" : "按日期先后排列"}</i></div>` });
        atoms.push({ k: 1, thId: "dl", h: `<div class="s-tr s-td s-th"><span>${en ? "School" : "院校"}</span><span>${en ? "Type" : "类型"}</span><span>${en ? "Deadline" : "截止日期"}</span><span>${en ? "Note" : "说明"}</span></div>` });
        sm.dl.forEach(x => (x.rows.length ? x.rows : [null]).forEach((d, k) => atoms.push({
          th: "dl",
          h: `<div class="s-tr s-td${k === 0 ? " first" : ""}"><span>${k === 0 ? nm(x.s) : ""}</span>${d ? `<span class="k${fqReqDlKinds(d).includes("pre") ? " pre" : ""}">${a(fqReqDlKindText(d, en))}</span><span class="${d.d ? "dt" : "na"}">${a(fqReqFmtDate(d.d, en))}</span><span class="nt">${a(en ? d.pen || "" : d.p || "")}</span>` : `<span class="na" style="grid-column:span 3">${en ? "Not recorded" : "暂无记录"}</span>`}</div>`
        })));
      }
    }
    return atoms;
  }
  function fqReqSheetHead(M) {
    return `<div class="s-bar"></div><div class="s-head"><img src="/logo.png" alt=""><div><div class="s-k">ENTRY REQUIREMENTS · ${M.en ? "BRIEF" : "院校申请要求"}</div><h1>${a(M.title)}</h1><div class="s-en">${a(M.sub)}</div><div class="s-meta">${M.items.map(([k, v]) => `<span>${a(k)}：<b>${a(v)}</b></span>`).join("")}</div></div></div>`;
  }
  function fqReqSheetFoot(M) {
    const en = M.en, b = fqReqState.brand;
    return `<div class="s-foot"><b>${en ? "Note" : "说明"}</b>　${a(en ? "Compiled from each conservatoire's official website; verification dates are shown with each source. Requirements may change each admissions cycle — always confirm on the official website before applying." : b.disclaimer)}
      <div class="s-ct"><span><b>${a(b.org)}</b> ${a(b.orgEn)}</span>${b.address ? `<span>${en ? "Address" : "地址"} ${a(b.address)}</span>` : ""}${b.phone ? `<span>${en ? "Tel" : "电话"} ${a(b.phone)}</span>` : ""}${b.email ? `<span>${en ? "Email" : "邮箱"} ${a(b.email)}</span>` : ""}</div></div>`;
  }
  function fqReqLongSheetHTML(model, M, sm, recsAll) {
    return `<div class="fqreq-sheet long">${fqReqSheetHead(M)}<div class="s-body">${fqReqSheetAtoms(model, M, sm, recsAll).map(x => x.h).join("")}</div>${fqReqSheetFoot(M)}</div>`;
  }

  function fqReqOpenExportDlg() {
    if (!fqReqPerms(fqReqState.mode).canExport) return Ae("仅主管与顾问支持导出学生方案包", { error: !0 });
    fqReqState.exp.notes = false;
    if (!fqReqState.exp.advisor && typeof ae === "function") fqReqState.exp.advisor = ae()?.name || "";
    const exp = fqReqState.exp, b = fqReqState.brand;
    const { model, recsAll } = fqReqExpModel();
    const nR = model.reduce((acc, x) => acc + x.recs.length, 0);
    const nS = (model.length ? model.filter(x => x.st !== "none") : fqReqSumSchools("staff", null)).length;
    const sel = (n, v, opts) => `<select name="${n}">${opts.map(([k, lb]) => `<option value="${k}" ${v === k ? "selected" : ""}>${lb}</option>`).join("")}</select>`;
    const dlg = fqReqOpenDlg({
      title: "导出给学生",
      en: "Student table",
      body: `<div class="fqreq-exp"><form class="fqreq-exp-opts" id="fqreqExpForm" autocomplete="off">
        <div class="fqreq-exp-sum" id="fqreqExpSum"></div>
        <label class="fqreq-fld"><span>学生姓名<small>可选</small></span><input name="student" value="${a(exp.student)}" placeholder="如：王同学"></label>
        <label class="fqreq-fld"><span>标题<small>留空自动生成</small></span><input name="title" value="${a(exp.title)}" placeholder="${a(fqReqExpMeta().title)}"></label>
        <label class="fqreq-fld"><span>目标入学</span><input name="target" value="${a(exp.target)}"></label>
        <label class="fqreq-fld"><span>顾问<small>可选</small></span><input name="advisor" value="${a(exp.advisor)}"></label>
        <label class="fqreq-fld"><span>语言</span>${sel("lang", exp.lang, [["both", "中英对照"], ["zh", "仅中文"], ["en", "仅英文 English only"]])}</label>
        <label class="fqreq-tog"><input type="checkbox" name="src" ${exp.src ? "checked" : ""}> 附来源链接与核实日期</label>
        <label class="fqreq-tog"><input type="checkbox" name="notes" ${exp.notes ? "checked" : ""}> 包含顾问备注</label>
        <label class="fqreq-tog"><input type="checkbox" name="inclNone" ${exp.inclNone ? "checked" : ""}> 列出未开设 / 待收录该方向的院校</label>
        <div class="fqreq-exp-grp"><span>表格末尾附加</span>
          <label class="fqreq-tog"><input type="checkbox" name="ieltsTbl" ${exp.ieltsTbl ? "checked" : ""}> 各校雅思要求汇总表</label>
          <label class="fqreq-tog"><input type="checkbox" name="dlTbl" ${exp.dlTbl ? "checked" : ""}> 申请截止日期表</label></div>
        <details class="fqreq-det"><summary>页脚信息</summary><div class="fqreq-form">
          <label class="fqreq-fld"><span>机构</span><input data-brand="org" value="${a(b.org)}"></label>
          <label class="fqreq-fld"><span>地址</span><input data-brand="address" value="${a(b.address)}"></label>
          <label class="fqreq-fld"><span>电话</span><input data-brand="phone" value="${a(b.phone)}"></label>
          <label class="fqreq-fld"><span>邮箱</span><input data-brand="email" value="${a(b.email)}"></label>
          <label class="fqreq-fld"><span>说明文字</span><textarea data-brand="disclaimer" style="min-height:70px">${a(b.disclaimer)}</textarea></label>
        </div></details>
        <div class="fqreq-prog-bar" id="fqreqExpBar" style="display:none"><i></i></div><div class="fqreq-hint" id="fqreqExpMsg"></div>
      </form><div class="fqreq-exp-prev" id="fqreqExpPrev" aria-label="预览"></div></div>`,
      foot: `<span class="fqreq-hint" id="fqreqExpFootCnt">共 ${model.length || nS} 所院校、${nR} 条</span><div class="grow"></div><button type="button" class="fqreq-btn" id="fqreqXXlsx">${FQREQ_ICON.dl}Excel 表格</button><button type="button" class="fqreq-btn" id="fqreqXPdf">${FQREQ_ICON.dl}PDF</button><button type="button" class="fqreq-btn pri" id="fqreqXPng">${FQREQ_ICON.dl}长图 PNG</button>`
    });
    const form = dlg.querySelector("#fqreqExpForm");
    const renderPreview = () => {
      const box = dlg.querySelector("#fqreqExpPrev");
      if (!box) return;
      const built = fqReqExpModel(), M = fqReqExpMeta(), sm = fqReqExpSum(built.model, built.recsAll);
      const cntR = built.model.reduce((acc, x) => acc + x.recs.length, 0);
      const tbl = sm ? [fqReqState.exp.ieltsTbl && "雅思要求汇总表", fqReqState.exp.dlTbl && "申请截止日期表"].filter(Boolean) : [];
      const footCnt = dlg.querySelector("#fqreqExpFootCnt");
      if (footCnt) footCnt.textContent = `共 ${built.model.length || (sm ? sm.dl.length : 0)} 所院校、${cntR} 条`;
      dlg.querySelector("#fqreqExpSum").innerHTML = built.model.length
        ? `将导出 <b>${built.model.length}</b> 所院校、<b>${cntR}</b> 条要求（${fqReqTax().cats.filter(c => fqReqState.ui.cats.includes(c.id)).map(c => a(c.zh)).join("、")}）${tbl.length ? `，末尾附 <b>${tbl.join("</b>、<b>")}</b>（${sm.dl.length} 所院校）。` : "。"}条目可在列表中逐条勾选。`
        : tbl.length
          ? `当前没有勾选的要求条目，将只导出 <b>${tbl.join("</b>、<b>")}</b>（${sm.dl.length} 所院校）。`
          : "当前没有可导出的内容：请在列表中勾选条目，或打开下方的汇总表选项。";
      const off = !built.model.length && !sm;
      ["#fqreqXXlsx", "#fqreqXPdf", "#fqreqXPng"].forEach(q => { const btn = dlg.querySelector(q); if (btn) btn.disabled = off; });
      box.innerHTML = `<div class="pv-wrap"><div class="pv">${fqReqLongSheetHTML(built.model, M, sm, built.recsAll)}</div></div>`;
      const wrap = box.firstChild, pv = wrap.firstChild;
      const sc = Math.min(1, Math.max(0.25, (box.clientWidth - 28) / 900));
      pv.style.width = "900px";
      pv.style.transform = `scale(${sc})`;
      wrap.style.width = Math.floor(900 * sc) + "px";
      wrap.style.height = Math.ceil(pv.offsetHeight * sc) + "px";
    };
    const sync = () => {
      const fd = new FormData(form);
      Object.assign(fqReqState.exp, {
        student: fd.get("student") || "",
        title: fd.get("title") || "",
        target: fd.get("target") || "",
        advisor: fd.get("advisor") || "",
        lang: fd.get("lang") || "both",
        src: !!fd.get("src"),
        notes: !!fd.get("notes"),
        inclNone: !!fd.get("inclNone"),
        ieltsTbl: !!fd.get("ieltsTbl"),
        dlTbl: !!fd.get("dlTbl")
      });
      form.querySelectorAll("[data-brand]").forEach(inp => { fqReqState.brand[inp.dataset.brand] = inp.value; });
      fqReqSaveExp();
      renderPreview();
    };
    form.addEventListener("input", fqReqDebounce(sync, 200));
    form.addEventListener("change", sync);
    dlg.querySelector("#fqreqXXlsx").addEventListener("click", () => fqReqRunExport("xlsx", dlg));
    dlg.querySelector("#fqreqXPdf").addEventListener("click", () => fqReqRunExport("pdf", dlg));
    dlg.querySelector("#fqreqXPng").addEventListener("click", () => fqReqRunExport("png", dlg));
    renderPreview();
  }

  function fqReqFileBase() {
    const M = fqReqExpMeta();
    const parts = [fqReqState.brand.org || "枫琴", `${M.co.zh}院校申请要求`, M.lv.zh, M.mj.zh];
    if (fqReqState.exp.student.trim()) parts.push(fqReqState.exp.student.trim());
    parts.push(fqReqStamp());
    return parts.join("_").replace(/[\\/:*?"<>|\s]+/g, "");
  }

  async function fqReqRunExport(kind, dlg) {
    if (!fqReqPerms(fqReqState.mode).canExport) return Ae("仅主管与顾问支持导出", { error: !0 });
    if (fqReqState.busyExport) return;
    fqReqState.busyExport = true;
    const btns = ["#fqreqXXlsx", "#fqreqXPdf", "#fqreqXPng"].map(q => dlg.querySelector(q)).filter(Boolean);
    btns.forEach(b => b.disabled = true);
    const bar = dlg.querySelector("#fqreqExpBar"), msg = dlg.querySelector("#fqreqExpMsg");
    const prog = (p, txt) => {
      if (bar) { bar.style.display = "block"; bar.firstChild.style.width = Math.round(p * 100) + "%"; }
      if (msg && txt) msg.textContent = txt;
    };
    try {
      const built = fqReqExpModel(), M = fqReqExpMeta(), sm = fqReqExpSum(built.model, built.recsAll);
      if (!built.model.length && !sm) { Ae("没有可导出的条目", { error: !0 }); return; }
      let blob, ext;
      if (kind === "xlsx") { prog(0.1, "正在载入表格组件…"); blob = await fqReqBuildXlsx(built.model, M, sm, prog); ext = "xlsx"; }
      else if (kind === "png") { prog(0.1, "正在载入绘图组件…"); blob = await fqReqBuildPng(built.model, M, sm, built.recsAll, prog); ext = "png"; }
      else { prog(0.1, "正在载入 PDF 组件…"); blob = await fqReqBuildPdf(built.model, M, sm, built.recsAll, prog); ext = "pdf"; }
      prog(1, "生成完成，已开始下载。");
      fqReqSaveBlob(`${fqReqFileBase()}.${ext}`, blob);
    } catch (err) {
      console.error(err);
      Ae(err && err.message === "lib" ? "导出组件加载失败，请稍后重试。" : "导出没有完成，请重试。", { error: !0 });
      if (msg) msg.textContent = "";
    } finally {
      fqReqState.busyExport = false;
      btns.forEach(b => b.disabled = false);
    }
  }

  function fqReqVlen(s) { let n = 0; for (const ch of String(s || "")) n += ch.charCodeAt(0) > 0x2e80 ? 1.85 : 0.8; return n; }
  function fqReqEstLines(lines, width) { const w = Math.max(6, width - 1.5); return lines.reduce((acc, ln) => acc + Math.max(1, Math.ceil(fqReqVlen(ln) / w)), 0); }
  function fqReqChunk(lines, width, max) {
    const out = []; let cur = [], n = 0;
    for (const ln of lines) {
      const k = fqReqEstLines([ln], width);
      if (cur.length && n + k > max) { out.push(cur); cur = []; n = 0; }
      cur.push(ln); n += k;
    }
    if (cur.length) out.push(cur);
    return out.length ? out : [[]];
  }
  const fqReqTint = (hex, alpha) => {
    const n = parseInt(hex, 16);
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.round(v * alpha + 255 * (1 - alpha)));
    return c.map(v => v.toString(16).padStart(2, "0")).join("").toUpperCase();
  };

  async function fqReqBuildXlsx(model, M, sm, prog) {
    await fqReqLoadVendor("xl", () => window.ExcelJS);
    prog(0.3, "正在生成 Excel 表格…");
    const en = M.en, exp = fqReqState.exp, b = fqReqState.brand, L = exp.lang;
    const hasStg = model.some(x => x.recs.some(r => r.stages && r.stages.length));
    const cols = [{ k: "school", h: en ? "School" : "院校 School", w: 22 }, { k: "cat", h: en ? "Category" : "类目 Category", w: 15 }, { k: "prog", h: en ? "Programme" : "项目 Programme", w: 24 }];
    if (hasStg) cols.push({ k: "stage", h: en ? "Round" : "考试环节 Round", w: 18 });
    if (L !== "en") cols.push({ k: "zh", h: "要求（中文）", w: L === "zh" ? 78 : 56 });
    if (L !== "zh") cols.push({ k: "en", h: en ? "Requirement" : "Requirement (English)", w: L === "en" ? 86 : 62 });
    if (exp.src) cols.push({ k: "src", h: en ? "Source" : "来源 Source", w: 32 });
    const N = cols.length, ci = k => cols.findIndex(c => c.k === k) + 1;
    const wb = new window.ExcelJS.Workbook();
    wb.creator = b.org;
    wb.created = new Date();
    const ws = wb.addWorksheet(en ? "Requirements" : "申请要求", {
      views: [{ state: "frozen", ySplit: model.length ? 5 : 4 }],
      pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 } },
      properties: { defaultRowHeight: 16 }
    });
    ws.columns = cols.map(c => ({ key: c.k, width: c.w }));
    const FONT = "Microsoft YaHei", PLUM = "FF2B2040", LINE = "FFE6DFEC";
    const border = { bottom: { style: "thin", color: { argb: LINE } } };
    const span = (x1, x2) => cols.slice(x1 - 1, x2).reduce((s, c) => s + c.w, 0);
    const fitRows = (r0, r1, lines) => {
      let h = 0; for (let r = r0; r <= r1; r++) h += ws.getRow(r).height || 16;
      const need = lines * 14 + 8;
      if (h < need) ws.getRow(r1).height = Math.min(409, (ws.getRow(r1).height || 16) + need - h);
    };
    ws.mergeCells(1, 1, 1, N); ws.getRow(1).height = 6;
    ws.getCell(1, 1).fill = { type: "gradient", gradient: "angle", degree: 0, stops: [{ position: 0, color: { argb: "FF7A3FC0" } }, { position: 0.55, color: { argb: "FFE8352E" } }, { position: 1, color: { argb: "FFF6A54A" } }] };
    ws.mergeCells(2, 2, 2, N); ws.mergeCells(3, 2, 3, N); ws.getRow(2).height = 36; ws.getRow(3).height = 34; ws.getRow(4).height = 8;
    const titleCell = ws.getCell(2, 2);
    titleCell.value = { richText: [{ text: M.title + "  ", font: { name: FONT, size: 17, bold: true, color: { argb: PLUM } } }, { text: M.sub, font: { name: "Times New Roman", size: 12, italic: true, color: { argb: "FF5A5070" } } }] };
    titleCell.alignment = { vertical: "bottom" };
    const metaCell = ws.getCell(3, 2);
    metaCell.value = M.items.map(([k, v]) => `${k}：${v}`).join("　|　");
    metaCell.font = { name: FONT, size: 10, color: { argb: "FF5A5070" } };
    metaCell.alignment = { vertical: "middle", wrapText: true };
    try {
      const resp = await fetch("/logo.png", { credentials: "same-origin" });
      if (resp.ok) {
        const buf = await resp.arrayBuffer();
        const imgId = wb.addImage({ buffer: buf, extension: "png" });
        ws.addImage(imgId, { tl: { col: 0.12, row: 1.12 }, ext: { width: 124, height: 72 } });
      }
    } catch (err) {}
    const headRow = (r, cells) => {
      ws.getRow(r).height = 24;
      for (const [x1, x2, txt] of cells) {
        if (x2 > x1) ws.mergeCells(r, x1, r, x2);
        const cell = ws.getCell(r, x1);
        cell.value = txt;
        cell.font = { name: FONT, size: 10.5, bold: true, color: { argb: "FFFFFFFF" } };
        cell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
        for (let c = x1; c <= x2; c++) ws.getCell(r, c).fill = { type: "pattern", pattern: "solid", fgColor: { argb: PLUM } };
      }
    };
    let row = 5; const MAXL = 25;
    if (model.length) { headRow(5, cols.map((c, idx) => [idx + 1, idx + 1, c.h])); row = 6; }
    const setStyle = (r, c, extra) => {
      const cell = ws.getCell(r, c);
      cell.alignment = Object.assign({ vertical: "top", wrapText: true }, extra || {});
      cell.border = border;
      if (!cell.font || !cell.font.name) cell.font = { name: FONT, size: 10 };
      return cell;
    };
    for (const x of model) {
      const start = row, s = x.s;
      if (x.st !== "offer") {
        ws.mergeCells(row, 2, row, N);
        const nt = x.note || FQREQ_ST_DEFAULT[x.st] || "";
        const c = ws.getCell(row, 2);
        c.value = `${en ? FQREQ_ST_EN[x.st] : FQREQ_ST_LABEL[x.st]}${nt && !en ? "：" + nt : ""}`;
        const pal = { related: ["FF8A5612", "FFFBEFDC"], none: ["FF8E3434", "FFF7E4E4"], pending: ["FF4B5B78", "FFEEF1F6"] }[x.st] || ["FF5A5070", "FFF2EEF6"];
        c.font = { name: FONT, size: 10, color: { argb: pal[0] } };
        c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: pal[1] } };
        c.alignment = { vertical: "middle", wrapText: true };
        ws.getRow(row).height = Math.max(20, fqReqEstLines([c.value], span(2, N)) * 14 + 6);
        row++;
      }
      for (const r of x.recs) {
        const c = fqReqCatById(r.cat), hex = fqReqCatHex(r.cat);
        const staged = !!(r.stages && r.stages.length), parts = [];
        const intro = { sg: null, zh: r.zh, en: r.en, et: r.enType };
        if (!staged || (L !== "en" && fqReqPlain(r.zh).length) || (L !== "zh" && fqReqPlain(r.en).length)) parts.push(intro);
        if (staged) fqReqRecRounds(r).forEach(sg => parts.push({ sg, zh: sg.zh, en: sg.en, et: sg.enType || "summary" }));
        if (!parts.length) parts.push(intro);
        if (exp.notes && r.note && L !== "en") parts[parts.length - 1].note = r.note;
        const r0 = row;
        parts.forEach((pt, pi) => {
          const zhL = L !== "en" ? fqReqPlain(pt.zh).concat(pt.note ? [`顾问备注：${pt.note}`] : []) : [];
          const enL = L !== "zh" ? fqReqPlain(pt.en) : [];
          const zc = L !== "en" ? fqReqChunk(zhL, cols[ci("zh") - 1].w, MAXL) : [[]];
          const ec = L !== "zh" ? fqReqChunk(enL, cols[ci("en") - 1].w, MAXL) : [[]];
          const n = Math.max(zc.length, ec.length), p0 = row, tagged = pi === 0 && enL.length;
          for (let idx = 0; idx < n; idx++) {
            let lines = 1;
            if (L !== "en") { const z = zc[idx] || []; setStyle(row, ci("zh")).value = z.join("\n"); lines = Math.max(lines, fqReqEstLines(z, cols[ci("zh") - 1].w)); }
            if (L !== "zh") {
              const eArr = ec[idx] || [], cell = setStyle(row, ci("en"));
              const tag = idx === 0 && tagged ? [{ text: (pt.et === "original" ? "Official wording" : "English summary") + "\n", font: { name: FONT, size: 8, color: { argb: pt.et === "original" ? "FF2E7D55" : "FF8E86A0" } } }] : [];
              cell.value = { richText: tag.concat([{ text: eArr.join("\n"), font: { name: "Calibri", size: 10, color: { argb: "FF3A3150" } } }]) };
              lines = Math.max(lines, fqReqEstLines(eArr, cols[ci("en") - 1].w) + (idx === 0 && tagged ? 1 : 0));
            }
            if (hasStg) setStyle(row, ci("stage"));
            ws.getRow(row).height = Math.min(409, Math.max(22, lines * 14 + 8));
            row++;
          }
          if (hasStg) {
            const sc = ws.getCell(p0, ci("stage"));
            if (pt.sg) {
              const h = fqReqRndHex(pt.sg);
              sc.value = { richText: [{ text: fqReqRndShort(pt.sg, en) + "\n", font: { name: FONT, size: 10, bold: true, color: { argb: "FF" + h } } }, { text: fqReqRndLabel(pt.sg, en), font: { name: FONT, size: 9, color: { argb: "FF5A5070" } } }] };
              fitRows(p0, row - 1, 1 + fqReqEstLines([fqReqRndLabel(pt.sg, en)], cols[ci("stage") - 1].w * 1.1));
              for (let rr = p0; rr < row; rr++) {
                const cc = ws.getCell(rr, ci("stage"));
                cc.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF" + fqReqTint(h, 0.09) } };
                cc.border = Object.assign({}, border, { left: { style: "thick", color: { argb: "FF" + h } } });
              }
            } else if (staged) {
              sc.value = en ? "Overview" : "总述 Overview";
              sc.font = { name: FONT, size: 9, color: { argb: "FF8E86A0" } };
            }
            if (row - 1 > p0) ws.mergeCells(p0, ci("stage"), row - 1, ci("stage"));
          }
        });
        const catCell = setStyle(r0, ci("cat"));
        catCell.value = { richText: [{ text: (en ? fqReqCatShortEn(c) : c.zh) + "\n", font: { name: FONT, size: 10, bold: true, color: { argb: "FF" + hex } } }, { text: en ? "" : fqReqCatShortEn(c), font: { name: "Times New Roman", size: 10, italic: true, color: { argb: "FF8E86A0" } } }] };
        catCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF" + fqReqTint(hex, 0.1) } };
        catCell.border = Object.assign({}, border, { left: { style: "thick", color: { argb: "FF" + hex } } });
        const pc = setStyle(r0, ci("prog"));
        pc.value = (r.prog || "") + (r.level === "ALL" ? (en ? "\nUG & PG" : "\n本科 / 研究生通用") : "");
        pc.font = { name: FONT, size: 9.5, color: { argb: "FF5A5070" } };
        if (exp.src) {
          const sc = setStyle(r0, ci("src"));
          sc.value = (r.src || []).join("\n") + (r.verified ? `\n${en ? "Verified" : "核实"} ${r.verified}` : "");
          sc.font = { name: "Calibri", size: 8.5, color: { argb: "FF6E36B5" } };
        }
        if (row - 1 > r0) {
          ws.mergeCells(r0, ci("cat"), row - 1, ci("cat"));
          ws.mergeCells(r0, ci("prog"), row - 1, ci("prog"));
          if (exp.src) ws.mergeCells(r0, ci("src"), row - 1, ci("src"));
        }
      }
      const end = row - 1;
      if (end >= start) {
        if (end > start) ws.mergeCells(start, 1, end, 1);
        const sc = ws.getCell(start, 1);
        sc.value = { richText: [{ text: s.abbr + "\n", font: { name: FONT, size: 13, bold: true, color: { argb: PLUM } } }].concat(en ? [] : [{ text: s.zh + "\n", font: { name: FONT, size: 10, bold: true, color: { argb: "FF241B33" } } }]).concat([{ text: s.en + "\n", font: { name: "Times New Roman", size: 10, italic: true, color: { argb: "FF5A5070" } } }, { text: en ? (s.city_en || "") : `${s.city_zh || ""} ${s.city_en || ""}`, font: { name: FONT, size: 9, color: { argb: "FF8E86A0" } } }]) };
        sc.alignment = { vertical: "top", wrapText: true };
        sc.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF6F2F9" } };
        for (let rr = start; rr <= end; rr++) ws.getCell(rr, 1).border = { bottom: { style: rr === end ? "medium" : "thin", color: { argb: rr === end ? "FFD2C8DC" : LINE } } };
        for (let cc = 2; cc <= N; cc++) ws.getCell(end, cc).border = Object.assign({}, ws.getCell(end, cc).border || {}, { bottom: { style: "medium", color: { argb: "FFD2C8DC" } } });
      }
      prog(0.3 + 0.5 * (model.indexOf(x) + 1) / Math.max(1, model.length));
    }
    if (sm) {
      const addTitle = (zh, enT, sub) => {
        row++; ws.mergeCells(row, 1, row, N); const c = ws.getCell(row, 1);
        c.value = { richText: [{ text: (en ? enT : zh) + "   ", font: { name: FONT, size: 13, bold: true, color: { argb: PLUM } } }, { text: sub, font: { name: "Times New Roman", size: 10, italic: true, color: { argb: "FF8E86A0" } } }] };
        c.alignment = { vertical: "bottom" }; c.border = { bottom: { style: "medium", color: { argb: "FF7A3FC0" } } };
        ws.getRow(row).height = 28; row++;
      };
      const schoolTxt = s => ({ richText: [{ text: s.abbr, font: { name: FONT, size: 10.5, bold: true, color: { argb: PLUM } } }].concat(en ? [] : [{ text: "\n" + s.zh, font: { name: FONT, size: 9.5, color: { argb: "FF5A5070" } } }]) });
      const schoolLines = s => fqReqEstLines([s.abbr], cols[0].w) + (en ? 0 : fqReqEstLines([s.zh], cols[0].w * 1.1));
      const put = (r, x1, x2, v, font, extra) => {
        if (x2 > x1) ws.mergeCells(r, x1, r, x2);
        const c = setStyle(r, x1, extra);
        c.value = v;
        if (font) c.font = Object.assign({ name: FONT, size: 10 }, font);
        for (let k = x1 + 1; k <= x2; k++) ws.getCell(r, k).border = border;
        return c;
      };
      if (exp.ieltsTbl) {
        addTitle("各校雅思要求汇总", "IELTS requirements", en ? "IELTS Academic · overall / minimum in each component" : "IELTS Academic · 总分 / 单项最低");
        const lay = N >= 6 ? { o: [4, 4], m: [5, 5], n: [6, N] } : N === 5 ? { o: [4, 4], m: [5, 5], n: null } : { o: [4, 4], m: null, n: null };
        headRow(row, [[1, 1, en ? "School" : "院校"], [2, 3, en ? "Programme" : "项目"], [lay.o[0], lay.o[1], lay.m ? (en ? "Overall" : "总分") : (en ? "Overall / each component" : "总分 / 单项")]].concat(lay.m ? [[lay.m[0], lay.m[1], lay.n ? (en ? "Each component" : "单项最低") : (en ? "Each component · note" : "单项最低 · 备注")]] : []).concat(lay.n ? [[lay.n[0], lay.n[1], en ? "Note" : "备注"]] : []));
        row++;
        for (const x of sm.ielts) {
          const r1 = row, rows = x.rows.length ? x.rows : [null];
          for (const iRow of rows) {
            if (!iRow) { put(row, 2, N, en ? "See English language requirements" : "见语言要求", { color: { argb: "FF8E86A0" }, italic: true }); ws.getRow(row).height = 22; row++; continue; }
            const note = en ? (iRow.nen || "") : (iRow.n || ""), comp = en ? (iRow.men || iRow.m) : iRow.m;
            put(row, 2, 3, en ? (iRow.pen || iRow.p) : iRow.p, { size: 10, color: { argb: "FF3A3150" } });
            if (lay.m) {
              put(row, lay.o[0], lay.o[1], iRow.o, { size: 11, bold: true, color: { argb: PLUM } }, { horizontal: "center" });
              put(row, lay.m[0], lay.m[1], lay.n || !note ? comp : `${comp}\n${note}`, { size: 10, color: { argb: "FF3A3150" } });
              if (lay.n) put(row, lay.n[0], lay.n[1], note, { size: 9.5, color: { argb: "FF8E86A0" } });
            } else put(row, lay.o[0], lay.o[1], `${en ? "Overall" : "总分"} ${iRow.o} · ${en ? "each" : "单项"} ${comp}${note ? "\n" + note : ""}`, { size: 10, color: { argb: "FF3A3150" } });
            const lines = Math.max(fqReqEstLines([en ? (iRow.pen || iRow.p) : iRow.p], span(2, 3)), lay.m ? fqReqEstLines([comp], span(lay.m[0], lay.m[1])) + (!lay.n && note ? 1 : 0) : 2, lay.n ? fqReqEstLines([note], span(lay.n[0], lay.n[1])) : 1);
            ws.getRow(row).height = Math.max(22, lines * 14 + 8); row++;
          }
          if (row - 1 > r1) ws.mergeCells(r1, 1, row - 1, 1);
          fitRows(r1, row - 1, schoolLines(x.s));
          const sc = setStyle(r1, 1); sc.value = schoolTxt(x.s); sc.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF6F2F9" } };
        }
      }
      if (exp.dlTbl) {
        addTitle("申请截止日期", "Application deadlines", en ? "earliest first" : "按日期先后排列");
        headRow(row, [[1, 1, en ? "School" : "院校"], [2, 2, en ? "Type" : "类型"], [3, 3, en ? "Deadline" : "截止日期"], [4, N, en ? "Note" : "说明"]]);
        row++;
        for (const x of sm.dl) {
          const r1 = row, rows = x.rows.length ? x.rows : [null];
          for (const d of rows) {
            if (!d) { put(row, 2, N, en ? "Not recorded" : "暂无记录", { color: { argb: "FF8E86A0" }, italic: true }); ws.getRow(row).height = 22; row++; continue; }
            put(row, 2, 2, fqReqDlKindText(d, en), { size: 9.5, bold: fqReqDlKinds(d).includes("pre"), color: { argb: fqReqDlKinds(d).includes("pre") ? "FF6E36B5" : "FF5A5070" } });
            put(row, 3, 3, fqReqFmtDate(d.d, en), d.d ? { size: 11, bold: true, color: { argb: "FFB8312B" } } : { size: 10, italic: true, color: { argb: "FF8E86A0" } });
            const note = en ? (d.pen || "") : (d.p || "");
            put(row, 4, N, note, { size: 9.5, color: { argb: "FF5A5070" } });
            ws.getRow(row).height = Math.max(22, fqReqEstLines([note], span(4, N)) * 14 + 8); row++;
          }
          if (row - 1 > r1) ws.mergeCells(r1, 1, row - 1, 1);
          fitRows(r1, row - 1, schoolLines(x.s));
          const sc = setStyle(r1, 1); sc.value = schoolTxt(x.s); sc.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF6F2F9" } };
        }
      }
    }
    row++;
    ws.mergeCells(row, 1, row, N); const fc = ws.getCell(row, 1);
    fc.value = en ? "Note: compiled from official conservatoire websites; requirements may change each cycle — confirm on the official website before applying." : "说明：" + b.disclaimer;
    fc.font = { name: FONT, size: 9, italic: true, color: { argb: "FF8E86A0" } }; fc.alignment = { wrapText: true, vertical: "top" }; ws.getRow(row).height = 30; row++;
    ws.mergeCells(row, 1, row, N); const cc = ws.getCell(row, 1);
    cc.value = [`${b.org} ${b.orgEn}`, b.address && `${en ? "Address" : "地址"} ${b.address}`, b.phone && `${en ? "Tel" : "电话"} ${b.phone}`, b.email && `${en ? "Email" : "邮箱"} ${b.email}`].filter(Boolean).join("　|　");
    cc.font = { name: FONT, size: 9, color: { argb: "FF5A5070" } }; ws.getRow(row).height = 20;
    ws.headerFooter.oddFooter = `&L${b.org}&R&P / &N`;
    prog(0.9, "正在打包 Excel 文件…");
    const buf = await wb.xlsx.writeBuffer();
    return new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }

  function fqReqStage() {
    let stEl = document.getElementById("fqreqExpStage");
    if (!stEl) {
      stEl = document.createElement("div");
      stEl.id = "fqreqExpStage";
      stEl.className = "fqreq-stage";
      stEl.setAttribute("aria-hidden", "true");
      stEl.style.cssText = "position:absolute;left:-12000px;top:0;width:1000px;pointer-events:none;";
      document.body.appendChild(stEl);
    }
    return stEl;
  }
  const fqReqH2cOpts = scale => ({ scale, backgroundColor: "#ffffff", logging: false, useCORS: false, ignoreElements: el => el.id === "app" || el.id === "modal" || el.id === "fqreqDlgRoot" });
  async function fqReqSettle(stEl) {
    try { await document.fonts.ready; } catch (err) {}
    if (stEl) {
      const imgs = [...stEl.querySelectorAll("img")];
      if (imgs.length) {
        await Promise.race([
          Promise.all(imgs.map(img => {
            img.loading = "eager";
            if (img.complete) return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
            return new Promise(res => {
              img.addEventListener("load", () => res(), { once: true });
              img.addEventListener("error", () => res(), { once: true });
            });
          })),
          new Promise(res => setTimeout(res, 2500))
        ]);
      }
    }
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  }
  async function fqReqBuildPng(model, M, sm, recsAll, prog) {
    await fqReqLoadVendor("h2c", () => window.html2canvas);
    const stEl = fqReqStage();
    stEl.innerHTML = fqReqLongSheetHTML(model, M, sm, recsAll);
    await fqReqSettle(stEl);
    const el = stEl.firstChild, h = Math.max(1, el.offsetHeight);
    const scale = Math.max(1, Math.min(2, 30000 / h));
    prog(0.4, "正在绘制长图…");
    const cv = await window.html2canvas(el, fqReqH2cOpts(scale));
    stEl.innerHTML = "";
    prog(0.85, "正在压缩 PNG…");
    if (scale < 1.4) Ae("内容较长，长图清晰度有所降低，建议同时导出 PDF。");
    return await new Promise((res, rej) => cv.toBlob(b => b ? res(b) : rej(new Error("blob")), "image/png"));
  }
  function fqReqPageHeadHTML(M) {
    return `<span class="s-bar2"></span><span>${a(M.title)}</span><span>${a(fqReqState.exp.student.trim() || M.sub)}</span>`;
  }
  async function fqReqBuildPdf(model, M, sm, recsAll, prog) {
    await Promise.all([fqReqLoadVendor("h2c", () => window.html2canvas), fqReqLoadVendor("pdf", () => window.jspdf && window.jspdf.jsPDF)]);
    const PW = 794, PH = 1123, FOOT = 46, stEl = fqReqStage(), b = fqReqState.brand;
    const atoms = fqReqSheetAtoms(model, M, sm, recsAll);
    stEl.innerHTML = `<div class="fqreq-sheet" style="width:${PW}px"><div id="fqmHead">${fqReqSheetHead(M)}</div><div class="s-ph" id="fqmPh">${fqReqPageHeadHTML(M)}</div><div class="s-body" id="fqmBody">${atoms.map(x => x.h).join("")}<div class="s-end"></div></div><div id="fqmFoot">${fqReqSheetFoot(M)}</div></div>`;
    await fqReqSettle(stEl);
    const kids = [...stEl.querySelector("#fqmBody").children], hs = [];
    for (let idx = 0; idx < atoms.length; idx++) hs.push(kids[idx + 1].offsetTop - kids[idx].offsetTop);
    const headH = stEl.querySelector("#fqmHead").offsetHeight, phH = stEl.querySelector("#fqmPh").offsetHeight, footH = stEl.querySelector("#fqmFoot").offsetHeight;
    const thH = {}, thAt = {};
    atoms.forEach((atom, idx) => { if (atom.thId) { thH[atom.thId] = hs[idx]; thAt[atom.thId] = atom.h; } });
    const pages = [{ ids: [], th: null }];
    let cap = PH - headH - FOOT - 16, used = 0;
    for (let idx = 0; idx < atoms.length; idx++) {
      let g = hs[idx], j = idx;
      while (atoms[j] && atoms[j].k && j + 1 < atoms.length) { j++; g += hs[j]; }
      if (used > 0 && used + (atoms[idx].k ? g : hs[idx]) > cap) {
        const th = atoms[idx].th || null;
        pages.push({ ids: [], th });
        cap = PH - phH - FOOT - 16;
        used = th ? thH[th] || 0 : 0;
      }
      pages[pages.length - 1].ids.push(idx);
      used += hs[idx];
    }
    if (used + footH > cap) pages.push({ ids: [], th: null });
    const n = pages.length, { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "pt", format: "a4", compress: true });
    for (let p = 0; p < n; p++) {
      const isLast = p === n - 1, pg = pages[p];
      stEl.innerHTML = `<div class="fqreq-sheet" style="width:${PW}px;height:${PH}px;overflow:hidden;position:relative">${p === 0 ? fqReqSheetHead(M) : `<div class="s-ph">${fqReqPageHeadHTML(M)}</div>`}<div class="s-body">${pg.th ? thAt[pg.th] : ""}${pg.ids.map(idx => atoms[idx].h).join("")}</div>${isLast ? fqReqSheetFoot(M) : ""}<div class="s-pf"><span>${a(b.org)} · ${a(b.orgEn)}</span><span>${p + 1} / ${n}</span></div></div>`;
      await fqReqSettle(stEl);
      const cv = await window.html2canvas(stEl.firstChild, fqReqH2cOpts(2));
      if (p > 0) pdf.addPage("a4", "portrait");
      pdf.addImage(cv.toDataURL("image/jpeg", 0.9), "JPEG", 0, 0, 595.28, 841.89, undefined, "FAST");
      prog(0.15 + 0.8 * (p + 1) / n, `正在生成第 ${p + 1} / ${n} 页…`);
    }
    stEl.innerHTML = "";
    pdf.setProperties({ title: M.title, creator: b.org });
    return pdf.output("blob");
  }

  /* ==================== Delegated Event Listeners (Zero Inline Handlers) ==================== */
  const fqReqSearchRepaint = fqReqDebounce(() => fqReqRepaint(), 150);

  if (typeof document !== "undefined") {
    document.addEventListener("click", ev => {
      const btn = ev.target.closest("[data-fqreq]");
      if (!btn) return;
      const act = btn.dataset.fqreq, val = btn.dataset.val, id = btn.dataset.id;
      const ui = fqReqState.ui, mode = fqReqState.mode, account = fqReqState.account;
      switch (act) {
        case "open-rail":
          document.body.classList.remove("nav-open");
          fqReqState.railOpen = true;
          fqReqRepaint();
          return;
        case "close-rail":
          fqReqState.railOpen = false;
          fqReqRepaint();
          return;
        case "toggle-rail-desktop":
          fqReqState.railCollapsed = !fqReqState.railCollapsed;
          fqReqRepaint();
          return;
        case "reload":
          fqReqLoadData(mode, account, ui.country, { force: true });
          fqReqRepaint();
          return;
        case "country":
          if (!val || val === ui.country) return;
          ui.country = val;
          ui.schoolsOff = [];
          fqReqSaveUI();
          fqReqLoadData(mode, account, val);
          fqReqRepaint();
          return;
        case "level":
          ui.level = val;
          fqReqSaveUI();
          fqReqRepaint();
          return;
        case "major":
          ui.major = val;
          if (window.innerWidth <= 1180) fqReqState.railOpen = false;
          fqReqSaveUI();
          fqReqRepaint();
          return;
        case "school-all": {
          const inCountryIds = fqReqAllSchools(mode).filter(s => s.country === ui.country).map(s => s.id);
          const anyOff = inCountryIds.some(sid => ui.schoolsOff.includes(sid));
          ui.schoolsOff = anyOff
            ? ui.schoolsOff.filter(sid => !inCountryIds.includes(sid))
            : [...new Set(ui.schoolsOff.concat(inCountryIds))];
          fqReqSaveUI();
          fqReqRepaint();
          return;
        }
        case "preset":
          ui.cats = val === "exam" ? ["audition", "portfolio"] : val === "acad" ? ["academic", "english"] : fqReqTax().cats.map(c => c.id);
          fqReqSaveUI();
          fqReqRepaint();
          return;
        case "rpreset":
          ui.rounds = val === "online" ? ["all", "pre", "rec", "online"] : val === "live" ? ["all", "pre", "live"] : FQREQ_ALL_RND.slice();
          fqReqSaveUI();
          fqReqRepaint();
          return;
        case "lang":
          ui.lang = val;
          fqReqSaveUI();
          fqReqRepaint();
          return;
        case "view":
          ui.view = val;
          fqReqSaveUI();
          fqReqRepaint();
          return;
        case "more":
          if (fqReqState.expanded.has(id)) fqReqState.expanded.delete(id);
          else fqReqState.expanded.add(id);
          fqReqRepaint();
          return;
        case "open-export":
          fqReqOpenExportDlg();
          return;
        case "open-data":
          fqReqOpenDataDlg();
          return;
        case "edit-school":
          fqReqOpenSchoolEditor(fqReqAllSchools("staff").find(s => s.id === id));
          return;
        case "add-rec":
          fqReqOpenRecEditor(null, id);
          return;
        case "edit-rec": {
          const recs = fqReqCountryRecords("staff", null, ui.country);
          fqReqOpenRecEditor(recs.find(r => r.id === id), btn.dataset.sid);
          return;
        }
        case "ask-school": {
          const perms = fqReqPerms(mode);
          if (!perms.canAskAI) return;
          const s = fqReqAllSchools(mode).find(x => x.id === id);
          if (!s) return;
          if (mode === "diy" && !fqReqIsSchoolOpen(mode, account, s)) return;
          const lv = fqReqLevelById(ui.level), mj = fqReqMajorById(ui.major) || { zh: ui.major };
          const prompt = `请结合院校要求库，帮我梳理 ${s.abbr}（${s.zh}）${lv.zh}${mj.zh} 方向的考试/曲目要求、语言分数线和关键截止日期注意事项。`;
          if (typeof window !== "undefined" && window.FQAI && typeof window.FQAI.open === "function") {
            window.FQAI.open({ prompt });
          } else {
            Ae("AI 助手尚未就绪，请稍后重试");
          }
          return;
        }
        case "verify-rec": {
          const perms = fqReqPerms(mode);
          if (!perms.canVerifyAI || !id) return;
          if (typeof window !== "undefined" && window.FQAI && typeof window.FQAI.open === "function") {
            window.FQAI.open({ recordId: id });
          } else {
            Ae("AI 助手尚未就绪，请稍后重试");
          }
          return;
        }
      }
    });

    document.addEventListener("change", ev => {
      const el = ev.target;
      if (el && el.id === "fqreqImportFile") { fqReqHandleImportFile(ev); return; }
      const act = el?.dataset?.fqreq;
      if (!act) return;
      const ui = fqReqState.ui, mode = fqReqState.mode, account = fqReqState.account;
      switch (act) {
        case "school-chk": {
          const off = new Set(ui.schoolsOff);
          if (el.checked) off.delete(el.dataset.val);
          else off.add(el.dataset.val);
          ui.schoolsOff = [...off];
          fqReqSaveUI();
          fqReqRepaint();
          return;
        }
        case "cat-chk": {
          const set = new Set(ui.cats);
          if (el.checked) set.add(el.dataset.val);
          else set.delete(el.dataset.val);
          ui.cats = fqReqTax().cats.map(c => c.id).filter(id => set.has(id));
          fqReqSaveUI();
          fqReqRepaint();
          return;
        }
        case "rnd-chk": {
          const set = new Set(ui.rounds);
          if (el.checked) set.add(el.dataset.val);
          else set.delete(el.dataset.val);
          ui.rounds = FQREQ_ALL_RND.filter(id => set.has(id));
          fqReqSaveUI();
          fqReqRepaint();
          return;
        }
        case "show-none":
          ui.showNone = el.checked;
          fqReqSaveUI();
          fqReqRepaint();
          return;
        case "exp-all":
          ui.expandAll = el.checked;
          fqReqSaveUI();
          fqReqRepaint();
          return;
        case "edit-toggle":
          if (!fqReqPerms(mode).canEdit) return;
          fqReqState.edit = el.checked;
          fqReqRepaint();
          return;
        case "sel-rec":
          if (!fqReqPerms(mode).canExport) return;
          if (el.checked) fqReqState.desel.delete(el.dataset.id);
          else fqReqState.desel.add(el.dataset.id);
          fqReqRepaint();
          return;
        case "sel-school": {
          if (!fqReqPerms(mode).canExport) return;
          const x = fqReqBuildView(mode, account).items.find(item => item.s.id === el.dataset.id);
          if (x) x.recs.forEach(r => el.checked ? fqReqState.desel.delete(r.id) : fqReqState.desel.add(r.id));
          fqReqRepaint();
          return;
        }
      }
    });

    document.addEventListener("input", ev => {
      if (ev.target && ev.target.id === "fqreqSearchInput") {
        fqReqState.ui.q = ev.target.value;
        fqReqSaveUI();
        fqReqSearchRepaint();
      }
    });

    document.addEventListener("keydown", ev => {
      const root = document.getElementById("fqreqRoot");
      if (!root) return;
      const mainModalOpen = !!document.getElementById("modal")?.innerHTML;
      if (mainModalOpen) return;
      if (ev.key === "Escape") {
        const dlg = document.getElementById("fqreqDlgRoot");
        if (dlg && dlg.firstChild) fqReqCloseDlg();
        else if (fqReqState.railOpen) { fqReqState.railOpen = false; fqReqRepaint(); }
      }
      if (ev.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
        const inp = document.getElementById("fqreqSearchInput");
        if (inp) { ev.preventDefault(); inp.focus(); }
      }
    });
  }
