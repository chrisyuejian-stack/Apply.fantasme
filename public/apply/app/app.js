!function () {
  "use strict";
  if ("undefined" != typeof window) {
    if (window.__fqapp) return;
    window.__fqapp = !0;
  }

  const fqStaticCdn = "undefined" != typeof document && /^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(document.documentElement?.dataset?.cdn || "") ? document.documentElement.dataset.cdn : "",
    fqCdnAsset = p => fqStaticCdn && /^\/(logo\.png|app\/diy-preview\.jpg|school-logos\/[a-z0-9_-]{1,64}\.(png|webp|jpg|jpeg))$/.test(p) ? fqStaticCdn + "/cdn-assets" + p : p,
    t = !0,
    e = fqCdnAsset("/logo.png"),
    s = fqCdnAsset("/app/diy-preview.jpg"),
    a = t => String(t ?? "").replace(/[&<>"']/g, t => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[t]),
    i = t => t + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    d = () => new Date().toISOString(),
    n = t => String(t).padStart(2, "0"),
    o = t => t.getFullYear() + "-" + n(t.getMonth() + 1) + "-" + n(t.getDate()),
    l = () => o(new Date()),
    r = t => {
      if (!t) return null;
      const [e, s, a] = String(t).slice(0, 10).split("-").map(Number);
      return new Date(e, s - 1, a);
    },
    c = (t, e) => {
      const s = r(t);
      return s ? (s.setDate(s.getDate() + e), o(s)) : "";
    },
    u = t => {
      const e = r(t);
      return e ? Math.round((e - r(l())) / 864e5) : null;
    },
    p = t => t ? String(t).slice(0, 10).replace(/-/g, ".") : "—",
    m = t => {
      if (!t) return "—";
      const e = new Date(t);
      return o(e).replace(/-/g, ".") + " " + n(e.getHours()) + ":" + n(e.getMinutes());
    },
    v = t => {
      const e = u(t);
      return null === e ? "" : 0 === e ? "今天" : e > 0 ? e + " 天后" : "已过 " + -e + " 天";
    },
    h = (t, e = 7) => {
      const s = u(t);
      return null === s ? "" : s < 0 ? "date-red" : s <= e ? "date-warn" : "";
    },
    b = (t, e) => t ? `<div class="${h(t, e)}">${p(t)}</div><div class="td-sub">${v(t)}</div>` : '<span class="muted2">—</span>',
    $ = (t, e) => String(t || "9999").localeCompare(String(e || "9999")),
    f = t => [...new Set(t)],
    g = t => {
      const e = parseFloat(t);
      return isNaN(e) ? null : e;
    };
  function y(t) {
    if (!t) return "";
    const e = String(t).split("\n");
    let s = "",
      i = !1;
    const d = t => a(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    for (const t of e) {
      const e = t.trimEnd();
      /^\s*[-•]\s+/.test(e) ? (i || (s += "<ul>", i = !0), s += "<li>" + d(e.replace(/^\s*[-•]\s+/, "")) + "</li>") : (i && (s += "</ul>", i = !1), /^#{1,4}\s+/.test(e) ? s += "<h4>" + d(e.replace(/^#{1,4}\s+/, "")) + "</h4>" : e.trim() && (s += "<p>" + d(e) + "</p>"));
    }
    return i && (s += "</ul>"), `<div class="md">${s}</div>`;
  }
  const k = {
      home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
      users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0 1 16 0v1"/>',
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
      check: '<path d="M20 6 9 17l-5-5"/>',
      checksq: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-6"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
      folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
      video: '<rect x="2" y="5" width="15" height="14" rx="2"/><path d="m17 10 5-3v10l-5-3"/>',
      music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
      alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
      clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
      arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
      back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
      external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/>',
      link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
      upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
      report: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
      logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
      send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
      flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
      more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      close: '<path d="M18 6 6 18M6 6l12 12"/>',
      award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
    },
    I = t => `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${k[t] || k.file}</svg>`;
  function w(t) {
    const e = String(t || "");
    return (e.match(/[A-Za-z0-9À-ÖØ-öø-ÿ]+(?:['’-][A-Za-z0-9À-ÖØ-öø-ÿ]+)*/g) || []).length + (e.match(/[㐀-鿿豈-﫿぀-ヿ가-힯]/g) || []).length;
  }
  const x = 5e3;
  function S(t) {
    const e = String(t || "").trim();
    return /^https?:\/\//i.test(e) ? e : "";
  }
  const j = "V1.2",
    A = {
      supervisor: {
        label: "申请主管",
        short: "主管"
      },
      advisor: {
        label: "申请顾问",
        short: "顾问"
      },
      writer: {
        label: "文书老师",
        short: "文书"
      },
      student: {
        label: "学生",
        short: "学生"
      }
    },
    q = {
      todo: ["待开始", ""],
      doing: ["进行中", "info"],
      review: ["待复核", "warn"],
      done: ["已完成", "ok"],
      na: ["不适用", ""]
    },
    O = {
      requirements: "要求核对",
      materials: "材料",
      submission: "申请提交",
      audition: "考试 / 录像",
      offer: "录取与后续",
      other: "其他"
    },
    C = {
      ucas_conservatoires: {
        label: "UCAS Conservatoires",
        shared: !0,
        note: "基础信息、Personal Statement、推荐信一次提交，覆盖所有 Conservatoire 志愿；录像仍在各校 Acceptd 等平台分别提交"
      },
      ucas_ug: {
        label: "UCAS Undergraduate",
        shared: !0,
        note: "基础信息、Personal Statement、推荐信一次提交，覆盖所有志愿（英国综合大学本科走这里）"
      },
      common_app: {
        label: "Common App",
        shared: !0,
        note: "主文书与基础信息共用；各校可能另有补充申请（美国综合大学本科走这里）"
      },
      school_portal: {
        label: "学校 / 学院自有申请系统",
        shared: !1,
        note: "每所学校单独提交，可自定义名称（如 Jacobs Supplemental Application）"
      },
      acceptd: {
        label: "Acceptd",
        shared: !1,
        media: !0,
        note: "预审录像、作品集与补充材料上传平台（按学校单独提交）"
      },
      slideroom: {
        label: "SlideRoom",
        shared: !1,
        media: !0,
        note: "作品集与媒体补充材料上传平台（按学校单独提交）"
      },
      embark: {
        label: "Embark",
        shared: !1,
        media: !0,
        note: "部分音乐学院预审与申请上传平台（按学校单独提交）"
      },
      decision_desk: {
        label: "DecisionDesk",
        shared: !1,
        media: !0,
        note: "部分院校预审录像与媒体评审平台（按学校单独提交）"
      },
      direct: {
        label: "邮件 / 纸质直申",
        shared: !1,
        note: "每所学校单独提交"
      },
      other: {
        label: "其他平台",
        shared: !1,
        note: "自定义名称"
      }
    },
    D = ["主申请", "大学申请", "音乐学院申请", "补充申请", "作品集 / 预审平台", "其他"],
    _ = {
      not_started: ["未开始", ""],
      in_progress: ["填写中", "info"],
      submitted: ["已提交", "blue"],
      received: ["学校已确认收到", "ok"]
    },
    L = {
      prescreen: {
        label: "预审录像",
        media: !0
      },
      recorded: {
        label: "录像考试",
        media: !0
      },
      portfolio: {
        label: "作品集",
        media: !0
      },
      live: {
        label: "现场考试",
        media: !1
      },
      online: {
        label: "线上考试 / 面试",
        media: !1
      },
      interview: {
        label: "面试",
        media: !1
      }
    },
    E = {
      preparing: ["准备中", "info"],
      submitted: ["已提交，等待结果", "blue"],
      passed: ["已通过", "ok"],
      not_passed: ["未通过", "err"],
      cancelled: ["已取消", ""]
    },
    T = {
      waiting: ["等待邀请 / 安排", ""],
      scheduled: ["已确定时间", "info"],
      done: ["已参加", "ok"],
      not_passed: ["未通过", "err"],
      cancelled: ["已取消", ""]
    },
    M = t => L[t]?.media ? E : T,
    N = t => ["passed", "not_passed", "done", "cancelled"].includes(t.status),
    B = {
      pending: ["待公布", ""],
      conditional: ["有条件录取", "info"],
      unconditional: ["无条件录取", "ok"],
      waitlist: ["候补", "warn"],
      rejected: ["未录取", "err"]
    },
    P = {
      pending: ["未决定", ""],
      accepted: ["已接受", "ok"],
      declined: ["已放弃", ""]
    },
    R = ["核对要求", "准备材料", "提交申请", "考试 / 面试", "录取结果", "最终决定"],
    F = {
      ps: {
        label: "Personal Statement",
        hint: "通过 UCAS / Common App 申请时，所有志愿共用一份"
      },
      supplemental: {
        label: "院校补充文书",
        hint: "某所学校另行要求的陈述、问答或 Programme Note"
      },
      artist_statement: {
        label: "Artist Statement / 作品说明",
        hint: "作品集或录像附带的说明"
      },
      cv: {
        label: "音乐简历 CV",
        hint: ""
      },
      scholarship: {
        label: "奖学金陈述",
        hint: ""
      },
      other: {
        label: "其他文书",
        hint: ""
      }
    },
    V = ["drafting", "advisor_review", "supervisor_review", "student_review", "final"],
    U = {
      drafting: ["撰写中", ""],
      revising: ["修改中", "err"],
      advisor_review: ["顾问审核", "warn"],
      supervisor_review: ["主管定稿", "warn"],
      student_review: ["学生确认", "blue"],
      final: ["已定稿", "ok"]
    },
    z = {
      drafting: "撰写",
      advisor_review: "顾问审核",
      supervisor_review: "主管定稿",
      student_review: "学生确认",
      final: "定稿"
    },
    H = {
      video: "录像",
      audio: "音频",
      portfolio: "作品集",
      score: "乐谱",
      repertoire_list: "曲目单",
      transcript: "成绩单 / 学历",
      language: "语言成绩",
      passport: "身份证件",
      cv: "简历",
      certificate: "证书 / 获奖",
      receipt: "回执 / 凭证",
      other: "其他"
    },
    G = {
      collecting: ["收集中", ""],
      review: ["待审核", "warn"],
      changes: ["需重做", "err"],
      approved: ["已确认可用", "ok"]
    },
    J = {
      selected: ["已选定", ""],
      practicing: ["练习中", "info"],
      ready: ["可录制 / 可演奏", "warn"],
      recorded: ["已录制", "ok"]
    },
    Y = {
      not_invited: ["未邀请", ""],
      invited: ["已邀请", "info"],
      submitted: ["已提交", "ok"]
    },
    K = {
      student: "每个学生一次",
      submission: "每个提交平台一次（共用平台只生成一次）",
      application: "每所院校一次"
    },
    Z = {
      all: "所有申请",
      media: "有录像 / 作品集轮次",
      live: "有现场 / 线上考试",
      shared: "走 UCAS / Common App 等共用平台"
    },
    W = {
      "": "无",
      "submission:submitted": "完成后可标记“该平台已提交”",
      "submission:received": "完成后可标记“学校已确认收到”",
      "round:submitted": "完成后可标记“录像 / 作品已提交”"
    },
    X = (t, e) => t[e] && (Array.isArray(t[e]) ? t[e][0] : t[e].label || t[e]) || e || "—",
    Q = (t, e, s = "") => {
      const i = t[e],
        d = Array.isArray(i) ? i : [X(t, e), ""];
      return `<span class="pill ${d[1] || ""} ${s}">${a(d[0])}</span>`;
    },
    tt = ["users", "students", "applications", "submissions", "rounds", "tasks", "documents", "versions", "reviews", "materials", "repertoire", "recommenders", "refRequests", "activity", "templates", "boardTasks", "feeBills"],
    et = "fq2:",
    st = {
      data: {},
      reqdb: null,
      load() {
        let t = !1;
        try {
          t = !!localStorage.getItem(et + "meta");
        } catch (t) {}
        if (t) {
          for (const t of tt) try {
            this.data[t] = JSON.parse(localStorage.getItem(et + t) || "[]");
          } catch (e) {
            this.data[t] = [];
          }
          try {
            const t = localStorage.getItem(et + "reqdb");
            this.reqdb = t ? JSON.parse(t) : null;
          } catch (t) {
            this.reqdb = null;
          }
        } else this.reset();
      },
      reset() {
        const t = ht();
        for (const e of tt) this.data[e] = t[e] || [];
        this.reqdb = null, this.persistAll();
        try {
          localStorage.removeItem(et + "reqdb");
        } catch (t) {}
      },
      clear() {
        for (const t of tt) this.data[t] = "templates" === t ? ht().templates : "users" === t ? this.data.users.filter(t => "supervisor" === t.role) : [];
        this.persistAll();
      },
      persistAll() {
        for (const t of tt) this.persist(t);
        try {
          localStorage.setItem(et + "meta", JSON.stringify({
            version: 1,
            savedAt: d()
          }));
        } catch (t) {}
      },
      persist(t) {
        try {
          localStorage.setItem(et + t, JSON.stringify(this.data[t]));
        } catch (t) {
          Ae("浏览器存储写入失败：" + t.message, {
            error: !0
          });
        }
      },
      all(t) {
        return this.data[t] || [];
      },
      get(t, e) {
        return e && (this.data[t] || []).find(t => t.id === e) || null;
      },
      where(t, e) {
        return (this.data[t] || []).filter(e);
      },
      put(t, e) {
        const s = this.data[t] || (this.data[t] = []),
          a = d();
        e.id || (e.id = i(t.slice(0, 3)));
        const n = s.findIndex(t => t.id === e.id);
        return n >= 0 ? (e.updatedAt = a, s[n] = e) : (e.createdAt = e.createdAt || a, e.updatedAt = a, s.push(e)), this.persist(t), e;
      },
      patch(t, e, s) {
        const a = this.get(t, e);
        return a ? this.put(t, Object.assign(a, s)) : null;
      },
      remove(t, e) {
        this.data[t] = (this.data[t] || []).filter(t => t.id !== e), this.persist(t);
      },
      setReqDB(t) {
        this.reqdb = t;
        try {
          localStorage.setItem(et + "reqdb", JSON.stringify(t));
        } catch (t) {
          Ae("院校库过大，无法保存在浏览器：" + t.message, {
            error: !0
          });
        }
      },
      exportAll() {
        const t = {
          format: "fq-admissions",
          version: 1,
          exportedAt: d()
        };
        for (const e of tt) t[e] = this.data[e];
        return this.reqdb && (t.reqdb = this.reqdb), t;
      },
      importAll(t) {
        if (!t || "fq-admissions" !== t.format) throw new Error("不是本系统导出的备份文件。");
        for (const e of tt) this.data[e] = Array.isArray(t[e]) ? t[e] : [];
        this.persistAll(), t.reqdb && this.setReqDB(t.reqdb);
      }
    };
  let at = null;
  try {
    at = JSON.parse(document.getElementById("reqdb").textContent);
  } catch (t) {
    at = {
      taxonomy: {
        majors: [],
        levels: [],
        countries: [],
        cats: [],
        stages: []
      },
      schools: [],
      records: []
    };
  }
  const it = () => st.reqdb || at,
    dt = t => it().schools.find(e => e.id === t) || null,
    nt = t => it().taxonomy.majors.find(e => e.id === t) || null,
    ot = t => nt(t)?.zh || t || "—",
    lt = t => it().taxonomy.cats.find(e => e.id === t)?.zh || t,
    rt = t => Array.isArray(t) ? t.map(e => it().taxonomy.stages.find(s => s.id === e)?.zh || e).join(" / ") : it().taxonomy.stages.find(e => e.id === t)?.zh || t;
  function ct(t, e) {
    if (!t || !t.length) return !0;
    const s = nt(e);
    return t.some(t => "*" === t || t === e || "@" === t[0] && s && (s.group === t.slice(1) || s.sub === t.slice(1)));
  }
  const ut = (t, e) => !t || "ALL" === t || t === e;
  function fqDeadlineKinds(t) {
    const e = Array.isArray(t?.k) ? t.k.filter(Boolean).map(String) : t?.k ? [String(t.k)] : [];
    return e.length ? e : ["app"];
  }
  function fqMajorMatchScore(t, e) {
    if (!e) return 0;
    const s = Array.isArray(t) && t.length ? t : ["*"];
    if (!e) return 0;
    const a = nt(e);
    let i = -1;
    for (const t of s) {
      const s = t === e ? 3 : a?.sub && t === "@" + a.sub ? 2 : a?.group && t === "@" + a.group ? 1 : "*" === t ? 0 : -1;
      i = Math.max(i, s);
    }
    return i;
  }
  function fqFilterSpecificDeadlines(t, e, s) {
    const a = (t || []).filter(t => ut(t.lv, e) && ct(t.mj, s));
    if (!a.length) return [];
    const i = t => {
        const a = fqMajorMatchScore(t.mj, s);
        return a < 0 ? -1 : 2 * a + (e && t.lv === e ? 1 : 0);
      },
      d = {},
      n = {};
    for (const t of a) {
      const e = i(t);
      if (e < 0) continue;
      const s = /^\d{4}-\d{2}-\d{2}/.test(String(t.d || ""));
      for (const a of fqDeadlineKinds(t)) n[a] = Math.max(n[a] ?? -1, e), s && (d[a] = Math.max(d[a] ?? -1, e));
    }
    return a.filter(t => {
      const e = i(t);
      if (e < 0) return !1;
      const s = /^\d{4}-\d{2}-\d{2}/.test(String(t.d || ""));
      return fqDeadlineKinds(t).some(t => {
        const a = d[t] ?? -1;
        return s ? e >= a : a < 0 ? e >= (n[t] ?? -1) : e > a;
      });
    });
  }
  function fqPickBestDeadline(t, e = ["app"], s = "", a = "") {
    const i = (t || []).filter(t => /^\d{4}-\d{2}-\d{2}/.test(String(t?.d || "")) && fqDeadlineKinds(t).some(t => e.includes(t)));
    if (!i.length) return null;
    const d = String(a || ""),
      n = /artist\s*diploma|opera\s*studies|演奏家文凭|艺术家文凭|歌剧研究|\bdma\b|\bphd\b|博士/i,
      o = n.test(d) ? i : i.filter(t => !n.test(`${t.p || ""} ${t.pen || ""}`)),
      r = (o.length ? o : i).slice().sort((t, e) => String(t.d).localeCompare(String(e.d))),
      c = s || ("function" == typeof l ? l() : "");
    if (c) {
      const t = r.filter(t => String(t.d).slice(0, 10) >= c);
      if (t.length) return t[0];
    }
    return r[r.length - 1] || r[0];
  }
  function fqSchoolNotOfferedReason(t, e, s) {
    const a = fqSchoolObj(t);
    if (!a || !s) return "";
    const i = String(e || "PG").toUpperCase();
    if (Array.isArray(a.offers?.[i]) && a.offers[i].includes(s)) return "";
    if (Array.isArray(a.related?.[i]) && a.related[i].includes(s)) return "";
    if (Array.isArray(a.pending?.[i]) && a.pending[i].includes(s)) return "";
    const d = a.notOffered || {},
      n = Object.keys(d).find(t => {
        const [e, a] = String(t).split(":");
        return ("ALL" === e || e === i) && (a === s || Boolean(a && "@" === a[0] && ct([a], s)));
      });
    if (n) return String(d[n] || "该校本学位层次未开设该专业方向");
    const o = (a.programmeCoverage || []).find(t => ("ALL" === t.level || t.level === i) && t.major === s)?.reason || "";
    return Array.isArray(a.none?.[i]) && a.none[i].includes(s) ? o || "该校本学位层次未开设该专业方向" : Array.isArray(a.offers?.[i]) && a.offers[i].length ? o || "该校本学位层次未开设该专业方向" : "";
  }
  function fqStripNegatedPlatforms(t) {
    return String(t || "").replace(/(?:非|不走|不通过|不接受|不使用|无需|not\s+(?:on|via|using)|non[-\s]*)\s*(?:ucas(?:\s*conservatoires|\s*undergraduate)?|common\s*app(?:lication)?|acceptd|slideroom|embark|decision\s*desk)/gi, " ");
  }
  function fqDetectSchoolChannels(t, e = "") {
    const s = fqSchoolObj(t),
      a = String(e || "").toUpperCase(),
      i = s ? fqResolveSchoolPortals(s, a).filter(t => "web" !== t.id) : [],
      d = String(s?.system || ""),
      n = fqStripNegatedPlatforms(d);
    let o = n;
    if (a && /[；;\n]/.test(n)) {
      const t = n.split(/[；;\n]+/).map(t => t.trim()).filter(Boolean),
        e = "PG" === a ? /研究生|硕士|\bPG\b|\bMaster|\bMM\b|\bMMus\b|\bMA\b/i : /本科|\bUG\b|\bBMus\b|\bBM\b|\bBA\b/i,
        s = "PG" === a ? /本科|\bUG\b/i : /研究生|硕士|\bPG\b/i,
        i = t.find(t => e.test(t)) || t.find(t => !s.test(t));
      i && (o = i);
    }
    const l = i.find(t => "primary" === t.role && !C[t.platform]?.media);
    let r = l?.platform || "";
    r || (r = /ucas\s*conserv/i.test(o) ? "ucas_conservatoires" : /ucas/i.test(o) ? "ucas_ug" : /common\s*app/i.test(o) ? "common_app" : "school_portal");
    "PG" === a && ("ucas_ug" === r || "common_app" === r) && (r = "school_portal");
    const c = [],
      u = new Set();
    for (const t of i) if (("media" === t.role || C[t.platform]?.media) && C[t.platform]?.media && !u.has(t.platform)) u.add(t.platform), c.push({
      platform: t.platform,
      label: t.label || C[t.platform]?.label || t.platform,
      url: t.url || ""
    });
    for (const [t, e, s] of [["acceptd", /acceptd/i, "Acceptd"], ["slideroom", /slideroom/i, "SlideRoom"], ["embark", /embark/i, "Embark"], ["decision_desk", /decision\s*desk/i, "DecisionDesk"]]) e.test(n) && !u.has(t) && (u.add(t), c.push({
      platform: t,
      label: s,
      url: ""
    }));
    const p = C[r]?.shared ? C[r].label : l?.label && "学校官网" !== l.label && !C[r]?.shared ? l.label : d || (s?.en ? `${s.en} 网申系统` : "学校自有申请系统");
    return {
      primaryPlatform: r,
      primaryName: p,
      isShared: !!C[r]?.shared,
      mediaPortals: c
    };
  }
  const FQ_PORTFOLIO_MAJORS = new Set(["composition", "filmscoring", "songwriting", "production", "musictech"]),
    FQ_ACADEMIC_MAJORS = new Set(["musicbiz", "musicology", "musiced"]);
  function fqMajorTaskProfile(t, e = [], s = null, a = "") {
    const i = String(t || ""),
      d = FQ_ACADEMIC_MAJORS.has(i) ? "academic" : FQ_PORTFOLIO_MAJORS.has(i) ? "portfolio" : "performance",
      n = Array.isArray(e) ? e : [],
      o = n.filter(t => "audition" === t.cat || "portfolio" === t.cat),
      l = o.filter(t => "audition" === t.cat),
      r = l.filter(t => !(t.majors || []).includes("*")),
      c = l.map(t => [t.zh, t.en, ...(t.stages || []).map(t => `${t.t || ""} ${t.zh || ""} ${t.en || ""}`)].join(" ")).join(" "),
      u = r.map(t => [t.zh, t.en, ...(t.stages || []).map(t => `${t.t || ""} ${t.zh || ""} ${t.en || ""}`)].join(" ")).join(" "),
      p = o.flatMap(t => (t.stages || []).flatMap(t => Array.isArray(t.k) ? t.k : t.k ? [t.k] : [])),
      m = o.length > 0 && o.every(t => "portfolio" !== t.cat && /不考试|无需试音|不设试音|无试音|免试音|不设专业考试|no\s+audition/i.test(`${t.zh || ""} ${t.en || ""}`)),
      v = l.length > 0 && l.every(t => /免预审|无预审|无需预审|不设预审|no\s+pre-?screen/i.test(`${t.zh || ""} ${t.en || ""}`)),
      h = s ? mt({
        schoolId: "string" == typeof s ? s : s.id,
        level: a,
        majorId: i
      }) : [],
      b = h.some(t => t.d && fqDeadlineKinds(t).some(t => "pre" === t || "rec" === t)),
      g = p.some(t => "pre" === t || "rec" === t),
      f = !v && /预审|初筛|初试录像|录像初筛|(?:提交|上传).{0,10}(?:录像|视频)|pre-?screen|recorded\s+audition|video\s+audition/i.test("performance" === d ? c : u),
      k = "portfolio" === d || n.some(t => "portfolio" === t.cat) || "musiced" === i && /作品集|教学视频|portfolio/i.test(c),
      w = !m && ("performance" === d || "musiced" === i && l.some(t => !/不考试|无需试音/i.test(t.zh || "")) && /曲目|演奏|演唱|repertoire|audition/i.test(c) || r.some(t => /曲目|演奏|演唱|视奏|repertoire/i.test(`${t.zh || ""} ${t.en || ""}`))),
      y = !m && !v && "academic" !== d && ("portfolio" !== d ? o.length ? g || f || b : "performance" === d : r.length > 0 && (g || f)),
      x = !m && (p.some(t => ["final", "live", "audition", "online"].includes(t)) || /现场|线下|复试|终试|线上面试|live\s+audition|online\s+audition/i.test("performance" === d ? c : u) || !o.length && "performance" === d),
      S = p.some(t => "int" === t || "interview" === t) || ("academic" === d || "portfolio" === d) && /面试|interview|kira|口试/i.test(c || n.map(t => t.zh || "").join(" ")),
      I = [];
    return k && I.push("portfolio"), y && I.push("prescreen"), x && I.push(/线上面试|线上考试|online\s+audition/i.test(c) && !/现场|live\s+audition/i.test(c) ? "online" : "live"), S && !I.includes("live") && !I.includes("online") && I.push("interview"), {
      kind: d,
      noAudition: m,
      hasPortfolio: k,
      needsRepertoire: w,
      hasPrescreenVideo: y,
      hasLiveOrOnline: x,
      hasInterview: S,
      suggestedRounds: I
    };
  }
  function pt(t) {
    return t.schoolId ? it().records.filter(e => e.school === t.schoolId && ut(e.level, t.level) && ct(e.majors, t.majorId)).sort((t, e) => (t.order || 0) - (e.order || 0)) : [];
  }
  function mt(t) {
    const e = dt(t.schoolId);
    return e ? fqFilterSpecificDeadlines(e.deadlines || [], t.level, t.majorId) : [];
  }
  function vt(t, e = "") {
    const s = dt(t);
    if (!s) return "";
    const a = fqDetectSchoolChannels(s, e);
    if (a.mediaPortals.length) return a.mediaPortals[0].label;
    const i = fqStripNegatedPlatforms(s.system || "");
    return /youtube|vimeo/i.test(i) ? "YouTube / Vimeo 链接" : "";
  }
  const FQ_DEFAULT_PLATFORMS = [{
      id: "ucas_conservatoires",
      label: "UCAS Conservatoires",
      short: "UCAS 音乐学院",
      url: "https://www.ucas.com/conservatoires",
      shared: !0,
      kind: "primary",
      note: "英国音乐学院统一申请平台（RCM / RAM / GSMD / RNCM / RCS 等）"
    }, {
      id: "ucas_ug",
      label: "UCAS Undergraduate",
      short: "UCAS 本科",
      url: "https://www.ucas.com",
      shared: !0,
      kind: "primary",
      note: "英国综合大学本科统一申请平台"
    }, {
      id: "common_app",
      label: "Common App",
      short: "Common App",
      url: "https://apply.commonapp.org",
      shared: !0,
      kind: "primary",
      note: "美国综合大学及附属音乐学院主申请平台"
    }, {
      id: "acceptd",
      label: "Acceptd",
      short: "Acceptd 预审",
      url: "https://app.getacceptd.com",
      shared: !1,
      kind: "media",
      note: "欧美音乐学院预审视频、作品集与补充申请常用上传平台"
    }, {
      id: "slideroom",
      label: "SlideRoom",
      short: "SlideRoom 作品集",
      url: "https://www.slideroom.com",
      shared: !1,
      kind: "media",
      note: "艺术与音乐作品集上传平台"
    }, {
      id: "embark",
      label: "Embark",
      short: "Embark",
      url: "https://app.embark.com",
      shared: !1,
      kind: "media",
      note: "院校预审与面试申请系统"
    }, {
      id: "decision_desk",
      label: "DecisionDesk",
      short: "DecisionDesk",
      url: "https://www.decisiondesk.com",
      shared: !1,
      kind: "media",
      note: "部分院校预审录像与媒体评审平台"
    }, {
      id: "school_portal",
      label: "学校自有申请系统",
      short: "学校网申",
      url: "",
      shared: !1,
      kind: "primary",
      note: "各音乐学院官方独立网申系统"
    }, {
      id: "direct",
      label: "邮件 / 直申",
      short: "直申",
      url: "",
      shared: !1,
      kind: "primary",
      note: "按学校官网指引邮件或表格直申"
    }, {
      id: "other",
      label: "其他平台",
      short: "其他",
      url: "",
      shared: !1,
      kind: "info",
      note: "其他补充申请或状态追踪入口"
    }],
    FQ_PORTAL_ROLES = {
      primary: {
        label: "主网申",
        cls: "primary",
        order: 0
      },
      media: {
        label: "预审 / 作品集",
        cls: "media",
        order: 1
      },
      status: {
        label: "状态追踪",
        cls: "status",
        order: 2
      },
      info: {
        label: "官网 / 简章",
        cls: "info",
        order: 3
      }
    };
  function fqValidHttpUrl(t) {
    const e = String(t || "").trim();
    if (!e || e.length > 500) return "";
    try {
      const t = new URL(e);
      return "https:" === t.protocol || "http:" === t.protocol ? e : "";
    } catch (t) {
      return "";
    }
  }
  function fqPlatformRoleOf(t) {
    return "media" === t ? "media" : "status" === t ? "status" : "info" === t || "other" === t ? "info" : "primary";
  }
  function fqAllPlatforms() {
    const t = Array.isArray(it()?.taxonomy?.platforms) ? it().taxonomy.platforms : [],
      e = new Map();
    for (const t of FQ_DEFAULT_PLATFORMS) e.set(t.id, Object.assign({}, t, {
      defaultRole: fqPlatformRoleOf(t.kind)
    }));
    for (const s of t) {
      if (!s || !s.id) continue;
      const t = e.get(s.id) || {},
        a = String(s.label || s.name || t.label || s.id).trim(),
        i = String(s.short || t.short || s.zh || s.name || a).trim(),
        d = String(s.note || s.hint || s.zh || t.note || "").trim(),
        n = s.kind || t.kind || "primary";
      e.set(s.id, Object.assign({}, t, s, {
        label: a,
        short: i,
        note: d,
        defaultRole: fqPlatformRoleOf(n),
        shared: void 0 !== s.shared ? !!s.shared : "shared" === n || !!t.shared,
        url: fqValidHttpUrl(s.url) || t.url || ""
      }));
    }
    return [...e.values()];
  }
  function fqPlatformInfo(t) {
    return fqAllPlatforms().find(e => e.id === t) || null;
  }
  function fqSafeLogoUrl(t) {
    const e = String(t || "").trim();
    return /^\/school-logos\/[a-z0-9_-]{1,64}\.(png|webp|jpg|jpeg)$/.test(e) || /^\/api\/reqdb\/logo\/logos\/[A-Za-z0-9_-]{1,64}\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(png|webp|jpg)$/.test(e) ? e : "";
  }
  function fqSafeLogoBg(t) {
    const e = String(t || "").trim();
    return /^#[0-9A-Fa-f]{3}([0-9A-Fa-f]{3})?$/.test(e) ? e : "";
  }
  function fqSchoolObj(t) {
    return !t ? null : "string" == typeof t ? dt(t) : t.schoolId && !t.portals && !t.logo ? dt(t.schoolId) || t : t;
  }
  function fqSchoolLogo(t, e = 40, s = "") {
    const i = fqSchoolObj(t),
      d = fqSafeLogoUrl(i?.logo || t?.logo),
      c = d && d.startsWith("/school-logos/") && "undefined" != typeof document && /^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(document.documentElement?.dataset?.cdn || "") ? document.documentElement.dataset.cdn + "/cdn-assets" + d : d,
      n = fqSafeLogoBg(i?.logoBg || t?.logoBg),
      o = String(i?.abbr || t?.abbr || (t?.schoolId ? dt(t.schoolId)?.abbr : "") || t?.schoolName || t?.name || i?.en || "SCH").trim().slice(0, 6) || "SCH",
      l = String(i?.zh || i?.en || t?.name || t?.schoolName || o),
      r = o.length > 4 ? " long" : "";
    return `<span class="fq-sch-logo fq-sch-logo-${Number(e) || 40}${s ? " " + a(s) : ""}"${n ? ` style="background:${a(n)}"` : ""} title="${a(l)}">${d ? `<img class="fq-sch-logo-img" src="${a(c)}"${c !== d ? ` data-fallback="${a(d)}"` : ""} alt="${a(l)}" loading="lazy"><span class="fq-sch-logo-fb${r}" hidden>${a(o)}</span>` : `<span class="fq-sch-logo-fb${r}">${a(o)}</span>`}</span>`;
  }
  function fqResolveSchoolPortals(t, e = "") {
    const s = fqSchoolObj(t);
    if (!s || !1 === s.open) return [];
    const a = Array.isArray(s.portals) ? s.portals : [],
      i = a.filter(t => {
        if (!t || !S(t.url)) return !1;
        if (!e || !Array.isArray(t.levels) || !t.levels.length) return !0;
        return t.levels.includes("ALL") || t.levels.includes(e);
      }).map((t, e) => ({
        id: t.id || "p-" + e,
        platform: t.platform || "school_portal",
        label: String(t.label || fqPlatformInfo(t.platform)?.label || "申请入口").trim(),
        role: FQ_PORTAL_ROLES[t.role] ? t.role : "primary",
        levels: Array.isArray(t.levels) && t.levels.length ? t.levels : ["UG", "PG"],
        url: S(t.url),
        code: String(t.code || "").trim(),
        note: String(t.note || "").trim()
      }));
    if (!i.length && S(s.web)) i.push({
      id: "web",
      platform: "school_portal",
      label: "学校官网",
      role: "info",
      levels: ["UG", "PG"],
      url: S(s.web),
      code: "",
      note: ""
    });
    return i.sort((t, e) => (FQ_PORTAL_ROLES[t.role]?.order ?? 9) - (FQ_PORTAL_ROLES[e.role]?.order ?? 9));
  }
  function fqResolveSubmissionUrl(t, e) {
    const s = S(t?.portalUrl);
    if (s) return s;
    const a = e?.schoolId ? dt(e.schoolId) : null;
    if (a && !1 !== a.open) {
      const s = fqResolveSchoolPortals(a, e?.level || ""),
        i = s.find(e => e.platform === t?.platform);
      if (i) return i.url;
      const d = fqResolveSchoolPortals(a, ""),
        n = d.find(e => e.platform === t?.platform);
      if (n) return n.url;
      if ("school_portal" === t?.platform) {
        const t = s.find(t => "primary" === t.role) || s[0];
        if (t) return t.url;
      }
      if (S(a.web) && (!t?.platform || "school_portal" === t.platform || "direct" === t.platform)) return S(a.web);
    }
    return S(fqPlatformInfo(t?.platform)?.url) || "";
  }
  function fqPortalStripHtml(t, e = "", s = {}) {
    const i = fqResolveSchoolPortals(t, e);
    if (!i.length) return "";
    const d = Number(s.max) || 4,
      n = i.slice(0, d),
      o = !!s.disabled,
      l = !1 !== s.showCodes,
      r = n.map(t => {
        const e = FQ_PORTAL_ROLES[t.role] || FQ_PORTAL_ROLES.primary,
          s = t.label.length > 18 ? t.label.slice(0, 17) + "…" : t.label;
        return o ? `<span class="fq-portal-btn ${e.cls} is-disabled" title="${a(t.note || t.label)}">${a(s)} ${I("external")}</span>` : `<a class="fq-portal-btn ${e.cls}" href="${a(t.url)}" target="_blank" rel="noopener noreferrer" title="${a(t.note || t.label)}">${a(s)} ${I("external")}</a>`;
      }).join(""),
      c = l ? n.filter(t => t.code).map(t => `<button type="button" class="fq-code-chip" data-act="fq-copy-code" data-code="${a(t.code)}" title="点击复制院校代码 / 送分码" ${o ? "disabled" : ""}>代码 <b>${a(t.code)}</b> ${I("copy")}</button>`).join("") : "";
    return `<div class="fq-portal-strip">${r}${c}</div>`;
  }
  function fqPortalCardsHtml(t, e = "") {
    const s = fqResolveSchoolPortals(t, e);
    if (!s.length) return "";
    return `<div class="card"><div class="row between" style="flex-wrap:wrap;gap:6px"><b class="small" style="color:var(--accent)">申请平台一键直达（${s.length}）</b><span class="tiny muted2">均在新标签页打开官方网申 / 预审上传入口</span></div><div class="fq-portal-cards">${s.map(t => {
      const e = FQ_PORTAL_ROLES[t.role] || FQ_PORTAL_ROLES.primary,
        s = fqPlatformInfo(t.platform)?.label || t.platform;
      return `<div class="fq-portal-card ${e.cls}"><div class="fq-portal-card-head"><span class="fq-portal-role ${e.cls}">${a(e.label)}</span><span class="tiny muted2">${a(s)}</span></div><div class="fq-portal-card-title">${a(t.label)}</div>${t.note ? `<div class="fq-portal-card-meta">${a(t.note)}</div>` : ""}<div class="fq-portal-card-foot">${t.code ? `<button type="button" class="fq-code-chip" data-act="fq-copy-code" data-code="${a(t.code)}" title="点击复制院校代码">代码 <b>${a(t.code)}</b> ${I("copy")}</button>` : "<span></span>"}<a class="fq-portal-btn ${e.cls}" href="${a(t.url)}" target="_blank" rel="noopener noreferrer">进入平台 ${I("external")}</a></div></div>`;
    }).join("")}</div></div>`;
  }
  function fqMediaPortalsHtml(t, e = "") {
    const s = fqResolveSchoolPortals(t, e).filter(t => "media" === t.role || ["acceptd", "slideroom", "decision_desk"].includes(t.platform));
    if (!s.length) return "";
    return `<div class="fq-media-bar"><div class="small"><b style="color:#5B21B6">🎬 预审录像 / 作品集上传入口</b><span class="muted" style="margin-left:8px">${a(s.map(t => t.note || t.label).filter(Boolean).slice(0, 1)[0] || "点击右侧直达本校预审视频与作品集提交平台")}</span></div><div class="row" style="gap:6px;flex-wrap:wrap">${s.map(t => `<a class="fq-portal-btn media" href="${a(t.url)}" target="_blank" rel="noopener noreferrer">${a(t.label)} ${I("external")}</a>`).join("")}</div></div>`;
  }
  function fqGlobalPlatformsBarHtml(t = {}) {
    const e = fqAllPlatforms().filter(t => S(t.url));
    if (!e.length) return "";
    const s = t.title || "常用申请平台直达";
    return `<div class="fq-global-plats"><span class="fq-global-plats-hd">${I("external")} ${a(s)}</span>${e.map(t => `<a class="fq-global-plat-chip" href="${a(S(t.url))}" target="_blank" rel="noopener noreferrer" title="${a(t.note || t.label)}">${a(t.short || t.label)} ${I("external")}</a>`).join("")}</div>`;
  }
  if ("undefined" != typeof document) document.addEventListener("error", t => {
    const e = t.target;
    if (e && e.dataset && e.dataset.fallback && !e.dataset.retried) {
      e.dataset.retried = "1";
      e.src = e.dataset.fallback;
      return;
    }
    if (e && e.classList && e.classList.contains("fq-sch-logo-img")) {
      e.hidden = !0;
      const t = e.nextElementSibling;
      t && t.classList.contains("fq-sch-logo-fb") && (t.hidden = !1);
    }
  }, !0);
  function ht() {
    const t = {};
    tt.forEach(e => t[e] = []);
    const e = (t, e = 10) => new Date(r(t).getTime() + 36e5 * e).toISOString();
    t.users = [{
      id: "u-sup",
      name: "王主管",
      role: "supervisor",
      username: "wang",
      active: !0
    }, {
      id: "u-li",
      name: "李顾问",
      role: "advisor",
      username: "li",
      active: !0
    }, {
      id: "u-zhao",
      name: "赵顾问",
      role: "advisor",
      username: "zhao",
      active: !0
    }, {
      id: "u-chen",
      name: "陈文书",
      role: "writer",
      username: "chen",
      active: !0
    }, {
      id: "u-sun",
      name: "孙文书",
      role: "writer",
      username: "sun",
      active: !0
    }, {
      id: "u-s1",
      name: "林同学",
      role: "student",
      username: "lin.yuxi",
      studentId: "stu-1",
      active: !0
    }, {
      id: "u-s2",
      name: "周同学",
      role: "student",
      username: "zhou.an",
      studentId: "stu-2",
      active: !0
    }, {
      id: "u-s3",
      name: "许同学",
      role: "student",
      username: "xu.mia",
      studentId: "stu-3",
      active: !0
    }], t.students = [{
      id: "stu-1",
      name: "林同学",
      englishName: "Lin Yuxi",
      season: "2027 Fall",
      level: "UG",
      majorId: "piano",
      currentSchool: "上海某国际高中",
      status: "active",
      advisorId: "u-li",
      writerIds: ["u-chen"],
      intake: {
        status: "verified",
        submittedAt: e("2026-08-12"),
        verifiedAt: e("2026-08-14"),
        verifiedBy: "u-li",
        changes: []
      },
      profile: {
        nameZh: "林同学",
        nameEn: "LIN Yuxi",
        gender: "女",
        birthDate: "2008-05-16",
        nationality: "中国",
        birthPlace: "上海",
        phone: "138****0001",
        email: "lin.demo@example.com",
        addressZh: "上海市某区某路 100 号",
        postcode: "200000",
        preferredName: "Yuxi",
        addressEn: "No. 100, Demo Road, Shanghai",
        guardians: [{
          name: "林女士",
          relation: "母亲",
          phone: "139****0002",
          email: "mum.demo@example.com",
          address: "同上"
        }, {}],
        education: [{
          stage: "初中",
          schoolZh: "上海某初级中学",
          type: "公立",
          period: "2020.09–2023.06"
        }, {
          stage: "高中 / 当前学校",
          schoolZh: "上海某国际高中",
          schoolEn: "Shanghai Demo International School",
          type: "国际学校（A-Level）",
          period: "2023.09–2027.06",
          address: "上海市某区 · 200000"
        }],
        gpa: "3.8",
        gpaScale: "4.0 制",
        gaokaoDate: "",
        gaokaoScore: "",
        tests: [{
          type: "IELTS",
          date: "2026-08-16",
          regNo: "DEMO123456",
          overall: "6.0",
          subs: "L6.5 R6.0 W5.5 S6.0",
          min: "5.5",
          account: "lin.demo@example.com"
        }],
        otherTests: "ABRSM 钢琴",
        otherTestsScore: "2024.06 · 8 级 Distinction",
        testNote: "计划 12 月再考一次雅思",
        activities: [{
          period: "2025.03—2025.03",
          name: "上海青少年钢琴比赛",
          role: "参赛，演奏 Chopin Ballade No.1，获二等奖"
        }, {
          period: "2024.09—2026.06",
          name: "学校交响乐团",
          role: "乐团钢琴，参与年度音乐会 4 场"
        }, {
          period: "2025.07",
          name: "某音乐节大师课",
          role: "学员，师从某英国钢琴教授"
        }],
        awards: [{
          date: "2025.03",
          name: "上海青少年钢琴比赛二等奖",
          org: "市级"
        }, {}],
        abilities: "视奏较强，能为合唱团伴奏",
        hobbies: "阅读、摄影",
        q1: "六岁时第一次在音乐厅听到肖邦的叙事曲，回家后反复模仿那段旋律。后来跟随王老师系统学习，逐渐明白钢琴不只是技术，而是和作曲家对话的方式……（演示文字）",
        q2: "高二时手腕受伤停琴两个月，这段时间我开始分析总谱和录音，复琴后对作品结构的理解反而更清楚……（演示文字）",
        q3: "希望先成为职业独奏和室内乐演奏者，之后回国从事钢琴教育。",
        q4: "2025 年比赛前一周换了比赛用琴，触键完全不同……（演示文字）",
        q5: "在大师课上被选为示范学员，演奏后教授邀请我参加暑期学院。",
        q6: "担任学校音乐社社长两年，组织校内慈善音乐会，为社区学校募集乐器。",
        q7: "对英国当代音乐有浓厚兴趣，自学了部分作曲。",
        files: {
          0: {
            status: "provided",
            fileName: "护照扫描"
          },
          1: {
            status: "provided",
            fileName: "高中成绩单（中英文）"
          },
          2: {
            status: "provided",
            fileName: "IELTS 成绩单"
          },
          3: {
            status: "pending"
          },
          4: {
            status: "provided"
          },
          5: {
            status: "provided"
          },
          6: {
            status: "provided"
          },
          7: {
            status: "na"
          }
        },
        confirmed: !0,
        confirmName: "林同学",
        confirmDate: "2026-08-12",
        accounts: [{
          platform: "UCAS Conservatoires",
          login: "lin.demo@example.com",
          note: "密码由顾问保管在公司密码管理器"
        }, {
          platform: "Acceptd",
          login: "lin.demo@example.com",
          note: ""
        }, {
          platform: "Common App",
          login: "lin.demo@example.com",
          note: ""
        }]
      }
    }, {
      id: "stu-2",
      name: "周同学",
      englishName: "Zhou An",
      season: "2027 Fall",
      level: "PG",
      majorId: "production",
      currentSchool: "某音乐学院 · 录音艺术专业（大四）",
      status: "active",
      advisorId: "u-zhao",
      writerIds: ["u-sun"],
      intake: {
        status: "updated",
        submittedAt: e("2026-09-20"),
        verifiedAt: e("2026-09-22"),
        verifiedBy: "u-zhao",
        changes: [{
          at: e("2026-10-21", 21),
          by: "u-s2",
          fields: ["个人基本信息·联系电话", "个人陈述素材 · 专业兴趣与学习经历·问题 3｜毕业后的职业与人生规划"]
        }]
      },
      profile: {
        nameZh: "周同学",
        nameEn: "ZHOU An",
        gender: "男",
        birthDate: "2004-11-02",
        nationality: "中国",
        birthPlace: "杭州",
        phone: "137****0003",
        email: "zhou.demo@example.com",
        guardians: [{
          name: "周先生",
          relation: "父亲",
          phone: "136****0004"
        }, {}],
        education: [{
          stage: "本科",
          schoolZh: "某音乐学院",
          schoolEn: "Demo Conservatory of Music",
          type: "本科",
          period: "2023.09–2027.06"
        }, {
          stage: "高中",
          schoolZh: "杭州某中学",
          period: "2020–2023"
        }],
        gpa: "86",
        gpaScale: "100 分制",
        tests: [{
          type: "IELTS",
          date: "2026-06-20",
          overall: "6.5",
          subs: "L7.0 R6.5 W6.0 S6.0",
          min: "6.0"
        }],
        activities: [{
          period: "2025.05",
          name: "学院毕业音乐会",
          role: "录音与混音负责人"
        }, {}, {}],
        awards: [{}, {}],
        q1: "从高中开始用电脑做编曲，本科学习录音艺术后更想做电子音乐创作……（演示文字）",
        q2: "",
        q3: "毕业后希望进入游戏音频行业，同时保持个人电子音乐作品发布。（学生 10 月 21 日更新）",
        q4: "",
        q5: "毕业设计作品入选学院年度展演。",
        q6: "",
        q7: "",
        files: {},
        confirmed: !0,
        confirmName: "周同学",
        confirmDate: "2026-09-20",
        accounts: []
      }
    }, {
      id: "stu-3",
      name: "许同学",
      englishName: "Xu Mia",
      season: "2027 Fall",
      level: "UG",
      majorId: "popvoice",
      currentSchool: "某艺术高中",
      status: "active",
      advisorId: "u-li",
      writerIds: ["u-chen"],
      intake: {
        status: "draft",
        changes: []
      },
      profile: {
        nameZh: "许同学",
        nameEn: "XU Mia",
        gender: "女",
        birthDate: "",
        nationality: "中国",
        phone: "135****0005",
        email: "",
        guardians: [{}, {}],
        education: [{
          stage: "初中"
        }, {
          stage: "高中 / 当前学校",
          schoolZh: "某艺术高中"
        }],
        tests: [{
          type: "IELTS",
          date: "2026-07-12",
          overall: "5.5",
          subs: "L6.0 R5.5 W5.0 S5.5",
          min: "5.0"
        }],
        testNote: "计划 11 月重考",
        activities: [{}, {}, {}],
        awards: [{}, {}],
        q1: "小时候在家里跟着妈妈听华语流行歌……（填写中）",
        files: {},
        accounts: []
      }
    }];
    const s = (t, e, s, a, i = "", d = "", n = "", o = "", l = "") => ({
      id: t,
      studentId: e,
      platform: s,
      name: o,
      status: a,
      submittedAt: i,
      receivedAt: d,
      ref: n,
      note: l,
      skipTpl: []
    });
    t.submissions = [s("sub-1u", "stu-1", "ucas_conservatoires", "received", "2026-09-28", "2026-10-03", "演示-123-456-7890"), s("sub-1g", "stu-1", "school_portal", "submitted", "2026-09-25", "", "GSMD-演示-0425", "Guildhall 申请系统"), s("sub-1c", "stu-1", "common_app", "in_progress", "", "", "", "", "用于 IU 大学部分"), s("sub-1j", "stu-1", "school_portal", "not_started", "", "", "", "Jacobs Supplemental Application", "推荐信与预审视频在此系统内提交"), s("sub-2u", "stu-2", "ucas_conservatoires", "in_progress"), s("sub-2g", "stu-2", "school_portal", "not_started", "", "", "", "Guildhall 申请系统"), s("sub-3u", "stu-3", "ucas_conservatoires", "received", "2026-09-29", "2026-10-02", "演示-987-654-3210"), s("sub-3ug", "stu-3", "ucas_ug", "submitted", "2026-10-10", "", "演示-555-111-2222", "", "Leeds BA 走 UCAS Undergraduate")];
    const a = (t, e, s, a, i = !0, d = "") => ({
        id: t,
        submissionId: e,
        label: s,
        required: !0,
        deadline: {
          date: a,
          verified: i,
          note: d
        },
        needsAdd: !1,
        addedAt: ""
      }),
      d = (t, s, a = "2026-09-05", i = "u-li") => ({
        at: e(a),
        by: i,
        ids: t,
        lang: s
      }),
      n = (t, e, s, a, i, d, n, o = {}) => Object.assign({
        id: t,
        studentId: e,
        schoolId: s,
        schoolName: "",
        program: a,
        majorId: i,
        level: d,
        parts: n,
        internalDeadline: "",
        reqConfirmed: null,
        outcome: {
          type: "pending"
        },
        decision: {
          type: "pending"
        },
        skipTpl: []
      }, o);
    t.applications = [n("app-1", "stu-1", "rcm", "BMus (Hons)", "piano", "UG", [a("p-1", "sub-1u", "主申请", "2026-10-01")], {
      internalDeadline: "2026-09-25",
      reqConfirmed: d(["rcm-ug-academic", "rcm-ug-english", "rcm-process", "rcm-ug-aud-piano"], {
        o: "5.5",
        m: "5.5",
        label: "BMus"
      })
    }), n("app-2", "stu-1", "ram", "BMus", "piano", "UG", [a("p-2", "sub-1u", "主申请", "2026-10-01")], {
      internalDeadline: "2026-09-25",
      reqConfirmed: d(["ram-ug-english"], {
        o: "5.5",
        m: "5.5",
        label: "BMus 一年级入学"
      })
    }), n("app-3", "stu-1", "rncm", "BMus (Hons) 4 年制", "piano", "UG", [a("p-3", "sub-1u", "主申请", "2026-10-01")], {
      internalDeadline: "2026-09-25",
      reqConfirmed: d(["rncm-ug-english", "rncm-ug-aud-piano"], {
        o: "5.5",
        m: "5.5",
        label: "BMus 4 年制"
      })
    }), n("app-4", "stu-1", "guildhall", "BMus (Hons)", "piano", "UG", [a("p-4", "sub-1g", "主申请", "2026-10-01")], {
      internalDeadline: "2026-09-22",
      reqConfirmed: d(["gsmd-english", "gsmd-ug-aud-piano"], {
        o: "5.5",
        m: "5.5",
        label: "BMus / MMus / MPerf / MComp"
      })
    }), n("app-9", "stu-1", "", "BM Piano Performance", "piano", "UG", [a("p-9a", "sub-1c", "大学申请", "2026-11-01", !0, "IU Office of Admissions"), a("p-9b", "sub-1j", "音乐学院申请", "2026-12-01", !0, "含推荐信与预审")], {
      schoolName: "IU Jacobs",
      internalDeadline: "2026-10-28",
      reqConfirmed: d([], null, "2026-10-15")
    }), n("app-5", "stu-2", "guildhall", "MMus Electronic & Produced Music", "production", "PG", [a("p-5", "sub-2g", "主申请", "2027-01-05", !1, "院校库预填，待核实")], {
      internalDeadline: "2026-12-15"
    }), n("app-6", "stu-2", "leeds", "MA Music Production", "production", "PG", [a("p-6", "sub-2u", "主申请", "", !1, "官网未公布 2027/28 截止日期")], {
      internalDeadline: "2026-12-01",
      reqConfirmed: d(["leeds-english"], {
        o: "6.0",
        m: "5.5",
        label: "BA / MA"
      }, "2026-10-10", "u-zhao")
    }), n("app-7", "stu-3", "rncm", "BMus (Hons) Popular Music", "popvoice", "UG", [a("p-7", "sub-3u", "主申请", "2026-10-01")], {
      internalDeadline: "2026-09-25",
      reqConfirmed: d(["rncm-ug-english", "rncm-ug-aud-popvoice"], {
        o: "5.5",
        m: "5.5",
        label: "BMus Popular Music"
      }),
      outcome: {
        type: "conditional",
        date: "2026-10-20",
        conditions: "IELTS 总分 6.0，各项不低于 5.5（2027-06-30 前达成）"
      }
    }), n("app-8", "stu-3", "leeds", "BA (Hons) Popular Music Performance (Voice)", "popvoice", "UG", [a("p-8", "sub-3ug", "主申请", "2027-01-14", !1, "以 UCAS 日历为准")], {
      internalDeadline: "2026-10-10",
      reqConfirmed: d(["leeds-english", "leeds-ug-aud-popular"], {
        o: "6.0",
        m: "5.5",
        label: "BA / MA"
      })
    })], t.rounds = [{
      id: "rd-1a",
      studentId: "stu-1",
      applicationId: "app-1",
      kind: "prescreen",
      platform: "Acceptd（RCM）",
      deadline: "2026-10-01",
      date: "",
      location: "",
      status: "passed",
      note: "10/12 收到上海考点邀请"
    }, {
      id: "rd-1b",
      studentId: "stu-1",
      applicationId: "app-1",
      kind: "live",
      platform: "",
      deadline: "",
      date: "2026-10-30",
      location: "上海考点",
      status: "scheduled",
      note: "上午 10:20 报到；含视奏与简短面试"
    }, {
      id: "rd-2a",
      studentId: "stu-1",
      applicationId: "app-2",
      kind: "prescreen",
      platform: "Acceptd（RAM）",
      deadline: "2026-10-01",
      date: "",
      location: "",
      status: "submitted",
      note: ""
    }, {
      id: "rd-3a",
      studentId: "stu-1",
      applicationId: "app-3",
      kind: "recorded",
      platform: "Acceptd（RNCM）",
      deadline: "2026-11-05",
      date: "",
      location: "",
      status: "preparing",
      note: "以录像代替现场考试"
    }, {
      id: "rd-4a",
      studentId: "stu-1",
      applicationId: "app-4",
      kind: "live",
      platform: "",
      deadline: "",
      date: "",
      location: "伦敦 / 海外考点待定",
      status: "waiting",
      note: ""
    }, {
      id: "rd-9a",
      studentId: "stu-1",
      applicationId: "app-9",
      kind: "prescreen",
      platform: "Jacobs Supplemental Application",
      deadline: "2026-12-01",
      date: "",
      location: "",
      status: "preparing",
      note: ""
    }, {
      id: "rd-9b",
      studentId: "stu-1",
      applicationId: "app-9",
      kind: "live",
      platform: "",
      deadline: "",
      date: "",
      location: "Bloomington",
      status: "waiting",
      note: "预审通过后受邀"
    }, {
      id: "rd-5a",
      studentId: "stu-2",
      applicationId: "app-5",
      kind: "portfolio",
      platform: "学校指定上传（Dropbox）",
      deadline: "2027-01-12",
      date: "",
      location: "",
      status: "preparing",
      note: ""
    }, {
      id: "rd-5b",
      studentId: "stu-2",
      applicationId: "app-5",
      kind: "interview",
      platform: "",
      deadline: "",
      date: "",
      location: "线上",
      status: "waiting",
      note: ""
    }, {
      id: "rd-6a",
      studentId: "stu-2",
      applicationId: "app-6",
      kind: "portfolio",
      platform: "Acceptd（Leeds）",
      deadline: "",
      date: "",
      location: "",
      status: "preparing",
      note: ""
    }, {
      id: "rd-7a",
      studentId: "stu-3",
      applicationId: "app-7",
      kind: "recorded",
      platform: "Acceptd（RNCM）",
      deadline: "2026-10-01",
      date: "",
      location: "",
      status: "passed",
      note: ""
    }, {
      id: "rd-8a",
      studentId: "stu-3",
      applicationId: "app-8",
      kind: "online",
      platform: "Zoom",
      deadline: "",
      date: "2026-11-12",
      location: "线上",
      status: "scheduled",
      note: "北京时间 18:00"
    }], t.templates = function () {
      const t = (t, e, s, a, i, d, n = "", o = []) => ({
        id: t,
        title: e,
        category: s,
        scope: a,
        cond: i,
        offset: d,
        effect: n,
        after: o,
        active: !0
      });
      return [t("tpl-docs", "收集护照、成绩单与语言成绩单", "materials", "student", "all", -35), t("tpl-account", "注册申请平台账号并核对个人信息", "submission", "submission", "all", -40), t("tpl-ref", "邀请推荐人并跟进提交", "materials", "submission", "all", -21), t("tpl-submit", "复核申请表并正式提交", "submission", "submission", "all", -5, "submission:submitted", ["tpl-account", "tpl-ref", "tpl-docs"]), t("tpl-received", "确认学校已收到申请", "submission", "submission", "all", 10, "submission:received", ["tpl-submit"]), t("tpl-rep", "确定本校曲目 / 作品并安排录制", "audition", "application", "media", -30), t("tpl-teacher", "专业老师审核本校录像 / 作品（顾问登记意见）", "audition", "application", "media", -14, "", ["tpl-rep"]), t("tpl-upload", "上传本校录像 / 作品集", "audition", "application", "media", -3, "round:submitted", ["tpl-teacher"]), t("tpl-live", "准备现场 / 线上考试（行程、伴奏、彩排）", "audition", "application", "live", -10), t("tpl-offer", "跟进录取结果与 Offer 条件", "offer", "application", "all", 75)];
    }();
    const o = (t, s, a, i, d, n, o, l, r = {}) => Object.assign({
      id: t,
      studentId: s,
      applicationId: a,
      submissionId: null,
      roundId: null,
      title: i,
      category: d,
      assigneeId: n,
      dueDate: o,
      status: l,
      blocked: !1,
      blockedReason: "",
      note: "",
      effect: "",
      templateId: "",
      scopeKey: "",
      dependsOn: [],
      createdBy: "u-sup",
      createdAt: e("2026-09-01")
    }, r);
    t.tasks = [o("t-1", "stu-1", "app-1", "上海现场考试彩排（含视奏练习）", "audition", "u-li", "2026-10-27", "doing", {
      roundId: "rd-1b"
    }), o("t-2", "stu-1", "app-1", "确认上海考试行程与住宿", "audition", "u-li", "2026-10-25", "todo", {
      roundId: "rd-1b"
    }), o("t-3", "stu-1", "app-3", "登记专业老师对 RNCM 录像 V2 的意见", "audition", "u-li", "2026-10-24", "todo", {
      roundId: "rd-3a",
      templateId: "tpl-teacher",
      scopeKey: "app:app-3",
      links: [{
        type: "mat",
        id: "m-5"
      }]
    }), o("t-4", "stu-1", "app-3", "上传 RNCM 录像考试视频（Acceptd）", "audition", "u-li", "2026-11-03", "todo", {
      roundId: "rd-3a",
      effect: "round:submitted",
      templateId: "tpl-upload",
      scopeKey: "app:app-3",
      dependsOn: ["t-3"]
    }), o("t-5", "stu-1", "app-2", "跟进 RAM 预审结果", "audition", "u-li", "2026-10-31", "todo", {
      roundId: "rd-2a"
    }), o("t-6", "stu-1", "app-4", "补交 Guildhall 申请费付款凭证", "submission", "u-li", "2026-10-20", "doing", {
      submissionId: "sub-1g",
      note: "学校邮件提醒付款记录未匹配"
    }), o("t-7", "stu-1", null, "复核申请表并正式提交", "submission", "u-li", "2026-09-26", "done", {
      submissionId: "sub-1u",
      effect: "submission:submitted",
      templateId: "tpl-submit",
      scopeKey: "sub:sub-1u",
      doneAt: e("2026-09-28")
    }), o("t-17", "stu-1", null, "填写并提交 Common App（IU 大学部分）", "submission", "u-li", "2026-10-28", "doing", {
      submissionId: "sub-1c",
      effect: "submission:submitted",
      templateId: "tpl-submit",
      scopeKey: "sub:sub-1c"
    }), o("t-19", "stu-1", "app-9", "录制 IU 预审视频", "audition", "u-li", "2026-11-15", "todo", {
      roundId: "rd-9a",
      templateId: "tpl-rep",
      scopeKey: "app:app-9"
    }), o("t-18", "stu-1", "app-9", "提交 Jacobs Supplemental Application（含预审）", "submission", "u-li", "2026-11-25", "todo", {
      submissionId: "sub-1j",
      effect: "submission:submitted",
      templateId: "tpl-submit",
      scopeKey: "sub:sub-1j",
      dependsOn: ["t-19"]
    }), o("t-8", "stu-2", "app-5", "核对 Guildhall MMus 要求与截止日期", "requirements", "u-zhao", "2026-10-28", "todo"), o("t-9", "stu-2", "app-5", "整理作品集曲目与制作说明", "audition", "u-zhao", "2026-11-30", "doing", {
      roundId: "rd-5a"
    }), o("t-10", "stu-2", null, "注册申请平台账号并核对个人信息", "submission", "u-zhao", "2026-10-30", "todo", {
      submissionId: "sub-2u",
      templateId: "tpl-account",
      scopeKey: "sub:sub-2u"
    }), o("t-11", "stu-2", "app-6", "向 Leeds 招生办确认 MA 截止日期", "requirements", "u-zhao", "2026-10-26", "doing", {
      blocked: !0,
      blockedReason: "已发邮件，等待回复"
    }), o("t-12", "stu-2", null, "邀请推荐人并跟进提交", "materials", "u-zhao", "2026-11-20", "doing", {
      submissionId: "sub-2u",
      templateId: "tpl-ref",
      scopeKey: "sub:sub-2u"
    }), o("t-13", "stu-3", "app-7", "跟进 RNCM Offer 条件（IELTS 6.0）", "offer", "u-li", "2026-11-15", "doing"), o("t-14", "stu-3", null, "为许同学报名 11 月雅思", "materials", "u-li", "2026-10-22", "todo"), o("t-15", "stu-3", "app-8", "Leeds 线上面试设备与网络测试", "audition", "u-li", "2026-11-08", "todo", {
      roundId: "rd-8a"
    }), o("t-16", "stu-3", "app-8", "与许同学访谈，补充 Leeds 问答素材", "other", "u-chen", "2026-10-26", "doing", {
      links: [{
        type: "doc",
        id: "doc-8"
      }]
    })];
    const l = (t, e, s, a, i, d, n = {}) => Object.assign({
      id: t,
      studentId: e,
      title: s,
      type: a,
      writerId: i,
      status: d,
      submissionId: null,
      applicationIds: [],
      needStudentConfirm: !0,
      dueDate: "",
      brief: "",
      wordLimit: ""
    }, n);
    t.documents = [l("doc-1", "stu-1", "UCAS Personal Statement", "ps", "u-chen", "final", {
      submissionId: "sub-1u",
      dueDate: "2026-09-20",
      wordLimit: "4000 字符",
      brief: "UCAS Conservatoires 共用一份：音乐经历、选择钢琴演奏的动机、未来规划。"
    }), l("doc-2", "stu-1", "Guildhall Personal Statement", "ps", "u-chen", "final", {
      submissionId: "sub-1g",
      dueDate: "2026-09-18",
      wordLimit: "500 词",
      brief: "Guildhall 自有系统单独提交，可基于 UCAS 版本调整。"
    }), l("doc-3", "stu-1", "音乐简历 CV（现场考试携带）", "cv", "u-chen", "student_review", {
      applicationIds: ["app-1", "app-4"],
      dueDate: "2026-10-26",
      brief: "1 页，列出演出、比赛与师承。"
    }), l("doc-4", "stu-1", "RNCM 录像曲目说明 Programme Note", "supplemental", "u-chen", "supervisor_review", {
      applicationIds: ["app-3"],
      dueDate: "2026-10-29",
      wordLimit: "300 词",
      brief: "对录像中三首作品的简短说明。"
    }), l("doc-9", "stu-1", "Common App Personal Essay", "ps", "u-chen", "drafting", {
      submissionId: "sub-1c",
      dueDate: "2026-10-25",
      wordLimit: "650 词",
      brief: "Common App 主文书（IU 大学部分）。可参考 UCAS 版本素材，但需按美国本科文书重写。"
    }), l("doc-5", "stu-2", "UCAS Personal Statement", "ps", "u-sun", "drafting", {
      submissionId: "sub-2u",
      dueDate: "2026-11-10",
      wordLimit: "4000 字符",
      brief: "UCAS Conservatoires（Leeds MA）。"
    }), l("doc-6", "stu-2", "Guildhall 作品集说明 Artist Statement", "artist_statement", "u-sun", "advisor_review", {
      applicationIds: ["app-5"],
      dueDate: "2026-11-20",
      wordLimit: "600 词"
    }), l("doc-7", "stu-3", "UCAS Conservatoires Personal Statement", "ps", "u-chen", "final", {
      submissionId: "sub-3u",
      dueDate: "2026-09-20",
      wordLimit: "4000 字符"
    }), l("doc-11", "stu-3", "UCAS Undergraduate Personal Statement", "ps", "u-chen", "final", {
      submissionId: "sub-3ug",
      dueDate: "2026-10-05",
      wordLimit: "4000 字符",
      brief: "UCAS Undergraduate 与 Conservatoires 是两个系统，需各提交一份。"
    }), l("doc-8", "stu-3", "Leeds 补充问答 Short Answers", "supplemental", "u-chen", "revising", {
      applicationIds: ["app-8"],
      dueDate: "2026-10-30",
      needStudentConfirm: !1,
      brief: "面试前提交的 3 个短问答。"
    })];
    const c = (t, s, a, i, d, n, o) => ({
      id: t,
      documentId: s,
      no: a,
      link: "https://onedrive.example.com/" + i,
      fileName: i,
      note: d,
      createdBy: n,
      createdAt: e(o)
    });
    t.versions = [c("v-1-1", "doc-1", 1, "Lin_PS_V1.docx", "初稿", "u-chen", "2026-08-20"), c("v-1-2", "doc-1", 2, "Lin_PS_V2.docx", "按顾问意见重写开头", "u-chen", "2026-09-02"), c("v-1-3", "doc-1", 3, "Lin_PS_V3.docx", "按主管意见压缩至 3900 字符", "u-chen", "2026-09-12"), c("v-2-1", "doc-2", 1, "Lin_GSMD_PS_V1.docx", "基于 UCAS 版本改写", "u-chen", "2026-09-14"), c("v-3-1", "doc-3", 1, "Lin_CV_V1.pdf", "初版", "u-chen", "2026-10-15"), c("v-3-2", "doc-3", 2, "Lin_CV_V2.pdf", "补充 2025 比赛与大师课经历", "u-chen", "2026-10-19"), c("v-4-1", "doc-4", 1, "Lin_RNCM_Note_V1.docx", "初稿", "u-chen", "2026-10-14"), c("v-4-2", "doc-4", 2, "Lin_RNCM_Note_V2.docx", "缩短 Debussy 段落", "u-chen", "2026-10-20"), c("v-9-1", "doc-9", 1, "", "在线初稿（未送审）", "u-chen", "2026-10-21"), c("v-6-1", "doc-6", 1, "Zhou_Artist_Statement_V1.docx", "初稿，含三首作品说明", "u-sun", "2026-10-21"), c("v-7-1", "doc-7", 1, "Xu_PS_V1.docx", "初稿", "u-chen", "2026-09-05"), c("v-7-2", "doc-7", 2, "Xu_PS_V2.docx", "定稿版", "u-chen", "2026-09-15"), c("v-11-1", "doc-11", 1, "Xu_UCAS_UG_PS_V1.docx", "基于 Conservatoires 版本改写", "u-chen", "2026-10-01"), c("v-8-1", "doc-8", 1, "Xu_Leeds_SA_V1.docx", "初稿", "u-chen", "2026-10-18")];
    const u = (t, s, a, i, d, n, o, l) => ({
      id: t,
      documentId: s,
      versionId: a,
      stage: i,
      userId: d,
      decision: n,
      comment: o,
      createdAt: e(l, 15)
    });
    t.reviews = [u("r-1", "doc-1", "v-1-1", "advisor", "u-li", "changes", "开头太像简历罗列，请从一次具体的演奏经历切入。", "2026-08-24"), u("r-2", "doc-1", "v-1-2", "advisor", "u-li", "approve", "结构清楚，可以给主管。", "2026-09-04"), u("r-3", "doc-1", "v-1-2", "supervisor", "u-sup", "changes", "超出 4000 字符，未来规划部分压缩。", "2026-09-06"), u("r-4", "doc-1", "v-1-3", "advisor", "u-li", "approve", "", "2026-09-13"), u("r-5", "doc-1", "v-1-3", "supervisor", "u-sup", "approve", "定稿。", "2026-09-14"), u("r-6", "doc-1", "v-1-3", "student", "u-s1", "approve", "", "2026-09-15"), u("r-7", "doc-2", "v-2-1", "advisor", "u-li", "approve", "", "2026-09-15"), u("r-8", "doc-2", "v-2-1", "supervisor", "u-sup", "approve", "", "2026-09-16"), u("r-9", "doc-2", "v-2-1", "student", "u-s1", "approve", "", "2026-09-17"), u("r-10", "doc-3", "v-3-1", "advisor", "u-li", "changes", "缺少 2025 年的比赛和大师课。", "2026-10-16"), u("r-11", "doc-3", "v-3-2", "advisor", "u-li", "approve", "", "2026-10-20"), u("r-12", "doc-3", "v-3-2", "supervisor", "u-sup", "approve", "可以发给学生确认。", "2026-10-21"), u("r-13", "doc-4", "v-4-1", "advisor", "u-li", "changes", "Debussy 段落太长，三首篇幅要均衡。", "2026-10-16"), u("r-14", "doc-4", "v-4-2", "advisor", "u-li", "approve", "", "2026-10-21"), u("r-15", "doc-7", "v-7-2", "advisor", "u-li", "approve", "", "2026-09-16"), u("r-16", "doc-7", "v-7-2", "supervisor", "u-sup", "approve", "", "2026-09-17"), u("r-17", "doc-7", "v-7-2", "student", "u-s3", "approve", "", "2026-09-18"), u("r-19", "doc-11", "v-11-1", "advisor", "u-li", "approve", "", "2026-10-02"), u("r-20", "doc-11", "v-11-1", "supervisor", "u-sup", "approve", "", "2026-10-03"), u("r-21", "doc-11", "v-11-1", "student", "u-s3", "approve", "", "2026-10-04"), u("r-18", "doc-8", "v-8-1", "advisor", "u-li", "changes", "第二题没有回答“为什么选择 Leeds”，请结合访谈补充。", "2026-10-21")];
    const p = {
      "v-4-2": "Programme Note\n\nJ. S. Bach – Prelude and Fugue in C-sharp minor, BWV 849\nThe five-voice fugue is one of the most solemn pieces in Book I. I aim to let each entry of the subject sing through the texture, shaping the long arch towards the final stretto.\n\nC. Debussy – La soirée dans Grenade\nA habanera rhythm runs underneath shimmering harmonies. I try to keep the pedal light so that the guitar-like figures stay clear.\n\nF. Chopin – Ballade No. 1 in G minor, Op. 23\nThe ballade tells a story without words. My interpretation focuses on the contrast between the hesitant opening and the stormy coda.",
      "v-9-1": "The first time I heard Chopin's First Ballade live, I was six years old ... (demo text, Common App draft)\n\nGrowing up in Shanghai, the piano was the place where I learned to listen ...",
      "v-8-1": "Q1. Why Leeds Conservatoire?\nI want to study in a city with a lively independent music scene ...\n\nQ2. Describe a performance that changed you.\nLast summer I sang at a small charity concert ...\n\nQ3. What will you bring to the course?\nI write my own songs in Chinese and English ..."
    };
    for (const e of t.versions) {
      const s = t.documents.find(t => t.id === e.documentId);
      e.studentId = s.studentId, p[e.id] ? (e.kind = "text", e.text = p[e.id], e.words = w(e.text), delete e.link, delete e.fileName) : e.kind = "file";
    }
    for (const e of t.reviews) e.studentId = t.documents.find(t => t.id === e.documentId).studentId;
    for (const e of t.documents) {
      const s = t.versions.filter(t => t.documentId === e.id).sort((t, e) => e.no - t.no);
      e.currentVersionId = s[0]?.id || null;
    }
    const m = (t, s, a, i, d) => ({
        no: t,
        link: "https://onedrive.example.com/" + s,
        fileName: s,
        note: a,
        by: i,
        at: e(d)
      }),
      v = (t, s, a, i, d, n, o) => ({
        id: t,
        source: "专业老师",
        author: s,
        verdict: a,
        text: i,
        versionNo: d,
        by: n,
        at: e(o, 16)
      }),
      h = (t, e, s, a, i, d, n = {}) => Object.assign({
        id: t,
        studentId: e,
        kind: s,
        title: a,
        status: i,
        versions: d,
        applicationIds: [],
        roundIds: [],
        feedback: [],
        note: ""
      }, n);
    t.materials = [h("m-1", "stu-1", "passport", "护照扫描件", "approved", [m(1, "Lin_passport.pdf", "", "u-li", "2026-08-01")], {
      note: "通过安全渠道接收"
    }), h("m-2", "stu-1", "transcript", "高中成绩单及英文翻译", "approved", [m(1, "Lin_transcript_EN.pdf", "学校盖章版", "u-li", "2026-08-10")]), h("m-3", "stu-1", "language", "IELTS 成绩单（6.0）", "approved", [m(1, "Lin_IELTS.pdf", "", "u-li", "2026-08-28")]), h("m-4", "stu-1", "video", "RCM 预审录像", "approved", [m(1, "Lin_RCM_pre_V1.mp4", "首次录制", "u-li", "2026-09-10"), m(2, "Lin_RCM_pre_V2.mp4", "重录 Chopin", "u-li", "2026-09-20")], {
      applicationIds: ["app-1"],
      roundIds: ["rd-1a"],
      feedback: [v("fb-1", "张老师", "changes", "Chopin 尾声速度过快，收音有爆音，建议重录。", 1, "u-li", "2026-09-12"), v("fb-2", "张老师", "approve", "可以提交。", 2, "u-li", "2026-09-21")]
    }), h("m-4b", "stu-1", "video", "RAM 预审录像", "approved", [m(1, "Lin_RAM_pre_V1.mp4", "RAM 要求含一首巴洛克作品，曲目与 RCM 不同", "u-li", "2026-09-22")], {
      applicationIds: ["app-2"],
      roundIds: ["rd-2a"],
      feedback: [v("fb-4", "张老师", "approve", "巴赫声部清楚，可以提交。", 1, "u-li", "2026-09-24")]
    }), h("m-5", "stu-1", "video", "RNCM 录像考试视频", "review", [m(1, "Lin_RNCM_V1.mp4", "", "u-li", "2026-10-12"), m(2, "Lin_RNCM_V2.mp4", "换了录音棚重录", "u-li", "2026-10-21")], {
      applicationIds: ["app-3"],
      roundIds: ["rd-3a"],
      feedback: [v("fb-3", "张老师", "changes", "Bach 赋格声部不够清楚；Debussy 第二首踏板过多。", 1, "u-li", "2026-10-14")]
    }), h("m-6", "stu-1", "repertoire_list", "曲目单（各校）", "approved", [m(1, "Lin_repertoire.docx", "", "u-li", "2026-09-05")], {
      applicationIds: ["app-1", "app-2", "app-3", "app-4"]
    }), h("m-7", "stu-2", "portfolio", "作品集（3 首原创制作）", "collecting", [m(1, "Zhou_portfolio_draft/", "两首已完成混音", "u-zhao", "2026-10-18")], {
      applicationIds: ["app-5", "app-6"],
      roundIds: ["rd-5a", "rd-6a"]
    }), h("m-8", "stu-2", "transcript", "本科成绩单（中英文）", "approved", [m(1, "Zhou_transcript.pdf", "", "u-zhao", "2026-09-20")]), h("m-9", "stu-3", "video", "RNCM 演唱录像", "approved", [m(1, "Xu_RNCM.mp4", "", "u-li", "2026-09-22")], {
      applicationIds: ["app-7"],
      roundIds: ["rd-7a"]
    }), h("m-10", "stu-3", "language", "IELTS 成绩单（5.5）", "approved", [m(1, "Xu_IELTS.pdf", "", "u-li", "2026-07-20")])], t.repertoire = [{
      id: "rp-1",
      studentId: "stu-1",
      composer: "F. Chopin",
      title: "Ballade No. 1 in G minor, Op. 23",
      duration: "9:30",
      applicationIds: ["app-1", "app-4", "app-9"],
      round: "预审 / 现场",
      status: "recorded",
      note: ""
    }, {
      id: "rp-2",
      studentId: "stu-1",
      composer: "L. van Beethoven",
      title: "Sonata Op. 57 “Appassionata”, I.",
      duration: "10:00",
      applicationIds: ["app-1", "app-4"],
      round: "现场考试",
      status: "ready",
      note: ""
    }, {
      id: "rp-5",
      studentId: "stu-1",
      composer: "J. S. Bach",
      title: "Partita No. 2, BWV 826: Sinfonia",
      duration: "4:30",
      applicationIds: ["app-2"],
      round: "RAM 预审",
      status: "recorded",
      note: "RAM 要求巴洛克作品"
    }, {
      id: "rp-3",
      studentId: "stu-1",
      composer: "J. S. Bach",
      title: "Prelude & Fugue in C♯ minor, BWV 849",
      duration: "6:40",
      applicationIds: ["app-3"],
      round: "RNCM 录像",
      status: "recorded",
      note: ""
    }, {
      id: "rp-4",
      studentId: "stu-1",
      composer: "C. Debussy",
      title: "Estampes: II. La soirée dans Grenade",
      duration: "5:20",
      applicationIds: ["app-3"],
      round: "RNCM 录像",
      status: "practicing",
      note: "老师建议减少踏板"
    }];
    const b = (t, e, s) => Object.assign({
      id: t,
      studentId: e,
      name: "",
      title: "",
      phone: "",
      email: "",
      address: "",
      course: "",
      duration: "",
      relation: "",
      bio: "",
      note: "",
      fromIntake: !0
    }, s);
    t.recommenders = [b("rc-1", "stu-1", {
      name: "王老师",
      title: "钢琴主课老师",
      phone: "微信 wang_demo",
      email: "teacher.wang@example.com",
      course: "钢琴",
      duration: "四年",
      relation: "主课老师",
      bio: "毕业于某音乐学院，曾在德国访学。"
    }), b("rc-4", "stu-1", {
      name: "刘老师",
      title: "数学老师 / 年级主任",
      email: "liu.math@example.com",
      course: "数学",
      duration: "两年",
      relation: "高中任课老师"
    }), b("rc-2", "stu-2", {
      name: "Prof. Liu",
      title: "录音艺术系副教授",
      email: "liu@example.edu",
      course: "混音与母带",
      duration: "三年",
      relation: "毕业设计导师"
    }), b("rc-3", "stu-3", {
      name: "何老师",
      title: "声乐老师 / 班主任",
      email: "he@example.com",
      course: "流行演唱",
      duration: "三年",
      relation: "主课老师"
    })], t.refRequests = [{
      id: "rq-1",
      recommenderId: "rc-1",
      studentId: "stu-1",
      target: "sub:sub-1u",
      status: "submitted",
      invitedAt: "2026-09-01",
      dueAt: "2026-09-20"
    }, {
      id: "rq-5",
      recommenderId: "rc-1",
      studentId: "stu-1",
      target: "sub:sub-1j",
      status: "not_invited",
      invitedAt: "",
      dueAt: "2026-12-01"
    }, {
      id: "rq-6",
      recommenderId: "rc-4",
      studentId: "stu-1",
      target: "sub:sub-1c",
      status: "invited",
      invitedAt: "2026-10-15",
      dueAt: "2026-11-01"
    }, {
      id: "rq-2",
      recommenderId: "rc-2",
      studentId: "stu-2",
      target: "sub:sub-2u",
      status: "invited",
      invitedAt: "2026-10-15",
      dueAt: "2026-11-20"
    }, {
      id: "rq-3",
      recommenderId: "rc-3",
      studentId: "stu-3",
      target: "sub:sub-3u",
      status: "submitted",
      invitedAt: "2026-09-02",
      dueAt: "2026-09-22"
    }];
    const $ = (t, s, a, d, n, o, l = !0) => ({
      id: i("act"),
      studentId: t,
      applicationId: s,
      userId: a,
      text: d,
      at: e(n, o),
      studentVisible: l
    });
    return t.activity = [$("stu-1", null, "u-li", "UCAS Conservatoires 申请已提交（RCM、RAM、RNCM）", "2026-09-28", 11), $("stu-1", "app-1", "u-li", "RCM 预审通过，已确定 10 月 30 日上海考点现场考试", "2026-10-12", 14), $("stu-1", "app-9", "u-li", "添加院校申请：IU Jacobs（大学申请 + 音乐学院申请两部分）", "2026-10-15", 10), $("stu-1", "app-3", "u-li", "RNCM 录像 V2 已登记，等待专业老师意见", "2026-10-21", 17, !1), $("stu-1", null, "u-sup", "音乐简历 CV 已由主管定稿，请学生确认", "2026-10-21", 18), $("stu-3", "app-7", "u-li", "收到 RNCM 有条件录取（IELTS 6.0）", "2026-10-20", 9), $("stu-2", null, "u-s2", "学生更新了基础信息采集表（联系电话、问题 3）", "2026-10-21", 21, !1), $("stu-2", "app-6", "u-zhao", "已确认 Leeds MA 院校要求", "2026-10-10", 15)], t;
  }
  const bt = {
      user: t => st.get("users", t),
      student: t => st.get("students", t),
      app: t => st.get("applications", t),
      sub: t => st.get("submissions", t),
      doc: t => st.get("documents", t),
      task: t => st.get("tasks", t),
      appsOf: t => st.where("applications", e => e.studentId === t),
      activeAppsOf: t => st.where("applications", e => e.studentId === t && !e.withdrawn),
      subsOf: t => st.where("submissions", e => e.studentId === t),
      appsOfSub: t => st.where("applications", e => !e.withdrawn && (e.parts || []).some(e => e.submissionId === t)),
      roundsOf: t => st.where("rounds", e => e.applicationId === t).sort((t, e) => $(t.deadline || t.date, e.deadline || e.date)),
      tasksOf: t => st.where("tasks", e => e.studentId === t),
      docsOf: t => st.where("documents", e => e.studentId === t && !e.archived),
      versionsOf: t => st.where("versions", e => e.documentId === t).sort((t, e) => e.no - t.no),
      reviewsOf: t => st.where("reviews", e => e.documentId === t).sort((t, e) => String(t.createdAt).localeCompare(String(e.createdAt))),
      matsOf: t => st.where("materials", e => e.studentId === t && !e.archived),
      repOf: t => st.where("repertoire", e => e.studentId === t),
      recsOf: t => st.where("recommenders", e => e.studentId === t)
    },
    $t = t => bt.user(t)?.name || "未分配";
  function ft(t) {
    return t?.schoolId ? dt(t.schoolId)?.abbr || t.schoolId : t?.schoolName || "—";
  }
  function gt(t) {
    const e = dt(t?.schoolId);
    return e ? e.zh : t?.schoolName || "—";
  }
  function yt(t) {
    return t ? `${ft(t)} · ${t.program || ot(t.majorId)}` : "—";
  }
  const kt = t => !!C[t?.platform]?.shared;
  function It(t) {
    return t ? t.name || C[t.platform]?.label || t.platform : "—";
  }
  function wt(t) {
    return bt.appsOfSub(t.id).map(ft).join("、") || "尚未关联院校";
  }
  const xt = t => !!t && ["submitted", "received"].includes(t.status);
  function St(t) {
    return (t?.parts || []).map(t => Object.assign({}, t, {
      sub: bt.sub(t.submissionId)
    }));
  }
  const jt = t => xt(t.sub || bt.sub(t.submissionId)) && (!t.needsAdd || !!t.addedAt);
  function At(t) {
    const e = t.sub || bt.sub(t.submissionId);
    return xt(e) && t.needsAdd && !t.addedAt ? '<span class="pill warn">需在平台添加本校志愿</span>' : Q(_, e?.status || "not_started");
  }
  function qt(t) {
    const e = St(t).filter(t => !1 !== t.required);
    return {
      done: e.filter(jt).length,
      total: e.length
    };
  }
  function Ot(t) {
    const e = qt(t);
    return e.total > 0 && e.done === e.total;
  }
  function Ct(t) {
    return bt.appsOfSub(t).flatMap(e => (e.parts || []).filter(e => e.submissionId === t && e.deadline?.date).map(t => t.deadline.date)).sort()[0] || "";
  }
  function Dt(t) {
    const a = bt.roundsOf(t.id).filter(t => "cancelled" !== t.status),
      reached = Ot(t) ? (a.some(r => N(r) || ["passed", "not_passed", "done"].includes(r.status)) || !a.length ? 4 : 3) : qt(t).done > 0 ? 2 : t.reqConfirmed ? 1 : 0;
    if (t.withdrawn) return {
      idx: 0,
      label: "已撤回",
      key: "withdrawn",
      closed: !0,
      bad: !0,
      stopAt: 0,
      doneUntil: 0
    };
    const e = t.decision?.type || "pending",
      s = t.outcome?.type || "pending";
    if ("pending" !== e) return {
      idx: 6,
      label: "accepted" === e ? "已接受 Offer" : "已放弃",
      key: "closed",
      closed: !0,
      declined: "declined" === e,
      stopAt: 5,
      doneUntil: "accepted" === e ? 6 : 5
    };
    if ("rejected" === s) return {
      idx: 4,
      label: "未录取",
      key: "closed",
      closed: !0,
      bad: !0,
      stopAt: 4,
      doneUntil: Math.min(reached, 4)
    };
    if ("waitlist" === s) return {
      idx: 4,
      label: "候补名单（Waitlist），等待补录通知",
      key: "waitlist"
    };
    if ("pending" !== s) return {
      idx: 5,
      label: X(B, s) + "，待学生决定",
      key: "result"
    };
    if (a.some(t => "not_passed" === t.status)) return {
      idx: 4,
      label: "考试未通过，等待最终结果",
      key: "awaiting",
      bad: !0
    };
    if (!Ot(t)) {
      const e = qt(t);
      return t.reqConfirmed || 0 !== e.done ? e.done > 0 ? {
        idx: 2,
        label: `已提交 ${e.done}/${e.total} 个提交项`,
        key: "partial"
      } : {
        idx: 1,
        label: St(t).some(t => "in_progress" === t.sub?.status) ? "申请表填写中" : "准备申请材料",
        key: "preparing"
      } : {
        idx: 0,
        label: "待核对院校要求",
        key: "planning"
      };
    }
    const i = a.filter(t => !N(t));
    if (i.length) {
      const t = i.sort((t, e) => $(t.date || t.deadline, e.date || e.deadline))[0];
      return {
        idx: 3,
        label: X(L, t.kind) + " · " + X(M(t.kind), t.status),
        key: "audition"
      };
    }
    return {
      idx: 4,
      label: "等待录取结果",
      key: "awaiting"
    };
  }
  function _t(t) {
    const e = Dt(t),
      stop = e.stopAt ?? 5,
      until = e.doneUntil ?? 6;
    return `<div class="stepper">${R.map((t, s) => {
      const cls = e.closed
        ? (s === stop ? (e.bad ? "cur bad" : e.declined ? "cur muted-step" : "done") : s < until ? "done" : "")
        : (s < e.idx ? "done" : s === e.idx ? "cur" + (e.bad ? " bad" : "") : "");
      const showLbl = e.closed ? s === stop : s === e.idx;
      return `<div class="step ${cls}">${t}${showLbl ? `<small>${a(e.label)}</small>` : ""}</div>`;
    }).join("")}</div>`;
  }
  function Lt(t) {
    const e = Dt(t),
      stop = e.stopAt ?? 5,
      until = e.doneUntil ?? 6;
    return `<span class="mini-steps" title="${a(e.label)}">${R.map((t, s) => {
      const cls = e.closed
        ? (s === stop ? (e.bad ? "bad" : e.declined ? "" : "done") : s < until ? "done" : "")
        : (s < e.idx ? "done" : s === e.idx ? (e.bad ? "bad" : "cur") : "");
      return `<i class="${cls}"></i>`;
    }).join("")}</span>`;
  }
  function Et(t, {
    includeInternal: e = !1
  } = {}) {
    const s = [];
    for (const e of St(t)) !1 !== e.required && !jt(e) && e.deadline?.date && s.push({
      date: e.deadline.date,
      label: `${It(e.sub)}截止` + (e.deadline.verified ? "" : "（待核实）"),
      kind: "deadline",
      verified: !!e.deadline.verified
    });
    e && t.internalDeadline && !Ot(t) && s.push({
      date: t.internalDeadline,
      label: "内部目标：完成提交",
      kind: "internal"
    });
    for (const e of bt.roundsOf(t.id)) "preparing" === e.status && e.deadline && s.push({
      date: e.deadline,
      label: X(L, e.kind) + "截止" + (e.platform ? `（${e.platform}）` : ""),
      kind: "round"
    }), "scheduled" === e.status && e.date && s.push({
      date: e.date,
      label: X(L, e.kind) + (e.location ? " · " + e.location : ""),
      kind: "exam"
    });
    return s.sort((t, e) => $(t.date, e.date));
  }
  function Tt(t, e) {
    return Et(t, e).find(t => u(t.date) >= 0) || Et(t, e)[0] || null;
  }
  function Mt(t, e) {
    const s = e || t.reqConfirmed?.lang;
    if (!s) return {
      status: "na",
      text: "未设定语言要求"
    };
    const a = function (t, e = "IELTS") {
        return (t?.profile?.tests || []).filter(t => (t.type || "").toUpperCase() === e && null !== g(t.overall)).sort((t, e) => (g(e.overall) || 0) - (g(t.overall) || 0))[0] || null;
      }(bt.student(t.studentId)),
      i = `IELTS ${s.o}${null !== g(s.m) ? "，单项 " + s.m : ""}`;
    if (!a) return {
      status: "missing",
      text: `要求 ${i}；学生档案中暂无雅思成绩`
    };
    const d = g(a.overall),
      n = g(a.min),
      o = g(s.o),
      l = g(s.m),
      r = null === o || null !== d && d >= o,
      c = null === l || null !== n && n >= l,
      u = `学生 ${a.overall}${a.min ? "（最低单项 " + a.min + "）" : ""}`;
    return r && c ? {
      status: "ok",
      text: `要求 ${i}；${u}，已达标`
    } : {
      status: "gap",
      text: `要求 ${i}；${u}，未达标`
    };
  }
  function Nt(t) {
    if (t.withdrawn || Dt(t).closed) return [];
    const e = [],
      s = {
        studentId: t.studentId,
        applicationId: t.id
      },
      a = (t, a, i) => e.push(Object.assign({
        level: t,
        text: a,
        date: i
      }, s));
    Ot(t) || t.reqConfirmed || a("info", "院校要求尚未核对"), (t.parts || []).length || a("warn", "还没有设置提交项（申请平台）");
    for (const e of St(t)) {
      if (!1 === e.required || jt(e)) continue;
      const s = It(e.sub);
      if (xt(e.sub) && e.needsAdd) {
        a("warn", `${s} 已提交过，需在平台上添加本校志愿`);
        continue;
      }
      const i = e.deadline || {};
      if (i.date) {
        const e = u(i.date);
        e < 0 ? a("err", `${s}截止已过 ${-e} 天，仍未提交`, i.date) : e <= 14 && a("warn", `距${s}截止还有 ${e} 天，尚未提交`, i.date), !i.verified && e >= 0 && a("warn", `${s}截止日期尚未核实`, i.date), t.internalDeadline && t.internalDeadline > i.date && a("warn", `内部目标日期晚于${s}截止`, t.internalDeadline);
      } else a("warn", `${s}截止日期未知，需向学校确认`);
    }
    for (const e of bt.roundsOf(t.id)) {
      if ("preparing" === e.status && e.deadline) {
        const t = u(e.deadline);
        t < 0 ? a("err", `${X(L, e.kind)}截止已过 ${-t} 天，仍未提交`, e.deadline) : t <= 14 && a("warn", `${X(L, e.kind)}还有 ${t} 天截止`, e.deadline);
      }
      if ("scheduled" === e.status && e.date) {
        const t = u(e.date);
        t >= 0 && t <= 10 && a("info", `${X(L, e.kind)} ${0 === t ? "今天" : t + " 天后"}进行`, e.date);
      }
    }
    const i = Mt(t);
    return "gap" === i.status && a("conditional" === t.outcome?.type ? "info" : "warn", "语言成绩未达标：" + i.text.split("；")[1], null), "missing" === i.status && a("warn", "缺少语言成绩", null), "conditional" === t.outcome?.type && "pending" === (t.decision?.type || "pending") && a("info", "有条件录取：" + (t.outcome.conditions || "待完成条件"), null), e;
  }
  function Bt(t) {
    return t.filter(t => !["done", "na"].includes(t.status) && t.dueDate && u(t.dueDate) < 0);
  }
  const Pt = {
    err: 0,
    warn: 1,
    info: 2
  };
  function Rt(t) {
    return t.sort((t, e) => Pt[t.level] - Pt[e.level] || $(t.date, e.date));
  }
  const Ft = {
    outcome: (t, e) => "pending" === e || Ot(t) ? "" : "本校的必需提交项尚未全部提交，不能登记录取结果。",
    decision(t, e, s) {
      const a = s ?? t.outcome?.type;
      return "pending" === e || ["conditional", "unconditional"].includes(a) ? "" : "只有收到录取（有条件或无条件）后，才能登记学生决定。";
    },
    round(t, e) {
      if (!L[t.kind]?.media && ["scheduled", "done", "not_passed"].includes(e)) {
        const e = bt.roundsOf(t.applicationId).find(e => e.id !== t.id && "prescreen" === e.kind && "cancelled" !== e.status);
        if (e && "passed" !== e.status) return "本校预审尚未通过，不能安排或登记现场 / 线上考试。";
      }
      return "";
    },
    submission(t, e) {
      if (xt(t) && !["submitted", "received"].includes(e)) {
        const e = bt.appsOfSub(t.id).filter(t => "pending" !== (t.outcome?.type || "pending") || bt.roundsOf(t.id).some(t => ["passed", "done"].includes(t.status)));
        if (e.length) return `${e.map(ft).join("、")} 已有考试或录取结果，不能把这次提交改回“未提交”。`;
      }
      return "";
    }
  };
  function Vt(t) {
    return t.submissionId ? bt.appsOfSub(t.submissionId) : (t.applicationIds || []).map(bt.app).filter(Boolean);
  }
  function Ut(t) {
    if (t.submissionId) {
      const e = bt.sub(t.submissionId);
      return kt(e) ? `${It(e)}（${wt(e)} 共用）` : `${wt(e)} · ${It(e)}`;
    }
    return Vt(t).map(ft).join("、") || (t.parentDocumentId ? "派生文书" : "通用主稿（覆盖在申院校）");
  }
  function zt(t) {
    if ("final" !== t.status) return !1;
    return !!t.submissionId && xt(bt.sub(t.submissionId));
  }
  function Ht(t) {
    return zt(t) ? '<span class="pill ok">已定稿 · 已随申请提交</span>' : Q(U, t.status);
  }
  function Gt(t) {
    return bt.reviewsOf(t.id).filter(t => "changes" === t.decision).pop() || null;
  }
  function Jt(t, e, s, a = !0) {
    st.put("activity", {
      id: i("act"),
      studentId: t,
      applicationId: e || null,
      userId: se.user?.id,
      text: s,
      at: d(),
      studentVisible: a
    });
  }
  function Yt(t) {
    if (["submitted", "passed", "not_passed"].includes(t.status)) for (const e of st.where("tasks", e => e.roundId === t.id && "round:submitted" === e.effect && Kt(e))) st.patch("tasks", e.id, {
      status: "done",
      doneAt: d()
    });
  }
  const Kt = t => !["done", "na"].includes(t.status);
  function Zt(t) {
    return t.applicationId ? ft(bt.app(t.applicationId)) : t.submissionId ? It(bt.sub(t.submissionId)) : "学生通用";
  }
  function Wt(t) {
    return (t.dependsOn || []).map(bt.task).filter(t => t && Kt(t));
  }
  function Xt(t) {
    const [e, s] = t.split(":");
    return "app" === e ? bt.app(s) : "sub" === e ? bt.sub(s) : bt.student(s);
  }
  function Qt(t, e) {
    const s = Xt(t);
    s && e && ((s.skipTpl || []).includes(e) || st.put(function (t) {
      return {
        app: "applications",
        sub: "submissions",
        stu: "students"
      }[t.split(":")[0]];
    }(t), Object.assign(s, {
      skipTpl: (s.skipTpl || []).concat([e])
    })));
  }
  function te(t) {
    return bt.activeAppsOf(t).flatMap(t => (t.parts || []).filter(t => !jt(t) && t.deadline?.date).map(t => t.deadline.date)).sort()[0] || "";
  }
  const ee = et + "session",
    se = {
      user: null,
      restore() {
        if (!t) try {
          const t = localStorage.getItem(ee);
          this.user = t ? bt.user(t) : null, this.user && !this.user.active && (this.user = null);
        } catch (t) {
          this.user = null;
        }
      },
      login(t) {
        this.user = bt.user(t);
        try {
          localStorage.setItem(ee, t);
        } catch (t) {}
      },
      logout() {
        this.user = null;
        try {
          localStorage.removeItem(ee);
        } catch (t) {}
      }
    },
    ae = () => se.user,
    ie = () => se.user?.role,
    de = () => "supervisor" === ie(),
    ne = () => "advisor" === ie(),
    oe = () => "writer" === ie(),
    le = () => "student" === ie(),
    re = () => ["supervisor", "advisor", "writer"].includes(ie()),
    ce = {
      students() {
        const t = ae();
        return t ? "supervisor" === t.role ? st.all("students") : "advisor" === t.role ? st.where("students", e => e.advisorId === t.id) : "writer" === t.role ? st.where("students", e => (e.writerIds || []).includes(t.id) || st.all("documents").some(s => s.studentId === e.id && s.writerId === t.id)) : "student" === t.role ? st.where("students", e => e.id === t.studentId) : [] : [];
      },
      seeStudent(t) {
        return this.students().some(e => e.id === t);
      },
      manage(t) {
        const e = bt.student(t);
        return !!e && (de() || ne() && e.advisorId === ae().id);
      },
      assign: () => de(),
      admin: () => de(),
      seeDoc(t) {
        return !!t && (le() ? t.studentId === ae().studentId && ["student_review", "final"].includes(t.status) : oe() && t.writerId === ae().id || this.seeStudent(t.studentId));
      },
      docMeta(t) {
        return this.manage(t.studentId);
      },
      docUpload(t) {
        return ["drafting", "revising"].includes(t.status) && (t.writerId === ae()?.id || this.manage(t.studentId));
      },
      docSubmit(t) {
        if (!this.docUpload(t) || !t.currentVersionId) return !1;
        if ("revising" === t.status) {
          const e = Gt(t);
          return !e || e.versionId !== t.currentVersionId;
        }
        return !0;
      },
      docAdvisorReview(t) {
        return "advisor_review" === t.status && this.manage(t.studentId);
      },
      docSupervisorReview: t => "supervisor_review" === t.status && de(),
      docStudentReview: t => "student_review" === t.status && le() && t.studentId === ae().studentId,
      docReopen(t) {
        return "final" === t.status && this.manage(t.studentId);
      },
      taskStatus(t) {
        return this.manage(t.studentId) || t.assigneeId === ae()?.id;
      },
      taskEdit(t) {
        return this.manage(t.studentId);
      }
    };
  function ue(t) {
    const e = ae();
    return !!e && ("writer" === e.role ? t.writerId === e.id && ["drafting", "revising"].includes(t.status) : "advisor" === e.role ? "advisor_review" === t.status && bt.student(t.studentId)?.advisorId === e.id : "supervisor" === e.role ? "supervisor_review" === t.status : "student" === e.role && "student_review" === t.status && t.studentId === e.studentId);
  }
  const pe = {
      not_started: ["未开始", ""],
      draft: ["学生填写中", "info"],
      submitted: ["已提交，待核对", "warn"],
      updated: ["学生有更新，待核对", "warn"],
      verified: ["已核对", "ok"]
    },
    me = (t, e, s = {}) => Object.assign({
      key: t,
      label: e,
      type: "text"
    }, s),
    ve = [{
      id: "s1",
      no: "01",
      title: "个人基本信息",
      fields: [me("nameZh", "姓名（中文）", {
        required: !0
      }), me("nameEn", "姓名（英文 / 拼音）", {
        required: !0
      }), me("gender", "性别（可选）", {
        type: "select",
        options: ["", "女", "男", "其他", "不愿透露"]
      }), me("birthDate", "出生日期", {
        type: "date",
        required: !0
      }), me("nationality", "国籍", {
        required: !0
      }), me("birthPlace", "出生地"), me("phone", "联系电话", {
        required: !0
      }), me("email", "电子邮箱", {
        type: "email",
        required: !0
      }), me("addressZh", "通信地址（中文）", {
        full: !0
      }), me("postcode", "邮政编码"), me("preferredName", "常用称呼 / 英文名"), me("addressEn", "通信地址（英文，如有）", {
        full: !0
      })]
    }, {
      id: "s2",
      no: "02",
      title: "监护人信息",
      table: {
        key: "guardians",
        min: 2,
        add: "添加监护人",
        cols: [me("name", "姓名"), me("relation", "与学生关系"), me("phone", "联系电话"), me("email", "电子邮箱（选填）"), me("address", "家庭住址", {
          wide: !0
        })]
      },
      requiredRule: "guardian"
    }, {
      id: "s3",
      no: "03",
      title: "教育背景",
      table: {
        key: "education",
        min: 2,
        defaults: [{
          stage: "初中"
        }, {
          stage: "高中 / 当前学校"
        }],
        add: "添加学校",
        cols: [me("stage", "教育阶段"), me("schoolZh", "学校中文名称"), me("schoolEn", "学校英文名称（如有）"), me("type", "学校类型"), me("period", "就读时间"), me("address", "学校地址（含邮编）", {
          wide: !0
        })]
      },
      fields: [me("gpa", "高中 GPA / 平均成绩"), me("gpaScale", "计分方式（如 100 分制 / 4.0 制）"), me("gaokaoDate", "高考时间（如参加）"), me("gaokaoScore", "高考总分及各科分数（如适用）")]
    }, {
      id: "s4",
      no: "04",
      title: "语言能力与其他考试",
      note: "如已参加考试，请填写实际成绩；如尚未参加，请填写预计考试日期。“最低单项”用于自动比对院校语言要求。",
      table: {
        key: "tests",
        min: 1,
        add: "添加考试",
        cols: [me("type", "考试类型", {
          type: "select",
          options: ["", "IELTS", "TOEFL", "PTE", "Duolingo", "Cambridge", "LanguageCert", "其他"]
        }), me("date", "考试日期 / 预计日期"), me("regNo", "注册号 / Candidate No."), me("overall", "总分"), me("subs", "各项小分"), me("min", "最低单项"), me("account", "账号邮箱 / 用户名（选填）")]
      },
      fields: [me("otherTests", "其他考试 / 证书"), me("otherTestsScore", "考试日期及成绩"), me("testNote", "备注（如未考试，请填写预计时间）", {
        full: !0
      })]
    }, {
      id: "s5",
      no: "05",
      title: "音乐会实践、活动与比赛",
      table: {
        key: "activities",
        min: 3,
        add: "添加一条",
        cols: [me("period", "时间（年/月—年/月）"), me("name", "音乐会 / 活动 / 比赛名称"), me("role", "参与角色、内容与成果", {
          wide: !0
        })]
      }
    }, {
      id: "s6",
      no: "06",
      title: "奖项与荣誉",
      table: {
        key: "awards",
        min: 2,
        add: "添加一条",
        cols: [me("date", "时间（年/月）"), me("name", "比赛奖项或荣誉名称"), me("org", "主办方 / 级别 / 备注（选填）", {
          wide: !0
        })]
      }
    }, {
      id: "s7",
      no: "07",
      title: "其他能力、特长与兴趣爱好",
      fields: [me("abilities", "其他能力或特长", {
        type: "textarea"
      }), me("hobbies", "兴趣爱好", {
        type: "textarea"
      })]
    }, {
      id: "s8",
      no: "08",
      title: "个人陈述素材 · 专业兴趣与学习经历",
      essay: !0,
      note: "回答不要求写成正式英文文书，请用自己的真实表达；具体事例比概括性描述更有帮助。",
      fields: [me("q1", "问题 1｜为什么选择现在申请的专业？", {
        type: "textarea",
        full: !0,
        rows: 6,
        hint: "兴趣最初从何而来？是否受到家庭、个人经历、作品或某位艺术家的影响？申请专业与你的生活经历有什么联系？是否学习过其他乐器或专业？建议不少于 100 个中文字。",
        minChars: 100
      }), me("q2", "问题 2｜高中阶段的专业与文化学习情况", {
        type: "textarea",
        full: !0,
        rows: 6,
        hint: "专业学习遇到过哪些困难或获得了什么启发？你如何面对并解决？请尽量结合具体经历。建议不少于 100 个中文字。",
        minChars: 100
      }), me("q3", "问题 3｜毕业后的职业与人生规划", {
        type: "textarea",
        full: !0,
        rows: 5,
        hint: "大学毕业后希望从事什么工作？是否计划继续深造、参与演出、创作、研究或教育？"
      })]
    }, {
      id: "s9",
      no: "09",
      title: "个人陈述素材 · 个人成长、成就与活动经历",
      essay: !0,
      fields: [me("q4", "问题 4｜曾经遇到的重大困难或严峻挑战", {
        type: "textarea",
        full: !0,
        rows: 6,
        hint: "你如何克服？依靠了什么精神或方法？从中获得了什么启迪？建议不少于 100 个中文字。",
        minChars: 100
      }), me("q5", "问题 5｜最重要的成就、特殊经历或独特能力", {
        type: "textarea",
        full: !0,
        rows: 5,
        hint: "哪些经历令你骄傲？有哪些与众不同的才华、能力或成果？请尽量提供具体事例。"
      }), me("q6", "问题 6｜学生组织、校园活动、社会实践或公益活动", {
        type: "textarea",
        full: !0,
        rows: 5,
        hint: "请列明活动时间、名称、内容及你承担的角色，并说明锻炼了哪些能力。"
      }), me("q7", "问题 7｜其他希望在个人陈述中呈现的个人特点", {
        type: "textarea",
        full: !0,
        rows: 4,
        hint: "可补充能够体现个人特色、价值观、兴趣深度或跨领域能力的经历。"
      })]
    }, {
      id: "s10",
      no: "10",
      title: "推荐人信息",
      recommenders: !0,
      note: "常见情况是两封推荐信，例如一封由专业主课老师撰写，另一封由其他学科老师撰写。若推荐人为外籍人士，请提前确认推荐信的语言与撰写安排。",
      recFields: [me("name", "姓名"), me("title", "职称及职务"), me("phone", "电话 / 微信"), me("email", "电子邮箱"), me("address", "通信地址（选填）"), me("course", "教授的课程 / 科目"), me("duration", "授课时间长度（如一年、两年）"), me("relation", "与学生的关系说明"), me("bio", "背景简介（选填）", {
        type: "textarea",
        full: !0,
        hint: "专业背景，以及是否有海外留学、访问或国际合作经历。"
      })]
    }, {
      id: "s11",
      no: "11",
      title: "附件与文件目录",
      note: "若文件包含护照、身份证件、成绩单等敏感信息，请使用机构指定的安全渠道，不要使用公开分享链接。",
      checklist: {
        key: "files",
        rows: ["身份证件 / 护照（如需）", "学校成绩单 / 在读证明", "语言考试成绩单", "CV / 简历", "曲目清单 / 乐谱", "演奏录像 / 音频 / 作品集", "获奖证明 / 活动证明", "其他材料"],
        status: [["provided", "已提供"], ["pending", "待补充"], ["na", "不适用"]],
        cols: [me("fileName", "文件名称 / 版本"), me("link", "安全文件链接（如有）"), me("note", "备注")]
      }
    }, {
      id: "s12",
      no: "12",
      title: "信息核对与确认",
      note: "请核对姓名、日期、联系方式、学校名称及考试成绩是否准确。提交后申请团队仍会对关键字段进行确认；本表不替代学校官方申请系统中的正式信息。",
      confirm: !0
    }];
  function he(t, e = []) {
    const s = {};
    for (const e of Object.keys(t || {}).sort()) {
      const a = String(t[e] ?? "").trim();
      a && "false" !== a && (s[e] = a);
    }
    return Object.keys(s).some(t => !e.includes(t)) ? s : null;
  }
  function be(t) {
    const e = t.profile || {},
      s = {};
    for (const a of ve) {
      for (const t of a.fields || []) s[`${a.title}·${t.label}`] = String(e[t.key] ?? "").trim();
      a.table && (s[a.title] = JSON.stringify((e[a.table.key] || []).map(t => he(t, ["stage"])).filter(Boolean))), a.checklist && (s[a.title] = JSON.stringify(Object.keys(e[a.checklist.key] || {}).sort().map(t => [t, he(e[a.checklist.key][t])]).filter(t => t[1]))), a.recommenders && (s[a.title] = JSON.stringify(bt.recsOf(t.id).map(t => he(Object.fromEntries(a.recFields.map(e => [e.key, t[e.key]])))).filter(Boolean))), a.confirm && (s[a.title] = String(!!e.confirmed));
    }
    return s;
  }
  function $e(t) {
    const e = t.profile || {},
      s = [];
    for (const t of ve) for (const a of t.fields || []) a.required && !String(e[a.key] || "").trim() && s.push(a.label);
    return (e.guardians || []).some(t => t.name && t.phone) || s.push("至少一位监护人的姓名与电话"), (e.education || []).some(t => t.schoolZh) || s.push("当前就读学校"), s;
  }
  function fe(t) {
    const e = t.profile || {};
    return ve.map(s => {
      let a = !1;
      if (s.fields) {
        const req = s.fields.filter(f => f.required);
        a = req.length ? req.every(f => String(e[f.key] || "").trim()) : s.fields.some(f => String(e[f.key] || "").trim());
      }
      if (s.table) {
        const rows = e[s.table.key] || [];
        if ("guardians" === s.table.key) a = rows.some(r => String(r.name || "").trim() && String(r.phone || "").trim());
        else if ("education" === s.table.key) a = rows.some(r => String(r.schoolZh || "").trim() && ("not_started" !== (t.intake?.status || "not_started") || String(r.period || "").trim() || String(r.type || "").trim() || String(r.schoolEn || "").trim() || String(r.address || "").trim()));
        else a = a || rows.some(r => Object.values(r).some(v => String(v || "").trim() && v !== r.stage));
      }
      s.recommenders && (a = bt.recsOf(t.id).some(r => String(r.name || "").trim()));
      s.checklist && (a = Object.values(e[s.checklist.key] || {}).some(r => r.status && "pending" !== r.status));
      s.confirm && (a = !!e.confirmed);
      return {
        id: s.id,
        no: s.no,
        title: s.title,
        filled: a
      };
    });
  }
  const ge = {
      async call(t, e, s) {
        const a = await fetch("/api" + e, {
          method: t,
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            "X-FQ": "1"
          },
          body: void 0 === s ? void 0 : JSON.stringify(s)
        });
        let i = {};
        try {
          i = await a.json();
        } catch (t) {}
        if (401 === a.status) throw location.href = "/login", new Error(i.error || "请重新登录");
        if (!a.ok) {
          const t = new Error(i.error || "请求失败（" + a.status + "）");
          throw t.status = a.status, t.data = i, t;
        }
        return i;
      }
    },
    ye = {
      loaded: new Set(),
      loading: new Map()
    };
  function ke(e) {
    return t && re() && !!e && !!st.reqdb && !ye.loaded.has(e);
  }
  function Ie(e) {
    return t && e && !ye.loaded.has(e) ? (ye.loading.has(e) || ye.loading.set(e, ge.call("GET", "/reqdb/school/" + encodeURIComponent(e)).then(t => {
      st.reqdb.records = (st.reqdb.records || []).filter(t => t.school !== e).concat(t.records || []), ye.loaded.add(e);
    }).catch(t => {
      Ae("院校要求加载失败：" + t.message, {
        error: !0
      });
    }).finally(() => ye.loading.delete(e))), ye.loading.get(e)) : Promise.resolve();
  }
  const FQ_REQHEAD_LS_STAFF = "fq:reqdb_head_v1",
    FQ_REQHEAD_LS_DIY = "fq:diy_reqdb_head_v1";
  function fqReadReqHeadCache(t) {
    try {
      const e = "undefined" != typeof localStorage ? localStorage.getItem(t) : null;
      if (!e) return null;
      const s = JSON.parse(e);
      return s && "string" == typeof s.rev && s.rev && s.reqdb && Array.isArray(s.reqdb.schools) ? s : null;
    } catch (t) {
      return null;
    }
  }
  function fqWriteReqHeadCache(t, e, s) {
    if (!e || !s || !Array.isArray(s.schools)) return;
    try {
      "undefined" != typeof localStorage && localStorage.setItem(t, JSON.stringify({
        rev: e,
        reqdb: {
          format: s.format,
          version: s.version,
          exportedAt: s.exportedAt,
          taxonomy: s.taxonomy,
          schools: s.schools,
          records: []
        }
      }));
    } catch (t) {}
  }
  function fqClearReqHeadCache() {
    st.reqRev = "";
    try {
      "undefined" != typeof localStorage && (localStorage.removeItem(FQ_REQHEAD_LS_STAFF), localStorage.removeItem(FQ_REQHEAD_LS_DIY));
    } catch (t) {}
  }
  if (t) {
    const t = pt;
    pt = function (e) {
      return e?.schoolId && ke(e.schoolId) ? (Ie(e.schoolId).then(() => Vs()), []) : t(e);
    }, Object.assign(st, {
      stamps: {},
      chain: Promise.resolve(),
      pending: 0,
      pendingByKey: {},
      generation: 0,
      lastLoad: 0,
      reqRev: "",
      async load() {
        const t = this.reqRev && this.reqdb ? {
          rev: this.reqRev,
          reqdb: this.reqdb
        } : fqReadReqHeadCache(FQ_REQHEAD_LS_STAFF);
        let e = await ge.call("GET", t?.rev ? "/bootstrap?reqRev=" + encodeURIComponent(t.rev) : "/bootstrap");
        e && e.reqdbUnchanged && !t?.reqdb && (e = await ge.call("GET", "/bootstrap")), this.apply(e, t);
      },
      apply(t, s = null) {
        this.features=t.features||{};
        for (const e of tt) "users" !== e && (this.data[e] = t.data[e] || []);
        this.data.users = t.users || [], this.stamps = {};
        for (const t of tt) for (const e of this.data[t]) e.updatedAt && (this.stamps[t + ":" + e.id] = e.updatedAt);
        se.user = t.me;
        const e = (this.reqdb?.records || []).filter(t => ye.loaded.has(t.school)),
          a = t.reqdbUnchanged && s?.reqdb ? s.reqdb : t.reqdb,
          i = Array.isArray(t.reqdb?.records) && t.reqdb.records.length ? t.reqdb.records : e;
        this.reqRev = t.reqRev || "", this.reqdb = a ? Object.assign({}, a, {
          records: i
        }) : null, !t.reqdbUnchanged && this.reqRev && this.reqdb && fqWriteReqHeadCache(FQ_REQHEAD_LS_STAFF, this.reqRev, this.reqdb), this.lastLoad = Date.now();
      },
      persist() {},
      persistAll() {},
      put(t, e) {
        if ("users" === t) throw new Error("账号请在“系统设置 · 账号”中管理");
        const s = this.data[t] || (this.data[t] = []),
          a = t + ":" + (e.id ||= i(t.slice(0, 3))),
          n = s.findIndex(t => t.id === e.id);
        n >= 0 ? s[n] = e : (e.createdAt = e.createdAt || d(), s.push(e));
        const o = JSON.stringify(e);
        return this.send(a, async () => {
          const s = JSON.parse(o);
          this.stamps[a] ? s._base = this.stamps[a] : delete s._base;
          const i = (await ge.call("PUT", `/t/${t}/${encodeURIComponent(e.id)}`, s)).record;
          if (i && (this.stamps[a] = i.updatedAt, (this.pendingByKey[a] || 0) <= 1)) {
            const e = (this.data[t] || []).findIndex(t => t.id === i.id);
            e >= 0 && (this.data[t][e] = Object.assign(this.data[t][e], i));
          }
        }), e;
      },
      remove(t, e) {
        if ("users" === t) throw new Error("账号请在“系统设置 · 账号”中管理");
        this.data[t] = (this.data[t] || []).filter(t => t.id !== e);
        const s = t + ":" + e;
        this.send(s, async () => {
          await ge.call("DELETE", `/t/${t}/${encodeURIComponent(e)}`), delete this.stamps[s];
        });
      },
      send(t, e) {
        const s = this.generation;
        this.pending++, this.pendingByKey[t] = (this.pendingByKey[t] || 0) + 1, xe(), this.chain = this.chain.then(() => s === this.generation ? e() : null).catch(t => this.fail(t)).finally(() => {
          this.pending--, this.pendingByKey[t]--, xe();
        });
      },
      async fail(t) {
        this.generation++, Ae((409 === t.status ? "" : "保存失败：") + t.message, {
          error: !0,
          ms: 7e3
        });
        try {
          await this.load();
        } catch (t) {}
        we() && Vs();
      },
      async refresh() {
        if (!this.pending && !ae()?.mustChange) {
          try {
            await this.load();
          } catch (t) {
            return;
          }
          we() && Vs();
        }
      },
      flush() {
        return this.chain;
      }
    });
  }
  function we() {
    if (document.getElementById("modal")?.innerHTML) return !1;
    if (document.getElementById("fqreqDlgRoot")?.innerHTML) return !1;
    if (document.getElementById("intakeForm")) return !1;
    const t = document.activeElement;
    return !t || !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
  }
  function xe() {
    const t = document.getElementById("syncState");
    t && (t.textContent = st.pending ? "正在保存…" : "已保存到服务器", t.classList.toggle("busy", !!st.pending));
  }
  function Se(t, e = "账号已开设") {
    const s = t.map(t => `<tr><td class="td-main">${a(t.name)}</td><td>${a(t.username)}</td><td><code style="font-size:13px;background:#F4F1F7;padding:2px 6px;border-radius:5px">${a(t.password)}</code></td></tr>`).join(""),
      i = t.map(t => `${t.name}：登录地址 ${location.origin}  登录名 ${t.username}  初始密码 ${t.password}（首次登录需修改）`).join("\n");
    Oe({
      title: e,
      sub: "初始密码只显示这一次，请复制后通过安全渠道告知对方；对方首次登录时必须修改密码。",
      wide: t.length > 1,
      cancelLabel: "我已记下",
      body: `<div class="table-wrap" style="border:1px solid var(--line);border-radius:10px"><table><thead><tr><th>姓名</th><th>登录名</th><th>初始密码</th></tr></thead><tbody>${s}</tbody></table></div>\n    <textarea class="textarea" readonly rows="${Math.min(6, t.length + 1)}" id="pwText">${a(i)}</textarea><div><button type="button" class="btn sm" data-act="pw-copy">复制以上内容</button></div>`
    });
  }
  async function je(t, e) {
    const s = _e(t);
    if (s.new !== s.new2) return Ae("两次输入的新密码不一致", {
      error: !0
    });
    try {
      await ge.call("POST", "/password", {
        old: s.old,
        new: s.new
      }), Ae("密码已更新"), e();
    } catch (t) {
      Ae(t.message, {
        error: !0
      });
    }
  }
  function Ae(t, {
    error: e = !1,
    ok: r = !1,
    action: s = null,
    actionLabel: i = "",
    ms: d = 3600
  } = {}) {
    const n = document.getElementById("toast"),
      o = document.createElement("div"),
      c = !e && (r || /^[✓✅🎉🔓]/.test(String(t || "").trim()));
    const status = document.getElementById("diyStatus");
    if (c && !s && status) {
      const notice = document.createElement("div");
      notice.className = "notice ok diy-inline-status";
      notice.textContent = String(t);
      status.replaceChildren(notice);
      setTimeout(() => notice.remove(), d);
      return;
    }
    if (o.className = "toast" + (e ? " err" : c ? " ok" : ""), o.innerHTML = `<span>${a(t)}</span>`, s) {
      const t = document.createElement("button");
      t.textContent = i, t.onclick = () => {
        o.remove(), s();
      }, o.appendChild(t), d = Math.max(d, 7e3);
    }
    n.appendChild(o), setTimeout(() => o.remove(), d);
  }
  t && (window.addEventListener("beforeunload", t => {
    st.pending && (t.preventDefault(), t.returnValue = "");
  }), setInterval(() => {
    "visible" === document.visibilityState && Date.now() - st.lastLoad > 6e4 && st.refresh();
  }, 15e3), window.addEventListener("focus", () => {
    Date.now() - st.lastLoad > 2e4 && st.refresh();
  }));
  let qe = null;
  function Oe({
    title: t,
    sub: e = "",
    body: s = "",
    submitLabel: i = "保存",
    cancelLabel: d = "取消",
    danger: n = !1,
    wide: o = !1,
    onSubmit: l = null,
    footExtra: r = ""
  }) {
    qe = l, document.getElementById("modal").innerHTML = `<div class="modal-bg" data-act="modal-bg"><form class="modal ${o ? "wide" : ""}" id="modalForm" role="dialog" aria-modal="true" novalidate>\n    <div class="modal-head"><div><h2>${a(t)}</h2>${e ? `<p>${a(e)}</p>` : ""}</div><button type="button" class="btn icon ghost" data-act="modal-close" aria-label="关闭">${I("close")}</button></div>\n    <div class="modal-body">${s}</div>\n    <div class="modal-foot">${r}<span class="spacer"></span><button type="button" class="btn" data-act="modal-close">${a(d)}</button>${l ? `<button type="submit" class="btn ${n ? "danger solid" : "primary"}">${a(i)}</button>` : ""}</div>\n  </form></div>`;
    const c = document.getElementById("modalForm");
    c.addEventListener("submit", async t => {
      t.preventDefault();
      for (const t of c.querySelectorAll("[required]")) if (!String(t.value || "").trim()) return t.focus(), void Ae("请填写：" + (t.dataset.label || "必填项"), {
        error: !0
      });
      if (c.dataset.saving) return;
      c.dataset.saving = '1'; const submitButton = c.querySelector('button[type="submit"]');
      if (submitButton) submitButton.disabled = true;
      let e;
      try {
        e = !qe || await qe(_e(c), c);
      } catch (t) {
        delete c.dataset.saving; if (submitButton) submitButton.disabled = false;
        return console.error(t), void Ae(t.message || String(t), {
          error: !0
        });
      }
      delete c.dataset.saving; if (submitButton) submitButton.disabled = false;
      !1 !== e && Ce();
    }), setTimeout(() => c.querySelector("input:not([type=hidden]):not([type=checkbox]),select,textarea")?.focus(), 30);
  }
  function Ce() {
    document.getElementById("modal").innerHTML = "", qe = null;
  }
  function De(t, e, {
    title: s = "请确认",
    yes: a = "确认",
    danger: i = !1
  } = {}) {
    Oe({
      title: s,
      body: `<div class="small" style="line-height:1.7">${t}</div>`,
      submitLabel: a,
      danger: i,
      onSubmit: () => {
        e();
      }
    });
  }
  function _e(t) {
    const e = {};
    for (const s of t.elements) if (s.name && !s.disabled) if ("checkbox" !== s.type) "radio" !== s.type ? e[s.name] = s.value.trim() : s.checked && (e[s.name] = s.value);else {
      if (s.dataset.single) {
        e[s.name] = s.checked;
        continue;
      }
      e[s.name] ||= [], s.checked && e[s.name].push(s.value);
    }
    return e;
  }
  function Le(t, e, s = "", i = "text", d = {}) {
    const n = d.required ? `required data-label="${a(e)}"` : "",
      o = "field" + (d.full ? " full" : ""),
      l = d.hint ? `<div class="hint">${d.hint}</div>` : "",
      r = d.placeholder ? `placeholder="${a(d.placeholder)}"` : "",
      c = "f_" + t + "_" + Math.random().toString(36).slice(2, 6);
    let u;
    if ("hidden" === i) return `<input type="hidden" name="${t}" value="${a(s)}">`;
    if ("textarea" === i) u = `<textarea class="textarea" id="${c}" name="${t}" ${r} ${n} rows="${d.rows || 3}">${a(s)}</textarea>`;else if ("select" === i) u = `<select class="select" id="${c}" name="${t}" ${n} ${d.attrs || ""}>${(d.options || []).map(t => {
      const e = Array.isArray(t) ? t[0] : t.value ?? t,
        i = Array.isArray(t) ? t[1] : t.label ?? t;
      return `<option value="${a(e)}" ${String(e) === String(s ?? "") ? "selected" : ""}>${a(i)}</option>`;
    }).join("")}</select>`;else if ("checks" === i) u = `<div class="checks">${(d.options || []).map(e => {
      const i = Array.isArray(e) ? e[0] : e.value,
        d = Array.isArray(e) ? e[1] : e.label;
      return `<label><input type="checkbox" name="${t}" value="${a(i)}" ${(s || []).includes(i) ? "checked" : ""}> ${a(d)}</label>`;
    }).join("") || '<span class="muted2 small">暂无可选项</span>'}</div>`;else {
      if ("check" === i) return `<div class="${o}"><label class="checks" style="font-weight:600"><span style="display:flex;gap:7px;align-items:center;font-size:12px;color:var(--fg)"><input type="checkbox" data-single="1" name="${t}" ${s ? "checked" : ""}> ${a(e)}</span></label>${l}</div>`;
      u = `<input class="input" id="${c}" type="${i}" name="${t}" value="${a(s)}" ${r} ${n} ${d.attrs || ""}>`;
    }
    return `<div class="${o}"><label for="${c}">${a(e)}${d.required ? ' <span style="color:var(--err)">*</span>' : ""}</label>${u}${l}</div>`;
  }
  const Ee = (t, e = "未分配") => [["", e]].concat(st.where("users", e => t.includes(e.role) && e.active).map(t => [t.id, `${t.name}（${A[t.role].short}）`])),
    Te = t => Object.keys(t).map(e => [e, X(t, e)]);
  function Me(t, e = "") {
    return `<div class="empty"><b>${a(t)}</b>${a(e)}</div>`;
  }
  function Ne(t) {
    const e = t.filter(Boolean);
    return e.length ? `<details class="menu-wrap"><summary class="btn sm icon" style="list-style:none" title="更多操作">${I("more")}</summary><div class="menu">${e.map(t => `<button type="button" class="${t.danger ? "danger" : ""}" data-act="${t.act}" ${Object.entries(t.data || {}).map(([t, e]) => `data-${t}="${a(e)}"`).join(" ")}>${a(t.label)}</button>`).join("")}</div></details>` : "";
  }
  function Be(t, e, s, i = {}) {
    const d = Object.entries(i).map(([t, e]) => `data-${t}="${a(e)}"`).join(" ");
    return `<div class="tabs">${t.map(([t, i, n]) => `<button class="tab ${t === e ? "active" : ""}" data-act="${s}" data-tab="${t}" ${d}>${a(i)}${n ? `<span class="count ${n.hot ? "hot" : n.ok ? "ok" : ""}">${n.n ?? n}</span>` : ""}</button>`).join("")}</div>`;
  }
  /* FQ 任务排序：所有任务列表共用；排序方式记在本浏览器 */
  const fqTaskSort = {
    K: "fq2:taskSort",
    get() { try { const v = localStorage.getItem(this.K); return ["due", "student", "advisor"].includes(v) ? v : "due"; } catch (_) { return "due"; } },
    set(v) { try { localStorage.setItem(this.K, v); } catch (_) {} },
    sname: t => bt.student(t.studentId)?.name || "",
    aname(t) { const s = bt.student(t.studentId); return s && s.advisorId ? $t(s.advisorId) : ""; },
    cmpDue(x, y) {
      const k = t => Kt(t) ? (t.dueDate ? 1 : 0) : 2, a = k(x), b = k(y);
      if (a !== b) return a - b;
      if (a === 2) return String(y.dueDate || "").localeCompare(String(x.dueDate || ""));
      return String(x.dueDate || "").localeCompare(String(y.dueDate || "")) || String(x.title || "").localeCompare(String(y.title || ""), "zh");
    },
    sort(list, k) {
      const c = (x, y) => String(x).localeCompare(String(y), "zh");
      return list.sort((x, y) => k === "student" ? c(this.sname(x), this.sname(y)) || this.cmpDue(x, y) : k === "advisor" ? c(this.aname(x) || "~", this.aname(y) || "~") || c(this.sname(x), this.sname(y)) || this.cmpDue(x, y) : this.cmpDue(x, y));
    },
    bar(k) { return `<div class="task-sort"><span>排序</span>${[["due", "截止日期"], ["student", "学生"], ["advisor", "顾问"]].map(([v, l]) => `<button type="button" class="${v === k ? "on" : ""}" data-act="task-sort" data-k="${v}">${l}</button>`).join("")}</div>`; },
    last: null,
    reset() { this.last = null; },
    group(t, k, n) {
      if (k === "due") return "";
      const g = k === "student" ? this.sname(t) : this.aname(t) || "未分配顾问";
      if (g === this.last) return "";
      this.last = g;
      return `<tr class="task-group"><td colspan="${n}">${a(g)}</td></tr>`;
    }
  };
  function Pe(t, e = {}) {
    const fqSort = !1 === e.showStudent ? "due" : fqTaskSort.get();
    t = fqTaskSort.sort(t.slice(), fqSort);
    const fqCols = 4 + (!1 === e.showStudent ? 0 : 1) + (e.noCtx ? 0 : 1) + (e.compact ? 0 : 1);
    return t.length ? (!1 === e.showStudent ? "" : fqTaskSort.bar(fqSort)) + `<div class="table-wrap"><table><thead><tr><th>任务</th>${!1 === e.showStudent ? "" : "<th>学生</th>"}${e.noCtx ? "" : "<th>院校 / 平台</th>"}${e.compact ? "" : "<th>负责人</th>"}<th>截止</th><th>状态</th><th></th></tr></thead><tbody>${(fqTaskSort.reset(), t).map(t => fqTaskSort.group(t, fqSort, fqCols) + function (t, e = {}) {
      const {
          showStudent: s = !0,
          compact: i = !1
        } = e,
        d = bt.student(t.studentId),
        n = Kt(t) ? Wt(t) : [],
        o = ce.taskStatus(t) ? `<select class="select sm" data-act="task-status" data-id="${t.id}">${Object.keys(q).map(e => `<option value="${e}" ${e === t.status ? "selected" : ""}>${q[e][0]}</option>`).join("")}</select>` : Q(q, t.status),
        l = t.dueDate ? `<span class="${Kt(t) ? h(t.dueDate, 3) : ""}">${p(t.dueDate)}</span> <span class="muted2 tiny">${Kt(t) ? v(t.dueDate) : ""}</span>` : '<span class="muted2">无日期</span>';
      return `<tr>\n    <td><div class="td-main">${a(t.title)} ${t.blocked ? `<span class="pill err" title="${a(t.blockedReason)}">受阻</span>` : ""}${n.length ? `<span class="pill warn plain" title="${a(n.map(t => t.title).join("；"))}">等待前置</span>` : ""}${t.orderOverride ? '<span class="pill plain" title="完成时前置任务尚未完成，已确认跳过">跳过顺序</span>' : ""}${!t.dueDate && Kt(t) ? '<span class="pill err plain">需定日期</span>' : ""}</div>\n      <div class="td-sub">${e.noCtx && !t.applicationId && t.submissionId ? a(It(bt.sub(t.submissionId))) + " · " : ""}${a(O[t.category] || "")}${t.blocked && t.blockedReason ? " · " + a(t.blockedReason) : ""}${n.length ? " · 前置：" + a(n.map(t => t.title).join("、")) : ""}${t.note ? " · " + a(t.note) : ""}${t.documentId && bt.doc(t.documentId) ? ` · <a href="#/doc/${a(t.documentId)}">文书：${a(bt.doc(t.documentId).title)}</a>` : ""}</div>${function (t) {
        const e = (t.links || []).map(t => {
          if ("doc" === t.type) {
            const e = bt.doc(t.id);
            if (!e) return "";
            const s = st.get("versions", e.currentVersionId);
            return `<button class="tag" style="cursor:pointer" data-act="go" data-href="#/doc/${e.id}">${I("file")} ${a(e.title)}${s ? " V" + s.no : ""}</button>`;
          }
          const e = st.get("materials", t.id);
          return e ? `<button class="tag" style="cursor:pointer" data-act="mat-open" data-id="${e.id}">${I("folder")} ${a(e.title)}</button>` : "";
        }).filter(Boolean);
        return e.length ? `<div class="row mt8" style="gap:4px">${e.join("")}</div>` : "";
      }(t)}</td>\n    ${s ? `<td><button class="linkbtn" data-act="go" data-href="#/student/${t.studentId}/tasks">${a(d?.name || "—")}</button></td>` : ""}\n    ${e.noCtx ? "" : `<td>${t.applicationId ? `<button class="linkbtn" data-act="go" data-href="#/app/${t.applicationId}">${a(Zt(t))}</button>` : a(Zt(t))}</td>`}\n    ${i ? "" : `<td>${a($t(t.assigneeId))}</td>`}\n    <td class="nowrap">${l}</td>\n    <td>${o}</td>\n    <td class="actions">${ce.taskEdit(t) ? `<button class="btn sm" data-act="task-edit" data-id="${t.id}">编辑</button>` : ""}</td>\n  </tr>`;
    }(t, e)).join("")}</tbody></table></div>` : Me(e.emptyTitle || "没有任务", e.emptyText || "");
  }
  function Re(t) {
    const e = t => Kt(t) && Wt(t).length ? 1 : 0;
    return t.sort((t, s) => Kt(s) - Kt(t) || e(t) - e(s) || $(t.dueDate, s.dueDate));
  }
  function Fe(t, {
    showStudent: e = !0
  } = {}) {
    const s = bt.student(t.studentId),
      i = st.get("versions", t.currentVersionId),
      d = "revising" === t.status ? Gt(t) : null;
    return `<button class="doc-card" data-act="go" data-href="#/doc/${t.id}">\n    <div class="row between"><span class="title">${a(t.title)}</span>${ue(t) ? '<span class="pill warn plain">待我处理</span>' : ""}</div>\n    <div class="meta">${e ? a(s?.name || "") + " · " : ""}${a(Ut(t))}</div>\n    <div class="meta">${i ? "V" + i.no + " · " : "尚无版本 · "}${a($t(t.writerId))}${t.dueDate ? ' · 截止 <span class="' + ("final" !== t.status ? h(t.dueDate, 5) : "") + '">' + p(t.dueDate) + "</span>" : ""}</div>\n    ${d ? `<div class="meta" style="color:var(--err)">退回意见：${a(d.comment.slice(0, 60))}</div>` : ""}\n  </button>`;
  }
  function Ve(t) {
    return `<div class="avatar">${a((t || "?").slice(0, 1))}</div>`;
  }
  const Ue = t => "text" === t?.kind;
  // M2：kind:"upload" 为上传到 R2 的文件（历史 kind:"file" 是外部网盘链接，语义不变）。
  const fqIsUpload = t => "upload" === t?.kind && !!t.upload?.key;
  const fqUploadHref = t => "/api/files/" + String(t.upload.key).split("/").map(encodeURIComponent).join("/");
  const fqFileSize = n => n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round((n || 0) / 1024)) + " KB";
  function ze(t) {
    return Ue(t) ? `在线正文 · ${t.words || w(t.text)} words` : fqIsUpload(t) ? `${t.upload.name} · ${fqFileSize(t.upload.size)}` : t.fileName || "网盘文件";
  }
  function He(t, e = "btn sm", s = "") {
    return t ? Ue(t) ? `<button type="button" class="${e}" data-act="ver-view" data-id="${t.id}">${s || "查看正文"}</button>` : fqIsUpload(t) ? `<a class="${e}" href="${a(fqUploadHref(t))}" download>${s || "下载"} ${I("download")}</a>` : `${S(t.link) ? `<a class="${e}" href="${a(S(t.link))}" target="_blank" rel="noopener">${s || "打开"} ${I("external")}</a>` : '<span class="small muted2">链接无效</span>'}` : "";
  }
  function Ge(t, e = 420) {
    return `<div class="doc-text" style="max-height:${e}px">${a(t.text || "")}</div><div class="row between mt8"><span class="tiny muted2">${t.words || w(t.text)} / ${x} words</span><button type="button" class="btn sm" data-act="ver-copy" data-id="${t.id}">复制正文</button></div>`;
  }
  function Je(t, e, s, {
    cls: i = "",
    href: d = ""
  } = {}) {
    return `<${d ? `button class="stat" data-act="go" data-href="${d}"` : 'div class="stat"'}><div class="stat-label">${a(t)}</div><div class="stat-val ${i}">${e}</div><div class="stat-foot">${a(s)}</div></${d ? "button" : "div"}>`;
  }
  function Ye() {
    const t = new Date().getHours();
    return t < 11 ? "早上好" : t < 14 ? "中午好" : t < 18 ? "下午好" : "晚上好";
  }
  const Ke = {
    q: "",
    status: "active",
    advisor: ""
  };
  function Ze(t, {
    showStudent: e = !1
  } = {}) {
    return t.length ? `<div class="table-wrap"><table><thead><tr><th>文书</th>${e ? "<th>学生</th>" : ""}<th>用于</th><th>文书老师</th><th>当前版本</th><th>状态</th><th>截止</th></tr></thead><tbody>${t.map(t => {
      const s = st.get("versions", t.currentVersionId);
      return `<tr class="click" data-act="go" data-href="#/doc/${t.id}"><td><div class="td-main">${a(t.title)} ${ue(t) ? '<span class="pill warn plain">待我处理</span>' : ""}</div><div class="td-sub">${a(X(F, t.type))}</div></td>\n      ${e ? `<td>${a(bt.student(t.studentId)?.name)}</td>` : ""}\n      <td class="small">${a(Ut(t))}</td><td>${a($t(t.writerId))}</td><td>${s ? `V${s.no}<div class="td-sub">${Ue(s) ? "在线正文 · " + (s.words || 0) + " words" : "文件"}</div>` : '<span class="muted2">—</span>'}</td><td>${Ht(t)}</td>\n      <td>${t.dueDate && "final" !== t.status ? `<span class="${h(t.dueDate, 5)}">${p(t.dueDate)}</span>` : p(t.dueDate)}</td></tr>`;
    }).join("")}</tbody></table></div>` : Me("还没有文书");
  }
  function We(t, {
    showStudent: e = !1,
    manage: s = () => !1
  } = {}) {
    return t.length ? `<div class="table-wrap"><table><thead><tr><th>文件</th>${e ? "<th>学生</th>" : ""}<th>用于</th><th>最新版本</th><th>状态</th><th>意见</th><th></th></tr></thead><tbody>${t.map(t => {
      const i = t.versions?.[t.versions.length - 1],
        d = t.feedback || [],
        n = d[d.length - 1];
      return `<tr><td><div class="td-main"><button class="linkbtn" data-act="mat-open" data-id="${t.id}">${a(t.title)}</button></div><div class="td-sub">${a(X(H, t.kind))}</div></td>\n      ${e ? `<td>${a(bt.student(t.studentId)?.name)}</td>` : ""}\n      <td class="small">${(t.applicationIds || []).map(t => a(ft(bt.app(t)))).join("、") || '<span class="muted2">通用</span>'}</td>\n      <td>${i ? `${Ue(i) ? `<button type="button" class="linkbtn small" data-act="ver-view" data-id="${i.id}">V${i.no}</button>` : fqIsUpload(i) ? `<a href="${a(fqUploadHref(i))}" download class="small">V${i.no} ${I("download")}</a>` : S(i.link) ? `<a href="${a(S(i.link))}" target="_blank" rel="noopener" class="small">V${i.no} ${I("external")}</a>` : `<span class="small muted2">V${i.no} · 链接无效</span>`}<div class="td-sub">${p(i.at)}</div>` : '<span class="muted2">—</span>'}</td>\n      <td>${Q(G, t.status)}</td>\n      <td class="small">${n ? `<span class="${"changes" === n.verdict ? "date-red" : ""}">${a(n.author || n.source)}：${a(n.text.slice(0, 26))}${n.text.length > 26 ? "…" : ""}</span>` : '<span class="muted2">—</span>'}</td>\n      <td class="actions">${s(t) ? `<button class="btn sm" data-act="mat-version" data-id="${t.id}">新版本</button> <button class="btn sm" data-act="mat-feedback" data-id="${t.id}">登记意见</button>` : `<button class="btn sm" data-act="mat-open" data-id="${t.id}">查看</button>`}</td></tr>`;
    }).join("")}</tbody></table></div>` : Me("还没有登记文件");
  }
  function Xe(t, e) {
    return t.length ? `<div class="table-wrap"><table><thead><tr><th>作曲家</th><th>作品</th><th>时长</th><th>用于</th><th>状态</th><th></th></tr></thead><tbody>${t.map(t => `<tr><td class="td-main">${a(t.composer)}</td><td>${a(t.title)}${t.note ? `<div class="td-sub">${a(t.note)}</div>` : ""}</td><td>${a(t.duration || "—")}</td><td class="small">${(t.applicationIds || []).map(t => a(ft(bt.app(t)))).join("、")}${t.round ? ` · ${a(t.round)}` : ""}</td><td>${Q(J, t.status)}</td><td class="actions">${e ? `<button class="btn sm" data-act="rep-edit" data-id="${t.id}">编辑</button>` : ""}</td></tr>`).join("")}</tbody></table></div>` : Me("还没有曲目");
  }
  function Qe(t) {
    return `<section class="panel">${Me("无法打开", t)}<div class="row" style="justify-content:center;padding-bottom:20px"><button class="btn" data-act="go" data-href="#/home">${le() ? "返回我的申请" : "返回工作台"}</button></div></section>`;
  }
  const ts = {
    mine: !1,
    student: ""
  };
  const es = {
      q: "",
      student: "",
      kind: "",
      status: ""
    },
    ss = {
      scope: "mine",
      status: "open",
      student: "",
      category: "",
      q: ""
    };
  function as(e = "users") {
    if (!de()) return Qe("只有申请主管可以进入系统设置。");
    const s = [["users", "账号与分配"], ["collect", "收款码"], ["templates", "任务模板"], ["schools", "院校要求库"], ["data", "数据"]].concat(t ? [["audit", "操作日志"]] : []),
      i = "collect" === e ? fqFeeCollectPanel() : "templates" === e ? function () {
        const t = st.all("templates");
        return `<div class="panel-head"><div><h3>任务模板</h3><p>顾问确认院校要求后，系统按这些模板列出候选任务，由顾问逐条勾选生成。截止日 = 相关官方截止 + 偏移天数（负数为提前）；“前置”只做顺序提示，不强制。修改模板只影响之后生成的任务。</p></div><button class="btn primary sm" data-act="tpl-new">${I("plus")} 新增模板</button></div>\n    <div class="table-wrap"><table><thead><tr><th>任务</th><th>类别</th><th>适用</th><th>范围</th><th>偏移</th><th>完成联动</th><th>状态</th><th></th></tr></thead><tbody>${t.map(t => `<tr><td class="td-main">${a(t.title)}</td><td>${a(O[t.category])}</td><td class="small">${a(Z[t.cond])}</td><td class="small">${a(K[t.scope] || t.scope)}${(t.after || []).length ? `<div class="td-sub">前置：${a(t.after.map(t => st.get("templates", t)?.title || t).join("、"))}</div>` : ""}</td><td>${t.offset > 0 ? "+" : ""}${t.offset} 天</td><td class="small">${a(W[t.effect || ""])}</td><td>${!1 !== t.active ? '<span class="pill ok">启用</span>' : '<span class="pill">停用</span>'}</td><td class="actions"><button class="btn sm" data-act="tpl-edit" data-id="${t.id}">编辑</button></td></tr>`).join("")}</tbody></table></div>`;
      }() : "schools" === e ? function () {
        const e = it(),
          s = e.schools || [],
          i = s.filter(t => !!fqSafeLogoUrl(t.logo)).length,
          d = s.filter(t => Array.isArray(t.portals) && t.portals.some(t => S(t?.url))).length;
        return `<div class="panel-head"><div><h3>院校要求库</h3><p>${t ? "院校库保存在服务器，按需下发" : st.reqdb ? "当前使用导入的院校库" : "当前使用系统内置院校库"} · ${s.length} 所学校 · ${s.reduce((t, s) => t + (s.recordCount ?? e.records.filter(t => t.school === s.id).length), 0)} 条要求 · 导出日期 ${a(e.exportedAt || "—")}</p></div><div class="row"><button class="btn sm" data-act="reqdb-export">${I("download")} 导出 JSON</button><button class="btn sm primary" data-act="reqdb-import">${I("upload")} 导入 JSON</button>${!t && st.reqdb ? '<button class="btn sm" data-act="reqdb-reset">恢复内置</button>' : ""}</div></div>
    <div class="fq-reqdb-kpi"><span class="pill ${i === s.length && s.length ? "ok" : "info"}">校徽 Logo：${i} / ${s.length}</span><span class="pill ${d === s.length && s.length ? "ok" : "warn"}">网申 Portal：${d} / ${s.length}</span><span class="muted2">点击右侧「编辑 Logo / Portal」可上传校徽（PNG/WebP/JPEG）或维护多平台网申入口与院校代码</span></div>
    <div class="table-wrap"><table><thead><tr><th>院校</th><th>校徽</th><th>网申入口（Portals）</th><th>申请系统</th><th>截止（院校库）</th><th>记录数</th><th>核实日期</th><th></th></tr></thead><tbody>${s.map(t => {
          const s = !!fqSafeLogoUrl(t.logo),
            i = (Array.isArray(t.portals) ? t.portals : []).filter(t => S(t?.url));
          return `<tr><td><div class="fq-sch-cell">${fqSchoolLogo(t, 32)}<div><div class="td-main">${a(t.abbr)} · ${a(t.zh)}</div><div class="td-sub">${a(t.en)}</div></div></div></td><td>${s ? '<span class="pill ok">已配</span>' : '<span class="pill plain">待补</span>'}</td><td class="small">${i.length ? `<div class="row" style="gap:4px;flex-wrap:wrap"><span class="pill ok">${i.length} 个入口</span>${i.slice(0, 2).map(t => `<span class="tag">${a(fqPlatformInfo(t.platform)?.short || t.label)}</span>`).join("")}${i.length > 2 ? `<span class="tiny muted2">+${i.length - 2}</span>` : ""}</div>` : S(t.web) ? '<span class="pill warn">仅官网</span>' : '<span class="pill plain">待补</span>'}</td><td class="small">${a(t.system || "")}</td><td class="small">${(t.deadlines || []).map(t => (t.d ? p(t.d) : "未公布") + (t.p ? "（" + a(t.p) + "）" : "")).join("<br>")}</td><td>${t.recordCount ?? e.records.filter(e => e.school === t.id).length}</td><td>${a(t.verified || "")}</td><td class="actions"><button class="btn sm" data-act="reqdb-school-edit" data-id="${a(t.id)}">${I("edit")} Logo / Portal</button></td></tr>`;
        }).join("")}</tbody></table></div>`;
      }() : "data" === e ? t ? `<div class="panel-body stack">\n    <div class="notice info">${I("shield")}<div><strong>数据保存在 Cloudflare D1 数据库</strong>所有成员共用同一份数据；每位用户只会收到自己有权查看的内容。建议每周导出一次备份，备份文件包含全部学生资料，请妥善保管。</div></div>\n    <div class="grid cols-2">\n      <div class="card"><div class="card-title">备份与恢复</div><div class="card-meta">导出全部数据（不含密码）为 JSON；恢复会替换服务器上的全部数据。</div><div class="row mt12"><button class="btn" data-act="data-export">${I("download")} 导出备份</button><button class="btn" data-act="data-import">${I("upload")} 从备份恢复</button></div></div>\n      <div class="card"><div class="card-title">演示数据与清空</div><div class="card-meta">载入演示数据用于培训；清空会删除全部学生数据与非主管账号。两者都不可撤销。</div><div class="row mt12"><button class="btn" data-act="data-reset">载入演示数据</button><button class="btn danger" data-act="data-clear">清空全部数据</button></div></div>\n    </div></div>` : `<div class="panel-body stack">\n    <div class="notice info">${I("shield")}<div><strong>本地预览版：数据只保存在这台电脑的这个浏览器里</strong>部署到 Cloudflare 后，数据存放在服务器数据库，所有成员看到同一份数据。</div></div>\n    <div class="grid cols-2">\n      <div class="card"><div class="card-title">备份与恢复</div><div class="card-meta">导出全部数据为 JSON；恢复会替换当前浏览器中的全部数据。</div><div class="row mt12"><button class="btn" data-act="data-export">${I("download")} 导出备份</button><button class="btn" data-act="data-import">${I("upload")} 从备份恢复</button></div></div>\n      <div class="card"><div class="card-title">演示数据</div><div class="card-meta">恢复演示数据会覆盖当前全部数据；清空会保留主管账号与任务模板。</div><div class="row mt12"><button class="btn" data-act="data-reset">恢复演示数据</button><button class="btn danger" data-act="data-clear">清空全部数据</button></div></div>\n    </div></div>` : "audit" === e ? is ? `<div class="panel-head"><div><h3>操作日志</h3><p>最近 300 条：登录、账号变更、数据修改、导入导出。用于安全审计。</p></div></div>\n    <div class="table-wrap"><table><thead><tr><th>时间</th><th>操作人</th><th>操作</th><th>对象</th><th>说明</th></tr></thead><tbody>${is.map(t => `<tr><td class="nowrap small">${m(t.at)}</td><td>${a(t.name || "—")}</td><td>${"login-fail" === t.action ? '<span class="pill err">登录失败</span>' : a(ds[t.action] || t.action)}</td><td class="small">${a(ns[t.tbl] || t.tbl || "")} ${a(t.rec_id || "")}</td><td class="small">${a(t.detail || "")}</td></tr>`).join("") || '<tr><td colspan="5" class="muted2">暂无</td></tr>'}</tbody></table></div>` : (ge.call("GET", "/admin/audit").then(t => {
        is = t.rows, Vs(), setTimeout(() => {
          is = null;
        }, 3e4);
      }).catch(t => Ae(t.message, {
        error: !0
      })), `<div class="panel-body">${Me("正在加载…")}</div>`) : function () {
        const e = st.all("users"),
          s = e => {
            const s = e.studentId ? bt.student(e.studentId) : null,
              i = "advisor" === e.role ? st.where("students", t => t.advisorId === e.id && "active" === t.status).length + " 名学生" : "writer" === e.role ? st.where("documents", t => t.writerId === e.id && "final" !== t.status && !t.archived).length + " 份文书进行中" : "student" === e.role ? s ? s.name + " · " + s.season : "未关联学生" : "";
            return `<tr><td><div class="td-main">${a(e.name)}</div><div class="td-sub">登录名 ${a(e.username)}${t ? " · " + (e.lastLogin ? "最近登录 " + m(e.lastLogin) : "从未登录") : ""}</div></td><td>${A[e.role].label}</td><td class="small">${a(i)}</td><td>${e.active ? '<span class="pill ok">启用</span>' : '<span class="pill">已停用</span>'}${t && e.active && e.mustChange ? ' <span class="pill warn">待首次改密</span>' : ""}</td>\n      <td class="actions"><button class="btn sm" data-act="user-edit" data-id="${e.id}">编辑</button> ${e.id !== ae().id ? `<button class="btn sm" data-act="user-toggle" data-id="${e.id}">${e.active ? "停用" : "启用"}</button>` : ""} <button class="btn sm" data-act="user-reset" data-id="${e.id}">重置密码</button></td></tr>`;
          };
        return `<div class="panel-head"><div><h3>账号</h3><p>${t ? "新建或重置后，系统生成一次性初始密码，对方首次登录必须修改。停用会立即强制下线。" : "本地预览版为演示登录，不校验密码；部署到服务器后由这里开设账号、发放初始密码。"}</p></div><button class="btn primary sm" data-act="user-new">${I("plus")} 新建账号</button></div>\n    <div class="table-wrap"><table><thead><tr><th>姓名</th><th>角色</th><th>负责 / 关联</th><th>状态</th><th></th></tr></thead><tbody>\n    ${["supervisor", "advisor", "writer", "student"].map(t => (t => e.filter(e => e.role === t))(t).map(s).join("")).join("")}</tbody></table></div>\n    <div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>学生分配</h3><p>每位学生一名负责顾问，可有多名文书老师</p></div></div>\n    <div class="table-wrap"><table><thead><tr><th>学生</th><th>负责顾问</th><th>文书老师</th><th></th></tr></thead><tbody>${st.where("students", t => "active" === t.status).map(t => `<tr><td class="td-main">${a(t.name)}</td><td>${a($t(t.advisorId))}</td><td>${a((t.writerIds || []).map($t).join("、") || "未分配")}</td><td class="actions"><button class="btn sm" data-act="student-edit" data-id="${t.id}">调整</button></td></tr>`).join("")}</tbody></table></div>`;
      }();
    return `<div class="page-head"><div><h2>系统设置<em>Settings</em></h2><p>账号由主管统一开设与停用；学生账号只能查看自己的进度并确认文书。</p></div></div>\n    <section class="panel">${Be(s, e, "settings-tab")}${i}</section>`;
  }
  let is = null;
  const ds = {
      login: "登录",
      "login-fail": "登录失败",
      "password-change": "修改密码",
      create: "新增",
      update: "修改",
      delete: "删除",
      "user-create": "开设账号",
      "user-update": "修改账号",
      "user-reset": "重置密码",
      export: "导出备份",
      import: "恢复备份",
      demo: "载入演示数据",
      clear: "清空数据",
      setup: "系统初始化",
      "reqdb-export": "导出院校库",
      "reqdb-import": "导入院校库",
      "reqdb-import-merge": "合并导入院校库",
      "reqdb-logo-upload": "上传院校 Logo",
      "reqdb-logo-delete": "删除院校 Logo",
      "reqdb-school-create": "新增院校",
      "reqdb-school-update": "更新院校信息",
      "reqdb-school-delete": "删除院校",
      "reqdb-record-create": "新增院校要求",
      "reqdb-record-update": "修改院校要求",
      "reqdb-record-delete": "删除院校要求",
      "reqdb-taxonomy-update": "更新国家/分类",
      "student-purge": "彻底删除学生",
      "file-upload": "上传文书文件",
      "file-download": "下载文书文件",
      "file-orphan-cleanup": "清理孤儿文件",
      "fee-create": "新建费用单",
      "fee-edit": "修改费用单",
      "fee-send": "发送费用单",
      "fee-cancel": "取消费用单",
      "fee-claim": "学生确认已付款",
      "fee-confirm": "确认收到款项",
      "fee-unconfirm": "撤销收款确认",
      "fee-reject": "退回付款核实",
      "fee-disburse": "登记已代缴",
      "fee-file-upload": "上传费用凭证",
      "fee-collect-settings": "更新收款码"
    },
    ns = {
      students: "学生",
      applications: "申请",
      submissions: "提交",
      rounds: "考试轮次",
      tasks: "任务",
      documents: "文书",
      versions: "文书版本",
      reviews: "文书审核",
      materials: "文件",
      repertoire: "曲目",
      files: "存储文件",
      recommenders: "推荐人",
      refRequests: "推荐信",
      activity: "动态",
      templates: "模板",
      users: "账号",
      feeBills: "费用单",
      meta: "系统配置"
    };
  function os(t) {
    return zt(t) ? ["已提交", "ok"] : {
      drafting: ["老师撰写中", ""],
      revising: ["老师修改中", ""],
      advisor_review: ["老师审核中", ""],
      supervisor_review: ["老师审核中", ""],
      student_review: ["待你确认", "warn"],
      final: ["已定稿", "ok"]
    }[t.status] || ["—", ""];
  }
  function ls(t) {
    const e = t || ae().studentId,
      s = bt.student(e);
    if (!s) return Qe("账号尚未关联学生档案，请联系你的顾问。");
    const i = !!t,
      allApps = bt.appsOf(e),
      d = allApps.filter(t => !t.withdrawn),
      withdrawnApps = allApps.filter(t => t.withdrawn),
      n = bt.docsOf(e),
      o = n.filter(t => "student_review" === t.status && (Vt(t).length > 0 || (!t.submissionId && !(t.applicationIds || []).length))),
      sentBills = st.where("feeBills", b => b.studentId === e && b.status === "sent"),
      l = d.flatMap(t => Et(t).filter(t => "deadline" !== t.kind || t.verified).map(e => Object.assign({
        app: t
      }, e))).filter(t => u(t.date) >= -30).sort((t, e) => $(t.date, e.date)),
      r = d.filter(t => ["conditional", "unconditional", "waitlist"].includes(t.outcome?.type)),
      c = st.where("activity", t => t.studentId === e && t.studentVisible).sort((t, e) => String(e.at).localeCompare(String(t.at))).slice(0, 8),
      m = bt.user(s.advisorId),
      intakeStatus = s.intake?.status || "not_started",
      intakePending = ["not_started", "draft"].includes(intakeStatus),
      allClear = !intakePending && !o.length && !sentBills.length;
    return `${i ? `<div class="notice info" style="margin-bottom:14px">${I("user")}<div><strong>学生视角预览：${a(s.name)} 登录后看到的就是这个页面</strong>不显示内部目标日期、任务、备注和未核实的截止日期。预览中按钮不可用。<button class="linkbtn" data-act="go" data-href="#/student/${e}" style="margin-left:8px">返回学生工作区</button></div></div>` : ""}\n  <div class="portal">\n    <div class="page-head"><div><h2>${i ? a(s.name) : "你好，" + a(s.name)}<em>${a(s.englishName || "")}</em></h2><p>${a(s.season)} · ${"PG" === s.level ? "研究生" : "本科"} · ${a(ot(s.majorId))} · 共 ${d.length} 所院校</p></div>\n      <div class="card" style="min-width:220px"><div class="tiny muted2">你的申请顾问</div><div class="card-title">${a(m?.name || "—")}</div><div class="tiny muted2">有任何问题请直接联系顾问</div></div></div>\n\n    ${allClear ? `<div class="notice ok" style="margin-bottom:14px">${I("check")}<div><strong>当前无需你操作，老师正在按计划推进</strong>基础信息、文书确认与费用单均无待办项；有新进展我们会在这里通知你。</div></div>` : ""}\n    ${sentBills.length ? `<section class="panel" style="margin-bottom:14px;border-color:#E9C995"><div class="panel-head"><div><h3>${I("folder")} 待付款费用单</h3><p>有 ${sentBills.length} 张费用单等待你付款并上传凭证，请尽快核对处理。</p></div><span class="count hot">${sentBills.length}</span></div>\n      <div class="list">${sentBills.map(b => `<div class="item"><div class="mark warn">${I("folder")}</div><div class="main"><div class="title">${a(b.title)}</div><div class="meta">应付 ¥${fqFeeMoney(b.totalFen)} · 识别码 ${a(b.refCode || "")}</div></div><div class="side"><button class="btn primary sm" data-act="go" data-href="#/fees" ${i ? "disabled" : ""}>去查看并付款</button></div></div>`).join("")}</div></section>` : ""}\n    ${o.length ? `<section class="panel" style="margin-bottom:14px;border-color:#E9C995"><div class="panel-head"><div><h3>${I("file")} 需要你确认的文书</h3><p>请打开文件仔细阅读，确认无误后点击“确认定稿”；如需修改，请写下你的意见。</p></div><span class="count hot">${o.length}</span></div>\n      <div class="list">${o.map(t => `<div class="item"><div class="mark warn">${I("file")}</div><div class="main"><div class="title">${a(t.title)}</div><div class="meta">用于 ${a(Ut(t))}</div></div><div class="side"><button class="btn primary sm" data-act="go" data-href="#/doc/${t.id}" ${i ? "disabled" : ""}>查看并确认</button></div></div>`).join("")}</div></section>` : ""}\n    ${(() => {
      const t = intakeStatus,
        sec = fe(s),
        filled = sec.filter(t => t.filled).length,
        desc = {
          not_started: "申请开始前，请在线填写你的基础信息、经历与文书素材。顾问会核对，并用于填写申请表和撰写文书。",
          draft: `已填写 ${filled} / ${sec.length} 个部分，内容会自动保存。填好后请提交给顾问。`,
          submitted: "已提交，顾问正在核对。如需更正可直接修改。",
          updated: "你修改了已提交的内容，顾问会重新核对。",
          verified: "顾问已核对，如有新成绩或获奖可随时更新。"
        }[t];
      return `<section class="panel" style="margin-bottom:14px;${intakePending ? "border-color:#E9C995" : ""}"><div class="panel-head" style="${intakePending ? "" : "border-bottom:0"}"><div><h3>${I("user")} 基础信息采集表</h3><p>${a(desc)}</p></div><div class="row">${Q(pe, t)}<button class="btn ${intakePending ? "primary" : ""} sm" data-act="go" data-href="#/intake" ${i ? "disabled" : ""}>${"not_started" === t ? "开始填写" : "draft" === t ? "继续填写" : "查看 / 修改"}</button></div></div>\n        ${intakePending ? `<div class="panel-body"><div class="progress"><span style="width:${Math.round(filled / sec.length * 100)}%"></span></div></div>` : ""}</section>`;
    })()}\n\n    ${r.length ? `<section class="panel" style="margin-bottom:14px"><div class="panel-head"><div><h3>${I("award")} 录取结果</h3></div></div><div class="list">${r.map(t => `<div class="item"><div class="mark ${"waitlist" === t.outcome.type ? "warn" : "ok"}">${I("award")}</div><div class="main"><div class="title">${a(gt(t))} · ${a(t.program || "")}</div><div class="meta">${a(X(B, t.outcome.type))} · ${p(t.outcome.date)}${t.outcome.conditions ? " · 条件：" + a(t.outcome.conditions) : ""}</div></div><div class="side">${"waitlist" === t.outcome.type ? '<span class="pill warn">等待补录通知</span>' : Q(P, t.decision?.type || "pending")}</div></div>`).join("")}</div></section>` : ""}\n\n    <div class="grid cols-main"><div>\n      <div style="margin-bottom:8px"><b style="color:var(--accent)">各院校进度</b></div>\n      ${d.map(t => {
      const e = t.outcome?.type || "pending",
        s = St(t).filter(jt),
        nextDt = Et(t).filter(t => ("deadline" !== t.kind || t.verified) && u(t.date) >= -30)[0],
        lang = Mt(t),
        sch = dt(t.schoolId) || t,
        pStrip = fqPortalStripHtml(sch, t.level, {
          disabled: i,
          max: 3
        });
      return `<div class="app-card"><div class="row between"><div class="fq-sch-cell">${fqSchoolLogo(sch, 40)}<div><div class="card-title">${a(gt(t))} <span class="muted2" style="font-weight:500">${a(ft(t))}</span></div><div class="card-meta">${a(t.program || "")} · ${a(ot(t.majorId))}</div></div></div><div class="row" style="gap:6px;flex-wrap:wrap">${t.schoolId && dt(t.schoolId) ? `<button type="button" class="btn sm" data-act="go" data-href="#/library/${a(t.schoolId)}" ${i ? "disabled" : ""}>${I("book")} 查看院校要求 →</button>` : ""}${"pending" !== e ? Q(B, e) : ""}</div></div>\n      <div class="mt12">${_t(t)}</div>\n      <div class="row mt12" style="gap:14px">\n        <span class="small"><span class="muted2">现在：</span><b>${a(function (t) {
        const e = Dt(t);
        return {
          planning: "老师正在核对院校要求",
          preparing: "正在准备申请材料"
        }[e.key] || e.label;
      }(t))}</b></span>\n        ${s.map(t => `<span class="small"><span class="muted2">${a(It(t.sub))}已于</span> ${p(t.sub.submittedAt)} <span class="muted2">提交</span>${t.sub.receivedAt ? ` <span class="muted2">· 学校已于 ${p(t.sub.receivedAt)} 确认收到</span>` : ""}${t.sub.ref ? ` <span class="muted2">· 编号 ${a(t.sub.ref)}</span>` : ""}</span>`).join("")}\n        ${nextDt ? `<span class="small"><span class="muted2">${u(nextDt.date) < 0 ? "已逾期：" : "下一个日期："}</span><b class="${h(nextDt.date)}">${p(nextDt.date)}</b> ${a(nextDt.label)}${u(nextDt.date) < 0 ? ` <span class="date-red">（已逾期 ${Math.abs(u(nextDt.date))} 天，请联系顾问确认）</span>` : ""}</span>` : ""}\n        ${lang && "na" !== lang.status ? `<span class="small"><span class="muted2">语言：</span><span class="pill ${"ok" === lang.status ? "ok" : "gap" === lang.status ? "err" : "warn"}">${a(lang.text)}</span></span>` : ""}\n      </div>\n      ${pStrip}\n      ${t.outcome?.conditions ? `<div class="notice info mt12" style="margin-bottom:0">${I("award")}<div><strong>录取条件</strong>${a(t.outcome.conditions)}</div></div>` : ""}\n    </div>`;
    }).join("") || `<div class="app-card">${Me("顾问还在为你规划院校")}</div>`}\n      ${withdrawnApps.length ? `<details class="card mt12"><summary class="small muted" style="cursor:pointer;font-weight:700">已撤回院校（${withdrawnApps.length} 所）</summary><div class="stack tight mt8">${withdrawnApps.map(w => `<div class="row between small muted"><span>${a(gt(w))} · ${a(w.program || "")}</span><span class="pill">已撤回</span></div>`).join("")}</div></details>` : ""}\n    </div><div class="stack">\n      <section class="panel"><div class="panel-head"><div><h3>${I("calendar")} 接下来的日期</h3><p>考试安排与已核实的截止日期</p></div></div><div class="list">${l.slice(0, 8).map(t => `<div class="item"><div class="mark ${u(t.date) < 0 ? "err" : u(t.date) <= 7 ? "warn" : ""}">${I("exam" === t.kind ? "music" : "clock")}</div><div class="main"><div class="title">${a(ft(t.app))} · ${a(t.label)}</div><div class="meta ${u(t.date) < 0 ? "date-red" : ""}">${u(t.date) < 0 ? `已逾期 ${Math.abs(u(t.date))} 天，请联系顾问确认` : v(t.date)}</div></div><div class="side"><b class="small ${h(t.date)}">${p(t.date)}</b></div></div>`).join("") || Me("近期没有安排")}</div></section>\n      <section class="panel"><div class="panel-head"><div><h3>${I("file")} 我的文书</h3></div></div><div class="list">${n.map(t => {
      const e = os(t),
        s = ce.seeDoc(t) || i;
      return `<div class="item ${s && !i ? "click" : ""}" ${s && !i ? `data-act="go" data-href="#/doc/${t.id}"` : ""}><div class="main"><div class="title">${a(t.title)}</div><div class="meta">${a(Ut(t))}${!s ? ' · <span class="muted2">待老师提交后开放阅读确认</span>' : ""}</div></div><div class="side"><span class="pill ${e[1]}">${e[0]}</span></div></div>`;
    }).join("") || Me("暂无文书")}</div></section>\n      <section class="panel"><div class="panel-head"><div><h3>${I("clock")} 最近动态</h3></div></div><div class="panel-body"><div class="timeline">${c.map(t => `<div class="tl"><i class="info"></i><div><div class="t">${a(t.text)}</div><div class="m">${p(t.at)}</div></div></div>`).join("") || '<span class="small muted2">暂无</span>'}</div></div></section>\n    </div></div>\n  </div>`;
  }
  function rs(t, e = "你没有权限执行这个操作。") {
    return !!t || (Ae(e, {
      error: !0
    }), !1);
  }
  const cs = () => it().taxonomy.majors.map(t => [t.id, t.zh + " · " + t.en]),
    us = [["UG", "本科"], ["PG", "研究生"]];
  function ps(t) {
    const e = !t.id;
    return `<div class="form-grid">\n    ${Le("name", "中文姓名", t.name, "text", {
      required: !0
    })}${Le("englishName", "英文姓名 / 拼音", t.englishName)}\n    ${Le("season", "申请季", t.season || "2027 Fall", "text", {
      required: !0
    })}${Le("level", "申请层次", t.level || "UG", "select", {
      options: us
    })}\n    ${Le("majorId", "专业方向", t.majorId || "piano", "select", {
      options: cs()
    })}${Le("currentSchool", "当前学校", t.currentSchool)}\n    ${de() || ne() ? `<div class="form-section">分配</div>${de() ? Le("advisorId", "负责顾问", t.advisorId || "", "select", {
      options: Ee(["advisor", "supervisor"]),
      required: !0
    }) : ""}${Le("writerIds", "文书老师", t.writerIds || [], "checks", {
      full: !de(),
      options: st.where("users", t => "writer" === t.role && t.active).map(t => [t.id, t.name])
    })}` : ""}\n    ${e ? `<div class="form-section">学生账号</div>${Le("createAccount", "同时开设学生账号（学生只能看自己的进度并确认文书）", !0, "check", {
      full: !0
    })}${Le("username", "学生登录名", "", "text", {
      placeholder: "如 lin.yuxi",
      hint: "创建后由系统自动生成初始密码"
    })}` : ""}\n  </div>`;
  }
  // M2：浏览器给 .pages/.md 等的 File.type 常为空，按扩展名给出服务端白名单中的 Content-Type。
  const fqUploadTypes = {
    pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    pages: "application/vnd.apple.pages", txt: "text/plain", md: "text/markdown", rtf: "application/rtf",
    jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png"
  };
  async function fqUploadFile(documentId, file, type) {
    const r = await fetch("/api/files?documentId=" + encodeURIComponent(documentId), {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": type, "X-File-Name": encodeURIComponent(file.name), "X-FQ": "1" },
      body: file
    });
    let data = {};
    try { data = await r.json(); } catch (_) {}
    if (!r.ok || !data.upload) throw new Error(data.error || "HTTP " + r.status);
    return data.upload;
  }
  const ms = {
    "task-sort"(t) {
      fqTaskSort.set(t.dataset.k), Vs();
    },
    "student-new"() {
      rs(de() || ne()) && Oe({
        title: "新建学生",
        sub: "学生档案的其余信息可以在“学生档案”中补充",
        body: ps({}),
        submitLabel: "创建",
        onSubmit: e => {
          const s = st.put("students", {
              id: i("stu"),
              name: e.name,
              englishName: e.englishName,
              season: e.season,
              level: e.level,
              majorId: e.majorId,
              currentSchool: e.currentSchool,
              status: "active",
              advisorId: de() ? e.advisorId : ae().id,
              writerIds: (de() || ne()) && e.writerIds || [],
              intake: {
                status: "not_started",
                changes: []
              },
              skipTpl: [],
              profile: {
                nameZh: e.name,
                nameEn: e.englishName,
                guardians: [],
                education: [{
                  stage: "初中"
                }, {
                  stage: "高中 / 当前学校",
                  schoolZh: e.currentSchool
                }],
                tests: [],
                activities: [],
                awards: [],
                files: {},
                accounts: []
              }
            }),
            a = e.username || "stu" + Date.now().toString(36);
          Jt(s.id, null, "建立学生档案", !1), e.createAccount && (t ? st.flush().then(() => ge.call("POST", "/users", {
            name: s.name,
            username: a,
            role: "student",
            studentId: s.id
          })).then(t => {
            st.data.users.push(t.user), Se([{
              name: s.name,
              username: t.user.username,
              password: t.password
            }], "学生账号已开设");
          }).catch(t => Ae("学生账号开设失败：" + t.message, {
            error: !0
          })) : st.put("users", {
            id: i("u"),
            name: s.name,
            role: "student",
            username: a,
            studentId: s.id,
            active: !0
          })), Ae("已创建 " + s.name), Rs("#/student/" + s.id);
        }
      });
    },
    "student-edit"(t) {
      const e = bt.student(t.dataset.id);
      rs(e && ce.manage(e.id)) && Oe({
        title: "编辑学生",
        body: ps(e),
        onSubmit: t => {
          Object.assign(e, {
            name: t.name,
            englishName: t.englishName,
            season: t.season,
            level: t.level,
            majorId: t.majorId,
            currentSchool: t.currentSchool
          }), de() && (e.advisorId = t.advisorId), (de() || ne()) && (e.writerIds = t.writerIds || []), st.put("students", e), Vs();
        }
      });
    },
    "student-archive"(t) {
      const e = bt.student(t.dataset.id);
      if (!rs(e && ce.manage(e.id))) return;
      const s = "archived" === e.status ? "active" : "archived";
      De("archived" === s ? `归档后 ${a(e.name)} 不再出现在在申列表和工作台，数据完整保留，可随时恢复。` : `把 ${a(e.name)} 恢复为在申学生？`, () => {
        st.patch("students", e.id, {
          status: s
        }), Vs();
      });
    },
    "student-delete"(e) {
      const s = bt.student(e.dataset.id);
      rs(s && de()) && De(`彻底删除 <b>${a(s.name)}</b> 及其全部申请、任务、文书、文件登记和账号？此操作不可恢复。日常请使用“归档”。`, () => {
        if (t) return void st.chain.then(() => ge.call("DELETE", "/students/" + encodeURIComponent(s.id))).then(() => st.load()).then(() => {
          Ae("已彻底删除 " + s.name), Rs("#/students"), Vs();
        }).catch(t => Ae("删除失败：" + t.message, {
          error: !0,
          ms: 7e3
        }));
        const e = bt.appsOf(s.id).map(t => t.id),
          a = st.where("documents", t => t.studentId === s.id).map(t => t.id),
          i = bt.recsOf(s.id).map(t => t.id),
          d = (t, e) => st.where(t, e).forEach(e => st.remove(t, e.id));
        d("applications", t => t.studentId === s.id), d("submissions", t => t.studentId === s.id), d("rounds", t => e.includes(t.applicationId)), d("tasks", t => t.studentId === s.id), d("versions", t => a.includes(t.documentId)), d("reviews", t => a.includes(t.documentId)), d("documents", t => t.studentId === s.id), d("materials", t => t.studentId === s.id), d("repertoire", t => t.studentId === s.id), d("refRequests", t => i.includes(t.recommenderId)), d("recommenders", t => t.studentId === s.id), d("activity", t => t.studentId === s.id), d("users", t => t.studentId === s.id), st.remove("students", s.id), Ae("已删除"), Rs("#/students");
      }, {
        danger: !0,
        yes: "彻底删除"
      });
    },
    "activity-new"(t) {
      const e = t.dataset.sid;
      rs(ce.manage(e)) && Oe({
        title: "添加动态记录",
        body: `<div class="form-grid">${Le("text", "内容", "", "textarea", {
          full: !0,
          required: !0
        })}${Le("applicationId", "相关院校", "", "select", {
          options: [["", "通用"]].concat(bt.appsOf(e).map(t => [t.id, yt(t)]))
        })}${Le("visible", "学生可见", !1, "check")}</div>`,
        onSubmit: t => {
          Jt(e, t.applicationId, t.text, t.visible), Vs();
        }
      });
    },
    "app-new"(t) {
      const e = t.dataset.sid,
        s = bt.student(e);
      rs(s && ce.manage(e)) && Oe({
        title: "添加院校申请",
        sub: `${s.name} · 选择院校后自动带出申请平台、截止日期与考试路径；创建后均可修改，也可以再添加提交项`,
        wide: !0,
        body: `<div class="form-grid">\n      ${Le("schoolId", "院校", "", "select", {
          options: [["", "请选择院校"]].concat(it().schools.map(t => [t.id, `${t.abbr} · ${t.zh}`]), [["__custom", "其他院校（手动填写）"]]),
          required: !0,
          attrs: 'data-act="app-school-change"'
        })}${Le("schoolName", "院校名称（手动）", "", "text", {
          placeholder: "仅“其他院校”需要填写，如 IU Jacobs"
        })}\n      ${Le("level", "学位层次", s.level, "select", {
          options: us,
          attrs: 'data-act="app-school-change"'
        })}${Le("majorId", "专业方向", s.majorId, "select", {
          options: cs(),
          attrs: 'data-act="app-school-change"'
        })}\n      ${Le("program", "具体项目名称", "", "text", {
          placeholder: "如 BMus (Hons)",
          required: !0
        })}${Le("internalDeadline", "内部目标日期（仅内部可见）", "", "date")}\n      <div class="form-section">第一个提交项（之后可在申请页添加更多，如 IU 的大学申请 + 音乐学院申请）</div>\n      ${Le("platform", "申请平台", "school_portal", "select", {
          options: Te(C),
          hint: '<span id="platHint">共用平台（UCAS / Common App）会并入该学生已有的同一平台提交记录。</span>'
        })}${Le("subName", "平台名称（学校自有系统时填写）", "", "text", {
          placeholder: "如 Jacobs Supplemental Application"
        })}\n      <div class="field"><label>官方截止（院校库）</label><div class="small" id="dlHint" style="padding-top:6px">选择院校后显示</div></div><div></div>\n      ${Le("rounds", "考试 / 录像轮次（每所学校单独提交）", [], "checks", {
          full: !0,
          options: Object.keys(L).map(t => [t, X(L, t)]),
          hint: '<span id="roundHint">可稍后在申请页面调整。</span>'
        })}\n    </div>`,
        submitLabel: "添加",
        onSubmit: t => {
          if ("__custom" === t.schoolId && !t.schoolName) return Ae("请填写院校名称", {
            error: !0
          }), !1;
          const s = {
              id: i("app"),
              studentId: e,
              schoolId: "__custom" === t.schoolId ? "" : t.schoolId,
              schoolName: "__custom" === t.schoolId ? t.schoolName : "",
              program: t.program,
              majorId: t.majorId,
              level: t.level,
              internalDeadline: t.internalDeadline,
              reqConfirmed: null,
              outcome: {
                type: "pending"
              },
              decision: {
                type: "pending"
              },
              skipTpl: [],
              parts: []
            },
            o_dls = s.schoolId ? mt(s) : [],
            a = o_dls.length ? fqPickBestDeadline(o_dls, ["app"], l(), s.program) || o_dls.find(t => t.d && !fqDeadlineKinds(t).every(t => ["pre", "rec", "doc"].includes(t))) || o_dls.find(t => t.d) : null,
            r_mediaDl = o_dls.length ? fqPickBestDeadline(o_dls, ["pre", "rec"], l(), s.program) || a : null;
          s.parts.push(hs(e, t.platform, t.subName, "主申请", a ? {
            date: a.d,
            verified: !1,
            note: a.p ? `院校库预填（${a.p}），待核实` : "院校库预填，待核实"
          } : {
            date: "",
            verified: !1,
            note: ""
          })), st.put("applications", s);
          const d = vt(s.schoolId, s.level);
          for (const n of t.rounds || []) st.put("rounds", {
            id: i("rd"),
            studentId: e,
            applicationId: s.id,
            kind: n,
            platform: L[n].media && d ? `${d}（${ft(s)}）` : "",
            deadline: ["prescreen", "recorded", "portfolio"].includes(n) && (r_mediaDl?.d || a?.d) || "",
            date: "",
            location: "",
            status: L[n].media ? "preparing" : "waiting",
            note: ""
          });
          Jt(e, s.id, `添加院校申请：${yt(s)}`, !0);
          const n = s.parts[0];
          n.needsAdd ? Ae(`${It(bt.sub(n.submissionId))} 已提交过：本校标记为“需在平台添加志愿”，添加后请在申请页确认`, {
            ms: 8e3
          }) : Ae("已添加，请核对院校要求"), Rs(`#/app/${s.id}/requirements`);
        }
      });
    },
    "app-edit"(t) {
      const e = bt.app(t.dataset.id);
      rs(e && ce.manage(e.studentId)) && Oe({
        title: "编辑申请项目",
        sub: "申请平台与截止日期在“提交项”中修改",
        body: `<div class="form-grid">\n      ${Le("program", "项目名称", e.program, "text", {
          required: !0
        })}${Le("majorId", "专业方向", e.majorId, "select", {
          options: cs()
        })}\n      ${Le("level", "学位层次", e.level, "select", {
          options: us
        })}${Le("internalDeadline", "内部目标日期", e.internalDeadline, "date")}\n      ${e.schoolId ? "" : Le("schoolName", "院校名称", e.schoolName)}\n    </div>`,
        onSubmit: t => {
          Object.assign(e, {
            program: t.program,
            majorId: t.majorId,
            level: t.level,
            internalDeadline: t.internalDeadline
          }), e.schoolId || (e.schoolName = t.schoolName), st.put("applications", e), Vs();
        }
      });
    },
    "app-withdraw"(t) {
      const e = bt.app(t.dataset.id);
      if (rs(e && ce.manage(e.studentId))) return e.withdrawn ? (st.patch("applications", e.id, {
        withdrawn: null
      }), Jt(e.studentId, e.id, "恢复申请：" + yt(e), !0), void Vs()) : void Oe({
        title: "撤回申请",
        sub: yt(e),
        body: Le("reason", "原因", "", "textarea", {
          required: !0
        }),
        submitLabel: "撤回",
        danger: !0,
        onSubmit: t => {
          st.patch("applications", e.id, {
            withdrawn: {
              at: d(),
              reason: t.reason
            }
          });
          for (const t of st.where("tasks", t => t.applicationId === e.id && Kt(t))) st.patch("tasks", t.id, {
            status: "na"
          });
          Jt(e.studentId, e.id, "撤回申请：" + yt(e), !0), Vs();
        }
      });
    },
    "app-delete"(t) {
      const e = bt.app(t.dataset.id);
      rs(e && de()) && De(`彻底删除 ${a(yt(e))} 及其考试轮次与任务？此操作用于纠正误建，不可恢复。`, () => {
        st.where("rounds", t => t.applicationId === e.id).forEach(t => st.remove("rounds", t.id)), st.where("tasks", t => t.applicationId === e.id).forEach(t => st.remove("tasks", t.id));
        const t = (e.parts || []).map(t => t.submissionId);
        st.remove("applications", e.id), t.forEach(bs), Rs("#/student/" + e.studentId);
      }, {
        danger: !0,
        yes: "彻底删除"
      });
    },
    "part-new"(t) {
      const e = bt.app(t.dataset.id);
      rs(e && ce.manage(e.studentId)) && fs(e, null);
    },
    "part-edit"(t) {
      const e = bt.app(t.dataset.id);
      rs(e && ce.manage(e.studentId)) && fs(e, (e.parts || []).find(e => e.id === t.dataset.part));
    },
    "part-delete"(t) {
      const e = bt.app(t.dataset.id);
      if (!rs(e && ce.manage(e.studentId))) return;
      if ((e.parts || []).length <= 1) return Ae("每个申请至少保留一个提交项；如需更换平台，请编辑该提交项", {
        error: !0
      });
      const s = e.parts.find(e => e.id === t.dataset.part);
      De(`从 ${a(ft(e))} 移除提交项“${a(s.label)} · ${a(It(bt.sub(s.submissionId)))}”？`, () => {
        e.parts = e.parts.filter(t => t.id !== s.id), st.put("applications", e), bs(s.submissionId), Vs();
      }, {
        danger: !0,
        yes: "移除"
      });
    },
    "part-added"(t) {
      const e = bt.app(t.dataset.id);
      if (!rs(e && ce.manage(e.studentId))) return;
      const s = e.parts.find(e => e.id === t.dataset.part);
      s.addedAt = l(), st.put("applications", e), Jt(e.studentId, e.id, `已在 ${It(bt.sub(s.submissionId))} 中添加 ${ft(e)} 志愿`, !0), Vs();
    },
    "deadline-adopt"(t) {
      const e = bt.app(t.dataset.id);
      if (!rs(e && ce.manage(e.studentId))) return;
      const s = (e.parts || []).find(e => e.id === t.dataset.part);
      s && (s.deadline = {
        date: t.dataset.date,
        verified: !0,
        note: "院校库，已核实"
      }, st.put("applications", e), Ae("已采用为「" + s.label + "」的官方截止"), Vs());
    },
    "req-confirm"(t) {
      const e = bt.app(t.dataset.id);
      if (!rs(e && ce.manage(e.studentId))) return;
      const s = document.getElementById("reqForm"),
        a = s ? _e(s) : {};
      let i = [];
      try {
        i = JSON.parse(document.getElementById("langOpts").value);
      } catch (t) {}
      const n = i.length ? i[Number(a.lang || 0)] : null;
      st.patch("applications", e.id, {
        reqConfirmed: {
          at: d(),
          by: ae().id,
          ids: a.ids || [],
          lang: n
        }
      }), Jt(e.studentId, e.id, `核对 ${ft(e)} 院校要求`, !1), gs(bt.app(e.id));
    },
    "plan-open"(t) {
      const e = bt.app(t.dataset.id);
      rs(e && ce.manage(e.studentId)) && gs(e);
    },
    "sub-edit"(t) {
      const e = bt.sub(t.dataset.id);
      if (!rs(e && ce.manage(e.studentId))) return;
      const s = t.dataset.status || e.status,
        i = xt(e) ? [] : function (t) {
          const e = bt.appsOfSub(t.id),
            s = e.map(t => t.id),
            a = [],
            i = st.where("documents", e => !e.archived && (e.submissionId === t.id || !kt(t) && (e.applicationIds || []).some(t => s.includes(t)) && !e.submissionId));
          for (const t of i) "final" !== t.status && a.push(`文书“${t.title}”尚未定稿（${X(U, t.status)}）`);
          for (const e of st.where("refRequests", e => e.target === "sub:" + t.id && "submitted" !== e.status)) a.push(`推荐人 ${st.get("recommenders", e.recommenderId)?.name || ""} 的推荐信尚未提交`);
          for (const t of e) t.reqConfirmed || a.push(`${ft(t)} 的院校要求尚未核对`);
          const d = bt.student(t.studentId);
          return ["submitted", "verified"].includes(d?.intake?.status) || a.push("学生基础信息采集表尚未提交或核对"), a;
        }(e);
      Oe({
        title: It(e) + " · 提交状态",
        sub: (kt(e) ? "共用平台，覆盖：" : "用于：") + wt(e) + "。这里更新后，所有覆盖院校的进度同步变化。",
        body: `\n      ${i.length ? `<div class="notice" id="subChecks">${I("alert")}<div><strong>标记“已提交”前，以下事项尚未完成</strong>${i.map(t => "· " + a(t)).join("<br>")}<div class="mt8"><label class="row small" style="gap:6px"><input type="checkbox" data-single="1" name="ack"> 我已了解，仍按实际情况标记</label></div></div></div>` : ""}\n      <div class="form-grid">\n      ${Le("status", "状态", s, "select", {
          options: Te(_)
        })}${Le("ref", "申请编号 / Personal ID", e.ref)}\n      ${Le("submittedAt", "提交日期", e.submittedAt || (["submitted", "received"].includes(s) ? l() : ""), "date")}${Le("receivedAt", "学校确认收到日期", e.receivedAt || ("received" === s ? l() : ""), "date")}\n      ${kt(e) ? "" : Le("name", "平台名称", e.name, "text")}${Le("note", "备注", e.note, "text", {
          full: kt(e)
        })}${Le("portalUrl", "自定义平台入口网址（留空则自动匹配院校库或通用平台）", e.portalUrl || "", "url", {
          full: !0,
          placeholder: "https://..."
        })}</div>`,
        onSubmit: t => {
          const s = Ft.submission(e, t.status);
          if (s) return Ae(s, {
            error: !0
          }), !1;
          if (["submitted", "received"].includes(t.status) && !xt(e) && i.length && !t.ack) return Ae("请先勾选“我已了解”，或先完成上面的事项", {
            error: !0
          }), !1;
          const rawUrl = String(t.portalUrl || "").trim();
          if (rawUrl && !fqValidHttpUrl(rawUrl)) return Ae("平台入口网址须为合法的 http:// 或 https:// 链接且不超过 500 字", {
            error: !0
          }), !1;
          t.portalUrl = rawUrl ? fqValidHttpUrl(rawUrl) : "";
          "received" !== t.status || t.submittedAt || (t.submittedAt = t.receivedAt || l()), ["submitted", "received"].includes(t.status) && !t.submittedAt && (t.submittedAt = l()), "received" !== t.status || t.receivedAt || (t.receivedAt = l()), ["submitted", "received"].includes(t.status) || (t.submittedAt = "", t.receivedAt = "");
          const a = e.status;
          delete t.ack, Object.assign(e, t), st.put("submissions", e), function (t) {
            const e = [];
            xt(t) && e.push("submission:submitted"), "received" === t.status && e.push("submission:received");
            for (const s of st.where("tasks", s => s.submissionId === t.id && e.includes(s.effect) && Kt(s))) st.patch("tasks", s.id, {
              status: "done",
              doneAt: d()
            });
          }(e), a !== t.status && ["submitted", "received"].includes(t.status) && Jt(e.studentId, null, `${It(e)}${"received" === t.status ? " 学校已确认收到申请" : " 申请已提交"}（${wt(e)}）`, !0), Vs();
        }
      });
    },
    "round-new"(t) {
      const e = bt.app(t.dataset.id);
      rs(e && ce.manage(e.studentId)) && ks({
        studentId: e.studentId,
        applicationId: e.id,
        kind: "prescreen",
        status: "preparing",
        platform: vt(e.schoolId)
      });
    },
    "round-edit"(t) {
      const e = st.get("rounds", t.dataset.id);
      rs(e && ce.manage(e.studentId)) && ks(e);
    },
    "outcome-edit"(t) {
      const e = bt.app(t.dataset.id);
      rs(e && ce.manage(e.studentId)) && Oe({
        title: "录取结果与学生决定",
        sub: yt(e),
        body: `<div class="form-grid">\n      ${Le("outcome", "录取结果", e.outcome?.type || "pending", "select", {
          options: Te(B)
        })}${Le("outcomeDate", "通知日期", e.outcome?.date || "", "date")}\n      ${Le("conditions", "录取条件 / 说明", e.outcome?.conditions || "", "textarea", {
          full: !0
        })}\n      ${Le("decision", "学生决定", e.decision?.type || "pending", "select", {
          options: Te(P)
        })}${Le("decisionDate", "决定日期", e.decision?.date || "", "date")}</div>`,
        onSubmit: t => {
          const s = Ft.outcome(e, t.outcome) || Ft.decision(e, t.decision, t.outcome);
          if (s) return Ae(s, {
            error: !0
          }), !1;
          const a = e.outcome?.type;
          e.outcome = {
            type: t.outcome,
            date: "pending" !== t.outcome ? t.outcomeDate || l() : "",
            conditions: t.conditions
          }, e.decision = {
            type: t.decision,
            date: "pending" !== t.decision ? t.decisionDate || l() : ""
          }, st.put("applications", e), a !== t.outcome && "pending" !== t.outcome && Jt(e.studentId, e.id, `${ft(e)}：${X(B, t.outcome)}`, !0), Vs();
        }
      });
    },
    "task-new"(t) {
      const e = t.dataset.sid || ce.students().find(t => ce.manage(t.id))?.id;
      rs(e && ce.manage(e), "请先在你负责的学生下创建任务。") && xs({
        studentId: e,
        applicationId: t.dataset.app || "",
        assigneeId: ae().id,
        status: "todo",
        category: "other"
      });
    },
    "task-edit"(t) {
      const e = st.get("tasks", t.dataset.id);
      rs(e && ce.taskEdit(e)) && xs(e);
    },
    "task-delete"(t) {
      const e = st.get("tasks", t.dataset.id);
      rs(e && ce.taskEdit(e)) && De(`删除任务“${a(e.title)}”？${e.templateId ? "这是模板生成的任务，删除后“按模板补充”时不会再默认勾选它。" : ""}如果只是不再需要，也可以改为“不适用”。`, () => {
        e.templateId && e.scopeKey && Qt(e.scopeKey, e.templateId);
        for (const t of st.where("tasks", t => (t.dependsOn || []).includes(e.id))) st.patch("tasks", t.id, {
          dependsOn: t.dependsOn.filter(t => t !== e.id)
        });
        st.remove("tasks", e.id), Vs();
      }, {
        danger: !0,
        yes: "删除"
      });
    },
    "doc-new"(t) {
      const e = t.dataset.sid || ce.students().find(t => ce.manage(t.id))?.id;
      rs(e && ce.manage(e)) && js({
        studentId: e,
        type: "ps",
        writerId: (bt.student(e).writerIds || [])[0] || "",
        needStudentConfirm: !0,
        applicationIds: t.dataset.app ? [t.dataset.app] : []
      }, !t.dataset.sid);
    },
    "doc-edit"(t) {
      const e = bt.doc(t.dataset.id);
      rs(e && ce.docMeta(e)) && js(e, !1);
    },
    "doc-archive"(t) {
      const e = bt.doc(t.dataset.id);
      rs(e && ce.docMeta(e)) && De(`归档“${a(e.title)}”？归档后不再出现在看板和学生页面，版本记录保留。`, () => {
        st.patch("documents", e.id, {
          archived: !0
        }), Rs("#/student/" + e.studentId + "/docs");
      });
    },
    "doc-edit-body"(button) {
      const doc = bt.doc(button.dataset.id);
      if (!rs(doc && de() && !doc.archived && doc.status !== 'final')) return;
      const version = st.get('versions',doc.currentVersionId);
      const base = doc.updatedAt, versionId = doc.currentVersionId || null;
      Oe({title:'修改文书正文', sub:doc.title+' · 保存为新版本，保留当前审核阶段',wide:true,
        body:`${version && !Ue(version) ? '<p class="notice">当前版本为外部文件，请将需要修改的正文粘贴到下方。原文件记录仍会保留。</p>' : ''}<textarea class="textarea" name="text" id="verTextArea" rows="18" required>${a(version?.text || '')}</textarea><div class="word-count" id="verCount">${w(version?.text || '')} / ${x} words</div>${Le('note','修改说明（可选）','','textarea',{rows:2})}`,
        submitLabel:'保存新版本',
        onSubmit: async values => {
          await st.flush();
          await ge.call('POST',`/documents/${encodeURIComponent(doc.id)}/revise`,{text:values.text,note:values.note,base,versionId});
          await st.load(); Vs(); Ae('已保存新版本，当前审核阶段保持不变');
        }
      });
    },
    "doc-proxy-confirm"(button) {
      const doc = bt.doc(button.dataset.id);
      if (!rs(doc && de() && doc.status === 'student_review' && !doc.archived)) return;
      const base = doc.updatedAt, versionId = doc.currentVersionId || null;
      Oe({title:'代学生确认定稿',sub:doc.title,
        body:`<p>你将以主管身份代学生确认当前版本 V${st.get('versions',versionId)?.no || ''}。系统会记录实际操作人，确认后文书定稿。</p>${Le('comment','代确认备注（可选）','','textarea',{rows:3})}`,
        submitLabel:'代学生确认',onSubmit: async values => {
          await st.flush(); await ge.call('POST',`/documents/${encodeURIComponent(doc.id)}/proxy-confirm`,{base,versionId,comment:values.comment});
          await st.load(); Vs(); Ae('已代学生确认，操作人已记录');
        }
      });
    },
    "ver-new"(t) {
      const e = bt.doc(t.dataset.id);
      if (!rs(e && ce.docUpload(e))) return;
      const s = Gt(e),
        d = bt.versionsOf(e.id)[0],
        n = t.dataset.mode || (d && fqIsUpload(d) ? "upload" : d && !Ue(d) ? "file" : "text"),
        o = d && Ue(d) ? d.text : "";
      Oe({
        title: "新版本",
        sub: e.title + " · 可以在系统里写正文（不超过 " + x + " words）、上传文件，或登记网盘链接",
        wide: !0,
        body: `${s && "revising" === e.status ? `<div class="notice err">${I("message")}<div><strong>需要回应的意见</strong>${a(s.comment)}</div></div>` : ""}\n      <div class="seg"><label><input type="radio" name="mode" value="text" data-act="ver-mode" ${"text" === n ? "checked" : ""}>${I("edit")} 在线输入正文</label><label><input type="radio" name="mode" value="file" data-act="ver-mode" ${"file" === n ? "checked" : ""}>${I("link")} 登记网盘链接</label><label><input type="radio" name="mode" value="upload" data-act="ver-mode" ${"upload" === n ? "checked" : ""}>${I("upload")} 上传文件</label></div>\n      <div id="verUpload" class="form-grid" ${"upload" === n ? "" : "hidden"}><div class="field full"><input type="file" name="file" class="input" accept="${Object.keys(fqUploadTypes).map(t => "." + t).join(",")}"><div class="tiny muted2">支持 PDF、Word、Pages、TXT、Markdown、RTF、JPG、PNG，单个文件不超过 20 MB</div></div></div>\n      <div id="verText" ${"text" === n ? "" : "hidden"}>\n        <textarea class="textarea" name="text" id="verTextArea" rows="16" style="font:14px/1.7 Georgia,'Times New Roman','Songti SC',serif" placeholder="在这里撰写或粘贴文书正文">${a(o)}</textarea>\n        <div class="word-count" id="verCount">${w(o)} / ${x} words</div>\n        ${o ? `<div class="tiny muted2">已带入 V${d.no} 的正文，修改后保存为新版本；旧版本保留不变。</div>` : ""}\n      </div>\n      <div id="verFile" class="form-grid" ${"file" === n ? "" : "hidden"}>${Le("link", "网盘链接", "", "url", {
          full: !0,
          placeholder: "https://"
        })}${Le("fileName", "文件名", "", "text", {
          placeholder: "如 Lin_PS_V4.docx"
        })}</div>\n      <div class="form-grid">${Le("note", "本版修改说明", "", "textarea", {
          full: !0,
          required: "revising" === e.status,
          rows: 2,
          placeholder: "revising" === e.status ? "说明如何回应了退回意见" : ""
        })}\n      ${Le("submit", "revising" === e.status && "supervisor" === s?.stage ? "保存后直返主管复核" : "保存后直接送顾问审核", !0, "check", {
          full: !0
        })}</div>`,
        submitLabel: "保存版本",
        onSubmit: async (t, form) => {
          const s = (bt.versionsOf(e.id)[0]?.no || 0) + 1;
          let a;
          if ("upload" === t.mode) {
            const f = form?.querySelector('input[name="file"]')?.files?.[0];
            if (!f) return Ae("请选择要上传的文件", {
              error: !0
            }), !1;
            const ext = (f.name.split(".").pop() || "").toLowerCase();
            if (!fqUploadTypes[ext]) return Ae("不支持的文件类型：." + ext, {
              error: !0
            }), !1;
            if (f.size > 20 * 1024 * 1024) return Ae("文件超过 20 MB 上限", {
              error: !0
            }), !1;
            let up;
            try {
              up = await fqUploadFile(e.id, f, fqUploadTypes[ext]);
            } catch (err) {
              return Ae("上传失败：" + err.message, {
                error: !0
              }), !1;
            }
            a = {
              id: i("v"),
              documentId: e.id,
              studentId: e.studentId,
              no: s,
              kind: "upload",
              upload: up,
              fileName: up.name,
              note: t.note,
              createdBy: ae().id
            };
          } else if ("text" === t.mode) {
            const n = w(t.text);
            if (!t.text) return Ae("请输入正文", {
              error: !0
            }), !1;
            if (n > x) return Ae(`正文 ${n} words，超过 ${x} words 上限`, {
              error: !0
            }), !1;
            if (d && Ue(d) && d.text === t.text) return Ae("正文与上一版本相同", {
              error: !0
            }), !1;
            a = {
              id: i("v"),
              documentId: e.id,
              studentId: e.studentId,
              no: s,
              kind: "text",
              text: t.text,
              words: n,
              note: t.note,
              createdBy: ae().id
            };
          } else {
            if (!/^https?:\/\//i.test(t.link || "")) return Ae("请填写以 http:// 或 https:// 开头的网盘链接", {
              error: !0
            }), !1;
            a = {
              id: i("v"),
              documentId: e.id,
              studentId: e.studentId,
              no: s,
              kind: "file",
              link: t.link,
              fileName: t.fileName,
              note: t.note,
              createdBy: ae().id
            };
          }
          st.put("versions", a), e.currentVersionId = a.id, st.put("documents", e), t.submit ? ys(e) : Ae("已保存 V" + s), Vs();
        }
      });
    },
    "ver-view"(t) {
      const e = st.get("versions", t.dataset.id);
      if (!e) return;
      const s = bt.doc(e.documentId);
      Oe({
        title: `${s?.title || "文书"} · V${e.no}`,
        sub: `在线正文 · ${$t(e.createdBy)} · ${m(e.createdAt)}${e.note ? " · " + e.note : ""}`,
        wide: !0,
        cancelLabel: "关闭",
        body: Ge(e, 560)
      });
    },
    "ver-copy"(t) {
      const e = st.get("versions", t.dataset.id);
      e && (navigator.clipboard?.writeText(e.text || "") || Promise.reject()).then(() => Ae("已复制正文"), () => Ae("浏览器不允许自动复制，请手动选择文字复制", {
        error: !0
      }));
    },
    "doc-submit"(t) {
      const e = bt.doc(t.dataset.id);
      rs(e && ce.docSubmit(e)) && (ys(e), Vs());
    },
    "doc-review"(t) {
      const e = bt.doc(t.dataset.id),
        s = t.dataset.stage,
        a = t.dataset.decision,
        d = "advisor" === s ? ce.docAdvisorReview(e) : "supervisor" === s ? ce.docSupervisorReview(e) : ce.docStudentReview(e);
      if (!rs(e && d)) return;
      const n = st.get("versions", e.currentVersionId),
        fqFast = "fast" === e.workflowMode && "ps" !== e.type,
        o = {
          approve: {
            advisor: fqFast ? (e.needStudentConfirm ? "快速定稿，发给学生确认" : "快速定稿") : "通过，送主管定稿",
            supervisor: e.needStudentConfirm ? "定稿，发给学生确认" : "定稿",
            student: "确认定稿"
          },
          changes: {
            advisor: "退回修改",
            supervisor: "退回修改",
            student: "提出修改"
          }
        };
      Oe({
        title: o[a][s],
        sub: `${e.title} · V${n?.no || ""}`,
        danger: "changes" === a,
        submitLabel: o[a][s],
        body: Le("comment", "changes" === a ? "修改意见（文书老师会看到）" : "备注（可选）", "", "textarea", {
          required: "changes" === a,
          rows: 4
        }) + ("student" === s && "approve" === a ? '<div class="small muted">确认后，这份文书将作为最终版本用于提交。</div>' : ""),
        onSubmit: async values => {
          await st.flush();
          await ge.call('POST',`/documents/${encodeURIComponent(e.id)}/review`,{base:e.updatedAt,versionId:n?.id || null,stage:s,decision:a,comment:values.comment});
          await st.load();
          if ("student" === s && "changes" === a) {
            Rs("#/home");
            Ae("修改意见已发送给顾问与文书老师");
          } else {
            Vs();
            Ae("student" === s ? "已确认定稿" : "已提交审核");
          }
        }
      });
    },
    "doc-reopen"(t) {
      const e = bt.doc(t.dataset.id);
      rs(e && ce.docReopen(e)) && Oe({
        title: "重新打开修改",
        sub: e.title + " · 已定稿的文书重新进入修改流程",
        body: Le("comment", "原因 / 修改要求", "", "textarea", {
          required: !0
        }),
        submitLabel: "重新打开",
        onSubmit: async t => {
          await st.flush();
          await ge.call("POST", `/documents/${encodeURIComponent(e.id)}/review`, {
            base: e.updatedAt,
            versionId: e.currentVersionId || null,
            stage: de() ? "supervisor" : "advisor",
            decision: "changes",
            comment: t.comment
          });
          await st.load(), Vs(), Ae("已重新打开修改");
        }
      });
    },
    "mat-new"(t) {
      const e = t.dataset.sid;
      rs(ce.manage(e)) && As({
        studentId: e,
        kind: "video",
        status: "review",
        applicationIds: t.dataset.app ? [t.dataset.app] : [],
        versions: [],
        feedback: []
      });
    },
    "doc-derive"(t) {
      const src = bt.doc(t.dataset.id);
      if (!rs(src && ce.manage(src.studentId))) return;
      const derivedType = "ps" === src.type ? "supplemental" : src.type;
      js({
        studentId: src.studentId,
        type: derivedType,
        title: src.title + "（单校变体）",
        submissionId: null,
        applicationIds: [],
        writerId: src.writerId,
        dueDate: src.dueDate || "",
        wordLimit: src.wordLimit || "",
        needStudentConfirm: !!src.needStudentConfirm,
        workflowMode: "ps" === derivedType ? "standard" : (src.workflowMode || (["cv", "artist_statement", "other"].includes(derivedType) ? "fast" : "standard")),
        parentDocumentId: src.id,
        brief: src.brief ? `基于主稿《${src.title}》定制修改：\n` + src.brief : `基于主稿《${src.title}》定制修改`
      }, !1);
    },
    "mat-import-intake"(t) {
      const sid = t.dataset.sid, stu = bt.student(sid);
      if (!rs(stu && ce.manage(sid))) return;
      const s11 = ve.find(x => "s11" === x.id)?.checklist;
      const rows = s11?.rows || [], files = stu.profile?.files || {};
      const kindMap = ["passport", "transcript", "language", "cv", "repertoire_list", "video", "certificate", "other"];
      const existing = bt.matsOf(sid);
      let added = 0, skipped = 0;
      rows.forEach((label, idx) => {
        const entry = files[idx] || {};
        if ("na" === entry.status) return;
        const hasInfo = "provided" === entry.status || "pending" === entry.status || entry.fileName || entry.link || entry.note;
        if (!hasInfo) return;
        const kind = kindMap[idx] || "other";
        const title = entry.fileName?.trim() || label;
        const dup = existing.some(m => m.sourceIntakeIdx === idx || (m.kind === kind && m.title === title));
        if (dup) { skipped++; return; }
        const validLink = S(entry.link || "");
        const rec = st.put("materials", {
          id: i("m"),
          studentId: sid,
          title,
          kind,
          applicationIds: [],
          roundIds: [],
          status: validLink ? "review" : "collecting",
          note: entry.note || ("provided" === entry.status && !validLink ? "采集表已勾选提供，待补链接" : ""),
          sourceIntakeIdx: idx,
          versions: validLink ? [{ no: 1, link: validLink, fileName: entry.fileName || label, note: "从采集表导入", by: ae().id, at: d() }] : [],
          feedback: []
        });
        existing.push(rec);
        added++;
      });
      if (added) Jt(sid, null, `从采集表导入 ${added} 项申请材料`, !1);
      Ae(added ? `已导入 ${added} 项材料${skipped ? `（跳过 ${skipped} 项已有材料）` : ""}` : skipped ? `采集表材料均已导入（${skipped} 项）` : "采集表附件目录暂无可导入项");
      Vs();
    },
    "ref-matrix-cell"(t) {
      const rec = st.get("recommenders", t.dataset.rec), target = t.dataset.target;
      if (!rs(rec && target && ce.manage(rec.studentId))) return;
      const existing = st.where("refRequests", r => r.recommenderId === rec.id && r.target === target)[0];
      const order = ["not_invited", "invited", "submitted"];
      if (!existing) {
        const subId = target.startsWith("sub:") ? target.slice(4) : "";
        const appId = target.startsWith("app:") ? target.slice(4) : "";
        const due = subId ? Ct(subId) : appId ? (St(bt.app(appId))[0]?.deadline?.date || "") : "";
        st.put("refRequests", {
          id: i("rq"),
          recommenderId: rec.id,
          studentId: rec.studentId,
          target,
          status: "not_invited",
          invitedAt: "",
          dueAt: due || ""
        });
        Ae(`已建立 ${rec.name} 的推荐信请求`);
      } else {
        const nextSt = order[(order.indexOf(existing.status) + 1) % order.length];
        st.patch("refRequests", existing.id, {
          status: nextSt,
          invitedAt: existing.invitedAt || ("not_invited" !== nextSt ? l() : "")
        });
      }
      Vs();
    },
    "mat-edit"(t) {
      const e = st.get("materials", t.dataset.id);
      rs(e && ce.manage(e.studentId)) && As(e);
    },
    "mat-open"(t) {
      const e = st.get("materials", t.dataset.id);
      if (!e) return;
      const s = ce.manage(e.studentId),
        i = (e.versions || []).slice().reverse(),
        d = (e.feedback || []).slice().reverse();
      Oe({
        title: e.title,
        sub: `${bt.student(e.studentId)?.name} · ${X(H, e.kind)} · 用于 ${(e.applicationIds || []).map(t => ft(bt.app(t))).join("、") || "通用"}`,
        wide: !0,
        cancelLabel: "关闭",
        body: `<div class="row">${Q(G, e.status)}${e.note ? `<span class="small muted">${a(e.note)}</span>` : ""}</div>\n      <div class="grid cols-2"><div><b class="small" style="color:var(--accent)">版本</b><div class="stack tight mt8">${i.map(t => `<div class="card"><div class="row between"><b class="small">V${t.no} · ${a(t.fileName || "")}</b>${He(t)}</div><div class="card-meta">${m(t.at)} · ${a($t(t.by))}${t.note ? " · " + a(t.note) : ""}</div></div>`).join("") || '<span class="small muted2">暂无版本</span>'}</div></div>\n      <div><b class="small" style="color:var(--accent)">审核意见</b><div class="timeline mt8">${d.map(t => `<div class="tl"><i class="${"approve" === t.verdict ? "ok" : "changes" === t.verdict ? "err" : "info"}"></i><div><div class="t">${a(t.source)}${t.author ? " " + a(t.author) : ""} · ${"approve" === t.verdict ? "可以使用" : "changes" === t.verdict ? "需要重做" : "意见"}${t.versionNo ? " · V" + t.versionNo : ""}</div><div class="m">${m(t.at)} · 由 ${a($t(t.by))} 登记</div><div class="c">${a(t.text)}</div></div></div>`).join("") || '<span class="small muted2">暂无意见</span>'}</div></div></div>`,
        footExtra: s ? `<button type="button" class="btn sm" data-act="mat-version" data-id="${e.id}">新版本</button><button type="button" class="btn sm" data-act="mat-feedback" data-id="${e.id}">登记意见</button><button type="button" class="btn sm" data-act="mat-edit" data-id="${e.id}">编辑</button>` : ""
      });
    },
    "mat-version"(t) {
      const e = st.get("materials", t.dataset.id);
      rs(e && ce.manage(e.studentId)) && Oe({
        title: "登记新版本",
        sub: e.title,
        body: `<div class="form-grid">${Le("link", "网盘链接", "", "url", {
          required: !0,
          full: !0,
          placeholder: "https://"
        })}${Le("fileName", "文件名", "")}${Le("toReview", "标记为“待审核”", ["video", "audio", "portfolio"].includes(e.kind), "check")}${Le("note", "本版说明", "", "textarea", {
          full: !0
        })}</div>`,
        onSubmit: t => {
          const s = (e.versions || []).reduce((t, e) => Math.max(t, e.no), 0) + 1;
          e.versions = (e.versions || []).concat([{
            no: s,
            link: t.link,
            fileName: t.fileName,
            note: t.note,
            by: ae().id,
            at: d()
          }]), t.toReview && (e.status = "review"), st.put("materials", e), Jt(e.studentId, (e.applicationIds || [])[0], `${e.title} 更新为 V${s}`, !1), Vs();
        }
      });
    },
    "mat-feedback"(t) {
      const e = st.get("materials", t.dataset.id);
      if (!rs(e && ce.manage(e.studentId))) return;
      const s = (e.versions || []).reduce((t, e) => Math.max(t, e.no), 0);
      Oe({
        title: "登记审核意见",
        sub: e.title + " · 专业老师的意见由顾问代为登记",
        body: `<div class="form-grid">\n      ${Le("source", "意见来自", "专业老师", "select", {
          options: [["专业老师", "专业老师"], ["顾问", "顾问"], ["主管", "主管"]]
        })}${Le("author", "老师姓名", "", "text", {
          placeholder: "如 张老师"
        })}\n      ${Le("versionNo", "针对版本", String(s), "select", {
          options: (e.versions || []).map(t => [String(t.no), "V" + t.no]).reverse()
        })}${Le("verdict", "结论", "changes", "select", {
          options: [["approve", "可以使用"], ["changes", "需要重做 / 修改"], ["comment", "仅意见"]]
        })}\n      ${Le("text", "具体意见", "", "textarea", {
          full: !0,
          required: !0,
          rows: 4
        })}</div>`,
        onSubmit: t => {
          e.feedback = (e.feedback || []).concat([{
            id: i("fb"),
            source: t.source,
            author: t.author,
            verdict: t.verdict,
            text: t.text,
            versionNo: Number(t.versionNo) || null,
            by: ae().id,
            at: d()
          }]), "approve" === t.verdict ? e.status = "approved" : "changes" === t.verdict && (e.status = "changes"), st.put("materials", e), Jt(e.studentId, (e.applicationIds || [])[0], `${e.title}：登记${t.source}${t.author ? t.author : ""}意见（${"approve" === t.verdict ? "可以使用" : "changes" === t.verdict ? "需要重做" : "意见"}）`, !1), Vs();
        }
      });
    },
    "mat-archive"(t) {
      const e = st.get("materials", t.dataset.id);
      rs(e && ce.manage(e.studentId)) && De(`归档“${a(e.title)}”？`, () => {
        st.patch("materials", e.id, {
          archived: !0
        }), Vs();
      });
    },
    "rep-new"(t) {
      rs(ce.manage(t.dataset.sid)) && qs({
        studentId: t.dataset.sid,
        status: "selected",
        applicationIds: t.dataset.app ? [t.dataset.app] : []
      });
    },
    "rep-edit"(t) {
      const e = st.get("repertoire", t.dataset.id);
      rs(e && ce.manage(e.studentId)) && qs(e);
    },
    "rep-delete"(t) {
      const e = st.get("repertoire", t.dataset.id);
      rs(e && ce.manage(e.studentId)) && De("删除这首曲目？", () => {
        st.remove("repertoire", e.id), Vs();
      }, {
        danger: !0,
        yes: "删除"
      });
    },
    "rec-new"(t) {
      rs(ce.manage(t.dataset.sid)) && Os({
        studentId: t.dataset.sid
      });
    },
    "rec-edit"(t) {
      const e = st.get("recommenders", t.dataset.id);
      rs(e && ce.manage(e.studentId)) && Os(e);
    },
    "ref-new"(t) {
      const e = st.get("recommenders", t.dataset.id);
      rs(e && ce.manage(e.studentId)) && Oe({
        title: "添加推荐信请求",
        sub: e.name,
        body: `<div class="form-grid">${Le("target", "用于", "", "select", {
          options: $s(e.studentId),
          required: !0,
          full: !0
        })}${Le("status", "状态", "not_invited", "select", {
          options: Te(Y)
        })}${Le("dueAt", "截止", "", "date")}</div>`,
        onSubmit: t => {
          st.put("refRequests", {
            id: i("rq"),
            recommenderId: e.id,
            studentId: e.studentId,
            target: t.target,
            status: t.status,
            invitedAt: "not_invited" !== t.status ? l() : "",
            dueAt: t.dueAt
          }), Vs();
        }
      });
    },
    "user-new"() {
      rs(de()) && Cs({
        role: "advisor",
        active: !0
      });
    },
    "user-edit"(t) {
      rs(de()) && Cs(bt.user(t.dataset.id));
    },
    "user-toggle"(e) {
      if (!rs(de())) return;
      const s = bt.user(e.dataset.id);
      if (t) return ge.call("PUT", "/users/" + s.id, {
        active: !s.active
      }).then(t => {
        Object.assign(s, t.user), Ae(s.active ? "已启用" : "已停用，该账号已被强制下线"), Vs();
      }).catch(t => Ae(t.message, {
        error: !0
      }));
      st.patch("users", s.id, {
        active: !s.active
      }), Vs();
    },
    "user-reset"(e) {
      const s = bt.user(e.dataset.id);
      if (rs(s && (de() || ne() && "student" === s.role && ce.manage(s.studentId)))) return t ? void De(`为 ${a(s.name)} 重置密码？旧密码立即失效，对方需用新的初始密码登录并修改。`, () => {
        ge.call("POST", `/users/${s.id}/reset`).then(t => setTimeout(() => Se([{
          name: s.name,
          username: s.username || "",
          password: t.password
        }], "密码已重置"), 50)).catch(t => Ae(t.message, {
          error: !0
        }));
      }, {
        yes: "重置"
      }) : Ae("部署到服务器后，这里会生成新的初始密码。");
    },
    "student-account"(e) {
      const s = bt.student(e.dataset.id);
      if (!rs(s && ce.manage(s.id))) return;
      const a = st.where("users", t => "student" === t.role && t.studentId === s.id)[0];
      return a ? ms["user-reset"]({
        dataset: {
          id: a.id
        }
      }) : t ? void Oe({
        title: "开设学生账号",
        sub: s.name + " · 学生只能看自己的进度、确认文书、填写采集表",
        body: Le("username", "登录名", (s.englishName || "").toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, ""), "text", {
          required: !0,
          hint: "3–40 位字母、数字或 . _ -"
        }),
        submitLabel: "开设",
        onSubmit: t => {
          ge.call("POST", "/users", {
            name: s.name,
            username: t.username,
            role: "student",
            studentId: s.id
          }).then(t => {
            st.data.users.push(t.user), setTimeout(() => Se([{
              name: s.name,
              username: t.user.username,
              password: t.password
            }], "学生账号已开设"), 50), Vs();
          }).catch(t => Ae(t.message, {
            error: !0
          }));
        }
      }) : Ae("部署到服务器后可在此开设学生账号");
    },
    "tpl-new"() {
      rs(de()) && Ds({
        category: "other",
        scope: "application",
        cond: "all",
        offset: -14,
        effect: "",
        active: !0
      });
    },
    "tpl-edit"(t) {
      rs(de()) && Ds(st.get("templates", t.dataset.id));
    },
    "tpl-delete"(t) {
      rs(de()) && De("删除这个模板？已生成的任务不受影响。", () => {
        st.remove("templates", t.dataset.id), Vs();
      }, {
        danger: !0,
        yes: "删除"
      });
    },
    "data-export"() {
      if (t) return ge.call("GET", "/admin/export").then(t => _s("枫琴申请数据备份_" + l() + ".json", JSON.stringify(t, null, 1))).catch(t => Ae(t.message, {
        error: !0
      }));
      _s("枫琴申请数据备份_" + l() + ".json", JSON.stringify(st.exportAll(), null, 1));
    },
    "data-import"() {
      Ls(".json", e => {
        const s = JSON.parse(e);
        if (t) return De("用备份替换服务器上的全部数据？账号密码不在备份中：备份里存在、服务器上没有的账号会以临时密码重新开设。", () => ge.call("POST", "/admin/import", s).then(res => (res.created?.length && setTimeout(() => Se(res.created, "已重新开设的账号"), 50), st.load().then(() => res))).then(res => {
          res?.warnings?.length ? Ae(`已恢复，但有 ${res.warningsTotal || res.warnings.length} 个文书上传文件在当前存储中缺失或无法核验`, {
            error: !0
          }) : Ae("已恢复"), Vs();
        }).catch(t => Ae(t.message, {
          error: !0
        })), {
          danger: !0,
          yes: "替换"
        });
        De("用备份替换当前浏览器中的全部数据？", () => {
          st.importAll(s), se.restore(), Ae("已恢复"), Vs();
        }, {
          danger: !0,
          yes: "替换"
        });
      });
    },
    "data-reset"() {
      if (t) return De("载入演示数据？服务器上现有的全部学生、申请与文书会被替换，除你以外的账号会被删除，并生成演示账号。", () => ge.call("POST", "/admin/demo").then(t => (setTimeout(() => Se(t.accounts, "演示账号（初始密码只显示一次）"), 50), st.load())).then(() => Vs()).catch(t => Ae(t.message, {
        error: !0
      })), {
        danger: !0,
        yes: "载入"
      });
      De("恢复演示数据？当前全部数据会被覆盖。", () => {
        st.reset(), se.login("u-sup"), Ae("已恢复演示数据"), Rs("#/home");
      }, {
        danger: !0,
        yes: "恢复"
      });
    },
    "data-clear"() {
      if (t) return De("清空全部学生、申请、任务与文书，并删除所有非主管账号？保留任务模板与院校库。不可恢复，建议先导出备份。", () => ge.call("POST", "/admin/clear").then(() => st.load()).then(() => {
        Ae("已清空"), Rs("#/home");
      }).catch(t => Ae(t.message, {
        error: !0
      })), {
        danger: !0,
        yes: "清空"
      });
      De("清空全部学生、申请、任务与文书？保留主管账号与任务模板。不可恢复。", () => {
        st.clear(), se.restore(), Ae("已清空"), Rs("#/home");
      }, {
        danger: !0,
        yes: "清空"
      });
    },
    "reqdb-export"() {
      if (t) return ge.call("GET", "/reqdb").then(t => _s("院校要求库_" + l() + ".json", JSON.stringify(t))).catch(t => Ae(t.message, {
        error: !0
      }));
      _s("院校要求库_" + l() + ".json", JSON.stringify(it()));
    },
    "reqdb-import"() {
      if (!rs(de(), "仅申请主管可导入院校要求库")) return;
      Oe({
        title: "批量导入院校要求库（自动分片）",
        sub: "支持单选全量 JSON（最大 16 MB）或一次多选多个区域分片 JSON，自动按每批 ≤10 校 / ≤1.2 MB 安全写入 Cloudflare D1。",
        submitLabel: "开始导入",
        body: `<div class="stack" id="fqSettingsReqdbImp">
          <div class="field"><label>选择 JSON 文件（支持多选）</label><input class="input" type="file" id="fqSettingsImpFiles" accept=".json,application/json" multiple></div>
          <div class="field"><label>导入模式</label>
            <label style="display:flex;align-items:center;gap:6px;margin-top:4px"><input type="radio" name="fqSettingsImpMode" value="merge" checked> <span><b>合并导入（推荐）</b>：按 ID 追加/更新院校与条目，保留线上已配 Logo 与网申 Portal</span></label>
            <label style="display:flex;align-items:center;gap:6px;margin-top:6px"><input type="radio" name="fqSettingsImpMode" value="replace"> <span><b>安全两段式替换</b>：分批写入全部新校后，仅最后一批原子清理多余旧校（中途失败不清空线上库）</span></label>
          </div>
          <div id="fqSettingsImpProgWrap" style="display:none">
            <div style="height:8px;border-radius:99px;background:#ECE7F2;overflow:hidden"><div id="fqSettingsImpBar" style="height:100%;width:0;background:var(--accent);transition:width .2s"></div></div>
            <div class="tiny muted" id="fqSettingsImpMsg" style="margin-top:6px"></div>
          </div>
        </div>`,
        onSubmit: async () => {
          const inp = document.getElementById("fqSettingsImpFiles");
          const files = Array.from(inp?.files || []);
          if (!files.length) return void Ae("请先选择至少一个 JSON 文件", { error: !0 });
          const bundles = [];
          for (const f of files) {
            try {
              const parsed = JSON.parse(await f.text());
              if (!parsed || !Array.isArray(parsed.schools) || !Array.isArray(parsed.records)) {
                return void Ae(`${f.name} 格式不对：需要包含 schools 与 records 数组`, { error: !0 });
              }
              bundles.push(parsed);
            } catch {
              return void Ae(`${f.name} 不是有效的 JSON 文件`, { error: !0 });
            }
          }
          const mode = document.querySelector('input[name="fqSettingsImpMode"]:checked')?.value || "merge";
          const wrap = document.getElementById("fqSettingsImpProgWrap");
          const bar = document.getElementById("fqSettingsImpBar");
          const msg = document.getElementById("fqSettingsImpMsg");
          if (wrap) wrap.style.display = "block";
          try {
            const res = await fqReqdbRunChunkedImport(bundles, mode, p => {
              if (bar) bar.style.width = (p.pct || 0) + "%";
              if (msg) msg.textContent = p.message || "";
            });
            if (t) {
              ye.loaded.clear();
              if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
              await st.load();
            } else {
              if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
            }
            const headInfo = res.metrics?.headBytes ? ` · D1 索引 ${Math.round(res.metrics.headBytes / 1024)} KB / ${Math.round((res.metrics.headLimitBytes || 2097152) / 1024)} KB` : "";
            Ae(`✓ 已分 ${res.batches} 批导入 ${res.counts?.schools ?? res.totalSchools} 所学校、${res.counts?.records ?? res.totalRecords} 条要求${headInfo}`, { ok: !0 });
            Ne();
            Vs();
          } catch (err) {
            if (msg) msg.textContent = err.message || "导入失败";
            Ae(err.message || "导入失败", { error: !0 });
          }
        }
      });
    },
    "reqdb-reset"() {
      De("恢复系统内置院校库？", () => {
        st.reqdb = null;
        if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
        try {
          localStorage.removeItem(et + "reqdb");
        } catch (t) {}
        Vs();
      });
    },
    "fq-copy-code"(t) {
      const e = String(t.dataset.code || "").trim();
      if (!e) return;
      (navigator.clipboard?.writeText(e) || Promise.reject()).then(() => Ae("✓ 已复制院校代码：" + e, {
        ok: !0
      })).catch(() => Ae("请手动复制院校代码：" + e));
    },
    "reqdb-school-edit"(e) {
      if (!rs(de(), "仅申请主管可编辑院校库 Logo 与网申入口")) return;
      if (typeof fqReqCloseDlg === "function") fqReqCloseDlg();
      const s = dt(e.dataset.id);
      if (!s) return void Ae("找不到该院校", {
        error: !0
      });
      const i = Array.isArray(s.portals) ? s.portals.map(t => Object.assign({}, t)) : [],
        d = fqSafeLogoUrl(s.logo),
        n = d && d.startsWith("/school-logos/") ? d : "";
      Oe({
        title: `编辑院校 Logo 与网申入口 · ${s.zh || s.en}`,
        sub: `${s.en || ""}（ID: ${s.id}）· 校徽仅支持 PNG/WebP/JPEG（≤200KB）；网申链接须为 https://`,
        wide: !0,
        submitLabel: "✓ 保存院校配置",
        body: `<div class="stack" id="fqSchoolEditor" data-school-id="${a(s.id)}">
          <div class="fq-logo-editor-box">
            <div id="fqLogoPreview">${fqSchoolLogo(s, 52)}</div>
            <div style="flex:1 1 220px;min-width:0">
              <b class="small" style="color:var(--accent)">院校 Logo（校徽）</b>
              <div class="tiny muted2 mt4" id="fqLogoPathLabel">${d ? `当前路径：${a(d)}` : "未设置校徽（自动显示缩写徽标）"}</div>
              <div class="row mt8" style="gap:8px;flex-wrap:wrap">
                <label class="btn sm primary" style="cursor:pointer">${I("upload")} 上传图片（自动压缩至 160×160）<input type="file" id="fqLogoFile" accept="image/png,image/webp,image/jpeg" hidden></label>
                <button type="button" class="btn sm" data-act="reqdb-school-logo-clear" data-id="${a(s.id)}">清除 Logo</button>
              </div>
              <div class="tiny muted2 mt4">严禁 SVG；上传后会直接存入 R2 并立即可见。也可填写仓库内置静态路径（如 /school-logos/${a(s.id)}.webp）。</div>
            </div>
          </div>
          <div class="form-grid">
            ${Le("logoStatic", "静态 Logo 路径（选填，留空则沿用已上传校徽）", n, "text", {
              placeholder: `/school-logos/${s.id}.webp`
            })}
            ${Le("logoBg", "校徽底托颜色（选填，默认 #FFFFFF）", s.logoBg || "", "text", {
              placeholder: "#FFFFFF"
            })}
            ${Le("web", "学校官网网址（兜底链接）", s.web || "", "url", {
              full: !0,
              placeholder: "https://..."
            })}
            ${Le("system", "常规申请系统说明", s.system || "", "text")}
            ${Le("verified", "核实日期", s.verified || l(), "text", {
              placeholder: "YYYY-MM-DD"
            })}
          </div>
          <div class="stack tight">
            <div class="row between" style="flex-wrap:wrap;gap:8px">
              <div><b class="small" style="color:var(--accent)">申请平台入口列表（Portals，最多 12 个）</b><div class="tiny muted2">切换「所属平台」会自动填充通用平台默认名称与网址；填写院校代码后学生可一键复制</div></div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <button type="button" class="btn sm" data-act="reqdb-portal-add" data-preset="ucas_conservatoires">+ UCAS 音乐学院</button>
                <button type="button" class="btn sm" data-act="reqdb-portal-add" data-preset="common_app">+ Common App</button>
                <button type="button" class="btn sm" data-act="reqdb-portal-add" data-preset="acceptd">+ Acceptd</button>
                <button type="button" class="btn sm primary" data-act="reqdb-portal-add">${I("plus")} 添加入口</button>
              </div>
            </div>
            <div id="fqPortalRows" class="stack tight">${i.map((t, e) => fqPortalEditorRowHtml(t, e)).join("")}</div>
          </div>
        </div>`,
        onSubmit: async (e, i) => {
          const d = String(e.logoBg || "").trim();
          if (d && !fqSafeLogoBg(d)) throw new Error("校徽底托颜色格式不对，请填写如 #FFFFFF 的 3/6 位十六进制色值");
          const n = String(e.web || "").trim();
          if (n && !fqValidHttpUrl(n)) throw new Error("学校官网网址须为合法的 http:// 或 https:// 链接且不超过 500 字");
          const o = String(e.logoStatic || "").trim();
          if (o && !/^\/school-logos\/[a-z0-9_-]{1,64}\.(png|webp|jpg|jpeg)$/.test(o)) throw new Error("静态 Logo 路径仅允许 /school-logos/<文件名>.(png|webp|jpg|jpeg)");
          const l = [...i.querySelectorAll("#fqPortalRows .fq-portal-edit-row")];
          if (l.length > 12) throw new Error("单所院校最多配置 12 个平台入口");
          const r = l.map((t, e) => {
            const s = t.querySelector('[data-f="platform"]')?.value || "school_portal",
              a = (t.querySelector('[data-f="label"]')?.value || "").trim(),
              i = t.querySelector('[data-f="role"]')?.value || "primary",
              d = (t.querySelector('[data-f="url"]')?.value || "").trim(),
              n = (t.querySelector('[data-f="code"]')?.value || "").trim(),
              o = (t.querySelector('[data-f="note"]')?.value || "").trim(),
              l = [...t.querySelectorAll('[data-f="lv"]:checked')].map(t => t.value);
            if (!a) throw new Error(`第 ${e + 1} 条入口未填写显示名称`);
            const validUrl = fqValidHttpUrl(d);
            if (!validUrl) throw new Error(`第 ${e + 1} 条入口「${a}」的网址须为合法的 http:// 或 https:// 链接且不超过 500 字`);
            return {
              id: (t.dataset.pid || "p-" + (e + 1)).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64) || "p-" + (e + 1),
              platform: s,
              label: a.slice(0, 60),
              role: FQ_PORTAL_ROLES[i] ? i : "primary",
              levels: l.length ? l : ["UG", "PG"],
              url: validUrl,
              code: n.slice(0, 40),
              note: o.slice(0, 200)
            };
          });
          const liveSch = dt(s.id) || s,
            ed = i.querySelector("#fqSchoolEditor"),
            uploadedHere = "1" === ed?.dataset.logoUploaded,
            c = {
              logoBg: d,
              web: n ? fqValidHttpUrl(n) : "",
              system: String(e.system || "").trim(),
              verified: String(e.verified || "").trim(),
              portals: r
            };
          if (o) c.logo = o;
          else if (!uploadedHere && liveSch.logo && liveSch.logo.startsWith("/school-logos/")) c.logo = "";
          if (t) {
            try {
              const t = await ge.call("PATCH", "/reqdb/school/" + encodeURIComponent(s.id), c),
                e = t.school || Object.assign({}, liveSch, c);
              fqUpdateLocalReqdbSchool(s.id, e), typeof fqReqInvalidateCache === "function" && fqReqInvalidateCache(), Ae(`✓ 已保存「${s.zh || s.en}」Logo 与 ${r.length} 个网申入口`, {
                ok: !0
              }), Vs();
            } catch (t) {
              if (404 === t.status && !t.data?.error) throw new Error("服务端院校单校保存接口尚未上线，待后端合并后可用");
              throw t;
            }
          } else {
            const t = Object.assign({}, liveSch, c);
            fqUpdateLocalReqdbSchool(s.id, t), st.setReqDB(it()), typeof fqReqInvalidateCache === "function" && fqReqInvalidateCache(), Ae(`✓ 已保存「${s.zh || s.en}」本地配置（${r.length} 个入口）`, {
              ok: !0
            }), Vs();
          }
        }
      });
    },
    "reqdb-school-logo-clear"(e) {
      if (!rs(de())) return;
      const s = dt(e.dataset.id);
      if (!s) return;
      const i = () => {
        fqUpdateLocalReqdbSchool(s.id, {
          logo: ""
        });
        const t = document.getElementById("fqLogoPreview"),
          e = document.getElementById("fqLogoPathLabel"),
          a = document.querySelector('#fqSchoolEditor [name="logoStatic"]'),
          d = document.getElementById("fqSchoolEditor");
        d && delete d.dataset.logoUploaded, t && (t.innerHTML = fqSchoolLogo(Object.assign({}, s, {
          logo: ""
        }), 52)), e && (e.textContent = "未设置校徽（自动显示缩写徽标）"), a && (a.value = ""), Ae("✓ 已清除校徽", {
          ok: !0
        }), Vs();
      };
      if (t) ge.call("DELETE", "/reqdb/school/" + encodeURIComponent(s.id) + "/logo").then(t => {
        t.school && fqUpdateLocalReqdbSchool(s.id, t.school), i();
      }).catch(t => Ae(404 === t.status && !t.data?.error ? "服务端 Logo 删除接口尚未上线，待后端合并后可用" : t.message, {
        error: !0
      }));
      else i(), st.setReqDB(it());
    },
    "reqdb-portal-add"(t) {
      const e = document.getElementById("fqPortalRows");
      if (!e) return;
      if (e.querySelectorAll(".fq-portal-edit-row").length >= 12) return void Ae("单所院校最多配置 12 个平台入口", {
        error: !0
      });
      const s = t.dataset.preset || "school_portal",
        a = fqPlatformInfo(s);
      e.insertAdjacentHTML("beforeend", fqPortalEditorRowHtml({
        id: i("p"),
        platform: s,
        label: a && "school_portal" !== s ? a.label : "",
        role: a?.defaultRole || "primary",
        levels: ["UG", "PG"],
        url: a?.url || "",
        code: "",
        note: ""
      }, e.children.length));
    },
    "reqdb-portal-del"(t) {
      t.closest(".fq-portal-edit-row")?.remove();
    },
    "reqdb-portal-test"(t) {
      const e = fqValidHttpUrl(t.closest(".fq-portal-edit-row")?.querySelector('[data-f="url"]')?.value || "");
      e ? window.open(e, "_blank", "noopener,noreferrer") : Ae("请先填写合法的 http:// 或 https:// 网址（不超过 500 字）", {
        error: !0
      });
    }
  };
  function fqUpdateLocalReqdbSchool(t, e) {
    const s = it()?.schools;
    if (!Array.isArray(s)) return;
    const a = s.findIndex(e => e.id === t);
    a >= 0 && (s[a] = Object.assign({}, s[a], e));
  }
  function fqPortalEditorRowHtml(t = {}, e = 0) {
    const s = fqAllPlatforms(),
      i = t.platform || "school_portal",
      d = FQ_PORTAL_ROLES[t.role] ? t.role : "primary",
      n = Array.isArray(t.levels) && t.levels.length ? t.levels : ["UG", "PG"],
      o = n.includes("ALL") || n.includes("UG"),
      l = n.includes("ALL") || n.includes("PG");
    return `<div class="fq-portal-edit-row" data-pid="${a(t.id || "p-" + (e + 1))}">
      <div class="row between" style="gap:8px;flex-wrap:wrap">
        <div class="row" style="gap:8px;flex-wrap:wrap;flex:1">
          <select class="select sm" data-f="platform" style="min-width:155px">${s.map(t => `<option value="${a(t.id)}" ${t.id === i ? "selected" : ""}>${a(t.label)}</option>`).join("")}</select>
          <select class="select sm" data-f="role">${Object.entries(FQ_PORTAL_ROLES).map(([t, e]) => `<option value="${a(t)}" ${t === d ? "selected" : ""}>${a(e.label)}</option>`).join("")}</select>
          <label class="row tiny" style="gap:4px"><input type="checkbox" data-f="lv" value="UG" ${o ? "checked" : ""}> 本科</label>
          <label class="row tiny" style="gap:4px"><input type="checkbox" data-f="lv" value="PG" ${l ? "checked" : ""}> 研究生</label>
        </div>
        <div class="row" style="gap:4px">
          <button type="button" class="btn sm" data-act="reqdb-portal-test">测试打开 ${I("external")}</button>
          <button type="button" class="btn sm danger" data-act="reqdb-portal-del">删除</button>
        </div>
      </div>
      <div class="fq-portal-edit-grid">
        <input class="input" data-f="label" placeholder="按钮显示名称（如 UCAS 主网申 / Acceptd 预审）" value="${a(t.label || "")}" maxlength="60">
        <input class="input" data-f="url" type="url" placeholder="https://..." value="${a(t.url || "")}" maxlength="500">
        <input class="input" data-f="code" placeholder="院校代码 / 送分码（选填，如 R54）" value="${a(t.code || "")}" maxlength="40">
        <input class="input" data-f="note" placeholder="操作提示说明（选填，如 先填 UCAS 再上传 Acceptd）" value="${a(t.note || "")}" maxlength="200">
      </div>
    </div>`;
  }
  async function fqCompressSchoolLogo(t) {
    const e = String(t?.type || "").toLowerCase(),
      s = String(t?.name || "").toLowerCase();
    if ("image/svg+xml" === e || s.endsWith(".svg")) throw new Error("安全限制：不支持 SVG 格式，请上传 PNG、WebP 或 JPEG 校徽");
    if (!["image/png", "image/webp", "image/jpeg"].includes(e) && !/\.(png|webp|jpe?g)$/.test(s)) throw new Error("仅支持 PNG / WebP / JPEG 图片");
    let a = null,
      i = 0,
      d = 0;
    if ("function" == typeof createImageBitmap) try {
      a = await createImageBitmap(t), i = a.width || 0, d = a.height || 0;
    } catch (t) {
      a = null;
    }
    if (!a) {
      const e = await new Promise((e, s) => {
        const a = new FileReader();
        a.onload = () => "string" == typeof a.result ? e(a.result) : s(new Error("图片读取失败")), a.onerror = () => s(new Error("图片读取失败")), a.readAsDataURL(t);
      });
      a = await new Promise((t, s) => {
        const a = new Image();
        a.onload = () => t(a), a.onerror = () => s(new Error("图片无法解析，请更换清晰的 PNG/WebP/JPEG 文件")), a.src = e;
      }), i = a.naturalWidth || 0, d = a.naturalHeight || 0;
    }
    const n = 160,
      o = Math.min(1, n / Math.max(i || 1, d || 1)),
      l = Math.max(1, Math.round((i || 1) * o)),
      r = Math.max(1, Math.round((d || 1) * o)),
      c = document.createElement("canvas");
    c.width = l, c.height = r;
    const u = c.getContext("2d");
    u.clearRect(0, 0, l, r), u.drawImage(a, 0, 0, l, r), a && "function" == typeof a.close && a.close();
    const p = (t, e) => new Promise(s => c.toBlob(s, t, e));
    let m = await p("image/webp", .9);
    if (!m || "image/webp" !== m.type) m = await p("image/png");
    if (m && m.size > 2e5) m = await p("image/jpeg", .85);
    if (!m || !m.size || m.size > 2e5) throw new Error("压缩后图片仍超过 200 KB，请换用更精简的校徽图片");
    const v = "image/webp" === m.type ? "webp" : "image/jpeg" === m.type ? "jpg" : "png";
    return {
      blob: m,
      type: m.type,
      name: `logo.${v}`
    };
  }
  document.addEventListener("change", async e => {
    const s = e.target;
    if (!s) return;
    if ("fqLogoFile" === s.id) {
      const a = s.files?.[0],
        d_ed = s.closest("#fqSchoolEditor"),
        i = d_ed?.dataset.schoolId;
      if (!a || !i) return;
      s.value = "";
      try {
        const {
          blob: e,
          type: s,
          name: d
        } = await fqCompressSchoolLogo(a);
        if (!t) return void Ae("本地预览模式不支持上传至 R2，请填写静态路径或部署后使用", {
          error: !0
        });
        const n = await fetch("/api/reqdb/school/" + encodeURIComponent(i) + "/logo", {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "X-FQ": "1",
            "Content-Type": s,
            "X-File-Name": encodeURIComponent(d)
          },
          body: e
        });
        let o = {};
        try {
          o = await n.json();
        } catch (t) {}
        if (!n.ok) throw new Error(o.error || (404 === n.status ? "服务端 Logo 上传接口尚未上线，待后端合并后可用" : "校徽上传失败（" + n.status + "）"));
        const l = o.school || Object.assign({}, dt(i), {
          logo: o.logo
        });
        fqUpdateLocalReqdbSchool(i, l), d_ed && (d_ed.dataset.logoUploaded = "1");
        const r = document.getElementById("fqLogoPreview"),
          c = document.getElementById("fqLogoPathLabel"),
          u = document.querySelector('#fqSchoolEditor [name="logoStatic"]');
        r && (r.innerHTML = fqSchoolLogo(l, 52)), c && (c.textContent = "当前路径：" + (o.logo || "")), u && (u.value = ""), Ae("✓ 校徽已上传并生效", {
          ok: !0
        }), Vs();
      } catch (t) {
        Ae(t.message || "校徽上传失败", {
          error: !0
        });
      }
      return;
    }
    if (s.matches && s.matches('#fqPortalRows [data-f="platform"]')) {
      const t = s.closest(".fq-portal-edit-row"),
        e = fqPlatformInfo(s.value);
      if (!t || !e) return;
      const a = t.querySelector('[data-f="label"]'),
        i = t.querySelector('[data-f="url"]'),
        d = t.querySelector('[data-f="role"]'),
        n = new Set(fqAllPlatforms().map(t => t.label)),
        o = new Set(fqAllPlatforms().map(t => t.url).filter(Boolean));
      a && (!a.value.trim() || n.has(a.value.trim())) && (a.value = "school_portal" === e.id ? "" : e.label), i && (!i.value.trim() || o.has(i.value.trim())) && e.url && (i.value = e.url), d && e.defaultRole && FQ_PORTAL_ROLES[e.defaultRole] && (d.value = e.defaultRole);
    }
  });
  function vs(t, e, s = "") {
    if (C[e]?.shared) {
      const s = st.where("submissions", s => s.studentId === t && s.platform === e)[0];
      if (s) return s.id;
    }
    return st.put("submissions", {
      id: i("sub"),
      studentId: t,
      platform: e,
      name: C[e]?.shared ? "" : s,
      status: "not_started",
      submittedAt: "",
      receivedAt: "",
      ref: "",
      note: "",
      skipTpl: []
    }).id;
  }
  function hs(t, e, s, a, d) {
    const n = vs(t, e, s),
      o = bt.sub(n);
    return {
      id: i("p"),
      submissionId: n,
      label: a || "主申请",
      required: !0,
      deadline: d || {
        date: "",
        verified: !1,
        note: ""
      },
      needsAdd: kt(o) && xt(o),
      addedAt: ""
    };
  }
  function bs(t) {
    !t || st.where("applications", e => (e.parts || []).some(e => e.submissionId === t)).length || st.where("documents", e => e.submissionId === t).length || st.remove("submissions", t);
  }
  function $s(t) {
    return st.where("submissions", e => e.studentId === t && bt.appsOfSub(e.id).length).map(t => ["sub:" + t.id, `${It(t)}（${wt(t)}）`]).concat(bt.activeAppsOf(t).map(t => ["app:" + t.id, yt(t) + "（单独提交）"]));
  }
  function fs(t, e) {
    const s = !e,
      a = e ? bt.sub(e.submissionId) : null,
      i = e?.deadline || {};
    Oe({
      title: s ? "添加提交项" : "编辑提交项",
      sub: `${yt(t)} · 一所学校可以有多个提交项（如大学申请 + 音乐学院申请）`,
      wide: !0,
      body: `<div class="form-grid">\n    ${Le("label", "提交项名称", e?.label || "音乐学院申请", "text", {
        required: !0,
        hint: "常用：" + D.join(" / ")
      })}${Le("platform", "申请平台", a?.platform || "school_portal", "select", {
        options: Te(C),
        hint: "UCAS / Common App 为共用平台：同一学生只有一条提交记录，被多所学校共用"
      })}\n    ${Le("subName", "平台名称（非共用平台）", a && !kt(a) ? a.name : "", "text", {
        placeholder: "如 Jacobs Supplemental Application"
      })}${Le("required", "必需（全部必需项提交后，本校才算“已提交”）", !e || !1 !== e.required, "check")}\n    ${Le("date", "官方截止日期", i.date, "date")}${Le("verified", "已在官网 / 招生邮件中核实", !!i.verified, "check")}\n    ${Le("note", "截止日期来源 / 备注", i.note, "text", {
        full: !0
      })}</div>`,
      footExtra: !s && (t.parts || []).length > 1 ? `<button type="button" class="btn sm danger" data-act="part-delete" data-id="${t.id}" data-part="${e.id}">移除提交项</button>` : "",
      onSubmit: i => {
        const d = {
          date: i.date,
          verified: i.verified,
          note: i.note
        };
        if (s) {
          const e = hs(t.studentId, i.platform, i.subName, i.label, d);
          if (e.required = i.required, (t.parts || []).some(t => t.submissionId === e.submissionId)) return Ae("本校已经有这个平台的提交项", {
            error: !0
          }), !1;
          t.parts = (t.parts || []).concat([e]), e.needsAdd && Ae(`${It(bt.sub(e.submissionId))} 已提交过：本校标记为“需在平台添加志愿”`, {
            ms: 7e3
          });
        } else {
          const s = e.submissionId;
          if (i.platform !== a.platform) {
            const a = vs(t.studentId, i.platform, i.subName);
            if ((t.parts || []).some(t => t.id !== e.id && t.submissionId === a)) return Ae("本校已经有这个平台的提交项", {
              error: !0
            }), !1;
            e.submissionId = a;
            const d = bt.sub(a);
            e.needsAdd = kt(d) && xt(d), e.addedAt = "";
            for (const e of st.where("tasks", e => e.submissionId === s && e.applicationId === t.id)) {
              const patch = { submissionId: a, scopeKey: "sub:" + a };
              if (e.semanticKey) patch.semanticKey = e.semanticKey.replace(/^sub:[^:]+:/, "sub:" + a + ":");
              st.patch("tasks", e.id, patch);
            }
          } else kt(a) || i.subName === a.name || st.patch("submissions", a.id, {
            name: i.subName
          });
          Object.assign(e, {
            label: i.label,
            required: i.required,
            deadline: d
          });
          const n = t.parts.findIndex(t => t.id === e.id);
          t.parts[n] = Object.assign({}, t.parts[n], e), delete t.parts[n].sub, st.put("applications", t), s !== e.submissionId && (bs(s), Jt(t.studentId, t.id, `${ft(t)} 的提交平台改为 ${It(bt.sub(e.submissionId))}`, !1));
        }
        st.put("applications", t), Vs();
      }
    });
  }
  function fqTaskSemanticKey(item, sid) {
    if (item?.semanticKey) return String(item.semanticKey);
    const byTpl = {
      "tpl-docs": "docs", "tpl-account": "account", "tpl-ref": "ref", "tpl-submit": "submit", "tpl-received": "received",
      "tpl-rep": "rep", "tpl-teacher": "teacher", "tpl-upload": "upload", "tpl-live": "live", "tpl-offer": "offer",
      "dt-lang": "lang", "dt-docs": "docs", "dt-cv": "cv", "dt-account": "account", "dt-ref": "ref", "dt-ps": "ps",
      "dt-submit": "submit", "dt-rep": "rep", "dt-rec": "rec", "dt-upload": "upload", "dt-live": "live", "dt-offer": "offer"
    };
    let intent = item?.templateId && byTpl[item.templateId] || "";
    if (!intent) {
      const s = String(item?.title || "");
      if (/语言直录|语言考试|语言冲刺|(?:报名|送分|寄送).*(?:雅思|托福|多邻国|德福|歌德|语言|TOEFL|IELTS|Duolingo|DET|PTE)|(?:雅思|托福|多邻国|德福|歌德|TOEFL|IELTS|Duolingo|DET|PTE).*送分/i.test(s)) intent = "lang";
      else if (/收集护照|护照.*成绩单|中英文成绩单|在读.*证明|学位证明|证明材料|语言成绩单|(?:高中|本科|官方)?成绩单.*(?:认证|公证|翻译)|学历认证|\bWES\b|\bECE\b/i.test(s)) intent = "docs";
      else if (/简历|\bCV\b/i.test(s) && !/作品集/.test(s)) intent = "cv";
      else if (/邀请.*推荐|跟进.*推荐|联系推荐|推荐信.*(?:提交|上传)|推荐人|推荐老师/.test(s)) intent = "ref";
      else if (/注册.*(?:申请|系统|平台).*账号|注册.*账号并核对/.test(s)) intent = "account";
      else if (/个人陈述|补充文书|\bPS\b|Personal\s*Statement/i.test(s)) intent = "ps";
      else if (/确认学校已收到/.test(s)) intent = "received";
      else if (/确定.*曲目|敲定.*曲目|面试曲目单|核查.*预审曲目/.test(s)) intent = "rep";
      else if (/预约录音|预审视频录制|预审录像录制|录制预审|录制预录像/.test(s)) intent = "rec";
      else if (/作品集乐谱|工程音频|创作阐述|Artist\s*Statement|专业附加材料|(?:准备|整理|打磨|完成).{0,8}作品集|作品说明|portfolio\s*commentary/i.test(s)) intent = "portfolio";
      else if (/专业老师审核.*(?:录像|作品)/.test(s)) intent = "teacher";
      else if (/上传.*(?:录像|视频|作品集)|提交.*(?:预审视频|预审录像|Acceptd|SlideRoom|Embark|DecisionDesk)|核对并提交「/i.test(s)) intent = "upload";
      else if (/复核.*(?:申请表|网申|申请)|正式提交|(?:UCAS|Common\s*App|主网申).*(?:递交|提交)|(?:提交|完成|递交).{0,20}(?:主申请|申请表|网申)/i.test(s)) intent = "submit";
      else if (/准备现场.*考试|现场.*面试|线上面试|线上考试.*行程|预约.{0,6}(?:试音|面试)|试音.{0,4}面试/.test(s)) intent = "live";
      else if (/跟进录取结果|Offer\s*条件/i.test(s)) intent = "offer";
      else if (/两个(?:独立|官网)截止日|奖学金(?:官网)?截止日|核对当年截止|专业要求细节|专业开设情况/.test(s)) intent = "reqcheck";
    }
    if (!intent) return "";
    let scope = item?.scopeKey || "";
    if (!scope) {
      if (["docs", "lang", "cv"].includes(intent)) scope = "stu:" + sid;
      else if ("upload" === intent && item?.submissionId && C[bt.sub(item.submissionId)?.platform]?.media) scope = "sub:" + item.submissionId;
      else if (["rep", "rec", "portfolio", "teacher", "upload", "live", "offer", "reqcheck"].includes(intent)) {
        scope = item?.applicationId ? "app:" + item.applicationId : item?.submissionId ? "sub:" + item.submissionId : "stu:" + sid;
      } else {
        let subId = item?.submissionId || null;
        if (!subId && item?.applicationId) {
          const parts = bt.app(item.applicationId)?.parts || [],
            p0Sub = parts[0]?.submissionId ? bt.sub(parts[0].submissionId) : null;
          if ((1 === parts.length || kt(p0Sub)) && parts[0]?.submissionId) subId = parts[0].submissionId;
        }
        scope = subId ? "sub:" + subId : item?.applicationId ? "app:" + item.applicationId : "stu:" + sid;
      }
    }
    return `${scope}:${intent}`;
  }
  function gs(t) {
    const todayStr = l();
    const e = function (t) {
        const e = t.studentId,
          s = bt.roundsOf(t.id),
          a = St(t),
          i = s.find(t => L[t.kind]?.media && "preparing" === t.status),
          d = s.find(t => L[t.kind]?.media && "cancelled" !== t.status),
          n = s.find(t => !L[t.kind]?.media && !["done", "cancelled", "not_passed"].includes(t.status)),
          o = function (t) {
            const e = St(t).filter(t => !1 !== t.required),
              s = e.filter(t => !jt(t) && t.deadline?.date).sort((t, e) => $(t.deadline.date, e.deadline.date));
            if (s.length) return Object.assign({
              part: s[0]
            }, s[0].deadline);
            const a = e.filter(t => t.deadline?.date).sort((t, e) => $(t.deadline.date, e.deadline.date))[0];
            return a ? Object.assign({
              part: a
            }, a.deadline) : {
              date: "",
              verified: !1
            };
          }(t).date || t.internalDeadline || "",
          allStuTasks = bt.tasksOf(e),
          schObj = t.schoolId ? dt(t.schoolId) : null,
          l = [];
        for (const s of st.all("templates").filter(t => !1 !== t.active)) {
          if ("media" === s.cond && !d) continue;
          if ("live" === s.cond && !n) continue;
          const m = Number(s.offset) || 0,
            v = [];
          if ("student" === s.scope) v.push({
            scopeKey: "stu:" + e,
            ref: te(e) || o,
            done: bt.activeAppsOf(e).every(Ot),
            ctx: "学生通用",
            prefix: ""
          });else if ("submission" === s.scope) for (const e of a) {
            if (!e.sub || "shared" === s.cond && !kt(e.sub)) continue;
            if (C[e.sub.platform]?.media && ("tpl-ref" === s.id || "tpl-received" === s.id)) continue;
            const subLab = It(e.sub),
              schLab = ft(t),
              dupPrefix = subLab && (subLab.toLowerCase().startsWith(schLab.toLowerCase()) || schObj?.zh && subLab.startsWith(schObj.zh) || schObj?.en && subLab.toLowerCase().startsWith(schObj.en.toLowerCase())),
              fullLab = kt(e.sub) ? subLab : dupPrefix ? subLab : `${schLab} · ${subLab}`;
            v.push({
              scopeKey: "sub:" + e.sub.id,
              sub: e.sub,
              ref: Ct(e.sub.id) || o,
              done: xt(e.sub),
              ctx: kt(e.sub) ? `${subLab}（${wt(e.sub)} 共用）` : fullLab,
              prefix: fullLab
            });
          } else {
            if ("shared" === s.cond && !a.some(t => kt(t.sub))) continue;
            const e = "media" === s.cond ? d?.deadline || o : "live" === s.cond ? n?.date || "" : o;
            v.push({
              scopeKey: "app:" + t.id,
              ref: e,
              done: Ot(t),
              ctx: ft(t),
              prefix: ft(t)
            });
          }
          for (const item of v) {
            if ("submission:submitted" === s.effect && item.sub && xt(item.sub)) continue;
            if ("submission:received" === s.effect && item.sub && "received" === item.sub.status) continue;
            if ("media" === s.cond && !i) continue;
            if (item.done && m < 0 && "media" !== s.cond) continue;
            const appId = item.scopeKey.startsWith("app:") || item.sub && !kt(item.sub) ? t.id : null;
            const subId = item.sub ? item.sub.id : s.effect.startsWith("submission") && a[0]?.submissionId || null;
            const semKey = fqTaskSemanticKey({ templateId: s.id, scopeKey: item.scopeKey, title: s.title, submissionId: subId, applicationId: appId }, e);
            const existing = allStuTasks.find(x => (x.templateId === s.id && x.scopeKey === item.scopeKey) || (semKey && fqTaskSemanticKey(x, e) === semKey)) || null;
            let deferReason = "";
            if ("tpl-received" === s.id && item.sub && !xt(item.sub)) deferReason = "待提交后再跟进";
            else if ("tpl-live" === s.id && !n?.date) deferReason = "待预审通过或排期后";
            else if ("tpl-offer" === s.id && !Ot(t) && (!t.outcome?.type || "pending" === t.outcome.type)) deferReason = "待提交申请后再跟进";
            let due = item.ref ? c(item.ref, m) : "",
              needsDate = !1,
              oldDate = "";
            due && u(due) < 0 && (oldDate = due, due = "", needsDate = !0);
            const displayTitle = item.prefix && !s.title.startsWith(item.prefix) ? `${item.prefix} · ${s.title}` : s.title;
            l.push({
              key: s.id + "|" + item.scopeKey,
              tpl: s,
              scopeKey: item.scopeKey,
              semanticKey: semKey,
              ctx: item.ctx,
              ref: item.ref,
              offset: m,
              title: displayTitle,
              dueDate: due,
              needsDate,
              oldDate,
              deferReason,
              applicationId: appId,
              submissionId: subId,
              roundId: "media" === s.cond ? i?.id || null : "live" === s.cond && n?.id || null,
              existing,
              skipped: !existing && (r = item.scopeKey, p = s.id, (Xt(r)?.skipTpl || []).includes(p))
            });
          }
        }
        var r, p;
        // Spread past-due fallback dates across +2d, +4d, +6d... instead of collapsing all onto +7d
        let spreadIdx = 0;
        for (const item of l.filter(x => !x.existing && (x.needsDate || !x.dueDate)).sort((x, y) => x.offset - y.offset)) {
          const days = Math.min(14, 2 + (item.deferReason || item.skipped ? 5 : spreadIdx * 2));
          let fallback = c(todayStr, days);
          if (item.ref && u(item.ref) >= 0 && $(fallback, item.ref) > 0) fallback = item.ref;
          item.fallbackDate = fallback;
          if (!item.deferReason && !item.skipped) spreadIdx++;
        }
        return l;
      }(t),
      s = e.filter(t => !t.existing),
      d = {};
    for (const t of e) (d[t.ctx] ||= []).push(t);
    const n = t => {
      const e = t.existing ? "disabled" : "",
        s = t.existing || t.skipped || t.deferReason ? "" : "checked",
        i = t.existing ? `<span class="pill ok plain">已有：${a(X(q, t.existing.status))}</span>` : t.deferReason ? `<span class="pill plain">${a(t.deferReason)}</span>` : t.skipped ? '<span class="pill plain">之前已跳过</span>' : "",
        fb = t.fallbackDate || c(l(), 7),
        d = t.existing ? "" : t.needsDate ? `<span class="pill warn plain">模板日期 ${p(t.oldDate)} 已过，将错峰暂定为 ${p(fb)}</span>` : t.dueDate ? `<span class="small">${p(t.dueDate)}</span>` : `<span class="pill warn plain">无截止日期可参考，将暂定为 ${p(fb)}</span>`,
        n = (t.tpl.after || []).map(t => st.get("templates", t)?.title).filter(Boolean);
      return `<label class="req ${t.existing ? "off" : ""}" style="display:flex;gap:10px;align-items:flex-start;padding:9px 12px;cursor:${t.existing ? "default" : "pointer"}"><input type="checkbox" name="keys" value="${a(t.key)}" ${s} ${e} style="margin-top:3px"><div style="flex:1"><div class="row"><b class="small">${a(t.title)}</b>${i}</div><div class="row tiny muted2 mt8" style="margin-top:3px">${d}${n.length ? " · 前置：" + a(n.join("、")) : ""}</div></div></label>`;
    };
    if (!e.length) return Ae("按当前模板，本校没有需要补充的任务"), void Vs();
    Oe({
      title: "按模板补充任务",
      sub: `${yt(t)} · 已有的（含模板/AI/手工同类任务）不会重复；后期阶段任务默认不勾选，可按需开启`,
      wide: !0,
      submitLabel: s.length ? "生成勾选的任务" : "关闭",
      cancelLabel: "稍后再说",
      body: Object.entries(d).map(([t, e]) => `<div><div class="small" style="font-weight:800;color:var(--accent);margin-bottom:6px">${a(t)}</div><div class="stack tight">${e.map(n).join("")}</div></div>`).join("") + '<div class="tiny muted2">共用平台的任务（如 UCAS 提交、推荐信）对覆盖的所有学校只生成一次；每所学校的录像任务分别生成。</div>',
      onSubmit: s => {
        const a = s.keys || [],
          d = function (t, e, s) {
            const a = t.studentId,
              d = bt.student(a),
              n = [];
            for (const t of e) {
              if (t.existing) continue;
              if (!s.includes(t.key)) {
                if (!t.deferReason) Qt(t.scopeKey, t.tpl.id);
                continue;
              }
              const fb = t.fallbackDate || c(l(), 7);
              const e = st.put("tasks", {
                id: i("t"),
                studentId: a,
                applicationId: t.applicationId,
                submissionId: t.submissionId,
                roundId: t.roundId,
                title: t.title,
                category: t.tpl.category,
                assigneeId: d?.advisorId || null,
                dueDate: t.dueDate || fb,
                status: "todo",
                blocked: !1,
                blockedReason: "",
                note: "",
                effect: t.tpl.effect || "",
                templateId: t.tpl.id,
                scopeKey: t.scopeKey,
                semanticKey: t.semanticKey || "",
                dependsOn: [],
                createdBy: se.user?.id
              });
              n.push(e);
            }
            for (const e of n) {
              const s = st.get("templates", e.templateId);
              if (!s?.after?.length) continue;
              const i = ["app:" + t.id, ...(t.parts || []).map(t => "sub:" + t.submissionId), "stu:" + a],
                d = s.after.map(t => st.where("tasks", e => e.templateId === t && i.includes(e.scopeKey) && e.studentId === a).sort((t, e) => i.indexOf(t.scopeKey) - i.indexOf(e.scopeKey))[0]).filter(Boolean).map(t => t.id);
              d.length && st.patch("tasks", e.id, {
                dependsOn: d
              });
            }
            return n;
          }(bt.app(t.id), e, a),
          n = d.filter(t => /暂定为/.test(t.note || "")).length;
        Ae(d.length ? `已生成 ${d.length} 项任务${n ? `，其中 ${n} 项为错峰暂定日期，请确认` : ""}` : "没有生成新任务"), location.hash.endsWith("/requirements") ? Rs("#/app/" + t.id) : Vs();
      }
    });
  }
  function ys(t) {
    const directSup = "revising" === t.status && "supervisor" === Gt(t)?.stage;
    const nextStatus = directSup ? "supervisor_review" : "advisor_review";
    const label = directSup ? "直返主管复核" : "送顾问审核";
    st.put("reviews", {
      id: i("r"),
      documentId: t.id,
      studentId: t.studentId,
      versionId: t.currentVersionId,
      stage: "writer",
      userId: ae().id,
      decision: "submit",
      comment: ""
    }), st.patch("documents", t.id, {
      status: nextStatus
    }), Jt(t.studentId, null, `${t.title} V${st.get("versions", t.currentVersionId)?.no} ${label}`, !1), Ae("已" + label);
  }
  function ks(t) {
    const e = !t.id;
    var s;
    Oe({
      title: e ? "添加考试 / 录像轮次" : "编辑轮次",
      sub: yt(bt.app(t.applicationId)),
      body: `<div class="form-grid">\n    ${Le("kind", "类型", t.kind, "select", {
        options: Te(L),
        attrs: 'data-act="round-kind-change"'
      })}${Le("status", "状态", t.status, "select", {
        options: (s = t.kind, Te(M(s)))
      })}\n    ${Le("platform", "提交平台", t.platform, "text", {
        placeholder: "Acceptd / 学校系统 / Zoom"
      })}${Le("location", "考点 / 地点", t.location, "text")}\n    ${Le("deadline", "提交截止（录像 / 作品）", t.deadline, "date")}${Le("date", "考试日期（现场 / 线上）", t.date, "date")}\n    ${Le("note", "备注（学生不可见）", t.note, "textarea", {
        full: !0
      })}</div>`,
      footExtra: e ? "" : `<button type="button" class="btn sm danger" data-act="round-delete" data-id="${t.id}">删除轮次</button>`,
      onSubmit: s => {
        const a = M(s.kind);
        a[s.status] || (s.status = Object.keys(a)[0]);
        const i = Ft.round(Object.assign({}, t, {
          kind: s.kind
        }), s.status);
        if (i) return Ae(i, {
          error: !0
        }), !1;
        const d = t.status;
        Yt(st.put("rounds", Object.assign(t, s))), e ? Jt(t.studentId, t.applicationId, `添加${X(L, s.kind)}`, !0) : d !== s.status && Jt(t.studentId, t.applicationId, `${ft(bt.app(t.applicationId))} ${X(L, s.kind)}：${X(a, s.status)}`, !0), Vs();
      }
    });
  }
  function Is(t, e) {
    return st.where("tasks", s => s.studentId === t && s.id !== e && "na" !== s.status).sort((t, e) => $(t.dueDate, e.dueDate)).map(t => [t.id, `${t.title}（${Zt(t)}${Kt(t) ? "" : " · 已完成"}）`]);
  }
  function ws(t, e) {
    const s = (e || []).map(t => t.type + ":" + t.id);
    return `<div class="checks" style="flex-direction:column;gap:4px">${function (t) {
      return bt.docsOf(t).map(t => {
        const e = st.get("versions", t.currentVersionId);
        return ["doc:" + t.id, `文书 · ${t.title}${e ? ` · V${e.no}（${Ue(e) ? "在线正文" : "文件"}）` : " · 尚无版本"}`];
      }).concat(bt.matsOf(t).map(t => ["mat:" + t.id, `${X(H, t.kind)} · ${t.title}`]));
    }(t).map(([t, e]) => `<label><input type="checkbox" name="links" value="${a(t)}" ${s.includes(t) ? "checked" : ""}> ${a(e)}</label>`).join("") || '<span class="muted2 small">该学生还没有文书或文件</span>'}</div>`;
  }
  function xs(t) {
    const e = !t.id,
      s = ce.students().filter(t => ce.manage(t.id) && "active" === t.status);
    var d;
    Oe({
      title: e ? "新建任务" : "编辑任务",
      wide: !0,
      body: `<div class="form-grid">\n    ${Le("title", "任务", t.title, "text", {
        required: !0,
        full: !0
      })}\n    ${e ? Le("studentId", "学生", t.studentId, "select", {
        options: s.map(t => [t.id, t.name]),
        attrs: 'data-act="task-student-change"'
      }) : Le("studentId", "", t.studentId, "hidden") + `<div class="field"><label>学生</label><div class="small" style="padding-top:6px">${a(bt.student(t.studentId)?.name)}</div></div>`}\n    ${Le("applicationId", "所属院校", t.applicationId || "", "select", {
        options: (d = t.studentId, [["", "学生通用（不属于某所院校）"]].concat(bt.activeAppsOf(d).map(t => [t.id, yt(t)])))
      })}\n    ${Le("assigneeId", "负责人", t.assigneeId || "", "select", {
        options: Ee(["supervisor", "advisor", "writer"])
      })}${Le("dueDate", "截止日期", t.dueDate, "date", {
        required: !0
      })}\n    ${Le("category", "类别", t.category, "select", {
        options: Object.entries(O)
      })}${Le("status", "状态", t.status, "select", {
        options: Object.keys(q).map(t => [t, q[t][0]])
      })}\n    ${Le("blocked", "受阻（等待外部回复等）", t.blocked, "check")}${Le("blockedReason", "受阻原因", t.blockedReason)}\n    <div class="field full" id="depField"><label>前置任务（软顺序：未完成时会提示，但不阻止）</label><div style="max-height:150px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:8px">${Le("dependsOn", "", t.dependsOn || [], "checks", {
        options: Is(t.studentId, t.id)
      }).replace(/^<div class="field[^>]*"><label[^>]*><\/label>/, "<div>")}</div></div>\n    <div class="field full" id="linkField"><label>关联文书 / 文件（在线正文与网盘文件都可以选）</label><div style="max-height:150px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:8px">${ws(t.studentId, t.links || [])}</div></div>\n    ${Le("note", "备注", t.note, "textarea", {
        full: !0
      })}</div>`,
      footExtra: e ? "" : `<button type="button" class="btn sm danger" data-act="task-delete" data-id="${t.id}">删除</button>`,
      onSubmit: s => {
        if (s.blocked && !s.blockedReason) return Ae("请写明受阻原因", {
          error: !0
        }), !1;
        const a = t.status;
        Object.assign(t, {
          title: s.title,
          studentId: s.studentId,
          applicationId: s.applicationId || null,
          assigneeId: s.assigneeId,
          dueDate: s.dueDate,
          category: s.category,
          blocked: s.blocked,
          blockedReason: s.blocked ? s.blockedReason : "",
          note: s.note,
          dependsOn: s.dependsOn || [],
          links: (s.links || []).map(t => {
            const [e, s] = t.split(":");
            return {
              type: e,
              id: s
            };
          })
        }), e && Object.assign(t, {
          id: i("t"),
          submissionId: null,
          roundId: null,
          effect: "",
          templateId: "",
          scopeKey: "",
          status: "todo",
          createdBy: ae().id
        }), st.put("tasks", t), s.status !== a || e ? setTimeout(() => Ss(t, s.status), 0) : Vs();
      }
    });
  }
  function Ss(t, e) {
    const s = t.status,
      i = a => {
        t.status = e, "done" === e && (t.doneAt = d()), a && (t.orderOverride = {
          at: d(),
          by: ae().id,
          deps: a.map(t => t.title),
          to: e
        }, Jt(t.studentId, t.applicationId, `“${t.title}”在前置任务未完成时被标记为${X(q, e)}（前置：${a.map(t => t.title).join("、")}）`, !1)), st.put("tasks", t), Vs(), "done" === e && "done" !== s && function (t) {
          if ("submission:submitted" === t.effect || "submission:received" === t.effect) {
            const e = bt.sub(t.submissionId) || bt.sub(bt.app(t.applicationId)?.parts?.[0]?.submissionId);
            if (!e) return;
            const s = t.effect.split(":")[1];
            ("submitted" === s && !xt(e) || "received" === s && "received" !== e.status) && Ae(`要同时把 ${It(e)} 标记为“${X(_, s)}”吗？`, {
              action: () => ms["sub-edit"]({
                dataset: {
                  id: e.id,
                  status: s
                }
              }),
              actionLabel: "去更新"
            });
          }
          if ("round:submitted" === t.effect) {
            const e = st.get("rounds", t.roundId);
            if (!e || "preparing" !== e.status) return;
            Ae(`要同时把 ${X(L, e.kind)} 标记为“已提交”吗？`, {
              action: () => {
                st.patch("rounds", e.id, {
                  status: "submitted"
                }), Jt(e.studentId, e.applicationId, `${ft(bt.app(e.applicationId))} ${X(L, e.kind)}已提交`, !0), Vs();
              },
              actionLabel: "标记已提交"
            });
          }
        }(t);
      },
      n = Wt(t);
    if (["doing", "review", "done"].includes(e) && n.length && e !== s) return Vs(), void Oe({
      title: "前置任务尚未完成",
      sub: t.title,
      submitLabel: "仍然继续",
      cancelLabel: "先不改",
      body: `<div class="small" style="line-height:1.8">按计划，以下任务应先完成：<br>${n.map(t => `· ${a(t.title)}（${a(X(q, t.status))}${t.dueDate ? "，截止 " + p(t.dueDate) : ""}）`).join("<br>")}</div><div class="tiny muted2">实际情况可以跳过顺序（例如老师已口头确认），系统会记录这次跳过。</div>`,
      onSubmit: () => {
        setTimeout(() => i(n), 0);
      }
    });
    i(null);
  }
  function js(t, e) {
    const s = !t.id,
      d = ce.students().filter(t => ce.manage(t.id) && "active" === t.status),
      n = t => st.where("submissions", e => e.studentId === t && bt.appsOfSub(e.id).length).sort((t, e) => kt(e) - kt(t)),
      defMode = t.workflowMode || (["cv", "artist_statement", "other"].includes(t.type) ? "fast" : "standard"),
      o = s => `<div class="form-grid">\n    ${e ? Le("studentId", "学生", s, "select", {
        options: d.map(t => [t.id, t.name]),
        attrs: 'data-act="doc-student-change"'
      }) : Le("studentId", "", s, "hidden")}\n    ${Le("type", "文书类型", t.type, "select", {
        options: Object.keys(F).map(t => [t, F[t].label]),
        hint: '<span id="docTypeHint">' + a(F[t.type]?.hint || "") + "</span>"
      })}${Le("title", "标题", t.title, "text", {
        placeholder: "留空则使用类型名称"
      })}\n    <div class="form-section">用于（不选平台与院校 = 学生级通用主稿）</div>\n    ${Le("submissionId", "随某个平台提交（如 UCAS 的 PS、Jacobs 补充申请里的文书）", t.submissionId || "", "select", {
        full: !0,
        options: [["", "不指定平台（留空可建通用主稿或指定院校）"]].concat(n(s).map(t => [t.id, `${It(t)}（${kt(t) ? "共用：" : ""}${wt(t)}）`]))
      })}\n    ${Le("applicationIds", "或：指定院校（都不选则为通用主稿，可后续派生单校变体）", t.applicationIds || [], "checks", {
        full: !0,
        options: bt.activeAppsOf(s).map(t => [t.id, yt(t)])
      })}\n    ${Le("parentDocumentId", "派生自通用主稿（可选）", t.parentDocumentId || "", "select", {
        full: !0,
        options: [["", "无（独立文书或主稿）"]].concat(bt.docsOf(s).filter(x => x.id !== t.id && !x.archived).map(x => [x.id, `${x.title}（${Ut(x)}）`]))
      })}\n    <div class="form-section">分工、审核通道与要求</div>\n    ${Le("writerId", "文书老师", t.writerId || "", "select", {
        options: Ee(["writer"]),
        required: !0
      })}${Le("dueDate", "内部截止", t.dueDate, "date")}\n    ${Le("workflowMode", "审核通道", defMode, "select", {
        options: [["standard", "标准流程（顾问审 → 主管定稿）"], ["fast", "快速通道（顾问一键定稿，限非 PS 文书）"]],
        hint: "简历 CV、作品说明等简易材料可用快速通道；Personal Statement 主文书固定走标准流程"
      })}${Le("wordLimit", "字数 / 篇幅", t.wordLimit, "text", {
        placeholder: "如 4000 字符 / 500 词"
      })}\n    ${Le("needStudentConfirm", "定稿后需要学生确认", t.needStudentConfirm, "check", {
        full: !0
      })}\n    ${Le("brief", "写作要求", t.brief, "textarea", {
        full: !0
      })}</div>`;
    Oe({
      title: s ? "新建文书" : "编辑文书立项",
      sub: s ? "支持建「学生级通用主稿」（不选平台与院校），再派生单校变体；UCAS / Common App 的 PS 随平台只建一份" : t.title,
      wide: !0,
      body: `<div id="docFormBody">${o(t.studentId)}</div>`,
      submitLabel: s ? "创建" : "保存",
      onSubmit: e => {
        const a = e.studentId;
        if (e.submissionId && (e.applicationIds || []).length) return Ae("“共用平台”与“指定院校”只能选一种", {
          error: !0
        }), !1;
        if ("ps" === e.type) {
          const s = (e.applicationIds || []).map(bt.app).map(t => ({
            a: t,
            p: St(t).find(t => kt(t.sub))
          })).filter(t => t.p);
          if (s.length) return Ae(`${s.map(t => ft(t.a)).join("、")} 通过 ${It(s[0].p.sub)} 申请，Personal Statement 随平台只提交一份。请在上方“随某个平台提交”中选择；如学校另有陈述要求，请选“院校补充文书”。`, {
            error: !0,
            ms: 9e3
          }), !1;
          const i = (d = a, n = e.submissionId, o = t.id, n && kt(bt.sub(n)) && st.where("documents", t => t.studentId === d && "ps" === t.type && t.submissionId === n && t.id !== o && !t.archived)[0] || null);
          if (i) return Ae(`该学生在 ${It(bt.sub(e.submissionId))} 下已经有一份 Personal Statement（“${i.title}”），平台只接受一份。`, {
            error: !0,
            ms: 9e3
          }), !1;
        }
        var d, n, o;
        const wfMode = "ps" === e.type ? "standard" : (e.workflowMode === "fast" ? "fast" : "standard");
        Object.assign(t, {
          studentId: a,
          type: e.type,
          title: e.title || F[e.type].label,
          submissionId: e.submissionId || null,
          applicationIds: e.submissionId ? [] : e.applicationIds || [],
          parentDocumentId: e.parentDocumentId || null,
          workflowMode: wfMode,
          writerId: e.writerId,
          dueDate: e.dueDate,
          wordLimit: e.wordLimit,
          needStudentConfirm: e.needStudentConfirm,
          brief: e.brief
        }), s && Object.assign(t, {
          id: i("doc"),
          status: "drafting",
          currentVersionId: null
        }), st.put("documents", t), s ? (Jt(a, null, `文书立项：${t.title}（${$t(t.writerId)}）`, !1), Rs("#/doc/" + t.id)) : Vs();
      }
    }), window.__docFormBody = o;
  }
  function As(t) {
    const e = !t.id;
    Oe({
      title: e ? "登记文件" : "编辑文件",
      sub: bt.student(t.studentId)?.name + " · 状态为「收集中」时可先建占位条目，稍后再补网盘链接",
      body: `<div class="form-grid">\n    ${Le("title", "名称", t.title, "text", {
        required: !0
      })}${Le("kind", "类型", t.kind, "select", {
        options: Object.entries(H)
      })}\n    ${Le("applicationIds", "用于（不选 = 通用材料）", t.applicationIds || [], "checks", {
        full: !0,
        options: bt.activeAppsOf(t.studentId).map(t => [t.id, yt(t)])
      })}\n    ${Le("roundIds", "对应考试轮次", t.roundIds || [], "checks", {
        full: !0,
        options: st.where("rounds", e => e.studentId === t.studentId && L[e.kind]?.media).map(t => [t.id, ft(bt.app(t.applicationId)) + " · " + X(L, t.kind)])
      })}\n    ${e ? Le("link", "网盘链接（V1，收集中可留空）", "", "url", {
        full: !0,
        placeholder: "https://（状态为“收集中”时可先留空）"
      }) + Le("fileName", "文件名", "") : ""}\n    ${Le("status", "状态", t.status, "select", {
        options: Te(G)
      })}${Le("note", "备注", t.note, "text", {
        full: !e
      })}</div>`,
      footExtra: e ? "" : `<button type="button" class="btn sm danger" data-act="mat-archive" data-id="${t.id}">归档</button>`,
      onSubmit: s => {
        const cleanLink = S(s.link || "");
        if (e && ((s.link && !cleanLink) || ("collecting" !== s.status && !cleanLink))) {
          return Ae(s.link ? "请填写以 http:// 或 https:// 开头的有效网盘链接" : "非「收集中」状态请填写以 http:// 或 https:// 开头的网盘链接", { error: !0 }), !1;
        }
        Object.assign(t, {
          title: s.title,
          kind: s.kind,
          applicationIds: s.applicationIds || [],
          roundIds: s.roundIds || [],
          status: s.status,
          note: s.note
        }), e && (t.id = i("m"), t.versions = cleanLink ? [{
          no: 1,
          link: cleanLink,
          fileName: s.fileName,
          note: "",
          by: ae().id,
          at: d()
        }] : [], t.feedback = []), st.put("materials", t), e && Jt(t.studentId, t.applicationIds[0], `登记文件：${t.title}`, !1), Vs();
      }
    });
  }
  function qs(t) {
    const e = !t.id;
    Oe({
      title: e ? "添加曲目" : "编辑曲目",
      body: `<div class="form-grid">${Le("composer", "作曲家", t.composer, "text", {
        required: !0
      })}${Le("title", "作品", t.title, "text", {
        required: !0
      })}${Le("duration", "时长", t.duration, "text", {
        placeholder: "9:30"
      })}${Le("status", "状态", t.status, "select", {
        options: Te(J)
      })}\n    ${Le("applicationIds", "用于", t.applicationIds || [], "checks", {
        full: !0,
        options: bt.activeAppsOf(t.studentId).map(t => [t.id, yt(t)])
      })}${Le("round", "轮次说明", t.round, "text", {
        placeholder: "预审 / 现场"
      })}${Le("note", "备注", t.note)}</div>`,
      footExtra: e ? "" : `<button type="button" class="btn sm danger" data-act="rep-delete" data-id="${t.id}">删除</button>`,
      onSubmit: s => {
        Object.assign(t, s, {
          applicationIds: s.applicationIds || []
        }), e && (t.id = i("rp")), st.put("repertoire", t), Vs();
      }
    });
  }
  function Os(t) {
    const e = !t.id;
    Oe({
      title: e ? "添加推荐人" : "编辑推荐人",
      sub: "学生也可以在采集表中填写推荐人信息",
      wide: !0,
      body: `<div class="form-grid">${Le("name", "姓名", t.name, "text", {
        required: !0
      })}${Le("title", "职称及职务", t.title)}${Le("phone", "电话 / 微信", t.phone)}${Le("email", "电子邮箱", t.email, "email")}${Le("course", "教授的课程 / 科目", t.course)}${Le("duration", "授课时间长度", t.duration)}${Le("relation", "与学生的关系说明", t.relation, "text", {
        full: !0
      })}${Le("address", "通信地址", t.address, "text", {
        full: !0
      })}${Le("bio", "背景简介", t.bio, "textarea", {
        full: !0
      })}\n    ${e ? Le("target", "同时建立推荐信请求", "", "select", {
        full: !0,
        options: [["", "暂不建立"]].concat($s(t.studentId))
      }) : ""}${Le("note", "内部备注", t.note, "text", {
        full: !0
      })}</div>`,
      onSubmit: s => {
        Object.assign(t, {
          name: s.name,
          title: s.title,
          phone: s.phone,
          email: s.email,
          course: s.course,
          duration: s.duration,
          relation: s.relation,
          address: s.address,
          bio: s.bio,
          note: s.note
        }), e && (t.id = i("rc"), t.fromIntake = !1), st.put("recommenders", t), e && s.target && st.put("refRequests", {
          id: i("rq"),
          recommenderId: t.id,
          studentId: t.studentId,
          target: s.target,
          status: "not_invited",
          invitedAt: "",
          dueAt: ""
        }), Vs();
      }
    });
  }
  function Cs(e) {
    const s = !e.id,
      a = st.where("students", t => !st.where("users", s => s.studentId === t.id && s.id !== e.id).length);
    Oe({
      title: s ? "新建账号" : "编辑账号",
      body: `<div class="form-grid">${Le("name", "姓名", e.name, "text", {
        required: !0
      })}${Le("username", "登录名", e.username, "text", {
        required: !0
      })}\n    ${Le("role", "角色", e.role, "select", {
        options: Object.keys(A).map(t => [t, A[t].label])
      })}${Le("studentId", "关联学生（仅学生账号）", e.studentId || "", "select", {
        options: [["", "—"]].concat(a.map(t => [t.id, t.name]))
      })}\n    <div class="field full"><div class="hint">申请主管：全部权限；申请顾问：管理自己负责的学生；文书老师：撰写被分配的文书，查看相关学生资料；学生：只看自己的进度并确认文书。</div></div></div>`,
      onSubmit: a => {
        if (st.where("users", t => t.username === a.username && t.id !== e.id).length) return Ae("登录名已被使用", {
          error: !0
        }), !1;
        if ("student" === a.role && !a.studentId) return Ae("学生账号需要关联学生档案", {
          error: !0
        }), !1;
        if (e.id === ae().id && "supervisor" !== a.role) return Ae("不能修改自己的主管角色", {
          error: !0
        }), !1;
        const d = {
          name: a.name,
          username: a.username,
          role: a.role,
          studentId: "student" === a.role ? a.studentId : null
        };
        t ? (s ? ge.call("POST", "/users", d) : ge.call("PUT", "/users/" + e.id, d)).then(t => {
          s ? (st.data.users.push(t.user), setTimeout(() => Se([{
            name: t.user.name,
            username: t.user.username,
            password: t.password
          }]), 50)) : Object.assign(e, t.user), Vs();
        }).catch(t => Ae(t.message, {
          error: !0
        })) : (Object.assign(e, d), s && (e.id = i("u"), e.active = !0), st.put("users", e), Vs());
      }
    });
  }
  function Ds(t) {
    const e = !t.id;
    Oe({
      title: e ? "新增任务模板" : "编辑任务模板",
      wide: !0,
      body: `<div class="form-grid">${Le("title", "任务名称", t.title, "text", {
        required: !0,
        full: !0
      })}\n    ${Le("category", "类别", t.category, "select", {
        options: Object.entries(O)
      })}${Le("cond", "适用于", t.cond, "select", {
        options: Object.entries(Z)
      })}\n    ${Le("scope", "生成范围", t.scope, "select", {
        options: Object.entries(K),
        hint: "学生级：如收集证件；平台级：如 UCAS 提交、推荐信；院校级：如各校录像"
      })}${Le("offset", "相对官方截止的天数", t.offset, "number", {
        hint: "负数 = 截止前；正数 = 截止后。录像类按录像截止计算，考试类按考试日期计算"
      })}\n    ${Le("effect", "完成联动", t.effect || "", "select", {
        options: Object.entries(W)
      })}${Le("active", "启用", !1 !== t.active, "check")}\n    ${Le("after", "前置模板（软顺序）", t.after || [], "checks", {
        full: !0,
        options: st.where("templates", e => e.id !== t.id).map(t => [t.id, t.title])
      })}</div>`,
      footExtra: e ? "" : `<button type="button" class="btn sm danger" data-act="tpl-delete" data-id="${t.id}">删除</button>`,
      onSubmit: s => {
        Object.assign(t, s, {
          offset: Number(s.offset) || 0,
          after: s.after || []
        }), e && (t.id = i("tpl")), st.put("templates", t), Vs();
      }
    });
  }
  function _s(t, e) {
    const s = document.createElement("a");
    s.href = URL.createObjectURL(new Blob([e], {
      type: "application/json"
    })), s.download = t, document.body.appendChild(s), s.click(), setTimeout(() => {
      URL.revokeObjectURL(s.href), s.remove();
    }, 500);
  }
  function Ls(t, e) {
    const s = document.createElement("input");
    s.type = "file", s.accept = t, s.onchange = () => {
      const t = s.files[0];
      if (!t) return;
      const a = new FileReader();
      a.onload = () => {
        try {
          e(a.result);
        } catch (t) {
          Ae("读取失败：" + t.message, {
            error: !0
          });
        }
      }, a.readAsText(t);
    }, s.click();
  }
  function Es(t, {
    submit: e = !1,
    quiet: s = !1
  } = {}) {
    const a = document.getElementById("intakeForm");
    if (!a || a.dataset.sid !== t) return !1;
    const i = bt.student(t);
    if (!rs(ce.editIntake(t))) return !1;
    const n = be(i),
      {
        p: o,
        tables: l,
        recs: r,
        checks: c
      } = function (t) {
        const e = {},
          s = {},
          a = {},
          i = {};
        for (const d of t.elements) {
          if (!d.name) continue;
          if ("radio" === d.type && !d.checked) continue;
          const t = "checkbox" === d.type ? d.checked : d.value.trim(),
            n = d.name.split(".");
          if ("p" === n[0]) e[n[1]] = t;else if ("t" === n[0]) {
            const [, e, a, i] = n;
            ((s[e] ||= [])[a] ||= {})[i] = t;
          } else if ("r" === n[0]) {
            const [, e, s] = n;
            (a[e] ||= {})[s] = t;
          } else if ("c" === n[0]) {
            const [, e, s] = n;
            (i[e] ||= {})[s] = t;
          }
        }
        for (const t in s) s[t] = s[t].filter(Boolean);
        return {
          p: e,
          tables: s,
          recs: Object.values(a),
          checks: i
        };
      }(a);
    i.profile = Object.assign(i.profile || {}, o, l, {
      files: c
    });
    const isStu = le();
    for (const rec of r) {
      const e = st.get("recommenders", rec.id);
      if (!e) continue;
      if (isStu && (e.fromIntake !== !0 || e._locked)) continue;
      const changed = Object.keys(rec).some(k => "id" !== k && String(e[k] ?? "").trim() !== String(rec[k] ?? "").trim());
      if (!changed) continue;
      const updated = Object.assign({}, e, rec);
      isStu && (updated.fromIntake = !0);
      delete updated._locked;
      st.put("recommenders", updated);
    }
    const u = be(i),
      p = Object.keys(u).filter(t => u[t] !== n[t]),
      v = i.intake ||= {
        status: "not_started",
        changes: []
      },
      h = d(),
      b = isStu;
    if (e) {
      const missing = $e(i);
      if (missing.length) {
        if (b && "not_started" === v.status && p.length) v.status = "draft";
        v.savedAt = h, st.put("students", i);
        const firstSec = missing.some(m => !["至少一位监护人的姓名与电话", "当前就读学校"].includes(m)) ? "s1" : missing.includes("至少一位监护人的姓名与电话") ? "s2" : "s3";
        document.getElementById("sec-" + firstSec)?.scrollIntoView({behavior: "smooth", block: "start"});
        return Ae("还需要填写：" + missing.slice(0, 6).join("、") + (missing.length > 6 ? " 等" : ""), {
          error: !0,
          ms: 8e3
        }), !1;
      }
    }
    if (p.length) {
      if (b && ["submitted", "verified", "updated"].includes(v.status)) {
        "submitted" !== v.status && (v.status = "updated");
        const t = (v.changes ||= [])[v.changes.length - 1];
        t && t.by === ae().id && Date.now() - new Date(t.at) < 18e5 ? (t.fields = f(t.fields.concat(p)), t.at = h) : v.changes.push({
          at: h,
          by: ae().id,
          fields: p
        });
      }
      b && "not_started" === v.status && (v.status = "draft");
    }
    const notifyFields = p.length ? p : ((v.changes || []).slice(-1)[0]?.fields || []);
    if (e && ["not_started", "draft"].includes(v.status)) {
      v.status = "submitted", v.submittedAt = h, Jt(t, null, "学生提交了基础信息采集表", !0);
    } else if (e && ["submitted", "verified", "updated"].includes(v.status) && notifyFields.length) {
      if ("verified" === v.status) v.status = "updated";
      const summary = "：" + notifyFields.slice(0, 4).join("、") + (notifyFields.length > 4 ? " 等" : "");
      Jt(t, null, "学生更新了基础信息采集表" + summary, !0);
    }
    !b && p.length && Jt(t, null, `${ae().name} 修改了采集表：${p.slice(0, 4).join("、")}${p.length > 4 ? " 等" : ""}`, !1), v.savedAt = h, st.put("students", i);
    const $ = document.getElementById("intakeSaved");
    return $ && ($.textContent = "已保存 " + m(h)), s || Ae(e ? "已提交给顾问，之后仍可修改" : "已保存"), !0;
  }
  function Ts(t) {
    const e = t.profile || {};
    return `<div class="stack tight">${ve.filter(t => t.essay).flatMap(t => t.fields).map(t => `<div class="card"><b class="small" style="color:var(--accent)">${a(t.label)}</b><div class="small mt8" style="white-space:pre-wrap;line-height:1.75">${e[t.key] ? a(e[t.key]) : '<span class="muted2">未填写</span>'}</div></div>`).join("")}</div>`;
  }
  function Ms(t, e) {
    const s = (e || []).filter(e => t.some(t => String(e[t.key] || "").trim()));
    return s.length ? `<div class="table-wrap" style="border:1px solid var(--line);border-radius:10px"><table><thead><tr>${t.map(t => `<th>${a(t.label)}</th>`).join("")}</tr></thead><tbody>${s.map(e => `<tr>${t.map(t => `<td class="small">${a(e[t.key] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : '<div class="small muted2">未填写</div>';
  }
  ms["round-delete"] = t => {
    const e = st.get("rounds", t.dataset.id);
    rs(e && ce.manage(e.studentId)) && De("删除这个轮次？", () => {
      st.remove("rounds", e.id), Vs();
    }, {
      danger: !0,
      yes: "删除"
    });
  }, ce.editIntake = t => le() && ae().studentId === t || ce.manage(t);
  let Ns = null;
  function Bs(t) {
    const e = window.scrollY;
    t(), window.scrollTo(0, e);
  }
  function Ps() {
    const t = (location.hash || "#/home").replace(/^#\/?/, "").split("/").filter(Boolean);
    return {
      name: t[0] || "home",
      a: t[1] || "",
      b: t[2] || ""
    };
  }
  function Rs(t) {
    location.hash === t ? Vs() : location.hash = t;
  }
  function Fs() {
    const t = ae();
    if (!t) return [];
    const e = new Set(ce.students().map(t => t.id)),
      s = st.where("tasks", e => e.assigneeId === t.id && Kt(e)),
      a = Bt(s).length,
      i = s.filter(t => t.dueDate && u(t.dueDate) <= 7).length,
      d = st.where("documents", s => !s.archived && (e.has(s.studentId) || s.writerId === t.id) && ue(s) && (!le() || Vt(s).length > 0 || (!s.submissionId && !(s.applicationIds || []).length))).length,
      n = i + fqReminderCount() ? {
        n: i + fqReminderCount(),
        hot: a > 0
      } : null,
      o = d ? {
        n: d,
        hot: !0
      } : null;
    if ("student" === t.role) {
      const intakeSt = bt.student(t.studentId)?.intake?.status || "not_started",
        sentFeeCnt = st.where("feeBills", b => b.studentId === t.studentId && b.status === "sent").length;
      return [
        ["home", "home", "我的申请", o],
        ["library", "book", "院校要求库"],
        ["intake", "user", "基础信息", ["not_started", "draft"].includes(intakeSt) ? {n: "!", hot: !0} : null],
        ["fees", "folder", "付款", sentFeeCnt ? {n: sentFeeCnt, hot: !0} : null]
      ];
    }
    if ("writer" === t.role) return [["home", "home", "工作台"], ["docs", "file", "我的文书", o], ["tasks", "checksq", "我的任务", n], ["students", "users", "相关学生"], ["library", "book", "院校要求库"]];
    const l = [["home", "home", "工作台"], ["students", "users", "supervisor" === t.role ? "学生" : "我的学生", {
      n: ce.students().filter(t => "active" === t.status).length
    }], ["tasks", "checksq", "supervisor" === t.role ? "任务" : "我的任务", n], ["docs", "file", "文书协作", o], ["files", "folder", "文件库"], ["library", "book", "院校要求库"]];
    const claimedCnt = st.all("feeBills").filter(b => b.status === "claimed").length;
    l.push(["fees", "folder", "收款", claimedCnt ? {n: claimedCnt, hot: !0} : null]);
    return "supervisor" === t.role && l.push(["settings", "settings", "系统设置"]), l;
  }
  function Vs() {
    const s = document.getElementById("app");
    if (!se.user) return s.innerHTML = t ? "" : Us(), void (t && (location.href = "/login"));
    if (t && ae().mustChange) return void (document.getElementById("pwForm")?.dataset.uid === String(ae()?.id || "") || (s.innerHTML = (!0, `<div class="login"><div class="login-card"><div class="brand"><img src="${e}" alt="Fantasme"><div><div class="brand-title">枫琴申请工作站</div><div class="brand-en">Fantasme Application Center</div></div></div>\n    <h3 style="margin:4px 0 4px;color:var(--accent)">首次登录，请设置新密码</h3><p class="small muted" style="margin-top:0">${a(ae()?.name || "")}，新密码至少 8 位，需同时包含字母和数字。</p>\n    <form id="pwForm" data-uid="${a(ae()?.id || "")}" class="stack tight">${Le("old", "初始密码", "", "password", {
      required: !0
    })}${Le("new", "新密码", "", "password", {
      required: !0
    })}${Le("new2", "再次输入新密码", "", "password", {
      required: !0
    })}\n    <button class="btn primary" type="submit" style="padding:10px">保存新密码</button></form>\n    <div class="row mt12" style="justify-content:center"><button class="linkbtn small" data-act="logout">退出登录</button></div></div></div>`)));
    const i = Ps();
    let d = "";
    try {
      switch (i.name) {
        case "home":
          d = le() ? ls() : oe() ? function () {
            const t = ae(),
              e = st.where("documents", e => e.writerId === t.id && !e.archived),
              s = e.filter(t => ["drafting", "revising"].includes(t.status)).sort((t, e) => ("revising" === e.status) - ("revising" === t.status) || $(t.dueDate, e.dueDate)),
              i = e.filter(t => ["advisor_review", "supervisor_review", "student_review"].includes(t.status)),
              d = e.filter(t => "final" === t.status),
              n = e.filter(t => "final" !== t.status && t.dueDate && u(t.dueDate) <= 7),
              o = Re(st.where("tasks", e => e.assigneeId === t.id && Kt(e)));
            return `<div class="page-head"><div><h2>${Ye()}，${a(t.name)}<em>Writer</em></h2><p>${p(l())} · 需要你撰写或修改的文书排在最前面。</p></div></div>\n    <div class="grid stats">\n      ${Je("待我撰写 / 修改", s.length, s.filter(t => "revising" === t.status).length + " 份被退回修改", {
              cls: s.length ? "warn" : ""
            })}\n      ${Je("审核中", i.length, "等待顾问 / 主管 / 学生")}\n      ${Je("已定稿", d.length, "本季累计")}\n      ${Je("7 天内截止", n.length, "未定稿的文书", {
              cls: n.length ? "err" : ""
            })}\n    </div>\n    <div class="grid cols-main"><div class="stack">\n      <section class="panel"><div class="panel-head"><div><h3>${I("edit")} 待我撰写 / 修改</h3><p>退回的文书显示最近一次修改意见</p></div></div><div class="panel-body stack tight">${s.map(t => Fe(t)).join("") || Me("没有待写的文书")}</div></section>\n      <section class="panel"><div class="panel-head"><div><h3>${I("checksq")} 我的任务</h3></div></div>${Pe(o, {
              compact: !0,
              emptyTitle: "没有分配给你的任务"
            })}</section>\n    </div><div class="stack">\n      <section class="panel"><div class="panel-head"><div><h3>${I("clock")} 审核中</h3><p>等待他人处理</p></div></div><div class="panel-body stack tight">${i.map(t => Fe(t)).join("") || Me("暂无")}</div></section>\n    </div></div>`;
          }() : function () {
            const t = ae(),
              e = de(),
              s = ce.students().filter(t => "active" === t.status),
              i = new Set(s.map(t => t.id)),
              d = st.where("applications", t => i.has(t.studentId) && !t.withdrawn),
              n = d.filter(t => !Dt(t).closed),
              o = Rt(d.flatMap(Nt)),
              r = st.where("tasks", t => i.has(t.studentId) && Kt(t)),
              c = e ? r : r.filter(e => e.assigneeId === t.id),
              b = Bt(e ? r : c),
              f = Re(c.filter(t => t.dueDate && u(t.dueDate) <= 7)),
              g = st.where("documents", t => i.has(t.studentId) && !t.archived && ue(t)),
              y = st.where("documents", t => i.has(t.studentId) && "revising" === t.status && "student" === Gt(t)?.stage),
              k = o.filter(t => "err" === t.level).length,
              w = o.filter(t => "warn" === t.level).length,
              x = d.flatMap(t => Et(t).filter(t => "exam" === t.kind || "round" === t.kind || "deadline" === t.kind).map(e => Object.assign({
                app: t
              }, e))).filter(t => {
                const e = u(t.date);
                return e >= 0 && e <= 30;
              }).sort((t, e) => $(t.date, e.date)),
              S = `<section class="panel"><div class="panel-head"><div><h3>${I("alert")} 风险预警</h3><p>由截止日期、提交状态、考试轮次与语言成绩自动计算</p></div><span class="row">${k ? `<span class="pill err">${k} 紧急</span>` : ""}${w ? `<span class="pill warn">${w} 注意</span>` : ""}</span></div>\n    <div class="list">${o.slice(0, 12).map(t => function (t, {
                showStudent: e = !0
              } = {}) {
                const s = bt.student(t.studentId),
                  i = bt.app(t.applicationId),
                  d = "err" === t.level ? "alert" : "warn" === t.level ? "clock" : "flag",
                  n = [e ? s?.name : "", i ? ft(i) : ""].filter(Boolean).join(" · ");
                return `<div class="item click" data-act="go" data-href="${i ? "#/app/" + i.id : "#/student/" + t.studentId}"><div class="mark ${"info" === t.level ? "" : t.level}">${I(d)}</div><div class="main"><div class="title">${a(t.text)}</div><div class="meta">${a(n)}${t.date ? " · " + p(t.date) : ""}</div></div></div>`;
              }(t)).join("") || Me("暂无风险", "所有申请都在正常推进。")}</div>${o.length > 12 ? `<div class="panel-foot">另有 ${o.length - 12} 条，进入学生页面查看</div>` : ""}</section>`,
              j = `<section class="panel"><div class="panel-head"><div><h3>${I("checksq")} ${e ? "团队逾期任务" : "我的待办（7 天内与逾期）"}</h3><p>${e ? "逾期未完成的任务" : "按截止日期排序；可直接修改状态"}</p></div><button class="btn sm" data-act="go" data-href="#/tasks">全部任务 ${I("arrow")}</button></div>\n    ${Pe(e ? Re(b) : f, {
                compact: !e,
                emptyTitle: e ? "没有逾期任务" : "近 7 天没有到期任务"
              })}</section>`,
              q = `<section class="panel"><div class="panel-head"><div><h3>${I("file")} ${e ? "待我定稿" : "待我审核的文书"}</h3><p>${e ? "顾问已审核通过，等待主管定稿" : "文书老师已送审的版本"}</p></div><span class="count ${g.length ? "hot" : ""}">${g.length}</span></div>\n    <div class="panel-body stack tight">${g.map(t => Fe(t)).join("") || Me("没有待处理的文书")}</div>\n    ${y.length ? `<div class="panel-foot">学生提出修改：${y.map(t => `<button class="linkbtn" data-act="go" data-href="#/doc/${t.id}">${a(bt.student(t.studentId)?.name)} · ${a(t.title)}</button>`).join("、")}</div>` : ""}</section>`,
              O = s.filter(t => ["submitted", "updated"].includes(t.intake?.status) && ce.manage(t.id)),
              C = s.filter(t => ["not_started", "draft"].includes(t.intake?.status || "not_started")),
              D = O.length || C.length ? `<section class="panel"><div class="panel-head"><div><h3>${I("user")} 学生采集表</h3><p>学生在线填写的基础信息与文书素材</p></div>${O.length ? `<span class="count hot">${O.length}</span>` : ""}</div>\n    <div class="list">${O.map(t => {
                const e = (t.intake.changes || []).slice(-1)[0];
                return `<div class="item click" data-act="go" data-href="#/student/${t.id}/profile"><div class="mark warn">${I("user")}</div><div class="main"><div class="title">${a(t.name)} · ${a(X(pe, t.intake.status))}</div><div class="meta">${"updated" === t.intake.status && e ? "修改了：" + a(e.fields.slice(0, 3).join("、")) + (e.fields.length > 3 ? " 等" : "") : "提交于 " + m(t.intake.submittedAt)}</div></div></div>`;
              }).join("")}\n    ${C.map(t => `<div class="item click" data-act="go" data-href="#/student/${t.id}/profile"><div class="mark">${I("clock")}</div><div class="main"><div class="title">${a(t.name)} · ${a(X(pe, t.intake?.status || "not_started"))}</div><div class="meta">学生尚未提交</div></div></div>`).join("")}</div></section>` : "",
              _ = `<section class="panel"><div class="panel-head"><div><h3>${I("calendar")} 未来 30 天关键日期</h3><p>官方截止、录像截止与考试安排（不含内部目标）</p></div></div>\n    <div class="list">${x.slice(0, 10).map(t => `<div class="item click" data-act="go" data-href="#/app/${t.app.id}"><div class="mark ${u(t.date) <= 7 ? "warn" : ""}">${I("exam" === t.kind ? "music" : "clock")}</div><div class="main"><div class="title">${a(bt.student(t.app.studentId)?.name)} · ${a(ft(t.app))}</div><div class="meta">${a(t.label)}</div></div><div class="side"><b class="small ${h(t.date)}">${p(t.date)}</b><span class="tiny muted2">${v(t.date)}</span></div></div>`).join("") || Me("30 天内没有关键日期")}</div></section>`;
            let L = "";
            if (e) {
              const t = st.where("users", t => ["advisor", "writer"].includes(t.role) && t.active);
              L = `<section class="panel"><div class="panel-head"><div><h3>${I("users")} 团队负载</h3><p>在申学生、未完成任务与进行中的文书</p></div><button class="btn sm" data-act="go" data-href="#/settings/users">分配</button></div><div class="table-wrap"><table><thead><tr><th>成员</th><th>学生</th><th>未完成任务</th><th>逾期</th><th>文书进行中</th></tr></thead><tbody>${t.map(t => {
                const e = "advisor" === t.role ? st.where("students", e => e.advisorId === t.id && "active" === e.status) : st.where("students", e => (e.writerIds || []).includes(t.id) && "active" === e.status),
                  s = st.where("tasks", e => e.assigneeId === t.id && Kt(e)),
                  i = st.where("documents", e => e.writerId === t.id && "final" !== e.status && !e.archived);
                return `<tr><td><div class="td-main">${a(t.name)}</div><div class="td-sub">${A[t.role].label}</div></td><td>${e.length}</td><td>${s.length}</td><td>${Bt(s).length ? `<span class="pill err">${Bt(s).length}</span>` : "0"}</td><td>${"writer" === t.role ? i.length : "—"}</td></tr>`;
              }).join("")}</tbody></table></div></section>`;
            }
            return `<div class="page-head"><div><h2>${Ye()}，${a(t.name)}<em>${e ? "Supervisor" : "Advisor"}</em></h2><p>${p(l())} · ${e ? "全部学生" : "你负责的 " + s.length + " 位学生"}的风险、待办与需要你审核的文书。</p></div>\n    <div class="page-actions">${e || ne() ? `<button class="btn" data-act="task-new">${I("plus")} 新建任务</button><button class="btn primary" data-act="student-new">${I("plus")} 新建学生</button>` : ""}</div></div>\n    <div class="grid stats">\n      ${Je(e ? "在申学生" : "我的学生", s.length, `${n.length} 个申请进行中`, {
              href: "#/students"
            })}\n      ${Je("风险预警", k + w, k ? `其中 ${k} 条紧急` : "没有紧急事项", {
              cls: k ? "err" : w ? "warn" : ""
            })}\n      ${Je(e ? "团队逾期与主管提醒" : "我的逾期与主管提醒", b.length + fqReminderCount(), `逾期 ${b.length} · 主管提醒 ${fqReminderCount()}`, {
              cls: b.length ? "err" : "",
              href: "#/tasks"
            })}\n      ${Je(e ? "待我定稿" : "待我审核文书", g.length, y.length ? `另有 ${y.length} 份学生提出修改` : "文书协作", {
              cls: g.length ? "warn" : "",
              href: "#/docs"
            })}\n    </div>\n    <div class="grid cols-main"><div class="stack">${S}${j}</div><div class="stack">${q}${D}${_}${L}</div></div>`;
          }();
          break;
        case "students":
          d = le() ? ls() : function () {
            const t = Ke.q.toLowerCase();
            let e = ce.students().filter(t => "all" === Ke.status || t.status === Ke.status);
            Ke.advisor && (e = e.filter(t => t.advisorId === Ke.advisor)), t && (e = e.filter(e => [e.name, e.englishName, e.currentSchool, ot(e.majorId), ...bt.appsOf(e.id).map(ft)].join(" ").toLowerCase().includes(t)));
            const s = e.map(t => {
              const e = bt.activeAppsOf(t.id),
                s = e.flatMap(Nt),
                i = s.filter(t => "err" === t.level).length,
                d = s.filter(t => "warn" === t.level).length,
                n = e.map(t => Tt(t)).filter(t => t && u(t.date) >= 0).sort((t, e) => $(t.date, e.date))[0];
              return `<tr class="click" data-act="go" data-href="#/student/${t.id}">\n      <td><div class="td-main">${a(t.name)} <span class="muted2" style="font-weight:500">${a(t.englishName || "")}</span></div><div class="td-sub">${a(t.currentSchool || "")}</div></td>\n      <td><div>${a(t.season)} · ${"PG" === t.level ? "研究生" : "本科"}</div><div class="td-sub">${a(ot(t.majorId))}</div></td>\n      <td><div>${a($t(t.advisorId))}</div><div class="td-sub">文书：${a((t.writerIds || []).map($t).join("、") || "未分配")}</div></td>\n      <td><div class="stack tight" style="gap:4px">${e.map(t => `<div class="row" style="gap:8px"><span class="tag" style="min-width:64px">${a(ft(t))}</span>${Lt(t)}<span class="tiny muted">${a(Dt(t).label)}</span></div>`).join("") || '<span class="muted2 small">尚未添加院校</span>'}</div></td>\n      <td>${i ? `<span class="pill err">${i} 紧急</span> ` : ""}${d ? `<span class="pill warn">${d} 注意</span>` : ""}${i || d ? "" : '<span class="muted2 small">—</span>'}</td>\n      <td>${n ? `<div class="${h(n.date)}">${p(n.date)}</div><div class="td-sub">${a(n.label)}</div>` : '<span class="muted2">—</span>'}</td>\n    </tr>`;
            }).join("");
            return `<div class="page-head"><div><h2>${de() ? "全部学生" : oe() ? "相关学生" : "我的学生"}<em>Students</em></h2><p>每行显示该学生各院校的申请主线；点击进入学生工作区。</p></div>\n    <div class="page-actions">${de() || ne() ? `<button class="btn primary" data-act="student-new">${I("plus")} 新建学生</button>` : ""}</div></div>\n    <section class="panel"><div class="filters">\n      <input class="input" placeholder="搜索姓名、学校、院校…" value="${a(Ke.q)}" data-act="filter" data-key="q" data-scope="list">\n      <select class="select" data-act="filter" data-key="status" data-scope="list">${[["active", "在申学生"], ["archived", "已归档"], ["all", "全部"]].map(([t, e]) => `<option value="${t}" ${Ke.status === t ? "selected" : ""}>${e}</option>`).join("")}</select>\n      ${de() ? `<select class="select" data-act="filter" data-key="advisor" data-scope="list"><option value="">全部顾问</option>${st.where("users", t => "advisor" === t.role).map(t => `<option value="${t.id}" ${Ke.advisor === t.id ? "selected" : ""}>${a(t.name)}</option>`).join("")}</select>` : ""}\n      <span class="spacer"></span><span class="small muted2">共 ${e.length} 名</span></div>\n      ${e.length ? `<div class="table-wrap"><table><thead><tr><th>学生</th><th>申请季 / 专业</th><th>顾问 / 文书</th><th>各校申请主线</th><th>风险</th><th>下一个关键日期</th></tr></thead><tbody>${s}</tbody></table></div>` : Me("没有符合条件的学生")}\n    </section>`;
          }();
          break;
        case "student":
          d = le() ? ls() : function (t, e = "apps") {
            const s = bt.student(t);
            if (!s || !ce.seeStudent(t)) return Qe("找不到这位学生，或你没有查看权限。");
            const i = ce.manage(t),
              d = bt.appsOf(t).filter(t => !t.withdrawn),
              n = bt.docsOf(t),
              o = bt.tasksOf(t).filter(Kt),
              l = n.filter(ue).length,
              r = [["apps", "院校申请", d.length], ["docs", "文书", l ? {
                n: l,
                hot: !0
              } : n.length], ["files", "文件与曲目", bt.matsOf(t).length], ["tasks", "任务", Bt(o).length ? {
                n: o.length,
                hot: !0
              } : o.length], ["refs", "推荐人", bt.recsOf(t).length], ["profile", "学生档案", ["submitted", "updated"].includes(s.intake?.status) && ce.manage(t) ? {
                n: "!",
                hot: !0
              } : null], ["activity", "动态"]];
            r.some(t => t[0] === e) || (e = "apps");
            let c = "";
            return c = "apps" === e ? function (t, e) {
              const s = bt.appsOf(t.id),
                i = s.filter(t => !t.withdrawn),
                d = s.filter(t => t.withdrawn),
                n = Rt(i.flatMap(Nt)),
                o = bt.subsOf(t.id).filter(t => bt.appsOfSub(t.id).length),
                l = i.map(t => {
                  const e = Dt(t),
                    s = Tt(t),
                    i = St(t);
                  return `<tr class="click" data-act="go" data-href="#/app/${t.id}">\n      <td><div class="fq-sch-cell">${fqSchoolLogo(dt(t.schoolId) || t, 28)}<div><div class="td-main">${a(ft(t))} · ${a(t.program || "")}</div><div class="td-sub">${a(gt(t))} · ${a(ot(t.majorId))}</div></div></div></td>\n      <td><div class="stack tight" style="gap:4px">${Lt(t)}<span class="stage-label ${e.bad ? "date-red" : ""}">${a(e.label)}</span></div></td>\n      <td>${i.map(t => `<div class="row" style="gap:6px;flex-wrap:nowrap"><span class="small">${a(It(t.sub))}</span>${At(t)}</div>`).join("") || '<span class="pill err">未设置提交项</span>'}</td>\n      <td>${s ? `<div class="${h(s.date)}">${p(s.date)}</div><div class="td-sub">${a(s.label)}</div>` : '<span class="muted2">—</span>'}</td>\n      <td>${Q(B, t.outcome?.type || "pending")}</td>\n    </tr>`;
                }).join(""),
                r = o.map(t => {
                  const s = st.where("documents", e => e.submissionId === t.id && !e.archived),
                    subApps = bt.appsOfSub(t.id),
                    subAppIds = new Set(subApps.map(x => "app:" + x.id)),
                    i = st.where("refRequests", e => e.target === "sub:" + t.id || subAppIds.has(e.target)),
                    d = Ct(t.id),
                    pUrl = fqResolveSubmissionUrl(t, subApps[0]);
                  return `<div class="card"><div class="row between"><div><div class="card-title">${a(It(t))}</div><div class="card-meta">${kt(t) ? "共用：" : ""}${a(wt(t))}${d && !xt(t) ? ` · 最早截止 <span class="${h(d, 14)}">${p(d)}</span>` : ""}</div></div>${Q(_, t.status)}</div>\n      <div class="card-meta mt8">${t.submittedAt ? "提交 " + p(t.submittedAt) : "尚未提交"}${t.receivedAt ? " · 学校确认 " + p(t.receivedAt) : ""}${t.ref ? " · 编号 " + a(t.ref) : ""}${t.note ? " · " + a(t.note) : ""}</div>\n      ${s.length || i.length ? `<div class="card-meta">${s.map(t => `文书：<button class="linkbtn" data-act="go" data-href="#/doc/${t.id}">${a(t.title)}</button> ${Ht(t)}`).join(" ")}${i.length ? ` · 推荐信 ${i.filter(t => "submitted" === t.status).length}/${i.length} 已提交` : ""}</div>` : ""}\n      ${e || pUrl ? `<div class="row mt8" style="gap:8px;flex-wrap:wrap">${pUrl ? `<a class="fq-portal-btn primary" href="${a(pUrl)}" target="_blank" rel="noopener noreferrer">进入平台 ${I("external")}</a>` : ""}${e ? `<button class="btn sm" data-act="sub-edit" data-id="${t.id}">更新提交状态</button>` : ""}</div>` : ""}</div>`;
                }).join("");
              return `<div class="panel-body stack">\n    ${n.length ? `<div class="stack tight">${n.map(t => `<div class="notice ${"err" === t.level ? "err" : "info" === t.level ? "info" : ""}" style="cursor:pointer" data-act="go" data-href="#/app/${t.applicationId}">${I("err" === t.level ? "alert" : "clock")}<div><strong>${a(ft(bt.app(t.applicationId)))}：${a(t.text)}</strong></div></div>`).join("")}</div>` : ""}\n    ${i.length ? `<div class="table-wrap" style="border:1px solid var(--line);border-radius:12px"><table><thead><tr><th>院校 / 项目</th><th>申请主线</th><th>提交项</th><th>下一个关键日期</th><th>录取结果</th></tr></thead><tbody>${l}</tbody></table></div>` : Me("还没有院校申请", e ? "点击右上角“添加院校”。系统会按院校库自动带出申请平台、截止日期和考试轮次，之后都可以修改。" : "")}\n    ${r ? `<div><div class="row between" style="margin-bottom:8px"><b class="small" style="color:var(--accent)">申请平台与提交</b><span class="tiny muted2">共用平台（UCAS / Common App）只有一条记录，状态同步到所有覆盖的院校；录像在各校平台分别提交</span></div><div class="grid cols-2">${r}</div></div>` : ""}\n    ${d.length ? `<div class="small muted">已撤回：${d.map(t => `<button class="linkbtn" data-act="go" data-href="#/app/${t.id}">${a(yt(t))}</button>`).join("、")}</div>` : ""}\n  </div>`;
            }(s, i) : "docs" === e ? function (t, e) {
              return `<div class="panel-head"><div><h3>文书</h3><p>主文书走标准四阶审核；简历 CV / 作品说明等简易材料支持顾问快速通道定稿，支持学生级通用主稿与单校变体派生。</p></div>${e ? `<button class="btn primary sm" data-act="doc-new" data-sid="${t.id}">${I("plus")} 新建文书</button>` : ""}</div>${Ze(bt.docsOf(t.id))}`;
            }(s, i) : "files" === e ? function (t, e) {
              const s = bt.docsOf(t.id).filter(t => t.currentVersionId);
              return `<div class="panel-head"><div><h3>文件</h3><p>文件放在网盘，这里登记链接、版本和审核意见；可一键从采集表导入材料目录。</p></div>${e ? `<div class="row" style="gap:8px"><button class="btn sm" data-act="mat-import-intake" data-sid="${t.id}">${I("download")} 从采集表导入材料</button><button class="btn primary sm" data-act="mat-new" data-sid="${t.id}">${I("plus")} 登记文件</button></div>` : ""}</div>\n    ${We(bt.matsOf(t.id), {
                manage: () => e
              })}\n    ${s.length ? `<div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>文书文件</h3><p>文书的版本在“文书”中管理，这里只列出当前版本方便查找</p></div></div><div class="list">${s.map(t => {
                const e = st.get("versions", t.currentVersionId);
                return `<div class="item"><div class="mark">${I("file")}</div><div class="main"><div class="title"><button class="linkbtn" data-act="go" data-href="#/doc/${t.id}">${a(t.title)}</button></div><div class="meta">V${e.no} · ${a(ze(e))} · ${p(e.createdAt)}</div></div><div class="side">${Ht(t)}${He(e, "btn sm")}</div></div>`;
              }).join("")}</div>` : ""}\n    <div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>曲目</h3><p>一首曲目可用于多所院校、多个轮次</p></div>${e ? `<button class="btn sm" data-act="rep-new" data-sid="${t.id}">${I("plus")} 添加曲目</button>` : ""}</div>\n    ${Xe(bt.repOf(t.id), e)}`;
            }(s, i) : "tasks" === e ? function (t, e) {
              const s = Re(bt.tasksOf(t.id)),
                a = s.filter(Kt),
                i = s.filter(t => !Kt(t));
              return `<div class="panel-head"><div><h3>任务</h3><p>任务只表达“谁、何时、做什么”；申请是否提交以提交记录为准，完成关联任务时系统会询问是否同步。</p></div>${e ? `<button class="btn primary sm" data-act="task-new" data-sid="${t.id}">${I("plus")} 新建任务</button>` : ""}</div>\n    ${Pe(a, {
                showStudent: !1,
                emptyTitle: "没有未完成任务"
              })}\n    ${i.length ? `<details><summary class="panel-foot" style="cursor:pointer">已完成 / 不适用（${i.length}）</summary>${Pe(i, {
                showStudent: !1
              })}</details>` : ""}`;
            }(s, i) : "refs" === e ? function (t, e) {
              const s = bt.recsOf(t.id);
              const subTargets = st.where("submissions", x => x.studentId === t.id && bt.appsOfSub(x.id).length).map(x => ({ target: "sub:" + x.id, label: kt(x) ? It(x) : `${wt(x)} · ${It(x)}` }));
              const legacyAppTargets = [...new Set(st.where("refRequests", r => r.studentId === t.id && String(r.target || "").startsWith("app:")).map(r => r.target))].map(tgt => ({ target: tgt, label: yt(bt.app(tgt.slice(4))) + "（单校）" }));
              const cols = subTargets.concat(legacyAppTargets);
              const matrix = s.length && cols.length ? `<div class="panel-body" style="padding-bottom:6px"><div class="row between" style="margin-bottom:8px"><b class="small" style="color:var(--accent)">推荐人 × 申请平台矩阵</b><span class="tiny muted2">${e ? "点击单元格即可新建请求并循环切换状态（未建 → 未邀请 → 已发邀请 → 已提交）" : ""}</span></div><div class="table-wrap" style="border:1px solid var(--line);border-radius:10px"><table><thead><tr><th>推荐人</th>${cols.map(c => `<th class="small">${a(c.label)}</th>`).join("")}</tr></thead><tbody>${s.map(rc => `<tr><td class="td-main">${a(rc.name)}</td>${cols.map(col => {
                const req = st.where("refRequests", r => r.recommenderId === rc.id && r.target === col.target)[0];
                const label = req ? Y[req.status]?.[0] || req.status : "+ 建立";
                const cls = req ? (req.status === "submitted" ? "ok" : req.status === "invited" ? "info" : "warn") : "";
                return `<td>${e ? `<button type="button" class="pill ${cls}" style="border:0;cursor:pointer" data-act="ref-matrix-cell" data-rec="${a(rc.id)}" data-target="${a(col.target)}">${a(label)}</button>` : req ? Q(Y, req.status) : '<span class="muted2">—</span>'}</td>`;
              }).join("")}</tr>`).join("")}</tbody></table></div></div>` : "";
              return `<div class="panel-head"><div><h3>推荐人与推荐信</h3><p>推荐人资料可由学生在采集表中填写；使用下方矩阵可一键建立并跟进各申请平台推荐信。</p></div>${e ? `<button class="btn primary sm" data-act="rec-new" data-sid="${t.id}">${I("plus")} 添加推荐人</button>` : ""}</div>${matrix}\n  ${s.length ? `<div class="list">${s.map(t => {
                const s = st.where("refRequests", e => e.recommenderId === t.id);
                return `<div class="item"><div class="mark">${I("user")}</div><div class="main"><div class="title">${a(t.name)} <span class="muted2" style="font-weight:500">· ${a(t.title || "")}</span></div><div class="meta">${a([t.relation, t.course ? "教授 " + t.course : "", t.duration, t.phone, t.email].filter(Boolean).join(" · "))}${t.fromIntake ? ' · <span class="tag">学生填写</span>' : ""}</div>${t.bio ? `<div class="meta">${a(t.bio)}</div>` : ""}\n      <div class="stack tight mt8">${s.map(t => `<div class="row" style="gap:10px"><span class="small">${a(function (t) {
                  const [e, s] = String(t.target || "").split(":");
                  if ("sub" === e) {
                    const t = bt.sub(s);
                    return t ? `${It(t)}（${wt(t)}）` : "—";
                  }
                  return "app" === e ? yt(bt.app(s)) : "—";
                }(t))}</span>${e ? `<select class="select sm" data-act="ref-status" data-id="${t.id}">${Object.keys(Y).map(e => `<option value="${e}" ${e === t.status ? "selected" : ""}>${Y[e][0]}</option>`).join("")}</select>` : Q(Y, t.status)}<span class="tiny muted2">${t.dueAt ? "截止 " + p(t.dueAt) : ""}</span></div>`).join("") || '<span class="small muted2">尚未建立推荐信请求</span>'}</div></div>\n      ${e ? `<div class="side"><button class="btn sm" data-act="ref-new" data-id="${t.id}">添加请求</button><button class="btn sm" data-act="rec-edit" data-id="${t.id}">编辑</button></div>` : ""}</div>`;
              }).join("")}</div>` : Me("还没有推荐人")}`;
            }(s, i) : "profile" === e ? function (t, e) {
              return function (t, {
                manage: e = !1
              } = {}) {
                const s = t.profile || {},
                  i = t.intake || {
                    status: "not_started"
                  },
                  d = i.status,
                  n = (t, e) => `<div class="kv"><div class="k">${a(t)}</div><div class="v">${e ? a(e) : '<span class="muted2">未填写</span>'}</div></div>`,
                  o = (i.changes || []).slice(-1)[0],
                  l = (t, e, s, i = "") => `<div class="card"><div class="row between"><b class="small" style="color:var(--accent)">${t} ${a(e)}</b>${i}</div><div class="mt8">${s}</div></div>`,
                  r = t => ve.find(e => e.id === t),
                  c = t => `<div class="kv-grid">${r(t).fields.map(t => n(t.label, s[t.key])).join("")}</div>`,
                  u = r("s11").checklist,
                  v = s.files || {};
                return `<div class="panel-head"><div><h3>学生档案 · 基础信息采集表</h3><p>学生登录后在线填写，内容直接进入档案；顾问核对后用于填表与文书写作。</p></div>\n    <div class="row">${Q(pe, d)}${ce.editIntake(t.id) ? `<button class="btn sm" data-act="go" data-href="#/intake/${t.id}">${I("edit")} 在线编辑</button>` : ""}${e && ["submitted", "updated"].includes(d) ? `<button class="btn sm primary" data-act="intake-verify" data-sid="${t.id}">${I("check")} 标记已核对</button>` : ""}${e && ["not_started", "draft"].includes(d) ? `<button class="btn sm" data-act="intake-remind" data-sid="${t.id}">提醒学生填写</button>` : ""}</div></div>\n  <div class="panel-body stack">\n    ${"updated" === d && o ? `<div class="notice">${I("clock")}<div><strong>学生在 ${m(o.at)} 修改了以下内容，请重新核对</strong>${a(o.fields.join("、"))}</div></div>` : ""}\n    ${"not_started" === d ? `<div class="notice info">${I("user")}<div><strong>学生尚未开始填写</strong>学生用自己的账号登录后，在“基础信息”中在线填写；顾问也可以点“在线编辑”代为录入。</div></div>` : ""}\n    <div class="tiny muted2">${i.submittedAt ? "学生提交于 " + m(i.submittedAt) : ""}${i.verifiedAt ? " · " + a($t(i.verifiedBy)) + " 核对于 " + m(i.verifiedAt) : ""}</div>\n    ${l("01", "个人基本信息", c("s1"))}\n    ${l("02", "监护人信息", Ms(r("s2").table.cols, s.guardians))}\n    ${l("03", "教育背景", Ms(r("s3").table.cols, s.education) + `<div class="kv-grid mt8">${r("s3").fields.map(t => n(t.label, s[t.key])).join("")}</div>`)}\n    ${l("04", "语言能力与其他考试", Ms(r("s4").table.cols, s.tests) + `<div class="kv-grid mt8">${r("s4").fields.map(t => n(t.label, s[t.key])).join("")}</div>`)}\n    <div class="grid cols-2">${l("05", "音乐会实践、活动与比赛", Ms(r("s5").table.cols, s.activities))}${l("06", "奖项与荣誉", Ms(r("s6").table.cols, s.awards))}</div>\n    ${l("07", "其他能力、特长与兴趣爱好", c("s7"))}\n    ${l("08–09", "个人陈述素材问卷", Ts(t), '<span class="tiny muted2">文书老师在文书页面也能直接查看</span>')}\n    ${l("10", "推荐人信息", bt.recsOf(t.id).length ? `<div class="kv-grid">${bt.recsOf(t.id).map(t => n(t.name || "（未填姓名）", [t.title, t.course && "教授 " + t.course, t.duration, t.relation, t.phone, t.email].filter(Boolean).join(" · "))).join("")}</div><div class="tiny muted2 mt8">推荐信请求在“推荐人”标签中跟进</div>` : '<div class="small muted2">未填写</div>')}\n    ${l("11", "附件与文件目录", `<div class="table-wrap" style="border:1px solid var(--line);border-radius:10px"><table><thead><tr><th>材料类别</th><th>状态</th><th>文件名称</th><th>链接</th><th>备注</th></tr></thead><tbody>${u.rows.map((t, e) => {
                  const s = v[e] || {},
                    i = u.status.find(t => t[0] === s.status);
                  return `<tr><td class="small">${a(t)}</td><td>${i ? `<span class="pill ${"provided" === s.status ? "ok" : "pending" === s.status ? "warn" : ""}">${i[1]}</span>` : '<span class="muted2 small">—</span>'}</td><td class="small">${a(s.fileName || "")}</td><td class="small">${s.link ? `<a href="${a(S(s.link))}" target="_blank" rel="noopener">打开</a>` : ""}</td><td class="small">${a(s.note || "")}</td></tr>`;
                }).join("")}</tbody></table></div><div class="tiny muted2 mt8">核对后可一键导入“文件与曲目”，已存在的材料会自动跳过不重复创建。</div>`, e ? `<button class="btn sm" data-act="mat-import-intake" data-sid="${t.id}">${I("download")} 一键导入材料</button>` : "")}\n    ${l("12", "信息核对与确认", s.confirmed ? `<span class="pill ok">已确认</span> <span class="small">${a(s.confirmName || "")} · ${p(s.confirmDate)}</span>` : '<span class="small muted2">学生尚未勾选确认</span>')}\n    ${e ? l("内部", "申请平台账号（仅团队可见）", `<div class="small" style="white-space:pre-wrap">${(s.accounts || []).map(t => `${a(t.platform)}：${a(t.login)}${t.note ? "（" + a(t.note) + "）" : ""}`).join("\n") || '<span class="muted2">未登记</span>'}</div><div class="tiny muted2 mt8">只记录登录账号与密码保管位置，系统不保存密码。</div>`, `<button class="btn sm" data-act="accounts-edit" data-id="${t.id}">编辑</button>`) : ""}\n  </div>`;
              }(t, {
                manage: e,
                staff: !0
              });
            }(s, i) : function (t, e) {
              const s = st.where("activity", e => e.studentId === t.id).sort((t, e) => String(e.at).localeCompare(String(t.at)));
              return `<div class="panel-head"><div><h3>动态</h3><p>标记“学生可见”的动态会显示在学生页面上。</p></div>${e ? `<button class="btn sm" data-act="activity-new" data-sid="${t.id}">${I("plus")} 添加记录</button>` : ""}</div>\n  <div class="panel-body"><div class="timeline">${s.map(t => `<div class="tl"><i class="${t.studentVisible ? "info" : ""}"></i><div><div class="t">${a(t.text)}</div><div class="m">${m(t.at)} · ${a($t(t.userId))}${t.applicationId ? " · " + a(ft(bt.app(t.applicationId))) : ""}${t.studentVisible ? " · 学生可见" : " · 仅内部"}</div></div></div>`).join("") || Me("暂无动态")}</div></div>`;
            }(s, i), `<div class="profile-head"><div class="profile-main">${Ve(s.name)}<div><h2>${a(s.name)}<em>${a(s.englishName || "")}</em></h2>\n      <p>${a(s.season)} · ${"PG" === s.level ? "研究生" : "本科"} · ${a(ot(s.majorId))} · ${a(s.currentSchool || "")}</p>\n      <div class="row">${"archived" === s.status ? '<span class="pill">已归档</span>' : '<span class="pill ok">在申</span>'}<span class="tag">顾问 ${a($t(s.advisorId))}</span><span class="tag">文书 ${a((s.writerIds || []).map($t).join("、") || "未分配")}</span><button class="pill ${pe[s.intake?.status || "not_started"][1]}" style="border:0;cursor:pointer" data-act="student-tab" data-sid="${t}" data-tab="profile">采集表：${pe[s.intake?.status || "not_started"][0]}</button></div></div></div>\n    <div class="page-actions">\n      ${i ? `<button class="btn primary" data-act="app-new" data-sid="${t}">${I("plus")} 添加院校</button>` : ""}\n      <button class="btn" data-act="go" data-href="#/report/${t}">${I("report")} 进度报告</button>\n      <button class="btn" data-act="go" data-href="#/preview/${t}">${I("user")} 学生视角</button>\n      ${Ne([i && {
              act: "student-edit",
              label: "编辑基本信息与分配",
              data: {
                id: t
              }
            }, i && {
              act: "student-account",
              label: st.where("users", e => "student" === e.role && e.studentId === t).length ? "重置学生账号密码" : "开设学生账号",
              data: {
                id: t
              }
            }, i && {
              act: "student-archive",
              label: "archived" === s.status ? "恢复为在申" : "归档学生",
              data: {
                id: t
              }
            }, de() && {
              act: "student-delete",
              label: "彻底删除（纠错用）",
              danger: !0,
              data: {
                id: t
              }
            }])}\n    </div></div>\n    <section class="panel">${Be(r, e, "student-tab", {
              sid: t
            })}<div>${c}</div></section>`;
          }(i.a, i.b);
          break;
        case "app":
          d = le() ? ls() : function (t, e = "overview") {
            const s = bt.app(t);
            if (!s || !ce.seeStudent(s.studentId)) return Qe("找不到这个申请，或你没有查看权限。");
            const i = bt.student(s.studentId),
              d = ce.manage(s.studentId),
              n = dt(s.schoolId),
              o = [["overview", "概览"], ["requirements", "院校要求", s.reqConfirmed ? null : {
                n: "!",
                hot: !0
              }], ["audition", "考试与曲目", bt.roundsOf(s.id).length], ["files", "文书与材料"]];
            let l = "requirements" === e ? function (t, e) {
              if (ke(t.schoolId) && dt(t.schoolId)) return Ie(t.schoolId).then(() => Vs()), `<div class="panel-body">${Me("正在加载院校要求…")}</div>`;
              const s = pt(t),
                i = mt(t),
                d = dt(t.schoolId),
                n = t.reqConfirmed,
                o = new Set(n ? n.ids : s.map(t => t.id)),
                l = s.filter(t => "english" === t.cat && (t.ielts || []).length).flatMap(e => e.ielts.filter(e => !e.mj || ct(e.mj, t.majorId)).map(t => ({
                  o: t.o,
                  m: t.m,
                  label: t.p
                }))),
                r = n?.lang;
              return d ? `<form class="panel-body stack" id="reqForm" data-id="${t.id}">\n    ${n ? `<div class="notice ok">${I("check")}<div><strong>已于 ${p(n.at)} 由 ${a($t(n.by))} 核对确认</strong>如院校更新要求，可调整勾选后重新确认。确认后会先列出“将要补充的任务”供你逐条勾选，已有的不会重复，跳过的会被记住。</div></div>` : `<div class="notice">${I("alert")}<div><strong>请核对院校要求</strong>勾选适用于本申请的要求、选定语言要求档位，并核实截止日期。确认后先预览模板任务，由你勾选需要的再生成。</div></div>`}\n    ${fqPortalCardsHtml(d, t.level)}\n    <div class="card"><div class="row between" style="gap:8px;flex-wrap:wrap"><b class="small" style="color:var(--accent)">院校信息</b><div class="row" style="gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" data-act="go" data-href="#/library/${a(d.id)}">${I("book")} 在院校要求库查看完整视图 →</button>${S(d.web) ? `<a class="btn sm" href="${a(S(d.web))}" target="_blank" rel="noopener noreferrer">院校官网 ${I("external")}</a>` : ""}</div></div>\n      <div class="kv-grid mt8"><div class="kv"><div class="k">申请系统</div><div class="v">${a(d.system || "—")}</div></div><div class="kv"><div class="k">中国考点</div><div class="v">${a(d.china || "—")}</div></div><div class="kv"><div class="k">院校库核实日期</div><div class="v">${a(d.verified || "—")} · ${a(d.cycle || "")}</div></div></div></div>\n    <div class="card"><b class="small" style="color:var(--accent)">截止日期（院校库）</b>\n      <div class="stack tight mt8">${i.map(s => `<div class="row"><b class="${h(s.d)}">${s.d ? p(s.d) : "未公布"}</b><span class="small muted">${a(s.p || "通用截止")}</span>${e && s.d ? St(t).map(e => `<button type="button" class="btn sm" data-act="deadline-adopt" data-id="${t.id}" data-part="${e.id}" data-date="${s.d}">采用到「${a(e.label)} · ${a(It(e.sub))}」</button>`).join("") : ""}</div>`).join("") || '<span class="small muted2">院校库未提供</span>'}\n      <div class="tiny muted2">当前：${St(t).map(t => `${a(t.label)} ${t.deadline?.date ? p(t.deadline.date) + (t.deadline.verified ? "（已核实）" : "（待核实）") : "未设定"}`).join("；") || "尚未设置提交项"}</div></div></div>\n    ${l.length ? `<div class="card"><b class="small" style="color:var(--accent)">语言要求档位</b><div class="tiny muted2">同一学校不同项目要求不同，请选择本申请适用的一档；系统据此与学生成绩比对。</div>\n      <div class="stack tight mt8">${l.map((t, s) => `<label class="row small"><input type="radio" name="lang" value="${s}" ${(r ? r.label === t.label : 0 === s) ? "checked" : ""} ${e ? "" : "disabled"}> <b>${a(t.label)}</b> IELTS ${a(t.o)}，单项 ${a(t.m)}</label>`).join("")}</div>\n      ${(() => {
                const e = Mt(t, r || l[0]);
                return `<div class="gap ${"ok" === e.status ? "ok" : "gap" === e.status ? "err" : "warn"}">${n ? "" : "预览："}${a(e.text)}</div>`;
              })()}</div>` : ""}\n    <div class="stack tight"><b class="small" style="color:var(--accent)">要求记录（${s.length}）</b>${s.map(t => {
                const enParts = [t.en, ...(t.stages || []).map(x => x.en ? `**${x.ten || x.t || rt(x.k)}**\n${x.en}` : "")].filter(Boolean);
                return `<div class="req ${o.has(t.id) ? "" : "off"}"><div class="req-head">${e ? `<input type="checkbox" name="ids" value="${a(t.id)}" ${o.has(t.id) ? "checked" : ""}>` : ""}<div style="flex:1;min-width:0">\n      <div class="row"><span class="pill info plain">${a(lt(t.cat))}</span><b class="small">${a(t.prog || "")}</b><span class="tiny muted2">核实于 ${a(t.verified || "—")}</span></div>\n      ${t.zh ? y(t.zh) : ""}\n      ${(t.stages || []).map(t => `<div class="stage-box"><b>${a(t.t || rt(t.k))}</b>${y(t.zh)}</div>`).join("")}\n      ${enParts.length ? `<details class="mt8"><summary class="tiny" style="cursor:pointer;color:var(--accent)">${"original" === t.enType ? "展开官网英文原文" : "展开英文摘要"}</summary><div class="small muted mt4" style="padding:8px 10px;background:var(--bg);border-radius:8px;border:1px solid var(--line)">${y(enParts.join("\n\n"))}</div></details>` : ""}\n      ${re() && t.note ? `<div class="small mt8" style="background:#FFF7E3;color:#7A5A12;padding:6px 10px;border-radius:7px"><b>顾问备注：</b>${a(t.note)}</div>` : ""}\n      ${(t.src || []).length ? `<div class="row mt8">${t.src.filter(e => S(e)).map((e, s) => `<a class="btn sm" href="${a(S(e))}" target="_blank" rel="noopener noreferrer">官方来源${t.src.length > 1 ? " " + (s + 1) : ""} ${I("external")}</a>`).join("")}</div>` : ""}\n    </div></div></div>`;
              }).join("") || Me("院校库没有匹配的记录", "请检查学位层次与专业是否填写正确。")}</div>\n    ${e ? `<div class="row"><button type="button" class="btn primary" data-act="req-confirm" data-id="${t.id}">${I("check")} ${n ? "重新确认，并预览可补充的任务" : "确认要求，并预览准备任务"}</button><span class="tiny muted2">语言档位：${l.length ? "按上方选择" : "无结构化数据"}</span></div>` : ""}\n    <input type="hidden" id="langOpts" value="${a(JSON.stringify(l))}">\n  </form>` : `<div class="panel-body stack">\n    <div class="notice info">${I("book")}<div><strong>院校库中没有这所学校</strong>请在“概览”中设置提交项（可多个）、各自的截止日期与考试轮次，核对学校官网要求后点击下方确认。</div></div>\n    ${n ? `<div class="notice ok">${I("check")}<div><strong>已于 ${p(n.at)} 由 ${a($t(n.by))} 确认</strong>可随时按模板补充缺少的任务。</div></div>` : ""}\n    ${e ? `<div class="row"><button type="button" class="btn primary" data-act="req-confirm" data-id="${t.id}">${I("check")} ${n ? "按模板补充任务" : "确认已核对官网要求，并按模板规划任务"}</button></div>` : ""}\n    <input type="hidden" id="langOpts" value="[]"><form id="reqForm"></form></div>`;
            }(s, d) : "audition" === e ? function (t, e) {
              const s = bt.roundsOf(t.id),
                i = bt.repOf(t.studentId).filter(e => (e.applicationIds || []).includes(t.id)),
                d = bt.matsOf(t.studentId).filter(e => (e.applicationIds || []).includes(t.id) && ["video", "audio", "portfolio", "score", "repertoire_list"].includes(e.kind)),
                n = pt(t).filter(t => ["audition", "portfolio"].includes(t.cat));
              return `${fqMediaPortalsHtml(dt(t.schoolId), t.level)}<div class="panel-head"><div><h3>考试 / 录像轮次</h3><p>每一轮单独记录：预审、录像、作品集、现场、线上或面试</p></div>${e ? `<button class="btn sm primary" data-act="round-new" data-id="${t.id}">${I("plus")} 添加轮次</button>` : ""}</div>\n    ${s.length ? `<div class="table-wrap"><table><thead><tr><th>轮次</th><th>平台 / 地点</th><th>截止</th><th>考试日期</th><th>状态</th><th>备注</th><th></th></tr></thead><tbody>${s.map(t => `<tr><td class="td-main">${a(X(L, t.kind))}</td><td class="small">${a([t.platform, t.location].filter(Boolean).join(" · ") || "—")}</td><td>${"preparing" === t.status ? b(t.deadline, 10) : p(t.deadline)}</td><td>${"scheduled" === t.status ? b(t.date, 10) : p(t.date)}</td><td>${Q(M(t.kind), t.status)}</td><td class="small">${a(t.note || "")}</td><td class="actions">${e ? `<button class="btn sm" data-act="round-edit" data-id="${t.id}">编辑</button>` : ""}</td></tr>`).join("")}</tbody></table></div>` : Me("还没有考试轮次")}\n    <div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>本校曲目</h3></div>${e ? `<button class="btn sm" data-act="rep-new" data-sid="${t.studentId}" data-app="${t.id}">${I("plus")} 添加曲目</button>` : ""}</div>${Xe(i, e)}\n    <div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>录像与作品</h3><p>专业老师意见由顾问登记在文件上</p></div>${e ? `<button class="btn sm" data-act="mat-new" data-sid="${t.studentId}" data-app="${t.id}">${I("plus")} 登记文件</button>` : ""}</div>${We(d, {
                manage: () => e
              })}\n    ${n.length ? `<details class="panel-body" style="border-top:1px solid var(--line)"><summary class="small" style="cursor:pointer;color:var(--accent);font-weight:700">查看院校考试 / 作品集要求（${n.length}）</summary><div class="stack tight mt8">${n.map(t => `<div class="req"><b class="small">${a(t.prog)}</b>${t.zh ? y(t.zh) : ""}${(t.stages || []).map(t => `<div class="stage-box"><b>${a(t.t || rt(t.k))}</b>${y(t.zh)}</div>`).join("")}</div>`).join("")}</div></details>` : ""}`;
            }(s, d) : "files" === e ? function (t, e) {
              const s = st.where("documents", e => !e.archived && Vt(e).some(e => e.id === t.id)),
                a = bt.matsOf(t.studentId).filter(e => (e.applicationIds || []).includes(t.id) || !(e.applicationIds || []).length);
              return `<div class="panel-head"><div><h3>文书</h3><p>包括通过共用平台提交、覆盖本校的文书</p></div>${e ? `<button class="btn sm primary" data-act="doc-new" data-sid="${t.studentId}" data-app="${t.id}">${I("plus")} 新建文书</button>` : ""}</div>${Ze(s)}\n    <div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>材料</h3><p>本校专用与通用材料</p></div>${e ? `<button class="btn sm" data-act="mat-new" data-sid="${t.studentId}" data-app="${t.id}">${I("plus")} 登记文件</button>` : ""}</div>${We(a, {
                manage: () => e
              })}`;
            }(s, d) : function (t, e) {
              const s = bt.roundsOf(t.id),
                i = St(t),
                d = Rt(Nt(t)),
                n = Mt(t),
                o = `\n    <div class="fact"><span>提交项</span><div class="stack tight">${i.map(s => function (t, e, s) {
                  const i = e.sub,
                    d = e.deadline || {},
                    n = i ? bt.appsOfSub(i.id).filter(e => e.id !== t.id) : [],
                    pUrl = fqResolveSubmissionUrl(i, t);
                  return `<div class="card" style="padding:10px 12px">\n    <div class="row between" style="gap:6px;flex-wrap:wrap"><div class="row" style="gap:6px;flex-wrap:wrap"><span class="tag">${a(e.label || "提交项")}</span><b class="small">${a(It(i))}</b>${At(e)}${!1 === e.required ? '<span class="tag">可选</span>' : ""}</div>\n      <div class="row" style="gap:4px">${pUrl ? `<a class="btn sm" href="${a(pUrl)}" target="_blank" rel="noopener noreferrer">进入平台 ${I("external")}</a>` : ""}${s ? `${i ? `<button class="btn sm" data-act="sub-edit" data-id="${i.id}">更新状态</button>` : ""}<button class="btn sm ghost" data-act="part-edit" data-id="${t.id}" data-part="${e.id}" title="修改平台 / 截止日期">${I("edit")}</button>` : ""}</div></div>\n    <div class="row mt8" style="gap:8px"><span class="tiny muted2">截止</span>${d.date ? `<b class="small ${jt(e) ? "" : h(d.date, 14)}">${p(d.date)}</b>` : '<span class="small date-warn">未知</span>'}${d.verified ? '<span class="pill ok">已核实</span>' : '<span class="pill warn">待核实</span>'}${d.note ? `<span class="tiny muted2">${a(d.note)}</span>` : ""}</div>\n    ${i && (i.submittedAt || i.ref) ? `<div class="tiny muted2 mt8">${i.submittedAt ? "提交 " + p(i.submittedAt) : ""}${i.receivedAt ? " · 学校确认 " + p(i.receivedAt) : ""}${i.ref ? " · 编号 " + a(i.ref) : ""}</div>` : ""}\n    ${kt(i) ? `<div class="tiny muted mt8">${I("link")} 共用平台：${n.length ? `与 ${a(n.map(ft).join("、"))} 共用这次提交` : `目前只有本校使用；之后加入的 ${a(It(i))} 院校会共用这次提交`}（基础信息、PS、推荐信）。</div>` : ""}\n    ${e.needsAdd ? `<div class="row mt8">${e.addedAt ? `<span class="tiny muted2">已于 ${p(e.addedAt)} 在平台上添加本校志愿</span>` : `<span class="small date-warn">${a(It(i))} 提交后才加入本校，需在平台上添加志愿</span>${s ? `<button class="btn sm" data-act="part-added" data-id="${t.id}" data-part="${e.id}">已在平台添加</button>` : ""}`}</div>` : ""}\n  </div>`;
                }(t, s, e)).join("") || '<span class="pill err">尚未设置提交项</span>'}\n      ${e ? `<div><button class="btn sm" data-act="part-new" data-id="${t.id}">${I("plus")} 添加提交项</button> <span class="tiny muted2">如 IU：大学申请（Common App）+ 音乐学院申请（Jacobs 系统）</span></div>` : ""}</div></div>\n    <div class="fact"><span>内部目标</span><div>${t.internalDeadline ? p(t.internalDeadline) : '<span class="muted2">未设定</span>'} <span class="tiny muted2">仅内部可见</span></div></div>\n    <div class="fact"><span>考试 / 录像</span><div class="stack tight">${s.map(t => function (t, e) {
                  const s = M(t.kind),
                    i = t.date ? `考试 ${p(t.date)}` : t.deadline ? `截止 ${p(t.deadline)}` : "日期待定",
                    d = "preparing" === t.status && t.deadline ? h(t.deadline, 10) : "scheduled" === t.status && t.date ? h(t.date, 10) : "";
                  return `<div class="row" style="gap:8px"><b class="small">${a(X(L, t.kind))}</b><span class="small ${d}">${i}</span>${t.platform ? `<span class="tag">${a(t.platform)}</span>` : ""}${t.location ? `<span class="tag">${a(t.location)}</span>` : ""}\n    ${e ? `<select class="select sm" data-act="round-status" data-id="${t.id}">${Object.keys(s).map(e => `<option value="${e}" ${e === t.status ? "selected" : ""}>${s[e][0]}</option>`).join("")}</select><button class="btn sm ghost" data-act="round-edit" data-id="${t.id}">${I("edit")}</button>` : Q(s, t.status)}</div>`;
                }(t, e)).join("") || '<span class="muted2">无</span>'}${e ? `<div><button class="btn sm" data-act="round-new" data-id="${t.id}">${I("plus")} 添加轮次</button> <span class="tiny muted2">每所学校的录像单独登记与提交</span></div>` : ""}</div></div>\n    <div class="fact"><span>语言要求</span><div class="gap ${"ok" === n.status ? "ok" : "gap" === n.status ? "err" : "warn"}" style="margin:0">${a(n.text)}</div></div>\n    <div class="fact"><span>录取结果</span><div><div class="row">${Q(B, t.outcome?.type || "pending")}${t.outcome?.date ? `<span class="tiny muted2">${p(t.outcome.date)}</span>` : ""}${e ? `<button class="btn sm" data-act="outcome-edit" data-id="${t.id}">登记结果</button>` : ""}</div>${t.outcome?.conditions ? `<div class="small mt8">条件：${a(t.outcome.conditions)}</div>` : ""}</div></div>\n    <div class="fact"><span>学生决定</span><div class="row">${Q(P, t.decision?.type || "pending")}${t.decision?.date ? `<span class="tiny muted2">${p(t.decision.date)}</span>` : ""}</div></div>`,
                l = (t.parts || []).map(t => t.submissionId),
                r = Re(st.where("tasks", e => e.applicationId === t.id || e.submissionId && l.includes(e.submissionId) && !e.applicationId)),
                c = st.where("activity", e => e.applicationId === t.id).sort((t, e) => String(e.at).localeCompare(String(t.at))).slice(0, 6);
              return `<div class="panel-body"><div class="grid cols-main">\n    <div class="stack">\n      ${d.length ? `<div class="stack tight">${d.map(t => `<div class="notice ${"err" === t.level ? "err" : "info" === t.level ? "info" : ""}">${I("err" === t.level ? "alert" : "clock")}<div><strong>${a(t.text)}</strong></div></div>`).join("")}</div>` : ""}\n      <div class="card">${o}</div>\n    </div>\n    <div class="stack">\n      <div class="card" style="padding:0"><div class="panel-head"><div><h3>任务</h3><p>本校任务，以及本校所用平台的共用任务</p></div>${e ? `<div class="row" style="gap:4px"><button class="btn sm" data-act="plan-open" data-id="${t.id}">按模板补充</button><button class="btn sm" data-act="task-new" data-sid="${t.studentId}" data-app="${t.id}">${I("plus")} 新建</button></div>` : ""}</div>\n        ${Pe(r.filter(Kt), {
                showStudent: !1,
                compact: !0,
                noCtx: !0,
                emptyTitle: "没有未完成任务"
              })}\n        ${r.filter(t => !Kt(t)).length ? `<div class="panel-foot">已完成 ${r.filter(t => !Kt(t)).length} 项</div>` : ""}</div>\n      <div class="card"><b class="small" style="color:var(--accent)">最近动态</b><div class="timeline mt8">${c.map(t => `<div class="tl"><i></i><div><div class="t">${a(t.text)}</div><div class="m">${m(t.at)} · ${a($t(t.userId))}</div></div></div>`).join("") || '<span class="small muted2">暂无</span>'}</div></div>\n    </div></div></div>`;
            }(s, d);
            return `<div class="profile-head"><div class="profile-main">${fqSchoolLogo(n || s, 52)}<div>\n      <h2>${a(gt(s))}<em>${a(n?.en || "")}</em></h2>\n      <p>${a(s.program || "")} · ${a(ot(s.majorId))} · ${"PG" === s.level ? "研究生" : "本科"} · 学生 <button class="linkbtn" data-act="go" data-href="#/student/${i.id}">${a(i.name)}</button></p>\n      ${fqPortalStripHtml(n || s, s.level, {
              max: 4
            })}\n      ${s.withdrawn ? `<div class="notice err" style="margin:8px 0 0">${I("alert")}<div><strong>该申请已撤回</strong>${a(s.withdrawn.reason || "")} · ${p(s.withdrawn.at)}</div></div>` : ""}</div></div>\n    <div class="page-actions">${d ? `<button class="btn" data-act="app-edit" data-id="${s.id}">${I("edit")} 编辑项目</button>` : ""}\n      ${Ne([d && {
              act: "app-withdraw",
              label: s.withdrawn ? "恢复申请" : "撤回申请",
              data: {
                id: s.id
              }
            }, de() && {
              act: "app-delete",
              label: "彻底删除（纠错用）",
              danger: !0,
              data: {
                id: s.id
              }
            }])}</div></div>\n    <section class="panel" style="margin-bottom:14px"><div class="panel-body">${_t(s)}<div class="tiny muted2 mt8">主线由提交记录、考试轮次和录取结果自动推算，不需要手动选择阶段。</div></div></section>\n    <section class="panel">${Be(o, e, "app-tab", {
              id: s.id
            })}<div>${l}</div></section>`;
          }(i.a, i.b || "overview");
          break;
        case "tasks":
          if(fqReminderEligible() && fqReminderState.tab==='board') {d=fqReminderPage();break;}
          d = le() ? ls() : function () {
            const t = new Set(ce.students().map(t => t.id)),
              e = de() || ne();
            e || (ss.scope = "mine");
            let s = st.where("tasks", e => t.has(e.studentId) || e.assigneeId === ae().id);
            if ("mine" === ss.scope && (s = s.filter(t => t.assigneeId === ae().id)), "open" === ss.status ? s = s.filter(Kt) : "overdue" === ss.status ? s = Bt(s) : "blocked" === ss.status ? s = s.filter(t => t.blocked && Kt(t)) : "closed" === ss.status && (s = s.filter(t => !Kt(t))), ss.student && (s = s.filter(t => t.studentId === ss.student)), ss.category && (s = s.filter(t => t.category === ss.category)), ss.q) {
              const t = ss.q.toLowerCase();
              s = s.filter(e => (e.title + " " + bt.student(e.studentId)?.name + " " + Zt(e)).toLowerCase().includes(t));
            }
            Re(s);
            const i = (t, e) => e.map(([e, s]) => `<option value="${e}" ${ss[t] === e ? "selected" : ""}>${s}</option>`).join("");
            return `<div class="page-head"><div><h2>${"mine" === ss.scope ? "我的任务" : de() ? "全部任务" : "我学生的任务"}<em>Tasks</em></h2><p>任务状态：待开始 / 进行中 / 待复核 / 已完成 / 不适用；遇到阻碍时标记“受阻”并写明原因。</p></div>\n    <div class="page-actions">${e ? `<button class="btn primary" data-act="task-new">${I("plus")} 新建任务</button>` : ""}</div></div>\n    <section class="panel"><div class="filters">\n      ${e ? `<select class="select" data-act="filter" data-key="scope" data-scope="task">${i("scope", [["mine", "分配给我"], ["all", de() ? "全部成员" : "我学生的全部任务"]])}</select>` : ""}\n      <select class="select" data-act="filter" data-key="status" data-scope="task">${i("status", [["open", "未完成"], ["overdue", "已逾期"], ["blocked", "受阻"], ["closed", "已完成 / 不适用"], ["all", "全部"]])}</select>\n      <select class="select" data-act="filter" data-key="student" data-scope="task"><option value="">全部学生</option>${ce.students().map(t => `<option value="${t.id}" ${ss.student === t.id ? "selected" : ""}>${a(t.name)}</option>`).join("")}</select>\n      <select class="select" data-act="filter" data-key="category" data-scope="task"><option value="">全部类别</option>${i("category", Object.entries(O))}</select>\n      <input class="input" placeholder="搜索任务…" value="${a(ss.q)}" data-act="filter" data-key="q" data-scope="task">\n      <span class="spacer"></span><span class="small muted2">${s.length} 项</span></div>\n      ${Pe(s, {
              compact: "mine" === ss.scope,
              emptyTitle: "没有符合条件的任务"
            })}</section>`;
          }();
          if(fqReminderEligible()) d=d.replace('<section class="panel">',fqReminderTabs()+'<section class="panel">');
          break;
        case "docs":
          d = le() ? ls() : function () {
            const t = new Set(ce.students().map(t => t.id));
            let e = st.where("documents", e => !e.archived && (t.has(e.studentId) || e.writerId === ae().id));
            oe() && (e = e.filter(t => t.writerId === ae().id)), ts.student && (e = e.filter(t => t.studentId === ts.student)), ts.mine && (e = e.filter(ue));
            const s = e.filter(ue).length;
            return `<div class="page-head"><div><h2>${oe() ? "我的文书" : "文书协作"}<em>Documents</em></h2><p>撰写 → 顾问审核 → 主管定稿 → 学生确认 → 定稿。任何一步都可以退回修改，所有意见按版本保留。</p></div>\n    <div class="page-actions">${de() || ne() ? `<button class="btn primary" data-act="doc-new">${I("plus")} 新建文书</button>` : ""}</div></div>\n    <section class="panel" style="margin-bottom:14px"><div class="filters" style="border-bottom:0">\n      <label class="row small" style="gap:6px"><input type="checkbox" data-act="doc-mine" ${ts.mine ? "checked" : ""}> 只看待我处理（${s}）</label>\n      <select class="select" data-act="filter" data-key="student" data-scope="doc"><option value="">全部学生</option>${ce.students().map(t => `<option value="${t.id}" ${ts.student === t.id ? "selected" : ""}>${a(t.name)}</option>`).join("")}</select>\n    </div></section>\n    <div class="board">${[["撰写 / 修改", t => ["drafting", "revising"].includes(t.status)], ["顾问审核", t => "advisor_review" === t.status], ["主管定稿", t => "supervisor_review" === t.status], ["学生确认", t => "student_review" === t.status], ["已定稿", t => "final" === t.status]].map(([t, s]) => {
              const a = e.filter(s).sort((t, e) => ue(e) - ue(t) || $(t.dueDate, e.dueDate));
              return `<div class="lane"><div class="lane-head">${t}<span class="count">${a.length}</span></div><div class="lane-body">${a.map(t => Fe(t)).join("") || '<div class="tiny muted2" style="padding:6px 4px">—</div>'}</div></div>`;
            }).join("")}</div>`;
          }();
          break;
        case "doc":
          d = function (t) {
            const e = bt.doc(t);
            if (!e || !ce.seeDoc(e)) return Qe("找不到这份文书，或你没有查看权限。");
            if (le()) return function (t) {
              const e = st.get("versions", t.currentVersionId),
                s = bt.reviewsOf(t.id).filter(t => "student" === t.stage);
              return `<div class="portal"><div class="row" style="margin-bottom:12px"><button class="btn" data-act="go" data-href="#/home">${I("back")} 返回我的申请</button></div>\n    <section class="panel"><div class="panel-head"><div><h3>${a(t.title)}</h3><p>用于 ${a(Ut(t))}</p></div>${(() => {
                const e = os(t);
                return `<span class="pill ${e[1]}">${e[0]}</span>`;
              })()}</div>\n    <div class="panel-body stack">\n      ${e ? `<div class="card hl"><div class="row between"><div><div class="card-title">当前版本 V${e.no}</div><div class="card-meta">${a(ze(e))} · ${p(e.createdAt)}</div></div>${Ue(e) ? "" : He(e, "btn primary", "打开文件")}</div>${e.note ? `<div class="small mt8">本版说明：${a(e.note)}</div>` : ""}${Ue(e) ? `<div class="mt12">${Ge(e, 600)}</div>` : ""}</div>` : ""}\n      ${t.wordLimit || t.brief ? `<div class="small muted">${t.wordLimit ? "篇幅：" + a(t.wordLimit) + "　" : ""}${a(t.brief || "")}</div>` : ""}\n      ${ce.docStudentReview(t) ? `<div class="notice">${I("alert")}<div><strong>请确认这份文书</strong>确认后文书将定稿并用于提交；如果有需要修改的地方，请点击“提出修改”并写下具体意见。</div></div>\n        <div class="row"><button class="btn danger" data-act="doc-review" data-id="${t.id}" data-stage="student" data-decision="changes">提出修改</button><button class="btn ok" data-act="doc-review" data-id="${t.id}" data-stage="student" data-decision="approve">${I("check")} 确认定稿</button></div>` : ""}\n      ${s.length ? `<div><b class="small" style="color:var(--accent)">我的确认记录</b><div class="timeline mt8">${s.map(t => `<div class="tl"><i class="${"approve" === t.decision ? "ok" : "err"}"></i><div><div class="t">${t.proxy ? "主管 " + a($t(t.userId)) + " 代学生确认定稿" : "approve" === t.decision ? "已确认定稿" : "提出修改"}</div><div class="m">${m(t.createdAt)}</div>${t.comment ? `<div class="c">${a(t.comment)}</div>` : ""}</div></div>`).join("")}</div></div>` : ""}\n    </div></section></div>`;
            }(e);
            const s = bt.student(e.studentId),
              i = bt.versionsOf(e.id),
              d = bt.reviewsOf(e.id),
              n = "revising" === e.status ? Gt(e) : null,
              o = (st.get("versions", e.currentVersionId), []);
            const fqFast = "fast" === e.workflowMode && "ps" !== e.type;
            const fqParent = e.parentDocumentId ? bt.doc(e.parentDocumentId) : null;
            const fqMaster = !e.submissionId && !(e.applicationIds || []).length;
            if (de() && !e.archived && e.status !== 'final') o.push(`<button class="btn primary" data-act="doc-edit-body" data-id="${e.id}">修改正文</button>`);
            if (de() && !e.archived && e.status === 'student_review') o.push(`<button class="btn ok" data-act="doc-proxy-confirm" data-id="${e.id}">代学生确认</button>`);
            ce.docUpload(e) && o.push(`<button class="btn" data-act="ver-new" data-id="${e.id}">${I("upload")} 上传新版本</button>`), ce.docSubmit(e) && o.push(`<button class="btn primary" data-act="doc-submit" data-id="${e.id}">${I("send")} ${"supervisor" === n?.stage ? "直返主管复核" : "送顾问审核"}</button>`), ce.docAdvisorReview(e) && o.push(`<button class="btn danger" data-act="doc-review" data-id="${e.id}" data-stage="advisor" data-decision="changes">退回修改</button><button class="btn primary" data-act="doc-review" data-id="${e.id}" data-stage="advisor" data-decision="approve">${I("check")} ${fqFast ? (e.needStudentConfirm ? "快速定稿，发给学生确认" : "快速定稿") : "通过，送主管定稿"}</button>`), ce.docSupervisorReview(e) && o.push(`<button class="btn danger" data-act="doc-review" data-id="${e.id}" data-stage="supervisor" data-decision="changes">退回修改</button><button class="btn primary" data-act="doc-review" data-id="${e.id}" data-stage="supervisor" data-decision="approve">${I("check")} ${e.needStudentConfirm ? "定稿，发给学生确认" : "定稿"}</button>`), ce.docReopen(e) && o.push(`<button class="btn" data-act="doc-reopen" data-id="${e.id}">重新打开修改</button>`);
            const l = {
                advisor_review: "等待顾问 " + $t(s.advisorId) + (fqFast ? " 审核并快速定稿" : " 审核"),
                supervisor_review: "等待主管定稿",
                student_review: "等待学生确认（学生在自己的页面上确认或提出修改）",
                drafting: "文书老师 " + $t(e.writerId) + " 撰写中",
                revising: "文书老师 " + $t(e.writerId) + " 修改中",
                final: zt(e) ? "已定稿，并已随申请提交" : "已定稿，等待随申请提交"
              }[e.status],
              r = t => `<div class="tl"><i class="${"approve" === t.decision ? "ok" : "changes" === t.decision ? "err" : "info"}"></i><div><div class="t">${a({
                advisor: "顾问",
                supervisor: "主管",
                student: "学生",
                writer: "文书老师"
              }[t.proxy ? "supervisor" : t.stage] || "")} ${a($t(t.userId))}${t.proxy ? "（代学生确认）" : ""} · ${"approve" === t.decision ? "通过" : "changes" === t.decision ? "退回修改" : "送审"}</div><div class="m">${m(t.createdAt)}</div>${t.comment ? `<div class="c">${a(t.comment)}</div>` : ""}</div></div>`;
            return `<div class="profile-head"><div class="profile-main"><div class="school-mark" style="background:var(--focus)">${I("file")}</div><div>\n      <h2>${a(e.title)}</h2><p>${a(X(F, e.type))} · 学生 <button class="linkbtn" data-act="go" data-href="#/student/${s.id}/docs">${a(s.name)}</button> · 用于 ${a(Ut(e))}</p>\n      <div class="row">${Ht(e)}${fqFast ? '<span class="pill info plain">快速通道</span>' : ""}${fqMaster ? '<span class="tag">通用主稿</span>' : ""}<span class="tag">文书 ${a($t(e.writerId))}</span><span class="tag">顾问 ${a($t(s.advisorId))}</span>${e.dueDate ? `<span class="tag">截止 ${p(e.dueDate)}</span>` : ""}</div></div></div>\n    <div class="page-actions">${o.join("")}${Ne([ce.docMeta(e) && {
              act: "doc-edit",
              label: "编辑立项信息",
              data: {
                id: e.id
              }
            }, ce.manage(e.studentId) && !e.archived && {
              act: "doc-derive",
              label: "从主稿派生单校变体",
              data: {
                id: e.id
              }
            }, ce.docMeta(e) && {
              act: "doc-archive",
              label: "归档文书",
              data: {
                id: e.id
              }
            }])}</div></div>\n    <section class="panel" style="margin-bottom:14px"><div class="panel-body">${function (t) {
              const e = V.filter(e => ("student_review" !== e || t.needStudentConfirm) && ("supervisor_review" !== e || "supervisor_review" === t.status || !("fast" === t.workflowMode && "ps" !== t.type))),
                s = "revising" === t.status ? "drafting" : t.status,
                a = e.indexOf(s);
              return `<div class="flow">${e.map((e, s) => {
                let i = s < a ? "done" : s === a ? "cur" : "";
                return "final" === t.status && (i = "done"), s === a && "revising" === t.status && (i = "back"), `<span class="${i}">${"drafting" === e && "revising" === t.status ? "修改中" : z[e]}</span>`;
              }).join("")}</div>`;
            }(e)}<div class="small muted mt8">${a(l)}</div>\n      ${n ? `<div class="notice err mt12">${I("message")}<div><strong>${a({
              advisor: "顾问",
              supervisor: "主管",
              student: "学生"
            }[n.stage])} ${a($t(n.userId))} 退回了 V${st.get("versions", n.versionId)?.no || ""}（${p(n.createdAt)}）</strong>${a(n.comment)}</div></div>` : ""}\n      ${ce.docUpload(e) && !ce.docSubmit(e) && "revising" === e.status ? '<div class="tiny muted2 mt8">请先上传修改后的新版本，再送审。</div>' : ""}\n    </div></section>\n    <div class="grid cols-main"><div class="stack">${fqReviewPanel(e)}<section class="panel"><div class="panel-head"><div><h3>版本与审核记录</h3><p>文件可上传或登记网盘链接；每个版本下保留对应的审核意见</p></div></div><div class="panel-body stack tight">${i.map(t => {
              const s = d.filter(e => e.versionId === t.id);
              return `<div class="card ${t.id === e.currentVersionId ? "hl" : ""}"><div class="row between"><div><div class="card-title">V${t.no}${t.id === e.currentVersionId ? " · 当前版本" : ""}</div><div class="card-meta">${Ue(t) ? '<span class="tag">在线正文</span> ' : ""}${a(ze(t))} · ${a($t(t.createdBy))} · ${m(t.createdAt)}</div></div><div class="row" style="gap:4px">${He(t)}</div></div>\n      ${t.note ? `<div class="small mt8">本版修改：${a(t.note)}</div>` : ""}\n      ${Ue(t) && t.id === e.currentVersionId ? `<div class="mt8">${Ge(t, 260)}</div>` : ""}\n      ${s.length ? `<div class="timeline mt12">${s.map(r).join("")}</div>` : ""}</div>`;
            }).join("") || Me("还没有版本", ce.docUpload(e) ? "点击“上传新版本”，登记网盘链接。" : "")}</div></section></div>\n    <section class="panel"><div class="panel-head"><div><h3>立项要求</h3></div><button class="btn sm" data-act="intake-essays" data-sid="${s.id}">${I("book")} 学生文书素材</button></div><div class="panel-body">\n      <div class="fact"><span>类型</span><div>${a(X(F, e.type))}</div></div>\n      <div class="fact"><span>审核通道</span><div>${fqFast ? "快速通道（顾问一键定稿）" : "标准流程（顾问审 → 主管定稿）"}</div></div>\n      <div class="fact"><span>用于</span><div>${a(Ut(e))}</div></div>\n      ${fqParent ? `<div class="fact"><span>继承自</span><div><button class="linkbtn" data-act="go" data-href="#/doc/${fqParent.id}">${a(fqParent.title)}</button></div></div>` : ""}\n      <div class="fact"><span>字数 / 篇幅</span><div>${a(e.wordLimit || "—")}</div></div>\n      <div class="fact"><span>写作要求</span><div style="white-space:pre-wrap;overflow-wrap:anywhere;min-width:0">${a(e.brief || "—")}</div></div>\n      <div class="fact"><span>学生确认</span><div>${e.needStudentConfirm ? "需要（定稿后发给学生）" : "不需要"}</div></div>\n      <div class="fact"><span>截止</span><div>${p(e.dueDate)}</div></div>\n      ${(() => { const fqT = st.where("tasks", x => x.documentId === e.id); return fqT.length ? `<div class="fact"><span>关联任务</span><div>${fqT.map(x => `${a(x.title)}（${a(X(q, x.status))}${x.dueDate ? " · " + p(x.dueDate) : ""}）`).join("<br>")}</div></div>` : ""; })()}\n    </div></section></div>`;
          }(i.a);
          break;
        case "fees":
          d=fqFeePage();
          break;
        case "files":
          d = le() ? ls() : function () {
            const t = new Set(ce.students().map(t => t.id)),
              e = es.q.toLowerCase();
            let s = st.where("materials", e => !e.archived && t.has(e.studentId)),
              i = st.where("documents", e => !e.archived && t.has(e.studentId) && e.currentVersionId);
            es.student && (s = s.filter(t => t.studentId === es.student), i = i.filter(t => t.studentId === es.student)), es.kind && ("document" === es.kind ? s = [] : (s = s.filter(t => t.kind === es.kind), i = [])), es.status && (s = s.filter(t => t.status === es.status)), e && (s = s.filter(t => (t.title + " " + bt.student(t.studentId)?.name).toLowerCase().includes(e)), i = i.filter(t => (t.title + " " + bt.student(t.studentId)?.name).toLowerCase().includes(e)));
            const d = st.where("materials", e => t.has(e.studentId) && "review" === e.status && !e.archived).length;
            return `<div class="page-head"><div><h2>文件库<em>Files</em></h2><p>所有学生的录像、作品、证件、成绩与文书文件集中查找。文件本体存放在网盘，系统登记链接、版本与审核意见。</p></div></div>\n    ${d ? `<div class="notice" style="margin-bottom:14px">${I("video")}<div><strong>${d} 个文件待审核</strong>录像 / 作品的专业老师意见请由顾问在文件上“登记意见”。</div></div>` : ""}\n    <section class="panel"><div class="filters">\n      <input class="input" placeholder="搜索文件名或学生…" value="${a(es.q)}" data-act="filter" data-key="q" data-scope="file">\n      <select class="select" data-act="filter" data-key="student" data-scope="file"><option value="">全部学生</option>${ce.students().map(t => `<option value="${t.id}" ${es.student === t.id ? "selected" : ""}>${a(t.name)}</option>`).join("")}</select>\n      <select class="select" data-act="filter" data-key="kind" data-scope="file"><option value="">全部类型</option><option value="document" ${"document" === es.kind ? "selected" : ""}>文书</option>${Object.entries(H).map(([t, e]) => `<option value="${t}" ${es.kind === t ? "selected" : ""}>${e}</option>`).join("")}</select>\n      <select class="select" data-act="filter" data-key="status" data-scope="file"><option value="">全部状态</option>${Object.entries(G).map(([t, e]) => `<option value="${t}" ${es.status === t ? "selected" : ""}>${e[0]}</option>`).join("")}</select>\n    </div>\n    ${We(s, {
              showStudent: !0,
              manage: t => ce.manage(t.studentId)
            })}\n    ${i.length ? `<div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>文书文件（当前版本）</h3></div></div>${Ze(i, {
              showStudent: !0
            })}` : ""}\n    </section>`;
          }();
          break;
        case "intake":
          d = function (t) {
            const e = t || ae().studentId,
              s = bt.student(e);
            if (!s || !ce.seeStudent(e)) return Qe("找不到这位学生。");
            if (!ce.editIntake(e)) return Qe("你没有编辑这份采集表的权限。");
            const i = s.profile || {},
              d = s.intake?.status || "not_started",
              n = le(),
              o = fe(s),
              r = (t, e, s) => {
                const i = s ?? "";
                return "textarea" === e.type ? `<textarea class="textarea" name="${t}" rows="${e.rows || 3}" ${e.minChars ? `data-min="${e.minChars}"` : ""}>${a(i)}</textarea>${e.minChars ? `<div class="hint" data-count-for="${t}">已写 ${String(i).length} 字 · 建议不少于 ${e.minChars} 字</div>` : ""}` : "select" === e.type ? `<select class="select" name="${t}">${e.options.map(t => `<option value="${a(t)}" ${t === i ? "selected" : ""}>${a(t || "请选择")}</option>`).join("")}</select>` : `<input class="input" type="${"date" === e.type ? "date" : "email" === e.type ? "email" : "text"}" name="${t}" value="${a(i)}">`;
              },
              c = (t, e, s) => `<div class="field ${t.full ? "full" : ""}"><label>${a(t.label)}${t.required ? ' <span style="color:var(--err)">*</span>' : ""}</label>${t.hint ? `<div class="hint">${a(t.hint)}</div>` : ""}${r(e, t, s)}</div>`,
              u = (s.intake?.changes || []).slice(-1)[0];
            return `<div class="portal" style="max-width:1100px">\n    <div class="page-head"><div><h2>基础信息采集表<em>Applicant Profile</em></h2><p>${n ? "请尽量提供具体经历和真实事例；暂时没有的信息可以留空，后续由顾问补充。内容会自动保存，填好后点击“提交给顾问”。" : `正在编辑 ${a(s.name)} 的采集表。顾问修改会保留记录，不改变学生提交状态。`}</p></div>\n      <div class="page-actions">${Q(pe, d)}${n ? `<button class="btn" data-act="go" data-href="#/home">${I("back")} 返回我的申请</button>` : `<button class="btn" data-act="go" data-href="#/student/${e}/profile">${I("back")} 返回学生档案</button>`}</div></div>\n    <div class="notice info" style="margin-bottom:14px">${I("shield")}<div><strong>请勿在本表填写任何平台密码</strong>护照、成绩单等敏感文件请通过机构指定的安全渠道提供，不要使用公开分享链接。</div></div>\n    ${n && "verified" === d ? `<div class="notice" style="margin-bottom:14px">${I("alert")}<div><strong>你的采集表顾问已核对</strong>如需更正，可以直接修改，顾问会收到“有更新”的提示。</div></div>` : ""}\n    ${!n && u && ["updated", "submitted"].includes(d) ? `<div class="notice" style="margin-bottom:14px">${I("clock")}<div><strong>学生最近修改（${m(u.at)}）</strong>${a(u.fields.join("、"))}</div></div>` : ""}\n    <div class="row" style="margin-bottom:14px;gap:6px">${o.map(t => `<button type="button" class="pill ${t.filled ? "ok" : ""}" data-act="intake-jump" data-sec="${t.id}" style="border:0;cursor:pointer">${t.no} ${a(t.title.replace(/^个人陈述素材 · /, ""))}</button>`).join("")}</div>\n    <form id="intakeForm" data-sid="${e}" autocomplete="off">${ve.map(t => {
              let s = "";
              const d = t.fields ? `<div class="form-grid ${t.table ? "mt12" : ""}">${t.fields.map(t => c(t, "p." + t.key, i[t.key])).join("")}</div>` : "";
              if (t.table || (s += d), t.table) {
                const n = t.table,
                  reqCols = "guardians" === n.key ? ["name", "phone"] : "education" === n.key ? ["schoolZh"] : [];
                let o = (i[n.key] || []).slice();
                for (!o.length && n.defaults && (o = n.defaults.map(t => Object.assign({}, t))); o.length < (n.min || 1);) o.push({});
                s += `<div class="table-wrap" style="border:1px solid var(--line);border-radius:10px"><table class="intake-table"><thead><tr>${n.cols.map(col => `<th>${a(col.label)}${reqCols.includes(col.key) ? ' <span style="color:var(--err)">*</span>' : ""}</th>`).join("")}<th></th></tr></thead><tbody>\n        ${o.map((row, idx) => `<tr>${n.cols.map(col => `<td data-label="${a(col.label)}${reqCols.includes(col.key) ? " *" : ""}" style="${col.wide ? "min-width:200px" : "min-width:110px"}">${r(`t.${n.key}.${idx}.${col.key}`, col, row[col.key])}</td>`).join("")}<td class="actions">${o.length > (n.min || 1) ? `<button type="button" class="btn sm ghost" data-act="intake-row-del" data-sid="${e}" data-table="${n.key}" data-i="${idx}" title="删除这一行">${I("close")}</button>` : ""}</td></tr>`).join("")}\n      </tbody></table></div><button type="button" class="btn sm mt8" data-act="intake-row-add" data-sid="${e}" data-table="${n.key}">${I("plus")} ${a(n.add || "添加一行")}</button>${d}`;
              }
              if (t.recommenders) {
                const recs = bt.recsOf(e);
                s += (recs.length ? recs : []).map((rec, idx) => {
                  const hasReq = !!rec._locked || st.where("refRequests", q => q.recommenderId === rec.id).length > 0;
                  const readOnly = n && (hasReq || rec.fromIntake !== !0);
                  if (readOnly) {
                    const reason = hasReq ? "已建立推荐信请求，由顾问维护（如需修改请联系顾问）" : "由顾问录入，如需修改请联系顾问";
                    return `<div class="card mt8"><div class="row between"><b class="small" style="color:var(--accent)">推荐人 ${idx + 1}</b><span class="pill">${a(reason)}</span></div><div class="kv-grid mt8">${t.recFields.filter(f => String(rec[f.key] || "").trim()).map(f => `<div class="kv"><div class="k">${a(f.label)}</div><div class="v">${a(rec[f.key])}</div></div>`).join("") || '<span class="small muted2">顾问已建档</span>'}</div></div>`;
                  }
                  return `<div class="card mt8"><div class="row between"><b class="small" style="color:var(--accent)">推荐人 ${idx + 1}</b>${hasReq ? '<span class="tiny muted2">已建立推荐信请求，如需删除请联系顾问</span>' : `<button type="button" class="btn sm ghost" data-act="intake-rec-del" data-sid="${e}" data-id="${rec.id}">删除</button>`}</div>\n        <input type="hidden" name="r.${idx}.id" value="${rec.id}"><div class="form-grid mt8">${t.recFields.map(f => c(f, `r.${idx}.${f.key}`, rec[f.key])).join("")}</div></div>`;
                }).join("") || '<div class="small muted2">还没有填写推荐人。</div>', s += `<button type="button" class="btn sm mt8" data-act="intake-rec-add" data-sid="${e}">${I("plus")} 添加推荐人</button>`;
              }
              if (t.checklist) {
                const e = t.checklist,
                  d = i[e.key] || {};
                s += `<div class="table-wrap" style="border:1px solid var(--line);border-radius:10px"><table class="intake-table"><thead><tr><th>材料类别</th><th>状态</th>${e.cols.map(t => `<th>${a(t.label)}</th>`).join("")}</tr></thead><tbody>${e.rows.map((t, s) => {
                  const i = d[s] || {};
                  return `<tr><td class="td-main" data-label="材料类别" style="min-width:140px">${a(t)}</td><td data-label="状态" style="min-width:210px"><div class="checks">${e.status.map(([t, e]) => `<label><input type="radio" name="c.${s}.status" value="${t}" ${i.status === t ? "checked" : ""}> ${e}</label>`).join("")}</div></td>${e.cols.map(t => `<td data-label="${a(t.label)}" style="min-width:130px">${r(`c.${s}.${t.key}`, t, i[t.key])}</td>`).join("")}</tr>`;
                }).join("")}</tbody></table></div>`;
              }
              return t.confirm && (s += `<div class="form-grid"><div class="field full"><label class="row small" style="gap:7px;font-weight:600;color:var(--fg)"><input type="checkbox" name="p.confirmed" ${i.confirmed ? "checked" : ""}> 本人确认已尽可能如实填写以上信息，并理解申请材料仍需按各院校要求进行核对。</label></div>${c({
                label: "学生 / 监护人签名（填写姓名）"
              }, "p.confirmName", i.confirmName)}${c({
                label: "日期",
                type: "date"
              }, "p.confirmDate", i.confirmDate || l())}</div>`), `<section class="panel" id="sec-${t.id}" style="margin-bottom:14px"><div class="panel-head"><div><h3><span class="count">${t.no}</span> ${a(t.title)}</h3>${t.note ? `<p>${a(t.note)}</p>` : ""}</div></div><div class="panel-body">${s}</div></section>`;
            }).join("")}</form>\n    <div class="intake-bar"><span class="small muted" id="intakeSaved">${s.intake?.savedAt ? "已保存 " + m(s.intake.savedAt) : "尚未保存"}</span><span class="spacer"></span>\n      <button class="btn" data-act="intake-save" data-sid="${e}">保存${n ? "草稿" : ""}</button>\n      ${n ? `<button class="btn primary" data-act="intake-submit" data-sid="${e}">${I("send")} ${["submitted", "verified", "updated"].includes(d) ? "保存并通知顾问" : "提交给顾问"}</button>` : ""}</div>\n  </div>`;
          }(le() ? "" : i.a);
          break;
        case "settings":
          d = as(i.a || "users");
          break;
        case "report":
          d = function (t) {
            const e = bt.student(t);
            if (!e || !ce.seeStudent(t) || le()) return Qe("无法生成报告。");
            const s = bt.activeAppsOf(t),
              i = bt.docsOf(t),
              d = s.flatMap(t => Et(t).map(e => Object.assign({
                app: t
              }, e))).filter(t => u(t.date) >= 0).sort((t, e) => $(t.date, e.date));
            return `<div class="row no-print" style="justify-content:space-between;margin-bottom:14px"><button class="btn" data-act="go" data-href="#/student/${t}">${I("back")} 返回学生</button><button class="btn primary" data-act="print">${I("download")} 打印 / 存为 PDF</button></div>\n  <div class="report">\n    <div class="row between"><div class="row" style="gap:12px;align-items:center"><img src="/logo.png" alt="Fantasme" style="width:44px;height:40px;object-fit:contain"><div><div style="font:italic 14px var(--display);color:var(--focus)">Fantasme Application Center</div><h1>${a(e.name)} · 申请进度报告</h1><div class="small muted">${a(e.englishName || "")} · ${a(e.season)} · ${"PG" === e.level ? "研究生" : "本科"} · ${a(ot(e.majorId))}</div></div></div><div class="small muted" style="text-align:right">生成日期 ${p(l())}<br>负责顾问 ${a($t(e.advisorId))}</div></div>\n    <h3>各院校申请进度</h3>\n    <table><thead><tr><th>院校 / 项目</th><th>当前阶段</th><th>申请提交</th><th>考试 / 录像</th><th>录取结果</th></tr></thead><tbody>${s.map(t => `<tr><td><b>${a(ft(t))}</b> ${a(t.program || "")}<div class="td-sub">${a(gt(t))}</div></td><td>${a(Dt(t).label)}</td><td class="small">${St(t).map(t => a(It(t.sub)) + "：" + (jt(t) ? "已提交" + (t.sub.submittedAt ? " " + p(t.sub.submittedAt) : "") : a(X(_, t.sub?.status || "not_started")))).join("<br>") || "—"}</td><td class="small">${bt.roundsOf(t.id).map(t => a(X(L, t.kind)) + "：" + a(X(M(t.kind), t.status)) + (t.date ? " " + p(t.date) : "")).join("<br>") || "—"}</td><td>${a(X(B, t.outcome?.type || "pending"))}${t.outcome?.conditions ? '<div class="td-sub">' + a(t.outcome.conditions) + "</div>" : ""}</td></tr>`).join("")}</tbody></table>\n    <h3>接下来的关键日期</h3>\n    ${d.length ? `<table><thead><tr><th>日期</th><th>院校</th><th>事项</th></tr></thead><tbody>${d.map(t => `<tr><td>${p(t.date)}</td><td>${a(ft(t.app))}</td><td>${a(t.label)}</td></tr>`).join("")}</tbody></table>` : '<p class="small muted">暂无</p>'}\n    <h3>文书进度</h3>\n    <table><thead><tr><th>文书</th><th>用于</th><th>状态</th></tr></thead><tbody>${i.map(t => `<tr><td>${a(t.title)}</td><td class="small">${a(Ut(t))}</td><td>${zt(t) ? "已定稿并提交" : a(X(U, t.status))}</td></tr>`).join("") || '<tr><td colspan="3" class="muted">暂无</td></tr>'}</tbody></table>\n    <p class="tiny muted2" style="margin-top:22px">日期以院校官方通知为准。本报告不含内部备注与账号信息。</p>\n  </div>`;
          }(i.a);
          break;
        case "library":
          d = fqReqdbStudioPage({
            mode: le() ? "student" : "staff",
            schoolId: i.a || ""
          });
          break;
        case "preview":
          d = !le() && ce.seeStudent(i.a) ? ls(i.a) : Qe("无法预览。");
          break;
        case "diy-students":
        case "diy-student":
        case "diy-settings":
          d = de() ? '<div class="panel"><div class="panel-body small muted">正在加载 DIY 运营数据…</div></div>' : Qe("页面不存在。");
          break;
        default:
          d = Qe("页面不存在。");
      }
    } catch (t) {
      console.error(t), d = `<div class="notice err">${I("alert")}<div><strong>页面出错</strong>${a(t.message)}</div></div>`;
    }
    const n = ae(),
      o = Fs(),
      r = ["student", "app", "report", "preview"].includes(i.name) || "intake" === i.name && !le() ? "students" : "doc" === i.name ? (le() ? "home" : "docs") : i.name,
      isStudentShell = le();
    s.innerHTML = `<div class="shell${isStudentShell ? " has-student-nav" : ""}">\n    <div class="sidebar-backdrop" data-act="close-nav"></div>\n    <aside class="sidebar">\n      <div class="brand"><img src="${e}" alt="Fantasme"><div><div class="brand-title">枫琴申请工作站</div><div class="brand-en">Fantasme Application Center</div></div></div>\n      <nav class="nav">${o.map(([t, e, s, i]) => `<button class="nav-btn ${r === t ? "active" : ""}" data-act="go" data-href="#/${t}">${I(e)}${a(s)}${i ? `<span class="nav-count ${i.hot ? "hot" : ""}">${i.n}</span>` : ""}</button>`).join("")}</nav>\n      <div class="side-bottom">\n        <div class="me">${Ve(n.name)}<div><b>${a(n.name)}</b><span>${A[n.role].label}</span></div><span class="spacer"></span><button class="btn icon ghost" data-act="logout" title="退出登录">${I("logout")}</button></div>\n        ${t ? `<button class="btn sm fq-pwa-side-btn" data-act="pwa-guide">${I("download")} 安装到桌面</button><button class="btn sm" data-act="pw-change">${I("shield")} 修改密码</button><div class="tiny muted2"><span id="syncState">已保存到服务器</span> · ${j}${le() ? "" : ' · <a href="/__portal" style="color:inherit">枫琴官网</a>'}</div>` : `<div class="tiny muted2">${j} · 数据暂存本浏览器</div>`}\n      </div>\n    </aside>\n    <main class="main">\n      <header class="topbar"><div class="row" style="gap:10px;min-width:0"><button class="btn icon mobile-toggle" data-act="toggle-nav" aria-label="菜单">☰</button><div class="crumbs">${function (t) {
      const e = [],
        s = (t, e) => `<button data-act="go" data-href="${t}">${a(e)}</button>`,
        i = I("arrow").replace("ui-icon", 'ui-icon" style="width:11px;height:11px;opacity:.5');
      if (le() && !["home", "library", "intake", "fees", "doc"].includes(t.name)) {
        e.push('<span class="cur">我的申请</span>');
        return e.join(i);
      }
      if ("student" === t.name) {
        const i = bt.student(t.a);
        e.push(s("#/students", de() ? "学生" : "我的学生"), `<span class="cur">${a(i?.name || "")}</span>`);
      } else if ("app" === t.name) {
        const i = bt.app(t.a),
          d = i && bt.student(i.studentId);
        e.push(s("#/students", "学生"), s("#/student/" + d?.id, d?.name || ""), `<span class="cur">${a(yt(i))}</span>`);
      } else if ("doc" === t.name) {
        const i = bt.doc(t.a),
          d = i && bt.student(i.studentId);
        le() ? e.push(s("#/home", "我的申请"), `<span class="cur">${a(i?.title || "")}</span>`) : e.push(s("#/docs", "文书"), s("#/student/" + d?.id + "/docs", d?.name || ""), `<span class="cur">${a(i?.title || "")}</span>`);
      } else if ("report" === t.name) {
        const a = bt.student(t.a);
        e.push(s("#/student/" + t.a, a?.name || ""), '<span class="cur">进度报告</span>');
      } else if ("intake" === t.name && t.a) {
        const a = bt.student(t.a);
        e.push(s("#/student/" + t.a + "/profile", a?.name || ""), '<span class="cur">采集表</span>');
      } else if ("preview" === t.name) {
        const a = bt.student(t.a);
        e.push(s("#/student/" + t.a, a?.name || ""), '<span class="cur">学生视角预览</span>');
      } else {
        const s = Fs().find(e => e[0] === t.name);
        e.push(`<span class="cur">${a(s ? s[2] : "")}</span>`);
      }
      return e.join(i);
    }(i)}</div>${"library" === i.name && typeof fqReqTopbarStatusHTML === "function" ? `<span id="fqreqTopStatus">${fqReqTopbarStatusHTML(isStudentShell ? "student" : "staff", null)}</span>` : ""}</div>\n        <div class="top-actions">${"library" === i.name && typeof fqReqTopbarActionsHTML === "function" ? `<span id="fqreqTopActions" class="fqreq-top-act">${fqReqTopbarActionsHTML(isStudentShell ? "student" : "staff", null)}</span>` : (re() ? '<input class="input" placeholder="搜索学生 / 院校，回车" data-act="global-search">' : "")}${t ? "" : `<label class="demo-switch" title="本地预览：切换身份查看不同角色的界面"><span>预览身份</span><select data-act="switch-user">${["supervisor", "advisor", "writer", "student"].map(t => `<optgroup label="${A[t].label}">${st.where("users", e => e.role === t && e.active).map(t => `<option value="${t.id}" ${t.id === ae().id ? "selected" : ""}>${a(t.name)}</option>`).join("")}</optgroup>`).join("")}</select></label>`}</div></header>\n      <div class="content">${d}</div>\n    </main>${isStudentShell ? `<nav class="student-bottom-nav" aria-label="底部导航">${o.map(([k, ic, lb, bg]) => `<button type="button" class="${r === k ? "active" : ""}" data-act="go" data-href="#/${k}">${I(ic)}<span>${a(lb)}</span>${bg ? `<span class="sbn-badge ${bg.hot ? "hot" : ""}">${bg.n}</span>` : ""}</button>`).join("")}<button type="button" data-act="toggle-nav">${I("more")}<span>账号</span></button></nav>` : ""}</div>`, document.body.classList.remove("nav-open"), "library" === i.name && typeof fqReqSyncTopOffset === "function" && fqReqSyncTopOffset();
  }
  function Us() {
    return `<div class="login"><div class="login-card">\n    <div class="brand"><img src="${e}" alt="Fantasme"><div><div class="brand-title">枫琴申请工作站</div><div class="brand-en">Fantasme Application Center</div></div></div>\n    <form id="loginForm" class="stack tight">\n      ${Le("username", "登录名", "", "text", {
      placeholder: "如 wang"
    })}\n      ${Le("password", "密码", "", "password", {
      hint: "本地预览模式下不校验密码"
    })}\n      <button class="btn primary" type="submit" style="padding:10px">登录</button>\n    </form>\n    <div class="mt16"><div class="tiny muted2">演示账号（点击直接登录）</div><div class="demo-accounts">${["supervisor", "advisor", "writer", "student"].flatMap(t => st.where("users", e => e.role === t && e.active).map(e => `<button data-act="login-as" data-id="${e.id}"><b>${a(e.name)}</b><span>${A[t].label} · ${a(e.username)}</span></button>`)).join("")}</div></div>\n  </div></div>`;
  }
  Object.assign(ms, {
    "intake-save"(t) {
      Es(t.dataset.sid);
    },
    "intake-submit"(t) {
      Es(t.dataset.sid, {
        submit: !0
      }) && Vs();
    },
    "intake-jump"(t) {
      document.getElementById("sec-" + t.dataset.sec)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    },
    "intake-row-add"(t) {
      const e = t.dataset.sid;
      Es(e, {
        quiet: !0
      });
      const s = bt.student(e);
      (s.profile[t.dataset.table] ||= []).push({}), st.put("students", s), Bs(Vs);
    },
    "intake-row-del"(t) {
      const e = t.dataset.sid;
      Es(e, {
        quiet: !0
      });
      const s = bt.student(e);
      s.profile[t.dataset.table].splice(Number(t.dataset.i), 1), st.put("students", s), Bs(Vs);
    },
    "intake-rec-add"(t) {
      const e = t.dataset.sid;
      Es(e, {
        quiet: !0
      }), st.put("recommenders", (t => ({
        id: i("rc"),
        studentId: t,
        name: "",
        title: "",
        phone: "",
        email: "",
        address: "",
        course: "",
        duration: "",
        relation: "",
        bio: "",
        note: "",
        fromIntake: !0
      }))(e)), Bs(Vs);
    },
    "intake-rec-del"(t) {
      const rec = st.get("recommenders", t.dataset.id);
      if (Es(t.dataset.sid, {
        quiet: !0
      }), rec?._locked || st.where("refRequests", e => e.recommenderId === t.dataset.id).length) return Ae("该推荐人已有推荐信请求，请联系顾问处理", {
        error: !0
      });
      if (le() && rec && rec.fromIntake !== !0) return Ae("该推荐人由顾问录入，如需删除请联系顾问", {
        error: !0
      });
      st.remove("recommenders", t.dataset.id), Bs(Vs);
    },
    "intake-verify"(t) {
      const e = bt.student(t.dataset.sid);
      if (!rs(e && ce.manage(e.id))) return;
      const s = $e(e);
      De(`确认已核对 ${a(e.name)} 的采集表？${s.length ? `<br><span style="color:var(--warn)">仍有未填写项：${a(s.join("、"))}</span>` : ""}`, () => {
        Object.assign(e.intake, {
          status: "verified",
          verifiedAt: d(),
          verifiedBy: ae().id,
          changes: []
        }), st.put("students", e), Jt(e.id, null, "顾问已核对基础信息采集表", !0), Vs();
      }, {
        yes: "已核对"
      });
    },
    "intake-remind"(t) {
      const e = bt.student(t.dataset.sid);
      rs(e && ce.manage(e.id)) && (Jt(e.id, null, "请登录后在“基础信息”中完成采集表填写", !0), Ae(`已在 ${e.name} 的学生页面显示提醒`));
    },
    "intake-essays"(t) {
      const e = bt.student(t.dataset.sid);
      Oe({
        title: e.name + " · 文书素材",
        sub: "来自学生的基础信息采集表",
        wide: !0,
        cancelLabel: "关闭",
        body: Ts(e) + `<div class="grid cols-2"><div><b class="small" style="color:var(--accent)">活动与比赛</b><div class="mt8">${Ms(ve.find(t => "s5" === t.id).table.cols, e.profile?.activities)}</div></div><div><b class="small" style="color:var(--accent)">奖项与荣誉</b><div class="mt8">${Ms(ve.find(t => "s6" === t.id).table.cols, e.profile?.awards)}</div></div></div>`
      });
    },
    "accounts-edit"(t) {
      const e = bt.student(t.dataset.id);
      rs(e && ce.manage(e.id)) && Oe({
        title: "申请平台账号",
        sub: "仅团队可见；请勿填写密码",
        body: Le("accounts", "每行一个：平台 | 登录账号 | 密码保管位置", (e.profile.accounts || []).map(t => [t.platform, t.login, t.note].join(" | ")).join("\n"), "textarea", {
          full: !0,
          rows: 5
        }),
        onSubmit: t => {
          if (/password|密码\s*[:：]/i.test(t.accounts)) return Ae("请不要在系统中记录密码", {
            error: !0
          }), !1;
          e.profile.accounts = String(t.accounts || "").split("\n").map(t => t.split("|").map(t => t.trim())).filter(t => t[0]).map(t => ({
            platform: t[0],
            login: t[1] || "",
            note: t[2] || ""
          })), st.put("students", e), Vs();
        }
      });
    }
  }), document.addEventListener("input", t => {
    const e = t.target.closest("#intakeForm");
    if (!e) return;
    const s = document.querySelector(`[data-count-for="${CSS.escape(t.target.name)}"]`);
    s && (s.textContent = `已写 ${t.target.value.length} 字 · 建议不少于 ${t.target.dataset.min} 字`);
    const a = document.getElementById("intakeSaved");
    a && (a.textContent = "正在输入…"), clearTimeout(Ns), Ns = setTimeout(() => Es(e.dataset.sid, {
      quiet: !0
    }), 1500);
  }), document.addEventListener("change", t => {
    const e = t.target.closest("#intakeForm");
    !e || "radio" !== t.target.type && "checkbox" !== t.target.type && "SELECT" !== t.target.tagName || (clearTimeout(Ns), Es(e.dataset.sid, {
      quiet: !0
    }));
  });
  const zs = {
    go: t => Rs(t.dataset.href),
    "student-tab": t => Rs(`#/student/${t.dataset.sid}/${t.dataset.tab}`),
    "app-tab": t => Rs(`#/app/${t.dataset.id}/${t.dataset.tab}`),
    "settings-tab": t => Rs(`#/settings/${t.dataset.tab}`),
    "modal-close": () => Ce(),
    "modal-bg": (t, e) => {
      e.target === t && Ce();
    },
    print: () => window.print(),
    logout: () => {
      if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
      t ? st.flush().finally(() => ge.call("POST", "/logout").finally(() => {
        location.href = "/login";
      })) : (se.logout(), location.hash = "#/home", Vs());
    },
    "pw-change": () => Oe({
      title: "修改密码",
      sub: "至少 8 位，需同时包含字母和数字；修改后其他设备上的登录会失效",
      body: `<div class="form-grid">${Le("old", "当前密码", "", "password", {
        required: !0,
        full: !0
      })}${Le("new", "新密码", "", "password", {
        required: !0
      })}${Le("new2", "再次输入新密码", "", "password", {
        required: !0
      })}</div>`,
      submitLabel: "保存",
      onSubmit: (t, e) => (je(e, () => Ce()), !1)
    }),
    "pw-copy": () => {
      const t = document.getElementById("pwText");
      t.select(), (navigator.clipboard?.writeText(t.value) || Promise.reject()).then(() => Ae("已复制"), () => Ae("请手动复制", {
        error: !0
      }));
    },
    "login-as": t => {
      if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
      se.login(t.dataset.id), location.hash = "#/home", Vs();
    },
    "toggle-nav": () => {
      if (typeof fqReqCloseRail === "function") fqReqCloseRail();
      document.body.classList.toggle("nav-open");
    },
    "close-nav": () => document.body.classList.remove("nav-open")
  };
  document.addEventListener("click", t => {
    document.querySelectorAll("details.menu-wrap[open]").forEach(e => {
      e.contains(t.target) || e.removeAttribute("open");
    });
    const e = t.target.closest("[data-act]");
    if (!e) return;
    if ("modal-bg" === e.dataset.act) return void (t.target === e && Ce());
    if ("SELECT" === e.tagName || "INPUT" === e.tagName) return;
    const s = t.target.closest("a[href]");
    if (s && s !== e && e.contains(s)) return;
    const a = e.dataset.act,
      i = zs[a] || ms[a];
    if (i) {
      e.closest("details.menu-wrap") && e.closest("details.menu-wrap").removeAttribute("open"), t.preventDefault();
      try {
        i(e, t);
      } catch (t) {
        console.error(t), Ae(t.message || String(t), {
          error: !0
        });
      }
    }
  }), document.addEventListener("change", t => {
    const e = t.target,
      s = e.dataset.act;
    if (s) try {
      if ("switch-user" === s) return typeof fqReqInvalidateCache === "function" && fqReqInvalidateCache(), se.login(e.value), Ae("已切换为 " + ae().name + "（" + A[ae().role].label + "）"), void Rs("#/home");
      if ("task-status" === s) {
        const t = st.get("tasks", e.dataset.id);
        return rs(t && ce.taskStatus(t)) ? void Ss(t, e.value) : Vs();
      }
      if ("round-status" === s) {
        const t = st.get("rounds", e.dataset.id);
        if (!rs(t && ce.manage(t.studentId))) return Vs();
        const s = Ft.round(t, e.value);
        return s ? (Ae(s, {
          error: !0
        }), Vs()) : (st.patch("rounds", t.id, {
          status: e.value
        }), Yt(t), Jt(t.studentId, t.applicationId, `${ft(bt.app(t.applicationId))} ${X(L, t.kind)}：${X(M(t.kind), e.value)}`, !0), void Vs());
      }
      if ("ref-status" === s) {
        const t = st.get("refRequests", e.dataset.id);
        return rs(t && ce.manage(t.studentId)) ? (st.patch("refRequests", t.id, {
          status: e.value,
          invitedAt: t.invitedAt || ("not_invited" !== e.value ? l() : "")
        }), void Vs()) : Vs();
      }
      if ("filter" === s) {
        if ("INPUT" === e.tagName) return;
        return Gs(e), void Vs();
      }
      if ("doc-mine" === s) return ts.mine = e.checked, void Vs();
      if ("app-school-change" === s) {
        const t = e.form,
          s = t?.elements?.schoolId ? t.elements.schoolId.value : e.value,
          i = dt(s),
          loading = Boolean(i && ke(s));
        if (loading && (document.getElementById("roundHint").textContent = "正在加载院校要求…", Ie(s).then(() => {
          e.isConnected && e.dispatchEvent(new Event("change", {
            bubbles: !0
          }));
        })), t.elements.schoolName.closest(".field").style.display = "__custom" === s ? "" : "none", i) {
          const d = {
              schoolId: s,
              level: t.elements.level.value,
              majorId: t.elements.majorId.value
            },
            ch = fqDetectSchoolChannels(i, d.level),
            plat = ch.primaryPlatform;
          t.elements.platform.value = plat;
          const mediaNote = ch.mediaPortals.length ? ` · 预审/作品集平台：${ch.mediaPortals.map(t => t.label).join(" / ")}` : "";
          document.getElementById("platHint").textContent = `院校库：${i.system || ch.primaryName}${mediaNote}` + (C[plat]?.shared ? " · 共用平台会并入该学生已有的提交记录" : "");
          const n = mt(d);
          document.getElementById("dlHint").innerHTML = (n.length ? n.map(t => `${t.d ? p(t.d) : "未公布"}${t.p ? " · " + a(t.p) : ""}${t.pen && !t.d ? " · " + a(t.pen) : ""}`).join("<br>") : '<span class="muted2">暂无已登记截止日期</span>') + '<div class="tiny muted2">将作为“待核实”预填</div>';
          if (!loading) {
            const r_not = fqSchoolNotOfferedReason(i, d.level, d.majorId),
              recs = r_not ? [] : pt(d),
              o = f(recs.filter(t => "audition" === t.cat || "portfolio" === t.cat).flatMap(t => (t.stages || []).map(t => t.t || rt(t.k)))),
              prof = fqMajorTaskProfile(d.majorId, recs, i, d.level);
            t.querySelectorAll('input[name="rounds"]').forEach(t => {
              t.checked = !r_not && prof.suggestedRounds.includes(t.value);
            });
            document.getElementById("roundHint").innerHTML = (r_not ? `<span style="color:var(--err)">注意：${a(r_not)}</span><br>` : "") + (o.length ? "院校库中的考试路径：" + a(o.join(" / ")) + "（已为你自动勾选对应轮次）" : r_not ? "该校当前学位层次未开设此专业方向，请核实项目。" : prof.noAudition ? "院校库标注该专业无需演奏/演唱考试。" : "已按专业类型预勾选常用轮次，可按需调整。");
          }
        }
        return;
      }
      if ("round-kind-change" === s) {
        const t = e.form.elements.status,
          s = M(e.value);
        return void (t.innerHTML = Object.keys(s).map(t => `<option value="${t}">${s[t][0]}</option>`).join(""));
      }
      if ("task-student-change" === s) {
        e.form.elements.applicationId.innerHTML = [["", "学生通用（不属于某所院校）"]].concat(bt.activeAppsOf(e.value).map(t => [t.id, yt(t)])).map(([t, e]) => `<option value="${t}">${a(e)}</option>`).join("");
        const t = document.querySelector("#linkField > div");
        t && (t.innerHTML = ws(e.value, []));
        const s = document.querySelector("#depField .checks");
        return void (s && (s.innerHTML = Is(e.value, "").map(([t, e]) => `<label><input type="checkbox" name="dependsOn" value="${t}"> ${a(e)}</label>`).join("") || '<span class="muted2 small">暂无可选项</span>'));
      }
      if ("ver-mode" === s) return document.getElementById("verText").hidden = "text" !== e.value, document.getElementById("verFile").hidden = "file" !== e.value, void (document.getElementById("verUpload").hidden = "upload" !== e.value);
      if ("doc-student-change" === s) {
        const t = bt.student(e.value);
        return document.getElementById("docFormBody").innerHTML = window.__docFormBody(e.value), void (document.getElementById("modalForm").elements.writerId.value = (t.writerIds || [])[0] || "");
      }
    } catch (t) {
      console.error(t), Ae(t.message || String(t), {
        error: !0
      });
    }
  }), document.addEventListener("change", t => {
    if ("type" === t.target.name && t.target.closest("#docFormBody")) {
      const e = document.getElementById("docTypeHint");
      e && (e.textContent = F[t.target.value]?.hint || "");
    }
  });
  let Hs = null;
  function Gs(t) {
    const e = {
      list: Ke,
      doc: ts,
      file: es,
      task: ss
    }[t.dataset.scope];
    e && (e[t.dataset.key] = t.value);
  }
  document.addEventListener("input", t => {
    const e = t.target;
    if ("verTextArea" === e.id) {
      const t = w(e.value),
        s = document.getElementById("verCount");
      s.textContent = `${t} / ${x} words${t > x ? " · 超出上限" : ""}`, s.classList.toggle("over", t > x);
    }
    "filter" === e.dataset.act && "INPUT" === e.tagName && (clearTimeout(Hs), Hs = setTimeout(() => {
      Gs(e), Vs(), function (t) {
        if ("INPUT" !== t.tagName) return;
        const e = document.querySelector(`[data-act="filter"][data-scope="${t.dataset.scope}"][data-key="${t.dataset.key}"]`);
        if (e) {
          e.focus();
          const t = e.value;
          e.setSelectionRange(t.length, t.length);
        }
      }(e);
    }, 220));
  }), document.addEventListener("keydown", t => {
    "Escape" === t.key && (document.getElementById("lightbox")?.innerHTML ? "function" == typeof fqFeeCloseLightbox && fqFeeCloseLightbox() : document.getElementById("modal").innerHTML && Ce()), "Enter" === t.key && "global-search" === t.target.dataset?.act && (Ke.q = t.target.value.trim(), Ke.status = "all", Rs("#/students"));
  }), document.addEventListener("submit", t => {
    if ("intakeForm" !== t.target.id) {
      if ("pwForm" === t.target.id) return t.preventDefault(), void je(t.target, () => location.reload());
      if ("loginForm" === t.target.id) {
        t.preventDefault();
        const e = t.target.elements.username.value.trim(),
          s = st.where("users", t => t.username === e && t.active)[0];
        if (!s) return Ae("登录名不存在或账号已停用", {
          error: !0
        });
        se.login(s.id), location.hash = "#/home", Vs();
      }
    } else t.preventDefault();
  }), window.addEventListener("hashchange", () => {
    const e = document.getElementById("intakeForm");
    e && (clearTimeout(Ns), Es(e.dataset.sid, {
      quiet: !0
    })), "function" == typeof fqFeeCloseLightbox && fqFeeCloseLightbox(), "function" == typeof fqReqOnRouteLeave && fqReqOnRouteLeave(), Ce(), Vs(), window.scrollTo(0, 0), t && "1" !== document.body?.dataset?.diy && Date.now() - st.lastLoad > 2e4 && st.refresh();
  }), async function () {
    if (!t) return st.load(), se.restore(), void Vs();
    if ("1" === document.body?.dataset?.diy) return;
    document.getElementById("app").innerHTML = '<div class="login"><div class="small muted">正在加载…</div></div>';
    try {
      await st.load();
    } catch (t) {
      if (t.data?.mustChange) {
        const t = await ge.call("GET", "/me");
        return se.user = t.me, void Vs();
      }
      return void (document.getElementById("app").innerHTML = `<div class="login"><div class="notice err">${I("alert")}<div><strong>无法加载数据</strong>${a(t.message)}</div></div></div>`);
    }
    Vs();
  }();
  const Js = ["核对要求", "准备材料", "提交申请", "考试 / 面试", "录取结果", "最终决定"];
  let Ys = "undefined" != typeof DIY_TPL_SEED ? DIY_TPL_SEED : [],
    Ks = 0;
  const Zs = t && document.body && "1" === document.body.dataset.diy,
    Ws = {
      todo: "待开始",
      doing: "进行中",
      done: "已完成",
      na: "不适用"
    },
    Xs = '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    Qs = () => `<span class="diy-lockico">${Xs}</span>`;
  !function () {
    const t = document.createElement("style");
    t.textContent = `
.diy-ph{display:inline-block;height:9px;border-radius:4px;background:#CFC8D8}
.diy-seg{display:flex;gap:4px;background:#F1EEF4;border-radius:10px;padding:4px;margin-bottom:12px}
.diy-seg button{flex:1;border:0;background:transparent;border-radius:8px;padding:8px;font:inherit;font-size:13px;color:var(--muted);cursor:pointer}
.diy-seg button.on{background:#fff;color:var(--accent);font-weight:800;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.nav-sec{margin:14px 10px 4px;font-size:11px;font-weight:800;letter-spacing:.06em;color:var(--focus)}
.nav-btn.diy-locked{color:#9A93A6}
.diy-lockico{display:inline-flex;margin-left:auto;opacity:.75}.diy-lockico .ui-icon{width:13px;height:13px}
.diy-badge{display:inline-block;font-size:11px;font-weight:800;color:var(--focus);background:#F6EEF7;border-radius:99px;padding:2px 9px;vertical-align:middle}
.diy-badge.pro{background:#EDE9FE;color:#5B21B6}.diy-badge.vip{background:#FEF3C7;color:#92400E}.diy-badge.ro{background:#FEE2E2;color:#991B1B}
.toast.ok{background:#065F46!important;color:#ECFDF5!important;border:1px solid #34D399!important}
.tabs .tab .count.ok{background:#ECFDF5;color:#065F46;border:1px solid #6EE7B7}
.btn.ok-done{background:#ECFDF5!important;border-color:#10B981!important;color:#065F46!important;font-weight:800!important}
.btn.ok-done:hover{background:#D1FAE5!important}
.fq-grad-plum{position:relative;overflow:hidden;flex-shrink:0;background:linear-gradient(135deg,#2D1E4A 0%,#482B72 58%,#6B2D6C 100%);color:#fff;border-radius:18px;box-shadow:0 10px 28px rgba(45,30,74,.18)}
.fq-grad-gold{position:relative;overflow:hidden;flex-shrink:0;background:linear-gradient(135deg,#3E2611 0%,#6A4218 55%,#8B5A23 100%);color:#FEF3C7;border-radius:16px;box-shadow:0 10px 26px rgba(62,38,17,.18)}
.fq-wm-logo{position:absolute;right:18px;bottom:-14px;width:132px;max-width:30%;height:auto;color:#fff;opacity:.085;pointer-events:none;user-select:none;z-index:0}
.fq-grad-plum>.fq-wm-logo{right:20px;bottom:-18px;top:auto;width:138px}
.diy-promo>.fq-wm-logo{right:14px;top:-14px;bottom:auto;width:108px;opacity:.08}
.diy-tier-card.vip>.fq-wm-logo{right:-12px;top:-12px;bottom:auto;width:116px;opacity:.09}
.diy-xhs-preview>.fq-wm-logo{right:-10px;top:-10px;bottom:auto;width:120px;opacity:.09}
.fq-grad-inner{position:relative;z-index:1}
.fq-gold-btn{background:#FCD34D!important;color:#3B1F0B!important;border-color:#FCD34D!important;font-weight:800!important}
.fq-gold-btn:hover{background:#FDE68A!important}
.diy-blur{filter:blur(2.6px);opacity:.54;pointer-events:none;user-select:none}
.diy-cover{position:relative;border-radius:14px;overflow:hidden}
.diy-cover>.diy-cover-msg{position:absolute;inset:0;display:grid;place-items:center;padding:16px;background:linear-gradient(180deg,rgba(255,255,255,.35) 0%,rgba(255,255,255,.88) 70%)}
.diy-cover-msg>div{background:#fff;border:2px solid var(--focus);border-radius:16px;padding:18px 20px;font-size:13px;text-align:center;box-shadow:0 12px 32px rgba(59,42,94,.18);max-width:460px;width:100%}
.diy-promo{position:relative;overflow:hidden;flex-shrink:0;background:linear-gradient(135deg,#2D1E4A 0%,#482B72 58%,#6B2D6C 100%);color:#fff;border-radius:16px;padding:18px 20px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;box-shadow:0 8px 24px rgba(45,30,74,.16)}
.diy-promo b{font-size:16px}.diy-promo p{margin:6px 0 0;font-size:12.5px;opacity:.9;line-height:1.68}
.diy-qr{width:96px;height:96px;flex:none;border-radius:10px;background:#fff;border:1px solid #DFD5EC;display:grid;place-items:center;font-size:11px;color:var(--muted);text-align:center;overflow:hidden;padding:4px}
.diy-qr img{width:100%;height:100%;object-fit:contain}
.diy-qr.lg{width:124px;height:124px}
.diy-stage{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.diy-stage button{border:1px solid var(--line);background:#F7F5F9;border-radius:10px;padding:10px 4px;font:inherit;font-size:12.5px;color:var(--muted);cursor:pointer;transition:all .15s}
.diy-stage button.done{background:#ECFDF5;border-color:#6EE7B7;color:#065F46;font-weight:700}
.diy-stage button.curr{background:#059669;border-color:#059669;color:#fff;font-weight:800;box-shadow:0 2px 8px rgba(5,150,105,.24)}
.diy-pick{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:1.5px solid var(--line);background:#fff;border-radius:11px;padding:10px 12px;font:inherit;cursor:pointer;margin-top:7px;transition:all .15s}
.diy-pick.locked{background:#F6F4F8;color:#8A8394}
.diy-pick.sel{border-color:#10B981;box-shadow:0 0 0 3px rgba(16,185,129,.12);background:#F0FDF4}
.diy-pick .abbr{width:36px;height:36px;border-radius:9px;background:var(--accent);color:#fff;display:grid;place-items:center;font-size:11px;font-weight:800;flex:none}
.diy-pick.locked .abbr{background:#D9D4E0;color:#6B6476}
.diy-tpl{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}
.diy-tpl button{border:1px solid var(--line2);background:#fff;border-radius:10px;padding:9px 11px;font:inherit;font-size:12.5px;text-align:left;cursor:pointer;display:flex;gap:6px;align-items:center}
.diy-tpl button.locked{background:#F6F4F8;color:#8A8394;border-color:#E6E2EA}
.diy-check{display:flex;gap:8px;font-size:12.5px;line-height:1.6;margin-top:6px}.diy-check b{color:var(--ok)}
.diy-req{font-size:12.5px;line-height:1.7}.diy-req h4{margin:12px 0 4px;font-size:12.5px;color:var(--accent)}
.diy-kv{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #F1EEF4;font-size:13px}.diy-kv span{color:var(--muted)}.diy-kv b{text-align:right}
.diy-grants{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:4px 12px}
.diy-banner{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;padding:12px 16px;border-radius:12px;margin-bottom:14px;font-size:13px;line-height:1.6}
.diy-banner.renew{background:#FFFBEB;border:1px solid #FCD34D;color:#78350F}
.diy-banner.ro{background:#FEF2F2;border:1px solid #FECACA;color:#7F1D1D}
.diy-tier-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(225px,1fr));gap:14px;align-items:stretch}
.diy-tier-card{background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:8px;position:relative;overflow:hidden}
.diy-tier-card.hot{border:2px solid var(--focus);box-shadow:0 8px 24px rgba(142,47,140,.13)}
.diy-tier-card.vip{border:0;background:linear-gradient(135deg,#3E2611 0%,#6A4218 55%,#8B5A23 100%);color:#FEF3C7;box-shadow:0 10px 26px rgba(62,38,17,.2)}
.diy-tier-card.vip .diy-tier-price{color:#FCD34D}.diy-tier-card.vip .diy-tier-price small{color:rgba(254,243,199,.8)}
.diy-tier-card.vip .diy-check b{color:#FCD34D}
.diy-tier-price{font-size:26px;font-weight:800;color:var(--accent)}.diy-tier-price small{font-size:12px;font-weight:500;color:var(--muted)}
.diy-ob-shell{min-height:100vh;background:var(--bg);padding:20px 16px 40px}
.diy-ob-box{max-width:960px;margin:0 auto}
.diy-ob-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:12px}
.diy-ob-step{text-align:left;border:1.5px solid var(--line);background:#F8F6FB;border-radius:11px;padding:8px 10px;font:inherit;cursor:pointer;transition:all .15s}
.diy-ob-step.curr{border-color:var(--focus);background:#FDF8FF;box-shadow:0 0 0 3px rgba(142,47,140,.08)}
.diy-ob-step.done{border-color:#6EE7B7;background:#ECFDF5}
.diy-ob-chip{border:1.5px solid var(--line2);background:#fff;border-radius:99px;padding:5px 13px;font:inherit;font-size:12.5px;font-weight:700;color:var(--fg);cursor:pointer;transition:all .12s}
.diy-ob-chip.on{background:#ECFDF5;border-color:#10B981;color:#065F46;box-shadow:0 0 0 2px rgba(16,185,129,.12)}
.diy-wx-card{border:1.5px solid #D8B4FE;background:linear-gradient(135deg,#FDFBFF 0%,#F7F2FF 100%);border-radius:14px;padding:14px 16px;transition:all .18s}
.diy-wx-card.done{border-color:#34D399;background:linear-gradient(135deg,#F0FDF4 0%,#ECFDF5 100%)}
.diy-task-row.done{background:#F0FDF4}
.diy-quest-bar{border:1.5px solid #D8B4FE;background:linear-gradient(90deg,#FAF5FF,#FDF4FF);border-radius:16px;padding:14px 18px;margin-bottom:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}
.diy-quest-prog{height:7px;border-radius:99px;background:#E9D5FF;overflow:hidden;margin-top:7px;max-width:420px}
.diy-quest-prog>i{display:block;height:100%;background:linear-gradient(90deg,#059669,#10B981);border-radius:99px}
.diy-en-box{margin-top:8px;background:#F8F6FB;border:1px dashed #DDD5E7;border-radius:8px;padding:7px 10px;font-size:12px}
.diy-en-box summary{cursor:pointer;color:var(--focus);font-weight:700;user-select:none}
.diy-en-box pre{white-space:pre-wrap;word-break:break-word;font-family:inherit;margin:6px 0 0;color:#463E52;line-height:1.6}
.diy-wm{font-size:11px;color:#9E96AA;letter-spacing:.04em;user-select:none}
.diy-ai-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}
.diy-ai-card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;text-align:left;cursor:pointer;font:inherit;transition:border-color .15s,box-shadow .15s}
.diy-ai-card:hover{border-color:var(--focus);box-shadow:0 4px 14px rgba(59,42,94,.08)}
.diy-xhs-preview{position:relative;overflow:hidden;background:linear-gradient(135deg,#2D1E4A 0%,#482B72 58%,#6B2D6C 100%);color:#fff;border-radius:16px;padding:22px;max-width:420px;margin:0 auto}
.diy-faq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}
.diy-print-wm{display:none}
@media (max-width:680px){.diy-ob-steps{grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}.diy-ob-step span{display:none}.fq-wm-logo{width:96px;right:10px}.diy-promo>.fq-wm-logo{display:none}}
@media print{.sidebar,.topbar,.diy-noprint{display:none!important}.main{margin:0!important}.diy-print-wm.on{display:block!important;position:fixed;bottom:10px;right:16px;font-size:11px;color:#9A93A6}}
`, document.head.appendChild(t);
  }();
  const ta = et + "diy",
    ea = {
      d: null,
      load() {
        try {
          this.d = JSON.parse(localStorage.getItem(ta) || "null");
        } catch (t) {
          this.d = null;
        }
        this.d || (this.d = function () {
          const t = la(),
            e = l(),
            s = {
              id: "diy-1",
              phone: "13800006621",
              pw: ra("Diy2026a"),
              name: "林小雨",
              level: "PG",
              majorId: "piano",
              season: "2027 Fall",
              currentSchool: "某音乐学院 · 钢琴（大四）",
              countries: "英国、美国",
              lang: "",
              active: !0,
              createdAt: c(e, -8) + "T10:00:00Z",
              lastLogin: d(),
              grants: {
                schools: [],
                templates: [],
                report: !1,
                all: !1
              },
              requests: []
            },
            a = {
              id: "diy-2",
              phone: "13900000213",
              pw: ra("Diy2026a"),
              name: "陈一凡",
              level: "UG",
              majorId: "songwriting",
              season: "2027 Fall",
              currentSchool: "",
              countries: "英国",
              lang: "IELTS 6.5",
              active: !0,
              createdAt: c(e, -2) + "T09:00:00Z",
              lastLogin: c(e, -1) + "T09:00:00Z",
              grants: {
                schools: [],
                templates: [],
                report: !1,
                all: !1
              },
              requests: []
            },
            i = {
              config: t,
              accounts: [s, a],
              apps: [],
              tasks: [],
              docs: [],
              mats: []
            },
            n = (it().schools || []).find(e => e.id === t.freeSchools[0]),
            o = (it().schools || []).find(e => !t.freeSchools.includes(e.id));
          if (n) {
            const t = (mt({
              schoolId: n.id,
              level: "PG",
              majorId: "piano"
            })[0] || {}).d || c(e, 40);
            i.apps.push({
              id: "dapp-1",
              acct: "diy-1",
              schoolId: n.id,
              name: n.en,
              program: "Piano",
              system: n.system || "",
              deadline: t,
              stage: 1,
              createdAt: d()
            }), i.tasks.push({
              id: "dtask-1",
              acct: "diy-1",
              appId: "dapp-1",
              title: "确定本校曲目 / 作品",
              due: c(e, 6),
              status: "doing",
              src: "院校要求生成"
            }), i.tasks.push({
              id: "dtask-2",
              acct: "diy-1",
              appId: "dapp-1",
              title: "录制预审录像",
              due: c(e, 20),
              status: "todo",
              src: "院校要求生成"
            });
          }
          return o && i.apps.push({
            id: "dapp-2",
            acct: "diy-1",
            schoolId: "",
            name: o.en,
            program: "Piano",
            system: "",
            deadline: "",
            stage: 0,
            createdAt: d()
          }), i.tasks.push({
            id: "dtask-3",
            acct: "diy-1",
            appId: "",
            title: "完成个人陈述初稿",
            due: c(e, 12),
            status: "todo",
            src: "手动"
          }), i.tasks.push({
            id: "dtask-4",
            acct: "diy-1",
            appId: "",
            title: "托福考试报名",
            due: c(e, -2),
            status: "todo",
            src: "手动"
          }), i.docs.push({
            id: "ddoc-1",
            acct: "diy-1",
            title: "个人陈述（通用版）",
            link: "",
            text: "Music has been my language since I was six…",
            updatedAt: d()
          }), i.mats.push({
            id: "dmat-1",
            acct: "diy-1",
            title: "护照扫描件",
            link: "",
            status: "done",
            note: ""
          }, {
            id: "dmat-2",
            acct: "diy-1",
            title: "本科成绩单（中英文）",
            link: "",
            status: "doing",
            note: ""
          }), o && s.requests.push({
            id: "req-1",
            kind: "school",
            ref: o.id,
            at: c(e, -1) + "T12:00:00Z",
            done: !1
          }), i;
        }(), this.save());
        for (const t of DIY_TABLES) this.d[t] ||= [];
        this.d.config ||= la();
      },
      save() {
        if (!t) try {
          localStorage.setItem(ta, JSON.stringify(this.d));
        } catch (t) {
          Ae("浏览器存储写入失败：" + t.message, {
            error: !0
          });
        }
      },
      get cfg() {
        return this.d.config;
      },
      acct(t) {
        return this.d.accounts.find(e => e.id === t) || null;
      },
      of(t, e) {
        return (this.d[t] || []).filter(t => t.acct === e);
      },
      put(t, e) {
        const s = this.d[t] ||= [];
        e.id ||= i(t.slice(0, 3)), e.updatedAt = d();
        const a = s.findIndex(t => t.id === e.id);
        return a >= 0 ? s[a] = e : (e.createdAt ||= d(), s.push(e)), this.save(), Zs && aa("PUT", `/diy/t/${t}/${encodeURIComponent(e.id)}`, JSON.parse(JSON.stringify(e))), e;
      },
      remove(t, e) {
        this.d[t] = (this.d[t] || []).filter(t => t.id !== e), this.save(), Zs && aa("DELETE", `/diy/t/${t}/${encodeURIComponent(e)}`);
      }
    };
  const DIY_TABLES = ["accounts", "apps", "tasks", "docs", "mats", "submissions", "rounds", "repertoire", "recommenders", "refRequests", "versions", "activity"],
    diyLoadedSchools = new Set(),
    diyLoadingSchools = new Map(),
    diyWatermarks = new Map();
  let sa = Promise.resolve(),
    diyLibFilter = { country: "", q: "" };
  function aa(t, e, s) {
    sa = sa.then(() => ge.call(t, e, s)).catch(t => {
      Ae("保存失败：" + t.message, {
        error: !0,
        ms: 7e3
      }), ia();
    });
  }
  async function ia() {
    try {
      const cached = ea.reqRev && ea.reqdb?.schools?.length ? {
        rev: ea.reqRev,
        reqdb: ea.reqdb
      } : fqReadReqHeadCache(FQ_REQHEAD_LS_DIY);
      let t = await ge.call("GET", cached?.rev ? "/diy/bootstrap?reqRev=" + encodeURIComponent(cached.rev) : "/diy/bootstrap");
      t && t.reqdbUnchanged && !cached?.reqdb && (t = await ge.call("GET", "/diy/bootstrap"));
      const baseReqdb = t.reqdbUnchanged && cached?.reqdb ? cached.reqdb : t.reqdb,
        prevRecs = (ea.reqdb?.records || []).filter(r => diyLoadedSchools.has(r.school)),
        inRecs = t.reqdb?.records || [];
      for (const r of inRecs) r.school && diyLoadedSchools.add(r.school);
      const mergedRecs = inRecs.length ? inRecs : prevRecs;
      ea.reqRev = t.reqRev || "";
      ea.d = {
        config: Object.assign(la(), t.config || {}),
        accounts: [t.me],
        apps: t.data?.apps || [],
        tasks: t.data?.tasks || [],
        docs: t.data?.docs || [],
        mats: t.data?.mats || [],
        submissions: t.data?.submissions || [],
        rounds: t.data?.rounds || [],
        repertoire: t.data?.repertoire || [],
        recommenders: t.data?.recommenders || [],
        refRequests: t.data?.refRequests || [],
        versions: t.data?.versions || [],
        activity: t.data?.activity || []
      }, ea.reqdb = Object.assign({}, baseReqdb || { schools: [] }, { taxonomy: Object.assign({ majors: [], levels: [], countries: [], cats: [], stages: [] }, baseReqdb?.taxonomy), records: mergedRecs }), !t.reqdbUnchanged && ea.reqRev && baseReqdb && fqWriteReqHeadCache(FQ_REQHEAD_LS_DIY, ea.reqRev, ea.reqdb), st.reqdb = ea.reqdb, st.lastLoad = Date.now(), Ys = t.templates || [], Ks = t.lockedTemplates || 0, va.id = t.me.id, Vs(), window.FQAI?.refresh?.(), t.me.mustChange && setTimeout(() => ms["diy-pw"](), 50);
    } catch (t) {
      document.getElementById("app").innerHTML = `<div class="login"><div class="notice err">${I("alert")}<div><strong>无法加载数据</strong>${a(t.message)}</div></div></div>`;
    }
  }
  function diyNeedSchoolLoad(t, e) {
    if (!Zs || !e || !ua.school(t, e)) return !1;
    if ((ea.reqdb?.records || []).some(t => t.school === e)) return diyLoadedSchools.add(e), !1;
    return !diyLoadedSchools.has(e);
  }
  function diyLoadSchool(t) {
    if (!Zs || !t || diyLoadedSchools.has(t)) return Promise.resolve();
    if (diyLoadingSchools.has(t)) return diyLoadingSchools.get(t);
    const e = ge.call("GET", "/diy/reqdb/school/" + encodeURIComponent(t)).then(e => {
      ea.reqdb ||= { schools: [], records: [] };
      ea.reqdb.records = (ea.reqdb.records || []).filter(e => e.school !== t).concat(e.records || []);
      st.reqdb = ea.reqdb;
      e.watermark && diyWatermarks.set(t, e.watermark);
      diyLoadedSchools.add(t);
    }).catch(e => {
      404 === e.status ? diyLoadedSchools.add(t) : Ae("院校要求加载失败：" + e.message, { error: !0 });
    }).finally(() => {
      diyLoadingSchools.delete(t), Vs();
    });
    return diyLoadingSchools.set(t, e), e;
  }
  let da = null,
    daAt = 0,
    diyAdminCodes = null;
  function na() {
    if (!t || !ae() || "supervisor" !== ae().role || ae().mustChange) return Promise.resolve(!1);
    return da ||= ge.call("GET", "/diy-admin/state").then(t => (ea.d = {
      config: Object.assign(la(), t.config || {}),
      accounts: t.accounts || [],
      apps: t.data?.apps || [],
      tasks: t.data?.tasks || [],
      docs: t.data?.docs || [],
      mats: t.data?.mats || [],
      submissions: t.data?.submissions || [],
      rounds: t.data?.rounds || [],
      repertoire: t.data?.repertoire || [],
      recommenders: t.data?.recommenders || [],
      refRequests: t.data?.refRequests || [],
      versions: t.data?.versions || [],
      activity: t.data?.activity || []
    }, ea.codesSummary = t.codesSummary || null, Ys = t.templates || [], !0)).catch(t => (t?.data?.mustChange || ae()?.mustChange || Ae("DIY 数据加载失败：" + t.message, {
      error: !0
    }), !1)).finally(() => {
      da = null, daAt = Date.now();
    });
  }
  const oa = t => na().then(() => {
    t && Ae(t), Vs();
  });
  const DIY_DEFAULT_MAJOR_SCHOOLS = {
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
  function la() {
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
      majorSchools: JSON.parse(JSON.stringify(DIY_DEFAULT_MAJOR_SCHOOLS)),
      openRegister: !0,
      serviceTitle: "枫琴音乐留学全程服务",
      serviceText: "专属规划顾问 + 名校文书导师全程护航：选校定位、文书逐稿精修、曲目与预审录像指导、面试模拟。"
    };
  }
  function diyTierQuotas(t = ea.d?.config) {
    const e = t || la(),
      s = Number(e.freeSchoolQuota),
      a = Number(e.starterSchoolQuota),
      i = Number(e.proSchoolQuota),
      d = Number(e.escortSchoolQuota);
    return {
      free: Number.isFinite(s) && s >= 1 ? Math.round(s) : 3,
      starter: Number.isFinite(a) && a >= 1 ? Math.round(a) : 5,
      pro: Number.isFinite(i) && i >= 1 ? Math.round(i) : 8,
      escort: Number.isFinite(d) && d > 0 ? Math.round(d) : 0
    };
  }
  function diyNextQuotaHint(t) {
    const e = diyTierQuotas(),
      s = t?.planEffective || "free";
    return "starter_599" === s ? {
      tier: "pro_899",
      btn: `升级联申进阶版 ¥899（解锁升至 ${e.pro} 所）`,
      short: `升级至 ${e.pro} 所`,
      desc: `升级联申进阶版 ¥899 可解锁 ${e.pro} 所全球音乐学院，或选尊享护航版 ¥1,299 全库 75+ 所不限数`
    } : "pro_899" === s ? {
      tier: "escort_1299",
      btn: "升级尊享护航版 ¥1,299（全库 75+ 所不限数）",
      short: "升级全库不限数",
      desc: "升级尊享护航版 ¥1,299 开放全库 75+ 所全球音乐学院不限数查阅，并赠 1 次资深导师 1v1 把关"
    } : {
      tier: "pro_899",
      btn: "查看解锁名额方案",
      short: "升级扩容名额",
      desc: `启航版 ¥599 可解锁 ${e.starter} 所，联申进阶版 ¥899 可解锁 ${e.pro} 所，尊享护航版 ¥1,299 全库 75+ 所不限数`
    };
  }
  const diyWmLogo = () => '<svg class="fq-wm-logo" viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false"><path d="M22 92C26 56 44 26 86 18C68 32 56 50 52 72C48 92 38 102 22 92Z" fill="currentColor"/><path d="M48 102C54 74 70 50 104 42C88 58 78 72 74 90C70 102 60 108 48 102Z" fill="currentColor" opacity=".72"/><circle cx="92" cy="28" r="5" fill="currentColor" opacity=".65"/></svg>';
  function diyShopBtn(t = "btn sm", e = "") {
    const s = S(ea.d?.config?.shopUrl || "");
    if (!s) return "";
    const i = (ea.d?.config?.shopLabel || "").trim() || e || "前往小红书 / 微店自助购码（即刻激活）";
    return `<a class="${t}" href="${a(s)}" target="_blank" rel="noopener noreferrer">🛒 ${a(i)} →</a>`;
  }
  function diyWxCopyBtn(t = "btn sm") {
    const e = (ea.d?.config?.advisorWechat || "").trim();
    return e ? `<button type="button" class="${t}" data-act="diy-copy-wx">复制顾问微信：${a(e)}</button>` : "";
  }
  function diyEnt(t, e = Date.now()) {
    const q = diyTierQuotas();
    if (!t) return { plan: "free", planEffective: "free", readOnly: !1, expired: !1, renewingWindow: !1, daysLeft: null, appLimit: 3, schoolQuota: q.free, allSchools: !1, allTemplates: !1, multiSubmission: !1, hasRepertoire: !1, hasRecommenders: !1, hasEssayVersions: !1, cleanPdf: !1, hasVoucher: !1, aiFlashLimit: 2, aiProLimit: 0, unlockedSchoolIds: [], voucherState: null, deductionCredit: null };
    if (t.entitlements && "object" == typeof t.entitlements) return t.entitlements;
    const s = t.grants || {},
      a = ea.d?.config || la(),
      d = f([...(a.freeSchools || []), ...(s.schools || []), ...(s.unlocked_school_ids || [])].filter(Boolean));
    if (!0 === s.all && (!s.plan || "free" === s.plan && !s.expires_at)) return {
      plan: "pro_899", planEffective: "pro_899", expiresAt: null, daysLeft: null, renewingWindow: !1, expired: !1, readOnly: !1,
      cycleKey: s.cycle_key || "legacy-all", appLimit: 30, schoolQuota: 9999, allSchools: !0, allTemplates: !0, multiSubmission: !0,
      hasRepertoire: !0, hasRecommenders: !0, hasEssayVersions: !0, cleanPdf: !0, hasVoucher: !1,
      aiFlashLimit: 80 + (Number(s.addon_ai_flash) || 0), aiProLimit: 20 + (Number(s.addon_ai_pro) || 0),
      unlockedSchoolIds: d, voucherState: s.voucher_state || null, deductionCredit: s.deduction_credit || null
    };
    const n = ["starter_599", "pro_899", "escort_1299"].includes(s.plan) ? s.plan : "free",
      o = s.expires_at ? Date.parse(s.expires_at) : NaN,
      l = "free" !== n && (!Number.isFinite(o) || o <= e),
      r = "free" !== n && Number.isFinite(o) ? Math.max(0, Math.ceil((o - e) / 864e5)) : null,
      c = !l && null !== r && r > 0 && r <= 30,
      u = l ? "expired" : n,
      escAll = q.escort <= 0,
      p = {
        free: { app: 3, q: q.free, allS: !0 === s.all, allT: !1, multi: !1, rep: !1, rec: !1, ver: !1, pdf: !1, vou: !1, fl: 2, pr: 0 },
        starter_599: { app: 30, q: q.starter, allS: !0 === s.all, allT: !0, multi: !0, rep: !1, rec: !1, ver: !1, pdf: !0, vou: !1, fl: 15, pr: 0 },
        pro_899: { app: 30, q: q.pro, allS: !0 === s.all, allT: !0, multi: !0, rep: !0, rec: !0, ver: !0, pdf: !0, vou: !1, fl: 80, pr: 20 },
        escort_1299: { app: 30, q: escAll ? 9999 : q.escort, allS: escAll || !0 === s.all, allT: !0, multi: !0, rep: !0, rec: !0, ver: !0, pdf: !0, vou: !0, fl: 200, pr: 60 },
        expired: { app: 30, q: d.length, allS: !1, allT: !1, multi: !1, rep: !1, rec: !1, ver: !1, pdf: !1, vou: !1, fl: 0, pr: 0 }
      }[u];
    return {
      plan: n, planEffective: u, expiresAt: s.expires_at || null, daysLeft: r, renewingWindow: c, expired: l, readOnly: l,
      cycleKey: s.cycle_key || ("free" === n ? "free" : n), appLimit: p.app, schoolQuota: p.allS ? 9999 : p.q,
      allSchools: p.allS, allTemplates: p.allT, multiSubmission: p.multi, hasRepertoire: p.rep, hasRecommenders: p.rec,
      hasEssayVersions: p.ver, cleanPdf: p.pdf || !!s.report && !l, hasVoucher: p.vou,
      aiFlashLimit: l ? 0 : p.fl + (Number(s.addon_ai_flash) || 0),
      aiProLimit: l ? 0 : p.pr + (Number(s.addon_ai_pro) || 0),
      unlockedSchoolIds: d, voucherState: s.voucher_state || null, deductionCredit: s.deduction_credit || null
    };
  }
  function diyPlanMeta(t) {
    const e = t?.planEffective || "free";
    return "escort_1299" === e ? { name: "尊享护航版", short: "尊享护航版", cls: "vip" } : "pro_899" === e ? { name: "联申进阶版", short: "联申进阶版", cls: "pro" } : "starter_599" === e ? { name: "启航版", short: "启航版", cls: "" } : "expired" === e ? { name: "会员已到期 · 档案保留中", short: "只读保护", cls: "ro" } : { name: "免费体验版", short: "免费体验版", cls: "" };
  }
  function diyMaskPhone(t) {
    const e = String(t?.phone || "");
    return e.length >= 7 ? e.slice(0, 3) + "****" + e.slice(-4) : e || "个人档案";
  }
  const ra = t => {
      let e = 5381;
      for (const s of String(t)) e = (e << 5) + e + s.charCodeAt(0) | 0;
      return "h" + (e >>> 0).toString(36);
    },
    ca = () => (it().schools || []).slice().sort((t, e) => (t.order || 0) - (e.order || 0)),
    ua = {
      school: (t, e) => {
        if (!e || !t) return !1;
        const s = diyEnt(t);
        return Zs ? !!(dt(e)?.open || s.allSchools || s.unlockedSchoolIds.includes(e)) : !!(s.allSchools || s.unlockedSchoolIds.includes(e));
      },
      template: (t, e) => {
        const s = diyEnt(t);
        return Zs ? s.allTemplates || Ys.some(t => t.id === e) : s.allTemplates || (ea.cfg.freeTemplates || []).includes(e) || (t.grants?.templates || []).includes(e);
      },
      report: t => diyEnt(t).cleanPdf,
      openSchools: t => ca().filter(e => ua.school(t, e.id))
    },
    pa = t => (t.requests || []).filter(t => !t.done),
    ma = et + "diy-session",
    va = {
      id: null,
      get acct() {
        return this.id ? ea.acct(this.id) : null;
      },
      restore() {
        try {
          this.id = localStorage.getItem(ma) || null;
        } catch (t) {}
        const t = this.acct;
        t && t.active || (this.id = null);
      },
      login(t) {
        this.id = t;
        try {
          localStorage.setItem(ma, t);
        } catch (t) {}
        const e = this.acct;
        e && (e.lastLogin = d(), ea.save());
      },
      logout() {
        this.id = null;
        try {
          localStorage.removeItem(ma);
        } catch (t) {}
      }
    },
    ha = () => va.acct;
  function ba(t = "") {
    const s = ea.cfg?.qr,
      i = (ea.cfg?.advisorWechat || "").trim();
    return s ? `<div class="diy-qr ${t}"><img src="${a(s)}" alt="枫琴规划顾问微信二维码"></div>` : `<div class="diy-contact-fallback small">${i ? `顾问微信：<b>${a(i)}</b>` : "请通过会员页联系顾问"}</div>`;
  }
  let diyObSeq = 0,
    diyObSchoolQ = "";
  function diyObState(t) {
    if (!t) return { step: 1, appId: "", skipped: !1, dismissed: !0, tasksDone: !1, aiDone: !1, completedAt: "" };
    const e = ea.of("apps", t.id),
      s = t.onboarding && "object" == typeof t.onboarding && !Array.isArray(t.onboarding) ? t.onboarding : null;
    if (!s) {
      const a = e.length > 0 || "free" !== diyEnt(t).planEffective;
      return { step: a ? 5 : 1, appId: e[0]?.id || "", skipped: !1, dismissed: a, tasksDone: a, aiDone: !1, completedAt: a ? "legacy" : "" };
    }
    const a_app = (s.appId && e.find(t => t.id === s.appId)) || e[0] || null,
      n_raw = Math.min(5, Math.max(1, Number(s.step) || 1));
    return {
      step: !a_app && n_raw > 2 ? 2 : n_raw,
      appId: a_app ? a_app.id : "",
      skipped: !!s.skipped,
      dismissed: !!s.dismissed,
      tasksDone: !!s.tasksDone || (a_app ? diyAppTasks(t, a_app.id).length > 0 : !1),
      aiDone: !!s.aiDone,
      completedAt: s.completedAt || ""
    };
  }
  function diySaveOnboarding(e, s, a_extra = null, o_strict = !1) {
    if (!e || diyEnt(e).readOnly) return Promise.resolve();
    const i = Object.assign({}, diyObState(e), s);
    "legacy" === i.completedAt && (i.completedAt = "");
    e.onboarding = i;
    a_extra && Object.assign(e, a_extra);
    if (Zs) {
      const t = Object.assign({}, a_extra || {}, { onboarding: i }),
        n_seq = ++diyObSeq,
        l_req = sa.then(() => ge.call("POST", "/diy/profile", t)).then(t => {
          t?.me && n_seq === diyObSeq && Object.assign(e, t.me);
        });
      sa = l_req.catch(() => {});
      return o_strict ? l_req : l_req.catch(t => {
        Ae("进度同步失败：" + t.message, { error: !0 });
      });
    }
    return ea.save(), Promise.resolve();
  }
  function diyMatchCountry(t, e) {
    const s = String(t || "").trim(), a = String(e?.country || "");
    if (!s) return !0;
    if (/英国|UK/i.test(s) && /英国|UK|Britain|England|Scotland/i.test(a)) return !0;
    if (/美国|US/i.test(s) && /美国|US|America/i.test(a)) return !0;
    if (/欧洲|\bEU\b/i.test(s) && /德国|奥地利|法国|意大利|瑞士|欧洲|荷兰|芬兰|Germany|Austria|Netherlands|Finland|^NL$|^FI$|^DE$|^AT$|^CH$|^FR$/i.test(a)) return !0;
    if (/德国|\bDE\b|Germany/i.test(s) && /德国|Germany|^DE$/i.test(a)) return !0;
    if (/奥地利|\bAT\b|Austria/i.test(s) && /奥地利|Austria|^AT$/i.test(a)) return !0;
    if (/法国|意大利|瑞士/i.test(s) && /法国|意大利|瑞士|欧洲|^CH$|^FR$|^IT$/i.test(a)) return !0;
    if (/荷兰|\bNL\b|Netherlands/i.test(s) && /荷兰|Netherlands|^NL$/i.test(a)) return !0;
    if (/芬兰|\bFI\b|Finland/i.test(s) && /芬兰|Finland|^FI$/i.test(a)) return !0;
    if (/加拿大|\bCA\b/i.test(s) && /加拿大|Canada|^CA$/i.test(a)) return !0;
    if (/澳洲|澳大利亚|\bAU\b/i.test(s) && /澳|Australia|^AU$/i.test(a)) return !0;
    if (/新加坡|\bSG\b/i.test(s) && /新加坡|Singapore|^SG$/i.test(a)) return !0;
    if (/香港|\bHK\b/i.test(s) && /香港|Hong Kong|^HK$/i.test(a)) return !0;
    return a && s.includes(a);
  }
  const DIY_SCHOOL_ALIASES = {
    rcm: "英皇 大英皇 皇音 伦敦",
    ram: "英皇 小英皇 皇音 伦敦",
    rncm: "北皇 曼城",
    rcs: "苏皇 格拉斯哥",
    rbc: "伯皇 bcu 伯明翰",
    rwcmd: "威皇 卡迪夫",
    guildhall: "市政厅 gsmd 伦敦",
    trinity: "三一拉班 tl 伦敦",
    leeds: "利兹音乐学院 lcm",
    leedsuni: "利兹大学 利兹大学音乐学院 university of leeds 英国",
    surrey: "萨里大学 tonmeister 录音 英国",
    bristol: "布里斯托大学 布大 电影配乐 英国",
    york: "约克大学 音乐制作 音乐科技 英国",
    artsed: "伦敦艺术教育学院 音乐剧 伦敦 英国",
    uclioe: "ucl ioe 伦敦大学学院 教育学院 伦敦",
    mountview: "蒙特维尤 音乐剧 伦敦 uea",
    rcssd: "皇家中央演讲戏剧学院 central cssd 音乐剧 伦敦",
    goldsmiths: "金史密斯 伦敦大学 伦敦",
    edinburgh: "爱丁堡 里德 reid 苏格兰",
    kcl: "国王学院 伦敦国王学院 king's 伦敦",
    manchester: "曼大 曼彻斯特 novars 曼城",
    unimelb: "墨尔本大学 墨大 墨尔本音乐学院 mcm 澳洲 澳大利亚",
    usyd: "悉尼大学 悉大 悉尼音乐学院 scm 澳洲 澳大利亚",
    mcgill: "麦吉尔 舒立克 schulich 蒙特利尔 加拿大",
    utoronto: "多伦多大学 多大 uoft u of t 加拿大",
    ubc: "不列颠哥伦比亚 英属哥伦比亚 温哥华 加拿大",
    ggs: "格伦古尔德 古尔德 加拿大皇家音乐学院 rcm 多伦多 加拿大",
    yst: "杨秀桃 新加坡国立 nus 新加坡",
    hkapa: "香港演艺学院 演艺学院 港演艺 香港",
    cuhk: "香港中文大学 港中大 沙田 香港",
    hkbu: "香港浸会大学 浸会 港浸大 九龙塘 香港",
    eduhk: "香港教育大学 港教大 教大 大埔 香港",
    cva: "阿姆斯特丹音乐学院 ahk 荷兰 欧洲",
    koncon: "海牙皇家音乐学院 海牙 荷兰 欧洲",
    sibelius: "西贝柳斯 赫尔辛基艺术大学 uniarts 芬兰 欧洲",
    mdw: "维也纳国立音乐与表演艺术大学 维也纳音乐大学 奥地利 欧洲",
    eisler: "柏林汉斯艾斯勒音乐学院 艾斯勒 汉斯艾斯勒 hfm berlin 德国 欧洲",
    berklee: "伯克利 波士顿 bcm",
    berkleevalencia: "伯克利 瓦伦西亚 西班牙",
    juilliard: "茱莉亚 朱莉亚 朱丽亚 纽约",
    nec: "新英格兰 波士顿",
    msm: "曼哈顿 纽约",
    curtis: "柯蒂斯 费城",
    peabody: "皮博迪 霍普金斯 jhu 巴尔的摩",
    eastman: "伊斯特曼 罗切斯特",
    indiana: "印第安纳 雅各布斯 iu jacobs",
    umich: "密歇根 密大 smtd 安娜堡",
    northwestern: "西北大学 bienen 芝加哥",
    nyu: "纽大 纽约大学 steinhardt 斯坦哈特",
    usc: "南加大 南加州 thornton 洛杉矶",
    rice: "莱斯 牧羊人 shepherd 休斯顿",
    cim: "克利夫兰 cleveland",
    colburn: "科尔本 柯本 洛杉矶",
    bard: "巴德 纽约",
    ucla: "加州大学洛杉矶分校 洛杉矶 herb alpert",
    calarts: "加州艺术 瓦伦西亚 洛杉矶",
    purchase: "帕切斯 纽约州立 suny",
    longy: "朗吉 隆基 剑桥 波士顿",
    hartt: "哈特 哈特福德 康州",
    ccpa: "罗斯福 芝加哥",
    tccolumbia: "哥大 哥伦比亚 教育学院 tc teachers college 纽约",
    msu: "密歇根州立 密州大 东兰辛",
    fsu: "佛罗里达州立 佛州立 塔拉哈西",
    vanderbilt: "范德堡 布莱尔 blair 纳什维尔",
    uiuc: "伊利诺伊 香槟 illinois",
    stonybrook: "石溪 纽约州立 suny sbu 纽约",
    cuboulder: "科罗拉多 博尔德 cu boulder 科州",
    umkc: "密苏里堪萨斯城 堪萨斯城 作曲 密苏里",
    umd: "马里兰大学 马大 帕克分校 noi 马里兰",
    depaul: "德保罗 芝加哥 srt 录音",
    uncsa: "北卡艺术学院 北卡罗来纳艺术学院 电影配乐 北卡",
    syracuse: "雪城大学 setnor bandier 音乐商业 纽约",
    umn: "明尼苏达大学 明大 双城 音乐治疗 明尼苏达",
    uwmadison: "威斯康星大学 麦迪逊 wisc mead witter",
    uw: "华盛顿大学 西雅图 华大 washington",
    smu: "南卫理公会大学 梅多斯 meadows 达拉斯 德州",
    uhmoores: "休斯顿大学 摩尔斯 moores 休斯顿 德州",
    asu: "亚利桑那州立大学 凤凰城 坦佩 流行音乐 音乐剧",
    ithaca: "伊萨卡学院 srt 录音 音乐剧 纽约",
    shenandoah: "雪兰多音乐学院 mprt 录音 音乐剧 弗吉尼亚"
  };
  function diyMatchSchoolQ(t, e) {
    const s = String(e || "").trim().toLowerCase();
    if (!s) return !0;
    const a = [t?.id, t?.en, t?.zh, t?.abbr, t?.country, t?.city_zh, t?.city_en, DIY_SCHOOL_ALIASES[t?.id] || ""].filter(Boolean).join(" ").toLowerCase();
    return s.split(/\s+/).every(t => a.includes(t));
  }
  function diySchoolNotOfferedReason(t, e, s) {
    if ("function" == typeof fqSchoolNotOfferedReason) return fqSchoolNotOfferedReason(t, e, s);
    const a = "string" == typeof t ? dt(t) : t;
    if (!a || !s) return "";
    const i = String(e || "PG").toUpperCase();
    if (Array.isArray(a.offers?.[i]) && a.offers[i].includes(s)) return "";
    if (Array.isArray(a.related?.[i]) && a.related[i].includes(s)) return "";
    if (Array.isArray(a.pending?.[i]) && a.pending[i].includes(s)) return "";
    const d = a.notOffered || {},
      n = Object.keys(d).find(t => {
        const [e, a] = String(t).split(":");
        return ("ALL" === e || e === i) && (a === s || Boolean(a && "@" === a[0] && "function" == typeof ct && ct([a], s)));
      });
    return n ? String(d[n] || "该校本学位层次未开设该专业方向") : Array.isArray(a.none?.[i]) && a.none[i].includes(s) || Array.isArray(a.offers?.[i]) && a.offers[i].length ? "该校本学位层次未开设该专业方向" : "";
  }
  function diyDetectSchoolChannels(t, e = "") {
    if ("function" == typeof fqDetectSchoolChannels) return fqDetectSchoolChannels(t, e);
    const s = "string" == typeof t ? dt(t) : t,
      a = String(e || "").toUpperCase(),
      i = String(s?.system || ""),
      d = i.replace(/(?:非|不走|不通过|不接受|不使用|无需|not\s+(?:on|via|using)|non[-\s]*)\s*(?:ucas(?:\s*conservatoires|\s*undergraduate)?|common\s*app(?:lication)?|acceptd|slideroom|embark|decision\s*desk)/gi, " ");
    let n = /ucas\s*conserv/i.test(d) ? "ucas_conservatoires" : /ucas/i.test(d) ? "ucas_ug" : /common\s*app/i.test(d) ? "common_app" : "school_portal";
    "PG" === a && ("ucas_ug" === n || "common_app" === n) && (n = "school_portal");
    const o = [];
    for (const [t, e, s] of [["acceptd", /acceptd/i, "Acceptd"], ["slideroom", /slideroom/i, "SlideRoom"], ["embark", /embark/i, "Embark"], ["decision_desk", /decision\s*desk/i, "DecisionDesk"]]) e.test(d) && o.push({ platform: t, label: s, url: "" });
    const l = "undefined" != typeof C && C[n]?.shared ? C[n].label : i || (s?.en ? `${s.en} 网申系统` : "学校自有申请系统");
    return { primaryPlatform: n, primaryName: l, isShared: !!("undefined" != typeof C && C[n]?.shared), mediaPortals: o };
  }
  function diyMajorTaskProfile(t, e = [], s = null, a = "") {
    if ("function" == typeof fqMajorTaskProfile) return fqMajorTaskProfile(t, e, s, a);
    const i = String(t || ""),
      d = ["musicbiz", "musicology", "musiced"].includes(i) ? "academic" : ["composition", "filmscoring", "songwriting", "production", "musictech"].includes(i) ? "portfolio" : "performance",
      n = Array.isArray(e) ? e : [],
      o = n.filter(t => "audition" === t.cat || "portfolio" === t.cat),
      l = o.filter(t => "audition" === t.cat),
      r = l.map(t => [t.zh, t.en, ...(t.stages || []).map(t => `${t.t || ""} ${t.zh || ""} ${t.en || ""}`)].join(" ")).join(" "),
      c = o.flatMap(t => (t.stages || []).flatMap(t => Array.isArray(t.k) ? t.k : t.k ? [t.k] : [])),
      u = o.length > 0 && o.every(t => "portfolio" !== t.cat && /不考试|无需试音|不设试音|无试音|免试音|不设专业考试|no\s+audition/i.test(`${t.zh || ""} ${t.en || ""}`)),
      p = l.length > 0 && l.every(t => /免预审|无预审|无需预审|不设预审|no\s+pre-?screen/i.test(`${t.zh || ""} ${t.en || ""}`)),
      m = s && "function" == typeof mt ? mt({ schoolId: "string" == typeof s ? s : s.id, level: a, majorId: i }) : [],
      v = m.some(t => t.d && (Array.isArray(t.k) ? t.k : t.k ? [t.k] : []).some(t => "pre" === t || "rec" === t)),
      h = c.some(t => "pre" === t || "rec" === t),
      b = !p && /预审|初筛|初试录像|录像初筛|(?:提交|上传).{0,10}(?:录像|视频)|pre-?screen|recorded\s+audition|video\s+audition/i.test(r),
      g = "portfolio" === d || n.some(t => "portfolio" === t.cat),
      f = !u && ("performance" === d || "musiced" === i && /曲目|演奏|演唱|repertoire|audition/i.test(r)),
      k = !u && !p && "academic" !== d && "portfolio" !== d && (o.length ? h || b || v : "performance" === d),
      w = c.some(t => "int" === t || "interview" === t) || /面试|interview|kira|口试/i.test(r);
    return { kind: d, noAudition: u, hasPortfolio: g, needsRepertoire: f, hasPrescreenVideo: k, hasLiveOrOnline: !u, hasInterview: w };
  }
  function diyRecommendSchools(t, e = "") {
    const s = t?.level || "PG",
      a_mj = t?.majorId || "piano",
      i_mjName = ot(a_mj),
      defPref = DIY_DEFAULT_MAJOR_SCHOOLS[a_mj] || [],
      d_custom = ea.cfg?.majorSchools?.[a_mj],
      isCustomPref = Array.isArray(d_custom) && d_custom.length > 0 && d_custom.join(",") !== defPref.join(","),
      n_pref = Array.isArray(d_custom) && d_custom.length ? d_custom : defPref,
      l_rec = [],
      r_oth = [];
    for (const o of ca()) {
      if (!diyMatchSchoolQ(o, e)) continue;
      const c_off = o.offers?.[s],
        u_rel = o.related?.[s],
        p_notReason = diySchoolNotOfferedReason(o, s, a_mj),
        m_idx = n_pref.indexOf(o.id),
        v_direct = !p_notReason && (!Array.isArray(c_off) || c_off.includes(a_mj)),
        h_related = Array.isArray(u_rel) && u_rel.includes(a_mj),
        b_notOff = Boolean(p_notReason || (Array.isArray(c_off) && !v_direct && !h_related)) && !(isCustomPref && d_custom.includes(o.id) && !p_notReason),
        g_cty = diyMatchCountry(t?.countries, o);
      let k = (g_cty ? 100 : 0) + (ua.school(t, o.id) ? 35 : 0) - (o.order || 0);
      m_idx >= 0 && (k += Math.max(20, 85 - 6 * m_idx)), v_direct ? k += 25 : h_related && (k += 10);
      const y_tag = m_idx >= 0 && m_idx < 4 && (v_direct || h_related) ? `★ ${i_mjName}热门` : v_direct && g_cty ? "专业匹配" : h_related ? "相近方向" : "";
      !b_notOff && (v_direct || h_related || (isCustomPref && m_idx >= 0)) ? l_rec.push({ school: o, score: k, tag: y_tag }) : r_oth.push({ school: o, score: k, tag: b_notOff ? `本层次未设${i_mjName}` : "" });
    }
    return l_rec.sort((t, e) => e.score - t.score), r_oth.sort((t, e) => e.score - t.score), { recommended: l_rec, otherSchools: r_oth };
  }
  function diyBuildObPitfalls(t, e) {
    const s = e?.schoolId ? dt(e.schoolId) : null,
      a_sys = e?.system || s?.system || "",
      effLevel = e?.level || t?.level || "PG",
      effMajor = e?.majorId || t?.majorId || "piano",
      dl = diyOfficialDeadlines(t, e),
      parts = diyPartsOf(t, e),
      mainPart = parts[0] || null,
      sharedSubId = mainPart?.shared && mainPart?.submissionId ? mainPart.submissionId : "",
      sharedLabel = sharedSubId ? mainPart.platformName : "",
      d = diyLangCheck(t, e),
      ch = diyDetectSchoolChannels(s || { system: a_sys }, effLevel),
      prof = diyMajorTaskProfile(effMajor, "function" == typeof fa ? fa(t, e) : [], s, effLevel),
      mediaLab = ch.mediaPortals?.[0]?.label || "预审/作品集端口",
      o = [];
    if ("ucas_conservatoires" === ch.primaryPlatform) {
      o.push({
        badge: "双截止日提醒",
        title: "英国音乐学院 UCAS 主网申与预审作品/录像往往分两次截止",
        desc: `${e?.name || "该院校"} 需先在 UCAS Conservatoires 提交主网申报名，再于 ${mediaLab} 上传预审视频或作品集，请分别按对应官网截止日安排。`,
        task: `确认 ${e?.name || "本校"} UCAS 主网申与预审提交两个官网截止日`,
        due: dl.mainDate,
        appId: e?.id || "",
        submissionId: "",
        semanticKey: e?.id ? `app:${e.id}:reqcheck` : ""
      });
    } else if ("ucas_ug" === ch.primaryPlatform) {
      o.push({
        badge: "本科网申提醒",
        title: "英国综合大学本科走 UCAS Undergraduate，留意学院补充材料要求",
        desc: `${e?.name || "该大学"} 本科主网申统一经 UCAS Undergraduate 递交，部分音乐系会在递交后另行邮件通知提交作品集或试音录像。`,
        task: `核对 ${e?.name || "本校"} UCAS 本科主截止与音乐系补充材料要求`,
        due: dl.mainDate,
        appId: e?.id || "",
        submissionId: "",
        semanticKey: e?.id ? `app:${e.id}:reqcheck` : ""
      });
    } else if ("common_app" === ch.primaryPlatform) {
      o.push({
        badge: "双系统提醒",
        title: "美国综合大学本科需同时完成 Common App 与音乐学院补充系统",
        desc: `${e?.name || "该校"} 本科通常须同时递交大学主申请（Common App）与音乐学院专业端口（如 ${mediaLab} 或学院附表），两边任一遗漏都会影响审理。`,
        task: `核对 ${e?.name || "本校"} Common App 与音乐学院专业端口两个官网截止日`,
        due: dl.mainDate,
        appId: e?.id || "",
        submissionId: "",
        semanticKey: e?.id ? `app:${e.id}:reqcheck` : ""
      });
    } else {
      o.push({
        badge: "多入口提醒",
        title: "留意学校独立网申、专业作品/预审与奖学金的各自官网截止日",
        desc: `${e?.name || "独立网申院校"} 采用学校自有申请系统${ch.mediaPortals?.length ? `（另含 ${mediaLab}）` : ""}，网申主表、专业材料与奖学金申报常有不同截止要求，提交前请逐项对照。`,
        task: `核对 ${e?.name || "本校"} 官网主网申与专业材料/奖学金截止日`,
        due: dl.mainDate,
        appId: e?.id || "",
        submissionId: "",
        semanticKey: e?.id ? `app:${e.id}:reqcheck` : ""
      });
    }
    if ("portfolio" === prof.kind) {
      o.push({
        badge: "作品集规范",
        title: "核对作品集曲数/工程格式、总谱音频与创作阐述要求",
        desc: "作曲、影视配乐、唱作与音乐制作方向对作品数量、乐谱 PDF / DAW 工程导轨及创作阐述（Artist Statement）格式要求严格，提交前请逐条对照官方细则。",
        task: `整理 ${e?.name || "本校"} 作品集乐谱/音频与创作阐述`,
        due: dl.mediaDate,
        appId: e?.id || "",
        submissionId: "",
        semanticKey: e?.id ? `app:${e.id}:portfolio` : ""
      });
    } else if ("academic" === prof.kind || prof.noAudition) {
      o.push({
        badge: "专业材料与面试",
        title: "核对学术写作样本、教学/行业案例或线上面试要求",
        desc: "音乐商业、音乐学与教育类方向侧重英文写作样本（Writing Sample）、项目经历陈述或线上面试问答，无需照搬器乐独奏背谱流程。",
        task: `准备 ${e?.name || "本校"} 专业附加材料（写作样本/经历）与面试准备`,
        due: dl.mainDate,
        appId: e?.id || "",
        submissionId: "",
        semanticKey: e?.id ? `app:${e.id}:portfolio` : ""
      });
    } else if (!prof.hasPrescreenVideo) {
      o.push({
        badge: "面试考核规范",
        title: "核对现场 / 线上面试自选曲目时长、伴奏与视奏听音环节",
        desc: "免预审直通面试的院校通常在现场或线上考核自选曲目、视奏、听音辨识与英文问答，请按官方时长与伴奏规定提前排练。",
        task: `敲定 ${e?.name || "本校"} 面试曲目单`,
        due: dl.mediaDate,
        appId: e?.id || "",
        submissionId: "",
        semanticKey: e?.id ? `app:${e.id}:rep` : ""
      });
    } else {
      o.push({
        badge: "曲目规范",
        title: /英国/.test(t.countries || "") && /美国/.test(t.countries || "") ? "英美混申预审曲目单不可直接照搬复用" : "预审与终审曲目须核对风格/时期覆盖、时长与录制规范",
        desc: "各音乐学院对时期覆盖、禁选曲号、伴奏形式及单曲一镜到底（Unedited single take）要求不同，录制前请对照官方条款。",
        task: `敲定 ${e?.name || "本校"} 预审与面试曲目单`,
        due: dl.mediaDate,
        appId: e?.id || "",
        submissionId: "",
        semanticKey: e?.id ? `app:${e.id}:rep` : ""
      });
    }
    o.push("gap" === d.status ? {
      badge: "语言分差",
      title: d.text,
      desc: "专业面试通过后若语言未达直录或语言班分数线，仍可能影响正式录取，请留意最晚补交语言成绩期限。",
      task: "核对语言直录要求并规划考试/送分时间",
      due: dl.docDate,
      appId: "",
      submissionId: "",
      semanticKey: `stu:${t.id}:lang`
    } : {
      badge: "推荐信通道",
      title: "区分共用网申通道与独立院校网推邮件",
      desc: "UCAS / Common App 等共用平台一次提交覆盖同平台志愿，而独立网申院校每申一所都会单独给推荐老师发送上传链接。",
      task: sharedSubId ? `联系推荐老师确认 ${sharedLabel} 推荐信提交` : `联系推荐老师确认 ${e?.name || "本校"} 推荐信上传方式`,
      due: dl.mainDate,
      appId: sharedSubId ? "" : (e?.id || ""),
      submissionId: sharedSubId,
      semanticKey: sharedSubId ? `sub:${sharedSubId}:ref` : (e?.id ? `app:${e.id}:ref` : "")
    });
    return o;
  }
  function $a(t) {
    return t ? (t.name || t.schoolName || "") + (t.program ? " · " + t.program : "") : "通用事项";
  }
  function diyAppTasks(t, e) {
    const app = ea.of("apps", t.id).find(x => x.id === e),
      subIds = new Set((app?.parts || []).map(p => p.submissionId).filter(Boolean));
    return ea.of("tasks", t.id).filter(tk => (tk.appId || tk.applicationId || "") === e || (!tk.appId && !tk.applicationId && tk.submissionId && subIds.has(tk.submissionId)));
  }
  const diySafeDate = t => /^\d{4}-\d{2}-\d{2}/.test(String(t || "")) ? String(t).slice(0, 10) : "";
  function diyTaskDue(t) {
    return diySafeDate(t?.due || t?.dueDate);
  }
  function diyPartsOf(t, e) {
    const s = ea.of("submissions", t.id);
    if (Array.isArray(e.parts) && e.parts.length) return e.parts.map((t, a) => {
      const i = t.submissionId ? s.find(e => e.id === t.submissionId) || null : null;
      return {
        id: t.id || "part-" + (a + 1),
        label: t.label || "主申请",
        submissionId: t.submissionId || "",
        sub: i,
        platformName: i ? C[i.platform]?.label || i.name || i.platform : t.platformName || e.system || "学校自有申请系统",
        shared: !!(i && C[i.platform]?.shared),
        status: i?.status || t.status || ((e.stage || 0) >= 2 ? "submitted" : "not_started"),
        deadline: {
          date: diySafeDate(t.deadline?.date ?? (0 === a ? e.deadline || "" : "")),
          verified: !!(t.deadline?.verified ?? (0 === a && e.deadlineVerified)),
          note: t.deadline?.note || ""
        }
      };
    });
    if (e.system || e.deadline) return [{
      id: "part-legacy",
      label: "主申请",
      submissionId: "",
      sub: null,
      platformName: e.system || "未指定平台",
      shared: diyDetectSchoolChannels({ system: e.system || "" }, e.level || t?.level).isShared,
      status: (e.stage || 0) >= 2 ? "submitted" : "not_started",
      deadline: { date: diySafeDate(e.deadline), verified: !!e.deadlineVerified, note: "" },
      legacy: !0
    }];
    return [];
  }
  function diyPrimaryDeadline(t, e) {
    const s = diyPartsOf(t, e).filter(t => t.deadline?.date);
    if (!s.length) return { date: e.deadline || "", verified: !!e.deadlineVerified };
    const a = s.filter(t => !["submitted", "received"].includes(t.status)).sort((t, e) => $(t.deadline.date, e.deadline.date))[0] || s.sort((t, e) => $(t.deadline.date, e.deadline.date))[0];
    return a.deadline;
  }
  function diyTargetsOf(t) {
    const e = ea.of("apps", t.id),
      s = ea.of("submissions", t.id),
      a = [],
      i = new Set();
    for (const d of e) {
      const e = diyPartsOf(t, d);
      if (!e.length) {
        const t = "app:" + d.id;
        i.has(t) || (i.add(t), a.push({ key: t, label: d.name, sub: d.system || "独立院校" }));
        continue;
      }
      for (const t of e) {
        if (t.sub && C[t.sub.platform]?.shared) {
          const e = "sub:" + t.sub.id;
          i.has(e) || (i.add(e), a.push({ key: e, label: C[t.sub.platform].label, sub: "共用平台提交" }));
        } else if (t.shared && !t.sub) {
          const e = "plat:" + t.platformName.toLowerCase();
          i.has(e) || (i.add(e), a.push({ key: e, label: t.platformName, sub: "共用平台提交" }));
        } else {
          const t = "app:" + d.id;
          i.has(t) || (i.add(t), a.push({ key: t, label: d.name, sub: d.program || "独立投递" }));
        }
      }
    }
    for (const t of s) if (C[t.platform]?.shared && !i.has("sub:" + t.id)) i.add("sub:" + t.id), a.push({ key: "sub:" + t.id, label: C[t.platform].label, sub: "共用平台" });
    return a;
  }
  function diyParseIelts(t) {
    const e = String(t || "");
    let s = e.match(/(?:ielts|雅思)[^0-9]*([0-9](?:\.[05])?)(?:[^0-9]+([0-9](?:\.[05])?))?/i);
    if (!s && /^\s*([4-9]\.[05])(?:\s*[（(,/]\s*([4-9]\.[05]))?/.test(e)) s = e.match(/^\s*([4-9]\.[05])(?:\s*[（(,/]\s*([4-9]\.[05]))?/);
    return s ? { o: parseFloat(s[1]), m: s[2] ? parseFloat(s[2]) : null } : null;
  }
  function diyLangOptsOf(t, e) {
    const prog = String(e?.program || "").toLowerCase(),
      niche = /artist\s*diploma|opera|博士|\bdma\b|\bphd\b/i,
      rows = fa(t, e).filter(t => "english" === t.cat && (t.ielts || []).length).flatMap(s => s.ielts.filter(s => !s.mj || ct(s.mj, e.majorId || t.majorId)).map(t => ({
        o: t.o,
        m: t.m,
        label: t.p
      })));
    if (rows.length <= 1) return rows;
    return rows.slice().sort((t, e) => {
      const a = prog && String(t.label || "").toLowerCase().includes(prog) ? 2 : !niche.test(t.label || "") || niche.test(prog) ? 1 : 0,
        i = prog && String(e.label || "").toLowerCase().includes(prog) ? 2 : !niche.test(e.label || "") || niche.test(prog) ? 1 : 0;
      return i - a;
    });
  }
  function diyLangCheck(t, e, s) {
    const a = s || e?.reqConfirmed?.lang || diyLangOptsOf(t, e)[0] || null;
    if (!a) return { status: "info", text: t.lang ? `已登记 ${t.lang}（请对照院校语言条款原文）` : "尚未登记语言成绩（可在「我的档案」填写）" };
    if (!t.lang) return { status: "warn", text: `目标档位 ${a.label}（IELTS ${a.o} / 单项 ${a.m}），尚未登记语言成绩` };
    const i = diyParseIelts(t.lang);
    if (!i) return { status: "info", text: `已登记「${t.lang}」· 目标 ${a.label}（IELTS ${a.o} / 单项 ${a.m}）` };
    const d = parseFloat(a.o),
      n = parseFloat(a.m);
    if (Number.isFinite(d) && i.o < d) return { status: "gap", text: `语言未达标：当前 IELTS ${i.o}，低于「${a.label}」总分要求 ${a.o}` };
    if (Number.isFinite(n) && null !== i.m && i.m < n) return { status: "gap", text: `语言单项未达标：当前最低单项 ${i.m}，低于「${a.label}」单项要求 ${a.m}` };
    return { status: "ok", text: `IELTS ${i.o}${null !== i.m ? `（单项 ${i.m}）` : ""} 满足「${a.label}」要求（${a.o} / ${a.m}）` };
  }
  function fa(t, e) {
    return e && e.schoolId && ua.school(t, e.schoolId) ? pt({
      schoolId: e.schoolId,
      level: e.level || t.level,
      majorId: e.majorId || t.majorId
    }) : [];
  }
  function ga(t) {
    const e = [],
      s = ea.of("apps", t.id),
      a = ea.of("tasks", t.id).filter(t => !["done", "na"].includes(t.status));
    for (const i of a) {
      const a = diyTaskDue(i);
      a && u(a) < 0 && e.push({
        level: "err",
        cert: "sure",
        text: `任务已逾期：${i.title}`,
        meta: diyTaskScopeLabel(t, i) + " · " + p(a),
        href: "#/tasks"
      });
    }
    for (const a of s) {
      const s = diyPartsOf(t, a),
        i = diyPrimaryDeadline(t, a),
        d = u(i.date),
        n = s.length ? s.every(t => ["submitted", "received"].includes(t.status)) : (a.stage || 0) >= 2;
      if (i.date) {
        if (!n && d < 0) e.push({
          level: "err",
          cert: "sure",
          text: `${a.name} 官网截止日期已过，尚未提交`,
          meta: "官网截止 " + p(i.date),
          href: "#/app/" + a.id
        });
        else if (!n && d <= 30) e.push({
          level: "warn",
          cert: "sure",
          text: `距 ${a.name} 官网截止还有 ${d} 天，尚未提交`,
          meta: "官网截止 " + p(i.date),
          href: "#/app/" + a.id
        });
      } else e.push({
        level: "info",
        cert: "check",
        text: `${a.name} 待补充截止日期`,
        meta: "在院校概览填写截止日期",
        href: "#/app/" + a.id
      });
      if (ua.school(t, a.schoolId)) {
        const s = diyLangCheck(t, a);
        "gap" === s.status && e.push({
          level: "warn",
          cert: "sure",
          text: `${a.name} ${s.text}`,
          meta: "语言分差提醒",
          href: `#/app/${a.id}/requirements`
        });
      }
    }
    !t.lang && s.length && e.push({
      level: "info",
      cert: "check",
      text: "尚未登记语言成绩",
      meta: "在「我的档案」填写后自动比对直录线",
      href: "#/profile"
    });
    const i = { err: 0, warn: 1, info: 2 };
    return e.sort((t, e) => i[t.level] - i[e.level]);
  }
  const ya = t => `<div class="item click" data-act="go" data-href="${a(t.href)}"><div class="mark ${"info" === t.level ? "" : t.level}">${I("err" === t.level ? "alert" : "warn" === t.level ? "clock" : "flag")}</div><div class="main"><div class="title"><span class="pill ${"sure" === t.cert ? "err" === t.level ? "err" : "warn" : "plain"}" style="margin-right:6px">${"sure" === t.cert ? "重点提醒" : "提醒"}</span>${a(t.text)}</div><div class="meta">${a(t.meta)}</div></div></div>`;
  function diyTopBanner(t, e) {
    return e.readOnly ? `<div class="diy-banner ro diy-noprint"><div><b>会员已到期（${p(e.expiresAt)}）</b> · <span class="small">档案记录完整保留可查阅与导出，续期或兑换即可恢复编辑。</span></div><div class="row" style="gap:8px"><button class="btn sm" data-act="diy-export">${I("download")} 导出备份</button><button class="btn sm" data-act="go" data-href="#/report">进度汇报单</button><button class="btn sm primary" data-act="go" data-href="#/membership">续期恢复编辑</button></div></div>` : e.renewingWindow ? `<div class="diy-banner renew diy-noprint"><div><b>会员到期提醒</b> · ${diyPlanMeta(e).name} 剩 <b>${e.daysLeft}</b> 天（${p(e.expiresAt)} 到期）</div><div class="row" style="gap:8px"><button class="btn sm" data-act="diy-export">${I("download")} 导出备份</button><button class="btn sm primary" data-act="go" data-href="#/membership">顺延 +365 天</button></div></div>` : "";
  }
  function diyClauseEnBox(t) {
    const e = [t.en, ...(t.stages || []).map(t => t.en ? `[${t.t || rt(t.k)}] ${t.en}` : "")].filter(Boolean).join("\n\n").trim();
    return e ? `<details class="diy-en-box"><summary>查看学校官网英文原文</summary><pre>${a(e)}</pre></details>` : "";
  }
  function diyAppPage(t, e, s = "overview") {
    const d = ea.d.apps.find(s => s.id === e && s.acct === t.id);
    if (!d) return Me("找不到该申请记录");
    const n = diyEnt(t),
      upHint = diyNextQuotaHint(n),
      o = !n.readOnly,
      l = ua.school(t, d.schoolId),
      r = d.schoolId ? dt(d.schoolId) : null,
      c = r || ca().find(t => t.en === d.name || t.zh === d.name) || null,
      w_parts = diyPartsOf(t, d),
      g = diyPrimaryDeadline(t, d),
      k = diyAppTasks(t, d.id).sort((t, e) => $(diyTaskDue(t), diyTaskDue(e))),
      w_rounds = ea.of("rounds", t.id).filter(t => t.applicationId === d.id),
      w_reps = ea.of("repertoire", t.id).filter(t => (t.applicationIds || []).includes(d.id)),
      w_tabs = [
        ["overview", "申请概览"],
        ["requirements", "院校要求", l ? d.reqConfirmed ? { n: "✓", ok: !0 } : { n: "!", hot: !0 } : null],
        ["audition", "考试与曲目", w_rounds.length + w_reps.length || (n.hasRepertoire ? null : "🔒")],
        ["files", "文书与材料"]
      ],
      curTab = w_tabs.some(t => t[0] === s) ? s : "overview";
    let body = "";
    if ("requirements" === curTab) {
      if (l && diyNeedSchoolLoad(t, d.schoolId)) {
        diyLoadSchool(d.schoolId);
        body = `<div class="panel-body">${Me("正在读取该校官方招生要求…")}</div>`;
      } else if (l && r) {
        const e = fa(t, d),
          s = mt({ schoolId: d.schoolId, level: d.level || t.level, majorId: d.majorId || t.majorId }),
          i = d.reqConfirmed,
          u = new Set(i?.ids ? i.ids : e.map(t => t.id)),
          v = diyLangOptsOf(t, d),
          b = i?.lang,
          $ = diyWatermarks.get(d.schoolId) || diyMaskPhone(t);
        body = `<form class="panel-body stack" id="diyReqForm" data-id="${a(d.id)}">
          ${i ? `<div class="notice ok">${I("check")}<div><strong>✓ 已核对本校招生要求（${a(p(i.at))}）</strong>可随时调整勾选的适用条款并补充准备事项。</div></div>` : `<div class="notice">${I("alert")}<div><strong>勾选适用你本申请方向的招生要求</strong>确认后可按学校要求补充准备事项。</div></div>`}
          ${fqPortalCardsHtml(r, d.level || t.level)}
          <div class="card"><div class="row between"><b class="small" style="color:var(--accent)">院校招生概览</b><div class="row" style="gap:8px"><span class="diy-wm">查阅编号：${a($)}</span>${S(r.web) ? `<a class="btn sm" href="${a(S(r.web))}" target="_blank" rel="noopener noreferrer">学校官网 ${I("external")}</a>` : ""}</div></div>
            <div class="kv-grid mt8"><div class="kv"><div class="k">常规申请通道</div><div class="v">${a(r.system || "—")}</div></div><div class="kv"><div class="k">面试与考点说明</div><div class="v">${a(r.china || "以学校官网通知为准")}</div></div><div class="kv"><div class="k">教研核实批次</div><div class="v">${a(r.verified || "—")} · ${a(r.cycle || "")}</div></div></div></div>
          <div class="card"><b class="small" style="color:var(--accent)">官网截止日期</b>
            <div class="stack tight mt8">${s.map(t => `<div class="row" style="flex-wrap:wrap;gap:8px"><b class="${h(t.d)}">${t.d ? p(t.d) : "待官网公布"}</b><span class="small muted">${a(t.p || "主申请截止")}</span>${o && t.d ? (w_parts.length ? w_parts : [{ id: "primary", label: "主申请", platformName: d.system || r.system || "主申请" }]).map(e => {
              const adopted = e.deadline?.date === t.d;
              return `<button type="button" class="btn sm ${adopted ? "ok-done" : ""}" data-act="diy-deadline-adopt" data-id="${a(d.id)}" data-part="${a(e.id)}" data-date="${a(t.d)}">${adopted ? `✓ 已设为「${a(e.label)}」截止` : `设为「${a(e.label)}」截止`}</button>`;
            }).join("") : ""}</div>`).join("") || '<span class="small muted2">库内暂无固定截止日，可在「申请概览」按学校官网通知填写。</span>'}
            <div class="tiny muted2">当前提交通道：${w_parts.map(t => `${a(t.label)}（${a(t.platformName)}）：${t.deadline?.date ? p(t.deadline.date) : "待填写"}`).join("；") || "尚未设置提交通道"}</div></div></div>
          ${v.length ? `<div class="card"><b class="small" style="color:var(--accent)">语言成绩直录线比对</b>
            <div class="stack tight mt8">${v.map((t, e) => `<label class="row small"><input type="radio" name="lang" value="${e}" style="accent-color:#059669" ${(b ? b.label === t.label : 0 === e) ? "checked" : ""} ${o ? "" : "disabled"}> <b>${a(t.label)}</b> · IELTS 总分 ${a(t.o)} / 单项 ${a(t.m)}</label>`).join("")}</div>
            ${(() => { const e = diyLangCheck(t, d, b || v[0]); return `<div class="gap ${"ok" === e.status ? "ok" : "gap" === e.status ? "err" : "warn"}">${"ok" === e.status ? "✓ " : ""}${a(e.text)}</div>`; })()}</div>` : `<div class="card"><b class="small" style="color:var(--accent)">语言要求说明</b><div class="small muted mt8">该院校/专业未设单一固定雅思分数线，请对照下方语言要求详情。</div></div>`}
          <div class="stack tight"><div class="row between"><b class="small" style="color:var(--accent)">专业要求详情（${e.length} 项）</b><button type="button" class="btn sm" data-act="diy-ai-open" data-app="${a(d.id)}" data-prompt="${a(`请结合 ${d.name} (${d.program || ot(t.majorId)}) 的官方招生要求，帮我梳理容易遗漏的曲目、申请通道和截止注意事项。`)}">✨ AI 梳理重点</button></div>
            ${e.map(t => `<div class="req ${u.has(t.id) ? "" : "off"}"><div class="req-head">${o ? `<input type="checkbox" style="accent-color:#059669" name="ids" value="${a(t.id)}" ${u.has(t.id) ? "checked" : ""}>` : ""}<div style="flex:1;min-width:0">
              <div class="row" style="flex-wrap:wrap;gap:6px"><span class="pill info plain">${a(lt(t.cat))}</span><b class="small">${a(t.prog || "")}</b><span class="tiny muted2">核实于 ${a(t.verified || "—")}</span></div>
              ${t.zh ? y(t.zh) : ""}
              ${(t.stages || []).map(t => `<div class="stage-box"><b>${a(t.t || rt(t.k))}</b>${y(t.zh)}</div>`).join("")}
              ${diyClauseEnBox(t)}
              ${(t.src || []).filter(t => S(t)).length ? `<div class="row mt8" style="flex-wrap:wrap;gap:6px">${t.src.filter(t => S(t)).map((e, s) => `<a class="btn sm" href="${a(S(e))}" target="_blank" rel="noopener">官网页面${t.src.length > 1 ? " " + (s + 1) : ""} ${I("external")}</a>`).join("")}</div>` : ""}
            </div></div></div>`).join("") || Me("名校库暂无与你当前层次/专业完全一致的细分记录", "可在「我的档案」调整申请层次或专业方向后再查看。")}</div>
          ${o ? `<div class="row" style="flex-wrap:wrap;gap:10px"><button type="button" class="btn ${i ? "ok-done" : "primary"}" data-act="diy-req-confirm" data-id="${a(d.id)}">${I("check")} ${i ? "✓ 已确认要求 · 补充准备任务" : "确认适用要求并生成准备清单"}</button></div>` : ""}
          <input type="hidden" id="diyLangOpts" value="${a(JSON.stringify(v))}">
        </form>`;
      } else if (c && !l) {
        const e = n.unlockedSchoolIds.length,
          s = !n.readOnly && !n.allSchools && e < n.schoolQuota,
          blurTxt = typeof fqReqLockedBlurCopy === "function" ? fqReqLockedBlurCopy(d.majorId || t.majorId) : "预审曲目时期与时长要求、背谱规定及录像机位说明……";
        body = `<div class="panel-body stack"><div class="diy-cover"><div class="diy-blur diy-req" style="padding:12px"><h4>预审与现场面试要求（中英双语核实）</h4><div>${a(blurTxt)}</div><h4>多通道网申与作品集截止</h4><div>主网申平台与 Acceptd / 学院作品集端口分别截止，推荐信网推链接……</div><h4>语言直录线与最晚补交节点</h4><div>各学位层次总分、单项要求及面试通过后补交语言成绩最后期限……</div></div><div class="diy-cover-msg"><div><span class="diy-badge">全球音乐学院要求库已收录</span><h4 style="margin:6px 0 4px;color:var(--accent);font-size:15px">解锁「${a(c.en)}」官方完整要求</h4><div class="small muted">${s ? `当前档位可自选解锁 ${n.schoolQuota} 所目标音乐学院（已用 ${e} / ${n.schoolQuota} 所）` : n.readOnly ? "会员已到期，目前保留查看已解锁院校；续期后可继续解锁" : `当前档位的 ${n.schoolQuota} 所名额已用满；${upHint.desc}`}</div><div class="row mt8" style="justify-content:center;gap:8px;flex-wrap:wrap">${s ? `<button class="btn sm primary" data-act="diy-unlock-school" data-school="${a(c.id)}" data-app="${a(d.id)}">解锁本校（剩 ${n.schoolQuota - e} 所）</button>` : `<button class="btn sm primary" data-act="diy-paywall" data-key="library_quota" data-tier="${a(upHint.tier)}" data-ref="${a(c.id)}">${a(upHint.btn)}</button>`}</div></div></div></div></div>`;
      } else {
        body = `<div class="panel-body stack">
          <form class="card stack tight" id="diyCustomReqForm" data-id="${a(d.id)}">
            <b class="small" style="color:var(--accent)">学校官网要求链接与摘录笔记</b>
            <div class="form-grid mt8">${Le("customReqUrl", "学校官网招生要求链接", d.customReqUrl || "", "url", { full: !0, placeholder: "https://..." })}${Le("customReqNote", "要求摘录 / 曲目与材料备注（最多 4000 字）", d.customReqNote || "", "textarea", { full: !0, rows: 7, placeholder: "粘贴学校官网对预审视频曲目、推荐信数量、面试时间或作品集格式的说明…" })}</div>
            ${o ? `<div class="row mt8" style="flex-wrap:wrap;gap:8px"><button class="btn primary" type="submit">${I("check")} 保存笔记</button><button class="btn" type="button" data-act="diy-ai-paste" data-app="${a(d.id)}">粘贴官网英文转任务</button><button class="btn" type="button" data-act="diy-req-plan" data-id="${a(d.id)}">生成准备任务</button></div>` : ""}
          </form>
        </div>`;
      }
    } else if ("audition" === curTab) {
      if (!n.hasRepertoire && !w_rounds.length && !w_reps.length) {
        body = `<div class="panel-body"><div class="diy-cover" style="min-height:310px"><div class="diy-blur stack tight" style="padding:10px">
          <div class="row between small"><b>跨校预审/终审曲目复用统筹表（共 5 首 · 合计 42'15"）</b><span class="pill err">对照目标校要求：还缺 1 首现当代作品（Post-1950），建议预审录制前补齐</span></div>
          <div class="card" style="padding:10px 12px"><b>J.S. Bach</b> · Prelude &amp; Fugue in B-flat minor, BWV 867（巴洛克 · 6'30"） · <span style="color:#065F46;font-weight:700">✓ 已背谱 · 同时复用 RCM / RAM / Juilliard / NEC</span></div>
          <div class="card" style="padding:10px 12px"><b>L.v. Beethoven</b> · Sonata No.23 in F minor, Op.57 "Appassionata"（古典全乐章 · 23'00"） · <span style="color:#065F46;font-weight:700">✓ 已录制 · 符合曲号要求</span></div>
          <div class="card" style="padding:10px 12px"><b>F. Chopin</b> · Etude in C-sharp minor, Op.10 No.4（浪漫派练习曲 · 2'15"） · <span style="color:var(--focus);font-weight:700">打磨中 · 预审+终审</span></div>
          <div class="card" style="padding:10px 12px"><b>预审录像（Acceptd）</b> · 2026-12-01 截止 · <b>现场终审（London / New York / Boston）</b> · 2027-02 等待邀请</div>
        </div><div class="diy-cover-msg"><div>
          <span class="diy-badge pro">🔥 推荐多校联申</span>
          <h4 style="margin:8px 0 5px;color:var(--accent);font-size:15.5px">开通「跨校曲目统筹表 + 面试轮次管理 + AI 曲目核对」</h4>
          <div class="small muted" style="line-height:1.65">多校联申最怕曲目混用漏时期或撞上禁选曲号！升级联申进阶版 ¥899 解锁升至 ${diyTierQuotas().pro} 所全球音乐学院，统计每首曲目复用了哪几所学校、背谱与录制进度，并逐条对照官方要求排雷。</div>
          <div class="row mt16" style="justify-content:center;gap:8px;flex-wrap:wrap">
            <button class="btn sm primary" data-act="diy-paywall" data-key="repertoire">输入兑换码 / 开通联申进阶版 ¥899 →</button>
            <button class="btn sm" data-act="diy-paywall" data-key="escort_voucher">或选 ¥1,299 尊享护航版（含导师 1v1 把关 · 可全额抵扣）</button>
          </div>
        </div></div></div></div>`;
      } else {
        const e = fa(t, d).filter(t => ["audition", "portfolio"].includes(t.cat)),
          s = { todo: ["选曲中", "plain"], practicing: ["排练/打磨", "info"], recorded: ["已录制", "blue"], ready: ["✓ 已定稿", "ok"] };
        body = `<div>
          ${l && r ? fqMediaPortalsHtml(r, d.level || t.level) : ""}
          <div class="panel-head"><div><h3>专业考核与面试轮次</h3></div>${o && n.hasRepertoire ? `<button class="btn sm primary" data-act="diy-round-new" data-app="${a(d.id)}">${I("plus")} 添加考核轮次</button>` : ""}</div>
          ${w_rounds.length ? `<div class="table-wrap"><table><thead><tr><th>轮次类型</th><th>提交平台 / 考点</th><th>提交截止日</th><th>考试/面试日</th><th>当前状态</th><th>备注</th><th></th></tr></thead><tbody>${w_rounds.map(t => {
            const e = M(t.kind), s = e[t.status] || [t.status || "准备中", "plain"];
            return `<tr><td class="td-main">${a(L[t.kind]?.label || t.kind)}</td><td class="small">${a([t.platform, t.location].filter(Boolean).join(" · ") || "—")}</td><td>${t.deadline ? p(t.deadline) : '<span class="muted2">待定</span>'}</td><td>${t.date ? p(t.date) : '<span class="muted2">待定</span>'}</td><td><span class="pill ${s[1]}">${a(s[0])}</span></td><td class="small">${a(t.note || "")}</td><td>${o && n.hasRepertoire ? `<button class="btn sm ghost" data-act="diy-round-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`;
          }).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("还没有添加考核轮次", "如预审录像（Acceptd）、作品集初审、现场或线上面试")}</div>`}
          <div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>本校曲目 / 作品单</h3></div><div class="row" style="gap:6px">${w_reps.length && l ? `<button class="btn sm" data-act="diy-ai-rep" data-app="${a(d.id)}">✨ AI 核对曲目要求</button>` : ""}${o && n.hasRepertoire ? `<button class="btn sm primary" data-act="diy-rep-new" data-app="${a(d.id)}">${I("plus")} 添加曲目 / 作品</button>` : ""}</div></div>
          ${w_reps.length ? `<div class="table-wrap"><table><thead><tr><th>作曲家 / 风格类别</th><th>曲目 / 作品名称</th><th>时长</th><th>适用轮次</th><th>准备进度</th><th>试听/录像云盘</th><th></th></tr></thead><tbody>${w_reps.map(t => {
            const e = s[t.status] || [t.status || "排练中", "info"];
            return `<tr><td class="td-main">${a(t.composer)}</td><td><div>${a(t.title)}</div>${t.note ? `<div class="td-sub">${a(t.note)}</div>` : ""}</td><td class="small">${a(t.duration || "—")}</td><td class="small">${a(t.round || "通用")}</td><td><span class="pill ${e[1]}">${a(e[0])}</span></td><td>${S(t.link) ? `<a href="${a(S(t.link))}" target="_blank" rel="noopener">查看链接</a>` : '<span class="muted2">—</span>'}</td><td>${o && n.hasRepertoire ? `<button class="btn sm ghost" data-act="diy-rep-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`;
          }).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("还没有登记本校曲目", "添加曲目后可跨校勾选复用")}</div>`}
          ${e.length ? `<details class="panel-body" style="border-top:1px solid var(--line)"><summary class="small" style="cursor:pointer;color:var(--accent);font-weight:700">展开对照本校专业考试 / 作品集官方要求（${e.length} 项）</summary><div class="stack tight mt8">${e.map(t => `<div class="req"><b class="small">${a(t.prog || lt(t.cat))}</b>${t.zh ? y(t.zh) : ""}${(t.stages || []).map(t => `<div class="stage-box"><b>${a(t.t || rt(t.k))}</b>${y(t.zh)}</div>`).join("")}${diyClauseEnBox(t)}</div>`).join("")}</div></details>` : ""}
        </div>`;
      }
    } else if ("files" === curTab) {
      const e = ea.of("docs", t.id).filter(t => !(t.applicationIds || []).length || (t.applicationIds || []).includes(d.id)),
        s = ea.of("mats", t.id).filter(t => !(t.applicationIds || []).length || (t.applicationIds || []).includes(d.id)),
        i = { todo: ["未开始", "plain"], doing: ["准备中", "warn"], collecting: ["收集中", "warn"], done: ["✓ 已就绪", "ok"], approved: ["✓ 已定稿", "ok"] };
      body = `<div>
        <div class="panel-head"><div><h3>关联申请文书</h3></div>${o ? `<button class="btn sm primary" data-act="diy-doc-new" data-app="${a(d.id)}">${I("plus")} 新建本校文书</button>` : ""}</div>
        <div class="list">${e.map(e => {
          const s = ea.of("versions", t.id).filter(t => t.documentId === e.id).length;
          return `<div class="item click" data-act="diy-doc-edit" data-id="${a(e.id)}"><div class="mark">${I("file")}</div><div class="main"><div class="title">${a(e.title)} ${(e.applicationIds || []).includes(d.id) ? '<span class="pill info plain">本校定制</span>' : '<span class="pill plain">通用主稿</span>'} ${s ? `<span class="tag">V${s}</span>` : ""}</div><div class="meta">${a(F[e.type]?.label || "申请文书")} · ${e.text ? w(e.text) + " / 5000 词" : "未写在线正文"}${S(e.link) ? " · 已关联云盘" : ""} · 更新于 ${m(e.updatedAt)}</div></div></div>`;
        }).join("") || `<div class="panel-body">${Me("暂无关联文书")}</div>`}</div>
        <div class="panel-head" style="border-top:1px solid var(--line);flex-wrap:wrap"><div><h3>申请材料与作品集云盘</h3></div>${o ? `<div class="row" style="gap:6px;flex-wrap:wrap">${["预审录像网盘链接", "中英文成绩单", "语言成绩单", "个人艺术简历 CV", "作品集链接"].map(t => `<button class="btn sm" data-act="diy-mat-new" data-app="${a(d.id)}" data-title="${a(t)}">+ ${a(t)}</button>`).join("")}<button class="btn sm primary" data-act="diy-mat-new" data-app="${a(d.id)}">${I("plus")} 自定义材料</button></div>` : ""}</div>
        <div class="table-wrap"><table><thead><tr><th>材料名称</th><th>适用范围</th><th>准备状态</th><th>云盘链接</th><th>备注</th><th></th></tr></thead><tbody>${s.map(t => {
          const e = i[t.status] || ["未开始", "plain"];
          return `<tr><td class="td-main">${a(t.title)}</td><td class="small">${(t.applicationIds || []).includes(d.id) ? "本校专属" : "通用材料"}</td><td><span class="pill ${e[1]}">${e[0]}</span></td><td>${S(t.link) ? `<a href="${a(S(t.link))}" target="_blank" rel="noopener noreferrer">打开云盘 ${I("external")}</a>` : '<span class="muted2">未填链接</span>'}</td><td class="small">${a(t.note || "")}</td><td>${o ? `<button class="btn sm ghost" data-act="diy-mat-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`;
        }).join("") || `<tr><td colspan="6">${Me("还没有登记申请材料")}</td></tr>`}</tbody></table></div>
      </div>`;
    } else {
      const e = diyLangCheck(t, d),
        s = ea.of("apps", t.id),
        i = ea.of("activity", t.id).filter(t => t.applicationId === d.id).sort((t, e) => String(e.at).localeCompare(String(t.at))).slice(0, 8),
        r_out = B[d.outcome?.type || "pending"] || B.pending,
        c_dec = P[d.decision?.type || "pending"] || P.pending;
      body = `<div class="panel-body"><div class="grid cols-main">
        <div class="stack">
          <div class="card">
            <div class="fact"><span>申请通道与截止日</span><div class="stack tight">
              ${w_parts.map(t => {
                const e = _[t.status] || _.not_started,
                  a_peers = t.sub && t.shared ? s.filter(e => e.id !== d.id && diyPartsOf(ha(), e).some(e => e.submissionId === t.submissionId)) : [],
                  pUrl = fqResolveSubmissionUrl(t.sub, {
                    schoolId: l ? d.schoolId : "",
                    level: d.level || ha()?.level
                  });
                return `<div class="card" style="padding:10px 12px;${["submitted", "received"].includes(t.status) ? "border-color:#6EE7B7;background:#F0FDF4" : ""}">
                  <div class="row between" style="flex-wrap:wrap;gap:6px"><div class="row" style="gap:6px;flex-wrap:wrap"><span class="tag">${a(t.label)}</span><b class="small">${a(t.platformName)}</b><span class="pill ${e[1]}">${a(e[0])}</span></div>
                    <div class="row" style="gap:4px">${pUrl ? `<a class="btn sm" href="${a(pUrl)}" target="_blank" rel="noopener noreferrer">进入平台 ${I("external")}</a>` : ""}${o ? `<button class="btn sm ghost" data-act="diy-part-edit" data-id="${a(d.id)}" data-part="${a(t.id)}">${I("edit")} 编辑通道/日期</button>` : ""}</div></div>
                  <div class="row mt8" style="gap:8px;flex-wrap:wrap"><span class="tiny muted2">官网截止</span>${t.deadline?.date ? `<b class="small ${["submitted", "received"].includes(t.status) ? "" : h(t.deadline.date, 14)}">${p(t.deadline.date)}</b><span class="tiny muted2">${v(t.deadline.date)}</span>` : '<span class="small date-warn">待填写</span>'}${t.deadline?.note ? `<span class="tiny muted2">${a(t.deadline.note)}</span>` : ""}</div>
                  ${t.sub && (t.sub.submittedAt || t.sub.ref) ? `<div class="tiny muted2 mt8">${t.sub.submittedAt ? "提交日期 " + p(t.sub.submittedAt) : ""}${t.sub.ref ? " · 申请编号 " + a(t.sub.ref) : ""}</div>` : ""}
                  ${t.shared ? `<div class="tiny muted mt8">${I("link")} ${a_peers.length ? `与 ${a(a_peers.map(t => t.name).join("、"))} 共用网申与推荐信` : "共用网申通道"}；预审录像按各校端口分别提交。</div>` : ""}
                </div>`;
              }).join("") || '<span class="pill warn">尚未设置申请通道与截止日期</span>'}
              ${o ? `<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="diy-part-new" data-id="${a(d.id)}">${I("plus")} ${w_parts.length ? "添加第二提交通道（如 Acceptd 预审录像）" : "设置主申请通道与截止日"}</button>${!n.multiSubmission && w_parts.length >= 1 ? `<button type="button" class="linkbtn tiny" data-act="diy-paywall" data-key="dual_platform">启航版 ¥599+ 支持一校多通道独立截止 →</button>` : ""}</div>` : ""}
            </div></div>
            <div class="fact"><span>考核 / 面试轮次</span><div class="row" style="gap:8px;flex-wrap:wrap">${w_rounds.length ? w_rounds.map(t => `<span class="tag">${a(L[t.kind]?.label || t.kind)} · ${t.date ? p(t.date) : t.deadline ? "截止 " + p(t.deadline) : "待定"}</span>`).join("") : '<span class="muted2">暂未登记轮次</span>'}<button class="linkbtn small" data-act="diy-app-tab" data-id="${a(d.id)}" data-tab="audition">管理考核与曲目 →</button></div></div>
            <div class="fact"><span>语言成绩比对</span><div class="gap ${"ok" === e.status ? "ok" : "gap" === e.status ? "err" : "warn"}" style="margin:0">${"ok" === e.status ? "✓ " : ""}${a(e.text)}</div></div>
            <div class="fact"><span>录取结果与决定</span><div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill ${r_out[1]}">${a(r_out[0])}</span>${d.outcome?.conditions ? `<span class="small muted">录取条件：${a(d.outcome.conditions)}</span>` : ""}<span class="muted2">·</span><span class="pill ${c_dec[1]}">${a(c_dec[0])}</span>${o ? `<button class="btn sm" data-act="diy-outcome-edit" data-id="${a(d.id)}">登记录取结果 / Offer</button>` : ""}</div></div>
            ${d.note ? `<div class="fact"><span>申请备注</span><div class="small">${a(d.note)}</div></div>` : ""}
          </div>
        </div>
        <div class="stack">
          <div class="card" style="padding:0"><div class="panel-head"><div><h3>本校准备事项（${k.filter(t => !["done", "na"].includes(t.status)).length} 待完成 / 共 ${k.length} 项）</h3></div>${o ? `<div class="row" style="gap:6px"><button class="btn sm" data-act="diy-req-plan" data-id="${a(d.id)}">补充任务</button><button class="btn sm primary" data-act="diy-task-new" data-app="${a(d.id)}">${I("plus")} 新建</button></div>` : ""}</div>${xa(0, k)}</div>
          <div class="card"><div class="row between"><b class="small" style="color:var(--accent)">本校申请动态记录</b>${o ? `<button class="btn sm" data-act="diy-act-new" data-app="${a(d.id)}">+ 记录新进展</button>` : ""}</div>
            <div class="timeline mt8">${i.map(t => `<div class="tl"><i></i><div><div class="t">${a(t.text)}</div><div class="m">${m(t.at)}</div></div></div>`).join("") || '<span class="small muted2">可记录招生办邮件回复、面试安排或网申回执编号。</span>'}</div></div>
        </div>
      </div></div>`;
    }
    const curStage = d.stage || 0;
    return `<div class="profile-head"><div class="profile-main">${fqSchoolLogo(r || d, 52, l ? "ok" : "")}<div>
      <h2>${a(d.name)}<em>${a(r?.zh || "")}</em></h2>
      <p>${a(d.program || ot(d.majorId || t.majorId))} · ${a(wa(d.level || t.level))} · ${a(t.season || "")} · ${l ? '<span style="color:#059669;font-weight:700">✓ 已解锁名校要求库</span>' : c ? '<span style="color:var(--focus);font-weight:700">名校要求库可解锁</span>' : "自主添加院校"} · 官网截止 ${g.date ? p(g.date) : "待填写"}</p>
      ${l && r ? fqPortalStripHtml(r, d.level || t.level, { max: 4 }) : ""}
    </div></div>
    <div class="page-actions">
      <button class="btn" data-act="diy-ai-open" data-app="${a(d.id)}">✨ AI 诊断本校</button>
      ${o ? `<button class="btn" data-act="diy-app-edit" data-id="${a(d.id)}">${I("edit")} 编辑</button><button class="btn danger" data-act="diy-app-del" data-id="${a(d.id)}">删除</button>` : ""}
    </div></div>
    <section class="panel" style="margin-bottom:14px"><div class="panel-body"><div class="diy-stage">${Js.map((t, e) => {
      const isDone = e < curStage || (5 === curStage && 5 === e),
        isCurr = e === curStage && 5 !== curStage;
      return `<button class="${isDone ? "done" : isCurr ? "curr" : ""}" ${o ? `data-act="diy-stage" data-id="${a(d.id)}" data-i="${e}"` : "disabled"}>${isDone ? "✓ " : isCurr ? "● " : ""}${a(t)}</button>`;
    }).join("")}</div></div></section>
    <section class="panel">${Be(w_tabs, curTab, "diy-app-tab", { id: d.id })}${body}</section>`;
  }
  function diyRecommendersPage(t) {
    const e = diyEnt(t),
      s = !e.readOnly,
      i = ea.of("recommenders", t.id),
      d = ea.of("refRequests", t.id),
      n = diyTargetsOf(t),
      o = { not_invited: ["未邀请", "plain"], invited: ["已发邀请", "warn"], submitted: ["✓ 已上传", "ok"] };
    if (!e.hasRecommenders && !i.length) return `<div class="page-head"><div><h2>推荐信进度管理<em>Recommenders</em></h2><p>区分 UCAS / Common App 共用推荐信与各音乐学院独立网推链接</p></div></div>
      <section class="panel"><div class="panel-body"><div class="diy-cover" style="min-height:290px"><div class="diy-blur" style="padding:8px">
        <div class="row between small" style="margin-bottom:8px"><b>推荐老师 × 各音乐学院网推上传实时状态表</b><span>已上传 4 / 6 封 · 1 封距截止剩 5 天</span></div>
        <div class="table-wrap"><table><thead><tr><th>推荐老师</th><th>UCAS Conservatoires（英系共用）</th><th>Berklee / Juilliard（独立网推）</th><th>NEC（Acceptd 网推）</th></tr></thead><tbody>
          <tr><td><b>张教授</b> · 主专业导师</td><td><span class="pill ok">✓ 已上传</span></td><td><span class="pill ok">✓ 已上传</span></td><td><span class="pill warn">⏳ 待提醒 (剩5天)</span></td></tr>
          <tr><td><b>Prof. Miller</b> · 合奏/理论导师</td><td><span class="pill ok">✓ 已上传</span></td><td><span class="pill warn">📩 邀请邮件已发</span></td><td><span class="pill ok">✓ 已上传</span></td></tr>
        </tbody></table></div>
      </div>
      <div class="diy-cover-msg"><div>
        <span class="diy-badge pro">联申进阶版 ¥899 防漏利器</span>
        <h4 style="margin:8px 0 5px;color:var(--accent);font-size:15.5px">别让老师漏传一封网推邮件耽误整份申请！</h4>
        <div class="small muted" style="line-height:1.65">英国音乐学院多走 UCAS 共用通道，而美国及独立招生院校每申一所都会给老师单独发上传邮件。开通<b>推荐信跨校进度表</b>，哪位老师交了哪所学校一目了然，还可一键起草得体的中英文提醒邮件。</div>
        <div class="row mt16" style="justify-content:center;gap:8px;flex-wrap:wrap">
          <button class="btn sm primary" data-act="diy-paywall" data-key="recommenders">输入兑换码 / 开通联申进阶版 (¥899) →</button>
        </div>
      </div></div></div></div></section>`;
    return `<div class="page-head"><div><h2>推荐信进度管理<em>Recommenders</em></h2><p>共用通道一次上传，独立网推院校逐校跟进</p></div>
      <div class="page-actions"><button class="btn" data-act="diy-ai-ref">✨ AI 起草邀请/提醒邮件</button>${s && e.hasRecommenders ? `<button class="btn primary" data-act="diy-rec-new">${I("plus")} 添加推荐老师</button>` : ""}</div></div>
      <div class="stack">
        <section class="panel"><div class="panel-head"><div><h3>推荐老师名录（${i.length}）</h3></div></div>
          ${i.length ? `<div class="table-wrap"><table><thead><tr><th>姓名</th><th>职称 / 院校机构</th><th>授课 / 指导关系</th><th>接收网推邮箱</th><th>备注</th><th></th></tr></thead><tbody>${i.map(t => `<tr><td class="td-main">${a(t.name)}</td><td>${a(t.title || "—")}</td><td class="small">${a([t.relation, t.course].filter(Boolean).join(" · ") || "—")}</td><td class="small">${a(t.email || "—")}</td><td class="small">${a(t.note || "")}</td><td>${s && e.hasRecommenders ? `<button class="btn sm ghost" data-act="diy-rec-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("还没有登记推荐老师", "建议登记 2–3 位主专业导师与音乐理论/室内乐指导老师")}</div>`}
        </section>
        ${i.length ? `<section class="panel"><div class="panel-head"><div><h3>推荐信跨校上传进度表</h3></div></div>
          ${n.length ? `<div class="table-wrap"><table><thead><tr><th>推荐老师</th>${n.map(t => `<th><div>${a(t.label)}</div><div class="tiny muted2" style="font-weight:400">${a(t.sub)}</div></th>`).join("")}</tr></thead><tbody>${i.map(t => `<tr><td class="td-main">${a(t.name)}</td>${n.map(i => {
            const n_req = d.find(e => e.recommenderId === t.id && e.target === i.key),
              l = o[n_req?.status || "not_invited"] || o.not_invited;
            return `<td><button type="button" class="btn sm ghost" ${s && e.hasRecommenders ? `data-act="diy-refreq-edit" data-rec="${a(t.id)}" data-target="${a(i.key)}" data-label="${a(i.label)}"` : "disabled"}><span class="pill ${l[1]}">${l[0]}</span>${n_req?.dueAt ? `<span class="tiny muted2" style="margin-left:4px">${p(n_req.dueAt).slice(5)}</span>` : ""}</button></td>`;
          }).join("")}</tr>`).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("请先在「我的申请」中添加目标院校，进度表将按共用通道与独立院校自动生成")}</div>`}
        </section>` : ""}
      </div>`;
  }
    function diyDocsPage(t) {
    const e = diyEnt(t),
      s = !e.readOnly,
      isEscort = "escort_1299" === e.planEffective,
      i = ea.of("docs", t.id),
      d = ea.of("apps", t.id),
      n = ea.of("versions", t.id);
    return `<div class="page-head"><div><h2>文书工作台<em>Essays</em></h2><p>5,000 词在线写作 + AI 语法 / 结构 / 篇幅检查 + 云盘管理；联申进阶版开放逐句润色 + 分校定制稿</p></div>
      <div class="page-actions">${s ? `<button class="btn primary" data-act="diy-doc-new">${I("plus")} 新建文书</button>` : ""}</div></div>
      <div class="grid cols-main">
        <section class="panel"><div class="panel-head"><div><h3>我的文书（${i.length}）</h3></div></div>
          <div class="list">${i.map(t => {
            const o = n.filter(e => e.documentId === t.id).sort((t, e) => (e.no || 0) - (t.no || 0)),
              l = t.parentDocumentId ? i.find(e => e.id === t.parentDocumentId) : null,
              r = (t.applicationIds || []).map(t => d.find(e => e.id === t)?.name).filter(Boolean);
            return `<div class="item"><div class="mark">${I("file")}</div>
              <div class="main click" data-act="diy-doc-edit" data-id="${a(t.id)}">
                <div class="title">${a(t.title)} <span class="pill plain">${a(F[t.type]?.label || "文书")}</span> ${o.length ? `<span class="tag">V${a(o[0].no || o.length)}</span>` : ""} ${l ? `<span class="pill info plain">改写自：${a(l.title)}</span>` : ""}</div>
                <div class="meta">${r.length ? `适用：${a(r.join("、"))} · ` : "通用主稿 · "}${t.text ? `${w(t.text)} / 5000 词` : "暂无在线正文"}${t.wordLimit ? `（目标字数 ${a(t.wordLimit)}）` : ""}${S(t.link) ? " · 已关联云盘" : ""} · 更新于 ${m(t.updatedAt)}</div>
              </div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                ${S(t.link) ? `<a class="btn sm" href="${a(S(t.link))}" target="_blank" rel="noopener">云盘</a>` : ""}
                ${e.hasEssayVersions || o.length ? `<button class="btn sm" data-act="diy-doc-versions" data-id="${a(t.id)}">历史稿 (${o.length})</button>` : `<button class="btn sm ghost" data-act="diy-paywall" data-key="essay_versions" title="联申进阶版支持多版本保存与随时恢复">历史稿 🔒</button>`}
                ${s ? e.hasEssayVersions ? `<button class="btn sm" data-act="diy-doc-derive" data-id="${a(t.id)}">生成分校稿</button>` : "" : ""}
                <button class="btn sm primary" data-act="diy-doc-edit" data-id="${a(t.id)}">${s ? (e.hasEssayVersions ? "写作 / 逐句润色" : "写作 / 语法检查") : "查看"}</button>
              </div>
            </div>`;
          }).join("") || `<div class="panel-body">${Me("还没有文书", "点击右上角「新建文书」开始写作")}</div>`}</div>
        </section>
        <div class="stack">
          ${e.hasVoucher && "available" === e.voucherState?.status ? `<div class="fq-grad-gold" style="padding:16px 18px">${diyWmLogo()}<div class="fq-grad-inner"><span class="diy-badge vip">尊享护航版专属权益</span><h3 style="margin:8px 0 4px;color:#fff">你有 1 次资深导师 1v1 把关权益可用</h3><p class="small" style="color:rgba(254,243,199,.9);margin:0">初稿完成后，可预约枫琴资深导师对你的核心文书（或选校曲目单）做 1 次 1v1 深度看稿。</p><button class="btn sm fq-gold-btn mt8" data-act="diy-voucher-modal">立即预约导师 1v1 把关 →</button></div></div>` : ""}
          ${isEscort ? "" : `<div class="diy-promo">${diyWmLogo()}<div class="fq-grad-inner row" style="gap:14px;align-items:center;flex-wrap:wrap;width:100%"><div style="flex:1 1 200px"><b>个人陈述写完拿不准？让枫琴导师 1v1 帮你把一次关</b><p>尊享护航版 享 <b>1 次资深导师 1v1 深度看稿</b>；<b>18 个月内签约枫琴全程服务，¥1,299 全额抵扣</b>。</p><button class="btn sm fq-gold-btn" style="margin-top:10px" data-act="diy-paywall" data-key="escort_voucher">了解导师把关与 ¥1,299 全额抵扣 →</button></div>${ba()}</div></div>`}
        </div>
      </div>`;
  }
  function diyLibraryPage(t, e) {
    return fqReqdbStudioPage({ mode: "diy", account: t, schoolId: e || "" });
  }
  function diyAiPage(t) {
    const e = diyEnt(t),
      isFree = "free" === e.planEffective,
      s = [
        { act: "check", title: "全流程漏项与截止期体检", desc: "扫描逾期隐患、提交前漏项与时间冲突，生成可执行待办建议卡片。", badge: "免费体检" },
        { act: "repertoire", title: "曲目单对照各校时期与背谱要求", desc: "把准备曲目与已解锁目标院校的预审录像、终审要求逐校核对，标出时期缺漏与曲号冲突。", badge: "联申曲目排雷" },
        { act: "schools", title: "基于专业与语言的选校梯度规划", desc: "结合你的专业方向、学位层次与当前语言成绩，在已解锁院校范围内梳理冲刺、主申与保底梯度。", badge: "选校定位" },
        { act: "paste", title: "粘贴学校英文邮件 / 通知拆解待办", desc: "粘贴招生办面试邀请、补件邮件或官网英文通知，拆解为带官网截止日期的中文行动清单。", badge: "英文邮件拆解" },
        { act: "draft", title: "起草推荐老师沟通 / 进度同步消息", desc: "一键生成推荐信邀请与跟进消息、给家长的申请进度同步或考试准备清单。", badge: "沟通草稿" },
        { act: "chat", title: "院校申请要求一对一答疑", desc: "针对已解锁音乐院校的曲目、语言豁免与提交细节随时提问，每条回答均附官方依据出处。", badge: "官方依据答疑" }
      ];
    return `<div class="page-head"><div><h2>AI 音乐留学助手<em>AI Copilot</em></h2><p>所有规划建议需点击「采纳」后才会写入，支持一键撤销。</p></div>
      <div class="page-actions"><button class="btn primary" data-act="diy-ai-open">打开右侧 AI 助手面板</button></div></div>
      <div class="grid stats">
        ${Je("当前会员身份", diyPlanMeta(e).short, e.expiresAt ? `有效期至 ${p(e.expiresAt)}` : "永久免费体验", { href: "#/membership" })}
        ${Je(isFree ? "体验额度：避坑检查" : "本周期常规额度", e.readOnly ? "到期暂停" : `${e.aiFlashLimit} 次`, "涵盖条款答疑、邮件拆解与申请体检")}
        ${Je("本周期深度精修额度", e.readOnly ? "到期暂停" : `${e.aiProLimit} 次`, e.aiProLimit ? "适合跨校曲目与核心文书深度精修" : "联申进阶版 ¥899+ 开放深度精修额度")}
        ${Je("文书 AI 助手", e.hasEssayVersions ? "润色已启用" : "语法与结构检查", e.hasEssayVersions ? "在「文书写作」打开任意文书即可使用" : "逐句润色需进阶版", { href: "#/docs" })}
      </div>
      <section class="panel"><div class="panel-head"><div><h3>常用申请助手场景</h3></div></div>
        <div class="panel-body"><div class="diy-ai-grid">${s.map(t => `<button type="button" class="diy-ai-card" data-act="diy-ai-card" data-kind="${t.act}"><div class="row between"><b style="color:var(--accent)">${a(t.title)}</b><span class="tag">${a(t.badge)}</span></div><p class="small muted mt8" style="margin-bottom:0;line-height:1.65">${a(t.desc)}</p></button>`).join("")}</div>
        </div>
      </section>`;
  }
  function diyMembershipPage(t) {
    const ent = diyEnt(t),
      qCfg = diyTierQuotas(),
      s = diyPlanMeta(ent),
      i = ent.voucherState,
      d = ent.deductionCredit,
      shopLink = diyShopBtn("btn sm fq-gold-btn", "前往小红书 / 微店自助购码"),
      wxBtn = diyWxCopyBtn("btn sm"),
      n = [
        { key: "free", badge: "新手首校体验", name: "免费体验版", price: "¥0", unit: "永久免费体验", cls: "", pts: [`自选 ${qCfg.free} 所目标音乐学院，永久看全官方曲目与截止要求`, "建档管理 3 所目标校 + 基础倒推清单", "5,000 词在线文书台（支持语法、结构与篇幅检查）", "赠送 2 次 AI 避坑体验 + 截止期漏项体检", "选校打卡分享卡与进度预览"] },
        { key: "starter_599", badge: "主申扩校 + 双平台防漏", name: "启航版", price: "¥599", unit: "/ 365 天", cls: "", pts: [`解锁名额升至 ${qCfg.starter} 所全球音乐学院（中英双语永久可查）`, "建档扩容至 30 所 + 全套 12 项专业排期模板", "一校多通道（UCAS + Acceptd 预审录像）独立截止倒计时", "15 次 AI 常规辅导 + 纯净无水印家长/导师汇报 PDF", "到期档案永久保留可查阅与导出"] },
        { key: "pro_899", badge: "🔥 推荐多校联申", name: "联申进阶版", price: "¥899", unit: "/ 365 天 · 主推", cls: "hot", pts: [`冲刺 + 主申 + 保底 ${qCfg.pro} 所一起管（解锁升至 ${qCfg.pro} 所）`, "含启航版全部双通道截止与无水印汇报单", "跨校曲目单复用统筹 + 预审/面试多轮跟进", "AI 逐校排查禁选曲号、时期缺漏与背谱时长", "推荐信跨校进度表 + 得体中英催交邮件草稿", "文书历史版本恢复 + 分校定制稿 + 逐句润色（80 次常规 + 20 次深度精修）"] },
        { key: "escort_1299", badge: "🛡️ 100% 全额抵扣全程服务", name: "尊享护航版", price: "¥1,299", unit: "/ 365 天 · 含导师把关", cls: "vip", pts: [qCfg.escort > 0 ? `解锁名额升至 ${qCfg.escort} 所全球音乐学院` : "全库 75+ 所音乐学院不限所数，随时查阅", "含联申进阶版全部功能 + 200 次常规 + 60 次深度精修", "送 1 次枫琴资深导师 1v1 把关（选校曲目单或核心文书二选一）", "18 个月内签约枫琴全程服务：¥1,299 全额抵扣合同款", "转全程时选校、曲目、推荐信与文书稿直接同步至专属顾问"] }
      ],
      cmpRows = [
        ["全球音乐学院官方要求解锁名额", `自选 ${qCfg.free} 所（永久可查）`, `自选 ${qCfg.starter} 所（永久可查）`, `自选 ${qCfg.pro} 所（覆盖联申梯队）`, qCfg.escort > 0 ? `自选 ${qCfg.escort} 所` : "✓ 全库 75+ 所不限数"],
        ["目标院校 / 专业方向建档上限", "3 所", "30 所", "30 所", "30 所"],
        ["一校多通道独立截止（UCAS + Acceptd）", "单截止日", "✓ 多通道独立倒计时", "✓ 多通道独立倒计时", "✓ 多通道独立倒计时"],
        ["音乐专业申请时间线模板", "基础 3 项", "全套 12 项专业模板", "全套 12 项专业模板", "全套 12 项专业模板"],
        ["跨校曲目单统筹 & 面试轮次管理", "示例预览", "示例预览", "✓ 完整开放", "✓ 完整开放"],
        ["AI 逐校核对禁选曲号与时期覆盖", "—", "—", "✓ 完整开放", "✓ 完整开放"],
        ["推荐信跨校投递与催交进度表", "示例预览", "示例预览", "✓ 完整开放", "✓ 完整开放"],
        ["文书语法 / 结构 / 篇幅检查", "✓ 完整开放", "✓ 完整开放", "✓ 完整开放", "✓ 完整开放"],
        ["文书 AI 逐句润色", "—（进阶版起）", "—（进阶版起）", "✓ 完整开放", "✓ 完整开放"],
        ["文书历史版本保存 & 分校定制改写", "单篇 5,000 词当前稿", "单篇 5,000 词当前稿", "✓ 历史版本恢复 + 分校稿", "✓ 历史版本恢复 + 分校稿"],
        ["AI 留学助手周期额度", "2 次体验", "15 次常规辅导", "80 次常规 + 20 次深度精修", "200 次常规 + 60 次深度精修"],
        ["申请进度与选校汇报 PDF 导出", "带试用角标", "✓ 纯净无水印汇报版", "✓ 纯净无水印汇报版", "✓ 纯净无水印汇报版"],
        ["枫琴资深导师 1v1 选校/曲目/文书把关", "—", "—", "—", "✓ 赠送 1 次真人导师 1v1 把关"],
        ["签约枫琴全程服务 100% 全额抵扣", "可随时升级咨询", "可随时升级咨询", "可随时升级咨询", "✓ 18 个月内 ¥1,299 全额抵扣"]
      ];
    return `<div class="fq-grad-plum" style="padding:26px 28px;margin-bottom:16px">
        ${diyWmLogo()}
        <div class="fq-grad-inner stack">
          <div class="row between" style="flex-wrap:wrap;gap:8px">
            <span class="diy-badge" style="background:rgba(255,255,255,.16);color:#fff">枫琴申请会员 · 覆盖英·美·欧·亚·澳 75+ 所音乐学院</span>
            <div class="row" style="gap:8px"><span class="small" style="color:#FDE68A;font-weight:700">当前身份：${a(s.name)}${ent.expiresAt ? `（有效期至 ${p(ent.expiresAt)}）` : ""}</span><button class="btn sm" style="background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.25)" data-act="diy-export">${I("download")} 导出个人备份</button></div>
          </div>
          <div style="max-width:740px">
            <h2 style="margin:2px 0 8px;font-size:24px;line-height:1.35;color:#fff">多所音乐学院联申，<br><span style="color:#FCD34D">曲目要求、面试、语言管理没问题！</span></h2>
            <p class="small" style="color:rgba(255,255,255,.88);margin:0;line-height:1.7">所有付费方案均享 <b>365 天完整申请季有效期</b>，兑换码输入即生效。拿不准选校或文书？选 <b>尊享护航版 ¥1,299</b> 含真人导师 1v1 把关——<b>18 个月内签约枫琴全程服务，¥1,299 全额抵扣，档案直接同步顾问不用重填。</b></p>
          </div>
          <form id="diyRedeemForm" style="background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:12px 14px">
            <div class="row" style="gap:10px;flex-wrap:wrap;align-items:center">
              <div style="flex:1 1 240px;min-width:0"><b class="small" style="color:#FDE68A">🎟️ 已获取小红书 / 微店 / 顾问兑换码？输入即刻生效</b><div class="tiny" style="color:rgba(255,255,255,.78)">兑换码输入后立即生效；顾问人工开通会在 24 小时内完成</div></div>
              <input class="input" name="code" style="flex:1 1 230px;background:#fff;color:#1E1A26;font-family:monospace;font-weight:700;text-transform:uppercase;letter-spacing:.05em" placeholder="输入会员兑换码" required>
              <button class="btn fq-gold-btn" type="submit">立即激活权益 →</button>
              ${shopLink}
            </div>
          </form>
        </div>
      </div>

      ${"escort_1299" === ent.plan || i || d ? `<section class="panel" style="margin-bottom:16px"><div class="panel-head"><div><h3>${I("shield")} 尊享护航版专属权益：资深导师 1v1 把关 &amp; ¥1,299 全程服务抵扣凭证</h3></div></div>
        <div class="panel-body"><div class="grid cols-main">
          <div class="card"><b style="color:var(--accent)">1 次资深导师 1v1 人工把关</b><div class="small mt8">${!i ? "开通尊享护航版 ¥1,299 后自动生效" : "available" === i.status ? ent.readOnly ? "会员已到期，预约权益已暂停" : "状态：<span class='pill ok'>✓ 可预约</span> · 建议在确定选校曲目单或写完第一篇核心文书初稿时预约" : "booked" === i.status ? `状态：<span class='pill warn'>已提交预约，顾问将尽快联系排期</span>（方向：${"essay" === i.choice ? "核心文书深度诊断" : "选校与曲目单把关"} · ${p(i.bookedAt)}）` : `状态：<span class='pill ok'>✓ 已完成导师把关</span>（${p(i.usedAt)}）`}</div>${i && "available" === i.status && !ent.readOnly ? `<button class="btn sm primary mt8" data-act="diy-voucher-modal">立即预约导师把关</button>` : ""}</div>
          <div class="card"><b style="color:var(--accent)">¥1,299 签约全程服务 100% 全额抵扣凭证</b><div class="small mt8">${d ? `凭证编号：<code>${a(d.orderId || "—")}</code> · 抵扣金额：<b>¥${Number(d.amount || 1299).toLocaleString("en-US")}</b> · 状态：${"applied" === d.status ? '<span class="pill ok">✓ 已全额抵扣</span>' : '<span class="pill ok">✓ 有效可抵扣</span>'}（有效期至 ${p(d.expiresAt)}）` : "开通尊享护航版后自动生成 18 个月有效的全额抵扣凭证"}</div><div class="tiny muted2 mt8">无缝升级保障：升级枫琴全程申请服务时，你已整理的院校清单、各平台截止日、考试轮次、曲目单、推荐人记录与全部文书版本将完整同步至专属顾问。</div></div>
        </div></div></section>` : ""}

      <div class="diy-tier-grid">${n.map(t => {
        const isVip = "escort_1299" === t.key,
          isCur = ent.planEffective === t.key;
        return `<div class="diy-tier-card ${t.cls}">
          ${isVip ? diyWmLogo() : ""}
          <div class="fq-grad-inner" style="display:flex;flex-direction:column;gap:8px;height:100%">
            <div class="row between" style="gap:6px"><span class="diy-badge ${"pro_899" === t.key ? "pro" : isVip ? "vip" : ""}">${a(t.badge)}</span>${isCur ? '<span class="pill ok">✓ 当前方案</span>' : ""}</div>
            <b style="font-size:16px;color:${isVip ? "#fff" : "var(--accent)"}">${a(t.name)}</b>
            <div class="diy-tier-price">${a(t.price)} <small>${a(t.unit)}</small></div>
            <div class="stack tight" style="flex:1">${t.pts.map(t => `<div class="diy-check"><b>✓</b><span>${a(t)}</span></div>`).join("")}</div>
            ${"free" === t.key ? `<button class="btn sm mt8" data-act="go" data-href="#/onboarding">体验首校 5 步建档</button>` : isCur ? `<button class="btn sm ok-done mt8" data-act="diy-paywall" data-key="${isVip ? "escort_voucher" : "pro_899" === t.key ? "repertoire" : "dual_platform"}" data-tier="${t.key}">✓ 已开通 · 续期顺延 +365 天</button>` : `<button class="btn ${isVip ? "fq-gold-btn" : "pro_899" === t.key ? "primary" : ""} sm mt8" data-act="diy-paywall" data-key="${isVip ? "escort_voucher" : "pro_899" === t.key ? "repertoire" : "dual_platform"}" data-tier="${t.key}">${isVip ? "开通尊享护航版 ¥1,299 / 咨询抵扣 →" : "pro_899" === t.key ? "立即开通联申进阶版 ¥899 →" : "开通启航版 ¥599（解锁 " + qCfg.starter + " 校）"}</button>`}
          </div>
        </div>`;
      }).join("")}</div>

      <section class="panel mt16"><div class="panel-head"><div><h3>${I("user")} 枫琴规划顾问微信购码 &amp; 全程服务抵扣咨询</h3><p>添加顾问微信可咨询申请问题、会员开通或全程服务抵扣</p></div>${shopLink}</div>
        <div class="panel-body"><div class="row" style="gap:16px;align-items:center;flex-wrap:wrap">${ba("lg")}<div class="small" style="flex:1 1 260px;line-height:1.75">微信添加枫琴规划顾问，发送你的注册手机号 <b>${a(diyMaskPhone(t))}</b> 及意向方案（如「<b>联申进阶版 ¥899</b>」或「<b>咨询尊享护航版 ¥1,299 抵扣</b>」），即可快速获取兑换码或由顾问协助开通。<div class="row mt8" style="gap:8px;flex-wrap:wrap">${wxBtn}<button class="btn sm primary" data-act="diy-paywall" data-key="repertoire">输入兑换码 / 选择升级方案</button><button class="btn sm ${t.wechatAdded ? "ok-done" : ""}" data-act="diy-request-direct" data-feature="service">${t.wechatAdded ? "✓ 已登记顾问微信对接" : "我已添加顾问微信，请优先跟进"}</button></div></div></div></div>
      </section>

      <section class="panel mt16"><div class="panel-head"><div><h3>四档会员权益详细对比</h3></div></div>
        <div class="table-wrap diy-comparison"><table><thead><tr><th>核心权益项目</th><th>免费体验版 ¥0</th><th>启航版 ¥599</th><th style="color:var(--focus)">联申进阶版 ¥899（主推）</th><th style="color:#B45309">尊享护航版 ¥1,299（可全额抵扣）</th></tr></thead><tbody>
          ${cmpRows.map(t => `<tr><td class="td-main">${a(t[0])}</td><td class="small muted" data-label="免费体验版">${a(t[1])}</td><td class="small" data-label="启航版">${a(t[2])}</td><td class="small" data-label="联申进阶版" style="color:var(--focus);font-weight:700">${a(t[3])}</td><td class="small" data-label="尊享护航版" style="color:#92400E;font-weight:700">${a(t[4])}</td></tr>`).join("")}
        </tbody></table></div>
      </section>

      <section class="panel mt16"><div class="panel-head"><div><h3>常见问题与服务保障</h3></div></div>
        <div class="panel-body"><div class="diy-faq-grid">
          <div class="card"><b class="small" style="color:var(--accent)">Q1：365 天会员到期后，我整理的文书、曲目单和选校记录会丢失吗？</b><p class="small muted mt8" style="margin-bottom:0;line-height:1.65">到期后不会清空你的档案：已录的院校、曲目、文书版本和申请记录都会保留，可随时查看和导出备份；续期后立刻恢复编辑。</p></div>
          <div class="card"><b class="small" style="color:var(--accent)">Q2：¥1,299 尊享护航版如何 100% 全额抵扣全程服务？已有档案要重填吗？</b><p class="small muted mt8" style="margin-bottom:0;line-height:1.65">自开通尊享护航版起 <b>18 个月内</b>，若你决定签约枫琴全程申请服务，已付 ¥1,299 直接 100% 抵扣合同费用；同时你已整理的选校、曲目与文书草稿将<b>完整同步至专属顾问工作台，无需重复填写</b>。</p></div>
          <div class="card"><b class="small" style="color:var(--accent)">Q3：兑换码在哪里获取？输入后多久生效？</b><p class="small muted mt8" style="margin-bottom:0;line-height:1.65">可在枫琴小红书/微店官方店铺自助购买获取兑换码，或添加上方枫琴顾问微信咨询购码。在本页顶部或任意升级窗口输入兑换码，<b>即刻自动激活全部对应权益</b>。</p></div>
          <div class="card"><b class="small" style="color:var(--accent)">Q4：院校要求解锁名额（${qCfg.free} 所 / ${qCfg.starter} 所 / ${qCfg.pro} 所 / 全库）如何计算？</b><p class="small muted mt8" style="margin-bottom:0;line-height:1.65">全部由你自选解锁，同一所音乐学院只占 1 个名额——解锁后本科和研究生要求都可以反复查。升级更高档位时，已解锁院校全部保留，可解锁总数提升到新档位上限（启航 ${qCfg.starter} 所 / 联申 ${qCfg.pro} 所 / 护航全库不限）。</p></div>
        </div></div>
      </section>`;
  }
  function diyReportPage(t) {
    const e = diyEnt(t),
      s = ea.of("apps", t.id),
      i = ea.of("tasks", t.id),
      d = i.filter(t => "done" === t.status).length,
      n = ga(t),
      o = s.map(e => ({ app: e, dl: diyPrimaryDeadline(t, e) })).filter(t => t.dl.date && u(t.dl.date) >= 0).sort((t, e) => $(t.dl.date, e.dl.date))[0],
      r = e.cleanPdf;
    return `<div class="page-head diy-noprint"><div><h2>申请进度汇报单<em>${r ? "HD Report" : "预览版"}</em></h2><p>${r ? "纯净无水印汇报版，可直接打印或另存为 PDF 发给家长与专业老师审阅" : "当前为免费体验版（含试用角标）；升级启航版 ¥599+ 可导出纯净无水印家长/导师汇报 PDF"}</p></div>
      <div class="page-actions"><button class="btn" data-act="diy-export">${I("download")} 导出个人备份</button>${!r ? `<button class="btn" data-act="diy-paywall" data-key="clean_pdf">升级去除水印 (¥599+)</button>` : ""}<button class="btn primary" data-act="print">${I("download")} 打印 / 另存为 PDF</button></div></div>
      <section class="panel"><div class="panel-body" style="padding:26px 30px;position:relative">
        <div class="diy-print-wm ${r ? "" : "on"}">枫琴申请工作站 · 个人申请进度归档 · ${a(diyMaskPhone(t))}</div>
        <div class="row between" style="flex-wrap:wrap;gap:8px"><div class="tiny" style="letter-spacing:.1em;color:var(--focus);font-weight:800">音乐留学申请进度汇报${r ? "" : " · 体验预览版"}</div>${r ? "" : `<span class="diy-wm">枫琴申请工作站 · ${a(diyMaskPhone(t))}</span>`}</div>
        <h2 style="margin:6px 0 2px;color:var(--accent)">${a(t.name)} · ${a(t.season || "")} ${a(ot(t.majorId))} ${a(wa(t.level))}</h2>
        <div class="tiny muted2">生成日期 ${p(l())} · 枫琴申请工作站 · ${a(diyPlanMeta(e).name)}</div>
        <div class="grid stats mt16">${Je("申请院校", s.length, "")}${Je("已完成事项", `${d} / ${i.length}`, "")}${Je("最近截止", o ? p(o.dl.date).slice(5) : "—", o ? o.app.name : "")}${Je("重点关注项", n.filter(t => "info" !== t.level).length, "")}</div>
        <h3 class="mt16" style="color:var(--accent)">各目标院校提交与进度</h3>
        <div class="table-wrap"><table><thead><tr><th>院校 · 项目</th><th>申请通道</th><th>官网截止日</th><th>当前阶段</th><th>下一项待办</th></tr></thead><tbody>${s.map(e => {
          const s = diyPartsOf(t, e),
            d = diyPrimaryDeadline(t, e),
            n = diyAppTasks(t, e.id).filter(t => !["done", "na"].includes(t.status)).sort((t, e) => $(diyTaskDue(t), diyTaskDue(e)))[0];
          return `<tr><td class="td-main">${a(e.name)}<div class="td-sub">${a(e.program || "")}</div></td><td class="small">${a(s.map(t => t.platformName).join(" + ") || e.system || "—")}</td><td>${d.date ? p(d.date) : "—"}</td><td>${Js[e.stage || 0]}</td><td class="small">${n ? a(n.title) + (diyTaskDue(n) ? "（" + p(diyTaskDue(n)) + "）" : "") : "—"}</td></tr>`;
        }).join("") || `<tr><td colspan="5">${Me("暂无申请院校记录")}</td></tr>`}</tbody></table></div>
        <h3 class="mt16" style="color:var(--accent)">重点关注事项</h3>
        <div class="small" style="line-height:1.9">${n.map(t => "· " + a(t.text)).join("<br>") || "当前进度正常"}</div>
      </div></section>`;
  }
  function diyHasVisibleText(text) {
    return String(text ?? "").replace(/[\u200B\u200C\u200D\uFEFF\s]/g, "").length > 0;
  }
  function diyOfficialDeadlines(acct, app) {
    const safe = typeof diySafeDate === "function" ? diySafeDate : x => (/^\d{4}-\d{2}-\d{2}/.test(String(x || "")) ? String(x).slice(0, 10) : ""),
      list = app?.schoolId && typeof mt === "function" ? (mt({ schoolId: app.schoolId, level: app.level || acct?.level, majorId: app.majorId || acct?.majorId }) || []) : [],
      dated = list.filter(d => safe(d?.d)).slice().sort((x, y) => String(x.d).localeCompare(String(y.d))),
      kindsOf = d => {
        const raw = Array.isArray(d?.k) ? d.k.filter(Boolean).map(String) : d?.k ? [String(d.k)] : [];
        return raw.length ? raw : ["app"];
      },
      hasKind = (d, ks) => kindsOf(d).some(k => ks.includes(k)),
      todayStr = typeof l === "function" ? l() : "",
      progHint = String(app?.program || ""),
      pickBest = ks => {
        if (typeof fqPickBestDeadline === "function") return fqPickBestDeadline(dated, ks, todayStr, progHint);
        const m = dated.filter(d => hasKind(d, ks));
        if (!m.length) return null;
        const niche = /artist\s*diploma|opera\s*studies|演奏家文凭|艺术家文凭|歌剧研究|\bdma\b|\bphd\b|博士/i,
          pool = niche.test(progHint) ? m : (m.filter(d => !niche.test(`${d.p || ""} ${d.pen || ""}`)).length ? m.filter(d => !niche.test(`${d.p || ""} ${d.pen || ""}`)) : m);
        if (todayStr) {
          const up = pool.filter(d => safe(d.d) >= todayStr);
          if (up.length) return up[0];
        }
        return pool[pool.length - 1] || pool[0];
      },
      appDl = pickBest(["app"]) || dated.find(d => !hasKind(d, ["pre", "rec", "doc"])) || dated[0] || null,
      mediaDl = pickBest(["pre", "rec"]) || null,
      docDl = pickBest(["doc"]) || null,
      primDate = typeof diyPrimaryDeadline === "function" && app ? safe(diyPrimaryDeadline(acct, app)?.date) : "",
      parts = typeof diyPartsOf === "function" && app ? diyPartsOf(acct, app) : (app?.parts || []),
      secPartDate = safe((parts.find(p => p.label && "主申请" !== p.label && p.deadline?.date)?.deadline?.date) || ""),
      mainDate = safe(primDate || app?.deadline || appDl?.d || ""),
      mediaDate = secPartDate || safe(mediaDl?.d) || mainDate,
      docDate = safe(docDl?.d) || mainDate;
    return { all: list, dated, appDl, mediaDl, docDl, mainDate, mediaDate, docDate };
  }
  function diyTaskIntent(title, tplId = "") {
    const byTpl = {
      "dt-lang": "lang", "dt-docs": "docs", "tpl-docs": "docs", "dt-cv": "cv",
      "dt-account": "account", "tpl-account": "account",
      "dt-ref": "ref", "tpl-ref": "ref",
      "dt-ps": "ps",
      "dt-submit": "submit", "tpl-submit": "submit",
      "dt-rep": "rep", "tpl-rep": "rep",
      "dt-rec": "rec",
      "dt-upload": "upload", "tpl-upload": "upload",
      "dt-live": "live", "tpl-live": "live",
      "dt-offer": "offer", "tpl-offer": "offer"
    };
    if (tplId && byTpl[tplId]) return byTpl[tplId];
    const s = String(title || "").trim();
    if (/语言直录|语言考试|语言冲刺|(?:报名|送分|寄送).*(?:雅思|托福|多邻国|德福|歌德|语言|TOEFL|IELTS|Duolingo|DET|PTE)|(?:雅思|托福|多邻国|德福|歌德|TOEFL|IELTS|Duolingo|DET|PTE).*送分/i.test(s)) return "lang";
    if (/收集护照|护照.*成绩单|中英文成绩单|在读.*证明|学位证明|证明材料|语言成绩单|(?:高中|本科|官方)?成绩单.*(?:认证|公证|翻译)|学历认证|\bWES\b|\bECE\b/i.test(s)) return "docs";
    if (/简历|\bCV\b/i.test(s) && !/作品集/.test(s)) return "cv";
    if (/注册.*(?:申请|系统|平台).*账号|注册.*账号并核对/.test(s)) return "account";
    if (/推荐人|推荐老师|推荐信/.test(s)) return "ref";
    if (/个人陈述|补充文书|\bPS\b|Personal\s*Statement/i.test(s)) return "ps";
    if (/敲定.*曲目|确定.*曲目|面试曲目单|核查.*预审曲目/.test(s)) return "rep";
    if (/预约录音|预审视频录制|预审录像录制|录制预审|录制预录像/.test(s)) return "rec";
    if (/作品集乐谱|工程音频|创作阐述|Artist\s*Statement|专业附加材料|(?:准备|整理|打磨|完成).{0,8}作品集|作品说明|portfolio\s*commentary/i.test(s)) return "portfolio";
    if (/上传.*(?:录像|视频|作品集)|提交.*(?:预审视频|预审录像|Acceptd|SlideRoom|Embark|DecisionDesk)|核对并提交「/i.test(s)) return "upload";
    if (/复核.*(?:网申|申请)|正式提交|(?:UCAS|Common\s*App|主网申).*(?:递交|提交)|(?:提交|完成|递交).{0,20}(?:主申请|申请表|网申)/i.test(s)) return "submit";
    if (/现场.*面试|线上面试|现场.*考试|线上考试.*行程|预约.{0,6}(?:试音|面试)|试音.{0,4}面试/.test(s)) return "live";
    if (/跟进录取结果|Offer\s*条件/i.test(s)) return "offer";
    if (/两个(?:独立|官网)截止日|奖学金(?:官网)?截止日|专业材料\/奖学金截止日|音乐系补充材料要求|专业端口两个官网截止日|核对当年截止|专业要求细节|专业开设情况/.test(s)) return "reqcheck";
    return "";
  }
  function diyTaskSemanticKey(acctId, item, acct = null) {
    if (item?.semanticKey) return String(item.semanticKey);
    const intent = diyTaskIntent(item?.title, item?.templateId);
    if (!intent) return "";
    if (["lang", "docs", "cv"].includes(intent)) return `stu:${acctId}:${intent}`;
    const appId = item?.appId || item?.applicationId || "",
      platMap = typeof C !== "undefined" ? C : {};
    let subId = item?.submissionId || "";
    const subLookup = id => id && typeof ea !== "undefined" ? (ea.of("submissions", acctId) || []).find(x => x.id === id) : null;
    if (!subId && appId && ["account", "ref", "ps", "submit"].includes(intent) && typeof ea !== "undefined") {
      const app = (ea.of("apps", acctId) || []).find(x => x.id === appId),
        p0 = (app?.parts || [])[0],
        sub = subLookup(p0?.submissionId);
      if (sub && platMap[sub.platform]?.shared) subId = sub.id;
    }
    const subObj = subLookup(subId);
    if (subId && "upload" === intent) return `sub:${subId}:upload`;
    if (subId && (!appId || !subObj || platMap[subObj.platform]?.shared) && ["account", "ref", "ps", "submit"].includes(intent)) return `sub:${subId}:${intent}`;
    if (appId) return `app:${appId}:${intent}`;
    return `stu:${acctId}:${intent}`;
  }
  function diyTaskScopeLabel(acct, task) {
    const acctId = acct?.id || task?.acct || "",
      apps = typeof ea !== "undefined" ? (ea.of("apps", acctId) || []) : [],
      appId = task?.appId || task?.applicationId || "";
    if (appId) {
      const app = apps.find(x => x.id === appId);
      if (app) return app.name || app.schoolName || "目标院校";
    }
    if (task?.submissionId && typeof ea !== "undefined") {
      const sub = (ea.of("submissions", acctId) || []).find(x => x.id === task.submissionId),
        platMap = typeof C !== "undefined" ? C : {};
      if (sub) {
        const lab = platMap[sub.platform]?.label || sub.name || sub.platform || "申请通道";
        return platMap[sub.platform]?.shared ? `${lab}（共用）` : lab;
      }
    }
    return "通用事项";
  }
  function diyTaskProvisional() {
    return false;
  }
  function diyOnboardingPage(acct, ent, ob) {
    const apps = ea.of("apps", acct.id),
      qCfg = diyTierQuotas(),
      firstApp = (ob.appId && apps.find(t => t.id === ob.appId)) || apps[0] || null,
      schools = ca(),
      openCnt = ua.openSchools(acct).length,
      stepDefs = [
        [1, "登记申请档案"],
        [2, "解锁第 1 所梦校"],
        [3, "语言与截止清单"],
        [4, "首校避坑排雷"],
        [5, "首校建档完成"]
      ],
      curStep = firstApp || ob.step <= 2 ? ob.step : 2;
    let body = "";
    if (1 === curStep) {
      const curCountries = acct.countries || "英国、美国",
        countryList = ["英国", "美国", "欧洲", "澳洲/加拿大"],
        gradeList = ["附中 / 高中在读", "本科大一 / 大二", "本科大三 / 大四", "研究生 / 已毕业"],
        curGrade = acct.grade || "",
        langVal = (acct.lang || "").trim(),
        langPresets = ["IELTS 5.5", "IELTS 6.0", "IELTS 6.5", "IELTS 7.0", "TOEFL 85", "暂未出分"],
        focusPresets = ["官方曲目单与预审要求", "语言冲刺与时间规划", "文书与推荐信准备", "了解导师1v1把关 / 全程申请"],
        curFocus = acct.budgetNote || "",
        wxDone = !!acct.wechatAdded,
        advQr = ea.cfg?.qr,
        advWx = (ea.cfg?.advisorWechat || "").trim(),
        hasAdvContact = !!(advQr || advWx);
      body = `<form id="diyObStep1Form" class="stack">
        <div>
          <span class="diy-badge">第 1 步 / 共 5 步 · 30 秒填好基础方向</span>
          <h2 style="margin:8px 0 4px;color:var(--accent)">你好，${a(acct.name)}！先定下你的专业和目标国家</h2>
          <p class="small muted" style="margin:0">填完专业、意向国家和当前语言成绩，下一步直接挑开设你这个方向的音乐学院（覆盖英·美·欧·亚·澳 75+ 所），顺手算清语言还差几分。</p>
        </div>
        <div class="card stack tight">
          <b class="small" style="color:var(--accent)">1. 意向留学国家 / 地区（点击即可选中，支持多选）</b>
          <div class="row" style="gap:8px;flex-wrap:wrap">${countryList.map(t => {
            const on = curCountries.includes(t);
            return `<button type="button" class="diy-ob-chip ${on ? "on" : ""}" data-act="diy-ob-country" data-val="${a(t)}">${on ? "✓ " : "+ "}${a(t)}</button>`;
          }).join("")}</div>
          <input class="input mt8" name="countries" value="${a(curCountries)}" placeholder="如 英国、美国、德国">
        </div>
        <div class="form-grid">
          ${Le("level", "申请学位层次", acct.level || "PG", "select", { options: us })}
          ${Le("majorId", "主申专业方向（决定推荐院校）", acct.majorId || "piano", "select", { options: cs() })}
          ${Le("season", "目标入学季", acct.season || "2027 Fall")}
          ${Le("currentSchool", "目前就读学校与专业", acct.currentSchool || "", "text", { placeholder: "如 星海音乐学院 · 流行演唱 / 某附中钢琴科" })}
        </div>
        <div class="card stack tight">
          <b class="small" style="color:var(--accent)">2. 当前就读年级 / 阶段与语言成绩</b>
          <div class="row" style="gap:8px;flex-wrap:wrap">${gradeList.map(t => {
            const on = curGrade === t;
            return `<button type="button" class="diy-ob-chip ${on ? "on" : ""}" data-act="diy-ob-grade" data-val="${a(t)}">${on ? "✓ " : ""}${a(t)}</button>`;
          }).join("")}</div>
          <input type="hidden" name="grade" value="${a(curGrade)}">
          <div class="tiny muted2 mt8">当前语言分数（第 3 步对照目标校直录线算分差；还没考可点「暂未出分」）：</div>
          <div class="row" style="gap:8px;flex-wrap:wrap">${langPresets.map(t => {
            const on = "暂未出分" === t ? !langVal : langVal === t;
            return `<button type="button" class="diy-ob-chip ${on ? "on" : ""}" data-act="diy-ob-lang" data-val="${a("暂未出分" === t ? "" : t)}">${on ? "✓ " : ""}${a(t)}</button>`;
          }).join("")}</div>
          <input class="input mt8" name="lang" value="${a(langVal)}" placeholder="如 IELTS 6.0 (单项5.5) / TOEFL 80；暂未出分可留空">
        </div>
        <div class="diy-wx-card ${wxDone ? "done" : ""}">
          <div class="row between" style="gap:16px;flex-wrap:wrap;align-items:center">
            <div style="flex:1 1 340px;min-width:0" class="stack tight">
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <span class="diy-badge ${wxDone ? "" : "pro"}" style="${wxDone ? "background:#D1FAE5;color:#065F46" : ""}">${wxDone ? "✓ 已登记顾问微信对接" : "顾问联系方式 · 按需沟通申请问题"}</span>
              </div>
              <b style="color:var(--accent);font-size:14.5px">留下微信号，选校拿不准时直接问枫琴顾问</b>
              <div class="form-grid mt8">
                <div class="field"><label>你的微信号（填写「同手机号」可自动填入）</label><input class="input" name="wechat" value="${a(acct.wechat || "")}" placeholder="输入微信号，方便顾问联系"></div>
                <div class="field"><label>你目前最关注的申请问题（可点选下方标签）</label><input class="input" name="budgetNote" value="${a(curFocus)}" placeholder="如 伯克利/英皇选校梯度、曲目单审核、全程辅导了解"></div>
              </div>
              <div class="row" style="gap:6px;flex-wrap:wrap">${focusPresets.map(t => {
                const on = curFocus.includes(t);
                return `<button type="button" class="diy-ob-chip ${on ? "on" : ""}" style="font-size:11.5px;padding:4px 10px" data-act="diy-ob-focus" data-val="${a(t)}">${on ? "✓ " : "+ "}${a(t)}</button>`;
              }).join("")}</div>
              <div class="row mt8" style="gap:8px;flex-wrap:wrap">
                ${advWx ? `<button type="button" class="btn sm" data-act="diy-copy-wx">复制顾问微信号：${a(advWx)}</button>` : ""}
                <button type="button" class="btn sm ${wxDone ? "ok-done" : ""}" data-act="diy-ob-wx-added">${hasAdvContact ? (wxDone ? "✓ 已添加顾问微信" : "＋ 我已扫码 / 搜索添加顾问微信") : (wxDone ? "✓ 已登记，请顾问联系我" : "留下微信号，请顾问联系我")}</button>
                <input type="hidden" name="wechatAdded" value="${wxDone ? "1" : ""}">
              </div>
            </div>
            ${ba("lg")}
          </div>
        </div>
        <div class="notice ok" style="align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>${I("check")}<div><strong>已按「${a(ot(acct.majorId))}」筛出全球音乐学院库（当前共 ${schools.length} 所）</strong>免费体验版赠送 <b>${ent.allSchools ? "全库不限" : ent.schoolQuota + " 个自选永久解锁名额"}</b>，下一步挑你的第 1 所目标校！</div></div>
          <button class="btn primary" type="submit">保存档案，下一步选第 1 所目标校 →</button>
        </div>
      </form>`;
    } else if (2 === curStep) {
      const recRes = diyRecommendSchools(acct, diyObSchoolQ),
        recList = recRes.recommended,
        otherList = recRes.otherSchools,
        defSchoolId = firstApp?.schoolId || recList[0]?.school.id || otherList[0]?.school.id || "",
        canFreeUnlock = !ent.readOnly && (ent.allSchools || ent.unlockedSchoolIds.length < ent.schoolQuota),
        renderPick = ({ school: t, tag: g }) => {
          const isOpen = ua.school(acct, t.id),
            isSel = defSchoolId === t.id,
            logoHtml = "function" == typeof fqSchoolLogo ? fqSchoolLogo(t, 36, isOpen || isSel ? "ok" : "locked") : `<span class="abbr" style="${isOpen || isSel ? "background:#059669" : ""}">${a(t.abbr || "")}</span>`;
          return `<label class="diy-pick ${isSel ? "sel" : ""}"><input type="radio" name="schoolId" value="${a(t.id)}" ${isSel ? "checked" : ""} ${!isOpen && !canFreeUnlock ? "disabled" : ""}>${logoHtml}<span style="flex:1"><b>${a(t.en)}</b> <span class="small muted">${a(t.zh || "")}</span> ${g ? `<span class="tag" style="background:#ECFDF5;color:#065F46;border:1px solid #A7F3D0">${a(g)}</span>` : ""}<br><span class="tiny muted2">${a(t.country || "")}${t.city_zh ? " · " + a(t.city_zh) : ""}${t.system ? " · 申请通道：" + a(t.system) : ""}</span></span>${isOpen ? '<span class="pill ok">✓ 已解锁</span>' : canFreeUnlock ? `<span class="pill info plain">🎁 使用解锁名额 (剩 ${ent.schoolQuota - openCnt}/${ent.schoolQuota})</span>` : '<span class="pill plain">名额已满</span>'}</label>`;
        };
      body = `<form id="diyObStep2Form" class="stack">
        <div class="row between" style="flex-wrap:wrap;gap:10px;align-items:flex-end">
          <div>
            <span class="diy-badge">第 2 步 / 共 5 步 · 自选解锁名额（已用 ${openCnt} / ${ent.allSchools ? "全库" : ent.schoolQuota} 所）</span>
            <h2 style="margin:8px 0 4px;color:var(--accent)">「${a(ot(acct.majorId))}」方向，先挑你的第 1 所目标校</h2>
            <p class="small muted" style="margin:0">已优先把开设 <b>${a(ot(acct.majorId))}（${a(wa(acct.level))}）</b> 的意向国家院校排在前面；选好 1 所立刻解锁中英官方要求。</p>
          </div>
          <input class="input" style="max-width:260px" data-act="diy-ob-sch-q" value="${a(diyObSchoolQ)}" placeholder="搜索中英文校名">
        </div>
        <div style="max-height:360px;overflow:auto;padding-right:4px">
          ${recList.length ? recList.map(renderPick).join("") : `<div class="small muted" style="padding:10px 4px">没有找到匹配「${a(diyObSchoolQ)}」的本专业推荐院校，可查看下方全部院校或自主填写。</div>`}
          ${otherList.length ? `<details class="mt8" ${!recList.length && diyObSchoolQ ? "open" : ""}><summary class="tiny" style="cursor:pointer;color:var(--muted);font-weight:700;padding:6px 4px">展开其余 ${otherList.length} 所院校（未开设「${a(ot(acct.majorId))}」直属方向或其他地区院校）</summary>${otherList.map(renderPick).join("")}</details>` : ""}
          <label class="diy-pick ${!defSchoolId ? "sel" : ""}"><input type="radio" name="schoolId" value="" ${!defSchoolId ? "checked" : ""}><span class="abbr" style="background:#8E8798">＋</span><span style="flex:1"><b>自主输入其他音乐院校</b><br><span class="tiny muted2">如德国/奥地利国立音乐学院或综合大学音乐学院，不占用院校库解锁名额</span></span></label>
        </div>
        <div class="form-grid">
          ${Le("customName", "若选自主输入：院校名称", firstApp && !firstApp.schoolId ? firstApp.name : "", "text", { placeholder: "如 Universität Mozarteum Salzburg" })}
          ${Le("program", "目标项目 / 专业方向名称", firstApp?.program || ot(acct.majorId))}
        </div>
        <div class="row between" style="flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid var(--line)">
          <button type="button" class="btn" data-act="diy-ob-goto" data-step="1">← 返回修改专业/国家</button>
          <button type="submit" class="btn primary">✓ 解锁并设为我的第 1 所目标校 →</button>
        </div>
      </form>`;
    } else if (3 === curStep) {
      if (firstApp.schoolId && ua.school(acct, firstApp.schoolId) && diyNeedSchoolLoad(acct, firstApp.schoolId)) {
        diyLoadSchool(firstApp.schoolId);
        body = `<div class="panel-body">${Me("正在读取该校官方招生要求与截止日期…")}</div>`;
      } else {
        const clauses = fa(acct, firstApp).filter(t => diyHasVisibleText(t.zh)),
          dls = firstApp.schoolId ? mt({ schoolId: firstApp.schoolId, level: firstApp.level || acct.level, majorId: firstApp.majorId || acct.majorId }) : [],
          langRes = diyLangCheck(acct, firstApp),
          candTasks = diyCandidateTasks(acct, firstApp),
          existTasks = ea.of("tasks", acct.id).filter(tk => "na" !== tk.status),
          audClause = clauses.find(t => ["audition", "portfolio"].includes(t.cat)) || clauses[0],
          stepSch = firstApp.schoolId ? schools.find(x => x.id === firstApp.schoolId) || null : null,
          stepLogoHtml = "function" == typeof fqSchoolLogo ? fqSchoolLogo(stepSch || firstApp, 44, "ok") : "",
          stepPortalStrip = stepSch && ua.school(acct, stepSch.id) && "function" == typeof fqPortalStripHtml ? fqPortalStripHtml(stepSch, firstApp.level || acct.level, { max: 3 }) : "";
        body = `<form id="diyObStep3Form" data-app="${a(firstApp.id)}" class="stack">
          <div class="fq-sch-cell" style="align-items:flex-start">
            ${stepLogoHtml}
            <div>
              <span class="diy-badge" style="background:#ECFDF5;color:#065F46;border:1px solid #6EE7B7">✓ 已解锁首校 · 第 3 步 / 共 5 步：语言比对与官网截止清单</span>
              <h2 style="margin:8px 0 4px;color:var(--accent)">「${a(firstApp.name)}」核心门槛与准备清单已对齐</h2>
              <p class="small muted" style="margin:0">语言差距、曲目/作品集要点与学校官网截止日期已整理就绪。</p>
            </div>
          </div>
          <div class="grid cols-main">
            <div class="stack tight">
              <div class="card" style="border-color:${"gap" === langRes.status ? "#F59E0B" : "ok" === langRes.status ? "#34D399" : "var(--line)"};background:${"gap" === langRes.status ? "#FFFBEB" : "ok" === langRes.status ? "#ECFDF5" : "#fff"}">
                <div class="row between"><b class="small" style="color:${"ok" === langRes.status ? "#065F46" : "var(--accent)"}">${"gap" === langRes.status ? "⚠️ 语言分差提醒" : "ok" === langRes.status ? "✓ 语言成绩已达直录要求" : "ℹ️ 语言成绩比对结果"}</b><span class="tag">${"ok" === langRes.status ? "已达标" : "已对照直录线"}</span></div>
                <div class="small mt8" style="line-height:1.65">${a(langRes.text)}</div>
              </div>
              <div class="card stack tight">
                <div class="row between"><b class="small" style="color:var(--accent)">🎹 核心专业要求与申请通道摘要（共匹配 ${clauses.length} 项）</b>${clauses.length ? '<span class="pill ok">✓ 教研核实</span>' : ""}</div>
                <div class="small" style="line-height:1.65;max-height:125px;overflow:auto">${diyHasVisibleText(audClause?.zh) ? y(audClause.zh) : '<span class="muted">已关联本校申请框架；稍后进入单校「院校要求」页面可随时展开阅读完整中英文要求。</span>'}</div>
                ${stepPortalStrip ? `<div style="border-top:1px solid var(--line);padding-top:8px"><div class="tiny muted2">🔗 本校官方网申直达入口：</div>${stepPortalStrip}</div>` : ""}
                <div style="border-top:1px solid var(--line);padding-top:8px" class="small">
                  <b>📅 官网截止日期：</b>${dls.length ? dls.map(t => `<span class="tag" style="margin:2px 4px 2px 0">${a(t.p || "主申请")}：<b>${t.d ? a(p(t.d)) : "待公布"}</b></span>`).join("") : `主通道 ${a(firstApp.system || "学校官网网申")} ${diySafeDate(firstApp.deadline) ? a(p(firstApp.deadline)) : "待填写"}`}
                  <div class="tiny muted2 mt8">主网申与预审作品集若分设两个截止日，启航版 ¥599 起支持一校多通道独立截止追踪。</div>
                </div>
              </div>
            </div>
            <div class="card stack tight">
              <div class="row between"><b class="small" style="color:var(--accent)">📋 首校准备清单</b><span class="tiny" style="color:${candTasks.length ? "var(--muted)" : "#065F46;font-weight:700"}">${candTasks.length ? `推荐勾选 ${candTasks.length} 项` : `✓ 已建好 ${existTasks.length} 项清单`}</span></div>
              ${candTasks.length ? `<div class="stack tight" style="max-height:250px;overflow:auto">${candTasks.map((t, e) => `<label class="row small" style="gap:8px;align-items:flex-start;padding:7px 9px;border:1px solid #A7F3D0;border-radius:10px;background:#F0FDF4"><input type="checkbox" name="ob_pick_${e}" checked style="margin-top:3px;accent-color:#059669"><div style="flex:1;min-width:0"><b style="color:#065F46">${a(t.title)}</b><div class="tiny muted2">官网截止：${t.due ? p(t.due) : "待定"}</div></div><input type="hidden" name="ob_due_${e}" value="${a(t.due)}"></label>`).join("")}</div>` : `<div class="notice ok">${I("check")}<div><b>${existTasks.length}</b> 项准备事项已就绪，可继续查看首校避坑指南。</div></div>`}
              <button type="submit" class="btn ${candTasks.length ? "primary" : "ok-done"} mt8" style="width:100%">${candTasks.length ? "✓ 确认生成准备清单，下一步 →" : "✓ 清单已就绪，继续下一步 →"}</button>
            </div>
          </div>
          <div class="row between" style="padding-top:6px;border-top:1px solid var(--line)">
            <button type="button" class="btn" data-act="diy-ob-goto" data-step="2">← 更换首所目标校</button>
          </div>
        </form>`;
      }
    } else if (4 === curStep) {
      const tips = diyBuildObPitfalls(acct, firstApp),
        allDedupTasks = ea.of("tasks", acct.id),
        taskTitles = new Set(allDedupTasks.map(tk => (tk.title || "").trim())),
        taskSemKeys = new Set(allDedupTasks.map(tk => diyTaskSemanticKey(acct.id, tk, acct)).filter(Boolean)),
        isTipDone = tip => taskTitles.has(tip.task) || !!(tip.semanticKey && taskSemKeys.has(tip.semanticKey)),
        adoptedCnt = tips.filter(isTipDone).length;
      body = `<div class="stack">
        <div class="row between" style="flex-wrap:wrap;gap:10px">
          <div>
            <span class="diy-badge pro">第 4 步 / 共 5 步 · 首校避坑排雷 &amp; AI 留学助手（含 ${ent.aiFlashLimit} 次免费体验）</span>
            <h2 style="margin:8px 0 4px;color:var(--accent)">申请「${a(firstApp.name)}」最容易忽略的 3 个关键细节</h2>
            <p class="small muted" style="margin:0">可按需加入待办清单（已覆盖 ${adoptedCnt}/3 项），或打开右侧 AI 助手提问。</p>
          </div>
          <button type="button" class="btn sm primary" data-act="diy-ob-open-ai" data-app="${a(firstApp.id)}">✨ 打开 AI 助手咨询本校细节</button>
        </div>
        <div class="stack tight">
          ${tips.map(t => {
            const done = isTipDone(t);
            return `<div class="card row between" style="gap:14px;flex-wrap:wrap;align-items:center;${done ? "border-color:#6EE7B7;background:#F0FDF4" : ""}">
              <div style="flex:1 1 360px;min-width:0">
                <div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill ${done ? "ok" : "err"}">${done ? "✓ 已涵盖" : a(t.badge)}</span><b style="color:${done ? "#065F46" : "var(--accent)"}">${a(t.title)}</b></div>
                <p class="small muted mt8" style="margin-bottom:0;line-height:1.65">${a(t.desc)}</p>
              </div>
              <button type="button" class="btn sm ${done ? "ok-done" : "primary"}" data-act="diy-ob-adopt-tip" data-app="${a(firstApp.id)}" data-scope-app="${a(t.appId ?? firstApp.id)}" data-sub="${a(t.submissionId || "")}" data-sem="${a(t.semanticKey || "")}" data-title="${a(t.task)}" data-due="${a(t.due)}" ${done ? "disabled" : ""}>${done ? "✓ 已包含在清单" : "＋ 加入待办清单"}</button>
            </div>`;
          }).join("")}
        </div>
        <div class="row between" style="flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid var(--line)">
          <button type="button" class="btn" data-act="diy-ob-goto" data-step="3">← 返回上一步</button>
          <button type="button" class="btn ${adoptedCnt > 0 ? "ok-done" : "primary"}" data-act="diy-ob-complete">✓ 完成首校设置 →</button>
        </div>
      </div>`;
    } else {
      const appName = firstApp?.name || "首所目标音乐院校",
        appTasksCnt = ea.of("tasks", acct.id).filter(tk => "na" !== tk.status).length || (firstApp ? diyAppTasks(acct, firstApp.id).length : 0),
        remUnlock = ent.allSchools ? "全库不限" : Math.max(0, ent.schoolQuota - openCnt) + " 所",
        isPaidNow = "free" !== ent.planEffective,
        isEscortNow = "escort_1299" === ent.planEffective,
        doneSch = firstApp?.schoolId ? schools.find(x => x.id === firstApp.schoolId) || null : null,
        doneLogoHtml = "function" == typeof fqSchoolLogo ? fqSchoolLogo(doneSch || firstApp, 36, "ok") : "",
        donePortals = doneSch && ua.school(acct, doneSch.id) && "function" == typeof fqPortalStripHtml ? fqPortalStripHtml(doneSch, firstApp.level || acct.level, { max: 3 }) : "";
      body = `<div class="stack">
        <div class="fq-grad-plum" style="padding:22px 24px">
          ${diyWmLogo()}
          <div class="fq-grad-inner row between" style="gap:16px;flex-wrap:wrap;align-items:center">
            <div style="flex:1 1 380px">
              <span class="diy-badge" style="background:#059669;color:#ECFDF5">✓ 首校建档 100% 完成 · 个人工作台已就绪</span>
              <h2 style="margin:8px 0 6px;color:#fff;font-size:21px">恭喜 ${a(acct.name)}！你已完成「${a(appName)}」全套申请规划设置</h2>
              <div class="small" style="color:rgba(255,255,255,.9)">已解锁院校要求 <b>${openCnt} / ${ent.allSchools ? "全库" : ent.schoolQuota} 所</b>（剩余可解锁：<b>${remUnlock}</b>） · 已生成 <b>${appTasksCnt} 项</b> 准备清单 · ${isPaidNow ? `当前方案：<b>${a(diyPlanMeta(ent).name)}</b>` : `免费体验版共含 <b>${qCfg.free} 所</b> 院校解锁名额`}。</div>
            </div>
            <button type="button" class="btn ok-done" data-act="diy-ob-finish" data-href="#/home">进入工作台</button>
          </div>
        </div>
        ${donePortals ? `<div class="card"><div class="fq-sch-cell">${doneLogoHtml}<div><b class="small" style="color:var(--accent)">「${a(appName)}」申请平台一键直达</b></div></div>${donePortals}</div>` : ""}

        <div class="small"><a class="diy-membership-link" href="#/membership">${isEscortNow ? "查看我的尊享护航权益与导师 1v1 预约 →" : "查看完整会员方案（多校联申主推 ¥899）→"}</a></div>
      </div>`;
    }

    return `<div class="diy-ob-shell"><div class="diy-ob-box stack">
      <div class="panel" style="padding:16px 20px">
        <div class="row between" style="flex-wrap:wrap;gap:10px">
          <div class="row" style="gap:10px"><img src="${a(e)}" alt="Fantasme" style="width:36px;height:34px;object-fit:contain"><div><b style="color:var(--accent);font-size:15px">枫琴申请工作站 · 规划你的第一所目标音乐学院</b></div></div>
          ${curStep < 5 ? `<button type="button" class="btn sm" data-act="diy-ob-skip">稍后继续，先看工作台 ✕</button>` : '<span class="pill ok">✓ 已完成引导</span>'}
        </div>
        <div class="diy-ob-steps">
          ${stepDefs.map(([t, s]) => {
            const isDone = t < curStep || 5 === curStep,
              isCurr = curStep === t && 5 !== curStep;
            return `<button type="button" class="diy-ob-step ${isDone ? "done" : isCurr ? "curr" : ""}" data-act="diy-ob-goto" data-step="${t}"><b class="tiny" style="display:block;color:${isDone ? "#065F46" : isCurr ? "var(--focus)" : "var(--muted)"}">${isDone ? "✓ " : ""}第 ${t} 步</b><span class="small" style="font-weight:700;color:${isDone ? "#065F46" : "var(--fg)"}">${a(s)}</span></button>`;
          }).join("")}
        </div>
      </div>
      <div class="panel" style="padding:22px 24px"><div id="diyStatus" role="status" aria-live="polite"></div>${body}</div>
    </div></div>`;
  }
  function ka() {
    const s = ha(),
      i = Ps(),
      d = document.getElementById("app"),
      ent = diyEnt(s),
      pm = diyPlanMeta(ent),
      ro = ent.readOnly,
      ob = diyObState(s),
      autoOb = ("home" === i.name || !i.name) && !ro && "free" === ent.planEffective && 0 === ea.of("apps", s.id).length && !ob.skipped && !ob.dismissed && !ob.completedAt;
    if (!ro && ("onboarding" === i.name || autoOb)) {
      d.innerHTML = diyOnboardingPage(s, ent, ob), document.body.classList.remove("nav-open");
      return;
    }
    let n = "";
    try {
      switch (i.name) {
        case "home":
        default:
          n = Ia(s);
          break;
        case "apps":
          n = function (t) {
            const e = ea.of("apps", t.id).sort((e, s) => $(diyPrimaryDeadline(t, e).date, diyPrimaryDeadline(t, s).date)),
              s = e.map(e => {
                const s = ua.school(t, e.schoolId),
                  i = diyAppTasks(t, e.id),
                  d = i.filter(t => "done" === t.status).length,
                  n = diyPartsOf(t, e),
                  o = diyPrimaryDeadline(t, e),
                  l = s ? diyLangCheck(t, e) : null;
                return `<tr class="click" data-act="go" data-href="#/app/${a(e.id)}"><td><div class="fq-sch-cell">${fqSchoolLogo(dt(e.schoolId) || e, 28, s ? "ok" : "")}<div><div class="td-main">${a(e.name)}</div><div class="td-sub">${a(e.program || "")}</div></div></div></td><td class="small">${a(n.map(t => t.platformName).join(" + ") || e.system || "—")}</td><td><span class="pill ${5 === (e.stage || 0) ? "ok" : "info"}">${Js[e.stage || 0]}</span></td><td>${o.date ? b(o.date, 14) : '<span class="muted2">待官网公布</span>'}</td><td>${i.length && d === i.length ? `<span class="pill ok">✓ ${d}/${i.length}</span>` : `${d} / ${i.length}`}</td>
                <td>${s ? "ok" === l.status ? '<span class="pill ok">✓ 达标</span>' : "gap" === l.status ? '<span class="pill err">有分差</span>' : t.lang ? `<span class="small">${a(t.lang)}</span>` : '<span class="pill warn">未填成绩</span>' : `<span class="muted2" title="解锁该校要求后自动比对">${Xs.replace("ui-icon", 'ui-icon" style="width:13px;height:13px')}</span>`}</td>
                <td>${s ? '<span class="pill ok">✓ 名校库</span>' : '<span class="pill plain">自主添加/待解锁</span>'}</td></tr>`;
              }).join("");
            return `<div class="page-head"><div><h2>我的申请院校<em>Applications</em></h2><p>已建档 ${e.length} / ${ro ? "只读保留" : ent.appLimit} 所 · ${a(t.season || "")} · ${a(wa(t.level))} · ${a(ot(t.majorId))}</p></div><div class="page-actions"><button class="btn" data-act="diy-share-card">生成选校清单卡</button>${!ro ? `<button class="btn primary" data-act="diy-app-new">${I("plus")} 添加目标院校</button>` : ""}</div></div>
            <section class="panel"><div class="table-wrap"><table><thead><tr><th>院校 · 项目</th><th>申请通道</th><th>当前阶段</th><th>官网截止日</th><th>准备事项</th><th>语言比对</th><th>要求库</th></tr></thead><tbody>${s || `<tr><td colspan="7">${Me("还没有添加目标院校", "点击右上角「添加目标院校」从全球音乐学院库导入或自主填写")}</td></tr>`}</tbody></table></div></section>`;
          }(s);
          break;
        case "app":
          n = diyAppPage(s, i.a, i.b || "overview");
          break;
        case "tasks":
          n = function (t) {
            const e = ea.of("tasks", t.id),
              s = e.filter(t => !["done", "na"].includes(t.status)),
              i = [["已逾期事项", s.filter(t => diyTaskDue(t) && u(diyTaskDue(t)) < 0)], ["14 天内到期", s.filter(t => diyTaskDue(t) && u(diyTaskDue(t)) >= 0 && u(diyTaskDue(t)) <= 14)], ["后续规划与未定日期", s.filter(t => !diyTaskDue(t) || u(diyTaskDue(t)) > 14)], ["✓ 已完成 / 不适用", e.filter(t => ["done", "na"].includes(t.status))]];
            return `<div class="page-head"><div><h2>准备任务清单<em>Tasks</em></h2><p>跨院校与共用网申通道事项统一管理</p></div><div class="page-actions"><button class="btn" data-act="diy-ai-card" data-kind="check">AI 检查遗漏事项</button>${!ro ? `<button class="btn primary" data-act="diy-task-new">${I("plus")} 新建任务</button>` : ""}</div></div>
            <div class="stack">${i.filter(t => t[1].length).map(([t, e]) => `<section class="panel"><div class="panel-head"><div><h3>${a(t)}</h3></div><span class="count">${e.length}</span></div>${xa(0, e.sort((t, e) => $(diyTaskDue(t), diyTaskDue(e))))}</section>`).join("") || `<section class="panel"><div class="panel-body">${Me("还没有待办事项", "可在「院校详情 · 院校要求」生成准备清单，或点击右上角新建")}</div></section>`}</div>`;
          }(s);
          break;
        case "timeline":
          n = function (t) {
            const e = ea.of("apps", t.id),
              s = [
                ...e.flatMap(e => diyPartsOf(t, e).filter(t => t.deadline?.date).map(t => ({
                  date: t.deadline.date,
                  t: `${e.name} · ${t.label}截止（${t.platformName}）`,
                  s: "学校官网截止日",
                  kind: "dl",
                  href: "#/app/" + e.id
                }))),
                ...ea.of("rounds", t.id).filter(t => t.date || t.deadline).map(t => ({
                  date: t.date || t.deadline,
                  t: `${$a(e.find(e => e.id === t.applicationId))} · ${L[t.kind]?.label || "面试/作品"}`,
                  s: [t.platform, t.location].filter(Boolean).join(" · ") || "专业考核节点",
                  kind: "dl",
                  href: "#/app/" + t.applicationId + "/audition"
                })),
                ...ea.of("tasks", t.id).filter(t => diyTaskDue(t) && !["done", "na"].includes(t.status)).map(tk => ({
                  date: diyTaskDue(tk),
                  t: tk.title,
                  s: diyTaskScopeLabel(t, tk),
                  kind: "task",
                  href: "#/tasks"
                }))
              ].sort((t, e) => $(t.date, e.date)).reduce((t, e) => ((t[e.date.slice(0, 7)] ||= []).push(e), t), {});
            return `<div class="page-head"><div><h2>申请时间线<em>Timeline</em></h2><p>按月汇总各平台官网截止日、预审/面试与待办节点</p></div></div>
            <div class="stack">${Object.entries(s).map(([t, e]) => `<section class="panel"><div class="panel-head"><div><h3>${a(t.replace("-", " 年 "))} 月</h3></div><span class="count">${e.length}</span></div><div class="list">${e.map(t => `<div class="item click" data-act="go" data-href="${a(t.href)}"><div class="mark ${"dl" === t.kind || u(t.date) < 0 ? "err" : u(t.date) <= 7 ? "warn" : ""}">${I("dl" === t.kind ? "flag" : "checksq")}</div><div class="main"><div class="title">${a(t.t)}</div><div class="meta">${a(t.s || "")}</div></div><div class="side"><b class="small ${h(t.date)}">${p(t.date)}</b><span class="tiny muted2">${v(t.date)}</span></div></div>`).join("")}</div></section>`).join("") || `<section class="panel"><div class="panel-body">${Me("还没有关键时间节点", "添加目标院校或准备事项后自动按月汇总")}</div></section>`}</div>`;
          }(s);
          break;
        case "recommenders":
          n = diyRecommendersPage(s);
          break;
        case "docs":
          n = diyDocsPage(s);
          break;
        case "files":
          n = function (t) {
            const e = ea.of("mats", t.id),
              s = ea.of("apps", t.id),
              i = { todo: ["未开始", "plain"], doing: ["准备中", "warn"], collecting: ["收集中", "warn"], done: ["✓ 已就绪", "ok"], approved: ["✓ 已定稿", "ok"] };
            return `<div class="page-head"><div><h2>申请材料与作品集云盘<em>Cloud Materials</em></h2><p>集中管理成绩单、预审录像与作品集网盘分享链接</p></div><div class="page-actions">${!ro ? `<button class="btn primary" data-act="diy-mat-new">${I("plus")} 登记云盘材料</button>` : ""}</div></div>
            <section class="panel"><div class="table-wrap"><table><thead><tr><th>材料名称</th><th>关联院校</th><th>准备状态</th><th>云盘链接</th><th>备注</th><th></th></tr></thead><tbody>${e.map(t => {
              const e = i[t.status] || ["未开始", "plain"],
                d = (t.applicationIds || []).map(t => s.find(e => e.id === t)?.name).filter(Boolean);
              return `<tr><td class="td-main">${a(t.title)}</td><td class="small">${a(d.length ? d.join("、") : "通用材料")}</td><td><span class="pill ${e[1]}">${e[0]}</span></td><td>${S(t.link) ? `<a href="${a(S(t.link))}" target="_blank" rel="noopener noreferrer">打开云盘 ${I("external")}</a>` : '<span class="muted2">—</span>'}</td><td class="small">${a(t.note || "")}</td><td>${!ro ? `<button class="btn sm ghost" data-act="diy-mat-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`;
            }).join("") || `<tr><td colspan="6">${Me("还没有登记任何云盘材料链接")}</td></tr>`}</tbody></table></div></section>`;
          }(s);
          break;
        case "library":
          n = diyLibraryPage(s, i.a);
          break;
        case "ai":
          n = diyAiPage(s);
          break;
        case "report":
          n = diyReportPage(s);
          break;
        case "membership":
          n = diyMembershipPage(s);
          break;
        case "profile":
          n = function (t) {
            const e = pa(t),
              reqMap = { voucher: "资深导师 1v1 把关预约", service: "会员与全程服务咨询", school: "院校要求咨询", template: "申请模板咨询", report: "进度报告咨询" };
            return `<div class="page-head"><div><h2>我的申请档案<em>Profile</em></h2><p>注册手机号 ${a(diyMaskPhone(t))}（登录凭证）</p></div><div class="page-actions">${!ro ? `<button class="btn" data-act="go" data-href="#/onboarding">首校 5 步向导</button>` : ""}<button class="btn" data-act="diy-export">${I("download")} 导出个人备份</button><button class="btn primary" data-act="go" data-href="#/membership">会员与兑换码</button></div></div>
            <div class="grid cols-main"><section class="panel"><div class="panel-head"><div><h3>${I("user")} 个人申请档案</h3></div>${!ro ? `<button class="btn sm primary" data-act="diy-profile-edit">${I("edit")} 编辑档案</button>` : ""}</div><div class="panel-body">
              ${[["姓名", t.name], ["微信号", (t.wechat || "未填写") + (t.wechatAdded ? "（✓ 已添加顾问微信）" : "")], ["申请学位层次", wa(t.level)], ["目标入学季", t.season], ["主申专业方向", ot(t.majorId)], ["当前年级 / 阶段", t.grade], ["目前学校 / 专业", t.currentSchool], ["意向国家 / 地区", t.countries], ["当前语言成绩", t.lang], ["重点关注需求", t.budgetNote]].map(([t, e]) => `<div class="diy-kv"><span>${t}</span><b>${a(e || "—")}</b></div>`).join("")}</div></section>
            <div class="stack">
              <section class="panel"><div class="panel-head"><div><h3>${I("shield")} 会员权益概览</h3></div><span class="diy-badge ${pm.cls}">${a(pm.name)}</span></div><div class="panel-body small" style="line-height:1.9">
                有效期：<b>${ent.expiresAt ? p(ent.expiresAt) + (ent.readOnly ? "（已到期 · 只读保护）" : `（剩余 ${ent.daysLeft} 天）`) : "永久免费体验"}</b><br>
                目标院校建档上限：<b>${ro ? "只读保留" : ent.appLimit + " 所"}</b> · 名校要求解锁名额：<b>${ent.allSchools ? "全库畅查" : `${ua.openSchools(t).length} / ${ent.schoolQuota} 所`}</b><br>
                跨校曲目 / 推荐信进度 / 文书历史稿：<b>${ent.hasRepertoire ? "✓ 已全部开放" : "联申进阶版 ¥899+ 开放"}</b><br>
                AI 留学助手额度：<b>常规辅导 ${ent.aiFlashLimit} 次 / 深度精修 ${ent.aiProLimit} 次</b>
                ${e.length ? `<div class="mt16" style="color:#065F46;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:10px;padding:8px 10px">✓ 已提交顾问跟进事项：${e.map(t => a(reqMap[t.kind] || "顾问咨询跟进")).join("、")}</div>` : ""}
              </div></section>
              <section class="panel"><div class="panel-head"><div><h3>账号与数据管理</h3></div></div><div class="panel-body stack tight"><button class="btn" data-act="diy-pw">修改登录密码</button><button class="btn" data-act="diy-export">导出个人全量申请备份</button><button class="btn danger" data-act="diy-delete-self">注销账号（彻底删除个人全部数据）</button></div></section>
            </div></div>`;
          }(s);
      }
    } catch (t) {
      console.error(t), n = `<div class="notice err">${I("alert")}<div><strong>页面加载异常</strong>${a(t.message)}</div></div>`;
    }
    const o = "app" === i.name ? "apps" : i.name,
      r = function (t) {
        const e = ea.of("tasks", t.id).filter(t => !["done", "na"].includes(t.status)).length,
          s = ua.openSchools(t).length;
        return [
          ["home", "home", "工作台"],
          ["apps", "book", "我的申请", ea.of("apps", t.id).length],
          ["tasks", "checksq", "准备任务", e],
          ["timeline", "calendar", "申请时间线"],
          ["recommenders", "users", "推荐信进度", ent.hasRecommenders ? ea.of("recommenders", t.id).length : "🔒"],
          ["docs", "file", "文书写作", ea.of("docs", t.id).length],
          ["files", "folder", "云盘材料"],
          ["library", "search", "院校要求库", ent.allSchools ? "全库" : `${s}/${ent.schoolQuota}`],
          ["ai", "message", "AI 留学助手"],
          ["report", "report", "进度汇报单"],
          ["membership", "award", "会员与兑换码", ent.hasVoucher && "available" === ent.voucherState?.status ? "券" : ""],
          ["profile", "user", "我的档案"]
        ];
      }(s),
      c = (r.find(t => t[0] === o) || [])[2] || "工作台";
    d.innerHTML = `<div class="shell diy-workbench">
    <div class="sidebar-backdrop" data-act="close-nav"></div>
    <aside class="sidebar">
      <div class="brand"><img src="${e}" alt="Fantasme"><div><div class="brand-title">枫琴申请工作站</div><div class="brand-en">Fantasme Application Center</div></div></div>
      <nav class="nav">${r.map(([t, e, s, i]) => `<button class="nav-btn ${o === t ? "active" : ""}" data-act="go" data-href="#/${t}">${I(e)}${a(s)}${i ? `<span class="nav-count">${a(i)}</span>` : ""}</button>`).join("")}
      </nav>
      <div class="side-bottom">
        <div class="me">${Ve(s.name)}<div><b>${a(s.name)}</b><span>${a(pm.name)}</span></div><span class="spacer"></span><button class="btn icon ghost" data-act="diy-logout" title="退出登录">${I("logout")}</button></div>
        <button class="btn sm fq-pwa-side-btn" data-act="pwa-guide">${I("download")} 安装到桌面</button>
        <div class="tiny muted2">枫琴音乐留学 · ${a(pm.short)}</div>
      </div>
    </aside>
    <main class="main">
      <header class="topbar"><div class="row" style="gap:10px;min-width:0"><button class="btn icon mobile-toggle" data-act="toggle-nav" aria-label="菜单">☰</button><div class="crumbs"><span class="cur">${a("app" === i.name ? "院校申请详情" : c)}</span></div>${"library" === i.name && typeof fqReqTopbarStatusHTML === "function" ? `<span id="fqreqTopStatus">${fqReqTopbarStatusHTML("diy", s)}</span>` : ""}</div>
        <div class="top-actions">${"library" !== i.name && !ro && "free" === ent.planEffective ? `<button class="btn sm" data-act="go" data-href="#/onboarding">首校 5 步引导</button>` : ""}<button class="btn sm" data-act="diy-ai-open">AI 留学助手</button><button class="diy-badge ${pm.cls}" style="border:0;cursor:pointer" data-act="go" data-href="#/membership">${a(pm.name)}</button></div></header>
      <div class="content"><div id="diyStatus" role="status" aria-live="polite"></div>${diyTopBanner(s, ent)}${n}</div>
    </main></div>`, document.body.classList.remove("nav-open"), "library" === i.name && typeof fqReqSyncTopOffset === "function" && fqReqSyncTopOffset();
  }
  function Ia(t) {
    const apps = ea.of("apps", t.id),
      s = diyEnt(t),
      qCfg = diyTierQuotas(),
      i = ea.of("tasks", t.id).filter(t => !["done", "na"].includes(t.status)),
      d = ga(t),
      n = d.filter(t => "sure" === t.cert && ("err" === t.level || "warn" === t.level)).length,
      o = d.filter(t => "check" === t.cert).length,
      r = ua.openSchools(t).length,
      ob = diyObState(t),
      showQuestBar = !s.readOnly && "free" === s.planEffective && !ob.dismissed && !ob.completedAt,
      doneSteps = Math.min(4, Math.max(0, (t.countries || t.lang ? 1 : 0) + (apps.length ? 1 : 0) + (ob.tasksDone || i.length ? 1 : 0) + (ob.aiDone ? 1 : 0))),
      m = [
        ...apps.flatMap(e => diyPartsOf(t, e).filter(t => t.deadline?.date).map(t => ({
          date: t.deadline.date,
          t: `${e.name} · ${t.label}截止`,
          s: `${t.platformName} · 官网截止`,
          href: "#/app/" + e.id
        }))),
        ...i.filter(t => diyTaskDue(t)).map(tk => ({
          date: diyTaskDue(tk),
          t: tk.title,
          s: diyTaskScopeLabel(t, tk),
          href: "#/tasks"
        }))
      ].filter(t => {
        const e = u(t.date);
        return null !== e && e >= 0 && e <= 30;
      }).sort((t, e) => $(t.date, e.date)),
      showVoucherPrompt = s.hasVoucher && "available" === s.voucherState?.status && !s.readOnly;

    let stagePromo = "";
    if (showVoucherPrompt) {
      stagePromo = `<aside class="card"><b>导师 1v1 把关</b><p class="small muted">你有 1 次可预约的导师把关权益。</p><button class="btn sm" data-act="diy-voucher-modal">预约导师把关</button></aside>`;
    } else if (ob.completedAt && apps.length && "escort_1299" !== s.planEffective && !s.readOnly) {
      stagePromo = `<aside class="diy-membership-note card"><b>多校申请管理</b><p class="small muted">联申进阶版 ¥899：解锁升至 ${qCfg.pro} 所全球音乐学院，建档 30 所，含曲目统筹、推荐信进度与文书逐句润色。</p><a href="#/membership">查看会员方案</a></aside>`;
    }

    return `${showQuestBar ? `<div class="diy-quest-bar">
      <div style="flex:1 1 320px;min-width:0">
        <div class="row" style="gap:8px;flex-wrap:wrap"><span class="diy-badge pro">新手首校引导 · 已完成 ${doneSteps} / 5 步</span></div>
        <b style="display:block;margin-top:5px;color:var(--accent)">${0 === apps.length ? `先挑你的第 1 所目标音乐学院解锁（免费含 ${s.schoolQuota} 所名额），算清语言要求与官网截止日` : `继续完成「${a(apps[0].name)}」准备清单与首校避坑检查`}</b>
        <div class="diy-quest-prog"><i style="width:${Math.max(15, 20 * doneSteps)}%"></i></div>
      </div>
      <div class="row" style="gap:8px">
        <button class="btn sm primary" data-act="go" data-href="#/onboarding">继续完成第 ${ob.step} 步 →</button>
        <button class="btn sm ghost" data-act="diy-ob-dismiss" title="收起引导条">收起</button>
      </div>
    </div>` : ""}
    <div class="page-head"><div><h2>${Ye()}，${a(t.name)}<em> · ${a(diyPlanMeta(s).short)}</em></h2><p>${p(l())} · ${a(t.season || "")} · ${a(wa(t.level))} · ${a(ot(t.majorId))}</p></div>
    <div class="page-actions"><button class="btn" data-act="diy-share-card">选校分享卡</button><button class="btn" data-act="diy-ai-card" data-kind="check">AI 全面体检</button>${!s.readOnly ? `<button class="btn primary" data-act="diy-app-new">${I("plus")} 添加目标院校</button>` : ""}</div></div>
    <div class="grid stats">
      ${Je("目标申请院校", `${apps.length} / ${s.readOnly ? "只读" : s.appLimit}`, `${apps.filter(e => ua.school(t, e.schoolId)).length} 所已连名校库`, { href: "#/apps" })}
      ${Je("需优先处理", `${n} 项`, o ? `${o} 项待补充信息` : "暂无紧急提醒", { cls: n ? "err" : "" })}
      ${Je("待完成事项", i.length, `7 天内到期 ${i.filter(t => diyTaskDue(t) && u(diyTaskDue(t)) <= 7).length} 项`, { href: "#/tasks" })}
      ${Je("名校要求解锁名额", s.allSchools ? "全库畅查" : `${r} / ${s.schoolQuota}`, s.allSchools ? "含中英文曲目与语言线" : `还可自选解锁 ${Math.max(0, s.schoolQuota - r)} 所`, { href: "#/library" })}
    </div>
    ${fqGlobalPlatformsBarHtml({ title: "常用通用申请平台直达" })}
    <div class="grid cols-main"><div class="stack">
      <section class="panel"><div class="panel-head"><div><h3>${I("alert")} 重要提醒</h3></div></div>
        <div class="list">${d.map(ya).join("") || Me("进度良好", "目前没有逾期任务或临近截止事项")}</div></section>
      <section class="panel"><div class="panel-head"><div><h3>${I("checksq")} 近期准备事项</h3></div><button class="btn sm" data-act="go" data-href="#/tasks">全部任务 ${I("arrow")}</button></div>${xa(0, i.slice().sort((t, e) => $(diyTaskDue(t), diyTaskDue(e))).slice(0, 6))}</section>
    </div><div class="stack">
      ${stagePromo}
      <section class="panel"><div class="panel-head"><div><h3>${I("calendar")} 未来 30 天重要节点</h3></div><button class="btn sm" data-act="go" data-href="#/timeline">申请时间线 ${I("arrow")}</button></div>
        <div class="list">${m.slice(0, 8).map(t => `<div class="item click" data-act="go" data-href="${a(t.href)}"><div class="mark ${u(t.date) <= 7 ? "warn" : ""}">${I("clock")}</div><div class="main"><div class="title">${a(t.t)}</div><div class="meta">${a(t.s)}</div></div><div class="side"><b class="small ${h(t.date)}">${p(t.date)}</b><span class="tiny muted2">${v(t.date)}</span></div></div>`).join("") || Me("未来 30 天暂无紧急截止节点")}</div></section>
    </div></div>`;
  }
  const wa = t => (us.find(e => e[0] === t) || [, t || ""])[1];
  function xa(t, e) {
    const s = ha(),
      i = diyEnt(s).readOnly;
    return e.length ? `<div class="table-wrap diy-task-table"><table><thead><tr><th style="width:36px"></th><th>任务内容</th><th>关联范围</th><th>截止日期</th><th>当前状态</th><th></th></tr></thead><tbody>${e.map(tk => {
      const due = diyTaskDue(tk),
        isDone = "done" === tk.status,
        d = ["done", "na"].includes(tk.status),
        cleanNote = tk.note && tk.note !== "按待核对日期暂排" ? tk.note : "";
      return `<tr class="diy-task-row ${isDone ? "done" : ""}"><td><input type="checkbox" style="accent-color:#059669" data-act="diy-task-done" data-id="${a(tk.id)}" ${isDone ? "checked" : ""} ${i ? "disabled" : ""} aria-label="完成"></td><td><div class="td-main" style="${isDone ? "color:#065F46;font-weight:700" : d ? "text-decoration:line-through;color:var(--muted2)" : ""}">${isDone ? "✓ " : ""}${a(tk.title)}</div>${cleanNote ? `<div class="td-sub">${a(cleanNote)}</div>` : ""}</td><td class="small" data-label="关联范围">${a(diyTaskScopeLabel(s, tk))}</td><td data-label="截止日期">${b(due)}</td>
      <td><select class="select" style="${isDone ? "border-color:#6EE7B7;background:#ECFDF5;color:#065F46;font-weight:700" : ""}" data-act="diy-task-status" data-id="${a(tk.id)}" ${i ? "disabled" : ""}>${Object.entries(Ws).map(([e, s]) => `<option value="${e}" ${tk.status === e ? "selected" : ""}>${"done" === e ? "✓ " + s : s}</option>`).join("")}</select></td>
      <td>${i ? "" : `<button class="btn sm ghost" data-act="diy-task-edit" data-id="${a(tk.id)}">${I("edit")}</button>`}</td></tr>`;
    }).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("暂无准备事项")}</div>`;
  }
  // Supervisor reminders use dedicated atomic endpoints; never the generic store PUT.
  const fqReminderState={tab:'application',assignee:'',status:''};
  function fqReminderEligible(){return !le() && ['advisor','supervisor'].includes(ae()?.role);}
  function fqReminderRows(){
    if(!fqReminderEligible()) return [];
    return st.all('boardTasks').filter(row=>row.status!=='cancelled' && (st.features?.boardV12 || row.visibility!=='board'));
  }
  function fqReminderCount(){return fqReminderRows().filter(row=>['open','blocked'].includes(row.status)).length;}
  function fqReminderTabs(){
    const rows=fqReminderRows(),blocked=rows.filter(row=>row.status==='blocked').length;
    const count=de()&&blocked?blocked+' 遇阻':fqReminderCount();
    return `<div class="tabs rm-tabs" role="tablist" aria-label="任务类别"><button class="tab ${fqReminderState.tab==='application'?'active':''}" role="tab" aria-selected="${fqReminderState.tab==='application'}" data-act="rm-tab" data-tab="application">申请任务<span class="count">${st.all('tasks').filter(Kt).length}</span></button><button class="tab ${fqReminderState.tab==='board'?'active':''}" role="tab" aria-selected="${fqReminderState.tab==='board'}" data-act="rm-tab" data-tab="board">${I('alert')} 主管提醒<span class="count hot">${count}</span></button></div>`;
  }
  function fqReminderDay(date){return date?Math.round((Date.parse(date+'T00:00:00Z')-Date.parse(l()+'T00:00:00Z'))/86400000):null;}
  function fqReminderWho(row){return row.assigneeId?$t(row.assigneeId):'未认领';}
  function fqReminderButton(row,action,label,primary=false){return `<button class="btn sm ${primary?'primary':''}" data-act="rm-${action}" data-id="${a(row.id)}">${label}</button>`;}
  function fqReminderCard(row){
    const publicTask=row.visibility==='board'&&!row.claimedBy,own=row.assigneeId===ae().id;
    const days=fqReminderDay(row.due),due=row.status==='done'?(row.due?.slice(5).replace('-','/')||'未设截止日期'):days===null?'未设截止日期':days<0?`已逾期 ${-days} 天 · ${row.due.slice(5).replace('-','/')}`:days===0?'今天截止':row.due.slice(5).replace('-','/')+' 截止';
    let buttons='';
    if(publicTask) buttons=fqReminderButton(row,'claim','认领',true);
    else if(own && ['open','blocked'].includes(row.status)) {
      if(row.status==='open') buttons+=fqReminderButton(row,'block',I('alert')+' 遇阻');
      buttons+=fqReminderButton(row,'done',I('check')+' 完成',true);
      if(st.features?.boardV12 && row.visibility==='board' && row.status==='open') buttons+=fqReminderButton(row,'release','释放');
    }
    const status=publicTask?'公开 · 待认领':row.status==='done'?'已完成':row.status==='blocked'?'遇阻':'待办';
    if(de() || row.status==='done') buttons=`<span class="pill ${row.status==='done'?'ok':row.status==='blocked'?'warn':''}">${status}</span>`+buttons;
    if(de() && ['open','blocked'].includes(row.status)) buttons+=`<details class="menu-wrap"><summary class="btn sm" aria-label="管理提醒">⋯</summary><div class="menu"><button data-act="rm-reassign" data-id="${a(row.id)}">${st.features?.boardV12?'改派 / 释放':'改派'}</button><button data-act="rm-delete" data-id="${a(row.id)}">删除</button></div></details>`;
    return `<article class="rm-card ${row.status==='done'?'done':''}" data-reminder="${a(row.id)}"><div class="rm-bar ${['high','normal','low'].includes(row.importance)?row.importance:'normal'}"></div><div class="rm-main"><div class="rm-title">${a(row.title)}</div>${row.note?`<div class="rm-note">${a(row.note)}</div>`:''}${row.blockedReason?`<div class="rm-block">${I('alert')} 遇阻：${a(row.blockedReason)}</div>`:''}<div class="rm-meta"><span class="${row.status==='done'?'':days!==null&&days<0?'due-late':days===0?'due-today':''}">${a(due)}</span><span>${{high:'重要',normal:'普通',low:'低'}[row.importance]||'普通'}</span>${de()?`<span>负责：${a(fqReminderWho(row))}</span>`:''}${row.visibility==='board'&&row.claimedBy?`<span>已被${a(fqReminderWho(row))}认领</span>`:''}<span>来自主管 · ${a(row.createdAt?.slice(5,10).replace('-','/')||'')}</span>${['blocked','done'].includes(row.status)?`<span class="rm-sync">${row.status==='done'?'已完成':'已报遇阻'} · 已同步给主管</span>`:''}</div></div><div class="rm-acts">${buttons}</div></article>`;
  }
  function fqReminderPage(){
    let rows=fqReminderRows().filter(row=>row.status!=='done' || Date.parse(row.doneAt||row.updatedAt)>=Date.now()-(de()?7:30)*86400000);
    if(de()) rows=rows.filter(row=>(!fqReminderState.status||row.status===fqReminderState.status)&&(!fqReminderState.assignee||(fqReminderState.assignee==='public'?row.visibility==='board'&&!row.claimedBy:row.assigneeId===fqReminderState.assignee)));
    rows.sort((x,y)=>$(x.due,y.due)||$(x.createdAt,y.createdAt));
    const publicRows=rows.filter(row=>row.visibility==='board'&&!row.claimedBy),owned=rows.filter(row=>!publicRows.includes(row));
    const group=(name,list)=>list.length?`<h3 class="rm-group">${name}<span class="n">${list.length}</span></h3>${list.map(fqReminderCard).join('')}`:'';
    const groups=de()?[
      ['遇阻',row=>row.status==='blocked'],['逾期',row=>row.status==='open'&&fqReminderDay(row.due)!==null&&fqReminderDay(row.due)<0],['进行中',row=>row.status==='open'&&(fqReminderDay(row.due)===null||fqReminderDay(row.due)>=0)],['近 7 天已完成',row=>row.status==='done']
    ]:[['逾期',row=>row.status!=='done'&&fqReminderDay(row.due)!==null&&fqReminderDay(row.due)<0],['今天',row=>row.status!=='done'&&fqReminderDay(row.due)===0],['本周',row=>row.status!=='done'&&fqReminderDay(row.due)>0&&fqReminderDay(row.due)<=(7-new Date().getDay())%7],['之后',row=>row.status!=='done'&&(fqReminderDay(row.due)===null||fqReminderDay(row.due)>(7-new Date().getDay())%7)],['已完成',row=>row.status==='done']];
    const options=st.all('users').filter(user=>user.active&&['advisor','supervisor'].includes(user.role));
    const filters=de()?`<div class="rm-filter"><select class="select" aria-label="负责顾问" data-act="rm-filter" data-key="assignee"><option value="">全部顾问</option>${st.features?.boardV12?`<option value="public" ${fqReminderState.assignee==='public'?'selected':''}>未认领公开任务</option>`:''}${options.map(user=>`<option value="${a(user.id)}" ${fqReminderState.assignee===user.id?'selected':''}>${a(user.name)}</option>`).join('')}</select><select class="select" aria-label="提醒状态" data-act="rm-filter" data-key="status">${[['','全部状态'],['open','待办'],['blocked','遇阻'],['done','已完成']].map(([value,label])=>`<option value="${value}" ${fqReminderState.status===value?'selected':''}>${label}</option>`).join('')}</select><span class="small muted2">提醒只能从助理推送；完成与遇阻会自动回到你的待办</span></div>`:`<div class="notice info rm-notice"><div>主管经助理推送的提醒。点「完成」或「遇阻」后会自动同步给主管。</div></div>`;
    return `<div class="page-head"><div><h2>${de()?'任务':'我的任务'}<em>Tasks</em></h2><p>${de()?'全部顾问的申请任务与主管提醒':'申请任务与主管交办的提醒'}</p></div></div>${fqReminderTabs()}${filters}${st.features?.boardV12?group('公开任务板',publicRows):''}${groups.map(([name,predicate])=>group(name,owned.filter(predicate))).join('')}${rows.length?'':Me('暂无主管提醒','提醒由助理推送，收到后将在这里显示。')}`;
  }
  async function fqReminderSubmit(id,action,body={}){
    try {
      await ge.call('POST',`/board/tasks/${encodeURIComponent(id)}/${action}`,body);
      await st.load();Vs();
      Ae({claim:'已认领',release:'已放回公开任务板',block:'已报告遇阻，已同步给主管',done:'已完成，已同步给主管',reassign:'已改派',delete:'已删除'}[action]);
    } catch(error){
      if(error.status===409){await st.load();Vs();}
      throw error;
    }
  }
  ms['rm-tab']=button=>{fqReminderState.tab=button.dataset.tab;Vs();};
  for(const what of ['claim','done']) ms['rm-'+what]=button=>{
    button.disabled=true;fqReminderSubmit(button.dataset.id,what).catch(error=>Ae(error.message,{error:true})).finally(()=>button.disabled=false);
  };
  ms['rm-block']=button=>{
    const row=st.get('boardTasks',button.dataset.id);if(!row) return;
    Oe({title:'报告遇阻',sub:row.title,submitLabel:'提交遇阻',body:`<label class="field full"><span class="label">卡在哪里 / 需要什么帮助 <b class="rm-required">*</b></span><textarea class="textarea" name="blockedReason" required data-label="遇阻原因" maxlength="500" rows="4"></textarea></label><div class="tiny muted2 rm-help">提交后会同步给主管。请说明需要什么帮助；提交后原因不可修改，之后仍可点「完成」。</div>`,onSubmit:async values=>{
      if([...values.blockedReason].length>500) {Ae('遇阻原因不能超过500字',{error:true});return false;}
      await fqReminderSubmit(row.id,'block',{blockedReason:values.blockedReason});
    }});
  };
  for(const what of ['release','delete']) ms['rm-'+what]=button=>{
    const row=st.get('boardTasks',button.dataset.id);if(!row)return;
    Oe({title:what==='delete'?'删除提醒':'释放任务',sub:row.title,submitLabel:'确认',danger:what==='delete',body:`<p>${what==='delete'?'删除后助理会收到取消通知。':'任务将放回公开任务板，供顾问重新认领。'}${row.status==='blocked'?'该任务已遇阻，释放后将重置为待办并清空遇阻信息。':''}</p>`,onSubmit:()=>fqReminderSubmit(row.id,what)});
  };
  ms['rm-reassign']=button=>{
    const row=st.get('boardTasks',button.dataset.id);if(!row)return;
    const users=st.all('users').filter(user=>user.active&&['advisor','supervisor'].includes(user.role));
    Oe({title:'改派 / 释放',sub:row.title,submitLabel:'确认',body:`${Le('assigneeId','负责人',row.assigneeId||'','select',{full:true,options:[...(st.features?.boardV12?[['','放回公开任务板']]:[]),...users.map(user=>[user.id,user.name])]})}<p class="small muted2">${row.status==='blocked'?'该任务已遇阻：改派或释放会重置为待办，并清空遇阻信息。':'改派将更新负责人；释放后其他顾问可以认领。'}</p>`,onSubmit:values=>fqReminderSubmit(row.id,values.assigneeId?'reassign':'release',values.assigneeId?{assigneeId:values.assigneeId}:{})});
  };
  document.addEventListener('change',event=>{
    const target=event.target;
    if(target.dataset.act==='rm-filter'&&['assignee','status'].includes(target.dataset.key)){fqReminderState[target.dataset.key]=target.value;Vs();}
  });
  {
    const style=document.createElement('style');style.id='fq-reminder-styles';style.textContent=`
.rm-tabs{margin-bottom:14px}.rm-group{margin:18px 0 8px;font-size:12px;font-weight:700;color:var(--muted);display:flex;gap:8px}.rm-group .n{color:var(--muted2)}
.rm-card{display:grid;grid-template-columns:4px minmax(0,1fr) auto;gap:0 14px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px 12px 0;margin-bottom:10px;align-items:center}
.rm-bar{align-self:stretch;border-radius:0 4px 4px 0}.rm-bar.high{background:#C0392B}.rm-bar.normal{background:#D98E2B}.rm-bar.low{background:#B9B3C2}
.rm-title{font-weight:650;font-size:14px;color:var(--fg)}.rm-main{min-width:0;overflow-wrap:anywhere}.rm-note{font-size:12.5px;color:var(--muted);margin-top:3px;line-height:1.55;white-space:pre-wrap}
.rm-meta{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;font-size:12px;color:var(--muted2)}.rm-meta .due-late{color:#B3261E;font-weight:650}.rm-meta .due-today{color:#B26A00;font-weight:650}
.rm-acts{display:flex;gap:8px;align-items:center;flex-wrap:wrap;max-width:260px}.rm-card.done{opacity:.62}.rm-card.done .rm-title{text-decoration:line-through}.rm-block{margin-top:6px;font-size:12.5px;color:#8A3B12;background:#FFF4E8;border-radius:8px;padding:6px 9px;white-space:pre-wrap}
.rm-sync{font-size:11.5px;color:var(--muted2)}.rm-filter{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:14px 0}.rm-filter select{width:160px;max-width:100%}.rm-filter>span{margin-left:auto}.rm-notice{margin-top:14px}.rm-required{color:#B3261E}.rm-help{margin-top:12px}
@media(max-width:700px){.rm-card{grid-template-columns:4px minmax(0,1fr);gap:0 10px;padding-right:12px}.rm-bar{grid-row:1/3}.rm-acts{grid-column:2;margin-top:12px;max-width:none}.rm-tabs .tab{padding:12px 8px;font-size:12px}.rm-tabs{flex-wrap:wrap}.rm-filter>span{margin-left:0;width:100%}.rm-filter select{flex:1;min-width:0}.rm-acts .menu{right:0;left:auto}}
`;document.head.append(style);
  }
  const fqPay={tab:'claimed',q:'',collect:null,collectError:null,loading:false,loadedAt:0,channel:'wechat',editor:null};
  const fqFeeLabels={draft:'草稿',sent:'待付款',claimed:'待确认收款',confirmed:'待代缴',disbursed:'已完成',cancelled:'已取消'};
  const fqFeeStatusLabel=(status,student=false)=>student&&status==='confirmed'?'已确认收款 · 老师代缴中':fqFeeLabels[status]||status;
  const fqFeeMoney=fen=>(Number(fen)/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const fqFeePlainAmount=fen=>(Number(fen)/100).toFixed(2);
  const fqFeeUrl=key=>'/api/files/'+encodeURIComponent(key);
  const fqFeeStudent=()=>ae()?.role==='student';
  const fqFeeStaff=()=>['supervisor','advisor'].includes(ae()?.role)&&!le();
  const fqFeeRejectPresets=['暂未查到到账，请核对转账记录','转账金额与费用单不一致，请核实','请补传清晰完整的转账截图（含金额与时间）'];
  function fqFeeButton(bill,action,label,primary=false){return `<button type="button" class="btn sm ${primary?'primary':''}" data-act="fee-${action}" data-id="${a(bill.id)}">${label}</button>`;}
  function fqFeeGallery(rows=[]){return `<div class="fb-gal">${rows.map(file=>`<button type="button" class="fb-th" data-act="fee-preview" data-key="${a(file.key)}" data-type="${a(file.type)}" data-name="${a(file.name)}" data-note="${a(file.note||'')}">${file.type.startsWith('image/')?`<img src="${fqFeeUrl(file.key)}" alt="${a(file.name)}" loading="lazy">`:'<div class="fb-file">PDF · 点击下载</div>'}<span class="fb-cap">${a(file.note||file.name)}</span></button>`).join('')}</div>`;}
  function fqFeeCloseLightbox(){const box=document.getElementById('lightbox');if(box){box.innerHTML='';box.hidden=true;}}
  function fqFeeOpenLightbox({key,type,name,note}){
    let box=document.getElementById('lightbox');
    if(!box){box=document.createElement('div');box.id='lightbox';box.className='fb-lb';box.hidden=true;document.body.appendChild(box);}
    const url=fqFeeUrl(key),isImg=String(type||'').startsWith('image/');
    box.innerHTML=`<div class="fb-lb-bg" data-act="fee-lb-close"></div><div class="fb-lb-box" role="dialog" aria-modal="true" aria-label="${a(name||'查看文件')}"><div class="fb-lb-head"><b>${a(name||'查看文件')}</b><button type="button" class="btn sm" data-act="fee-lb-close" aria-label="关闭预览">关闭</button></div><div class="fb-lb-body">${isImg?`<img class="fb-preview" src="${url}" alt="${a(name||'预览')}">`:'<p class="small muted">PDF 文件请下载后查看。</p>'}${note?`<div class="fb-lb-note">备注：${a(note)}</div>`:''}</div><div class="fb-lb-foot"><a class="btn sm" href="${url}" download="${a(name||'download')}">${I('download')} 下载文件</a><button type="button" class="btn sm primary" data-act="fee-lb-close">完成</button></div></div>`;
    box.hidden=false;
  }
  function fqFeeLoadCollect(force=false){
    if(fqPay.loading || (!force&&((fqPay.collect&&Date.now()-fqPay.loadedAt<30000) || fqPay.collectError)))return;
    fqPay.loading=true;if(force)fqPay.collectError=null;
    ge.call('GET','/fees/collect').then(result=>{fqPay.collect=result.collect;fqPay.loadedAt=Date.now();fqPay.collectError=null;}).catch(error=>fqPay.collectError=error.message).finally(()=>{fqPay.loading=false;if(location.hash.startsWith('#/fees')||location.hash==='#/settings/collect')Vs();});
  }
  function fqFeeQR(){
    fqFeeLoadCollect();const config=fqPay.collect;
    if(!config)return `<div class="notice">${a(fqPay.collectError||'正在加载收款码…')}${fqPay.collectError?' <button type="button" class="btn sm" data-act="fee-collect-retry">重新加载</button>':''}</div>`;
    const channel=config[fqPay.channel]?fqPay.channel:config.wechat?'wechat':'alipay',file=config[channel],chName=channel==='wechat'?'微信':'支付宝';
    return `<div class="fb-qr"><div class="fb-seg">${[['wechat','微信'],['alipay','支付宝']].map(([key,label])=>`<button type="button" class="btn sm ${key===channel?'primary':''}" data-act="fee-channel" data-channel="${key}" ${!config[key]?'disabled':''}>${label}</button>`).join('')}</div>${file?`<span class="fb-ch-badge fb-ch-${channel}">${chName}经营收款码</span>${file.type.startsWith('image/')?`<img class="fb-qr-image" src="${fqFeeUrl(file.key)}" alt="${chName}经营收款码" data-act="fee-preview" data-key="${a(file.key)}" data-type="${a(file.type)}" data-name="${a(chName+'收款码.'+(file.name.split('.').pop()||'png'))}" data-note="${a('收款人：'+config.payeeName)}">`:'<span>收款码为 PDF，请保存后查看</span>'}<b>收款人：${a(config.payeeName)}</b><span class="tiny muted2">手机上：长按上方二维码保存至相册（微信内可直接长按识别），或点下方按钮保存后在「扫一扫 → 相册」识别</span><a class="btn sm" href="${fqFeeUrl(file.key)}" download="${a(file.name)}">${I('download')} 保存收款码</a>`:'<span>收款码尚未配置，请联系顾问。</span>'}</div>`;
  }
  function fqFeeStaffActions(bill){
    return `${['draft','sent'].includes(bill.status)?fqFeeButton(bill,'edit','编辑')+fqFeeButton(bill,'cancel','取消费用单'):''}${bill.status==='draft'?fqFeeButton(bill,'send','发送给学生',true):''}${bill.status==='sent'&&de()?fqFeeButton(bill,'confirm','标记已付款',true):''}${bill.status==='claimed'?fqFeeButton(bill,'reject','退回核实')+fqFeeButton(bill,'confirm','确认收到',true):''}${bill.status==='confirmed'?(de()?fqFeeButton(bill,'unconfirm','撤销确认'):'')+fqFeeButton(bill,'disburse','已代缴，上传凭证',true):''}${bill.status==='disbursed'?fqFeeButton(bill,'disburse','补充/更换代缴凭证'):''}`;
  }
  function fqFeeDetails(bill,student=false){
    const histMap={create:'创建',edit:'修改',send:'发送',cancel:'取消',claim:'学生已付款',confirm:'确认收到',unconfirm:'撤销收款确认',reject:'退回核实',disburse:'已代缴'};
    return `<section class="panel fb-detail"><div class="panel-body stack"><div class="row between"><b>${a(bill.title)}</b><span class="pill ${bill.status==='sent'?'warn':bill.status==='disbursed'||bill.status==='confirmed'?'ok':''}">${fqFeeStatusLabel(bill.status,student)}</span></div><div class="fb-amt-row"><div class="fb-amount"><small>¥</small>${fqFeeMoney(bill.totalFen)}</div><button type="button" class="btn sm fb-copy-amt" data-act="fee-copy-amount" data-amount="${fqFeePlainAmount(bill.totalFen)}">${I('copy')} 复制金额</button></div><table class="fb-items"><tbody>${bill.items.map(item=>`<tr><td>${a(item.label)}</td><td>¥${fqFeeMoney(item.amountFen)}</td></tr>`).join('')}</tbody></table>${bill.studentNote?`<div class="small muted">顾问备注：${a(bill.studentNote)}</div>`:''}${bill.status==='sent'&&bill.lastReject?`<div class="fb-note">${student?`需重新核实付款：${a(bill.lastReject.reason)}（请核对金额或补传清晰截图后再点「我已付款」）`:`已退回核实：${a(bill.lastReject.reason)}`}</div>`:''}${bill.attachments.length?`<div class="small muted">缴费截图（${bill.attachments.length} 张，点击查看大图）</div>${fqFeeGallery(bill.attachments)}`:''}<div class="small muted">付款截止 ${a(bill.dueDate||'未设置')} · 顾问 ${a($t(bt.student(bill.studentId)?.advisorId))}</div>${student&&bill.status==='sent'?`${fqFeeQR()}<div><div class="small muted">付款时请在备注里填写：</div><button type="button" class="fb-ref" data-act="fee-copy" data-code="${a(bill.refCode)}">${a(bill.refCode)} ${I('copy')}</button></div>${fqFeeButton(bill,'claim','我已付款',true)}<div class="tiny muted2">付款截图选填。顾问核实到账后会确认，请勿重复付款。</div>`:`<div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><span class="small">备注码</span><button type="button" class="fb-ref sm" data-act="fee-copy" data-code="${a(bill.refCode)}">${a(bill.refCode)} ${I('copy')}</button><span class="small muted">· ${fqFeeStatusLabel(bill.status,student)}</span></div>`}${student&&bill.status==='claimed'?`<div class="row" style="gap:8px;flex-wrap:wrap;align-items:center">${fqFeeButton(bill,'claim',bill.paymentProof?'更换付款截图':'补充付款截图')}<span class="tiny muted2">顾问正在核对到账情况，请勿重复付款。</span></div>`:''}${bill.paymentProof?`<div class="small muted">付款截图</div>${fqFeeGallery([bill.paymentProof])}`:''}${bill.disburseProof?`<div class="small muted">代缴凭证</div>${fqFeeGallery([bill.disburseProof])}`:''}${!student?`<div class="fb-detail-acts">${fqFeeStaffActions(bill)}</div><details><summary>操作历史（${(bill.history||[]).length}）</summary>${(bill.history||[]).map(event=>`<div class="tiny muted2">${a(m(event.at))} · ${a($t(event.by))} · ${a(histMap[event.action]||event.action)} ${a(event.note)}</div>`).join('')}</details>`:''}</div></section>`;
  }
  function fqFeePage(){
    if(document.body.dataset.diy==='1'||!['supervisor','advisor','student'].includes(ae()?.role))return Qe('没有费用单访问权限。');
    const rows=st.all('feeBills').slice().sort((x,y)=>$(y.updatedAt,x.updatedAt));
    const head=`<div class="page-head"><div><h2>${fqFeeStudent()?'付款':'收款'}<em>Payments</em></h2><p>${fqFeeStudent()?'需要你先付款、我们再代为缴纳的费用':'费用单：发给学生付款，确认到账后再代缴'}</p></div>${fqFeeStaff()?`<button class="btn primary" data-act="fee-new">${I('plus')} 新建费用单</button>`:''}</div>`;
    if(fqFeeStudent()){const visible=rows.filter(bill=>!['draft','cancelled'].includes(bill.status));const order={sent:0,claimed:1,confirmed:2,disbursed:3};visible.sort((x,y)=>(order[x.status]??9)-(order[y.status]??9)||$(y.updatedAt,x.updatedAt));return head+visible.map(bill=>fqFeeDetails(bill,true)).join('')+(visible.length?'':Me('暂无费用单','顾问发送费用单后会在这里显示。'));}
    const tabs=['claimed','sent','confirmed','disbursed','cancelled','draft'];
    const q=(fqPay.q||'').trim().toLowerCase();
    const match=bill=>!q||[bill.refCode,bill.title,bt.student(bill.studentId)?.name||''].some(v=>String(v||'').toLowerCase().includes(q));
    const tabRows=rows.filter(bill=>bill.status===fqPay.tab&&match(bill));
    const tabSumFen=tabRows.reduce((sum,bill)=>sum+Number(bill.totalFen||0),0);
    return head+`<div class="fb-bar"><div class="tabs fb-tabs">${tabs.map(status=>`<button class="tab ${status===fqPay.tab?'active':''}" data-act="fee-tab" data-status="${status}">${fqFeeLabels[status]}<span class="count ${status==='claimed'?'hot':''}">${rows.filter(bill=>bill.status===status).length}</span></button>`).join('')}</div><input class="input fb-search" type="search" data-act="fee-search" placeholder="搜索备注码 / 学生 / 标题…" value="${a(fqPay.q||'')}"></div><div class="fb-grp"><span>${fqFeeLabels[fqPay.tab]}</span><span class="n">${tabRows.length} 单</span><span class="fb-sub">合计 ¥${fqFeeMoney(tabSumFen)}</span></div>`+tabRows.map(bill=>`<article class="fb-row" data-fee="${a(bill.id)}"><div class="fb-main"><div class="fb-title">${a(bt.student(bill.studentId)?.name||'学生')} · ${a(bill.title)}</div><div class="fb-meta"><button type="button" class="fb-ref-inline" data-act="fee-copy" data-code="${a(bill.refCode)}" title="点击复制备注码">备注码 <b>${a(bill.refCode)}</b></button><span>${a(bill.dueDate||'未设截止')}</span>${bill.claimedAt?`<span>${a(m(bill.claimedAt))} 学生标记已付</span>`:''}<span>顾问 ${a($t(bt.student(bill.studentId)?.advisorId))}</span>${bill.attachments?.length?`<span class="fb-badge">缴费图 ${bill.attachments.length}</span>`:''}${bill.paymentProof?'<span class="fb-badge ok">含付款凭证</span>':''}${bill.disburseProof?'<span class="fb-badge ok">含代缴凭证</span>':''}</div>${bill.status==='sent'&&bill.lastReject?`<div class="fb-note">已退回核实：${a(bill.lastReject.reason)}</div>`:''}</div><div class="fb-money">¥${fqFeeMoney(bill.totalFen)}</div><div class="fb-actions">${fqFeeButton(bill,'view','详情')}${['draft','sent'].includes(bill.status)?fqFeeButton(bill,'edit','编辑')+fqFeeButton(bill,'cancel','取消费用单'):''}${bill.status==='draft'?fqFeeButton(bill,'send','发送给学生',true):''}${bill.status==='sent'&&de()?fqFeeButton(bill,'confirm','标记已付款',true):''}${bill.status==='claimed'?fqFeeButton(bill,'reject','退回核实')+fqFeeButton(bill,'confirm','确认收到',true):''}${bill.status==='confirmed'?(de()?fqFeeButton(bill,'unconfirm','撤销确认'):'')+fqFeeButton(bill,'disburse','已代缴，上传凭证'):''}${bill.status==='disbursed'?fqFeeButton(bill,'disburse','补充/更换代缴凭证'):''}</div></article>`).join('')+(tabRows.length?'':Me(q?'未找到匹配的费用单':'暂无费用单'));
  }
  async function fqFeeAction(id,action,body={}){
    try{await ge.call('POST',`/fees/${encodeURIComponent(id)}/${action}`,{...body,_base:st.get('feeBills',id)?.updatedAt});await st.load();fqPay.collect=null;fqPay.collectError=null;Vs();Ae('费用单已更新');}
    catch(error){if([403,404,409].includes(error.status)){await st.load();Vs();}throw error;}
  }
  async function fqFeeCompress(file,purpose='attachment'){
    const rawName=String(file.name||'upload').trim(),rawExt=rawName.includes('.')?rawName.split('.').pop().toLowerCase():'';
    const rawType=String(file.type||'').split(';')[0].trim().toLowerCase();
    const isPdf=rawType==='application/pdf'||rawExt==='pdf';
    const isHeic=['image/heic','image/heif'].includes(rawType)||['heic','heif'].includes(rawExt);
    const isImage=rawType.startsWith('image/')||['jpg','jpeg','jfif','png','webp','heic','heif'].includes(rawExt);
    if(purpose==='collect'&&isPdf)throw Error('收款码仅支持 JPG/PNG/WEBP 图片');
    if(!isPdf&&!isImage)throw Error('仅支持 JPG/PNG/WEBP/PDF');
    if(isPdf){
      const outName=rawExt==='pdf'?rawName:rawName.replace(/\.[^.]*$/,'')+'.pdf';
      if(file.name!==outName||file.type!=='application/pdf')file=new File([file],outName,{type:'application/pdf'});
      if(!file.size||file.size>10*1024*1024)throw Error('文件须为非空且不超过10 MB');return file;
    }
    const baseName=rawName.replace(/\.[^.]*$/,'')||'image';
    let bitmap;
    try{bitmap=await createImageBitmap(file);}catch{
      if(isHeic)throw Error('当前浏览器暂不支持直接上传 HEIC 格式，请在手机相册转为 JPG/PNG 或截图后上传');
      throw Error('图片读取失败，请确认文件未损坏或更换为 JPG/PNG');
    }
    try{
      const maxDim=Math.max(bitmap.width,bitmap.height),overDim=maxDim>2400;
      const keepCollectPng=purpose==='collect'&&rawType==='image/png'&&!overDim&&file.size<=10*1024*1024;
      const needsReencode=isHeic||rawExt==='jfif'||!['image/jpeg','image/png','image/webp'].includes(rawType)||overDim||file.size>(purpose==='collect'?10*1024*1024:2*1024*1024);
      if(!keepCollectPng&&needsReencode){
        const ratio=overDim?2400/maxDim:1,canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
        const context=canvas.getContext('2d');context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);context.drawImage(bitmap,0,0,canvas.width,canvas.height);
        let blob=null;
        if(purpose==='collect'&&(rawType==='image/png'||rawExt==='png')){
          blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
          if(blob&&blob.size<=10*1024*1024)file=new File([blob],baseName+'.png',{type:'image/png'});else blob=null;
        }
        if(!blob){
          for(const q of [.85,.72,.6]){
            blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',q));
            if(blob&&blob.size<=10*1024*1024)break;
          }
          if(!blob)throw Error('图片压缩失败');
          file=new File([blob],baseName+'.jpg',{type:'image/jpeg'});
        }
      }else{
        const extMap={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
        const ext=extMap[rawType]||'jpg',validExts={'image/jpeg':['jpg','jpeg'],'image/png':['png'],'image/webp':['webp']}[rawType]||['jpg'];
        if(!validExts.includes(rawExt))file=new File([file],baseName+'.'+ext,{type:rawType||'image/jpeg'});
      }
    }finally{bitmap.close();}
    if(!file.size||file.size>10*1024*1024)throw Error('文件须为非空且不超过10 MB');return file;
  }
  function fqFeeReadPreview(file){
    return new Promise(resolve=>{
      if(!file||!String(file.type||'').startsWith('image/'))return resolve(null);
      const reader=new FileReader();reader.onload=()=>resolve(typeof reader.result==='string'?reader.result:null);reader.onerror=()=>resolve(null);reader.readAsDataURL(file);
    });
  }
  function fqFeeUpload(file,billId,purpose,progress=()=>{},control={}){
    return new Promise((resolve,reject)=>{
      const xhr=new XMLHttpRequest();control.xhr=xhr;xhr.open('POST','/api/files?'+new URLSearchParams({...(billId?{billId}:{}),purpose}));xhr.responseType='json';xhr.setRequestHeader('X-FQ','1');xhr.setRequestHeader('Content-Type',file.type);xhr.setRequestHeader('X-File-Name',encodeURIComponent(file.name));
      xhr.upload.onprogress=event=>progress(event.lengthComputable?Math.round(event.loaded/event.total*100):0);
      xhr.onload=()=>xhr.status===200?resolve(xhr.response.upload):reject(Error(xhr.response?.error||'上传失败，请重试'));xhr.onerror=()=>reject(Error('网络异常，请重试'));xhr.onabort=()=>reject(Error('已取消上传'));xhr.send(file);
    });
  }
  function fqFeeItemLine(item={label:'',amountFen:0}){return `<div class="fb-line"><input class="input" name="itemLabel" aria-label="费用项目" required maxlength="80" value="${a(item.label)}"><input class="input" name="itemAmount" aria-label="人民币金额" inputmode="decimal" required placeholder="0.00" value="${item.amountFen?(item.amountFen/100).toFixed(2):''}"><button type="button" class="btn sm" data-act="fee-remove-line" aria-label="删除费用行">×</button></div>`;}
  function fqFeeEditorValues(form){
    const values=_e(form),items=[...form.querySelectorAll('.fb-line')].map(line=>{
      const amount=line.querySelector('[name=itemAmount]').value.trim();if(!/^\d{1,7}(?:\.\d{1,2})?$/.test(amount))throw Error('金额需为正数，最多两位小数');
      const [whole,fraction='']=amount.split('.'),amountFen=Number(whole)*100+Number(fraction.padEnd(2,'0'));if(amountFen<1||amountFen>100000000)throw Error('单项金额需在0.01至1,000,000元之间');
      return {label:line.querySelector('[name=itemLabel]').value.trim(),amountFen};
    });
    return {studentId:values.studentId,title:values.title,items,dueDate:values.dueDate||null,studentNote:values.studentNote||''};
  }
  function fqFeeCanDraft(form){
    if(!form)return false;
    try{const v=fqFeeEditorValues(form);return !!(v.title&&v.title.trim()&&v.items.length&&v.items.every(x=>x.label&&x.amountFen>0));}catch{return false;}
  }
  async function fqFeeEnsureDraft(editor){
    if(editor.bill)return editor.bill;
    if(editor.creating)return editor.creating;
    const form=document.getElementById('modalForm');if(!form)throw Error('编辑窗口已关闭');
    editor.creating=ge.call('POST','/fees',fqFeeEditorValues(form)).then(result=>{
      editor.bill=result.record;const sel=form.querySelector('[name=studentId]');if(sel)sel.disabled=true;return editor.bill;
    }).finally(()=>editor.creating=null);return editor.creating;
  }
  function fqFeeUploadList(editor){
    if(fqPay.editor!==editor||!document.getElementById('fbUploads'))return;
    document.getElementById('fbUploadedCount').textContent=`已上传 ${editor.uploads.filter(file=>file.status==='done').length} / 30`;
    document.getElementById('fbUploads').innerHTML=editor.uploads.map(file=>`<div class="fb-upc"><div class="fb-up-img">${file.preview?`<img src="${a(file.preview)}" alt="${a(file.name)}">`:a(file.name)}<button type="button" class="btn sm" data-act="fee-remove-upload" data-uid="${file.id}" aria-label="删除上传">×</button></div><div class="fb-progress"><i style="width:${file.progress||0}%"></i></div><span class="tiny">${a(file.error||({done:'上传完成',uploading:'正在上传',queued:'等待上传',pending:'填完标题与金额后自动上传'}[file.status]||''))}</span>${file.status==='error'?`<button type="button" class="btn sm" data-act="fee-retry-upload" data-uid="${file.id}">重试</button>`:''}<input class="input" aria-label="截图备注" placeholder="这张是什么（选填）" maxlength="100" data-fee-note="${file.id}" value="${a(file.note)}"></div>`).join('');
  }
  function fqFeePump(editor){
    if(editor.closed)return;
    const form=document.getElementById('modalForm');
    if(!editor.bill&&!fqFeeCanDraft(form)){
      let changed=false;
      for(const row of editor.uploads)if(row.status==='queued'){row.status='pending';changed=true;}
      if(changed)fqFeeUploadList(editor);
      return;
    }
    for(const row of editor.uploads)if(row.status==='pending')row.status='queued';
    while(editor.active<3){
      const file=editor.uploads.find(row=>row.status==='queued');if(!file)break;
      editor.active++;file.status='uploading';file.error='';fqFeeUploadList(editor);
      (async()=>{
        const blob=await fqFeeCompress(file.file,'attachment');const bill=await fqFeeEnsureDraft(editor);if(file.removed||editor.closed)return;
        file.upload=await fqFeeUpload(blob,bill.id,'attachment',percent=>{file.progress=percent;const index=editor.uploads.indexOf(file),bar=document.querySelectorAll('#fbUploads .fb-progress i')[index];if(bar)bar.style.width=percent+'%';},file);
        file.status='done';file.progress=100;file.preview=file.upload.type.startsWith('image/')?fqFeeUrl(file.upload.key):null;
      })().catch(error=>{file.status='error';file.error=error.message;}).finally(()=>{editor.active--;fqFeeUploadList(editor);fqFeePump(editor);});
    }
  }
  function fqFeeEditModal(bill=null){
    const students=ce.students().filter(student=>ce.manage(student.id));if(!students.length)return Ae('请先建立并分配学生档案',{error:true});
    const isSent=bill?.status==='sent';
    const editor={bill,active:0,closed:false,uploads:(bill?.attachments||[]).map(file=>({id:i('up'),name:file.name,note:file.note,upload:file,status:'done',progress:100,preview:file.type.startsWith('image/')?fqFeeUrl(file.key):null}))};fqPay.editor=editor;
    Oe({title:bill?'编辑费用单':'新建费用单',sub:isSent?'费用单已发送给学生，保存后立即生效':'发送后学生可在「付款」里看到并扫码付款',wide:true,submitLabel:isSent?'保存修改':'发送给学生',footExtra:isSent?'':'<button type="button" class="btn" data-act="fee-save-draft">保存草稿</button>',body:`<div id="fbEditor" class="stack"><div class="form-grid">${Le('studentId','学生',bill?.studentId||students[0].id,'select',{required:true,options:students.map(student=>[student.id,student.name]),attrs:bill?'disabled':''})}${Le('title','标题',bill?.title||'','text',{required:true})}</div><div><div class="label">费用明细（人民币）*</div><div id="fbItems">${(bill?.items||[{}]).map(fqFeeItemLine).join('')}</div><button type="button" class="btn sm" data-act="fee-add-line">${I('plus')} 添加一行</button><div class="fb-total">合计 <b id="fbTotal">¥${fqFeeMoney(bill?.totalFen||0)}</b></div></div><div class="form-grid">${Le('dueDate','付款截止',bill?.dueDate||'','date')}</div>${Le('studentNote','给学生的备注',bill?.studentNote||'','textarea',{full:true})}<div class="row between"><span>学校缴费截图（最多30张，每张可写备注）</span><span id="fbUploadedCount" class="tiny muted2"></span></div><div id="fbUploads" class="fb-up"></div><label class="btn">选择图片（可多选）<input type="file" data-act="fee-files" multiple accept="image/jpeg,image/png,image/webp,application/pdf,.heic,.heif,.jfif" hidden></label><div class="tiny muted2">并发上传3张，单张≤10 MB；超过2 MB或2400px的图片将自动压缩。可先选图，填完标题和金额后自动上传。</div></div>`,onSubmit:async(values,form)=>{
      const intent=editor.intent||(isSent?'edit':'send');editor.intent=null;
      if(editor.uploads.some(file=>file.status==='pending')){fqFeePump(editor);Ae('正在上传待传图片，请稍候完成后再提交',{error:true});return false;}
      if(editor.active||editor.uploads.some(file=>file.status!=='done')){Ae('请等待上传完成；失败的文件请重试或删除',{error:true});return false;}
      const bill=await fqFeeEnsureDraft(editor),body=fqFeeEditorValues(form);body.studentId=bill.studentId;
      const result=await ge.call('PATCH','/fees/'+bill.id,{...body,_base:bill.updatedAt,attachments:editor.uploads.map(file=>({...file.upload,note:file.note}))});editor.bill=result.record;
      if(intent==='send'&&editor.bill.status==='draft')await ge.call('POST','/fees/'+bill.id+'/send',{_base:editor.bill.updatedAt});
      await st.load();fqPay.tab=intent==='send'||isSent?'sent':'draft';fqPay.collect=null;fqPay.collectError=null;Vs();Ae(isSent?'费用单修改已保存':intent==='send'?'费用单已发送':'草稿已保存');
    }});
    fqFeeUploadList(editor);
    const observer=new MutationObserver(()=>{if(!document.getElementById('fbEditor')){editor.closed=true;for(const file of editor.uploads){file.xhr?.abort();}observer.disconnect();if(editor.bill)st.refresh();}});observer.observe(document.getElementById('modal'),{childList:true,subtree:true});
  }
  function fqFeeCollectPanel(){
    fqFeeLoadCollect();const config=fqPay.collect;
    if(!config)return `<div class="panel-body">${a(fqPay.collectError||'正在加载收款码…')}${fqPay.collectError?' <button type="button" class="btn sm" data-act="fee-collect-retry">重新加载</button>':''}</div>`;
    return `<form id="fbCollectForm" class="panel-body stack"><div class="notice info">统一使用主管经营收款码。请核对收款人名称；仅主管可修改，收款码仅支持 JPG/PNG/WEBP 图片。</div>${Le('payeeName','收款人名称',config.payeeName,'text',{required:true})}<div class="form-grid">${[['wechat','微信'],['alipay','支付宝']].map(([channel,label])=>`<div class="stack"><b>${label}经营收款码</b>${config[channel]?fqFeeGallery([config[channel]]):'<span class="small muted">未配置</span>'}<input class="input" type="file" name="${channel}" accept="image/jpeg,image/png,image/webp,.heic,.heif,.jfif"><label class="small"><input type="checkbox" name="remove-${channel}">移除此收款码</label></div>`).join('')}</div><div class="tiny muted2" id="fbCollectProgress"></div><button class="btn primary" type="submit">保存收款码</button></form>`;
  }
  ms['fee-new']=()=>fqFeeEditModal();
  ms['fee-edit']=button=>fqFeeEditModal(st.get('feeBills',button.dataset.id));
  ms['fee-tab']=button=>{fqPay.tab=button.dataset.status;Vs();};
  ms['fee-channel']=button=>{fqPay.channel=button.dataset.channel;Vs();};
  ms['fee-collect-retry']=()=>{fqPay.collectError=null;fqFeeLoadCollect(true);Vs();};
  ms['fee-view']=button=>{const bill=st.get('feeBills',button.dataset.id);if(bill)Oe({title:'费用单详情',sub:bill.refCode,wide:true,body:fqFeeDetails(bill)});};
  ms['fee-preview']=button=>fqFeeOpenLightbox({key:button.dataset.key,type:button.dataset.type,name:button.dataset.name,note:button.dataset.note||''});
  ms['fee-lb-close']=()=>fqFeeCloseLightbox();
  ms['fee-copy']=button=>{(navigator.clipboard?.writeText(button.dataset.code)||Promise.reject()).then(()=>Ae('备注码已复制：'+button.dataset.code)).catch(()=>Ae('请长按备注码复制：'+button.dataset.code));};
  ms['fee-copy-amount']=button=>{const amt=button.dataset.amount||'';(navigator.clipboard?.writeText(amt)||Promise.reject()).then(()=>Ae('金额已复制：¥'+amt)).catch(()=>Ae('请手动输入金额：¥'+amt));};
  for(const action of ['send','cancel','confirm'])ms['fee-'+action]=button=>{
    const bill=st.get('feeBills',button.dataset.id);if(!bill)return;
    const directConfirm=action==='confirm'&&bill.status==='sent';
    Oe({title:directConfirm?'标记已付款':{send:'发送费用单',cancel:'取消费用单',confirm:'确认收到款项'}[action],sub:bill.title,body:`<p>金额 ¥${fqFeeMoney(bill.totalFen)} · 备注码 ${a(bill.refCode)}</p><p>${directConfirm?'学生未在系统点「我已付款」时，由主管直接确认已收款；确认后将直接进入「待代缴」。请核对经营收款账户已实际到账。':action==='confirm'?'请核对经营收款账户已实际到账。系统不会自动验证转账。':action==='cancel'?'取消后不能恢复，请确认学生尚未付款。':'发送后学生可查看明细与收款码。'}</p>`,submitLabel:'确认',danger:action==='cancel',onSubmit:()=>fqFeeAction(bill.id,action)});
  };
  ms['fee-unconfirm']=button=>{
    const bill=st.get('feeBills',button.dataset.id);if(!bill)return;
    const targetLabel=bill.claimedAt?'待确认收款':'待付款';
    Oe({title:'撤销收款确认',sub:bill.title,body:`<p>金额 ¥${fqFeeMoney(bill.totalFen)} · 备注码 ${a(bill.refCode)}</p><p class="small muted">撤销后费用单将退回「${targetLabel}」状态，此操作会写入审计日志。</p>${Le('reason','撤销原因（必填）','','textarea',{required:true,full:true})}`,submitLabel:'确认撤销',danger:true,onSubmit:values=>fqFeeAction(bill.id,'unconfirm',{reason:values.reason})});
  };
  ms['fee-reject']=button=>{
    const bill=st.get('feeBills',button.dataset.id);if(!bill)return;
    const chips=fqFeeRejectPresets.map(text=>`<button type="button" class="btn sm fb-chip" data-act="fee-reject-preset" data-text="${a(text)}">${a(text)}</button>`).join('');
    Oe({title:'退回核实 / 补传凭证',sub:bill.title,body:`<div class="stack"><div class="small muted">常用说明（点击填入）：</div><div class="fb-chips">${chips}</div>${Le('reason','请向学生说明需核实的内容','','textarea',{required:true,full:true})}</div>`,submitLabel:'退回待付款',onSubmit:values=>fqFeeAction(bill.id,'reject',{reason:values.reason})});
  };
  ms['fee-reject-preset']=button=>{const box=document.querySelector('#modalForm [name=reason]');if(box){box.value=button.dataset.text||'';box.focus();}};
  for(const action of ['claim','disburse'])ms['fee-'+action]=button=>{
    const bill=st.get('feeBills',button.dataset.id);if(!bill)return;
    const updating=(action==='claim'&&bill.status==='claimed')||(action==='disburse'&&bill.status==='disbursed');
    const title=action==='claim'?(updating?'补充 / 更换付款凭证':'我已付款'):(updating?'补充 / 更换代缴凭证':'登记已代缴');
    const proofLabel=action==='claim'?(updating?'新付款截图（必填，将替换当前凭证）':'付款截图（选填）'):(updating?'新代缴凭证（必填，将替换当前凭证）':'代缴凭证（选填）');
    Oe({title,sub:bill.title,body:`<p>金额 ¥${fqFeeMoney(bill.totalFen)} · ${a(bill.refCode)}</p><label class="field full"><span class="label">${proofLabel}</span><input class="input" type="file" name="proof" ${updating?'required':''} accept="image/jpeg,image/png,image/webp,application/pdf,.heic,.heif,.jfif"></label><div id="fbProofProgress" class="tiny muted2"></div>`,submitLabel:'确认提交',onSubmit:async(values,form)=>{
      const file=form.querySelector('[name=proof]').files[0],payload={};
      if(updating&&!file){Ae('请选择需要上传的凭证文件',{error:true});return false;}
      if(file){const purpose=action==='claim'?'payment':'disburse',blob=await fqFeeCompress(file,purpose),upload=await fqFeeUpload(blob,bill.id,purpose,percent=>{const target=document.getElementById('fbProofProgress');if(target)target.textContent='上传 '+percent+'%';});payload[action==='claim'?'paymentProof':'disburseProof']=upload;}
      await fqFeeAction(bill.id,action,payload);
    }});
  };
  ms['fee-add-line']=()=>{const target=document.getElementById('fbItems');if(target.children.length>=50)return Ae('最多50行',{error:true});target.insertAdjacentHTML('beforeend',fqFeeItemLine());};
  ms['fee-remove-line']=button=>{if(document.querySelectorAll('#fbItems .fb-line').length<=1)return Ae('请至少保留一行',{error:true});button.closest('.fb-line').remove();fqFeeUpdateTotal();if(fqPay.editor&&!fqPay.editor.bill&&fqPay.editor.uploads.some(f=>f.status==='pending')&&fqFeeCanDraft(document.getElementById('modalForm')))fqFeePump(fqPay.editor);};
  ms['fee-save-draft']=()=>{if(fqPay.editor)fqPay.editor.intent='draft';document.getElementById('modalForm')?.requestSubmit();};
  ms['fee-remove-upload']=button=>{
    const editor=fqPay.editor,file=editor?.uploads.find(file=>file.id===button.dataset.uid);if(!file)return;
    file.removed=true;file.xhr?.abort();editor.uploads=editor.uploads.filter(row=>row!==file);fqFeeUploadList(editor);
  };
  ms['fee-retry-upload']=button=>{const editor=fqPay.editor,file=editor?.uploads.find(file=>file.id===button.dataset.uid);if(!file)return;file.status='queued';file.progress=0;fqFeePump(editor);};
  function fqFeeUpdateTotal(){const form=document.getElementById('modalForm'),total=document.getElementById('fbTotal');if(!total||!form)return;try{total.textContent='¥'+fqFeeMoney(fqFeeEditorValues(form).items.reduce((sum,item)=>sum+item.amountFen,0));}catch{total.textContent='请检查金额';}}
  let fqFeeSearchTimer=null;
  document.addEventListener('input',event=>{
    if(event.target.dataset.act==='fee-search'){
      fqPay.q=event.target.value;clearTimeout(fqFeeSearchTimer);
      fqFeeSearchTimer=setTimeout(()=>{if(!document.getElementById('modal')?.innerHTML&&location.hash.startsWith('#/fees')){Vs();const el=document.querySelector('[data-act="fee-search"]');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}},180);
      return;
    }
    if(event.target.closest('#fbItems'))fqFeeUpdateTotal();
    if(event.target.closest('#fbEditor')&&fqPay.editor&&!fqPay.editor.bill&&fqPay.editor.uploads.some(f=>f.status==='pending')&&fqFeeCanDraft(document.getElementById('modalForm')))fqFeePump(fqPay.editor);
    if(event.target.dataset.feeNote){const file=fqPay.editor?.uploads.find(file=>file.id===event.target.dataset.feeNote);if(file)file.note=event.target.value;}
  });
  document.addEventListener('change',event=>{
    if(event.target.dataset.act!=='fee-files')return;
    const editor=fqPay.editor;if(!editor)return;
    const files=[...event.target.files];event.target.value='';
    if(files.length+editor.uploads.length>30)return Ae('每单最多30张，请减少选择数量',{error:true});
    for(const file of files){
      const entry={id:i('up'),name:file.name,note:'',file,status:'queued',progress:0,preview:null};
      editor.uploads.push(entry);
      fqFeeReadPreview(file).then(url=>{if(url&&!entry.preview&&!entry.removed&&!editor.closed){entry.preview=url;fqFeeUploadList(editor);}});
    }
    fqFeePump(editor);fqFeeUploadList(editor);
  });
  document.addEventListener('submit',async event=>{
    const form=event.target;if(form.id!=='fbCollectForm')return;event.preventDefault();
    const button=form.querySelector('button[type=submit]');if(button.disabled)return;button.disabled=true;
    try{
      const body={payeeName:form.elements.payeeName.value.trim(),wechat:fqPay.collect?.wechat||null,alipay:fqPay.collect?.alipay||null};
      for(const channel of ['wechat','alipay']){
        if(form.elements['remove-'+channel].checked)body[channel]=null;
        const file=form.elements[channel].files[0];if(file)body[channel]=await fqFeeUpload(await fqFeeCompress(file,'collect'),null,'collect',percent=>{document.getElementById('fbCollectProgress').textContent='上传 '+percent+'%';});
      }
      const result=await ge.call('PUT','/fees/collect',body);fqPay.collect=result.collect;fqPay.loadedAt=Date.now();fqPay.collectError=null;Vs();Ae('收款码已保存');
    }catch(error){Ae(error.message,{error:true});}finally{button.disabled=false;}
  });
  {
    const style=document.createElement('style');style.id='fq-payments-style';style.textContent=`
.fb-amt-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.fb-amount{font-size:30px;font-weight:750;color:var(--accent)}.fb-amount small{font-size:15px;margin-right:2px}.fb-items{width:100%;border-collapse:collapse;font-size:13px}.fb-items td{padding:9px 0;border-bottom:1px dashed var(--line);overflow-wrap:anywhere}.fb-items td:last-child{text-align:right;white-space:nowrap;font-weight:600;padding-left:8px}
.fb-ref{display:inline-flex;align-items:center;gap:8px;background:#FFF4E8;color:#8A3B12;border:0;border-radius:8px;padding:6px 10px;font-weight:700;font-size:15px;letter-spacing:.06em;cursor:pointer}.fb-ref.sm{font-size:13px;padding:4px 8px}.fb-ref-inline{background:transparent;border:0;padding:0;color:inherit;font:inherit;cursor:pointer;text-decoration:underline dotted}.fb-qr{display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px;background:var(--panel2);border-radius:12px;text-align:center}.fb-qr-image{width:min(240px,72vw);max-width:100%;max-height:300px;height:auto;object-fit:contain;background:#fff;padding:8px;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,.06);cursor:zoom-in}.fb-seg{display:flex;gap:6px;background:#fff;border:1px solid var(--line);border-radius:10px;padding:3px}.fb-ch-badge{display:inline-block;font-size:12px;font-weight:700;padding:3px 10px;border-radius:99px}.fb-ch-wechat{background:#E8F8EE;color:#0A7E3B}.fb-ch-alipay{background:#E8F3FF;color:#1468D4}
.fb-bar{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-bottom:4px}.fb-search{width:220px;max-width:100%}.fb-sub{margin-left:auto;color:var(--accent);font-weight:700}.fb-badge{background:var(--panel2);color:var(--muted);padding:1px 7px;border-radius:99px;font-size:11px}.fb-badge.ok{background:#E8F8EE;color:#0A7E3B}
.fb-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:14px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:10px}.fb-title{font-weight:650;font-size:14px}.fb-main{min-width:0;overflow-wrap:anywhere}.fb-meta{font-size:12px;color:var(--muted2);margin-top:4px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}.fb-money{font-weight:700;font-size:15px;white-space:nowrap}.fb-actions{display:flex;gap:8px;flex-wrap:wrap;max-width:320px}.fb-detail-acts{display:flex;gap:8px;flex-wrap:wrap;padding-top:4px}.fb-note{font-size:12.5px;color:#8A3B12;background:#FFF4E8;border-radius:8px;padding:7px 10px;margin-top:6px;overflow-wrap:anywhere}.fb-grp{margin:16px 0 8px;font-size:12px;font-weight:700;color:var(--muted);display:flex;gap:8px;align-items:center}.fb-detail{margin-bottom:16px;overflow-wrap:anywhere}.fb-detail .btn.primary{justify-content:center;padding:12px}
.fb-chips{display:flex;flex-wrap:wrap;gap:6px}.fb-chip{font-size:12px;text-align:left;white-space:normal}
.fb-line{display:grid;grid-template-columns:minmax(0,1fr) 130px 32px;gap:8px;align-items:center;margin-bottom:8px}.fb-line input{width:100%;min-width:0}.fb-total{text-align:right;margin-top:6px;color:var(--accent)}.fb-total b{font-size:20px}
.fb-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}.fb-th{border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#fff;padding:0;text-align:left;min-width:0;cursor:pointer}.fb-th img,.fb-file{width:100%;height:72px;object-fit:contain;background:var(--panel2)}.fb-file{display:flex;align-items:center;justify-content:center;font-size:11px}.fb-cap{display:block;font-size:11px;padding:5px 6px;color:var(--fg);overflow-wrap:anywhere}.fb-preview{max-width:100%;max-height:70vh;display:block;margin:auto}
.fb-lb{position:fixed;inset:0;z-index:150;display:grid;place-items:center;padding:16px}.fb-lb[hidden]{display:none}.fb-lb-bg{position:absolute;inset:0;background:rgba(20,14,32,.66)}.fb-lb-box{position:relative;z-index:1;background:#fff;border-radius:14px;width:min(820px,96vw);max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.35)}.fb-lb-head,.fb-lb-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-bottom:1px solid var(--line)}.fb-lb-foot{border-bottom:0;border-top:1px solid var(--line);justify-content:flex-end}.fb-lb-body{padding:14px;overflow:auto;text-align:center}.fb-lb-note{margin-top:10px;font-size:13px;color:var(--muted);background:var(--panel2);padding:8px 12px;border-radius:8px;text-align:left;overflow-wrap:anywhere}
.fb-up{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.fb-upc{border:1px solid var(--line);border-radius:10px;overflow:hidden;background:#fff;min-width:0}.fb-upc>input{border:0;border-top:1px solid var(--line);width:100%;min-width:0;padding:7px 8px;font-size:12px}.fb-up-img{height:74px;background:var(--panel2);position:relative;overflow:hidden}.fb-up-img img{width:100%;height:100%;object-fit:contain}.fb-up-img>button{position:absolute;right:4px;top:4px;background:#fff}.fb-upc>.tiny{display:block;padding:3px 6px;overflow-wrap:anywhere}.fb-progress{height:3px;background:#E7E2EC}.fb-progress i{display:block;height:3px;background:var(--accent)}
@media(max-width:700px){.fb-row{grid-template-columns:minmax(0,1fr) auto;gap:10px}.fb-actions{grid-column:1/-1;max-width:none}.fb-search{width:100%}.fb-tabs{flex-wrap:wrap}.fb-tabs .tab{padding:10px 8px;font-size:12px}.fb-line{grid-template-columns:minmax(0,1fr) 90px 28px}.fb-line .btn{padding:4px}#fbEditor .form-grid{grid-template-columns:1fr}.fb-detail .panel-body{padding:14px}.fb-up{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}.fb-ref{max-width:100%;overflow-wrap:anywhere}}
`;document.head.append(style);
  }
  // No model request runs from rendering; only the explicit check button spends quota.
  const fqReviewUI={entries:new Map(),aiStatus:null};
  const fqReviewStamp=doc=>[doc.updatedAt,doc.currentVersionId].join(':');
  function fqReviewEligible(doc){return doc.status==='revising'&&!doc.archived&&(de()||(ne()&&ce.manage(doc.studentId))||(oe()&&doc.writerId===ae()?.id));}
  function fqReviewFetch(doc,entry){
    entry.loading=true;
    fqReviewUI.aiStatus ||= ge.call('GET','/ai/status').catch(()=>({enabled:false,essay:false}));
    Promise.all([ge.call('GET','/documents/'+encodeURIComponent(doc.id)+'/review-checks'),fqReviewUI.aiStatus]).then(([data,status])=>{
      entry.list=data.checklist;entry.ai=status;entry.error='';
    }).catch(error=>entry.error=error.message).finally(()=>{entry.loading=false;if(location.hash==='#/doc/'+doc.id)Vs();});
  }
  function fqReviewPanel(doc){
    if(!fqReviewEligible(doc))return '';
    let entry=fqReviewUI.entries.get(doc.id);
    if(!entry||entry.stamp!==fqReviewStamp(doc)){
      entry={stamp:fqReviewStamp(doc),loading:false,list:null,busy:false};fqReviewUI.entries.set(doc.id,entry);fqReviewFetch(doc,entry);
    }
    const list=entry.list;
    const head=`<div class="panel-head"><div><h3>${I('checksq')} 退回意见清单</h3><p>对照最近一条顾问或主管的退回意见，逐条检查。</p></div><button class="btn sm" data-act="review-check-refresh" data-id="${a(doc.id)}" ${entry.busy?'disabled':''}>刷新</button></div>`;
    if(entry.loading||!list)return `<section class="panel rc-panel">${head}<div class="panel-body small muted">${a(entry.error||'正在读取退回意见…')}</div></section>`;
    const eligible=list.lines.filter(line=>!line.manual&&line.program!=='found'&&line.model?.status!=='handled');
    return `<section class="panel rc-panel">${head}<div class="panel-body stack tight">${!list.readable?'<div class="notice">当前版本为网盘或上传文件，系统读不到正文；仅显示意见与手工勾选。</div>':`<div class="tiny muted2">程序粗判，仅供参考。${list.comparisonAvailable?'发现相关句子变化不等于完整落实意见，请老师逐条核实。':'上一版正文不可读，程序无法比较；可手工核对。'}</div>`}${list.omitted?`<div class="tiny muted2">仅列前12条，另有${list.omitted}条请对照原始审核意见。</div>`:''}${list.lines.map(line=>{
      const label=line.manual?'已手工标记处理':line.model?({handled:'已处理（模型核对）',unhandled:'未处理（模型核对）',uncertain:'不确定（模型核对）'}[line.model.status]||'不确定（模型核对）'):line.program==='found'?'已在正文中找到相关修改':list.readable?'正文里还没看到':'待手工核对';
      const model=line.model;
      return `<div class="rc-row"><label class="rc-toggle"><input type="checkbox" data-act="review-check-toggle" data-id="${a(doc.id)}" data-hash="${line.hash}" aria-label="标记已处理：${a(line.text)}" ${line.manual?'checked':''} ${entry.busy?'disabled':''}></label><div class="rc-main"><div>${a(line.text)}</div><div class="rc-meta"><span class="pill ${line.manual?'ok':line.program==='found'?'info':''}">${label}</span><span class="tiny muted2">${line.manual?'取消勾选可重新核对':'勾选表示已手工处理'}</span></div>${model?`<div class="rc-model"><b>模型：${{handled:'已处理',unhandled:'未处理',uncertain:'不确定'}[model.status]||'不确定'}</b> · ${a(model.reason)}${model.quote?`<blockquote>${a(model.quote)}</blockquote>`:''}</div>`:''}</div></div>`;
    }).join('')||'<div class="small muted">还没有可拆分的退回意见。</div>'}${list.readable&&list.lines.length?entry.ai?.enabled&&entry.ai?.essay?`<div class="rc-actions"><select class="select" data-review-tier="${a(doc.id)}" aria-label="核对模型" ${entry.busy?'disabled':''}><option value="flash" ${entry.mode!=='pro'?'selected':''}>自动 · Flash</option><option value="pro" ${entry.mode==='pro'?'selected':''}>Pro</option></select><button class="btn sm primary" data-act="review-check-model" data-id="${a(doc.id)}" ${entry.busy||!eligible.length?'disabled':''}>${entry.busy?'正在核对…':'核对还没勾的几条（'+eligible.length+'）'}</button></div><div class="tiny muted2">点击才扣 chat 额度（Pro另计）；只发送待确认意见与相关句段，已粗判有改动或已手工处理的条目不外发。结果不会修改正文。</div>`:`<div class="tiny muted2">${entry.ai?.essay?'模型未配置':'模型核对未对当前角色开放'}；程序粗判与手工勾选仍可使用。</div>`:''}</div></section>`;
  }
  ms['review-check-refresh']=button=>{fqReviewUI.entries.delete(button.dataset.id);fqReviewUI.aiStatus=null;Vs();};
  async function fqReviewUIWrite(id,change){
    const entry=fqReviewUI.entries.get(id);if(!entry?.list||entry.busy)return;
    const list=entry.list,mode=document.querySelector('[data-review-tier="'+id+'"]')?.value||entry.mode||'flash';entry.mode=mode;entry.busy=true;Vs();
    try{
      const base={base:list.base,reviewId:list.reviewId,versionId:list.versionId};
      const result=change?await ge.call('POST','/documents/'+encodeURIComponent(id)+'/review-checks',{...base,...change}):await ge.call('POST','/ai/review-checks',{...base,docId:id,mode});
      const nextDoc=result.document,curDoc=st.get('documents',id);
      if(nextDoc){
        const idx=(st.data.documents||[]).findIndex(d=>d.id===id);
        if(idx>=0)st.data.documents[idx]=Object.assign(st.data.documents[idx],nextDoc);
        if(nextDoc.updatedAt&&st.stamps)st.stamps['documents:'+id]=nextDoc.updatedAt;
      }else if(curDoc&&result.checklist?.base){
        curDoc.updatedAt=result.checklist.base;
        if(st.stamps)st.stamps['documents:'+id]=result.checklist.base;
      }
      const doc=st.get('documents',id);entry.list=result.checklist;if(doc)entry.stamp=fqReviewStamp(doc);entry.error='';
      Ae(change?'手工核对已保存':'核对完成；请老师核实结果，正文未改动');
    }catch(error){
      if(error.status===409){await st.load();fqReviewUI.entries.delete(id);}
      Ae(error.message,{error:true});
    }finally{entry.busy=false;Vs();}
  }
  ms['review-check-model']=button=>{fqReviewUIWrite(button.dataset.id).catch(error=>Ae(error.message,{error:true}));};
  document.addEventListener('change',event=>{
    const target=event.target;if(target.dataset.reviewTier){const entry=fqReviewUI.entries.get(target.dataset.reviewTier);if(entry)entry.mode=target.value;return;}if(target.dataset.act==='review-check-toggle')fqReviewUIWrite(target.dataset.id,{lineHash:target.dataset.hash,checked:target.checked}).catch(error=>Ae(error.message,{error:true}));
  });
  {
    const style=document.createElement('style');style.id='fq-review-check-styles';style.textContent=`.rc-panel{min-width:0}.rc-row{display:grid;grid-template-columns:20px minmax(0,1fr);gap:8px;padding:10px 0;border-bottom:1px solid var(--line)}.rc-toggle{padding-top:2px}.rc-main{min-width:0;overflow-wrap:anywhere;white-space:pre-wrap}.rc-meta{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px}.rc-model{font-size:12px;color:var(--muted);margin-top:8px}.rc-model blockquote{margin:6px 0 0;padding-left:10px;border-left:3px solid var(--line);overflow-wrap:anywhere}.rc-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.rc-actions .select{width:auto;max-width:100%}@media(max-width:600px){.rc-panel .panel-head{flex-wrap:wrap;gap:8px}.rc-main .pill{white-space:normal}.rc-actions>*{max-width:100%}}`;document.head.append(style);
  }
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
  function diyGetPaywallSpec(t) {
    const q = diyTierQuotas(),
      e = {
        dual_platform: {
          badge: "多通道截止防漏 · 高频刚需",
          title: "在同一处追踪主网申与预审作品集的截止日期",
          pain: "英国音乐学院既要 10 月初交 UCAS 主网申，又要 10–12 月单独在 Acceptd 上传预审视频；美国院校主网申、试音排期与奖学金表也分开截止。免费体验版每校仅追踪 1 个主截止日。",
          rec: "starter_599",
          reqKind: "library",
          unlockTitle: `开通启航版 ¥599 立享：一校多通道独立倒计时 + 解锁名额升至 ${q.starter} 所`,
          pts: ["一校自由添加 UCAS Conservatoires + Acceptd / 奖学金独立截止与核对标记", `全球音乐学院解锁名额由 ${q.free} 所升至 ${q.starter} 所（永久可查）`, "目标院校建档扩容至 30 所 + 全套 12 项排期模板 + 纯净无水印汇报 PDF"]
        },
        library_quota: {
          badge: `多校选校对比 · ${q.starter} 所 / ${q.pro} 所 / 全库 75+ 所`,
          title: "横向对比全球顶尖音乐学院的预审曲目、语言分数线与截止节点",
          pain: `免费体验版含 ${q.free} 所院校解锁名额。当你需要横向对比 5–8 所冲刺、主申与保底音乐学院的曲目要求与语言豁免条件时，可按目标校数量升级对应方案。`,
          rec: "pro_899",
          reqKind: "school",
          unlockTitle: `升级方案立享：院校解锁名额扩容（启航版 ${q.starter} 所 / 联申进阶版 ${q.pro} 所 / 尊享护航版全库 75+ 所）`,
          pts: [`启航版 ¥599 解锁 ${q.starter} 所 · 联申进阶版 ¥899 解锁 ${q.pro} 所 · 尊享护航版 ¥1,299 全库 75+ 所不限数`, "全部院校均含教研核实中英文曲目要求、语言直录线与官网参考出处", "联申进阶版同步开放跨校曲目统筹、推荐信进度表、文书逐句润色与多版本恢复"]
        },
        template: {
          badge: "专业申请排期 · 12 项完整节点模板",
          title: "解锁音乐留学全流程 12 项专业时间线模板",
          pain: "从曲目定稿、录音场地预约、预审录像检查到现场面试伴奏与签证确认，按目标截止日一键倒推全年准备计划。",
          rec: "starter_599",
          reqKind: "template",
          unlockTitle: `开通启航版 ¥599 立享：12 项专业模板 + ${q.starter} 所院校解锁 + 多通道截止`,
          pts: ["覆盖选曲、预审录制、推荐信跟进、网申递交、现场复试与录取确认全环节", `同步扩容至 ${q.starter} 所全球音乐学院解锁与 30 所目标校建档容量`, "支持导出纯净无水印家长/专业老师进度汇报 PDF"]
        },
        clean_pdf: {
          badge: "家长与导师汇报 · 纯净无水印 PDF",
          title: "导出高清无水印《音乐留学选校与申请进度汇报单》",
          pain: "发给父母或主专业导师审阅选校梯度与时间规划时，纯净正式版汇报单更清晰得体。",
          rec: "starter_599",
          reqKind: "report",
          unlockTitle: `开通启航版 ¥599 起立即去除试用角标，同时扩容至 ${q.starter} 所院校解锁`,
          pts: ["一键打印或另存为纯净无水印高清 PDF 申请汇报单", `同步扩容至 ${q.starter} 所全球音乐学院解锁与 30 所目标校建档容量`, "开放一校多通道（UCAS + Acceptd）独立截止防漏追踪"]
        },
        fourth_school: {
          badge: `多校联申扩容 · 已用满免费 ${q.free} 校体验名额`,
          title: "音乐学院录取受当年专业名额影响大，稳妥录取通常需 5–8 所梯度组合",
          pain: "建议按「冲刺 2 所 + 主申 3–4 所 + 保底 2 所」建立选校梯队，并统一统筹各校预审曲目与推荐老师上传进度。",
          rec: "pro_899",
          reqKind: "library",
          unlockTitle: `开通联申进阶版 ¥899 立享：${q.pro} 所院校解锁 + 跨校曲目统筹 + 推荐信进度表`,
          pts: [`院校解锁名额升至 ${q.pro} 所，目标校建档上限由 3 所扩容至 30 所`, "同步开启「跨校曲目复用表 + AI 逐校排查禁选曲号 + 推荐信跨校进度表」", "开放文书逐句润色、多版本恢复与纯净无水印进度汇报单导出"]
        },
        repertoire: {
          badge: "🔥 推荐多校联申",
          title: "按目标院校整理曲目、排练与录制进度",
          pain: "古典各时期覆盖与禁选曲号、现代流行/爵士自选风格曲目、背谱时长与录制机位……各校规定各不相同，靠记忆极易在录制前夕发现漏练一首！",
          rec: "pro_899",
          reqKind: "service",
          unlockTitle: `开通联申进阶版 ¥899 立享：${q.pro} 所院校解锁 + 跨校曲目工作台 + 推荐信进度表`,
          pts: ["统一维护跨校复用曲目单，清晰追踪每首曲目的排练、背谱与录像状态", "AI 逐条对照各目标校官方曲目要求，提前标出风格/时期缺漏与禁选曲号冲突", "同步开放「推荐信跨校进度表」「文书逐句润色与多版本」及 80 次常规 + 20 次深度精修"]
        },
        recommenders: {
          badge: "联申防漏利器 · 推荐信跨校进度表",
          title: "统一跟进各位推荐老师的投递状态",
          pain: "英国音乐学院多走 UCAS Conservatoires 共用推荐信，而美国及独立院校每申一所都会给老师单独发上传链接，极易混淆哪位老师已传哪所。",
          rec: "pro_899",
          reqKind: "service",
          unlockTitle: `开通联申进阶版 ¥899 立享：推荐信跨校进度表 + ${q.pro} 所院校解锁 + 得体催件草稿`,
          pts: ["一张进度表看清每位推荐老师在共用通道与各独立院校的邀请/上传状态", "一键起草得体礼貌的中英文推荐信邀请与提醒邮件", "同步开放跨校曲目统筹、面试轮次管理、文书逐句润色与 80 次常规 + 20 次深度精修"]
        },
        essay_versions: {
          badge: "文书精修必备 · 逐句润色与分校定制稿",
          title: "开放 AI 逐句润色、历史版本随时恢复与分校定制稿",
          pain: "不同音乐学院字数要求（500 / 800 / 1000 词）与意向导师方向不同；联申进阶版支持逐句打磨表达，并自动留存每版修改记录与分校定制稿。",
          rec: "pro_899",
          reqKind: "service",
          unlockTitle: `开通联申进阶版 ¥899 立享：文书逐句润色 + 历史版本恢复 + 分校定制稿 + ${q.pro} 所院校解锁`,
          pts: ["开放 AI 逐句润色，优化句式、衔接与地道表达（80 次常规 + 20 次深度精修）", "每次保存自动留存历史版本，随时查阅对比或一键恢复", "从通用主稿一键生成各目标音乐学院专属定制稿，互不覆盖"]
        },
        escort_voucher: {
          badge: "🛡️ 18 个月内签约全程服务 · ¥1,299 全额抵扣",
          title: "申请拿不准？约一次枫琴资深导师 1v1 把关，¥1,299 还能全额抵扣全程服务",
          pain: "选校冲刺梯度合不合理？预审曲目搭配稳不稳妥？个人陈述够不够打动招生官？尊享护航版含全库 75+ 所不限数与真人导师把关，后续转全程服务一分钱不白花。",
          rec: "escort_1299",
          reqKind: "service",
          unlockTitle: "开通尊享护航版 ¥1,299 立享：全库 75+ 所不限数 + 导师 1v1 把关 + 全额抵扣保障",
          pts: [q.escort > 0 ? `院校要求解锁升至 ${q.escort} 所 + 200 次常规 + 60 次深度精修` : "全库 75+ 所全球音乐学院不限所数随时查 + 200 次常规 + 60 次深度精修", "赠送 1 次「枫琴资深导师 1v1 深度看稿」（选校曲目单或核心文书二选一）", "18 个月内签约枫琴全程申请服务：已付 ¥1,299 全额抵扣，已填档案直接同步至专属顾问"]
        }
      };
    return e[t] || e.repertoire;
  }
  const diyPaywallAlias = { school: "library_quota", library: "library_quota", report: "clean_pdf", service: "escort_voucher" },
    diyPaywallState = { key: "repertoire", ref: "", tier: "pro_899" };
  function ja(t) {
    return t.map(t => `<span class="diy-ph" style="width:${t}px"></span>`).join(" ");
  }
  function Aa(t) {
    const e = [96, 128, 84, 140, 110, 72, 122, 90, 136, 100, 80, 118];
    return Array.from({
      length: t
    }, (t, s) => `<button type="button" class="locked" tabindex="-1">${ja([e[s % e.length]])}</button>`).join("");
  }
  function diyOpenPaywall(e, s = "", o_tier = "") {
    const n = ha();
    if (!n) return;
    const q = diyTierQuotas(),
      ent = diyEnt(n),
      l_key = ["dual_platform", "library_quota", "template", "clean_pdf", "fourth_school", "repertoire", "recommenders", "essay_versions", "escort_voucher"].includes(e) ? e : diyPaywallAlias[e] || "repertoire",
      r = diyGetPaywallSpec(l_key),
      tierOrder = ["free", "starter_599", "pro_899", "escort_1299"];
    let c = o_tier;
    if (!c) {
      const recTier = r.rec || "pro_899",
        curIdx = tierOrder.indexOf(ent.planEffective || "free"),
        recIdx = tierOrder.indexOf(recTier);
      c = curIdx >= recIdx && curIdx < tierOrder.length - 1 ? tierOrder[curIdx + 1] : recTier;
    }
    diyPaywallState.key = l_key, diyPaywallState.ref = s, diyPaywallState.tier = c;
    const u_refName = ("school" === e || "library_quota" === l_key) && s ? dt(s)?.en || s : "template" === e && s ? Ys.find(t => t.id === s)?.title || "" : s,
      m_tiers = [
        ["starter_599", "启航版", "¥599", `解锁 ${q.starter} 所院校 + 多通道截止`, `解锁 ${q.starter} 所全球音乐学院 · 30 校建档 · 多通道截止 · 15 次 AI 常规 · 无水印汇报单`],
        ["pro_899", "联申进阶版", "¥899", `🔥 推荐多校联申 · 解锁 ${q.pro} 所`, `解锁 ${q.pro} 所全球音乐学院 + 跨校曲目&AI 核对 + 推荐信进度表 + 文书逐句润色与多版本 + 80 次常规 + 20 次深度精修`],
        ["escort_1299", "尊享护航版", "¥1,299", "🛡️ 全库 75+ 所 + 全额抵扣", `${q.escort > 0 ? "解锁 " + q.escort + " 所" : "全库 75+ 所不限所数随时查"} + 200 次常规 + 60 次深度精修 + 1 次资深导师 1v1 把关 + 18 个月内 ¥1,299 全额抵扣全程服务`]
      ],
      selTier = m_tiers.find(t => t[0] === c) || m_tiers[1],
      badgeCls = "escort_1299" === (r.rec || c) ? "vip" : "pro",
      p_shop = diyShopBtn("btn sm", "前往枫琴小红书 / 微店自助购码"),
      w_wxBtn = diyWxCopyBtn("btn sm");
    Oe({
      title: u_refName && "library_quota" === l_key ? `解锁「${u_refName}」与更多全球音乐学院要求` : "升级枫琴音乐留学会员",
      sub: r.unlockTitle || "按需选择院校要求与申请管理工具",
      wide: !0,
      cancelLabel: "稍后再看",
      submitLabel: "请顾问联系我",
      body: `<div class="diy-paywall stack">
        <div><span class="diy-badge ${badgeCls}">${a(r.badge || "多校联申推荐")}</span><h3>${a(r.title)}</h3>${r.pain ? `<p class="small muted" style="margin:4px 0 8px;line-height:1.65">${a(r.pain)}</p>` : ""}<div class="stack tight">${(r.pts || []).map(pt => `<div class="diy-check"><b>✓</b><span>${a(pt)}</span></div>`).join("")}</div></div>
        <div class="diy-tier-switch" role="group" aria-label="选择会员档位">${m_tiers.map(([key,name,price]) => `<button type="button" class="btn sm ${c === key ? "primary" : ""}" data-act="diy-pw-tier" data-tier="${key}" aria-pressed="${c === key}">${a(name)} ${a(price)}${key === "pro_899" ? " · 主推" : ""}</button>`).join("")}</div>
        <section class="card diy-selected-tier"><b>${a(selTier[1])} ${a(selTier[2])} / 365 天</b><p class="small">${a(selTier[4])}</p></section>
        <div><label for="diyModalRedeemInput" class="small">兑换码</label><div class="row mt8 diy-redeem-row"><input class="input" id="diyModalRedeemInput" autocomplete="off" placeholder="输入兑换码"><button type="button" class="btn sm primary" data-act="diy-modal-redeem">兑换</button></div><p class="tiny muted">兑换码输入后立即生效；顾问人工开通会在 24 小时内完成</p></div>
        <div class="diy-contact row">${ba()}<div class="stack tight"><span class="small">可向顾问咨询套餐或人工开通。</span><div class="row" style="flex-wrap:wrap">${w_wxBtn}${p_shop}</div></div></div>
      </div>`,
      onSubmit: () => {
        const e_kind = "school" === r.reqKind && !s ? "library" : Nn_front.includes(r.reqKind) ? r.reqKind : "service",
          a_ref = s || c;
        t ? ge.call("POST", "/diy/request", {
          kind: e_kind,
          ref: a_ref
        }).then(t => t).then(t => {
          n.requests = t.requests, Ae("已提交联系请求，顾问将尽快与你联系", { ok: !0 }), Vs();
        }).catch(t => Ae(t.message, {
          error: !0
        })) : (n.requests ||= [], n.requests.some(t => !t.done && t.kind === e_kind && t.ref === a_ref) || n.requests.push({
          id: i("req"),
          kind: e_kind,
          ref: a_ref,
          at: d(),
          done: !1
        }), ea.save(), Ae("已提交联系请求，顾问将尽快与你联系", { ok: !0 }), Vs());
      }
    });
  }
  if ("undefined" != typeof window) window.FQ_DIY_PAYWALL = (k, ref = "", tier = "") => diyOpenPaywall(k, ref, tier);
  const Nn_front = ["school", "template", "report", "library", "service"];
  function Oa(t, e = "") {
    diyOpenPaywall(t, e);
  }
  function diyAssertWritable(t) {
    if (!t) throw new Error("请先登录");
    if (diyEnt(t).readOnly) throw new Error("会员已到期，档案保留可查阅和导出；续期后即可恢复编辑");
  }
  function diySyncPrimaryAppFields(t, e) {
    const s = diyPartsOf(t, e);
    if (s.length) {
      const a = diyPrimaryDeadline(t, e);
      e.system = s.map(t => t.platformName).filter(Boolean).join(" + ") || e.system || "";
      e.deadline = a.date || "";
      e.deadlineVerified = !!a.verified;
    }
  }
  function Ca(t, e, s) {
    const rec = diyRecommendSchools(t),
      i = [...rec.recommended.map(t => t.school), ...rec.otherSchools.map(t => t.school)],
      recSet = new Set(rec.recommended.map(t => t.school.id)),
      d = diyEnt(t),
      upHint = diyNextQuotaHint(d),
      n = e?.schoolId || s || "",
      o = !d.readOnly && !d.allSchools && d.unlockedSchoolIds.length < d.schoolQuota,
      l = e => ua.school(t, e.id)
        ? `<label class="diy-pick ${n === e.id ? "sel" : ""}"><input type="radio" name="schoolId" value="${a(e.id)}" ${n === e.id ? "checked" : ""}>${fqSchoolLogo(e, 32, "ok")}<span style="flex:1"><b>${a(e.en)}</b> <span class="small muted">${a(e.zh || "")}</span><br><span class="tiny muted2">${a(e.country || "")}${e.city_zh ? " · " + a(e.city_zh) : ""}</span></span><span class="pill ok">✓ 已解锁</span></label>`
        : `<button type="button" class="diy-pick locked" data-act="${o ? "diy-unlock-school" : "diy-paywall"}" ${o ? `data-school="${a(e.id)}" data-from-new-app="1"` : `data-key="library_quota" data-tier="${a(upHint.tier)}" data-ref="${a(e.id)}"`}>${fqSchoolLogo(e, 32, "locked")}<span style="flex:1"><b>${a(e.en)}</b>${recSet.has(e.id) ? ` <span class="tag" style="background:#ECFDF5;color:#065F46">${a(ot(t.majorId))}匹配</span>` : ""}<br><span class="tiny">${a(e.zh)} · ${a(e.country || "")}</span></span>${o ? `<span class="pill info plain">点此解锁（剩 ${d.schoolQuota - d.unlockedSchoolIds.length} 所）</span>` : `<span class="pill plain">${a(upHint.short)} ${Qs()}</span>`}</button>`;
    return e ? `<div class="form-grid">${Le("name", "院校名称", e.name, "text", {
      required: !0
    })}${Le("program", "项目 / 专业名称", e.program)}${Le("level", "申请学位层次", e.level || t.level, "select", {
      options: us
    })}${Le("majorId", "专业方向", e.majorId || t.majorId, "select", {
      options: cs()
    })}${Le("system", "主申请通道（也可在概览添加多通道）", e.system)}${Le("deadline", "官网截止日期", e.deadline, "date")}${Le("note", "申请备注", e.note, "textarea", {
      full: !0
    })}</div>` : `<div class="tiny muted2" style="font-weight:800">从全球音乐学院要求库选择（已按「${a(ot(t.majorId))}」智能排序 · 已解锁 ${ua.openSchools(t).length} 所${d.allSchools ? "" : ` / 当前档位可解锁 ${d.schoolQuota} 所`}）</div>
    <div style="max-height:300px;overflow:auto;padding-right:4px">${i.filter(e => ua.school(t, e.id)).map(l).join("")}${i.filter(e => !ua.school(t, e.id)).map(l).join("")}</div>
    <label class="diy-pick ${n ? "" : "sel"}"><input type="radio" name="schoolId" value="" ${n ? "" : "checked"}><span class="abbr" style="background:#8E8798">＋</span><span style="flex:1"><b>自主添加其他音乐院校</b><br><span class="tiny muted2">如德国/奥地利国立音乐学院或综合大学音乐学院，不占用名校库解锁名额</span></span></label>
    <div class="form-grid mt16">${Le("name", "自主添加时：院校名称", "", "text", {
      placeholder: "如 Universität Mozarteum Salzburg / Hochschule für Musik"
    })}${Le("program", "目标项目 / 专业方向", ot(t.majorId))}${Le("gen", "按学校要求自动生成准备事项（自动跳过已有通用与共用通道事项）", !0, "check", {
      full: !0
    })}</div>`;
  }
  function diyCandidateTasks(t, e, s = null) {
    const a = s ? fa(t, e).filter(t => s.has(t.id)) : fa(t, e),
      dl = typeof diyOfficialDeadlines === "function" ? diyOfficialDeadlines(t, e) : {
        mainDate: (typeof diyPrimaryDeadline === "function" ? diyPrimaryDeadline(t, e)?.date : "") || e?.deadline || "",
        mediaDate: (typeof diyPrimaryDeadline === "function" ? diyPrimaryDeadline(t, e)?.date : "") || e?.deadline || "",
        docDate: (typeof diyPrimaryDeadline === "function" ? diyPrimaryDeadline(t, e)?.date : "") || e?.deadline || "",
        mediaDl: null
      },
      parts = typeof diyPartsOf === "function" ? diyPartsOf(t, e) : (e?.parts || []),
      p0 = parts[0] || null,
      sharedSubId = p0?.shared && p0?.submissionId ? p0.submissionId : "",
      sharedName = sharedSubId ? p0.platformName : "",
      allTasks = typeof ea !== "undefined" && t?.id ? ea.of("tasks", t.id) || [] : [],
      semFn = typeof diyTaskSemanticKey === "function" ? diyTaskSemanticKey : () => "",
      intentFn = typeof diyTaskIntent === "function" ? diyTaskIntent : () => "",
      existSem = new Set(allTasks.map(tk => semFn(t.id, tk, t)).filter(Boolean)),
      existTitles = new Set(allTasks.filter(tk => !(tk.appId || tk.applicationId) || (tk.appId || tk.applicationId) === e.id).map(tk => String(tk.title || "").trim())),
      batchSem = new Set(),
      effLevel = e?.level || t?.level || "PG",
      effMajor = e?.majorId || t?.majorId || "piano",
      notOffReason = e?.schoolId && typeof diySchoolNotOfferedReason === "function" ? diySchoolNotOfferedReason(e.schoolId, effLevel, effMajor) : "",
      prof = typeof diyMajorTaskProfile === "function" ? diyMajorTaskProfile(effMajor, notOffReason ? [] : a, e?.schoolId || null, effLevel) : {
        kind: "performance",
        noAudition: !1,
        hasPortfolio: a.some(x => "portfolio" === x.cat),
        needsRepertoire: a.some(x => "audition" === x.cat),
        hasPrescreenVideo: a.some(x => "audition" === x.cat),
        hasInterview: !1
      },
      ch = e?.schoolId && typeof diyDetectSchoolChannels === "function" ? diyDetectSchoolChannels(e.schoolId, effLevel) : { mediaPortals: [] },
      n = new Set(a.map(t => t.cat)),
      o = [];
    const pushItem = ({ title, due, category, appId = e.id, submissionId = "", semanticKey = "" }) => {
      const cleanTitle = String(title || "").trim();
      if (!cleanTitle) return;
      const key = semanticKey || semFn(t.id, { title: cleanTitle, appId, submissionId }, t);
      if ((key && (existSem.has(key) || batchSem.has(key))) || existTitles.has(cleanTitle) || o.some(x => x.title === cleanTitle)) return;
      if (key) batchSem.add(key);
      o.push({
        title: cleanTitle,
        due: due || "",
        category: category || "other",
        note: "",
        appId: appId || "",
        applicationId: appId || null,
        submissionId: submissionId || null,
        semanticKey: key
      });
    };
    if (notOffReason) {
      pushItem({ title: "核实目标院校本层次专业开设情况与替代方向", due: dl.mainDate, category: "requirements", appId: e.id, semanticKey: `app:${e.id}:reqcheck` });
      return o;
    }
    if (a.length) {
      const procText = a.filter(r => "process" === r.cat).map(r => r.zh || "").join(" ");
      (n.has("english") || /语言|雅思|托福|多邻国|德福|歌德|IELTS|TOEFL|TestDaF|Goethe|B2|C1/i.test(procText)) && pushItem({ title: "核对语言直录要求并规划考试/送分时间", due: dl.docDate, category: "requirements", appId: "", semanticKey: `stu:${t.id}:lang` });
      (n.has("academic") || /成绩单|在读证明|学位证|毕业证|护照|transcript/i.test(procText)) && pushItem({ title: "准备中英文成绩单与在读/学位证明", due: dl.docDate, category: "materials", appId: "", semanticKey: `stu:${t.id}:docs` });
      if (prof.needsRepertoire) {
        pushItem({ title: prof.hasPrescreenVideo ? "敲定本校预审与面试曲目单" : "敲定本校面试曲目单", due: dl.mediaDate, category: "audition", appId: e.id, semanticKey: `app:${e.id}:rep` });
      }
      if (prof.hasPrescreenVideo) {
        pushItem({ title: "完成本校预审录像录制与检查", due: dl.mediaDate, category: "audition", appId: e.id, semanticKey: `app:${e.id}:rec` });
      }
      if (prof.hasPortfolio) {
        pushItem({ title: "整理作品集乐谱/音频与创作阐述（Artist Statement）", due: dl.mediaDate, category: "audition", appId: e.id, semanticKey: `app:${e.id}:portfolio` });
      } else if ("academic" === prof.kind || prof.noAudition) {
        pushItem({ title: prof.hasInterview ? "准备本校专业附加材料（写作样本/经历）与线上面试" : "准备本校专业附加材料（写作样本 / 研究或实践陈述）", due: dl.mainDate, category: "materials", appId: e.id, semanticKey: `app:${e.id}:portfolio` });
      }
      pushItem(sharedSubId
        ? { title: `联系推荐老师确认 ${sharedName} 推荐信提交`, due: dl.mainDate, category: "materials", appId: "", submissionId: sharedSubId, semanticKey: `sub:${sharedSubId}:ref` }
        : { title: "联系推荐老师确认本校推荐信上传方式", due: dl.mainDate, category: "materials", appId: e.id, semanticKey: `app:${e.id}:ref` });
      pushItem(sharedSubId
        ? { title: `完成 ${sharedName} 个人陈述定稿`, due: dl.mainDate, category: "materials", appId: "", submissionId: sharedSubId, semanticKey: `sub:${sharedSubId}:ps` }
        : { title: "完成本校个人陈述 / 补充文书定稿", due: dl.mainDate, category: "materials", appId: e.id, semanticKey: `app:${e.id}:ps` });
      let hasSecUploadPart = !1;
      for (const p_part of parts) if (p_part.label && "主申请" !== p_part.label) {
        hasSecUploadPart = !0;
        const pLab = p_part.platformName && !p_part.label.toLowerCase().includes(p_part.platformName.toLowerCase()) ? `${p_part.label}（${p_part.platformName}）` : p_part.label;
        pushItem({
          title: `核对并提交「${pLab}」`,
          due: p_part.deadline?.date || dl.mediaDate,
          category: "submission",
          appId: e.id,
          submissionId: p_part.submissionId || "",
          semanticKey: p_part.submissionId ? `sub:${p_part.submissionId}:upload` : `app:${e.id}:upload:${p_part.id}`
        });
      }
      if (!hasSecUploadPart && (prof.hasPrescreenVideo || prof.hasPortfolio) && (ch.mediaPortals?.length || dl.mediaDl)) {
        const mp = ch.mediaPortals?.[0];
        pushItem({
          title: mp ? `上传本校预审录像 / 作品集（${mp.label}）` : "上传本校预审录像 / 作品集",
          due: dl.mediaDate,
          category: "audition",
          appId: e.id,
          semanticKey: `app:${e.id}:upload`
        });
      }
      pushItem(sharedSubId
        ? { title: `复核并正式提交 ${sharedName} 网申`, due: dl.mainDate, category: "submission", appId: "", submissionId: sharedSubId, semanticKey: `sub:${sharedSubId}:submit` }
        : { title: "复核网申表并完成正式提交", due: dl.mainDate, category: "submission", appId: e.id, semanticKey: `app:${e.id}:submit` });
    } else {
      const catByIntent = { lang: "requirements", docs: "materials", cv: "materials", ps: "materials", ref: "materials", account: "submission", submit: "submission", rep: "audition", rec: "audition", portfolio: "audition", upload: "audition", live: "audition", offer: "offer" };
      for (const tpl of (typeof Ys !== "undefined" ? Ys : []).filter(x => ua.template(t, x.id))) {
        let intent = intentFn(tpl.title, tpl.id);
        if (["live", "offer"].includes(intent)) continue;
        if ("academic" === prof.kind && ["rep", "rec", "upload"].includes(intent)) continue;
        if ("portfolio" === prof.kind && "rec" === intent) continue;
        if ("performance" === prof.kind && "rec" === intent && e?.schoolId && !prof.hasPrescreenVideo) continue;
        let customTitle = "";
        if ("portfolio" === prof.kind && "rep" === intent) {
          intent = "portfolio";
          customTitle = "整理作品集乐谱/音频与创作阐述（Artist Statement）";
        }
        const isGlobal = ["lang", "docs", "cv"].includes(intent),
          isShared = !isGlobal && sharedSubId && ["account", "ref", "ps", "submit"].includes(intent),
          dueBase = ["rep", "rec", "portfolio", "upload"].includes(intent) ? dl.mediaDate : ["lang", "docs"].includes(intent) ? dl.docDate : dl.mainDate,
          due = null === tpl.offset ? "" : dueBase;
        pushItem({
          title: customTitle || (isShared && "ps" === intent ? `完成 ${sharedName} 个人陈述定稿`
            : isShared && "ref" === intent ? `联系推荐老师确认 ${sharedName} 推荐信提交`
            : isShared && "submit" === intent ? `复核并正式提交 ${sharedName} 网申`
            : isShared && "account" === intent ? `注册 ${sharedName} 账号并核对信息`
            : tpl.title),
          due,
          category: catByIntent[intent] || "other",
          appId: isGlobal || isShared ? "" : e.id,
          submissionId: isShared ? sharedSubId : "",
          semanticKey: intent ? (isGlobal ? `stu:${t.id}:${intent}` : isShared ? `sub:${sharedSubId}:${intent}` : `app:${e.id}:${intent}`) : ""
        });
      }
      pushItem({ title: "对照学校官网核对当年截止日期与专业要求细节", due: dl.mainDate, category: "requirements", appId: e.id, semanticKey: `app:${e.id}:reqcheck` });
    }
    return o;
  }
  function diyOpenTaskPreviewModal(t, e, s = null) {
    const i = diyCandidateTasks(t, e, s);
    if (!i.length) return void Ae("✓ 当前院校与共用通道的准备事项已全部就绪", { ok: !0 });
    Oe({
      title: `预览并勾选要生成的准备事项 · ${e.name}`,
      sub: "已自动跳过已有通用事项与共用平台事项；截止日期对齐学校官网日期",
      wide: !0,
      submitLabel: "✓ 生成勾选的准备事项",
      body: `<div class="stack tight">${i.map((tk, idx) => `<label class="card row" style="padding:9px 12px;gap:10px;align-items:center"><input type="checkbox" style="accent-color:#059669" name="pick_${idx}" checked><div style="flex:1;min-width:0"><b class="small">${a(tk.title)}</b><div class="tiny muted2">${a(diyTaskScopeLabel(t, tk))} · ${a(O[tk.category] || "准备事项")}</div></div><input class="input" type="date" name="due_${idx}" value="${a(tk.due)}" style="max-width:155px"></label>`).join("")}</div>`,
      onSubmit: s => {
        diyAssertWritable(t);
        let a = 0;
        i.forEach((cand, d) => {
          const n = document.querySelector(`#modalForm [name="pick_${d}"]`);
          if (n && n.checked) {
            const dueVal = s[`due_${d}`] || cand.due;
            ea.put("tasks", {
              acct: t.id,
              appId: cand.appId || "",
              applicationId: cand.applicationId || null,
              submissionId: cand.submissionId || null,
              semanticKey: cand.semanticKey || "",
              title: cand.title,
              due: dueVal,
              dueDate: dueVal,
              category: cand.category,
              note: "",
              status: "todo",
              src: "招生要求生成"
            }), a++;
          }
        }), Ae(a ? `✓ 已补充 ${a} 项准备事项` : "未勾选新增任务", { ok: a > 0 }), Vs();
      }
    });
  }
  function Da(t, e) {
    const a = diyCandidateTasks(t, e);
    let i = 0;
    for (const cand of a) ea.put("tasks", {
      acct: t.id,
      appId: cand.appId || "",
      applicationId: cand.applicationId || null,
      submissionId: cand.submissionId || null,
      semanticKey: cand.semanticKey || "",
      title: cand.title,
      due: cand.due,
      dueDate: cand.due,
      category: cand.category,
      note: "",
      status: "todo",
      src: "招生要求生成"
    }), i++;
    return i;
  }
  function _a(t) {
    for (const e of DIY_TABLES) "accounts" !== e && (ea.d[e] = (ea.d[e] || []).filter(e => e.acct !== t));
    ea.d.accounts = ea.d.accounts.filter(e => e.id !== t), ea.save();
  }
  function diyOpenAi(t = {}) {
    if (window.FQAI && "function" == typeof window.FQAI.open) return void window.FQAI.open(t);
    const e = document.querySelector(".fqai-fab");
    e ? e.click() : Ae("AI 留学助手正在准备中，请稍候再试");
  }
  Object.assign(ms, {
    "diy-app-tab"(t) {
      Rs(`#/app/${encodeURIComponent(t.dataset.id)}/${encodeURIComponent(t.dataset.tab || "overview")}`);
    },
    "diy-ai-open"(t) {
      const e = { prompt: t.dataset.prompt || "" };
      t.dataset.app && (e.applicationId = t.dataset.app), diyOpenAi(e);
    },
    "diy-ai-card"(t) {
      const e = t.dataset.kind;
      "paste" === e ? diyOpenAi({ paste: !0 }) : "chat" === e ? diyOpenAi({}) : diyOpenAi({ tool: e });
    },
    "diy-ai-rep"(t) {
      diyOpenAi({ applicationId: t.dataset.app || "", tool: "repertoire" });
    },
    "diy-ai-ref"() {
      diyOpenAi({ tool: "refs" });
    },
    "diy-ai-paste"(t) {
      diyOpenAi({ applicationId: t.dataset.app || "", paste: !0 });
    },
    "diy-lock"(t) {
      Oa(t.dataset.feature || "library", t.dataset.ref || "");
    },
    "diy-logout"() {
      if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
      t ? sa.finally(() => ge.call("POST", "/diy/logout").finally(() => {
        location.href = "/login";
      })) : (va.logout(), location.hash = "#/home", Vs());
    },
    "diy-unlock-school"(e) {
      const s = ha(),
        i = e.dataset.school,
        d = dt(i),
        n = diyEnt(s),
        fromNewApp = "1" === e.dataset.fromNewApp;
      if (!s || !i || !d) return;
      try { diyAssertWritable(s); } catch (t) { return void Ae(t.message, { error: !0 }); }
      if (ua.school(s, i)) return void Rs(e.dataset.app ? `#/app/${e.dataset.app}/requirements` : `#/library/${i}`);
      const o = n.unlockedSchoolIds.length;
      if (!n.allSchools && o >= n.schoolQuota) return void diyOpenPaywall("library_quota", i, diyNextQuotaHint(n).tier);
      De(`确认使用 1 个名额永久解锁「${a(d.en)}（${a(d.zh || "")}）」官方完整招生要求？（当前已用 ${o} / ${n.schoolQuota} 所，解锁后永久可查，不可更换）`, () => {
        if (Zs) {
          ge.call("POST", "/diy/reqdb/unlock", { schoolId: i }).then(t => {
            s.grants ||= { schools: [], templates: [], report: !1, all: !1 };
            s.grants.unlocked_school_ids = t.unlockedSchoolIds || f([...(s.grants.unlocked_school_ids || []), i]);
            delete s.entitlements;
            const a = (ea.reqdb?.schools || []).find(t => t.id === i);
            a && (t.school && Object.assign(a, t.school), a.open = !0);
            if (Array.isArray(t.records)) {
              ea.reqdb.records = (ea.reqdb.records || []).filter(t => t.school !== i).concat(t.records);
              st.reqdb = ea.reqdb;
              diyLoadedSchools.add(i);
            }
            if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
            Ce(), Ae(`✓ 已永久解锁 ${d.en} 官方要求`, { ok: !0 }), fromNewApp ? ms["diy-app-new"]({ dataset: { school: i } }) : e.dataset.app ? Rs(`#/app/${e.dataset.app}/requirements`) : Vs(), window.FQAI?.refresh?.();
          }).catch(t => Ae(t.message, { error: !0 }));
        } else {
          s.grants ||= { schools: [], templates: [], report: !1, all: !1 };
          s.grants.unlocked_school_ids = f([...(s.grants.unlocked_school_ids || []), i]);
          delete s.entitlements;
          if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
          ea.save(), Ce(), Ae(`✓ 已永久解锁 ${d.en} 官方要求`, { ok: !0 }), fromNewApp ? ms["diy-app-new"]({ dataset: { school: i } }) : e.dataset.app ? Rs(`#/app/${e.dataset.app}/requirements`) : Vs();
        }
      }, { yes: "✓ 确认解锁" });
    },
    "diy-app-new"(t) {
      const e = ha(),
        s = diyEnt(e);
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      if (ea.of("apps", e.id).length >= s.appLimit) return void diyOpenPaywall("fourth_school");
      Oe({
        title: "添加目标音乐院校",
        sub: `当前已建档 ${ea.of("apps", e.id).length} / ${s.appLimit} 所 · 可从全球院校库导入或自主添加`,
        wide: !0,
        body: Ca(e, null, t.dataset.school),
        submitLabel: "✓ 添加目标院校",
        onSubmit: t => {
          diyAssertWritable(e);
          const curEnt = diyEnt(e);
          if (ea.of("apps", e.id).length >= curEnt.appLimit) throw new Error(`已达当前方案建档上限（${curEnt.appLimit} 所）`);
          const s = t.schoolId ? dt(t.schoolId) : null;
          if (s && !ua.school(e, s.id)) throw new Error("请先点击解锁该院校要求，或改用下方自主添加");
          if (!s && !t.name) throw new Error("请选择目标院校，或填写自主添加的院校名称");
          const notOff = s && "function" == typeof diySchoolNotOfferedReason ? diySchoolNotOfferedReason(s, e.level, e.majorId) : "";
          if (notOff) throw new Error(`${s.zh || s.en} 当前学位层次未开设「${ot(e.majorId)}」：${notOff}`);
          const dlInfo = s ? diyOfficialDeadlines(e, { schoolId: s.id, level: e.level, majorId: e.majorId, program: t.program }) : null,
            a = dlInfo?.appDl?.d || "",
            d_sys = s && s.system || "",
            ch = s && "function" == typeof diyDetectSchoolChannels ? diyDetectSchoolChannels(s, e.level) : { primaryPlatform: "school_portal", primaryName: d_sys || "学校官网网申", mediaPortals: [] },
            n = ch.primaryPlatform,
            o = d_sys || a || ch.mediaPortals?.length ? (() => {
              let mainSub = C[n]?.shared ? ea.of("submissions", e.id).find(t => t.platform === n) : null;
              mainSub || (mainSub = ea.put("submissions", {
                acct: e.id,
                platform: n,
                name: C[n]?.shared ? C[n].label : ch.primaryName || d_sys || (s ? s.en : "主申请通道"),
                status: "not_started"
              }));
              const arr = [{
                id: i("prt"),
                label: "主申请",
                submissionId: mainSub.id,
                platformName: C[n]?.shared ? C[n].label : ch.primaryName || d_sys || "学校官网网申",
                deadline: { date: a, verified: !!(s && a), note: dlInfo?.appDl?.p || "" }
              }];
              if (curEnt.multiSubmission && s && (ch.mediaPortals?.length || (dlInfo?.mediaDl?.d && dlInfo.mediaDl.d !== a))) {
                const mp = ch.mediaPortals?.[0],
                  mPlat = mp?.platform && C[mp.platform] ? mp.platform : "school_portal",
                  mSub = ea.put("submissions", {
                    acct: e.id,
                    platform: mPlat,
                    name: mp?.label || `${s.abbr || s.en} 预审/作品集`,
                    status: "not_started"
                  }),
                  mDate = dlInfo?.mediaDl?.d || a;
                arr.push({
                  id: i("prt"),
                  label: mp ? `${mp.label} 预审/作品集` : "预审 / 作品集",
                  submissionId: mSub.id,
                  platformName: mp?.label || C[mPlat]?.label || "预审/作品集端口",
                  deadline: { date: mDate, verified: !!(s && mDate), note: dlInfo?.mediaDl?.p || "" }
                });
              }
              return arr;
            })() : [],
            l = ea.put("apps", {
              acct: e.id,
              schoolId: s ? s.id : "",
              name: s ? s.en : t.name,
              schoolName: s ? s.en : t.name,
              program: t.program,
              level: e.level,
              majorId: e.majorId,
              system: d_sys,
              deadline: a,
              deadlineVerified: !!(s && a),
              stage: 0,
              parts: o,
              reqConfirmed: null
            });
          if (s && t.gen && Zs && diyNeedSchoolLoad(e, s.id)) {
            Rs("#/app/" + l.id);
            diyLoadSchool(s.id).finally(() => {
              const r = Da(e, l);
              Ae(`✓ 已添加 ${l.name}` + (r ? `，并补充 ${r} 项准备事项` : ""), { ok: !0 }), Vs();
            });
            return;
          }
          const r = t.gen ? Da(e, l) : 0;
          Ae(`✓ 已添加 ${l.name}` + (r ? `，并补充 ${r} 项准备事项` : ""), { ok: !0 }), Rs("#/app/" + l.id);
        }
      });
    },
    "diy-app-edit"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      Oe({
        title: "编辑目标院校信息",
        body: Ca(e, s),
        onSubmit: t => {
          diyAssertWritable(e);
          Object.assign(s, {
            name: s.schoolId ? s.name : t.name,
            schoolName: s.schoolId ? s.name : t.name,
            program: t.program,
            level: t.level || s.level,
            majorId: t.majorId || s.majorId,
            system: t.system,
            deadline: t.deadline,
            note: t.note
          });
          if (Array.isArray(s.parts) && s.parts.length) {
            if (1 === s.parts.length || !s.parts[0].deadline?.date) {
              s.parts[0].deadline = Object.assign({}, s.parts[0].deadline || { verified: !1, note: "" }, { date: t.deadline || "" });
            }
            diySyncPrimaryAppFields(e, s);
          }
          ea.put("apps", s), Ae("✓ 已保存院校信息", { ok: !0 }), Vs();
        }
      });
    },
    "diy-app-del"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      De(`删除 ${a(s.name)} 及其关联准备任务与考核轮次？`, () => {
        diyDeleteAppClean(e.id, s.id), Rs("#/apps");
      }, {
        danger: !0,
        yes: "删除"
      });
    },
    "diy-stage"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      s.stage = Number(t.dataset.i), ea.put("apps", s), Ae(`✓ 当前阶段已更新为：${Js[s.stage] || "准备中"}`, { ok: !0 }), Vs();
    },
    "diy-part-new"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const d = diyPartsOf(e, s);
      if (d.length >= 1 && !diyEnt(e).multiSubmission) return void diyOpenPaywall("dual_platform", s.name);
      diyOpenPartModal(e, s, null);
    },
    "diy-part-edit"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const a = diyPartsOf(e, s).find(e => e.id === t.dataset.part);
      a && diyOpenPartModal(e, s, a);
    },
    "diy-part-del"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      s.parts = (s.parts || []).filter(e => e.id !== t.dataset.part);
      if (!s.parts.length) { s.system = ""; s.deadline = ""; s.deadlineVerified = !1; }
      else diySyncPrimaryAppFields(e, s);
      ea.put("apps", s), diyGcSubmissions(e.id), Ce(), Vs();
    },
    "diy-deadline-adopt"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s || !t.dataset.date) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      if (!Array.isArray(s.parts) || !s.parts.length) {
        const a = ea.put("submissions", { acct: e.id, platform: "school_portal", name: s.system || s.name, status: "not_started" });
        s.parts = [{ id: i("prt"), label: "主申请", submissionId: a.id, platformName: s.system || "学校官网网申", deadline: { date: t.dataset.date, verified: !0, note: "同步自官方参考日期" } }];
      } else {
        const e = s.parts.find(e => e.id === t.dataset.part) || s.parts[0];
        e.deadline = { date: t.dataset.date, verified: !0, note: e.deadline?.note || "" };
      }
      diySyncPrimaryAppFields(e, s), ea.put("apps", s), Ae(`✓ 已同步截止日期 ${p(t.dataset.date)} 并标为已核对`, { ok: !0 }), Vs();
    },
    "diy-req-confirm"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id),
        a = document.getElementById("diyReqForm");
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      let i = [], n = null;
      if (a) {
        i = [...a.querySelectorAll('input[name="ids"]:checked')].map(t => t.value);
        try {
          const t = JSON.parse(document.getElementById("diyLangOpts")?.value || "[]"),
            e = a.querySelector('input[name="lang"]:checked');
          e && t[Number(e.value)] && (n = t[Number(e.value)]);
        } catch (t) {}
      }
      s.reqConfirmed = { ids: i, lang: n, at: d().slice(0, 10) };
      if ((s.stage || 0) < 1) s.stage = 1;
      ea.put("apps", s), Ae("✓ 已确认本校适用要求", { ok: !0 }), Vs(), diyOpenTaskPreviewModal(e, s, new Set(i));
    },
    "diy-req-plan"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      diyOpenTaskPreviewModal(e, s, s.reqConfirmed?.ids ? new Set(s.reqConfirmed.ids) : null);
    },
    "diy-outcome-edit"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      Oe({
        title: `登记录取结果与决定 · ${s.name}`,
        body: `<div class="form-grid">${Le("outcomeType", "录取结果", s.outcome?.type || "pending", "select", { options: Object.entries(B).map(([t, e]) => [t, e[0]]) })}${Le("outcomeDate", "公布日期", s.outcome?.date || "", "date")}${Le("conditions", "录取条件 / 奖学金备注", s.outcome?.conditions || "", "text", { full: !0, placeholder: "如：需在 7 月前补交 IELTS 6.5；或获学费奖学金 $15,000" })}${Le("decisionType", "我的最终决定", s.decision?.type || "pending", "select", { options: Object.entries(P).map(([t, e]) => [t, e[0]]) })}${Le("decisionDate", "确认决定日期", s.decision?.date || "", "date")}</div>`,
        onSubmit: t => {
          diyAssertWritable(e);
          s.outcome = { type: t.outcomeType, date: t.outcomeDate, conditions: t.conditions };
          s.decision = { type: t.decisionType, date: t.decisionDate };
          if ("pending" !== t.decisionType) s.stage = 5;
          else if ("pending" !== t.outcomeType && (s.stage || 0) < 4) s.stage = 4;
          ea.put("apps", s), Ae("✓ 已更新录取结果", { ok: !0 }), Vs();
        }
      });
    },
    "diy-act-new"(t) {
      const e = ha(),
        s = t.dataset.app || "";
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      Oe({
        title: "记录本校申请新进展",
        body: `<div class="form-grid">${Le("text", "进展内容（最多 300 字）", "", "textarea", { required: !0, full: !0, rows: 4, placeholder: "如：已收到学校预审通过邮件，预约了 2 月伦敦/纽约终审面试…" })}</div>`,
        onSubmit: t => {
          diyAssertWritable(e);
          ea.put("activity", { acct: e.id, applicationId: s, text: String(t.text || "").slice(0, 300), at: d() }), Ae("✓ 已记录申请进展", { ok: !0 }), Vs();
        }
      });
    },
    "diy-round-new"(t) {
      diyOpenRoundModal(ha(), null, t.dataset.app || "");
    },
    "diy-round-edit"(t) {
      const e = ha();
      diyOpenRoundModal(e, ea.of("rounds", e.id).find(e => e.id === t.dataset.id));
    },
    "diy-round-del"(t) {
      const e = ha(),
        s = ea.of("rounds", e.id).find(e => e.id === t.dataset.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      diyDeleteRoundClean(e.id, s.id), Ce(), Vs();
    },
    "diy-rep-new"(t) {
      diyOpenRepModal(ha(), null, t.dataset.app || "");
    },
    "diy-rep-edit"(t) {
      const e = ha();
      diyOpenRepModal(e, ea.of("repertoire", e.id).find(e => e.id === t.dataset.id));
    },
    "diy-rep-del"(t) {
      const e = ha(),
        s = ea.of("repertoire", e.id).find(e => e.id === t.dataset.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      ea.remove("repertoire", s.id), Ce(), Vs();
    },
    "diy-rec-new"() {
      diyOpenRecModal(ha(), null);
    },
    "diy-rec-edit"(t) {
      const e = ha();
      diyOpenRecModal(e, ea.of("recommenders", e.id).find(e => e.id === t.dataset.id));
    },
    "diy-rec-del"(t) {
      const e = ha(),
        s = ea.of("recommenders", e.id).find(e => e.id === t.dataset.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      for (const t of ea.of("refRequests", e.id).filter(t => t.recommenderId === s.id)) ea.remove("refRequests", t.id);
      ea.remove("recommenders", s.id), Ce(), Vs();
    },
    "diy-refreq-edit"(t) {
      const e = ha();
      if (!diyEnt(e).hasRecommenders) return void diyOpenPaywall("recommenders");
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const s = ea.of("recommenders", e.id).find(e => e.id === t.dataset.rec),
        a_target = t.dataset.target,
        i = ea.of("refRequests", e.id).find(t => t.recommenderId === s?.id && t.target === a_target);
      if (!s || !a_target) return;
      Oe({
        title: `${s.name} → ${t.dataset.label || a_target}`,
        sub: "更新该渠道的推荐信网推状态",
        body: `<div class="form-grid">${Le("status", "投递状态", i?.status || "not_invited", "select", { options: [["not_invited", "未邀请"], ["invited", "已发网推邀请"], ["submitted", "推荐人已提交"]] })}${Le("dueAt", "提醒截止日期", i?.dueAt || "", "date")}${Le("note", "网推备注", i?.note || "", "text", { full: !0, placeholder: "如：使用学校 edu 邮箱接收链接" })}</div>`,
        onSubmit: t => {
          diyAssertWritable(e);
          ea.put("refRequests", Object.assign(i || { acct: e.id, recommenderId: s.id, target: a_target }, {
            status: t.status,
            invitedAt: "not_invited" !== t.status ? i?.invitedAt || l() : "",
            dueAt: t.dueAt,
            note: t.note
          })), Vs();
        }
      });
    },
    "diy-gen"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s || !ua.school(e, s.schoolId)) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      diyOpenTaskPreviewModal(e, s);
    },
    "diy-task-new"(t) {
      Ea(ha(), null, t.dataset.app || "");
    },
    "diy-task-edit"(t) {
      const e = ha();
      Ea(e, ea.d.tasks.find(s => s.id === t.dataset.id && s.acct === e.id));
    },
    "diy-tpl"(t) {
      const e = ha(),
        s = Ys.find(e => e.id === t.dataset.id);
      if (!s) return;
      if (!ua.template(e, s.id)) return void Oa("template", s.id);
      const a = document.getElementById("modalForm");
      a.dataset.fromTpl = s.id;
      a.elements.title.value = s.title;
      const intent = typeof diyTaskIntent === "function" ? diyTaskIntent(s.title, s.id) : "",
        catByIntent = { lang: "requirements", docs: "materials", cv: "materials", ps: "materials", ref: "materials", account: "submission", submit: "submission", rep: "audition", rec: "audition", portfolio: "audition", upload: "audition", live: "audition", offer: "offer" };
      if (intent && catByIntent[intent] && a.elements.category) a.elements.category.value = catByIntent[intent];
      const i = a.elements.appId.value,
        d = ea.d.apps.find(t => t.id === i),
        dl = d && typeof diyOfficialDeadlines === "function" ? diyOfficialDeadlines(e, d) : null,
        n = dl ? (["rep", "rec", "portfolio", "upload"].includes(intent) ? dl.mediaDate : ["lang", "docs"].includes(intent) ? dl.docDate : dl.mainDate) : (d ? diyPrimaryDeadline(e, d).date || d.deadline : "");
      if (null === s.offset) a.elements.due.value = "";
      else if (n && !a.elements.due.value) a.elements.due.value = c(n, Number(s.offset) || 0);
    },
    "diy-doc-new"(t) {
      Ta(ha(), null, t.dataset.app || "");
    },
    "diy-doc-edit"(t) {
      const e = ha();
      Ta(e, ea.d.docs.find(s => s.id === t.dataset.id && s.acct === e.id));
    },
    "diy-doc-versions"(t) {
      const e = ha(),
        s = ea.d.docs.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      const i = ea.of("versions", e.id).filter(t => t.documentId === s.id).sort((t, e) => (e.no || 0) - (t.no || 0)),
        d = !diyEnt(e).readOnly && diyEnt(e).hasEssayVersions;
      Oe({
        title: `历史文书版本 · ${s.title}`,
        sub: i.length ? `已自动保存 ${i.length} 个历史版本；可随时查阅对比或一键恢复` : "每次保存文书修改时将自动记录历史版本",
        wide: !0,
        cancelLabel: "关闭",
        body: i.length ? `<div class="stack tight">${i.map(t => `<div class="card"><div class="row between"><div><b>第 ${a(t.no || 1)} 版</b> · <span class="small muted">${a(t.words || w(t.text || ""))} 词 · ${m(t.updatedAt || t.createdAt)}</span>${t.note ? ` · <span class="tag">${a(t.note)}</span>` : ""}</div>${d ? `<button type="button" class="btn sm" data-act="diy-doc-rollback" data-doc="${a(s.id)}" data-ver="${a(t.id)}">恢复为此版本</button>` : ""}</div>${t.text ? `<pre class="small mt8" style="max-height:140px;overflow:auto;white-space:pre-wrap;background:#F8F6FB;padding:8px;border-radius:8px;margin-bottom:0">${a(t.text)}</pre>` : ""}${S(t.link) ? `<div class="mt8"><a href="${a(S(t.link))}" target="_blank" rel="noopener">查看该版云盘链接 ${I("external")}</a></div>` : ""}</div>`).join("")}</div>` : Me("暂无历史版本记录", "开通联申进阶版 ¥899+ 后，每次保存文书正文均会自动留存历史版本")
      });
    },
    "diy-doc-rollback"(t) {
      const e = ha(),
        s = ea.d.docs.find(s => s.id === t.dataset.doc && s.acct === e.id),
        a = ea.of("versions", e.id).find(e => e.id === t.dataset.ver);
      if (!s || !a) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const i = ea.of("versions", e.id).filter(t => t.documentId === s.id),
        d = Math.max(0, ...i.map(t => t.no || 0)) + 1,
        n = ea.put("versions", { acct: e.id, documentId: s.id, no: d, kind: "text", text: a.text || "", words: w(a.text || ""), link: S(a.link || ""), note: `恢复自第 ${a.no || 1} 版` });
      s.text = a.text || "", s.currentVersionId = n.id, ea.put("docs", s), Ce(), Ae(`✓ 已恢复至第 ${a.no || 1} 版（并留存为第 ${d} 版）`, { ok: !0 }), Vs();
    },
    "diy-doc-derive"(t) {
      const e = ha(),
        s = ea.d.docs.find(s => s.id === t.dataset.id && s.acct === e.id),
        a = ea.of("apps", e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      if (!diyEnt(e).hasEssayVersions) return void diyOpenPaywall("essay_versions");
      Oe({
        title: `生成分校定制文书 · ${s.title}`,
        sub: "基于当前主稿一键复制出独立分校稿，可针对目标音乐学院修改意向教授、课程理由与篇幅限制，互不影响",
        body: `<div class="form-grid">${Le("appId", "目标音乐院校", a[0]?.id || "", "select", { options: [["", "自定义分校稿"]].concat(a.map(t => [t.id, t.name])) })}${Le("title", "分校文书标题", `${s.title}（${a[0]?.name || "分校定制版"}）`, "text", { required: !0, full: !0 })}${Le("wordLimit", "该校字数要求（选填）", s.wordLimit || "", "text", { placeholder: "如 800 words" })}</div>`,
        submitLabel: "创建分校文书并编辑",
        onSubmit: t => {
          diyAssertWritable(e);
          const a = ea.put("docs", {
            acct: e.id,
            title: t.title,
            type: s.type || "supplemental",
            wordLimit: t.wordLimit || "",
            link: S(s.link || ""),
            text: s.text || "",
            applicationIds: t.appId ? [t.appId] : [],
            parentDocumentId: s.id
          });
          if (a.text) {
            const t = ea.put("versions", { acct: e.id, documentId: a.id, no: 1, kind: "text", text: a.text, words: w(a.text), note: `基于主稿「${s.title}」创建` });
            a.currentVersionId = t.id, ea.put("docs", a);
          }
          Ae("✓ 已创建分校定制文书", { ok: !0 }), Vs(), setTimeout(() => Ta(e, a), 40);
        }
      });
    },
    "diy-mat-new"(t) {
      Ma(ha(), null, t.dataset.app || "", t.dataset.title || "");
    },
    "diy-mat-edit"(t) {
      const e = ha();
      Ma(e, ea.d.mats.find(s => s.id === t.dataset.id && s.acct === e.id));
    },
    "diy-voucher-modal"() {
      const e = ha(),
        s = diyEnt(e);
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      if (!s.hasVoucher || "available" !== s.voucherState?.status) return void Ae("当前暂无可预约的导师把关权益", { error: !0 });
      Oe({
        title: "预约 1 次枫琴资深导师 1v1 深度把关",
        sub: "尊享护航版专属权益；提交预约后，枫琴规划顾问将在 1 个工作日内通过微信或电话与你确认导师时间",
        body: `<div class="form-grid">${Le("choice", "选择本次导师 1v1 把关方向（二选一）", "repertoire_schools", "select", { full: !0, options: [["repertoire_schools", "方向 A：目标选校梯度 + 预审/面试曲目单合理性把关"], ["essay", "方向 B：1 篇核心个人陈述 / 艺术陈述 1v1 深度诊断"]] })}${Le("note", "补充你的问题以及方便联系的微信号与时间段", e.wechat ? `微信号：${e.wechat}；` : "", "textarea", { required: !0, full: !0, rows: 4, placeholder: "如：想请导师重点评估伯克利与利兹的选曲风格搭配；工作日晚上方便语音…" })}</div>`,
        submitLabel: "✓ 确认提交导师把关预约",
        onSubmit: s => {
          if (Zs) {
            ge.call("POST", "/diy/voucher/book", { choice: s.choice, note: s.note }).then(() => ia().then(() => Ae("✓ 已成功提交导师把关预约，规划顾问将尽快与你联系！", { ok: !0 }))).catch(t => Ae(t.message, { error: !0 }));
          } else {
            e.grants.voucher_state = Object.assign({}, e.grants.voucher_state, { status: "booked", choice: s.choice, note: s.note, bookedAt: d() });
            delete e.entitlements, ea.save(), Ae("✓ 已成功提交导师把关预约", { ok: !0 }), Vs();
          }
        }
      });
    },
    "diy-export"() {
      const e = ha();
      if (!e) return;
      const downloadJson = t => {
        const s = new Blob([JSON.stringify(t, null, 2)], { type: "application/json;charset=utf-8" }),
          a = URL.createObjectURL(s),
          i = document.createElement("a");
        i.href = a, i.download = `fantasme-apply-backup-${l()}.json`, document.body.appendChild(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(a), 1e3);
      };
      if (Zs) {
        ge.call("GET", "/diy/export").then(t => { downloadJson(t), Ae("✓ 已导出你的个人申请档案备份", { ok: !0 }); }).catch(t => {
          if (404 === t.status) {
            const t = {};
            for (const s of DIY_TABLES) "accounts" !== s && (t[s] = ea.of(s, e.id));
            downloadJson({ format: "fq-diy-backup-v2", exportedAt: d(), account: { id: e.id, phone: diyMaskPhone(e), name: e.name, level: e.level, majorId: e.majorId, season: e.season, currentSchool: e.currentSchool, grade: e.grade, countries: e.countries, lang: e.lang, wechat: e.wechat, wechatAdded: !!e.wechatAdded, budgetNote: e.budgetNote }, data: t }), Ae("✓ 已导出个人申请档案备份", { ok: !0 });
          } else Ae(t.message, { error: !0 });
        });
      } else {
        const t = {};
        for (const s of DIY_TABLES) "accounts" !== s && (t[s] = ea.of(s, e.id));
        downloadJson({ format: "fq-diy-backup-v2", exportedAt: d(), account: { id: e.id, phone: diyMaskPhone(e), name: e.name, level: e.level, majorId: e.majorId, season: e.season, currentSchool: e.currentSchool, grade: e.grade, countries: e.countries, lang: e.lang, wechat: e.wechat, wechatAdded: !!e.wechatAdded, budgetNote: e.budgetNote }, data: t }), Ae("✓ 已导出个人申请档案备份", { ok: !0 });
      }
    },
    "diy-share-card"() {
      const t = ha();
      if (!t) return;
      const e = ea.of("apps", t.id),
        s = ua.openSchools(t),
        i = (e.length ? e.map(t => {
          const e = t.schoolId ? dt(t.schoolId) : null;
          return { school: e || t, abbr: e?.abbr || (t.name || "SCH").slice(0, 4).toUpperCase(), name: t.name, country: e?.country || "目标院校", tag: Js[t.stage || 0] };
        }) : s.slice(0, 15).map(t => ({ school: t, abbr: t.abbr || t.en.slice(0, 4), name: t.en, country: t.country || "", tag: "目标调研" }))).slice(0, 15);
      Oe({
        title: "我的音乐留学目标选校卡",
        sub: "生成一张可直接发小红书 / 朋友圈的选校打卡图（自动隐藏手机号与文书）",
        wide: !0,
        cancelLabel: "关闭",
        footExtra: `<button type="button" class="btn primary" data-act="diy-share-download">${I("download")} 保存高清选校卡图片</button>`,
        body: `<div class="diy-xhs-preview" id="diySharePreview">
          ${diyWmLogo()}
          <div class="fq-grad-inner">
            <div class="tiny" style="opacity:.82;letter-spacing:.1em;font-weight:700">FANTASME APPLICATION CENTER · 选校打卡</div>
            <h3 style="margin:6px 0 2px;font-size:20px;color:#fff">${a(t.season || "2027 Fall")} · ${a(ot(t.majorId))} ${a(wa(t.level))} 选校单</h3>
            <div class="tiny" style="opacity:.85;margin-bottom:12px">${a(t.name)} · 共规划 ${i.length} 所目标音乐学院</div>
            <div class="stack tight">${i.map(t => `<div style="background:rgba(255,255,255,.13);border-radius:10px;padding:8px 11px;display:flex;align-items:center;gap:10px">${fqSchoolLogo(t.school, 28)}<div style="flex:1;min-width:0"><div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a(t.name)}</div><div style="font-size:11px;opacity:.78">${a(t.country)}</div></div><span style="font-size:11px;background:rgba(255,255,255,.18);padding:2px 8px;border-radius:99px;flex:none">${a(t.tag)}</span></div>`).join("") || '<div style="background:rgba(255,255,255,.11);border-radius:10px;padding:14px;font-size:12.5px;opacity:.9">先添加目标院校或解锁院校要求后再生成选校卡效果更佳</div>'}</div>
            <div class="tiny" style="opacity:.75;margin-top:14px;text-align:center">枫琴申请工作站 · 全球音乐学院申请规划</div>
          </div>
        </div>`
      });
    },
    async "diy-share-download"() {
      const t = ha();
      if (!t) return;
      const e = ea.of("apps", t.id),
        s = ua.openSchools(t),
        items = (e.length ? e.map(t => {
          const e = t.schoolId ? dt(t.schoolId) : null;
          return { school: e || t, logo: e?.logo || "", logoBg: e?.logoBg || "", abbr: e?.abbr || (t.name || "SCH").slice(0, 4).toUpperCase(), name: t.name, country: e?.country || "目标院校", tag: Js[t.stage || 0] };
        }) : s.slice(0, 15).map(t => ({ school: t, logo: t.logo || "", logoBg: t.logoBg || "", abbr: t.abbr || t.en.slice(0, 4), name: t.en, country: t.country || "", tag: "目标调研" }))).slice(0, 15);
      const loadImg = url => new Promise(res => {
        if (!url || !/^\/(?:school-logos|api\/reqdb\/logo)\//.test(url)) return res(null);
        const img = new Image();
        let settled = !1;
        const done = v => { if (!settled) { settled = !0; res(v); } };
        const timer = setTimeout(() => done(null), 2500);
        img.onload = () => { clearTimeout(timer); done(img); };
        img.onerror = () => { clearTimeout(timer); done(null); };
        img.src = url;
      });
      const logos = await Promise.all(items.map(it => loadImg(it.logo)));
      const d = document.createElement("canvas"),
        n = 750,
        rowH = 66,
        rowGap = 10,
        bodyH = items.length ? items.length * (rowH + rowGap) - rowGap : 84,
        o = Math.max(520, 224 + bodyH + 74);
      d.width = n, d.height = o;
      const r = d.getContext("2d"),
        rrect = (x, y, w, h, rad) => {
          r.beginPath();
          if ("function" == typeof r.roundRect) r.roundRect(x, y, w, h, rad);
          else {
            const k = Math.min(rad, w / 2, h / 2);
            r.moveTo(x + k, y), r.arcTo(x + w, y, x + w, y + h, k), r.arcTo(x + w, y + h, x, y + h, k), r.arcTo(x, y + h, x, y, k), r.arcTo(x, y, x + w, y, k), r.closePath();
          }
        },
        cutText = (txt, maxW) => {
          const str = String(txt || "");
          if (r.measureText(str).width <= maxW) return str;
          let lo = 0, hi = str.length;
          while (lo < hi) {
            const mid = Math.ceil((lo + hi) / 2);
            r.measureText(str.slice(0, mid) + "…").width <= maxW ? lo = mid : hi = mid - 1;
          }
          return str.slice(0, Math.max(1, lo)) + "…";
        };
      // Unified purple gradient matching .fq-grad-plum & .diy-xhs-preview
      const g = r.createLinearGradient(0, 0, n, o);
      g.addColorStop(0, "#2D1E4A"), g.addColorStop(.58, "#482B72"), g.addColorStop(1, "#6B2D6C"), r.fillStyle = g, r.fillRect(0, 0, n, o);
      // Warm corner highlight
      const glow = r.createRadialGradient(n - 60, 40, 10, n - 60, 40, 260);
      glow.addColorStop(0, "rgba(246,165,74,0.22)"), glow.addColorStop(1, "rgba(246,165,74,0)"), r.fillStyle = glow, r.fillRect(0, 0, n, o);
      // Pure-graphic dual-ribbon monochrome watermark (top-right)
      if ("function" == typeof Path2D) {
        r.save(), r.translate(n - 196, -12), r.scale(1.8, 1.8);
        r.fillStyle = "rgba(255,255,255,0.09)", r.fill(new Path2D("M22 92C26 56 44 26 86 18C68 32 56 50 52 72C48 92 38 102 22 92Z"));
        r.fillStyle = "rgba(255,255,255,0.065)", r.fill(new Path2D("M48 102C54 74 70 50 104 42C88 58 78 72 74 90C70 102 60 108 48 102Z"));
        r.beginPath(), r.arc(92, 28, 5, 0, Math.PI * 2), r.fillStyle = "rgba(255,255,255,0.06)", r.fill();
        r.restore();
      }
      const fontSans = '"Noto Sans SC","PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      r.fillStyle = "rgba(255,255,255,0.82)", r.font = `700 17px ${fontSans}`, r.fillText("FANTASME APPLICATION CENTER · 选校打卡", 44, 62);
      r.fillStyle = "#FFFFFF", r.font = `800 32px ${fontSans}`, r.fillText(cutText(`${t.season || "2027 Fall"} · ${ot(t.majorId)} ${wa(t.level)} 选校单`, n - 88), 44, 112);
      r.fillStyle = "rgba(255,255,255,0.85)", r.font = `500 20px ${fontSans}`, r.fillText(`${t.name} · 共规划 ${items.length} 所目标音乐学院`, 44, 150);
      if (!items.length) {
        rrect(44, 184, n - 88, 84, 14), r.fillStyle = "rgba(255,255,255,0.12)", r.fill();
        r.fillStyle = "rgba(255,255,255,0.9)", r.font = `500 20px ${fontSans}`, r.fillText("先添加目标院校或解锁院校要求后再生成选校卡效果更佳", 68, 234);
      } else {
        items.forEach((it, idx) => {
          const y = 184 + idx * (rowH + rowGap);
          rrect(44, y, n - 88, rowH, 14), r.fillStyle = "rgba(255,255,255,0.13)", r.fill();
          // School logo box (44x44)
          const lx = 58, ly = y + 11, ls = 44, img = logos[idx];
          rrect(lx, ly, ls, ls, 10), r.fillStyle = it.logoBg || (img ? "#FFFFFF" : "rgba(255,255,255,0.2)"), r.fill();
          if (img) {
            r.save(), rrect(lx, ly, ls, ls, 10), r.clip();
            const pad = 4, box = ls - pad * 2, ratio = Math.min(box / (img.naturalWidth || img.width || 1), box / (img.naturalHeight || img.height || 1));
            const dw = (img.naturalWidth || img.width) * ratio, dh = (img.naturalHeight || img.height) * ratio;
            r.drawImage(img, lx + (ls - dw) / 2, ly + (ls - dh) / 2, dw, dh);
            r.restore();
          } else {
            r.fillStyle = "#FFFFFF", r.font = `800 13px ${fontSans}`, r.textAlign = "center";
            r.fillText(String(it.abbr || "SCH").slice(0, 4), lx + ls / 2, ly + 27);
            r.textAlign = "left";
          }
          // Right stage pill (measured dynamically to prevent collision)
          const tagText = String(it.tag || "目标调研");
          r.font = `700 15px ${fontSans}`;
          const pillW = Math.ceil(r.measureText(tagText).width) + 28, pillH = 28, pillX = n - 58 - pillW, pillY = y + (rowH - pillH) / 2;
          rrect(pillX, pillY, pillW, pillH, 14), r.fillStyle = "rgba(255,255,255,0.2)", r.fill();
          r.fillStyle = "#FFFFFF", r.textAlign = "center", r.fillText(tagText, pillX + pillW / 2, pillY + 19), r.textAlign = "left";
          // School name & country with collision-safe truncation
          const textX = lx + ls + 14, maxTextW = Math.max(120, pillX - textX - 16);
          r.fillStyle = "#FFFFFF", r.font = `700 20px ${fontSans}`, r.fillText(cutText(it.name, maxTextW), textX, y + 30);
          r.fillStyle = "rgba(255,255,255,0.78)", r.font = `500 15px ${fontSans}`, r.fillText(cutText(it.country, maxTextW), textX, y + 52);
        });
      }
      // Footer
      r.strokeStyle = "rgba(255,255,255,0.16)", r.lineWidth = 1, r.beginPath(), r.moveTo(44, o - 60), r.lineTo(n - 44, o - 60), r.stroke();
      r.fillStyle = "rgba(255,255,255,0.75)", r.font = `500 17px ${fontSans}`, r.textAlign = "center", r.fillText("枫琴申请工作站 · 全球音乐学院申请规划", n / 2, o - 28), r.textAlign = "left";
      const u = d.toDataURL("image/png"),
        p = document.createElement("a");
      p.href = u, p.download = `fantasme-schools-${l()}.png`, document.body.appendChild(p), p.click(), p.remove(), Ae("✓ 高清选校卡已保存至本地", { ok: !0 });
    },
    "diy-profile-edit"() {
      const e = ha();
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      Oe({
        title: "编辑个人申请档案",
        body: `<div class="form-grid">${Le("name", "姓名", e.name, "text", {
          required: !0
        })}${Le("wechat", "微信号（方便顾问联系）", e.wechat || "", "text", {
          placeholder: "填写微信号或填“同手机号”"
        })}${Le("season", "目标入学季", e.season)}${Le("level", "申请学位层次", e.level, "select", {
          options: us
        })}${Le("majorId", "主申专业方向", e.majorId, "select", {
          options: cs()
        })}${Le("grade", "当前年级 / 阶段", e.grade || "", "text", {
          placeholder: "如 本科大三 / 附中高二"
        })}${Le("currentSchool", "目前学校 / 专业", e.currentSchool)}${Le("countries", "意向国家 / 地区", e.countries)}${Le("lang", "当前语言成绩", e.lang, "text", {
          placeholder: "如 IELTS 6.5 (6.0) / TOEFL 92"
        })}${Le("budgetNote", "重点关注的申请问题", e.budgetNote || "", "text", {
          full: !0,
          placeholder: "如 曲目单把关、双平台时间规划、了解全程申请服务"
        })}${Le("wechatAdded", "我已添加枫琴规划顾问微信", !!e.wechatAdded, "check", {
          full: !0
        })}</div>`,
        onSubmit: s => {
          const rawWx = (s.wechat || "").trim();
          s.wechat = /^同手机/.test(rawWx) ? e.phone || "" : rawWx;
          s.wechatAdded = !!s.wechatAdded;
          t ? ge.call("POST", "/diy/profile", s).then(t => {
            Object.assign(e, t.me), Vs(), Ae("✓ 个人档案已保存", { ok: !0 });
          }).catch(t => Ae(t.message, {
            error: !0
          })) : (Object.assign(e, s), ea.save(), Vs(), Ae("✓ 个人档案已保存", { ok: !0 }));
        }
      });
    },
    "diy-pw"() {
      const e = ha();
      Oe({
        title: "修改密码",
        body: `<div class="form-grid">${Le("old", "当前密码", "", "password", {
          required: !0,
          full: !0
        })}${Le("pw", "新密码", "", "password", {
          required: !0
        })}${Le("pw2", "再次输入", "", "password", {
          required: !0
        })}</div>`,
        onSubmit: s => {
          const a = La(s.pw);
          if (a) throw new Error(a);
          if (s.pw !== s.pw2) throw new Error("两次输入不一致");
          if (t) ge.call("POST", "/diy/password", {
            old: s.old,
            new: s.pw
          }).then(() => {
            e.mustChange = !1, Ae("✓ 登录密码已更新", { ok: !0 }), ia(), window.FQAI?.refresh?.();
          }).catch(t => {
            Ae(t.message, {
              error: !0
            }), setTimeout(() => ms["diy-pw"](), 30);
          });else {
            if (ra(s.old) !== e.pw) throw new Error("当前密码不正确");
            e.pw = ra(s.pw), e.mustChange = !1, ea.save(), Ae("✓ 登录密码已更新", { ok: !0 }), window.FQAI?.refresh?.();
          }
        }
      });
    },
    "diy-delete-self"() {
      const e = ha();
      De("注销后你的申请、任务、文书和材料记录将全部删除，且不可恢复。确定注销？", () => {
        t ? ge.call("POST", "/diy/delete-self").then(() => {
          location.href = "/login";
        }).catch(t => Ae(t.message, {
          error: !0
        })) : (_a(e.id), va.logout(), location.hash = "#/home", Vs(), Ae("账号已注销"));
      }, {
        danger: !0,
        yes: "确认注销"
      });
    },
    "diy-auth-tab"(t) {
      Na = t.dataset.tab, Vs();
    },
    "diy-login-as"(t) {
      va.login(t.dataset.id), se.logout(), location.hash = "#/home", Vs();
    }
  });
  function diyOpenPartModal(t, e, s) {
    const d = s?.sub,
      n = d?.platform || (s?.shared ? "ucas_conservatoires" : "school_portal");
    Oe({
      title: s ? "编辑申请通道与官网截止日" : "添加申请通道 / 提交平台",
      sub: "如主申请走 UCAS Conservatoires，预审录像单独走 Acceptd",
      body: `<div class="form-grid">${Le("label", "通道定位", s?.label || (diyPartsOf(t, e).length ? "作品集 / 预审平台" : "主申请"), "select", { options: D.map(t => [t, t]) })}${Le("platform", "平台类型", n, "select", { options: Object.entries(C).map(([t, e]) => [t, e.label]) })}${Le("platformName", "自定义通道名称（选填）", s?.platformName || "", "text", { placeholder: "如 Acceptd / DecisionDesk / 学校作品集系统" })}${Le("status", "当前提交状态", s?.status || "not_started", "select", { options: Object.entries(_).map(([t, e]) => [t, e[0]]) })}${Le("date", "官网截止日期（待公布可留空）", s?.deadline?.date || "", "date")}${Le("submittedAt", "实际提交日期（选填）", d?.submittedAt || "", "date")}${Le("ref", "网申回执编号 / Reference（选填）", d?.ref || "")}${Le("note", "截止备注", s?.deadline?.note || "", "text")}${Le("portalUrl", "自定义平台入口网址（选填，留空则自动匹配院校库或通用平台）", d?.portalUrl || "", "url", { full: !0, placeholder: "https://..." })}${Le("verified", "已在学校官网确认该日期", !!s?.deadline?.verified, "check", { full: !0 })}</div>`,
      footExtra: s && !s.legacy ? `<button type="button" class="btn danger" data-act="diy-part-del" data-id="${a(e.id)}" data-part="${a(s.id)}">移除此通道</button>` : "",
      onSubmit: a => {
        diyAssertWritable(t);
        const rawUrl = String(a.portalUrl || "").trim();
        if (rawUrl && !fqValidHttpUrl(rawUrl)) throw new Error("平台入口网址须为合法的 http:// 或 https:// 链接且不超过 500 字");
        const d_shared = !!C[a.platform]?.shared;
        let n = s?.sub || (d_shared ? ea.of("submissions", t.id).find(t => t.platform === a.platform) : null);
        n = ea.put("submissions", Object.assign(n || { acct: t.id }, {
          platform: a.platform,
          name: a.platformName || C[a.platform]?.label || "申请通道",
          status: a.status,
          submittedAt: a.submittedAt || "",
          ref: a.ref || "",
          portalUrl: rawUrl ? fqValidHttpUrl(rawUrl) : ""
        }));
        const o = {
          id: s && !s.legacy ? s.id : i("prt"),
          label: a.label,
          submissionId: n.id,
          platformName: a.platformName || C[a.platform]?.label || "申请通道",
          status: a.status,
          deadline: { date: a.date || "", verified: !!a.verified, note: a.note || "" }
        };
        if (!Array.isArray(e.parts) || !e.parts.length || s?.legacy) e.parts = [o];
        else {
          const t = e.parts.findIndex(t => t.id === o.id);
          t >= 0 ? e.parts[t] = o : e.parts.push(o);
        }
        if (["submitted", "received"].includes(a.status) && (e.stage || 0) < 2 && e.parts.every(t => ["submitted", "received"].includes(t.status || n.status))) e.stage = 2;
        diySyncPrimaryAppFields(t, e), ea.put("apps", e), Ae("✓ 已保存申请通道设置", { ok: !0 }), Vs();
      }
    });
  }
    function diyOpenRoundModal(t, e, s = "") {
    if (!diyEnt(t).hasRepertoire) return void diyOpenPaywall("repertoire");
    try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
    const i = ea.of("apps", t.id),
      d = e?.kind || "prescreen",
      n = Object.entries({ ...E, ...T });
    Oe({
      title: e ? "编辑专业考核 / 面试轮次" : "添加专业考核 / 面试轮次",
      body: `<div class="form-grid">${Le("applicationId", "所属院校", e?.applicationId || s || i[0]?.id || "", "select", { options: i.map(t => [t.id, t.name]), required: !0 })}${Le("kind", "轮次形式", d, "select", { options: Object.entries(L).map(([t, e]) => [t, e.label]) })}${Le("platform", "提交平台（如 Acceptd / Zoom）", e?.platform || "")}${Le("location", "考点城市 / 场地（选填）", e?.location || "")}${Le("deadline", "录像/材料截止日", e?.deadline || "", "date")}${Le("date", "现场/线上面试日", e?.date || "", "date")}${Le("status", "当前状态", e?.status || "preparing", "select", { options: n.map(([t, e]) => [t, e[0]]) })}${Le("note", "曲目抽签 / 伴奏 / 备注", e?.note || "", "text", { full: !0 })}</div>`,
      footExtra: e ? `<button type="button" class="btn danger" data-act="diy-round-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: s => {
        diyAssertWritable(t);
        ea.put("rounds", Object.assign(e || { acct: t.id }, s)), Ae("✓ 已保存考核轮次", { ok: !0 }), Vs();
      }
    });
  }
  function diyOpenRepModal(t, e, s = "") {
    if (!diyEnt(t).hasRepertoire) return void diyOpenPaywall("repertoire");
    try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
    const i = ea.of("apps", t.id),
      d = new Set(e?.applicationIds || (s ? [s] : []));
    Oe({
      title: e ? "编辑曲目 / 作品" : "添加曲目 / 作品",
      body: `<div class="form-grid">${Le("composer", "作曲家 / 风格时期", e?.composer || "", "text", { required: !0, placeholder: "如 J.S. Bach / 现代流行 / 爵士标准曲" })}${Le("title", "曲目 / 作品完整名称", e?.title || "", "text", { required: !0, placeholder: "如 Partita No.2 in C minor, BWV 826" })}${Le("duration", "时长（选填）", e?.duration || "", "text", { placeholder: "如 4'30\" 或 单乐章约 5 分钟" })}${Le("round", "适用轮次说明", e?.round || "", "text", { placeholder: "如 预审录像 + 现场终审" })}${Le("status", "准备状态", e?.status || "practicing", "select", { options: [["todo", "选曲确认中"], ["practicing", "排练 / 打磨中"], ["recorded", "已录制初版"], ["ready", "✓ 已定稿就绪"]] })}${Le("link", "排练/成品录像云盘链接（选填）", e?.link || "", "url", { placeholder: "https://..." })}${Le("note", "背谱 / 乐章 / 伴奏备注", e?.note || "", "text", { full: !0 })}</div>
      <div class="form-section">复用到哪些目标院校</div>
      <div class="diy-grants">${i.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="applicationIds" value="${a(t.id)}" ${d.has(t.id) ? "checked" : ""}> ${a(t.name)}</label>`).join("") || '<span class="tiny muted2">暂未添加院校</span>'}</div>`,
      footExtra: e ? `<button type="button" class="btn danger" data-act="diy-rep-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: s => {
        diyAssertWritable(t);
        if (s.link && !S(s.link)) throw new Error("请填写以 https:// 或 http:// 开头的有效网盘链接");
        const a = [...document.querySelectorAll('#modalForm input[name="applicationIds"]:checked')].map(t => t.value);
        ea.put("repertoire", Object.assign(e || { acct: t.id }, {
          composer: s.composer,
          title: s.title,
          duration: s.duration || "",
          round: s.round || "",
          status: s.status || "practicing",
          link: s.link || "",
          note: s.note || "",
          applicationIds: a
        })), Ae("✓ 已保存曲目记录", { ok: !0 }), Vs();
      }
    });
  }
  function diyOpenRecModal(t, e) {
    if (!diyEnt(t).hasRecommenders) return void diyOpenPaywall("recommenders");
    try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
    Oe({
      title: e ? "编辑推荐老师信息" : "添加推荐老师",
      body: `<div class="form-grid">${Le("name", "推荐老师姓名", e?.name || "", "text", { required: !0 })}${Le("title", "职称 / 所在院校机构", e?.title || "", "text", { placeholder: "如 音乐学院教授 / 副教授" })}${Le("relation", "与你的指导关系", e?.relation || "", "text", { placeholder: "如 主专业导师" })}${Le("course", "授课 / 指导年限", e?.course || "", "text", { placeholder: "如 指导主科 3 年" })}${Le("email", "接收网推链接邮箱", e?.email || "", "email")}${Le("phone", "联系电话（选填）", e?.phone || "")}${Le("note", "沟通偏好与备注", e?.note || "", "textarea", { full: !0, rows: 2 })}</div>`,
      footExtra: e ? `<button type="button" class="btn danger" data-act="diy-rec-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: s => {
        diyAssertWritable(t);
        ea.put("recommenders", Object.assign(e || { acct: t.id }, s)), Ae("✓ 已保存推荐老师信息", { ok: !0 }), Vs();
      }
    });
  }
  const La = t => !t || t.length < 8 ? "密码至少 8 位" : /[A-Za-z]/.test(t) && /\d/.test(t) ? "" : "密码需同时包含字母和数字";
  function Ea(e, s, i = "") {
    try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
    const d = ea.of("apps", e.id);
    Oe({
      title: s ? "编辑准备事项" : "新建准备事项",
      wide: !s,
      body: `${s ? "" : `<div class="tiny muted2" style="font-weight:800;margin-bottom:6px">快速选用申请节点模板</div><div class="diy-tpl">${Ys.filter(t => ua.template(e, t.id)).map(t => `<button type="button" data-act="diy-tpl" data-id="${a(t.id)}">${a(t.title)}</button>`).join("")}</div>${(() => {
        const s = diyEnt(e).allTemplates ? 0 : t ? Ks : Ys.filter(t => !ua.template(e, t.id)).length;
        return s ? `<div class="diy-cover mt16"><div class="diy-tpl diy-blur">${Aa(s)}</div><div class="diy-cover-msg"><div style="padding:12px 16px"><b style="color:var(--accent)">启航版 ¥599+ 开放全套 12 项音乐申请专业节点模板</b><br><button type="button" class="linkbtn" data-act="diy-paywall" data-key="template">输入兑换码 / 解锁全套模板 →</button></div></div></div>` : "";
      })()}`}
      <div class="form-grid ${s ? "" : "mt16"}">${Le("title", "事项名称", s?.title || "", "text", {
        required: !0,
        full: !0
      })}${Le("appId", "关联范围", s?.appId || s?.applicationId || i, "select", {
        options: [["", "通用事项"]].concat(d.map(t => [t.id, t.name]))
      })}${Le("category", "事项类别", s?.category || "other", "select", {
        options: Object.entries(O)
      })}${Le("due", "截止日期", diyTaskDue(s), "date")}${Le("status", "当前状态", s?.status || "todo", "select", {
        options: Object.entries(Ws)
      })}${Le("note", "备注（选填）", s?.note || "", "text", {
        full: !0
      })}</div>`,
      footExtra: s ? `<button type="button" class="btn danger" data-act="diy-task-del" data-id="${a(s.id)}">删除</button>` : "",
      onSubmit: t => {
        diyAssertWritable(e);
        const fromTpl = document.getElementById("modalForm")?.dataset?.fromTpl || "",
          semKey = typeof diyTaskSemanticKey === "function" ? diyTaskSemanticKey(e.id, { title: t.title, templateId: fromTpl, appId: t.appId, submissionId: t.appId ? "" : (s?.submissionId || "") }, e) : (s?.semanticKey || "");
        let finalAppId = t.appId,
          finalSubId = t.appId ? null : (s?.submissionId || null);
        if (!s && fromTpl && semKey) {
          if (semKey.startsWith("sub:")) {
            finalSubId = semKey.split(":")[1] || null;
            finalAppId = "";
          } else if (semKey.startsWith("stu:")) {
            finalSubId = null;
            finalAppId = "";
          }
          const dup = ea.of("tasks", e.id).find(tk => (tk.semanticKey || (typeof diyTaskSemanticKey === "function" ? diyTaskSemanticKey(e.id, tk, e) : "")) === semKey);
          if (dup) return void Ae(`✓ 清单中已包含同类准备事项「${dup.title}」，无需重复添加`, { ok: !0 });
        }
        ea.put("tasks", Object.assign(s || {
          acct: e.id,
          src: fromTpl ? "模板生成" : "自主添加"
        }, {
          title: t.title,
          appId: finalAppId,
          applicationId: finalAppId || null,
          submissionId: finalSubId,
          semanticKey: semKey || "",
          category: t.category || "other",
          due: t.due,
          dueDate: t.due,
          status: t.status,
          note: t.note || ""
        })), Ae("done" === t.status ? `✓ 已完成：${t.title}` : "✓ 已保存准备事项", { ok: !0 }), Vs();
      }
    });
  }
  function Ta(t, e, s = "") {
    const i = diyEnt(t),
      d = !i.readOnly,
      n = ea.of("apps", t.id),
      o = new Set(e?.applicationIds || (s ? [s] : [])),
      l = w(e?.text || "");
    Oe({
      title: e ? (d ? (i.hasEssayVersions ? "文书写作与逐句润色 · " : "文书写作与语法检查 · ") + e.title : "查看文书 · " + e.title) : (i.hasEssayVersions ? "新建申请文书（5,000 词在线写作 + AI 逐句润色）" : "新建申请文书（5,000 词在线写作 + AI 语法与结构检查）"),
      wide: !0,
      submitLabel: d ? "保存文书" : "",
      cancelLabel: d ? "取消" : "关闭",
      body: `<div class="form-grid">${Le("title", "文书标题", e?.title || "", "text", {
        required: !0
      })}${Le("type", "文书类型", e?.type || "ps", "select", {
        options: Object.keys(F).map(t => [t, F[t].label])
      })}${Le("wordLimit", "目标字数要求（选填，供篇幅检查）", e?.wordLimit || "", "text", {
        placeholder: "如 800 words 或 4000 characters"
      })}${Le("link", "关联云盘文档链接（选填）", e?.link || "", "url", {
        placeholder: "https://..."
      })}${i.hasEssayVersions && d ? Le("note", "本次修改备注（选填，自动存为新历史版本）", "", "text", {
        full: !0,
        placeholder: "如：补充目标院校导师与现代曲目段落"
      }) : ""}
      <div class="field full"><div class="row between"><label>在线正文（上限 ${x} 词）</label><span class="tiny muted2 ${l > x ? "over" : ""}" id="verCount">${l} / ${x} words</span></div><textarea class="textarea" id="verTextArea" data-diy-doc="${a(e?.id || "__draft__")}" name="text" rows="14" ${d ? "" : "readonly"} placeholder="${i.hasEssayVersions ? "在此粘贴或撰写英文/中文申请文书草稿；上方文书助手支持语法/结构检查与逐句润色…" : "在此粘贴或撰写英文/中文申请文书草稿；上方文书助手支持语法、结构与篇幅检查（联申进阶版开放逐句润色）…"}">${a(e?.text || "")}</textarea></div></div>
      <div class="form-section">关联目标院校（不勾选则为各校通用主稿）</div>
      <div class="diy-grants">${n.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="applicationIds" value="${a(t.id)}" ${o.has(t.id) ? "checked" : ""} ${d ? "" : "disabled"}> ${a(t.name)}</label>`).join("") || '<span class="tiny muted2">通用主稿</span>'}</div>`,
      footExtra: e && d ? `<button type="button" class="btn danger" data-act="diy-doc-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: d ? s => {
        diyAssertWritable(t);
        const a = w(s.text);
        if (a > x) throw new Error(`正文超过 ${x} 词`);
        if (s.link && !S(s.link)) throw new Error("请填写以 https:// 或 http:// 开头的有效云盘链接");
        const d = [...document.querySelectorAll('#modalForm input[name="applicationIds"]:checked')].map(t => t.value),
          n = e ? e.text || "" : "",
          o = ea.put("docs", Object.assign(e || { acct: t.id }, {
            title: s.title,
            type: s.type || "ps",
            wordLimit: s.wordLimit || "",
            link: s.link ? S(s.link) : "",
            text: s.text || "",
            applicationIds: d
          }));
        if (i.hasEssayVersions && o.text && (o.text !== n || s.note)) {
          const e = ea.of("versions", t.id).filter(t => t.documentId === o.id),
            i = Math.max(0, ...e.map(t => t.no || 0)) + 1,
            d = ea.put("versions", {
              acct: t.id,
              documentId: o.id,
              no: i,
              kind: "text",
              text: o.text,
              words: a,
              link: o.link || "",
              note: s.note || `历史版本 V${i}`
            });
          o.currentVersionId = d.id, ea.put("docs", o);
        }
        Ae("✓ 文书已保存", { ok: !0 }), Vs();
      } : null
    });
  }
  function Ma(t, e, s = "", i = "") {
    try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
    const d = ea.of("apps", t.id),
      n = new Set(e?.applicationIds || (s ? [s] : []));
    Oe({
      title: e ? "编辑云盘材料" : "登记申请材料云盘链接",
      body: `<div class="form-grid">${Le("title", "材料名称", e?.title || i, "text", {
        required: !0,
        full: !0
      })}${Le("status", "准备状态", e?.status || "todo", "select", {
        options: [["todo", "未开始"], ["doing", "准备中"], ["done", "✓ 已就绪"]]
      })}${Le("link", "云盘分享链接", e?.link || "", "url", {
        placeholder: "https://..."
      })}${Le("note", "提取码 / 备注", e?.note || "", "text", {
        full: !0
      })}</div>
      <div class="form-section">适用院校（不选则为通用材料）</div>
      <div class="diy-grants">${d.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="applicationIds" value="${a(t.id)}" ${n.has(t.id) ? "checked" : ""}> ${a(t.name)}</label>`).join("") || '<span class="tiny muted2">通用材料</span>'}</div>`,
      footExtra: e ? `<button type="button" class="btn danger" data-act="diy-mat-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: s => {
        diyAssertWritable(t);
        if (s.link && !S(s.link)) throw new Error("请填写以 https:// 或 http:// 开头的有效云盘链接");
        const a = [...document.querySelectorAll('#modalForm input[name="applicationIds"]:checked')].map(t => t.value);
        ea.put("mats", Object.assign(e || {
          acct: t.id
        }, {
          title: s.title,
          status: s.status,
          link: s.link ? S(s.link) : "",
          note: s.note || "",
          applicationIds: a
        })), Ae("✓ 已保存材料记录", { ok: !0 }), Vs();
      }
    });
  }
  function diyCleanTaskRefs(t, e) {
    if (!e || !e.size) return;
    for (const s of ea.of("tasks", t)) if (!e.has(s.id) && Array.isArray(s.dependsOn) && s.dependsOn.some(t => e.has(t))) {
      s.dependsOn = s.dependsOn.filter(t => !e.has(t)), ea.put("tasks", s);
    }
  }
  function diyGcSubmissions(t) {
    const e = new Set();
    for (const s of ea.of("apps", t)) for (const t of s.parts || []) t.submissionId && e.add(t.submissionId);
    for (const s of ea.of("docs", t)) s.submissionId && e.add(s.submissionId);
    for (const s of ea.of("tasks", t)) s.submissionId && e.add(s.submissionId);
    for (const s of ea.of("submissions", t)) if (!e.has(s.id)) {
      for (const e of ea.of("refRequests", t).filter(t => t.target === "sub:" + s.id)) ea.remove("refRequests", e.id);
      ea.remove("submissions", s.id);
    }
  }
  function diyDeleteRoundClean(t, e) {
    for (const s of ea.of("tasks", t)) s.roundId === e && (s.roundId = "", ea.put("tasks", s));
    for (const s of ea.of("mats", t)) Array.isArray(s.roundIds) && s.roundIds.includes(e) && (s.roundIds = s.roundIds.filter(t => t !== e), ea.put("mats", s));
    for (const s of ea.of("apps", t)) if ((s.parts || []).some(t => t.roundId === e)) {
      s.parts = s.parts.map(t => t.roundId === e ? Object.assign({}, t, { roundId: "" }) : t), ea.put("apps", s);
    }
    ea.remove("rounds", e);
  }
  function diyDeleteDocClean(t, e) {
    const s = ea.d.docs.find(s => s.id === e && s.acct === t);
    if (!s) return;
    for (const s of ea.of("tasks", t)) s.documentId === e && (s.documentId = "", ea.put("tasks", s));
    for (const s of ea.of("docs", t)) s.id !== e && s.parentDocumentId === e && (s.parentDocumentId = "", ea.put("docs", s));
    for (const s of ea.of("apps", t)) if ((s.parts || []).some(t => t.documentId === e)) {
      s.parts = s.parts.map(t => t.documentId === e ? Object.assign({}, t, { documentId: "" }) : t), ea.put("apps", s);
    }
    s.currentVersionId && (s.currentVersionId = "", ea.put("docs", s));
    for (const s of ea.of("versions", t).filter(t => t.documentId === e)) ea.remove("versions", s.id);
    ea.remove("docs", e);
  }
  function diyDeleteAppClean(acctId, appId) {
    const curApp = ea.of("apps", acctId).find(x => x.id === appId),
      candSubs = new Set([...(curApp?.parts || []).map(p => p.submissionId).filter(Boolean), ...ea.of("submissions", acctId).filter(sub => sub.applicationId === appId).map(sub => sub.id)]),
      orphanSubs = new Set([...candSubs].filter(subId => !ea.of("apps", acctId).some(x => x.id !== appId && (x.parts || []).some(p => p.submissionId === subId)) && !ea.of("docs", acctId).some(d => d.submissionId === subId))),
      s = new Set(ea.of("tasks", acctId).filter(t => (t.appId || t.applicationId) === appId || (t.submissionId && orphanSubs.has(t.submissionId))).map(t => t.id)),
      a = new Set(ea.of("rounds", acctId).filter(t => t.applicationId === appId).map(t => t.id));
    diyCleanTaskRefs(acctId, s);
    for (const s of ["docs", "mats", "repertoire"]) for (const i of ea.of(s, acctId)) {
      let d = !1;
      if (Array.isArray(i.applicationIds) && i.applicationIds.includes(appId)) { i.applicationIds = i.applicationIds.filter(t => t !== appId); d = !0; }
      if ("mats" === s && Array.isArray(i.roundIds) && i.roundIds.some(t => a.has(t))) { i.roundIds = i.roundIds.filter(t => !a.has(t)); d = !0; }
      d && ea.put(s, i);
    }
    for (const s of ea.of("refRequests", acctId).filter(t => t.target === "app:" + appId)) ea.remove("refRequests", s.id);
    for (const s of ea.of("activity", acctId).filter(t => t.applicationId === appId)) ea.remove("activity", s.id);
    ea.d.tasks = ea.d.tasks.filter(t => !(t.acct === acctId && (s.has(t.id) || (t.appId || t.applicationId) === appId)));
    ea.d.rounds = (ea.d.rounds || []).filter(t => !(t.acct === acctId && t.applicationId === appId));
    ea.remove("apps", appId), diyGcSubmissions(acctId);
  }
  ms["diy-task-del"] = t => {
    const e = ha(),
      s = ea.d.tasks.find(s => s.id === t.dataset.id && s.acct === e.id);
    if (!s) return;
    try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
    diyCleanTaskRefs(e.id, new Set([s.id])), ea.remove("tasks", s.id), Ce(), Vs();
  }, ms["diy-doc-del"] = t => {
    const e = ha(),
      s = ea.d.docs.find(s => s.id === t.dataset.id && s.acct === e.id);
    if (!s) return;
    try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
    diyDeleteDocClean(e.id, s.id), Ce(), Vs();
  }, ms["diy-mat-del"] = t => {
    const e = ha(),
      s = ea.d.mats.find(s => s.id === t.dataset.id && s.acct === e.id);
    if (!s) return;
    try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
    ea.remove("mats", s.id), Ce(), Vs();
  };
  const diyRedeemKeys = new Map();
  let diyLibTimer = null,
    diyAdminCodesLoading = !1;
  function diyLoadAdminCodes(e = !1) {
    if (!t || !rs(de()) || ae()?.mustChange || diyAdminCodesLoading || (!e && null !== diyAdminCodes)) return;
    diyAdminCodesLoading = !0;
    ge.call("GET", "/diy-admin/codes").then(t => {
      diyAdminCodes = Array.isArray(t) ? t : (t.codes || t.rows || []);
    }).catch(t => {
      diyAdminCodes ??= [];
      404 !== t.status && Ae("兑换码台账加载失败：" + t.message, { error: !0 });
    }).finally(() => {
      diyAdminCodesLoading = !1, "diy-settings" === Ps().name && Vs();
    });
  }
  document.addEventListener("change", e => {
    const s = e.target,
      a = s.dataset?.act;
    if (!a || !a.startsWith("diy-")) return;
    const i = ha();
    if ("diy-lib-country" === a) {
      diyLibFilter.country = s.value || "", Vs();
      return;
    }
    if ("diy-task-done" === a || "diy-task-status" === a) {
      if (!i || diyEnt(i).readOnly) return void Vs();
      const t = ea.d.tasks.find(t => t.id === s.dataset.id && t.acct === i.id);
      if (!t) return;
      const wasDone = "done" === t.status;
      t.status = "diy-task-done" === a ? s.checked ? "done" : "todo" : s.value, ea.put("tasks", t);
      const d = t.appId || t.applicationId;
      if ("done" === t.status && d && /正式提交|提交申请/.test(t.title || "")) {
        const t = ea.d.apps.find(t => t.id === d && t.acct === i.id);
        if (t && (t.stage || 0) < 2) { t.stage = 2; ea.put("apps", t); }
      }
      !wasDone && "done" === t.status && Ae(`✓ 已完成：${t.title}`, { ok: !0 });
      Vs();
    }
    if ("diy-qr-file" === a) {
      const e = s.files && s.files[0];
      if (!e) return;
      if (!/^image\/(png|jpeg|webp)$/.test(e.type)) return Ae("请上传 PNG / JPG / WebP 图片", {
        error: !0
      });
      if (e.size > 409600) return Ae("图片请小于 400 KB", {
        error: !0
      });
      const a = new FileReader();
      a.onload = () => {
        t ? ge.call("PUT", "/diy-admin/config", {
          qr: a.result
        }).then(() => oa("✓ 二维码已更新")).catch(t => Ae(t.message, {
          error: !0
        })) : (ea.cfg.qr = a.result, ea.save(), Ae("✓ 二维码已更新"), Vs());
      }, a.readAsDataURL(e);
    }
    "diy-modal-school" === a && document.querySelectorAll("#modalForm .diy-pick").forEach(t => t.classList.toggle("sel", !!t.querySelector("input:checked")));
  }), document.addEventListener("input", t => {
    const e = t.target;
    if ("diy-lib-q" === e.dataset?.act) {
      diyLibFilter.q = e.value;
      clearTimeout(diyLibTimer);
      diyLibTimer = setTimeout(() => {
        Vs();
        const t = document.querySelector('[data-act="diy-lib-q"]');
        if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); }
      }, 200);
    } else if ("diy-ob-sch-q" === e.dataset?.act) {
      diyObSchoolQ = e.value;
      clearTimeout(diyLibTimer);
      diyLibTimer = setTimeout(() => {
        Vs();
        const t = document.querySelector('[data-act="diy-ob-sch-q"]');
        if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); }
      }, 150);
    }
  }), document.addEventListener("change", t => {
    "schoolId" === t.target.name && (t.target.closest("#modalForm") || t.target.closest("#diyObStep2Form")) && t.target.closest("form").querySelectorAll(".diy-pick").forEach(t => t.classList.toggle("sel", !!t.querySelector("input:checked")));
  });
  function diyRunRedeemCode(t, e = null) {
    const s = ha(),
      a = String(t || "").trim().toUpperCase(),
      o_fromOb = "onboarding" === Ps().name;
    if (!s || !a) return void Ae("请输入兑换码", { error: !0 });
    let n = diyRedeemKeys.get(a);
    n || (n = i("idem"), diyRedeemKeys.set(a, n));
    if (Zs) {
      ge.call("POST", "/diy/redeem", { code: a, idempotencyKey: n }).then(t => {
        "function" == typeof e && e();
        o_fromOb && (diySaveOnboarding(ha(), { step: 5, skipped: !1, dismissed: !0, completedAt: d() }), Rs("#/home"));
        ia().then(() => Ae(`✓ 兑换成功！已开通 ${diyPlanMeta(diyEnt(ha())).name}，有效期至 ${p(t.expiresAt || diyEnt(ha()).expiresAt)}`, { ok: !0 }));
      }).catch(t => Ae(t.message, { error: !0 }));
    } else {
      const t = /VIP1299/.test(a) ? "escort_1299" : /PRO899/.test(a) ? "pro_899" : /STAR599/.test(a) ? "starter_599" : "";
      if (!t) return void Ae("兑换码无效或已使用，请核对后重试", { error: !0 });
      const n = new Date(Date.now() + 365 * 864e5).toISOString(),
        o = i("dord");
      s.grants = Object.assign(s.grants || {}, { plan: t, expires_at: n, cycle_key: o });
      if ("escort_1299" === t) {
        s.grants.voucher_state = { orderId: o, status: "available" };
        s.grants.deduction_credit = { orderId: o, amount: 1299, issuedAt: d(), expiresAt: new Date(Date.now() + 548 * 864e5).toISOString(), status: "available" };
      }
      delete s.entitlements, o_fromOb && (diySaveOnboarding(s, { step: 5, skipped: !1, dismissed: !0, completedAt: d() }), Rs("#/home")), ea.save(), "function" == typeof e && e(), Vs(), Ae(`✓ 兑换成功：已开通 ${diyPlanMeta(diyEnt(s)).name}`, { ok: !0 });
    }
  }
  let Na = "login",
    Ba = "";
  function Pa() {
    return `<div class="diy-seg"><button type="button" class="${"login" === Na ? "on" : ""}" data-act="diy-auth-tab" data-tab="login">已有账号登录</button><button type="button" class="${"reg" === Na ? "on" : ""}" data-act="diy-auth-tab" data-tab="reg">免费注册领 ${diyTierQuotas().free} 校解锁名额</button></div>`;
  }
  document.addEventListener("submit", e => {
    const s = e.target;
    if ("loginForm" !== s.id || t) return;
    const a = s.elements.username.value.trim(),
      i = ea.d.accounts.find(t => t.phone === a);
    if (i) {
      if (e.preventDefault(), e.stopImmediatePropagation(), i.pw !== ra(s.elements.password.value)) return Ae("手机号或密码不正确", {
        error: !0
      });
      if (!i.active) return Ae("账号已停用，请联系枫琴规划顾问", {
        error: !0
      });
      se.logout(), va.login(i.id), location.hash = "#/home", Vs();
    }
  }, !0), document.addEventListener("submit", e => {
    const s = e.target;
    if ("diyCustomReqForm" === s.id) {
      e.preventDefault();
      const t = ha(),
        a = ea.d.apps.find(e => e.id === s.dataset.id && e.acct === t?.id);
      if (!t || !a) return;
      try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const i = _e(s);
      if (i.customReqUrl && !S(i.customReqUrl)) return void Ae("请填写以 https:// 或 http:// 开头的有效网页链接", { error: !0 });
      if (String(i.customReqNote || "").length > 4e3) return void Ae("要求摘录请控制在 4000 字以内", { error: !0 });
      a.customReqUrl = i.customReqUrl ? S(i.customReqUrl) : "";
      a.customReqNote = String(i.customReqNote || "").slice(0, 4e3);
      ea.put("apps", a), Ae("✓ 已保存招生要求笔记", { ok: !0 }), Vs();
      return;
    }
    if ("diyRedeemForm" === s.id || "diyHomeRedeemForm" === s.id) {
      e.preventDefault();
      diyRunRedeemCode(s.elements.code?.value, () => s.reset());
      return;
    }
    if ("diyObStep1Form" === s.id) {
      e.preventDefault();
      if ("1" === s.dataset.saving) return;
      const t = ha();
      if (!t) return;
      try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const a = _e(s),
        n_btn = s.querySelector('button[type="submit"]'),
        rawWx = (a.wechat || "").trim(),
        i_prof = {
          name: t.name,
          level: a.level || t.level || "PG",
          majorId: a.majorId || t.majorId || "piano",
          season: (a.season || "2027 Fall").trim(),
          currentSchool: (a.currentSchool || "").trim(),
          countries: (a.countries || "").trim(),
          lang: (a.lang || "").trim(),
          grade: (a.grade || "").trim(),
          wechat: /^同手机/.test(rawWx) ? t.phone || "" : rawWx,
          wechatAdded: "1" === a.wechatAdded || !!t.wechatAdded,
          budgetNote: (a.budgetNote || "").trim()
        };
      s.dataset.saving = "1", n_btn && (n_btn.disabled = !0);
      diyObSchoolQ = "";
      diySaveOnboarding(t, { step: 2, skipped: !1 }, i_prof, !0).then(() => {
        Rs("#/onboarding"), Vs(), Ae(`✓ 申请档案已保存，已为「${ot(i_prof.majorId)}」推荐匹配名校！`, { ok: !0 });
      }).catch(e => {
        t.onboarding && (t.onboarding.step = 1), Ae("保存失败：" + e.message, { error: !0 });
      }).finally(() => {
        delete s.dataset.saving, n_btn && (n_btn.disabled = !1);
      });
      return;
    }
    if ("diyObStep2Form" === s.id) {
      e.preventDefault();
      if ("1" === s.dataset.saving) return;
      const t = ha();
      if (!t) return;
      try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const a = _e(s),
        d_sch = a.schoolId ? dt(a.schoolId) : null,
        n_custom = String(a.customName || "").trim(),
        r_btn = s.querySelector('button[type="submit"]');
      if (!d_sch && !n_custom) return void Ae("请选择一所目标音乐院校，或填写自主添加的院校名称", { error: !0 });
      const notOff = d_sch && "function" == typeof diySchoolNotOfferedReason ? diySchoolNotOfferedReason(d_sch, t.level, t.majorId) : "";
      if (notOff) return void Ae(`${d_sch.zh || d_sch.en} 当前学位层次未开设「${ot(t.majorId)}」：${notOff}`, { error: !0 });
      const unlockFormBtn = () => { delete s.dataset.saving, r_btn && (r_btn.disabled = !1); };
      s.dataset.saving = "1", r_btn && (r_btn.disabled = !0);
      const proceedWithSchool = e_sch => {
        const s_apps = ea.of("apps", t.id),
          curEnt = diyEnt(t),
          l_same = e_sch ? s_apps.find(t => t.schoolId === e_sch.id) : s_apps.find(t => !t.schoolId && t.name === n_custom);
        let r_app = l_same || null;
        if (r_app) {
          if (a.program) { r_app.program = a.program; ea.put("apps", r_app); }
        } else {
          if (s_apps.length >= curEnt.appLimit) {
            if (s_apps[0]) r_app = s_apps[0];
            else return unlockFormBtn(), void diyOpenPaywall("fourth_school");
          } else {
            const dlInfo = e_sch ? diyOfficialDeadlines(t, { schoolId: e_sch.id, level: t.level, majorId: t.majorId, program: a.program }) : null,
              s_dl = dlInfo?.appDl?.d || "",
              d_sys = e_sch && e_sch.system || "",
              ch = e_sch && "function" == typeof diyDetectSchoolChannels ? diyDetectSchoolChannels(e_sch, t.level) : { primaryPlatform: "school_portal", primaryName: d_sys || "学校官网网申", mediaPortals: [] },
              o_plat = ch.primaryPlatform,
              l_parts = d_sys || s_dl || ch.mediaPortals?.length ? (() => {
                let mainSub = C[o_plat]?.shared ? ea.of("submissions", t.id).find(t => t.platform === o_plat) : null;
                mainSub || (mainSub = ea.put("submissions", {
                  acct: t.id,
                  platform: o_plat,
                  name: C[o_plat]?.shared ? C[o_plat].label : ch.primaryName || d_sys || (e_sch ? e_sch.en : "主申请通道"),
                  status: "not_started"
                }));
                const arr = [{
                  id: i("prt"),
                  label: "主申请",
                  submissionId: mainSub.id,
                  platformName: C[o_plat]?.shared ? C[o_plat].label : ch.primaryName || d_sys || "学校官网网申",
                  deadline: { date: s_dl, verified: !!(e_sch && s_dl), note: dlInfo?.appDl?.p || "" }
                }];
                if (curEnt.multiSubmission && e_sch && (ch.mediaPortals?.length || (dlInfo?.mediaDl?.d && dlInfo.mediaDl.d !== s_dl))) {
                  const mp = ch.mediaPortals?.[0],
                    mPlat = mp?.platform && C[mp.platform] ? mp.platform : "school_portal",
                    mSub = ea.put("submissions", {
                      acct: t.id,
                      platform: mPlat,
                      name: mp?.label || `${e_sch.abbr || e_sch.en} 预审/作品集`,
                      status: "not_started"
                    }),
                    mDate = dlInfo?.mediaDl?.d || s_dl;
                  arr.push({
                    id: i("prt"),
                    label: mp ? `${mp.label} 预审/作品集` : "预审 / 作品集",
                    submissionId: mSub.id,
                    platformName: mp?.label || C[mPlat]?.label || "预审/作品集端口",
                    deadline: { date: mDate, verified: !!(e_sch && mDate), note: dlInfo?.mediaDl?.p || "" }
                  });
                }
                return arr;
              })() : [];
            r_app = ea.put("apps", {
              acct: t.id,
              schoolId: e_sch ? e_sch.id : "",
              name: e_sch ? e_sch.en : n_custom,
              schoolName: e_sch ? e_sch.en : n_custom,
              program: a.program || ot(t.majorId),
              level: t.level,
              majorId: t.majorId,
              system: d_sys,
              deadline: s_dl,
              deadlineVerified: !!(e_sch && s_dl),
              stage: 0,
              parts: l_parts,
              reqConfirmed: null
            });
          }
        }
        diySaveOnboarding(t, { step: 3, appId: r_app.id, skipped: !1 }).then(() => {
          Rs("#/onboarding"), Vs();
        }).finally(unlockFormBtn);
      };
      if (d_sch && !ua.school(t, d_sch.id)) {
        const e_ent = diyEnt(t);
        if (!e_ent.allSchools && e_ent.unlockedSchoolIds.length >= e_ent.schoolQuota) return unlockFormBtn(), void diyOpenPaywall("library_quota", d_sch.id, diyNextQuotaHint(e_ent).tier);
        if (Zs) {
          ge.call("POST", "/diy/reqdb/unlock", { schoolId: d_sch.id }).then(e => {
            t.grants ||= { schools: [], templates: [], report: !1, all: !1 };
            t.grants.unlocked_school_ids = e.unlockedSchoolIds || f([...(t.grants.unlocked_school_ids || []), d_sch.id]);
            delete t.entitlements;
            const s = (ea.reqdb?.schools || []).find(t => t.id === d_sch.id);
            s && (e.school && Object.assign(s, e.school), s.open = !0);
            if (Array.isArray(e.records)) {
              ea.reqdb.records = (ea.reqdb.records || []).filter(t => t.school !== d_sch.id).concat(e.records);
              st.reqdb = ea.reqdb;
              diyLoadedSchools.add(d_sch.id);
            }
            if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
            window.FQAI?.refresh?.(), Ae(`✓ 已成功解锁 ${d_sch.en} 官方招生要求`, { ok: !0 }), proceedWithSchool(s || d_sch);
          }).catch(t => {
            unlockFormBtn(), Ae(t.message, { error: !0 });
          });
        } else {
          t.grants ||= { schools: [], templates: [], report: !1, all: !1 };
          t.grants.unlocked_school_ids = f([...(t.grants.unlocked_school_ids || []), d_sch.id]);
          if (typeof fqReqInvalidateCache === "function") fqReqInvalidateCache();
          delete t.entitlements, ea.save(), Ae(`✓ 已成功解锁 ${d_sch.en} 官方招生要求`, { ok: !0 }), proceedWithSchool(d_sch);
        }
      } else proceedWithSchool(d_sch);
      return;
    }
    if ("diyObStep3Form" === s.id) {
      e.preventDefault();
      if ("1" === s.dataset.saving) return;
      const t = ha(),
        a = ea.of("apps", t?.id || "").find(t => t.id === s.dataset.app) || ea.of("apps", t?.id || "")[0];
      if (!t || !a) return;
      try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const n_btn = s.querySelector('button[type="submit"]'),
        i_cands = diyCandidateTasks(t, a);
      s.dataset.saving = "1", n_btn && (n_btn.disabled = !0);
      let n_added = 0;
      i_cands.forEach((cand, i) => {
        const d = s.querySelector(`[name="ob_pick_${i}"]`);
        if (d && d.checked) {
          const d_due = s.querySelector(`[name="ob_due_${i}"]`)?.value || cand.due;
          ea.put("tasks", {
            acct: t.id,
            appId: cand.appId ?? a.id,
            applicationId: cand.applicationId ?? (cand.appId === "" ? null : a.id),
            submissionId: cand.submissionId || null,
            semanticKey: cand.semanticKey || "",
            title: cand.title,
            due: d_due,
            dueDate: d_due,
            category: cand.category || "other",
            note: "",
            status: "todo",
            src: "首校向导智能排期"
          }), n_added++;
        }
      });
      if (!a.reqConfirmed && ua.school(t, a.schoolId)) {
        a.reqConfirmed = { ids: fa(t, a).map(t => t.id), lang: diyLangOptsOf(t, a)[0] || null, at: d().slice(0, 10) };
        if ((a.stage || 0) < 1) a.stage = 1;
        ea.put("apps", a);
      }
      diySaveOnboarding(t, { step: 4, appId: a.id, tasksDone: !0, skipped: !1 }).then(() => {
        Rs("#/onboarding"), Vs(), Ae(n_added ? `✓ 已为 ${a.name} 生成 ${n_added} 项准备清单` : "✓ 首校准备清单已就绪", { ok: !0 });
      }).finally(() => {
        delete s.dataset.saving, n_btn && (n_btn.disabled = !1);
      });
      return;
    }
    if ("diyRegForm" === s.id) {
      e.preventDefault();
      const t = _e(s);
      if (!/^1\d{10}$/.test(t.phone)) return Ae("请输入 11 位手机号", {
        error: !0
      });
      if (ea.d.accounts.some(e => e.phone === t.phone)) return Ae("该手机号已注册，请直接登录", {
        error: !0
      });
      if (!t.name) return Ae("请填写姓名", {
        error: !0
      });
      const a = La(t.password);
      if (a) return Ae(a, {
        error: !0
      });
      if (t.password !== t.password2) return Ae("两次输入的密码不一致", {
        error: !0
      });
      if (!s.elements.agree.checked) return Ae("请先同意枫琴规划老师就留学申请事宜与你联系", {
        error: !0
      });
      const rawWx = (t.wechat || "").trim(),
        n = {
          id: i("diy"),
          phone: t.phone,
          pw: ra(t.password),
          name: t.name,
          wechat: /^同手机/.test(rawWx) ? t.phone : rawWx,
          wechatAdded: !1,
          grade: "",
          budgetNote: "",
          level: t.level,
          majorId: t.majorId,
          season: t.season,
          currentSchool: "",
          countries: "",
          lang: "",
          onboarding: { step: 1, appId: "", skipped: !1, dismissed: !1, tasksDone: !1, aiDone: !1, completedAt: "" },
          active: !0,
          createdAt: d(),
          lastLogin: d(),
          grants: {
            schools: [],
            templates: [],
            report: !1,
            all: !1
          },
          requests: []
        };
      ea.d.accounts.push(n), ea.save(), se.logout(), va.login(n.id), location.hash = "#/onboarding", Vs(), Ae("✓ 注册成功！3 分钟完成你的第一所目标院校规划", { ok: !0 });
    }
  });
  const Ra = {
    tab: "pending",
    q: ""
  };
  Object.assign(ms, {
    "diy-paywall"(t) {
      diyOpenPaywall(t.dataset.key || "repertoire", t.dataset.ref || "", t.dataset.tier || "");
    },
    "diy-pw-tier"(t) {
      const e = document.getElementById("diyModalRedeemInput")?.value || "";
      diyOpenPaywall(diyPaywallState.key, diyPaywallState.ref, t.dataset.tier || "pro_899");
      const s = document.getElementById("diyModalRedeemInput");
      s && e && (s.value = e);
    },
    "diy-modal-redeem"() {
      const t = document.getElementById("diyModalRedeemInput");
      diyRunRedeemCode(t?.value, () => Ce());
    },
    "diy-copy-wx"() {
      const t = (ea.cfg?.advisorWechat || "").trim();
      if (!t) return;
      navigator.clipboard?.writeText(t);
      Ae(`✓ 已复制顾问微信号：${t}，打开微信搜索即可添加！`, { ok: !0 });
    },
    "diy-ob-wx-added"(t) {
      const e = ha(),
        s = document.querySelector('#diyObStep1Form input[name="wechatAdded"]'),
        a_card = t.closest(".diy-wx-card"),
        i_next = s ? "1" !== s.value : !e?.wechatAdded;
      if (s && (s.value = i_next ? "1" : ""), t.classList.toggle("ok-done", i_next), t.textContent = i_next ? "✓ 我已添加顾问微信" : "＋ 我已扫码 / 搜索添加顾问微信", a_card && a_card.classList.toggle("done", i_next), e) {
        const d_wx = document.querySelector('#diyObStep1Form input[name="wechat"]')?.value?.trim() || e.wechat || "";
        diySaveOnboarding(e, {}, { wechatAdded: i_next, wechat: /^同手机/.test(d_wx) ? e.phone || "" : d_wx });
        i_next && Ae("✓ 已标记添加顾问微信", { ok: !0 });
      }
    },
    "diy-request-direct"(e) {
      const s = ha(),
        a = e.dataset.feature || "service";
      if (!s) return;
      s.wechatAdded = !0;
      t ? ge.call("POST", "/diy/request", { kind: a, ref: "" }).then(t => t).then(t => {
        s.requests = t.requests, Ae("✓ 已提交微信对接登记，枫琴规划顾问将优先与你联系", { ok: !0 }), Vs();
      }).catch(t => Ae(t.message, { error: !0 })) : (s.requests ||= [], s.requests.some(t => !t.done && t.kind === a) || s.requests.push({ id: i("req"), kind: a, ref: "", at: d(), done: !1 }), ea.save(), Ae("✓ 已提交微信对接登记", { ok: !0 }), Vs());
    },
    "diy-ob-country"(t) {
      const e = document.querySelector('#diyObStep1Form input[name="countries"]');
      if (!e) return;
      const s = t.dataset.val || "",
        a = e.value.split(/[、,，/\s]+/).map(t => t.trim()).filter(Boolean),
        i = a.indexOf(s);
      i >= 0 ? a.splice(i, 1) : a.push(s);
      e.value = a.join("、");
      t.classList.toggle("on", i < 0);
      t.textContent = (i < 0 ? "✓ " : "+ ") + s;
    },
    "diy-ob-grade"(t) {
      const e = document.querySelector('#diyObStep1Form input[name="grade"]');
      if (!e) return;
      const s = t.dataset.val || "",
        a = e.value === s ? "" : s;
      e.value = a;
      document.querySelectorAll('#diyObStep1Form [data-act="diy-ob-grade"]').forEach(t => {
        const e = t.dataset.val || "",
          s = e === a;
        t.classList.toggle("on", s);
        t.textContent = (s ? "✓ " : "") + e;
      });
    },
    "diy-ob-focus"(t) {
      const e = document.querySelector('#diyObStep1Form input[name="budgetNote"]');
      if (!e) return;
      const s = t.dataset.val || "",
        a = e.value.split(/[；;、,，]+/).map(t => t.trim()).filter(Boolean),
        i = a.indexOf(s);
      i >= 0 ? a.splice(i, 1) : a.push(s);
      e.value = a.join("；");
      t.classList.toggle("on", i < 0);
      t.textContent = (i < 0 ? "✓ " : "+ ") + s;
    },
    "diy-ob-lang"(t) {
      const e = document.querySelector('#diyObStep1Form input[name="lang"]');
      if (!e) return;
      const s = t.dataset.val || "";
      e.value = s;
      document.querySelectorAll('#diyObStep1Form [data-act="diy-ob-lang"]').forEach(e => {
        const a = e === t,
          i = e.dataset.val || "暂未出分";
        e.classList.toggle("on", a);
        e.textContent = (a ? "✓ " : "") + i;
      });
    },
    "diy-ob-goto"(t) {
      const e = ha(),
        s = Math.min(5, Math.max(1, Number(t.dataset.step) || 1));
      if (!e) return;
      if (s >= 3 && !ea.of("apps", e.id).length) return void Ae("请先在第 2 步挑选并解锁你的第 1 所梦校", { error: !0 });
      diySaveOnboarding(e, { step: s, skipped: !1 }), Rs("#/onboarding"), Vs();
    },
    "diy-ob-skip"() {
      const t = ha();
      if (!t) return;
      diySaveOnboarding(t, { skipped: !0, dismissed: !1 }), Rs("#/home"), Vs(), Ae("已保存引导进度，随时可在工作台首页顶部继续");
    },
    "diy-ob-dismiss"() {
      const t = ha();
      t && (diySaveOnboarding(t, { dismissed: !0 }), Vs());
    },
    "diy-ob-adopt-tip"(t) {
      const e = ha(),
        scopeApp = "scopeApp" in t.dataset ? t.dataset.scopeApp : (t.dataset.app || ""),
        subId = t.dataset.sub || "",
        a = (t.dataset.title || "").trim(),
        i = t.dataset.due || "",
        sem = t.dataset.sem || (typeof diyTaskSemanticKey === "function" && e ? diyTaskSemanticKey(e.id, { title: a, appId: scopeApp, submissionId: subId }, e) : ""),
        intent = typeof diyTaskIntent === "function" ? diyTaskIntent(a) : "",
        catMap = { lang: "requirements", reqcheck: "requirements", docs: "materials", cv: "materials", ref: "materials", ps: "materials", account: "submission", submit: "submission", rep: "audition", rec: "audition", portfolio: "audition", upload: "audition", live: "audition", offer: "offer" };
      if (!e || !a) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const exists = ea.of("tasks", e.id).some(tk => (sem && (tk.semanticKey === sem || (typeof diyTaskSemanticKey === "function" && diyTaskSemanticKey(e.id, tk, e) === sem))) || ((tk.title || "").trim() === a));
      exists || ea.put("tasks", {
        acct: e.id,
        appId: scopeApp || "",
        applicationId: scopeApp || null,
        submissionId: subId || null,
        semanticKey: sem || "",
        title: a,
        due: i,
        dueDate: i,
        category: catMap[intent] || "requirements",
        status: "todo",
        src: "首校防漏提醒",
        note: ""
      });
      diySaveOnboarding(e, { aiDone: !0 }), Ae("✓ 已加入待办清单", { ok: !0 }), Vs();
    },
    "diy-ob-open-ai"(t) {
      const e = ha(),
        s = t.dataset.app || "",
        a = ea.of("apps", e?.id || "").find(t => t.id === s);
      e && diySaveOnboarding(e, { aiDone: !0 });
      diyOpenAi({
        applicationId: s,
        prompt: a ? `我是刚开始规划首所目标音乐院校的新同学，请结合「${a.name}（${a.program || ot(e?.majorId)}）」的官方要求与我的申请情况，帮我梳理最关键的 3 个准备要点与时间安排建议。` : ""
      });
    },
    "diy-ob-complete"() {
      const t = ha();
      if (!t) return;
      diySaveOnboarding(t, { step: 5, aiDone: !0, skipped: !1, completedAt: d() }), Rs("#/onboarding"), Vs(), Ae("✓ 恭喜完成首校全套申请规划设置！", { ok: !0 });
    },
    "diy-ob-finish"(t) {
      const e = ha(),
        s = t.dataset.href || "#/home";
      e && !diyObState(e).completedAt && diySaveOnboarding(e, { completedAt: d(), skipped: !1 });
      Rs(s), Vs();
    },
    "diy-filter"(t) {
      Ra.tab = t.dataset.tab, Vs();
    },
    "diy-codes-refresh"() {
      rs(de()) && diyLoadAdminCodes(!0);
    },
    "diy-codes-copy"() {
      const t = document.getElementById("diyGeneratedCodesText");
      t && (navigator.clipboard?.writeText(t.value), Ae("已复制全部明文兑换码"));
    },
    "diy-codes-csv"() {
      const t = document.getElementById("diyGeneratedCodesText");
      if (!t) return;
      const e = t.dataset.plan || "DIY",
        s = t.dataset.channel || "CH",
        a = "code,channel,plan\n" + t.value.split("\n").filter(Boolean).map(t => `${t},${s},${e}`).join("\n"),
        i = new Blob(["\uFEFF" + a], { type: "text/csv;charset=utf-8" }),
        d = URL.createObjectURL(i),
        n = document.createElement("a");
      n.href = d, n.download = `fantasme-diy-codes-${s}-${e}-${l()}.csv`, document.body.appendChild(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(d), 1e3);
    },
    "diy-code-revoke"(e) {
      if (!rs(de()) || !t) return;
      const s = e.dataset.hash,
        i = e.dataset.mask || "该兑换码";
      s && De(`作废未使用的兑换码 ${a(i)}？作废后不可恢复。`, () => {
        ge.call("POST", "/diy-admin/codes/revoke", { hash: s }).then(() => {
          Ae("兑换码已作废"), diyLoadAdminCodes(!0), na();
        }).catch(t => Ae(t.message, { error: !0 }));
      }, { danger: !0, yes: "确认作废" });
    },
    "diy-adm-voucher"(e) {
      if (!rs(de())) return;
      const s = ea.acct(e.dataset.id);
      if (!s) return;
      Oe({
        title: `核销专家体检券 · ${s.name}`,
        sub: "确认资深导师已完成对该学员的 1 次人工选校曲目或文书把关；核销后不可重复使用",
        body: `<div class="form-grid">${Le("note", "辅导核销记录 / 导师摘要", "", "textarea", { required: !0, full: !0, rows: 3, placeholder: "如：2026.12.08 李导师完成 30 分钟曲目与 RCM/RAM 梯队语音把关" })}</div>`,
        submitLabel: "确认核销体检券",
        onSubmit: e => {
          if (t) ge.call("POST", `/diy-admin/accounts/${s.id}/voucher`, { action: "consume", note: e.note }).then(() => oa("专家体检券已完成核销")).catch(t => Ae(t.message, { error: !0 }));
          else {
            s.grants.voucher_state = Object.assign({}, s.grants.voucher_state, { status: "used", usedAt: d(), adminNote: e.note });
            delete s.entitlements, ea.save(), Ae("已核销"), Vs();
          }
        }
      });
    },
    "diy-qr-clear"() {
      rs(de()) && (t ? ge.call("PUT", "/diy-admin/config", {
        qr: ""
      }).then(() => oa("已移除")) : (ea.cfg.qr = "", ea.save(), Vs()));
    },
    "diy-adm-reset"(e) {
      if (!rs(de())) return;
      const s = ea.acct(e.dataset.id);
      if (!s) return;
      const i = t => Oe({
        title: "密码已重置",
        sub: "只显示这一次，请发给学生",
        body: `<div class="diy-kv"><span>手机号</span><b>${a(s.phone)}</b></div><div class="diy-kv"><span>临时密码</span><b><code>${a(t)}</code></b></div><div class="tiny muted2 mt16">学生用临时密码登录后需要修改密码。</div>`
      });
      if (t) return void ge.call("POST", `/diy-admin/accounts/${s.id}/reset`).then(t => i(t.password)).catch(t => Ae(t.message, {
        error: !0
      }));
      const d = "Fq" + Math.random().toString(36).slice(2, 8) + Math.floor(90 * Math.random() + 10);
      s.pw = ra(d), s.mustChange = !0, ea.save(), i(d);
    },
    "diy-adm-toggle"(e) {
      if (!rs(de())) return;
      const s = ea.acct(e.dataset.id);
      s && (t ? ge.call("POST", `/diy-admin/accounts/${s.id}/active`, {
        active: !s.active
      }).then(() => oa(s.active ? "已停用" : "已启用")).catch(t => Ae(t.message, {
        error: !0
      })) : (s.active = !s.active, ea.save(), Ae(s.active ? "已启用" : "已停用"), Vs()));
    },
    "diy-adm-delete"(e) {
      if (!rs(de())) return;
      const s = ea.acct(e.dataset.id);
      s && De(`删除 DIY 学员 ${a(s.name)} 及其全部数据？不可恢复。`, () => {
        t ? ge.call("DELETE", `/diy-admin/accounts/${s.id}`).then(() => {
          Rs("#/diy-students"), oa("已删除");
        }).catch(t => Ae(t.message, {
          error: !0
        })) : (_a(s.id), Rs("#/diy-students"));
      }, {
        danger: !0,
        yes: "删除"
      });
    },
    "diy-adm-convert"(e) {
      if (!rs(de())) return;
      const s = ea.acct(e.dataset.id);
      if (!s) return;
      const openConvertModal = n => {
        const o = n?.counts || {
            apps: ea.of("apps", s.id).length,
            submissions: ea.of("submissions", s.id).length,
            rounds: ea.of("rounds", s.id).length,
            repertoire: ea.of("repertoire", s.id).length,
            recommenders: ea.of("recommenders", s.id).length,
            docs: ea.of("docs", s.id).length,
            versions: ea.of("versions", s.id).length,
            mats: ea.of("mats", s.id).length,
            tasks: ea.of("tasks", s.id).length
          },
          l = n?.deductionCredit || diyEnt(s).deductionCredit,
          r = l && "available" === l.status && (!l.expiresAt || Date.parse(l.expiresAt) > Date.now()),
          c = Ee(["writer"]);
        Oe({
          title: `1:1 全案无损转正 · ${s.name}`,
          sub: "将单事务完整迁移学生在 DIY 2.0 中的全部申请记录至正式顾问工作台，并停用原 DIY 自助登录会话",
          wide: !0,
          submitLabel: "执行 1:1 无损转正",
          body: `<div class="card" style="background:#F8F6FB;margin-bottom:12px"><b class="small" style="color:var(--accent)">即将 1:1 迁入正式系统的记录清单</b>
            <div class="kv-grid mt8">
              <div class="kv"><div class="k">目标院校与提交项</div><div class="v">${o.apps || 0} 校 / ${o.submissions || 0} 平台</div></div>
              <div class="kv"><div class="k">考试轮次与曲目单</div><div class="v">${o.rounds || 0} 轮 / ${o.repertoire || 0} 首</div></div>
              <div class="kv"><div class="k">推荐人与文书版本</div><div class="v">${o.recommenders || 0} 人 / ${o.docs || 0} 篇 (${o.versions || 0} 版)</div></div>
              <div class="kv"><div class="k">外链材料与任务</div><div class="v">${o.mats || 0} 项 / ${o.tasks || 0} 任务</div></div>
            </div></div>
            <div class="form-grid">${Le("advisorId", "指派负责顾问", "", "select", {
              options: Ee(["advisor", "supervisor"]),
              required: !0
            })}</div>
            ${c.length ? `<div class="form-section">协同文书老师（可多选）</div><div class="diy-grants">${c.map(([t, e]) => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="writerIds" value="${a(t)}"> ${a(e)}</label>`).join("")}</div>` : ""}
            ${r ? `<div class="card mt16" style="border-color:#D97706;background:#FFFDF7"><label class="small" style="display:flex;gap:8px;align-items:flex-start;font-weight:700"><input type="checkbox" name="applyDeduction" checked> 同步核销尊享护航版 ¥${a(l.amount || 1299)} 全额抵扣凭证（单号 ${a(l.orderId || "—")}，有效期至 ${p(l.expiresAt)}）</label></div>` : ""}`,
          onSubmit: e => {
            const a_writers = [...document.querySelectorAll('#modalForm input[name="writerIds"]:checked')].map(t => t.value),
              d_deduct = !!document.querySelector('#modalForm input[name="applyDeduction"]')?.checked;
            const runLegacyFallback = () => {
              const t_apps = ea.of("apps", s.id).map(t => `${t.name}（${Js[t.stage || 0]}，截止 ${p(t.deadline)}）`).join("；"),
                d = st.put("students", {
                  id: i("stu"),
                  name: s.name,
                  englishName: "",
                  season: s.season || "",
                  level: s.level || "UG",
                  majorId: s.majorId || "piano",
                  currentSchool: s.currentSchool || "",
                  status: "active",
                  advisorId: e.advisorId,
                  writerIds: a_writers,
                  intake: { status: "not_started", changes: [] },
                  skipTpl: [],
                  profile: {
                    nameZh: s.name,
                    nameEn: "",
                    guardians: [],
                    education: [{ stage: "初中" }, { stage: "高中 / 当前学校", schoolZh: s.currentSchool || "" }],
                    tests: [],
                    activities: [],
                    awards: [],
                    files: {},
                    accounts: []
                  },
                  note: `由 DIY 转入（手机号 ${s.phone}）。DIY 中的院校：${t_apps || "无"}`
                });
              Jt(d.id, null, "由 DIY 转为正式学员", !1), t && ge.call("POST", `/diy-admin/accounts/${s.id}/converted`, { studentId: d.id }).then(() => na()).catch(t => Ae(t.message, { error: !0 })), s.active = !1, s.convertedTo = d.id, ea.save(), Ae("已转为正式学员：" + d.name), Rs("#/student/" + d.id);
            };
            if (t) {
              ge.call("POST", `/diy-admin/accounts/${s.id}/convert-full`, {
                advisorId: e.advisorId,
                writerIds: a_writers,
                applyDeduction: d_deduct
              }).then(async t => {
                await Promise.all([st.load(), na()]);
                Ae(`已完成 1:1 全案无损转正：${s.name}` + (d_deduct ? "（已核销 ¥1,299 抵扣凭证）" : ""));
                const e = t.studentId || t.newStudentId || t.convertedTo || ea.acct(s.id)?.convertedTo || ea.acct(s.id)?.converted_to;
                e ? Rs("#/student/" + encodeURIComponent(e)) : Rs("#/students");
              }).catch(t => {
                404 === t.status ? runLegacyFallback() : Ae(t.message, { error: !0 });
              });
            } else runLegacyFallback();
          }
        });
      };
      t ? ge.call("GET", `/diy-admin/accounts/${s.id}/preview-convert`).then(openConvertModal).catch(t => {
        404 === t.status ? openConvertModal(null) : Ae(t.message, { error: !0 });
      }) : openConvertModal(null);
    }
  }), document.addEventListener("submit", e => {
    const s = e.target;
    if ("diyCodeGenForm" === s.id) {
      if (e.preventDefault(), !rs(de()) || !t) return;
      const i = _e(s),
        d = Number(i.count) || 10,
        n = Number(i.days) || 365;
      ge.call("POST", "/diy-admin/codes/generate", {
        plan: i.plan,
        channel: i.channel,
        count: d,
        days: n,
        note: i.note || ""
      }).then(t => {
        const e = (t.codes || []).join("\n");
        diyLoadAdminCodes(!0), na();
        Oe({
          title: `已生成 ${(t.codes || []).length} 个高熵渠道兑换码`,
          sub: "安全提醒：服务器仅落盘 SHA-256 哈希，明文兑换码只显示这一次！请立即复制或下载 CSV 保存。",
          wide: !0,
          cancelLabel: "我已妥善保存明文码",
          footExtra: `<button type="button" class="btn" data-act="diy-codes-copy">${I("copy")} 一键复制全部</button><button type="button" class="btn primary" data-act="diy-codes-csv">${I("download")} 下载 CSV 表格</button>`,
          body: `<textarea class="textarea" id="diyGeneratedCodesText" data-plan="${a(i.plan)}" data-channel="${a(i.channel)}" rows="${Math.min(14, (t.codes || []).length + 1)}" readonly style="font-family:monospace;font-size:13px">${a(e)}</textarea>`
        });
      }).catch(t => Ae(t.message, { error: !0 }));
      return;
    }
    if ("diyActivateForm" === s.id) {
      if (e.preventDefault(), !rs(de())) return;
      const a = ea.acct(s.dataset.id);
      if (!a) return;
      const n = _e(s),
        o = {
          plan: n.plan,
          days: Number(n.days) || 365,
          mode: n.mode || "extend",
          paymentRef: n.paymentRef || "",
          reason: n.reason || "",
          clearReq: !!s.elements.clearReq?.checked
        };
      if (t) return void ge.call("POST", `/diy-admin/accounts/${a.id}/activate`, o).then(() => oa("已开通 / 更新会员有效期")).catch(t => Ae(t.message, { error: !0 }));
      const l = new Date(Date.now() + o.days * 864e5).toISOString(),
        r = i("dord");
      a.grants = Object.assign(a.grants || {}, { plan: o.plan, expires_at: "free" === o.plan ? null : l, cycle_key: r });
      if ("escort_1299" === o.plan) {
        a.grants.voucher_state = { orderId: r, status: "available" };
        a.grants.deduction_credit = { orderId: r, amount: 1299, issuedAt: d(), expiresAt: new Date(Date.now() + 548 * 864e5).toISOString(), status: "available" };
      }
      delete a.entitlements, o.clearReq && (a.requests || []).forEach(t => { t.done = !0; }), ea.save(), Ae("已开通"), Vs();
      return;
    }
    if ("diyGrantForm" === s.id) {
      if (e.preventDefault(), !rs(de())) return;
      const a = ea.acct(s.dataset.id);
      if (!a) return;
      const i = _e(s);
      if (a.grants = Object.assign(a.grants || {}, {
        all: !!s.elements.all.checked,
        schools: (i.schools || []).filter(t => !ea.cfg.freeSchools.includes(t)),
        templates: (i.templates || []).filter(t => !ea.cfg.freeTemplates.includes(t)),
        report: !!s.elements.report.checked
      }), delete a.entitlements, t) return void ge.call("PUT", `/diy-admin/accounts/${a.id}/grants`, {
        grants: a.grants,
        clearReq: s.elements.clearReq.checked
      }).then(() => oa("兼容细粒度授权已保存")).catch(t => Ae(t.message, {
        error: !0
      }));
      s.elements.clearReq.checked && (a.requests || []).forEach(t => {
        t.done = !0;
      }), ea.save(), Ae("授权已保存"), Vs();
    }
    if ("diyCfgForm" === s.id) {
      if (e.preventDefault(), !rs(de())) return;
      const a = _e(s),
        n = (a.shopUrl || "").trim();
      if (n && !S(n)) return void Ae("自助购码店铺链接请以 https:// 开头", {
        error: !0
      });
      const o_mjs = {};
      for (const [t] of cs()) {
        const e = String(a["mjs_" + t] || "").split(/[,，、\s]+/).map(t => t.trim().toLowerCase()).filter(Boolean);
        e.length && (o_mjs[t] = f(e));
      }
      const i = {
        advisorWechat: (a.advisorWechat || "").trim().slice(0, 60),
        freeSchools: a.freeSchools || [],
        freeTemplates: a.freeTemplates || [],
        freeSchoolQuota: Math.max(1, Math.min(100, Math.floor(Number(a.freeSchoolQuota)) || 3)),
        starterSchoolQuota: Math.max(1, Math.min(100, Math.floor(Number(a.starterSchoolQuota)) || 5)),
        proSchoolQuota: Math.max(1, Math.min(100, Math.floor(Number(a.proSchoolQuota)) || 8)),
        escortSchoolQuota: Math.max(0, Math.min(500, Math.floor(Number(a.escortSchoolQuota) || 0))),
        majorSchools: o_mjs,
        serviceTitle: a.serviceTitle || "枫琴音乐留学全程服务",
        serviceText: a.serviceText || "",
        shopUrl: n,
        shopLabel: (a.shopLabel || "").trim().slice(0, 40),
        openRegister: !!s.elements.openRegister.checked
      };
      if (t) return void ge.call("PUT", "/diy-admin/config", i).then(() => oa("✓ 全局设置已保存")).catch(t => Ae(t.message, {
        error: !0
      }));
      Object.assign(ea.cfg, i), ea.save(), Ae("✓ 全局设置已保存"), Vs();
    }
  }), document.addEventListener("keydown", t => {
    if ("Enter" === t.key && "diyModalRedeemInput" === t.target?.id) return t.preventDefault(), void ms["diy-modal-redeem"]();
    "Enter" === t.key && "diy-search" === t.target.dataset?.act && (Ra.q = t.target.value.trim(), Ra.tab = "all", Vs());
  });
  const Fa = Fs;
  Fs = function () {
    const t = Fa();
    if (ae() && "supervisor" === ae().role) {
      const e = ea.d ? ea.d.accounts.filter(t => pa(t).length || "booked" === diyEnt(t).voucherState?.status).length : 0;
      t.push(["diy-students", "users", "DIY 学员与会员", e ? {
        n: e,
        hot: !0
      } : null], ["diy-settings", "settings", "DIY 兑换码与设置"]);
    }
    return t;
  };
  const Va = Us;
  Us = function () {
    let e = Va();
    const s = e.indexOf('<form id="loginForm"'),
      q = diyTierQuotas();
    if (s < 0) return e;
    if ("reg" === Na) {
      const t = e.lastIndexOf("</div></div>");
      return e.slice(0, s) + Pa() + (ea.cfg.openRegister ? `<form id="diyRegForm" class="stack tight"><div class="tiny muted2">免费自助注册 · 赠 ${q.free} 所全球音乐学院官方要求自选解锁 + 5,000 词在线文书 + 2 次 AI 体验</div>
      <div class="form-grid">${Le("phone", "手机号（登录账号）", "", "text", {
        required: !0,
        placeholder: "11 位手机号"
      })}${Le("name", "姓名", "", "text", {
        required: !0
      })}${Le("wechat", "微信号（选填，方便顾问联系）", "", "text", {
        full: !0,
        placeholder: "填写微信号或填“同手机号”"
      })}${Le("password", "设置密码", "", "password", {
        required: !0,
        hint: "8 位以上，含字母和数字"
      })}${Le("password2", "再次输入", "", "password", {
        required: !0
      })}${Le("level", "申请层次", "PG", "select", {
        options: us
      })}${Le("season", "入学季", "2027 Fall")}${Le("majorId", "专业方向", "piano", "select", {
        options: cs(),
        full: !0
      })}</div>
      <label class="small" style="display:flex;gap:8px;align-items:flex-start;line-height:1.5"><input type="checkbox" name="agree"> 同意枫琴规划老师就留学申请事宜与我联系</label>
      <button class="btn primary" type="submit" style="padding:10px">免费注册并开启首校规划 →</button></form>` : '<div class="notice">暂未开放注册，请联系枫琴规划顾问。</div>') + e.slice(t);
    }
    e = e.replace("登录名", "登录名 / 手机号").replace("如 wang", "顾问登录名，或注册手机号");
    const i = e.lastIndexOf("</div></div>");
    return e.slice(0, s) + Pa() + e.slice(s, i) + function () {
      if (t) return "";
      const e = ea.d.accounts.filter(t => t.active).slice(0, 2);
      return e.length ? `<div class="mt16"><div class="tiny muted2">体验账号（手机号登录，密码 Diy2026a）</div><div class="demo-accounts">${e.map(t => `<button data-act="diy-login-as" data-id="${t.id}"><b>${a(t.name)}</b><span>${a(t.phone)}</span></button>`).join("")}</div></div>` : "";
    }() + e.slice(i);
  };
  const Ua = Vs;
  if (Vs = function () {
    if (Zs) return ea.d ? (st.reqdb = ea.reqdb, void ka()) : void (document.getElementById("app").innerHTML = '<div class="login"><div class="small muted">正在加载…</div></div>');
    if (!t && va.acct) {
      if (ha().active) return void ka();
      va.logout();
    }
    if (Ua(), !ae() || "supervisor" !== ae().role || ae().mustChange) return;
    const s = document.querySelector('.nav-btn[data-href="#/diy-students"]');
    s && s.insertAdjacentHTML("beforebegin", '<div class="nav-sec">DIY 会员与私域运营</div>');
    if (t && Date.now() - daAt > 15e3 && ["diy-students", "diy-student", "diy-settings"].includes(Ps().name)) {
      ea._idleTimer && (clearTimeout(ea._idleTimer), ea._idleTimer = null);
      da || na().then(t => {
        (t || ["diy-students", "diy-student", "diy-settings"].includes(Ps().name)) && (!ea.d || "function" != typeof we || we()) && Vs();
      });
      if (!ea.d) {
        const c = document.querySelector(".content");
        c && (c.innerHTML = '<div class="panel"><div class="panel-body small muted">正在加载 DIY 运营数据…</div></div>');
        return;
      }
    }
    const e = Ps();
    if (!["diy-students", "diy-student", "diy-settings"].includes(e.name)) {
      t && !ea.d && !da && Date.now() - daAt > 15e3 && !ea._idleTimer && (ea._idleTimer = setTimeout(() => {
        ea._idleTimer = null, !ea.d && !da && Date.now() - daAt > 15e3 && "supervisor" === ae()?.role && !ae()?.mustChange && na().then(t => {
          t && ("function" != typeof we || we()) && Vs();
        });
      }, 1500));
      return;
    }
    const i = document.querySelector(".content");
    if (!i) return;
    if (!ea.d) return void (i.innerHTML = da ? '<div class="panel"><div class="panel-body small muted">正在加载 DIY 运营数据…</div></div>' : `<div class="notice err">${I("alert")}<div><strong>DIY 运营数据暂时无法加载</strong>请稍后重试或检查网络连接。</div></div>`);
    "diy-settings" === e.name && t && null === diyAdminCodes && diyLoadAdminCodes(!1);
    try {
      i.innerHTML = "diy-settings" === e.name ? function () {
        const s = ea.cfg,
          q = diyTierQuotas(s),
          i = ca(),
          d = ea.codesSummary || {},
          n = diyAdminCodes || [],
          o = { unused: ["未核销", "info"], redeemed: ["已核销", "ok"], revoked: ["已作废", "plain"] };
        return `<div class="page-head"><div><h2>DIY 渠道兑换码与全局设置<em>Commercial Ops</em></h2><p>批量签发小红书 / 微店 / 微信私域兑换码、配置四档院校解锁阶梯（${q.free}/${q.starter}/${q.pro}/${q.escort || "全库"}）、各专业推荐院校及顾问微信</p></div><div class="page-actions"><button class="btn" data-act="go" data-href="#/diy-students">DIY 学员与线索管理</button></div></div>
        <div class="grid cols-main">
          <form class="panel" id="diyCodeGenForm"><div class="panel-head"><div><h3>${I("award")} 批量签发高熵渠道兑换码</h3><p>格式 &lt;渠道&gt;-&lt;档位&gt;-&lt;6位&gt;-&lt;6位&gt;，一次性返回明文，数据库仅存哈希</p></div><button class="btn primary" type="submit" ${t ? "" : "disabled"}>签发兑换码</button></div>
            <div class="panel-body"><div class="form-grid">
              ${Le("plan", "会员档位", "pro_899", "select", { options: [["starter_599", `启航版 ¥599（解锁 ${q.starter} 校）`], ["pro_899", `联申进阶版 ¥899（解锁 ${q.pro} 校 · 主推）`], ["escort_1299", `尊享护航版 ¥1,299（${q.escort ? "解锁 " + q.escort + " 校" : "全库畅查"}+导师券+全额抵扣）`]] })}
              ${Le("channel", "投放渠道前缀", "XHS", "select", { options: [["XHS", "XHS · 小红书店铺/私信"], ["WD", "WD · 微店自动发货"], ["WX", "WX · 微信私域顾问"], ["GIFT", "GIFT · 讲座/活动赠码"], ["OTHER", "OTHER · 其他合作渠道"]] })}
              ${Le("count", "生成数量 (1-100)", "10", "number")}
              ${Le("days", "有效天数（默认 365 天）", "365", "number")}
              ${Le("note", "批次备注（如：12月小红书流行演唱/钢琴专题）", "", "text", { full: !0 })}
            </div></div>
          </form>
          <section class="panel"><div class="panel-head"><div><h3>${I("user")} 顾问微信二维码</h3><p>展示在学生端首校引导第 1 步、会员与兑换码页及升级咨询窗</p></div></div><div class="panel-body"><div class="row" style="gap:16px;align-items:center">${ba("lg")}<div class="stack tight"><label class="btn">${I("upload")} 上传二维码图片<input type="file" accept="image/png,image/jpeg,image/webp" data-act="diy-qr-file" style="display:none"></label>${s.qr ? '<button class="btn danger sm" data-act="diy-qr-clear">移除二维码</button>' : ""}<div class="tiny muted2">PNG / JPG / WebP，小于 400 KB；下方全局设置可同时配置顾问微信号供学生一键复制</div></div></div></div></section>
        </div>
        <section class="panel mt16"><div class="panel-head"><div><h3>${I("shield")} 兑换码脱敏台账（最近 ${n.length} 条${d.unused != null ? ` · 未核销 ${d.unused} / 已核销 ${d.redeemed || 0}` : ""}）</h3><p>数据库不保存明文码，仅展示前后缀脱敏指纹与核销归属</p></div><button class="btn sm" data-act="diy-codes-refresh">刷新台账</button></div>
          <div class="table-wrap"><table><thead><tr><th>脱敏兑换码</th><th>渠道</th><th>档位 / 天数</th><th>状态</th><th>核销账号 / 时间</th><th>批次备注</th><th></th></tr></thead><tbody>${n.map(t => {
            const e = o[t.status] || [t.status || "未知", "plain"];
            return `<tr><td><code>${a(t.maskedCode || "****")}</code></td><td><span class="tag">${a(t.channel || "—")}</span></td><td class="small">${a("escort_1299" === t.plan ? "尊享护航版 ¥1,299" : "pro_899" === t.plan ? "联申进阶版 ¥899" : "启航版 ¥599")} · ${a(t.days || 365)}天</td><td><span class="pill ${e[1]}">${a(e[0])}</span></td><td class="small">${t.redeemedPhone || t.redeemedBy ? `${a(t.redeemedPhone || t.redeemedBy)} · ${p(t.redeemedAt)}` : '<span class="muted2">—</span>'}</td><td class="small">${a(t.note || "")}</td><td>${"unused" === t.status ? `<button class="btn sm danger ghost" data-act="diy-code-revoke" data-hash="${a(t.hash)}" data-mask="${a(t.maskedCode || "")}">作废</button>` : ""}</td></tr>`;
          }).join("") || `<tr><td colspan="7">${Me(diyAdminCodesLoading ? "正在加载台账…" : "暂无兑换码记录", "在上方选择档位与渠道即可批量签发")}</td></tr>`}</tbody></table></div>
        </section>
        <form class="panel mt16" id="diyCfgForm"><div class="panel-head"><div><h3>${I("settings")} 四档院校解锁名额、顾问微信号与各专业推荐院校设置</h3></div><button class="btn primary" type="submit">保存全局设置</button></div><div class="panel-body">
          <div class="form-grid">
            ${Le("freeSchoolQuota", "免费体验版：自选解锁院校名额（默认 3 所）", String(q.free), "number")}
            ${Le("starterSchoolQuota", "启航版 ¥599：自选解锁院校名额（默认 5 所）", String(q.starter), "number")}
            ${Le("proSchoolQuota", "联申进阶版 ¥899：自选解锁院校名额（默认 8 所）", String(q.pro), "number")}
            ${Le("escortSchoolQuota", "尊享护航版 ¥1,299：院校名额（填 0 代表全库不限）", String(q.escort), "number")}
            ${Le("advisorWechat", "顾问微信号（显示在引导页与升级窗供学生一键复制）", s.advisorWechat || "", "text", { placeholder: "如 Fantasme_Music01" })}
            ${Le("serviceTitle", "全程申请服务名称", s.serviceTitle, "text")}
            ${Le("shopUrl", "自助购码店铺链接（小红书 / 微店 https 商品链接，留空则隐藏按钮）", s.shopUrl || "", "url", { placeholder: "https://..." })}
            ${Le("shopLabel", "自助购码按钮文案（选填）", s.shopLabel || "", "text", { placeholder: "前往小红书 / 微店自助购码" })}
            ${Le("serviceText", "全程服务介绍", s.serviceText, "textarea", { full: !0 })}
          </div>
          <details class="card mt16"><summary style="cursor:pointer;font-weight:800;color:var(--accent)">🎯 各专业首校引导优先推荐院校顺序（点击展开按专业配置，支持全球院校库 ID）</summary>
            <div class="tiny muted2 mt8">可用院校 ID：${i.map(t => `<code>${a(t.id)}</code>(${a(t.zh || t.abbr)})`).join(" · ")}。按优先级用英文逗号分隔，如流行演唱默认优先推荐 <code>berklee, leeds, rncm, trinity, guildhall, rbc</code>。</div>
            <div class="form-grid mt8">${cs().map(([t, e]) => Le("mjs_" + t, `${e} (${t})`, ((s.majorSchools && s.majorSchools[t]) || DIY_DEFAULT_MAJOR_SCHOOLS[t] || []).join(", "), "text")).join("")}</div>
          </details>
          <details class="mt16"><summary class="small" style="cursor:pointer;font-weight:700;color:var(--muted)">高级选项：新注册额外默认免解锁赠送院校（当前 ${s.freeSchools.length} 所，建议保持 0 所由学生自选）</summary>
            <div class="diy-grants mt8">${i.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="freeSchools" value="${a(t.id)}" ${s.freeSchools.includes(t.id) ? "checked" : ""}> ${a(t.abbr || "")} · ${a(t.en)}</label>`).join("")}</div>
          </details>
          <div class="form-section">免费体验版默认开放基础任务模板（已选 ${s.freeTemplates.length} 个）</div>
          <div class="diy-grants">${Ys.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="freeTemplates" value="${a(t.id)}" ${s.freeTemplates.includes(t.id) ? "checked" : ""}> ${a(t.title)}</label>`).join("")}</div>
          <label class="small mt16" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="openRegister" ${s.openRegister ? "checked" : ""}> 开放学生端免费自助注册</label>
        </div></form>`;
      }() : "diy-student" === e.name ? function (t) {
        const e = ea.acct(t);
        if (!e) return Me("找不到该 DIY 学员");
        const s = diyEnt(e),
          i = diyPlanMeta(s),
          d = ea.of("apps", e.id),
          n = ea.of("tasks", e.id),
          o = pa(e),
          l = ca(),
          r = s.voucherState,
          c = s.deductionCredit,
          u_sch = new Set(o.filter(t => "school" === t.kind).map(t => t.ref)),
          m_tpl = new Set(o.filter(t => "template" === t.kind).map(t => t.ref));
        return `<div class="page-head"><div><h2>${a(e.name)}<em><span class="diy-badge ${i.cls}">${a(i.name)}</span></em></h2><p>手机 ${a(e.phone)}${e.wechat ? ` · 微信 <b>${a(e.wechat)}</b>` : ""}${e.wechatAdded ? ' <span class="pill ok">✓ 已加顾问微信</span>' : ""} · ${a(wa(e.level))} · ${a(ot(e.majorId))} · ${a(e.season || "")} · 注册 ${p(e.createdAt)} · 最近登录 ${p(e.lastLogin)}${e.convertedTo || e.converted_to ? ` · <b style="color:var(--ok)">已转全程学员 (${a(e.convertedTo || e.converted_to)})</b>` : ""}</p></div>
        <div class="page-actions"><button class="btn" data-act="go" data-href="#/diy-students">返回列表</button>${!(e.convertedTo || e.converted_to) ? `<button class="btn primary" data-act="diy-adm-convert" data-id="${a(e.id)}">转为正式全程学员</button>` : `<button class="btn" data-act="go" data-href="#/student/${a(e.convertedTo || e.converted_to)}">查看正式学员档案</button>`}${Ne([{
          act: "diy-adm-reset",
          label: "重置临时密码",
          data: { id: e.id }
        }, {
          act: "diy-adm-toggle",
          label: e.active ? "停用账号" : "启用账号",
          data: { id: e.id }
        }, {
          act: "diy-adm-delete",
          label: "删除账号及全部数据",
          danger: !0,
          data: { id: e.id }
        }])}</div></div>
        ${o.length ? `<div class="notice warn">${I("alert")}<div><strong>学生提交的待跟进请求（${o.length}）</strong>${o.map(t => `${a("voucher" === t.kind ? `预约资深导师把关（${t.ref || r?.choice || ""}）` : "service" === t.kind ? `咨询开通 ${t.ref || "会员/全程服务"}` : "library" === t.kind ? `院校名额扩容（${t.ref || "会员升级"}）` : "school" === t.kind ? "咨询院校：" + (dt(t.ref)?.en || t.ref || "目标院校") : t.kind)}（${p(t.at)}）`).join("；")}</div></div>` : ""}
        <div class="grid cols-main mt16">
          <div class="stack">
            <form class="panel" id="diyActivateForm" data-id="${a(e.id)}"><div class="panel-head"><div><h3>${I("award")} 人工开通 / 顺延 365 天会员</h3><p>写入商业审计台账；开通尊享护航版将自动发放导师 1v1 把关权益与 ¥1,299 全额抵扣凭证</p></div><button class="btn primary" type="submit">确认开通 / 更新</button></div>
              <div class="panel-body"><div class="form-grid">
                ${Le("plan", "目标会员档位", "free" === s.plan ? "pro_899" : s.plan, "select", { options: [["starter_599", "启航版 ¥599"], ["pro_899", "联申进阶版 ¥899"], ["escort_1299", "尊享护航版 ¥1,299（含券+抵扣）"], ["free", "退回免费体验版"]] })}
                ${Le("days", "开通天数", "365", "number")}
                ${Le("mode", "有效期计算方式", "extend", "select", { options: [["extend", "同档顺延 / 新开起算"], ["reset", "从今天起重新计算天数"]] })}
                ${Le("paymentRef", "微信/微店收款单号", "", "text", { placeholder: "如 WX20261208..." })}
                ${Le("reason", "开通备注（审计留痕）", "", "text", { full: !0, placeholder: "如：顾问确认微信转账 ¥899" })}
              </div>
              <div class="small muted mt8">当前有效期：<b>${s.expiresAt ? `${p(s.expiresAt)}（${s.readOnly ? "已到期只读" : `剩 ${s.daysLeft} 天`}）` : "免费体验版无期限"}</b> · 已解锁院校：<b>${s.allSchools ? "全库不限" : `${ua.openSchools(e).length} / ${s.schoolQuota} 所`}</b></div>
              <label class="small mt8" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="clearReq" ${o.length ? "checked" : ""}> 同步将该学员的待处理请求标记为已办结</label></div>
            </form>
            ${r || c ? `<section class="panel"><div class="panel-head"><div><h3>${I("shield")} 尊享护航版导师把关与全程抵扣状态</h3></div>${r && "used" !== r.status ? `<button class="btn sm primary" data-act="diy-adm-voucher" data-id="${a(e.id)}">标记导师把关已完成</button>` : ""}</div>
              <div class="panel-body">
                <div class="diy-kv"><span>资深导师 1v1 把关</span><b>${!r ? "无" : "booked" === r.status ? `<span class="pill warn">已预约待排期</span> · ${"essay" === r.choice ? "文书诊断" : "选校曲目"}（${a(r.note || "")}）` : "used" === r.status ? `<span class="pill ok">✓ 已完成</span>（${p(r.usedAt)}）` : '<span class="pill ok">可用（未预约）</span>'}</b></div>
                <div class="diy-kv"><span>¥1,299 全额抵扣凭证</span><b>${!c ? "无" : `单号 ${a(c.orderId || "—")} · ${"applied" === c.status ? `已抵扣至学员 ${a(c.appliedStudentId || "")}` : `可用（至 ${p(c.expiresAt)}）`}`}</b></div>
              </div></section>` : ""}
            <details class="panel"><summary class="panel-head" style="cursor:pointer;list-style:none"><div><h3>细粒度单校/模板附加授权（特殊加赠用）</h3></div><span class="tiny muted2">点击展开</span></summary>
              <form id="diyGrantForm" data-id="${a(e.id)}" class="panel-body">
                <label class="small" style="display:flex;gap:8px;align-items:center;font-weight:800"><input type="checkbox" name="all" ${e.grants?.all ? "checked" : ""}> 单独开放全库院校与高阶功能（grants.all）</label>
                <div class="form-section">单独加赠院校要求权限</div>
                <div class="diy-grants">${l.map(t => {
                  const s = ea.cfg.freeSchools.includes(t.id);
                  return `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="schools" value="${a(t.id)}" ${s || (e.grants?.schools || []).includes(t.id) ? "checked" : ""} ${s ? "disabled" : ""}> ${a(t.abbr || t.en)}${u_sch.has(t.id) ? ' <span class="pill warn">申请</span>' : ""}</label>`;
                }).join("")}</div>
                <div class="form-section">单独加赠任务模板</div>
                <div class="diy-grants">${Ys.map(t => {
                  const s = ea.cfg.freeTemplates.includes(t.id);
                  return `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="templates" value="${a(t.id)}" ${s || (e.grants?.templates || []).includes(t.id) ? "checked" : ""} ${s ? "disabled" : ""}> ${a(t.title)}${m_tpl.has(t.id) ? ' <span class="pill warn">申请</span>' : ""}</label>`;
                }).join("")}</div>
                <label class="small mt8" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="report" ${e.grants?.report ? "checked" : ""}> 单独开放无水印报告</label>
                <label class="small mt8" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="clearReq" ${o.length ? "checked" : ""}> 保存后将待处理请求标为已办结</label>
                <div class="mt16"><button class="btn sm primary" type="submit">保存附加授权</button></div>
              </form>
            </details>
          </div>
          <div class="stack">
            <section class="panel"><div class="panel-head"><div><h3>${I("user")} 线索联系方式与申请画像</h3></div></div><div class="panel-body">${[["注册手机号", e.phone], ["学生微信号", e.wechat || "未填写"], ["已加顾问微信", e.wechatAdded ? "✓ 学生已确认添加" : "暂未标记"], ["当前年级 / 阶段", e.grade], ["目前学校 / 专业", e.currentSchool], ["意向国家", e.countries], ["语言成绩", e.lang], ["重点关注需求", e.budgetNote], ["任务进度", `${n.filter(t => "done" === t.status).length} / ${n.length} 已完成`], ["已解锁院校", `${ua.openSchools(e).length} / ${s.allSchools ? "全库" : s.schoolQuota} 所`]].map(([t, e]) => `<div class="diy-kv"><span>${t}</span><b>${a(e || "—")}</b></div>`).join("")}</div></section>
            <section class="panel"><div class="panel-head"><div><h3>${I("book")} 学生的目标院校（${d.length}）</h3></div></div><div class="list">${d.map(t => `<div class="item"><div class="mark">${I("flag")}</div><div class="main"><div class="title">${a(t.name)} <span class="tiny muted2">${a(t.program || "")}</span></div><div class="meta">${Js[t.stage || 0]} · 截止 ${p(t.deadline)} · ${ua.school(e, t.schoolId) ? "名校库" : "自主添加"}</div></div></div>`).join("") || Me("还没有添加院校")}</div></section>
          </div>
        </div>`;
      }(e.a) : function () {
        const t = ea.d.accounts,
          e = Ra,
          s = t.filter(t => pa(t).length || "booked" === diyEnt(t).voucherState?.status).length,
          i = t.filter(t => "free" !== diyEnt(t).plan || t.grants?.all).length,
          d = t.filter(t => "booked" === diyEnt(t).voucherState?.status).length,
          w_wx = t.filter(t => t.wechat || t.wechatAdded).length;
        let n = t.filter(t => "pending" === e.tab ? pa(t).length || "booked" === diyEnt(t).voucherState?.status : "paid" === e.tab ? "free" !== diyEnt(t).plan || t.grants?.all : "wx" === e.tab ? !!(t.wechat || t.wechatAdded) : "expired" === e.tab ? diyEnt(t).readOnly : "off" === e.tab ? !t.active : !0);
        e.q && (n = n.filter(t => (t.name + t.phone + (t.wechat || "")).includes(e.q))), n.sort((t, e) => (pa(e).length + ("booked" === diyEnt(e).voucherState?.status ? 2 : 0)) - (pa(t).length + ("booked" === diyEnt(t).voucherState?.status ? 2 : 0)) || String(e.createdAt).localeCompare(String(t.createdAt)));
        const o = (t, s) => `<button class="btn sm ${e.tab === t ? "primary" : ""}" data-act="diy-filter" data-tab="${t}">${s}</button>`;
        return `<div class="page-head"><div><h2>DIY 学员与线索管理<em>Leads &amp; Members</em></h2><p>集中跟进注册学员手机/微信线索、365 天会员开通、尊享护航版导师把关预约与转入全程申请服务</p></div><div class="page-actions"><button class="btn primary" data-act="go" data-href="#/diy-settings">${I("award")} 兑换码与全局设置</button></div></div>
        <div class="grid stats">${Je("注册总人数", t.length, `已留微信/加顾问 ${w_wx} 人`)}${Je("待跟进请求 / 约券", s, d ? `含 ${d} 位预约资深导师把关` : "学生提交了开通或咨询请求", { cls: s ? "warn" : "" })}${Je("付费会员数", i, "启航版 / 联申进阶版 / 尊享护航版")}${Je("已转全程服务", t.filter(t => t.convertedTo || t.converted_to).length, "档案完整同步学员")}</div>
        <section class="panel"><div class="panel-head" style="flex-wrap:wrap"><div class="row" style="gap:6px;flex-wrap:wrap">${o("pending", `待跟进 ${s}`)}${o("wx", `已留微信 ${w_wx}`)}${o("all", `全部 ${t.length}`)}${o("paid", `付费会员 ${i}`)}${o("expired", "已到期只读")}${o("off", "已停用/已转正")}</div><input class="input" style="max-width:250px" placeholder="搜姓名 / 手机号 / 微信号，回车" data-act="diy-search" value="${a(e.q)}"></div>
          <div class="table-wrap"><table><thead><tr><th>学员 / 手机与微信</th><th>专业方向 / 年级</th><th>院校数</th><th>会员方案</th><th>关注需求 / 待办请求</th><th>最近登录</th><th></th></tr></thead><tbody>${n.map(t => {
            const e = diyEnt(t),
              s = diyPlanMeta(e),
              i = pa(t);
            return `<tr class="click" data-act="go" data-href="#/diy-student/${a(t.id)}"><td><div class="td-main">${a(t.name)} ${t.wechatAdded ? '<span class="pill ok">✓ 已加微信</span>' : ""} ${t.convertedTo || t.converted_to ? '<span class="pill ok">已转全程</span>' : t.active ? "" : '<span class="pill plain">停用</span>'}</div><div class="td-sub">${a(t.phone)}${t.wechat ? " · 微信 " + a(t.wechat) : ""}</div></td><td class="small">${a(ot(t.majorId))} · ${a(wa(t.level))}<br><span class="td-sub">${a([t.season, t.grade].filter(Boolean).join(" · "))}</span></td><td>${ea.of("apps", t.id).length}</td><td class="small"><span class="diy-badge ${s.cls}">${a(s.short)}</span><div class="td-sub">${e.expiresAt ? `至 ${p(e.expiresAt)}` : `已解锁 ${ua.openSchools(t).length}/${e.schoolQuota} 校`}</div></td><td>${"booked" === e.voucherState?.status ? '<span class="pill warn">已约导师把关</span> ' : ""}${i.length ? `<span class="pill warn">${i.length} 条请求</span> ` : ""}${t.budgetNote ? `<div class="tiny muted2">${a(String(t.budgetNote).slice(0, 28))}</div>` : !i.length && "booked" !== e.voucherState?.status ? '<span class="muted2">—</span>' : ""}</td><td class="small">${p(t.lastLogin)}</td><td><button class="btn sm" data-act="go" data-href="#/diy-student/${a(t.id)}">跟进 ${I("arrow")}</button></td></tr>`;
          }).join("") || `<tr><td colspan="7">${Me("没有符合筛选条件的学员")}</td></tr>`}</tbody></table></div></section>`;
      }();
    } catch (t) {
      console.error(t), i.innerHTML = `<div class="notice err">${I("alert")}<div><strong>页面加载异常</strong>${a(t.message)}</div></div>`;
    }
    const d = "diy-settings" === e.name ? "diy-settings" : "diy-students";
    document.querySelectorAll(".nav-btn").forEach(t => t.classList.toggle("active", t.dataset.href === "#/" + d));
    const n = document.querySelector(".crumbs");
    if (n && "diy-student" === e.name) {
      const t = ea.acct(e.a);
      n.innerHTML = `<button data-act="go" data-href="#/diy-students">DIY 学员</button><span class="cur">${a(t?.name || "")}</span>`;
    }
  }, t) {
    if (Zs) {
      st.load = () => ia();
      st.refresh = () => { !document.getElementById("modal")?.innerHTML && ia(); };
      Vs(), ia();
    }
  } else {
    ea.load(), va.restore();
    const t = se.login.bind(se);
    se.login = e => {
      va.logout(), t(e);
    }, Vs();
  }

  /* FQ-AI 同构桥接：内部员工/正式学生走原有 st/bt/ce/ae；DIY 学员自动映射至 ea 同构表并遵守只读边界 */
  const diyModeOn = () => Zs || (!t && !!va.acct),
    diyTblMap = { applications: "apps", documents: "docs", materials: "mats" },
    diyToTbl = t => diyTblMap[t] || t,
    diyNormRow = (t, e) => {
      if (!e) return null;
      const s = Object.assign({}, e);
      s.acct && (s.studentId ||= s.acct);
      if ("tasks" === t) {
        s.applicationId = s.applicationId ?? (s.appId || null);
        s.appId = s.appId ?? (s.applicationId || "");
        s.dueDate = s.dueDate ?? (s.due || "");
        s.due = s.due ?? (s.dueDate || "");
      }
      if ("apps" === t || "applications" === t) s.schoolName ||= s.name || "";
      return s;
    },
    aiAe = () => {
      if (!diyModeOn()) return ae();
      const t = ha();
      return t ? { id: t.id, name: t.name, role: "diy", studentId: t.id, active: !0, mustChange: !!t.mustChange } : null;
    },
    aiSt = new Proxy(st, {
      get(t, e) {
        if (!diyModeOn()) {
          const s = t[e];
          return "function" == typeof s ? s.bind(t) : s;
        }
        const s = ha();
        if (!s || !ea.d) return "all" === e || "where" === e ? () => [] : "get" === e ? () => null : t[e];
        if ("get" === e) return (t, e) => {
          if ("users" === t) return e === s.id ? aiAe() : null;
          if ("students" === t) return e === s.id ? aiBt.student(s.id) : null;
          const a = diyToTbl(t);
          return diyNormRow(a, ea.of(a, s.id).find(t => t.id === e) || null);
        };
        if ("all" === e) return t => {
          if ("users" === t) return [aiAe()];
          if ("students" === t) return [aiBt.student(s.id)];
          const e = diyToTbl(t);
          return ea.of(e, s.id).map(t => diyNormRow(e, t));
        };
        if ("where" === e) return (t, e) => aiSt.all(t).filter(e);
        if ("put" === e) return (t, e) => {
          diyAssertWritable(s);
          const a = diyToTbl(t),
            i = Object.assign({}, e, { acct: s.id });
          if ("tasks" === a) {
            i.appId = i.applicationId ?? i.appId ?? "";
            i.applicationId = i.applicationId ?? (i.appId || null);
            i.due = i.dueDate ?? i.due ?? "";
            i.dueDate = i.dueDate ?? i.due ?? "";
            i.src ||= i.ai ? "智能建议采纳" : "自主添加";
            i.semanticKey ||= diyTaskSemanticKey(s.id, i, s);
          }
          if ("apps" === a) i.name ||= i.schoolName || "";
          return diyNormRow(a, ea.put(a, i));
        };
        if ("patch" === e) return (t, e, a) => {
          diyAssertWritable(s);
          const i = diyToTbl(t),
            d = ea.of(i, s.id).find(t => t.id === e);
          if (!d) throw new Error("记录不存在");
          const n = Object.assign({}, d, a);
          if ("tasks" === i) {
            if ("applicationId" in a) n.appId = a.applicationId || "";
            else if ("appId" in a) n.applicationId = a.appId || null;
            if ("dueDate" in a) n.due = a.dueDate || "";
            else if ("due" in a) n.dueDate = a.due || "";
          }
          return diyNormRow(i, ea.put(i, n));
        };
        if ("remove" === e) return (t, e) => {
          diyAssertWritable(s);
          const a = diyToTbl(t);
          if ("tasks" === a) return diyCleanTaskRefs(s.id, new Set([e])), void ea.remove("tasks", e);
          if ("docs" === a) return void diyDeleteDocClean(s.id, e);
          if ("rounds" === a) return void diyDeleteRoundClean(s.id, e);
          if ("apps" === a) return void diyDeleteAppClean(s.id, e);
          ea.remove(a, e);
        };
        const a = t[e];
        return "function" == typeof a ? a.bind(t) : a;
      }
    }),
    aiBt = new Proxy(bt, {
      get(t, e) {
        if (!diyModeOn()) {
          const s = t[e];
          return "function" == typeof s ? s.bind(t) : s;
        }
        const s = ha();
        if ("student" === e) return t => s && (!t || t === s.id) ? { id: s.id, name: s.name, level: s.level, majorId: s.majorId, season: s.season, currentSchool: s.currentSchool, status: "active" } : null;
        if ("app" === e) return t => aiSt.get("applications", t);
        if ("sub" === e) return t => aiSt.get("submissions", t);
        if ("doc" === e) return t => aiSt.get("documents", t);
        if ("user" === e) return t => s && t === s.id ? aiAe() : null;
        if ("versionsOf" === e) return t => {
          const e = aiSt.where("versions", e => e.documentId === t).sort((t, e) => (e.no || 0) - (t.no || 0));
          if (e.length) return e;
          const s = aiSt.get("documents", t);
          return s && s.text ? [{ id: "v0-" + t, documentId: t, no: 1, kind: "text", text: s.text, words: w(s.text) }] : [];
        };
        const a = t[e];
        return "function" == typeof a ? a.bind(t) : a;
      }
    }),
    aiCe = new Proxy(ce, {
      get(t, e) {
        if (!diyModeOn()) {
          const s = t[e];
          return "function" == typeof s ? s.bind(t) : s;
        }
        const s = ha();
        if ("students" === e) return () => s ? [aiBt.student(s.id)] : [];
        if ("manage" === e || "seeStudent" === e) return t => !!s && t === s.id && ("seeStudent" === e || !diyEnt(s).readOnly);
        if ("taskEdit" === e) return t => !!s && !diyEnt(s).readOnly && (t?.acct === s.id || t?.studentId === s.id);
        const a = t[e];
        return "function" == typeof a ? a.bind(t) : a;
      }
    }),
    aiFt = t => diyModeOn() ? (t ? dt(t.schoolId)?.abbr || t.name || t.schoolName || "" : "") : ft(t),
    aiIt = t => diyModeOn() ? (t ? C[t.platform]?.label || t.name || t.platform || "申请通道" : "申请通道") : It(t),
    ai$t = t => diyModeOn() ? (ha() && (!t || t === ha().id) ? ha().name : String(t || "")) : $t(t);
  try { Object.defineProperty(window, "FQAPP", { value: Object.freeze({ st: aiSt, bt: aiBt, ce: aiCe, se, ae: aiAe, de, ne, oe, Vs, Ae, Jt, Kt, Zt, ft: aiFt, yt, It: aiIt, $t: ai$t, it, dt, ot, wa, X, q, O, F, C, V, c, l, p, u, w, x, mk: i, now: d, server: t }), configurable: false }); } catch (_) {}
}();
