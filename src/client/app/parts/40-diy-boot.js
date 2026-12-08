  const Sa = {
    school: {
      tag: "院校要求库 · 需开通",
      title: "开通这所院校的申请要求",
      points: ["提交系统、截止日期与曲目 / 作品要求自动带入", "一键生成该校全部任务和时间节点", "自动对比你的语言成绩与学校要求"]
    },
    library: {
      tag: "院校要求库 · 需开通",
      title: "音乐院校申请要求库",
      points: ["每所学校、每个专业的提交系统、截止日期与曲目要求", "选校后一键生成全套任务", "自动核对语言成绩与学校要求"]
    },
    template: {
      tag: "任务模板 · 需开通",
      title: "全套申请任务模板",
      points: ["覆盖材料、文书、录像、提交、面试、录取各环节", "按截止日期自动推算每项任务的时间", "一键套用到任意院校"]
    },
    report: {
      tag: "进度报告 · 需开通",
      title: "一键生成申请进度报告",
      points: ["汇总每所院校的阶段、下一步和截止日期", "自动列出需要注意的风险", "可导出 PDF 发给家长"]
    },
    service: {
      tag: "枫琴申请服务",
      title: () => ea.cfg.serviceTitle,
      points: ["专属申请顾问：选校定位、全程进度跟进", "文书老师逐稿修改，审核定稿", "曲目、录像与面试指导"]
    }
  };
  function ja(t) {
    return t.map(t => `<span class="diy-ph" style="width:${t}px"></span>`).join(" ");
  }
  function Aa(t) {
    const e = [96, 128, 84, 140, 110, 72, 122, 90, 136, 100, 80, 118];
    return Array.from({
      length: t
    }, (t, s) => `<button type="button" class="locked" tabindex="-1">${ja([e[s % e.length]])}</button>`).join("");
  }
  function qa(t) {
    const e = ha();
    return "report" === t ? `<div style="background:#fff;border-radius:12px;padding:14px"><div class="tiny" style="color:var(--focus);font-weight:800;letter-spacing:.1em">申请进度报告</div><div style="font-weight:800;color:var(--accent);margin-top:4px">${a(e.name)} · ${a(e.season || "")}</div><div class="grid stats mt16" style="grid-template-columns:repeat(4,minmax(0,1fr))">${Je("院校", ea.of("apps", e.id).length, "")}${Je("任务", ea.of("tasks", e.id).length, "")}${Je("截止", "—", "")}${Je("注意", ga(e).filter(t => "info" !== t.level).length, "")}</div><div class="diy-blur mt16" style="line-height:2">${ja([120, 70, 150])}<br>${ja([100, 90, 130])}<br>${ja([140, 60, 110])}</div></div>` : "template" === t ? `<div class="diy-tpl diy-blur">${Aa(10)}</div>` : "service" === t ? `<div class="stack tight small"><div class="item" style="background:#fff;border-radius:10px"><div class="mark">${I("user")}</div><div class="main"><div class="title">专属顾问</div><div class="meta">每所学校的进度与沟通由顾问跟进</div></div></div><div class="item" style="background:#fff;border-radius:10px"><div class="mark">${I("file")}</div><div class="main"><div class="title">文书协作</div><div class="meta">文书老师撰写 → 顾问审核 → 主管定稿 → 你确认</div></div></div><div class="item" style="background:#fff;border-radius:10px"><div class="mark">${I("music")}</div><div class="main"><div class="title">曲目与录像指导</div><div class="meta">专业老师审核每一版录像</div></div></div></div><button type="button" class="diy-shot" data-act="diy-shot" aria-label="查看大图" style="box-shadow:none;border:1px solid var(--line)"><img src="${s}" alt="枫琴顾问端的学生申请总览"></button>` : `<div style="background:#fff;border-radius:12px;padding:12px 14px"><b style="color:var(--accent)">院校要求 · ${a(ot(e.majorId))} · ${a(wa(e.level))}</b><div class="grid mt16" style="grid-template-columns:1fr 1fr;gap:8px">${["提交系统", "截止日期", "预录像 / 作品", "语言要求"].map(t => `<div style="background:#F7F5F9;border-radius:8px;padding:8px" class="small">${t}<br><span class="diy-blur" style="display:inline-block;margin-top:4px">${ja([90, 40])}</span></div>`).join("")}</div><div class="tiny muted2 mt16">要求带入后，可按截止日期生成该校全部任务，并核对你的语言成绩</div></div>`;
  }
  function Oa(e, s = "") {
    const n = ha(),
      o = Sa[e] || Sa.library,
      l = "function" == typeof o.title ? o.title() : o.title,
      r = "school" === e && s ? dt(s)?.en || "" : "template" === e && s && Ys.find(t => t.id === s)?.title || "";
    Oe({
      title: r ? `「${r}」需要开通` : l,
      sub: o.tag,
      wide: !0,
      cancelLabel: "稍后再说",
      submitLabel: "service" === e ? "我已添加顾问，请联系我" : "我已添加顾问，申请开通",
      body: `<div class="diy-modal-grid"><div class="l">${qa(e)}</div>\n      <div class="r"><h3 style="margin:0 0 6px;color:var(--accent)">${a(l)}</h3>${o.points.map(t => `<div class="diy-check"><b>✓</b><span>${a(t)}</span></div>`).join("")}\n      <div class="row mt16" style="gap:12px;align-items:center;border:1px solid var(--line);border-radius:12px;padding:12px">${ba("lg")}<div class="small" style="line-height:1.7"><b>扫码添加枫琴顾问</b><br>发送你的账号 ${a(n.phone.slice(0, 3) + "****" + n.phone.slice(-4))}，顾问确认后由主管为你开通</div></div></div></div>`,
      onSubmit: () => {
        t ? ge.call("POST", "/diy/request", {
          kind: e,
          ref: s
        }).then(t => {
          n.requests = t.requests, Ae("已提交，枫琴会尽快与你联系"), Vs();
        }).catch(t => Ae(t.message, {
          error: !0
        })) : (n.requests ||= [], n.requests.some(t => !t.done && t.kind === e && t.ref === s) || n.requests.push({
          id: i("req"),
          kind: e,
          ref: s,
          at: d(),
          done: !1
        }), ea.save(), Ae("已提交，枫琴会尽快与你联系"), Vs());
      }
    });
  }
  function diyAssertWritable(t) {
    if (!t) throw new Error("请先登录");
    if (diyEnt(t).readOnly) throw new Error("会员已到期，当前为只读保护模式；请先导出备份或续费恢复编辑权限");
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
    const i = ca(),
      d = diyEnt(t),
      n = e?.schoolId || s || "",
      o = !d.readOnly && !d.allSchools && d.unlockedSchoolIds.length < d.schoolQuota,
      l = e => ua.school(t, e.id)
        ? `<label class="diy-pick ${n === e.id ? "sel" : ""}"><input type="radio" name="schoolId" value="${a(e.id)}" ${n === e.id ? "checked" : ""}><span class="abbr">${a(e.abbr || "")}</span><span style="flex:1"><b>${a(e.en)}</b><br><span class="tiny muted2">${a(e.zh)} · ${a(e.country || "")}</span></span><span class="pill ok">已解锁</span></label>`
        : `<button type="button" class="diy-pick locked" data-act="${o ? "diy-unlock-school" : "diy-lock"}" ${o ? `data-school="${a(e.id)}"` : `data-feature="school" data-ref="${a(e.id)}"`}><span class="abbr">${a(e.abbr || "")}</span><span style="flex:1"><b>${a(e.en)}</b><br><span class="tiny">${a(e.zh)} · ${a(e.country || "")}</span></span>${o ? `<span class="pill info plain">点此免费解锁（剩 ${d.schoolQuota - d.unlockedSchoolIds.length}）</span>` : Qs()}</button>`;
    return e ? `<div class="form-grid">${Le("name", "院校名称", e.name, "text", {
      required: !0
    })}${Le("program", "项目 / 专业名称", e.program)}${Le("level", "申请层次", e.level || t.level, "select", {
      options: us
    })}${Le("majorId", "专业方向", e.majorId || t.majorId, "select", {
      options: cs()
    })}${Le("system", "主提交平台（也可在概览拆分多平台）", e.system)}${Le("deadline", "主截止日期", e.deadline, "date")}${Le("note", "申请备注", e.note, "textarea", {
      full: !0
    })}</div>` : `<div class="tiny muted2" style="font-weight:800">从音乐院校库选择（已解锁 ${ua.openSchools(t).length} 所${d.allSchools ? "" : ` / 免费可自选解锁 ${d.schoolQuota} 所`}）</div>
    <div style="max-height:300px;overflow:auto;padding-right:4px">${i.filter(e => ua.school(t, e.id)).map(l).join("")}${i.filter(e => !ua.school(t, e.id)).map(l).join("")}</div>
    <label class="diy-pick"><input type="radio" name="schoolId" value="" ${n ? "" : "checked"}><span class="abbr" style="background:#A89FB5">＋</span><span style="flex:1"><b>手动添加库外 / 其他音乐院校</b><br><span class="tiny muted2">自由登记双平台截止、官网要求链接与原文摘录，不套死板限制</span></span></label>
    <div class="form-grid mt16">${Le("name", "手动添加时：院校名称", "", "text", {
      placeholder: "如 Peabody Institute / Hochschule für Musik"
    })}${Le("program", "项目 / 专业", ot(t.majorId))}${Le("gen", "若为已解锁院校且有参考截止日，自动补充首套准备任务", !0, "check", {
      full: !0
    })}</div>`;
  }
  function diyCandidateTasks(t, e, s = null) {
    const a = s ? fa(t, e).filter(t => s.has(t.id)) : fa(t, e),
      i = diyPrimaryDeadline(t, e).date || e.deadline || c(l(), 75),
      d = new Set(diyAppTasks(t, e.id).map(t => (t.title || "").trim())),
      n = new Set(a.map(t => t.cat)),
      o = [];
    const push = (t, e, s) => {
      d.has(t) || o.some(e => e.title === t) || o.push({ title: t, due: c(i, e), category: s });
    };
    if (a.length) {
      n.has("english") && push("核对语言分档要求并规划达标/送分时间", -60, "requirements");
      n.has("academic") && push("开具中英文成绩单与在读/学位证明", -40, "materials");
      if (n.has("audition")) {
        push("敲定本校预审与终审曲目单（核对时期与背谱规定）", -45, "audition");
        push("预约场地并完成预审录像录制与剪辑检查", -18, "audition");
      }
      n.has("portfolio") && push("整理作品集乐谱/录音与创作说明（Artist Statement）", -24, "materials");
      push("联系推荐人确认本校推荐信投递通道", -30, "materials");
      push("完成本校个人陈述 / 补充文书定稿", -20, "materials");
      for (const p_part of diyPartsOf(t, e)) p_part.label && "主申请" !== p_part.label && push(`核对并提交「${p_part.label}（${p_part.platformName}）」`, -7, "submission");
      push("逐项复核申请表、缴费回执并完成正式提交", -5, "submission");
    } else {
      for (const e of Ys.filter(e => ua.template(t, e.id))) push(e.title, Number(e.offset) || -14, "other");
      push("对照学校官网核实本季截止日期与曲目细节", -35, "requirements");
      push("复核申请材料并完成正式提交", -5, "submission");
    }
    return o;
  }
  function diyOpenTaskPreviewModal(t, e, s = null) {
    const i = diyCandidateTasks(t, e, s);
    if (!i.length) return void Ae("当前院校的常规任务已全部存在，无需重复生成");
    Oe({
      title: `预览并勾选要生成的任务 · ${e.name}`,
      sub: "已自动过滤本校同名已有任务；可自由取消不适用的条目或调整截止日期",
      wide: !0,
      submitLabel: "生成勾选的任务",
      body: `<div class="stack tight">${i.map((t, e) => `<label class="card row" style="padding:9px 12px;gap:10px;align-items:center"><input type="checkbox" name="pick_${e}" checked><div style="flex:1;min-width:0"><b class="small">${a(t.title)}</b><div class="tiny muted2">建议类别：${a(O[t.category] || "准备事项")}</div></div><input class="input" type="date" name="due_${e}" value="${a(t.due)}" style="max-width:155px"></label>`).join("")}</div>`,
      onSubmit: s => {
        diyAssertWritable(t);
        let a = 0;
        i.forEach((i, d) => {
          const n = document.querySelector(`#modalForm [name="pick_${d}"]`);
          if (n && n.checked) {
            const n = s[`due_${d}`] || i.due;
            ea.put("tasks", {
              acct: t.id,
              appId: e.id,
              applicationId: e.id,
              title: i.title,
              due: n,
              dueDate: n,
              category: i.category,
              status: "todo",
              src: "院校要求核对生成"
            }), a++;
          }
        }), Ae(a ? `已补充 ${a} 项任务` : "未勾选新增任务"), Vs();
      }
    });
  }
  function Da(t, e) {
    const s = diyPrimaryDeadline(t, e).date || e.deadline;
    if (!s) return 0;
    const a = diyCandidateTasks(t, e);
    let i = 0;
    for (const s of a) ea.put("tasks", {
      acct: t.id,
      appId: e.id,
      applicationId: e.id,
      title: s.title,
      due: s.due,
      dueDate: s.due,
      category: s.category,
      status: "todo",
      src: "院校要求生成"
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
    e ? e.click() : Ae("AI 助手正在初始化，请稍候再试");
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
      t ? sa.finally(() => ge.call("POST", "/diy/logout").finally(() => {
        location.href = "/login";
      })) : (va.logout(), location.hash = "#/home", Vs());
    },
    "diy-unlock-school"(e) {
      const s = ha(),
        i = e.dataset.school,
        d = dt(i),
        n = diyEnt(s);
      if (!s || !i || !d) return;
      try { diyAssertWritable(s); } catch (t) { return void Ae(t.message, { error: !0 }); }
      if (ua.school(s, i)) return void Rs(e.dataset.app ? `#/app/${e.dataset.app}/requirements` : `#/library/${i}`);
      const o = n.unlockedSchoolIds.length;
      if (!n.allSchools && o >= n.schoolQuota) return Ae(`免费版 ${n.schoolQuota} 所详查额度已用完，请升级启航版 ¥599 解锁整库`, { error: !0 }), void Rs("#/membership");
      De(`确认使用 1 个免费名额永久解锁「${a(d.en)}（${a(d.zh || "")}）」？（解锁后占用 1 / ${n.schoolQuota} 额度，永久可读，不支持退回更换）`, () => {
        if (Zs) {
          ge.call("POST", "/diy/reqdb/unlock", { schoolId: i }).then(t => {
            s.grants ||= { schools: [], templates: [], report: !1, all: !1 };
            s.grants.unlocked_school_ids = t.unlockedSchoolIds || f([...(s.grants.unlocked_school_ids || []), i]);
            delete s.entitlements;
            const a = (ea.reqdb?.schools || []).find(t => t.id === i);
            a && (a.open = !0);
            if (Array.isArray(t.records)) {
              ea.reqdb.records = (ea.reqdb.records || []).filter(t => t.school !== i).concat(t.records);
              st.reqdb = ea.reqdb;
              diyLoadedSchools.add(i);
            }
            Ce(), Ae(`已永久解锁 ${d.en}`), e.dataset.app ? Rs(`#/app/${e.dataset.app}/requirements`) : Vs(), window.FQAI?.refresh?.();
          }).catch(t => Ae(t.message, { error: !0 }));
        } else {
          s.grants ||= { schools: [], templates: [], report: !1, all: !1 };
          s.grants.unlocked_school_ids = f([...(s.grants.unlocked_school_ids || []), i]);
          delete s.entitlements;
          ea.save(), Ce(), Ae(`已永久解锁 ${d.en}`), e.dataset.app ? Rs(`#/app/${e.dataset.app}/requirements`) : Vs();
        }
      }, { yes: "确认永久解锁" });
    },
    "diy-app-new"(t) {
      const e = ha(),
        s = diyEnt(e);
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      if (ea.of("apps", e.id).length >= s.appLimit) return Ae(`当前档位最多添加 ${s.appLimit} 所目标院校，升级启航版 ¥599+ 可扩展至 30 所`, { error: !0 }), void Rs("#/membership");
      Oe({
        title: "添加目标院校",
        sub: `当前已建 ${ea.of("apps", e.id).length} / ${s.appLimit} 所 · 可从音乐院校库选择或自由手动添加`,
        wide: !0,
        body: Ca(e, null, t.dataset.school),
        submitLabel: "添加院校",
        onSubmit: t => {
          diyAssertWritable(e);
          if (ea.of("apps", e.id).length >= diyEnt(e).appLimit) throw new Error(`已达当前档位院校上限（${diyEnt(e).appLimit} 所）`);
          const s = t.schoolId ? dt(t.schoolId) : null;
          if (s && !ua.school(e, s.id)) throw new Error("请先解锁该院校要求库，或改用下方手动添加");
          if (!s && !t.name) throw new Error("请选择院校，或填写手动添加的院校名称");
          const a = s && (mt({
              schoolId: s.id,
              level: e.level,
              majorId: e.majorId
            })[0] || {}).d || "",
            d_sys = s && s.system || "",
            n = /ucas\s*conserv/i.test(d_sys) ? "ucas_conservatoires" : /ucas/i.test(d_sys) ? "ucas_ug" : /common\s*app/i.test(d_sys) ? "common_app" : "school_portal",
            o = d_sys || a ? (() => {
              let t = C[n]?.shared ? ea.of("submissions", e.id).find(t => t.platform === n) : null;
              return t || (t = ea.put("submissions", {
                acct: e.id,
                platform: n,
                name: C[n]?.shared ? C[n].label : d_sys || (s ? s.en : "主申请系统"),
                status: "not_started"
              })), [{
                id: i("prt"),
                label: "主申请",
                submissionId: t.id,
                platformName: C[n]?.shared ? C[n].label : d_sys || "学校自有系统",
                deadline: { date: a, verified: !1, note: "" }
              }];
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
              stage: 0,
              parts: o,
              reqConfirmed: null
            }),
            r = s && t.gen ? Da(e, l) : 0;
          Ae(`已添加 ${l.name}` + (r ? `，已生成 ${r} 项初始任务` : "")), Rs("#/app/" + l.id);
        }
      });
    },
    "diy-app-edit"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      Oe({
        title: "编辑申请信息",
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
          if (Array.isArray(s.parts) && s.parts.length && t.deadline && !s.parts[0].deadline?.date) s.parts[0].deadline = { date: t.deadline, verified: !1, note: "" };
          ea.put("apps", s), Vs();
        }
      });
    },
    "diy-app-del"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      De(`删除 ${a(s.name)} 及其关联任务与考试轮次？`, () => {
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
      s.stage = Number(t.dataset.i), ea.put("apps", s), Vs();
    },
    "diy-part-new"(t) {
      const e = ha(),
        s = ea.d.apps.find(s => s.id === t.dataset.id && s.acct === e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      const d = diyPartsOf(e, s);
      if (d.length >= 1 && !diyEnt(e).multiSubmission) return Ae("一校多平台拆分提交（如 UCAS + Acceptd 独立截止）为启航版 ¥599+ 权益", { error: !0 }), void Rs("#/membership");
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
        s.parts = [{ id: i("prt"), label: "主申请", submissionId: a.id, platformName: s.system || "学校申请系统", deadline: { date: t.dataset.date, verified: !0, note: "采用自院校库" } }];
      } else {
        const e = s.parts.find(e => e.id === t.dataset.part) || s.parts[0];
        e.deadline = { date: t.dataset.date, verified: !0, note: e.deadline?.note || "" };
      }
      diySyncPrimaryAppFields(e, s), ea.put("apps", s), Ae(`已采用截止日期 ${p(t.dataset.date)} 并标为已核实`), Vs();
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
      ea.put("apps", s), Vs(), diyOpenTaskPreviewModal(e, s, new Set(i));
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
        body: `<div class="form-grid">${Le("outcomeType", "录取结果", s.outcome?.type || "pending", "select", { options: Object.entries(B).map(([t, e]) => [t, e[0]]) })}${Le("outcomeDate", "公布日期", s.outcome?.date || "", "date")}${Le("conditions", "录取条件 / 奖学金备注", s.outcome?.conditions || "", "text", { full: !0, placeholder: "如：需在 7 月前补交 IELTS 6.5；或获学费减免 $15,000" })}${Le("decisionType", "我的最终决定", s.decision?.type || "pending", "select", { options: Object.entries(P).map(([t, e]) => [t, e[0]]) })}${Le("decisionDate", "确认决定日期", s.decision?.date || "", "date")}</div>`,
        onSubmit: t => {
          diyAssertWritable(e);
          s.outcome = { type: t.outcomeType, date: t.outcomeDate, conditions: t.conditions };
          s.decision = { type: t.decisionType, date: t.decisionDate };
          if ("pending" !== t.decisionType) s.stage = 5;
          else if ("pending" !== t.outcomeType && (s.stage || 0) < 4) s.stage = 4;
          ea.put("apps", s), Ae("已更新录取结果"), Vs();
        }
      });
    },
    "diy-act-new"(t) {
      const e = ha(),
        s = t.dataset.app || "";
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      Oe({
        title: "记录申请进展备忘",
        body: `<div class="form-grid">${Le("text", "进展内容（最多 300 字）", "", "textarea", { required: !0, full: !0, rows: 4, placeholder: "如：已发邮件向教授确认预审曲目是否可用拉威尔奏鸣曲单乐章…" })}</div>`,
        onSubmit: t => {
          diyAssertWritable(e);
          ea.put("activity", { acct: e.id, applicationId: s, text: String(t.text || "").slice(0, 300), at: d() }), Vs();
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
      if (!diyEnt(e).hasRecommenders) return void Rs("#/membership");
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
      a.elements.title.value = s.title;
      const i = a.elements.appId.value,
        d = ea.d.apps.find(t => t.id === i),
        n = d ? diyPrimaryDeadline(e, d).date || d.deadline : "";
      n && !a.elements.due.value && (a.elements.due.value = c(n, s.offset));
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
        title: `版本历史 · ${s.title}`,
        sub: i.length ? `共保存 ${i.length} 个历史版本快照；可随时对比或一键回滚` : "每次保存文书修改时会自动记录版本快照",
        wide: !0,
        cancelLabel: "关闭",
        body: i.length ? `<div class="stack tight">${i.map(t => `<div class="card"><div class="row between"><div><b>V${a(t.no || 1)}</b> · <span class="small muted">${a(t.words || w(t.text || ""))} 词 · ${m(t.updatedAt || t.createdAt)}</span>${t.note ? ` · <span class="tag">${a(t.note)}</span>` : ""}</div>${d ? `<button type="button" class="btn sm" data-act="diy-doc-rollback" data-doc="${a(s.id)}" data-ver="${a(t.id)}">还原为此版本</button>` : ""}</div>${t.text ? `<pre class="small mt8" style="max-height:140px;overflow:auto;white-space:pre-wrap;background:#F8F6FB;padding:8px;border-radius:8px;margin-bottom:0">${a(t.text)}</pre>` : ""}${S(t.link) ? `<div class="mt8"><a href="${a(S(t.link))}" target="_blank" rel="noopener">该版外链 ${I("external")}</a></div>` : ""}</div>`).join("")}</div>` : Me("暂无历史版本快照", "在进阶版 ¥899+ 中保存文书正文后将自动生成 V1、V2 快照")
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
        n = ea.put("versions", { acct: e.id, documentId: s.id, no: d, kind: "text", text: a.text || "", words: w(a.text || ""), link: S(a.link || ""), note: `回滚自 V${a.no || 1}` });
      s.text = a.text || "", s.currentVersionId = n.id, ea.put("docs", s), Ce(), Ae(`已回滚至 V${a.no || 1}（保存为新快照 V${d}）`), Vs();
    },
    "diy-doc-derive"(t) {
      const e = ha(),
        s = ea.d.docs.find(s => s.id === t.dataset.id && s.acct === e.id),
        a = ea.of("apps", e.id);
      if (!s) return;
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      if (!diyEnt(e).hasEssayVersions) return void Rs("#/membership");
      Oe({
        title: `从母版派生分校变体 · ${s.title}`,
        sub: "复制当前母版正文，单独针对某所音乐院校修改导师方向、课程理由与篇幅限制，互不覆盖",
        body: `<div class="form-grid">${Le("appId", "目标院校", a[0]?.id || "", "select", { options: [["", "自定义变体"]].concat(a.map(t => [t.id, t.name])) })}${Le("title", "新变体文书标题", `${s.title}（${a[0]?.name || "分校定制版"}）`, "text", { required: !0, full: !0 })}${Le("wordLimit", "该校字数上限（选填）", s.wordLimit || "", "text", { placeholder: "如 800 words" })}</div>`,
        submitLabel: "创建派生文书并编辑",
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
            const t = ea.put("versions", { acct: e.id, documentId: a.id, no: 1, kind: "text", text: a.text, words: w(a.text), note: `派生自母版「${s.title}」` });
            a.currentVersionId = t.id, ea.put("docs", a);
          }
          Ae("已派生分校文书"), Vs(), setTimeout(() => Ta(e, a), 40);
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
      if (!s.hasVoucher || "available" !== s.voucherState?.status) return void Ae("当前没有可用的专家体检券", { error: !0 });
      Oe({
        title: "预约 1 次枫琴资深导师人工体检",
        sub: "护航版专属 1 次限额（核销绑定当前订单，不可重复预约）；提交后主管将在 1 个工作日内联系排期",
        body: `<div class="form-grid">${Le("choice", "选择本次专家把关方向（二选一）", "repertoire_schools", "select", { full: !0, options: [["repertoire_schools", "方向 A：目标选校梯队 + 预审/终审曲目搭配合规把关"], ["essay", "方向 B：1 篇核心个人陈述 / 艺术陈述人工深度诊断"]] })}${Le("note", "补充你的疑问或方便联系的微信号 / 时间段", "", "textarea", { required: !0, full: !0, rows: 4, placeholder: "如：想请老师重点看 RCM 与 Juilliard 的巴洛克曲目替换是否稳妥；微信号同手机号…" })}</div>`,
        submitLabel: "确认预约专家体检",
        onSubmit: s => {
          if (Zs) {
            ge.call("POST", "/diy/voucher/book", { choice: s.choice, note: s.note }).then(() => ia().then(() => Ae("已成功预约专家体检，顾问将尽快与你联系！"))).catch(t => Ae(t.message, { error: !0 }));
          } else {
            e.grants.voucher_state = Object.assign({}, e.grants.voucher_state, { status: "booked", choice: s.choice, note: s.note, bookedAt: d() });
            delete e.entitlements, ea.save(), Ae("已成功预约专家体检"), Vs();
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
        i.href = a, i.download = `fantasme-diy-backup-${l()}.json`, document.body.appendChild(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(a), 1e3);
      };
      if (Zs) {
        ge.call("GET", "/diy/export").then(t => { downloadJson(t), Ae("已导出你的全量申请备份 JSON"); }).catch(t => {
          if (404 === t.status) {
            const t = {};
            for (const s of DIY_TABLES) "accounts" !== s && (t[s] = ea.of(s, e.id));
            downloadJson({ format: "fq-diy-backup-v2", exportedAt: d(), account: { id: e.id, phone: diyMaskPhone(e), name: e.name, level: e.level, majorId: e.majorId, season: e.season }, data: t }), Ae("已导出本地申请备份 JSON");
          } else Ae(t.message, { error: !0 });
        });
      } else {
        const t = {};
        for (const s of DIY_TABLES) "accounts" !== s && (t[s] = ea.of(s, e.id));
        downloadJson({ format: "fq-diy-backup-v2", exportedAt: d(), account: { id: e.id, phone: diyMaskPhone(e), name: e.name, level: e.level, majorId: e.majorId, season: e.season }, data: t }), Ae("已导出申请备份 JSON");
      }
    },
    "diy-share-card"() {
      const t = ha();
      if (!t) return;
      const e = ea.of("apps", t.id),
        s = ua.openSchools(t),
        i = (e.length ? e.map(t => {
          const e = t.schoolId ? dt(t.schoolId) : null;
          return { abbr: e?.abbr || (t.name || "SCH").slice(0, 4).toUpperCase(), name: t.name, country: e?.country || "目标院校", tag: Js[t.stage || 0] };
        }) : s.slice(0, 15).map(t => ({ abbr: t.abbr || t.en.slice(0, 4), name: t.en, country: t.country || "", tag: "已选调研" }))).slice(0, 15);
      Oe({
        title: "我的音乐留学选校清单分享卡",
        sub: "仅展示学校名称、国家地区与你自己的进度标签，绝不包含任何个人隐私或院校库内部正文，适合分享至小红书 / 朋友圈打卡",
        wide: !0,
        cancelLabel: "关闭",
        footExtra: `<button type="button" class="btn primary" data-act="diy-share-download">${I("download")} 保存高清分享图 (PNG)</button>`,
        body: `<div class="diy-xhs-preview" id="diySharePreview">
          <div class="tiny" style="opacity:.8;letter-spacing:.1em">FANTASME DIY WORKSPACE · 音乐留学打卡</div>
          <h3 style="margin:6px 0 2px;font-size:20px;color:#fff">${a(t.season || "2027 Fall")} · ${a(ot(t.majorId))} ${a(wa(t.level))}选校单</h3>
          <div class="tiny" style="opacity:.85;margin-bottom:12px">申请者：${a(t.name)} · 共规划 ${i.length} 所目标院校</div>
          <div class="stack tight">${i.map(t => `<div style="background:rgba(255,255,255,.13);border-radius:10px;padding:8px 11px;display:flex;align-items:center;gap:10px"><span style="background:#fff;color:#3B2A5E;font-weight:800;font-size:11px;border-radius:6px;padding:3px 7px;min-width:44px;text-align:center">${a(t.abbr)}</span><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a(t.name)}</div><div style="font-size:11px;opacity:.78">${a(t.country)}</div></div><span style="font-size:11px;background:rgba(255,255,255,.18);padding:2px 8px;border-radius:99px">${a(t.tag)}</span></div>`).join("") || '<div class="small">先添加目标院校或解锁调研院校后再生成分享卡效果更佳</div>'}</div>
          <div class="tiny" style="opacity:.75;margin-top:14px;text-align:center">由「枫琴申请工作站 DIY 2.0」生成 · 免费管理英美音乐院校申请</div>
        </div>`
      });
    },
    "diy-share-download"() {
      const t = ha();
      if (!t) return;
      const e = ea.of("apps", t.id),
        s = ua.openSchools(t),
        i = (e.length ? e.map(t => {
          const e = t.schoolId ? dt(t.schoolId) : null;
          return { abbr: e?.abbr || (t.name || "SCH").slice(0, 4).toUpperCase(), name: t.name, country: e?.country || "目标院校", tag: Js[t.stage || 0] };
        }) : s.slice(0, 15).map(t => ({ abbr: t.abbr || t.en.slice(0, 4), name: t.en, country: t.country || "", tag: "已选调研" }))).slice(0, 15),
        d = document.createElement("canvas"),
        n = 750,
        o = Math.max(640, 250 + 54 * i.length);
      d.width = n, d.height = o;
      const r = d.getContext("2d"),
        c = r.createLinearGradient(0, 0, n, o);
      c.addColorStop(0, "#2E1F47"), c.addColorStop(.55, "#51306E"), c.addColorStop(1, "#8E2F8C"), r.fillStyle = c, r.fillRect(0, 0, n, o);
      r.fillStyle = "rgba(255,255,255,0.75)", r.font = "bold 18px sans-serif", r.fillText("FANTASME DIY WORKSPACE · 音乐留学选校打卡", 44, 58);
      r.fillStyle = "#FFFFFF", r.font = "bold 32px sans-serif", r.fillText(`${t.season || "2027 Fall"} · ${ot(t.majorId)} ${wa(t.level)}选校清单`, 44, 104);
      r.fillStyle = "rgba(255,255,255,0.82)", r.font = "20px sans-serif", r.fillText(`${t.name} · 共 ${i.length} 所目标音乐院校`, 44, 140);
      i.forEach((t, e) => {
        const s = 172 + 52 * e;
        r.fillStyle = "rgba(255,255,255,0.14)", r.fillRect(44, s, n - 88, 42);
        r.fillStyle = "#FFFFFF", r.font = "bold 18px sans-serif", r.fillText(`[${t.abbr}]  ${String(t.name).slice(0, 34)}`, 60, s + 27);
        r.fillStyle = "rgba(255,255,255,0.8)", r.font = "16px sans-serif", r.fillText(`${t.country} · ${t.tag}`, n - 210, s + 27);
      });
      r.fillStyle = "rgba(255,255,255,0.7)", r.font = "17px sans-serif", r.fillText("枫琴申请工作站 DIY 2.0 · 自助管理英美欧音乐学院申请", 44, o - 34);
      const u = d.toDataURL("image/png"),
        p = document.createElement("a");
      p.href = u, p.download = `fantasme-schools-${l()}.png`, document.body.appendChild(p), p.click(), p.remove(), Ae("分享卡 PNG 已保存");
    },
    "diy-profile-edit"() {
      const e = ha();
      try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
      Oe({
        title: "编辑申请画像",
        body: `<div class="form-grid">${Le("name", "姓名", e.name, "text", {
          required: !0
        })}${Le("season", "申请季", e.season)}${Le("level", "申请层次", e.level, "select", {
          options: us
        })}${Le("majorId", "专业方向", e.majorId, "select", {
          options: cs()
        })}${Le("currentSchool", "目前学校 / 专业", e.currentSchool)}${Le("countries", "目标国家", e.countries)}${Le("lang", "语言成绩", e.lang, "text", {
          placeholder: "如 IELTS 6.5 (6.0) / TOEFL 92"
        })}</div>`,
        onSubmit: s => {
          t ? ge.call("POST", "/diy/profile", s).then(t => {
            Object.assign(e, t.me), Vs(), Ae("已保存");
          }).catch(t => Ae(t.message, {
            error: !0
          })) : (Object.assign(e, s), ea.save(), Vs());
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
            e.mustChange = !1, Ae("密码已修改");
          }).catch(t => {
            Ae(t.message, {
              error: !0
            }), setTimeout(() => ms["diy-pw"](), 30);
          });else {
            if (ra(s.old) !== e.pw) throw new Error("当前密码不正确");
            e.pw = ra(s.pw), e.mustChange = !1, ea.save(), Ae("密码已修改");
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
    "diy-shot"() {
      Oe({
        title: "枫琴顾问端 · 学生申请总览",
        sub: "演示数据",
        wide: !0,
        cancelLabel: "关闭",
        body: `<img src="${s}" alt="枫琴顾问端的学生申请总览" style="width:100%;border-radius:10px;border:1px solid var(--line)">`
      });
    },
    "diy-login-as"(t) {
      va.login(t.dataset.id), se.logout(), location.hash = "#/home", Vs();
    }
  });
  function diyOpenPartModal(t, e, s) {
    const d = s?.sub,
      n = d?.platform || (s?.shared ? "ucas_conservatoires" : "school_portal");
    Oe({
      title: s ? "编辑提交平台与截止日期" : "添加提交项 / 平台",
      sub: "例如：主申请走 UCAS Conservatoires，预审录像单独走 Acceptd（各自独立截止日期与已核实标记）",
      body: `<div class="form-grid">${Le("label", "提交项定位", s?.label || (diyPartsOf(t, e).length ? "作品集 / 预审平台" : "主申请"), "select", { options: D.map(t => [t, t]) })}${Le("platform", "平台类型", n, "select", { options: Object.entries(C).map(([t, e]) => [t, e.label]) })}${Le("platformName", "自定义平台/通道名称（选填）", s?.platformName || "", "text", { placeholder: "如 Acceptd / DecisionDesk / Jacobs Portal" })}${Le("status", "当前提交状态", s?.status || "not_started", "select", { options: Object.entries(_).map(([t, e]) => [t, e[0]]) })}${Le("date", "截止日期（未公布可留空）", s?.deadline?.date || "", "date")}${Le("submittedAt", "实际提交日期（选填）", d?.submittedAt || "", "date")}${Le("ref", "网申回执编号 / Reference（选填）", d?.ref || "")}${Le("note", "截止备注", s?.deadline?.note || "", "text")}${Le("verified", "我已在学校本季官网核实过该截止日期", !!s?.deadline?.verified, "check", { full: !0 })}</div>`,
      footExtra: s && !s.legacy ? `<button type="button" class="btn danger" data-act="diy-part-del" data-id="${a(e.id)}" data-part="${a(s.id)}">移除此提交项</button>` : "",
      onSubmit: a => {
        diyAssertWritable(t);
        const d_shared = !!C[a.platform]?.shared;
        let n = s?.sub || (d_shared ? ea.of("submissions", t.id).find(t => t.platform === a.platform) : null);
        n = ea.put("submissions", Object.assign(n || { acct: t.id }, {
          platform: a.platform,
          name: a.platformName || C[a.platform]?.label || "申请系统",
          status: a.status,
          submittedAt: a.submittedAt || "",
          ref: a.ref || ""
        }));
        const o = {
          id: s && !s.legacy ? s.id : i("prt"),
          label: a.label,
          submissionId: n.id,
          platformName: a.platformName || C[a.platform]?.label || "申请系统",
          status: a.status,
          deadline: { date: a.date || "", verified: !!a.verified, note: a.note || "" }
        };
        if (!Array.isArray(e.parts) || !e.parts.length || s?.legacy) e.parts = [o];
        else {
          const t = e.parts.findIndex(t => t.id === o.id);
          t >= 0 ? e.parts[t] = o : e.parts.push(o);
        }
        if (["submitted", "received"].includes(a.status) && (e.stage || 0) < 2 && e.parts.every(t => ["submitted", "received"].includes(t.status || n.status))) e.stage = 2;
        diySyncPrimaryAppFields(t, e), ea.put("apps", e), Vs();
      }
    });
  }
  function diyOpenRoundModal(t, e, s = "") {
    if (!diyEnt(t).hasRepertoire) return void Rs("#/membership");
    try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
    const i = ea.of("apps", t.id),
      d = e?.kind || "prescreen",
      n = Object.entries({ ...E, ...T });
    Oe({
      title: e ? "编辑考试 / 录像轮次" : "添加考试 / 录像轮次",
      body: `<div class="form-grid">${Le("applicationId", "所属院校", e?.applicationId || s || i[0]?.id || "", "select", { options: i.map(t => [t.id, t.name]), required: !0 })}${Le("kind", "轮次形式", d, "select", { options: Object.entries(L).map(([t, e]) => [t, e.label]) })}${Le("platform", "提交平台（如 Acceptd / Zoom）", e?.platform || "")}${Le("location", "考点城市 / 场地（选填）", e?.location || "")}${Le("deadline", "录像/材料截止日", e?.deadline || "", "date")}${Le("date", "现场/线上考试日", e?.date || "", "date")}${Le("status", "当前状态", e?.status || "preparing", "select", { options: n.map(([t, e]) => [t, e[0]]) })}${Le("note", "曲目抽签 / 伴奏 / 备注", e?.note || "", "text", { full: !0 })}</div>`,
      footExtra: e ? `<button type="button" class="btn danger" data-act="diy-round-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: s => {
        diyAssertWritable(t);
        ea.put("rounds", Object.assign(e || { acct: t.id }, s)), Vs();
      }
    });
  }
  function diyOpenRepModal(t, e, s = "") {
    if (!diyEnt(t).hasRepertoire) return void Rs("#/membership");
    try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
    const i = ea.of("apps", t.id),
      d = new Set(e?.applicationIds || (s ? [s] : []));
    Oe({
      title: e ? "编辑曲目 / 作品" : "添加曲目 / 作品",
      sub: "同一首曲目可勾选复用到多所目标院校；时长与外链均为选填",
      body: `<div class="form-grid">${Le("composer", "作曲家 / 风格时期", e?.composer || "", "text", { required: !0, placeholder: "如 J.S. Bach / 巴洛克" })}${Le("title", "曲目 / 作品完整名称", e?.title || "", "text", { required: !0, placeholder: "如 Partita No.2 in C minor, BWV 826" })}${Le("duration", "时长（自由填写，选填）", e?.duration || "", "text", { placeholder: "如 8'30\" 或 单乐章约 5 分钟" })}${Le("round", "适用轮次说明", e?.round || "", "text", { placeholder: "如 预审录像 + 现场终审" })}${Le("status", "准备状态", e?.status || "practicing", "select", { options: [["todo", "选曲确认中"], ["practicing", "排练 / 打磨中"], ["recorded", "已录制初版"], ["ready", "已定稿就绪"]] })}${Le("link", "排练/成品录像云盘链接（http/https）", e?.link || "", "url")}${Le("note", "背谱 / 乐章 / 伴奏备注", e?.note || "", "text", { full: !0 })}</div>
      <div class="form-section">复用到哪些目标院校</div>
      <div class="diy-grants">${i.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="applicationIds" value="${a(t.id)}" ${d.has(t.id) ? "checked" : ""}> ${a(t.name)}</label>`).join("") || '<span class="tiny muted2">暂未添加院校</span>'}</div>`,
      footExtra: e ? `<button type="button" class="btn danger" data-act="diy-rep-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: s => {
        diyAssertWritable(t);
        if (s.link && !S(s.link)) throw new Error("链接仅支持 http:// 或 https://");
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
        })), Vs();
      }
    });
  }
  function diyOpenRecModal(t, e) {
    if (!diyEnt(t).hasRecommenders) return void Rs("#/membership");
    try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
    Oe({
      title: e ? "编辑推荐人" : "添加推荐人",
      body: `<div class="form-grid">${Le("name", "推荐人姓名", e?.name || "", "text", { required: !0 })}${Le("title", "职称 / 所在院校机构", e?.title || "", "text", { placeholder: "如 中央音乐学院钢琴系教授" })}${Le("relation", "与你的关系", e?.relation || "", "text", { placeholder: "如 本科主课导师" })}${Le("course", "授课 / 指导年限", e?.course || "", "text", { placeholder: "如 指导主科 3 年" })}${Le("email", "官方联系邮箱（接收网推链接）", e?.email || "", "email")}${Le("phone", "联系电话（选填）", e?.phone || "")}${Le("note", "寄送偏好与备注", e?.note || "", "textarea", { full: !0, rows: 2 })}</div>`,
      footExtra: e ? `<button type="button" class="btn danger" data-act="diy-rec-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: s => {
        diyAssertWritable(t);
        ea.put("recommenders", Object.assign(e || { acct: t.id }, s)), Vs();
      }
    });
  }
  const La = t => !t || t.length < 8 ? "密码至少 8 位" : /[A-Za-z]/.test(t) && /\d/.test(t) ? "" : "密码需同时包含字母和数字";
  function Ea(e, s, i = "") {
    try { diyAssertWritable(e); } catch (t) { return void Ae(t.message, { error: !0 }); }
    const d = ea.of("apps", e.id);
    Oe({
      title: s ? "编辑任务" : "新建任务",
      wide: !s,
      body: `${s ? "" : `<div class="tiny muted2" style="font-weight:800;margin-bottom:6px">快速套用音乐留学任务模板</div><div class="diy-tpl">${Ys.filter(t => ua.template(e, t.id)).map(t => `<button type="button" data-act="diy-tpl" data-id="${a(t.id)}">${a(t.title)}</button>`).join("")}</div>${(() => {
        const s = diyEnt(e).allTemplates ? 0 : t ? Ks : Ys.filter(t => !ua.template(e, t.id)).length;
        return s ? `<div class="diy-cover mt16"><div class="diy-tpl diy-blur">${Aa(s)}</div><div class="diy-cover-msg"><div><b style="color:var(--accent)">启航版 ¥599+ 解锁全套 12 个音乐申请专业节点模板</b><br><button type="button" class="linkbtn" data-act="go" data-href="#/membership">查看会员方案</button></div></div></div>` : "";
      })()}<div class="tiny muted2" style="margin:8px 0 12px">也可以直接在下方自由填写任何任务。</div>`}
      <div class="form-grid">${Le("title", "任务名称", s?.title || "", "text", {
        required: !0,
        full: !0
      })}${Le("appId", "关联院校", s?.appId || s?.applicationId || i, "select", {
        options: [["", "所有院校共用"]].concat(d.map(t => [t.id, t.name]))
      })}${Le("category", "任务类别", s?.category || "other", "select", {
        options: Object.entries(O)
      })}${Le("due", "截止日期", diyTaskDue(s), "date")}${Le("status", "状态", s?.status || "todo", "select", {
        options: Object.entries(Ws)
      })}${Le("note", "任务备注（选填）", s?.note || "", "text", {
        full: !0
      })}</div>`,
      footExtra: s ? `<button type="button" class="btn danger" data-act="diy-task-del" data-id="${a(s.id)}">删除</button>` : "",
      onSubmit: t => {
        diyAssertWritable(e);
        ea.put("tasks", Object.assign(s || {
          acct: e.id,
          src: "手动"
        }, {
          title: t.title,
          appId: t.appId,
          applicationId: t.appId || null,
          category: t.category || "other",
          due: t.due,
          dueDate: t.due,
          status: t.status,
          note: t.note || ""
        })), Vs();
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
      title: e ? (d ? "写作与 AI 诊断 · " + e.title : "查看文书（只读） · " + e.title) : "新建文书（支持 5,000 词在线写作 + AI 内嵌诊断）",
      wide: !0,
      submitLabel: d ? "保存文书" : "",
      cancelLabel: d ? "取消" : "关闭",
      body: `<div class="form-grid">${Le("title", "文书标题", e?.title || "", "text", {
        required: !0
      })}${Le("type", "文书类型", e?.type || "ps", "select", {
        options: Object.keys(F).map(t => [t, F[t].label])
      })}${Le("wordLimit", "目标篇幅上限（选填，供 AI 篇幅核查）", e?.wordLimit || "", "text", {
        placeholder: "如 800 words 或 4000 characters"
      })}${Le("link", "外部云盘链接（可选，仅支持 http/https）", e?.link || "", "url", {
        placeholder: "https://..."
      })}${i.hasEssayVersions && d ? Le("note", "本次保存版本备注（选填，将生成历史快照）", "", "text", {
        full: !0,
        placeholder: "如：加入皇家音乐学院现代作品段落"
      }) : ""}
      <div class="field full"><div class="row between"><label>在线正文（上限 ${x} 词）</label><span class="tiny muted2 ${l > x ? "over" : ""}" id="verCount">${l} / ${x} words</span></div><textarea class="textarea" id="verTextArea" data-diy-doc="${a(e?.id || "__draft__")}" name="text" rows="14" ${d ? "" : "readonly"} placeholder="在此粘贴或撰写英文/中文申请文书草稿；上方 AI 文书助手可逐句检查语法、结构与院校事实（绝不代写新段落）…">${a(e?.text || "")}</textarea></div></div>
      <div class="form-section">关联目标院校（不勾选则为所有院校通用母版）</div>
      <div class="diy-grants">${n.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="applicationIds" value="${a(t.id)}" ${o.has(t.id) ? "checked" : ""} ${d ? "" : "disabled"}> ${a(t.name)}</label>`).join("") || '<span class="tiny muted2">通用文书</span>'}</div>`,
      footExtra: e && d ? `<button type="button" class="btn danger" data-act="diy-doc-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: d ? s => {
        diyAssertWritable(t);
        const a = w(s.text);
        if (a > x) throw new Error(`正文超过 ${x} 词`);
        if (s.link && !S(s.link)) throw new Error("链接仅支持 http:// 或 https://");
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
              note: s.note || `保存快照 V${i}`
            });
          o.currentVersionId = d.id, ea.put("docs", o);
        }
        Vs();
      } : null
    });
  }
  function Ma(t, e, s = "", i = "") {
    try { diyAssertWritable(t); } catch (t) { return void Ae(t.message, { error: !0 }); }
    const d = ea.of("apps", t.id),
      n = new Set(e?.applicationIds || (s ? [s] : []));
    Oe({
      title: e ? "编辑外链材料" : "登记外部云盘材料链接",
      sub: "文件保存在你自己的网盘（百度网盘 / Google Drive / OneDrive / Dropbox 等），仅在此登记 http(s) 分享链接",
      body: `<div class="form-grid">${Le("title", "材料名称", e?.title || i, "text", {
        required: !0,
        full: !0
      })}${Le("status", "准备状态", e?.status || "todo", "select", {
        options: [["todo", "未开始"], ["doing", "准备中"], ["done", "已就绪"]]
      })}${Le("link", "外部云盘链接（http:// 或 https://）", e?.link || "", "url", {
        placeholder: "https://..."
      })}${Le("note", "提取码 / 有效期 / 备注（提醒：切勿在公开分享卡暴露提取码）", e?.note || "", "text", {
        full: !0
      })}</div>
      <div class="form-section">适用院校（不选则为通用材料）</div>
      <div class="diy-grants">${d.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="applicationIds" value="${a(t.id)}" ${n.has(t.id) ? "checked" : ""}> ${a(t.name)}</label>`).join("") || '<span class="tiny muted2">通用材料</span>'}</div>`,
      footExtra: e ? `<button type="button" class="btn danger" data-act="diy-mat-del" data-id="${a(e.id)}">删除</button>` : "",
      onSubmit: s => {
        diyAssertWritable(t);
        if (s.link && !S(s.link)) throw new Error("链接仅支持 http:// 或 https://");
        const a = [...document.querySelectorAll('#modalForm input[name="applicationIds"]:checked')].map(t => t.value);
        ea.put("mats", Object.assign(e || {
          acct: t.id
        }, {
          title: s.title,
          status: s.status,
          link: s.link ? S(s.link) : "",
          note: s.note || "",
          applicationIds: a
        })), Vs();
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
    const s = new Set(ea.of("tasks", acctId).filter(t => (t.appId || t.applicationId) === appId).map(t => t.id)),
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
    if (!t || !rs(de()) || diyAdminCodesLoading || (!e && null !== diyAdminCodes)) return;
    diyAdminCodesLoading = !0;
    ge.call("GET", "/diy-admin/codes").then(t => {
      diyAdminCodes = Array.isArray(t) ? t : (t.codes || t.rows || []);
    }).catch(t => {
      404 === t.status ? diyAdminCodes = [] : Ae("兑换码台账加载失败：" + t.message, { error: !0 });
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
      t.status = "diy-task-done" === a ? s.checked ? "done" : "todo" : s.value, ea.put("tasks", t);
      const d = t.appId || t.applicationId;
      if ("done" === t.status && d && /正式提交|提交申请/.test(t.title || "")) {
        const t = ea.d.apps.find(t => t.id === d && t.acct === i.id);
        if (t && (t.stage || 0) < 2) { t.stage = 2; ea.put("apps", t); }
      }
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
        }).then(() => oa("二维码已更新")).catch(t => Ae(t.message, {
          error: !0
        })) : (ea.cfg.qr = a.result, ea.save(), Ae("二维码已更新"), Vs());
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
    }
  }), document.addEventListener("change", t => {
    "schoolId" === t.target.name && t.target.closest("#modalForm") && document.querySelectorAll("#modalForm .diy-pick").forEach(t => t.classList.toggle("sel", !!t.querySelector("input:checked")));
  });
  let Na = "login",
    Ba = "";
  function Pa() {
    return `<div class="diy-seg"><button type="button" class="${"login" === Na ? "on" : ""}" data-act="diy-auth-tab" data-tab="login">登录</button><button type="button" class="${"reg" === Na ? "on" : ""}" data-act="diy-auth-tab" data-tab="reg">DIY 免费版注册</button></div>`;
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
      if (!i.active) return Ae("账号已停用，请联系枫琴顾问", {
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
      if (i.customReqUrl && !S(i.customReqUrl)) return void Ae("链接仅支持 http:// 或 https://", { error: !0 });
      if (String(i.customReqNote || "").length > 4e3) return void Ae("要求摘录请控制在 4000 字以内", { error: !0 });
      a.customReqUrl = i.customReqUrl ? S(i.customReqUrl) : "";
      a.customReqNote = String(i.customReqNote || "").slice(0, 4e3);
      ea.put("apps", a), Ae("已保存官网要求链接与摘录"), Vs();
      return;
    }
    if ("diyRedeemForm" === s.id) {
      e.preventDefault();
      const a = ha(),
        n = String(s.elements.code?.value || "").trim().toUpperCase();
      if (!a || !n) return void Ae("请输入兑换码", { error: !0 });
      let o = diyRedeemKeys.get(n);
      o || (o = i("idem"), diyRedeemKeys.set(n, o));
      if (Zs) {
        ge.call("POST", "/diy/redeem", { code: n, idempotencyKey: o }).then(t => {
          s.reset();
          ia().then(() => Ae(`兑换成功！已激活 ${diyPlanMeta(diyEnt(ha())).name}，有效期至 ${p(t.expiresAt || diyEnt(ha()).expiresAt)}`));
        }).catch(t => Ae(t.message, { error: !0 }));
      } else {
        const t = /VIP1299/.test(n) ? "escort_1299" : /PRO899/.test(n) ? "pro_899" : /STAR599/.test(n) ? "starter_599" : "";
        if (!t) return void Ae("兑换码无效或不可用", { error: !0 });
        const e = new Date(Date.now() + 365 * 864e5).toISOString(),
          o = i("dord");
        a.grants = Object.assign(a.grants || {}, { plan: t, expires_at: e, cycle_key: o });
        if ("escort_1299" === t) {
          a.grants.voucher_state = { orderId: o, status: "available" };
          a.grants.deduction_credit = { orderId: o, amount: 1299, issuedAt: d(), expiresAt: new Date(Date.now() + 548 * 864e5).toISOString(), status: "available" };
        }
        delete a.entitlements, ea.save(), s.reset(), Vs(), Ae(`本地演示兑换成功：已激活 ${diyPlanMeta(diyEnt(a)).name}`);
      }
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
      if (!s.elements.agree.checked) return Ae("请先阅读并同意用户协议与隐私政策", {
        error: !0
      });
      const n = {
        id: i("diy"),
        phone: t.phone,
        pw: ra(t.password),
        name: t.name,
        level: t.level,
        majorId: t.majorId,
        season: t.season,
        currentSchool: "",
        countries: "",
        lang: "",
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
      ea.d.accounts.push(n), ea.save(), Na = "login", Ba = n.phone, Vs(), Ae("注册成功，请用手机号和密码登录"), setTimeout(() => {
        const t = document.getElementById("loginForm");
        t && (t.elements.username.value = Ba, t.elements.password.focus());
      }, 30);
    }
  });
  const Ra = {
    tab: "pending",
    q: ""
  };
  Object.assign(ms, {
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
            ${r ? `<div class="card mt16" style="border-color:#D97706;background:#FFFDF7"><label class="small" style="display:flex;gap:8px;align-items:flex-start;font-weight:700"><input type="checkbox" name="applyDeduction" checked> 同步核销护航版 ¥${a(l.amount || 1299)} 全额抵扣凭证（单号 ${a(l.orderId || "—")}，有效期至 ${p(l.expiresAt)}）</label></div>` : ""}`,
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
        i = {
          freeSchools: a.freeSchools || [],
          freeTemplates: a.freeTemplates || [],
          freeSchoolQuota: Math.max(1, Math.min(30, Number(a.freeSchoolQuota) || 15)),
          serviceTitle: a.serviceTitle || "枫琴英美音乐留学申请服务",
          serviceText: a.serviceText || "",
          openRegister: !!s.elements.openRegister.checked
        };
      if (t) return void ge.call("PUT", "/diy-admin/config", i).then(() => oa("设置已保存")).catch(t => Ae(t.message, {
        error: !0
      }));
      Object.assign(ea.cfg, i), ea.save(), Ae("设置已保存"), Vs();
    }
  }), document.addEventListener("keydown", t => {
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
    const s = e.indexOf('<form id="loginForm"');
    if (s < 0) return e;
    if ("reg" === Na) {
      const t = e.lastIndexOf("</div></div>");
      return e.slice(0, s) + Pa() + (ea.cfg.openRegister ? `<form id="diyRegForm" class="stack tight"><div class="tiny muted2">免费自助注册 · 赠 15 所音乐院校要求详查 + 5,000 词在线文书 + 2 次 AI 诊断体验</div>
      <div class="form-grid">${Le("phone", "手机号（登录账号）", "", "text", {
        required: !0,
        placeholder: "11 位手机号"
      })}${Le("name", "姓名", "", "text", {
        required: !0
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
      <label class="small" style="display:flex;gap:8px;align-items:flex-start;line-height:1.5"><input type="checkbox" name="agree"> 我已阅读并同意《用户协议》《隐私政策》，同意枫琴就申请事宜与我联系</label>
      <button class="btn primary" type="submit" style="padding:10px">免费注册 DIY 账号</button></form>` : '<div class="notice">暂未开放注册，请联系枫琴顾问。</div>') + e.slice(t);
    }
    e = e.replace("登录名", "登录名 / 手机号").replace("如 wang", "员工登录名，或 DIY 注册手机号");
    const i = e.lastIndexOf("</div></div>");
    return e.slice(0, s) + Pa() + e.slice(s, i) + function () {
      if (t) return "";
      const e = ea.d.accounts.filter(t => t.active).slice(0, 2);
      return e.length ? `<div class="mt16"><div class="tiny muted2">DIY 演示账号（手机号登录，密码 Diy2026a）</div><div class="demo-accounts">${e.map(t => `<button data-act="diy-login-as" data-id="${t.id}"><b>${a(t.name)}</b><span>DIY · ${a(t.phone)}</span></button>`).join("")}</div></div>` : "";
    }() + e.slice(i);
  };
  const Ua = Vs;
  if (Vs = function () {
    if (Zs) return ea.d ? (st.reqdb = ea.reqdb, void ka()) : void (document.getElementById("app").innerHTML = '<div class="login"><div class="small muted">正在加载…</div></div>');
    if (!t && va.acct) {
      if (ha().active) return void ka();
      va.logout();
    }
    if (Ua(), !ae() || "supervisor" !== ae().role) return;
    if (t && (!ea.d || Date.now() - daAt > 15e3 && ["diy-students", "diy-student", "diy-settings"].includes(Ps().name))) return void (da || na().then(() => Vs()));
    const e = Ps(),
      s = document.querySelector('.nav-btn[data-href="#/diy-students"]');
    if (s && s.insertAdjacentHTML("beforebegin", '<div class="nav-sec">DIY 2.0 商业化</div>'), !["diy-students", "diy-student", "diy-settings"].includes(e.name)) return;
    "diy-settings" === e.name && t && null === diyAdminCodes && diyLoadAdminCodes(!1);
    const i = document.querySelector(".content");
    if (!i) return;
    try {
      i.innerHTML = "diy-settings" === e.name ? function () {
        const s = ea.cfg,
          i = ca(),
          d = ea.codesSummary || {},
          n = diyAdminCodes || [],
          o = { unused: ["未核销", "info"], redeemed: ["已核销", "ok"], revoked: ["已作废", "plain"] };
        return `<div class="page-head"><div><h2>DIY 渠道兑换码与全局设置<em>Commercial Ops</em></h2><p>批量签发小红书 / 微店 / 微信私域高熵兑换码（仅存 SHA-256 哈希）、配置免费 15 校额度与顾问二维码</p></div><div class="page-actions"><button class="btn" data-act="go" data-href="#/diy-students">DIY 学员管理</button></div></div>
        <div class="grid cols-main">
          <form class="panel" id="diyCodeGenForm"><div class="panel-head"><div><h3>${I("award")} 批量签发高熵渠道兑换码</h3><p>格式 &lt;渠道&gt;-&lt;档位&gt;-&lt;6位&gt;-&lt;6位&gt;，一次性返回明文，数据库仅存哈希</p></div><button class="btn primary" type="submit" ${t ? "" : "disabled"}>签发兑换码</button></div>
            <div class="panel-body"><div class="form-grid">
              ${Le("plan", "会员档位", "pro_899", "select", { options: [["starter_599", "启航版 ¥599"], ["pro_899", "进阶版 ¥899（主推）"], ["escort_1299", "护航版 ¥1,299（含专家券+全额抵扣）"]] })}
              ${Le("channel", "投放渠道前缀", "XHS", "select", { options: [["XHS", "XHS · 小红书店铺/私信"], ["WD", "WD · 微店自动发货"], ["WX", "WX · 微信私域顾问"], ["GIFT", "GIFT · 讲座/活动赠码"], ["OTHER", "OTHER · 其他合作渠道"]] })}
              ${Le("count", "生成数量 (1-100)", "10", "number")}
              ${Le("days", "有效天数（默认 365 天）", "365", "number")}
              ${Le("note", "批次备注（如：12月小红书钢琴专题批次）", "", "text", { full: !0 })}
            </div></div>
          </form>
          <section class="panel"><div class="panel-head"><div><h3>${I("user")} 顾问二维码</h3><p>展示在学生端会员页、推广卡片与咨询弹窗</p></div></div><div class="panel-body"><div class="row" style="gap:16px;align-items:center">${ba("lg")}<div class="stack tight"><label class="btn">${I("upload")} 上传二维码图片<input type="file" accept="image/png,image/jpeg,image/webp" data-act="diy-qr-file" style="display:none"></label>${s.qr ? '<button class="btn danger sm" data-act="diy-qr-clear">移除</button>' : ""}<div class="tiny muted2">PNG / JPG / WebP，小于 400 KB</div></div></div></div></section>
        </div>
        <section class="panel mt16"><div class="panel-head"><div><h3>${I("shield")} 兑换码脱敏台账（最近 ${n.length} 条${d.unused != null ? ` · 未核销 ${d.unused} / 已核销 ${d.redeemed || 0}` : ""}）</h3><p>数据库不保存明文码，仅展示前后缀脱敏指纹与核销归属</p></div><button class="btn sm" data-act="diy-codes-refresh">刷新台账</button></div>
          <div class="table-wrap"><table><thead><tr><th>脱敏兑换码</th><th>渠道</th><th>档位 / 天数</th><th>状态</th><th>核销账号 / 时间</th><th>批次备注</th><th></th></tr></thead><tbody>${n.map(t => {
            const e = o[t.status] || [t.status || "未知", "plain"];
            return `<tr><td><code>${a(t.maskedCode || "****")}</code></td><td><span class="tag">${a(t.channel || "—")}</span></td><td class="small">${a("escort_1299" === t.plan ? "护航 ¥1299" : "pro_899" === t.plan ? "进阶 ¥899" : "启航 ¥599")} · ${a(t.days || 365)}天</td><td><span class="pill ${e[1]}">${a(e[0])}</span></td><td class="small">${t.redeemedPhone || t.redeemedBy ? `${a(t.redeemedPhone || t.redeemedBy)} · ${p(t.redeemedAt)}` : '<span class="muted2">—</span>'}</td><td class="small">${a(t.note || "")}</td><td>${"unused" === t.status ? `<button class="btn sm danger ghost" data-act="diy-code-revoke" data-hash="${a(t.hash)}" data-mask="${a(t.maskedCode || "")}">作废</button>` : ""}</td></tr>`;
          }).join("") || `<tr><td colspan="7">${Me(diyAdminCodesLoading ? "正在加载台账…" : "暂无兑换码记录", "在上方选择档位与渠道即可批量签发")}</td></tr>`}</tbody></table></div>
        </section>
        <form class="panel mt16" id="diyCfgForm"><div class="panel-head"><div><h3>${I("settings")} 免费版默认开放额度与示范内容</h3></div><button class="btn primary" type="submit">保存全局设置</button></div><div class="panel-body">
          <div class="form-grid">${Le("freeSchoolQuota", "免费版可自选永久解锁院校上限（默认 15 所，含下方默认示范校）", String(s.freeSchoolQuota || 15), "number")}${Le("serviceTitle", "全案服务名称", s.serviceTitle, "text")}${Le("serviceText", "全案服务介绍", s.serviceText, "textarea", { full: !0 })}</div>
          <div class="form-section">新注册默认已解锁示范院校（已选 ${s.freeSchools.length} 所）</div>
          <div class="diy-grants">${i.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="freeSchools" value="${a(t.id)}" ${s.freeSchools.includes(t.id) ? "checked" : ""}> ${a(t.abbr || "")} · ${a(t.en)}</label>`).join("")}</div>
          <div class="form-section">免费版默认开放基础任务模板（已选 ${s.freeTemplates.length} 个）</div>
          <div class="diy-grants">${Ys.map(t => `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="freeTemplates" value="${a(t.id)}" ${s.freeTemplates.includes(t.id) ? "checked" : ""}> ${a(t.title)}</label>`).join("")}</div>
          <label class="small mt16" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="openRegister" ${s.openRegister ? "checked" : ""}> 开放 DIY 免费自助注册</label>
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
        return `<div class="page-head"><div><h2>${a(e.name)}<em><span class="diy-badge ${i.cls}">${a(i.name)}</span></em></h2><p>${a(e.phone)} · ${a(wa(e.level))} · ${a(ot(e.majorId))} · ${a(e.season || "")} · 注册 ${p(e.createdAt)} · 最近登录 ${p(e.lastLogin)}${e.convertedTo || e.converted_to ? ` · <b style="color:var(--ok)">已转正 (${a(e.convertedTo || e.converted_to)})</b>` : ""}</p></div>
        <div class="page-actions"><button class="btn" data-act="go" data-href="#/diy-students">返回列表</button>${!(e.convertedTo || e.converted_to) ? `<button class="btn primary" data-act="diy-adm-convert" data-id="${a(e.id)}">1:1 无损转为正式学员</button>` : `<button class="btn" data-act="go" data-href="#/student/${a(e.convertedTo || e.converted_to)}">查看正式学员档案</button>`}${Ne([{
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
        ${o.length ? `<div class="notice warn">${I("alert")}<div><strong>学生提交的待处理请求（${o.length}）</strong>${o.map(t => `${a("voucher" === t.kind ? `预约专家体检券（${t.ref || r?.choice || ""}）` : "service" === t.kind ? `咨询开通 ${t.ref || "会员/全案服务"}` : "school" === t.kind ? "院校：" + (dt(t.ref)?.en || t.ref || "手动院校") : t.kind)}（${p(t.at)}）`).join("；")}</div></div>` : ""}
        <div class="grid cols-main mt16">
          <div class="stack">
            <form class="panel" id="diyActivateForm" data-id="${a(e.id)}"><div class="panel-head"><div><h3>${I("award")} 人工开通 / 顺延 365 天会员</h3><p>写入不可篡改商业审计台账；开通护航版将自动绑定专家体检券与 ¥1,299 全额抵扣凭证</p></div><button class="btn primary" type="submit">确认开通 / 更新</button></div>
              <div class="panel-body"><div class="form-grid">
                ${Le("plan", "目标会员档位", "free" === s.plan ? "pro_899" : s.plan, "select", { options: [["starter_599", "启航版 ¥599"], ["pro_899", "进阶版 ¥899"], ["escort_1299", "护航版 ¥1,299（含券+抵扣）"], ["free", "退回免费版"]] })}
                ${Le("days", "开通天数", "365", "number")}
                ${Le("mode", "有效期计算方式", "extend", "select", { options: [["extend", "同档顺延 / 新开起算"], ["reset", "从今天起重新计算天数"]] })}
                ${Le("paymentRef", "微信/微店收款单号", "", "text", { placeholder: "如 WX20261207..." })}
                ${Le("reason", "开通备注（审计留痕）", "", "text", { full: !0, placeholder: "如：顾问小李确认微信转账 ¥899" })}
              </div>
              <div class="small muted mt8">当前有效期：<b>${s.expiresAt ? `${p(s.expiresAt)}（${s.readOnly ? "已到期只读" : `剩 ${s.daysLeft} 天`}）` : "免费版无期限"}</b> · 已解锁院校：<b>${s.allSchools ? "全库" : `${ua.openSchools(e).length} / ${s.schoolQuota} 所`}</b></div>
              <label class="small mt8" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="clearReq" ${o.length ? "checked" : ""}> 同步将该学员的待处理请求标记为已办结</label></div>
            </form>
            ${r || c ? `<section class="panel"><div class="panel-head"><div><h3>${I("shield")} 护航版体检券与全案抵扣核销状态</h3></div>${r && "used" !== r.status ? `<button class="btn sm primary" data-act="diy-adm-voucher" data-id="${a(e.id)}">标记体检已完成核销</button>` : ""}</div>
              <div class="panel-body">
                <div class="diy-kv"><span>人工专家体检券</span><b>${!r ? "无" : "booked" === r.status ? `<span class="pill warn">已预约待排期</span> · ${"essay" === r.choice ? "文书诊断" : "选校曲目"}（${a(r.note || "")}）` : "used" === r.status ? `<span class="pill plain">已核销</span>（${p(r.usedAt)}）` : '<span class="pill ok">可用（未预约）</span>'}</b></div>
                <div class="diy-kv"><span>¥1,299 全额抵扣凭证</span><b>${!c ? "无" : `单号 ${a(c.orderId || "—")} · ${"applied" === c.status ? `已抵扣至学员 ${a(c.appliedStudentId || "")}` : `可用（至 ${p(c.expiresAt)}）`}`}</b></div>
              </div></section>` : ""}
            <details class="panel"><summary class="panel-head" style="cursor:pointer;list-style:none"><div><h3>传统细粒度单校/模板覆盖授权（兼容旧版）</h3></div><span class="tiny muted2">点击展开</span></summary>
              <form id="diyGrantForm" data-id="${a(e.id)}" class="panel-body">
                <label class="small" style="display:flex;gap:8px;align-items:center;font-weight:800"><input type="checkbox" name="all" ${e.grants?.all ? "checked" : ""}> 永久高阶兼容全开（grants.all）</label>
                <div class="form-section">单独增开院校</div>
                <div class="diy-grants">${l.map(t => {
                  const s = ea.cfg.freeSchools.includes(t.id);
                  return `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="schools" value="${a(t.id)}" ${s || (e.grants?.schools || []).includes(t.id) ? "checked" : ""} ${s ? "disabled" : ""}> ${a(t.abbr || t.en)}${u_sch.has(t.id) ? ' <span class="pill warn">申请</span>' : ""}</label>`;
                }).join("")}</div>
                <div class="form-section">单独增开模板</div>
                <div class="diy-grants">${Ys.map(t => {
                  const s = ea.cfg.freeTemplates.includes(t.id);
                  return `<label class="small" style="display:flex;gap:7px;align-items:center"><input type="checkbox" name="templates" value="${a(t.id)}" ${s || (e.grants?.templates || []).includes(t.id) ? "checked" : ""} ${s ? "disabled" : ""}> ${a(t.title)}${m_tpl.has(t.id) ? ' <span class="pill warn">申请</span>' : ""}</label>`;
                }).join("")}</div>
                <label class="small mt8" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="report" ${e.grants?.report ? "checked" : ""}> 单独开放无水印报告</label>
                <label class="small mt8" style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="clearReq" ${o.length ? "checked" : ""}> 保存后将待处理请求标为已办结</label>
                <div class="mt16"><button class="btn sm primary" type="submit">保存兼容授权</button></div>
              </form>
            </details>
          </div>
          <div class="stack">
            <section class="panel"><div class="panel-head"><div><h3>${I("book")} 学生的目标院校（${d.length}）</h3></div></div><div class="list">${d.map(t => `<div class="item"><div class="mark">${I("flag")}</div><div class="main"><div class="title">${a(t.name)} <span class="tiny muted2">${a(t.program || "")}</span></div><div class="meta">${Js[t.stage || 0]} · 截止 ${p(t.deadline)} · ${ua.school(e, t.schoolId) ? "院校库" : "自定义"}</div></div></div>`).join("") || Me("还没有添加院校")}</div></section>
            <section class="panel"><div class="panel-head"><div><h3>${I("user")} 画像与数据统计</h3></div></div><div class="panel-body">${[["目前学校", e.currentSchool], ["目标国家", e.countries], ["语言成绩", e.lang], ["任务进度", `${n.filter(t => "done" === t.status).length} / ${n.length} 已完成`], ["已解锁详查院校", `${ua.openSchools(e).length} 所`]].map(([t, e]) => `<div class="diy-kv"><span>${t}</span><b>${a(e || "—")}</b></div>`).join("")}</div></section>
          </div>
        </div>`;
      }(e.a) : function () {
        const t = ea.d.accounts,
          e = Ra,
          s = t.filter(t => pa(t).length || "booked" === diyEnt(t).voucherState?.status).length,
          i = t.filter(t => "free" !== diyEnt(t).plan || t.grants?.all).length,
          d = t.filter(t => "booked" === diyEnt(t).voucherState?.status).length;
        let n = t.filter(t => "pending" === e.tab ? pa(t).length || "booked" === diyEnt(t).voucherState?.status : "paid" === e.tab ? "free" !== diyEnt(t).plan || t.grants?.all : "expired" === e.tab ? diyEnt(t).readOnly : "off" === e.tab ? !t.active : !0);
        e.q && (n = n.filter(t => (t.name + t.phone).includes(e.q))), n.sort((t, e) => (pa(e).length + ("booked" === diyEnt(e).voucherState?.status ? 2 : 0)) - (pa(t).length + ("booked" === diyEnt(t).voucherState?.status ? 2 : 0)) || String(e.createdAt).localeCompare(String(t.createdAt)));
        const o = (t, s) => `<button class="btn sm ${e.tab === t ? "primary" : ""}" data-act="diy-filter" data-tab="${t}">${s}</button>`;
        return `<div class="page-head"><div><h2>DIY 学员与会员管理<em>DIY 2.0</em></h2><p>管理免费注册学员、365 天付费会员、护航版专家体检券排期及 1:1 全案无损转正</p></div><div class="page-actions"><button class="btn primary" data-act="go" data-href="#/diy-settings">${I("award")} 批量签发渠道兑换码</button></div></div>
        <div class="grid stats">${Je("注册总人数", t.length, "全部 DIY 账号")}${Je("待跟进请求 / 约券", s, d ? `含 ${d} 位护航版预约专家体检` : "学生提交了开通或咨询请求", { cls: s ? "warn" : "" })}${Je("付费会员数", i, "启航 / 进阶 / 护航版")}${Je("已转入全案", t.filter(t => t.convertedTo || t.converted_to).length, "1:1 无损转正学员")}</div>
        <section class="panel"><div class="panel-head" style="flex-wrap:wrap"><div class="row" style="gap:6px;flex-wrap:wrap">${o("pending", `待跟进 ${s}`)}${o("all", `全部 ${t.length}`)}${o("paid", `付费会员 ${i}`)}${o("expired", "已到期只读")}${o("off", "已停用/已转正")}</div><input class="input" style="max-width:240px" placeholder="搜姓名 / 手机号，回车" data-act="diy-search" value="${a(e.q)}"></div>
          <div class="table-wrap"><table><thead><tr><th>DIY 学员</th><th>方向 / 入学季</th><th>院校数</th><th>会员档位与有效期</th><th>待办请求 / 体检券</th><th>最近登录</th><th></th></tr></thead><tbody>${n.map(t => {
            const e = diyEnt(t),
              s = diyPlanMeta(e),
              i = pa(t);
            return `<tr class="click" data-act="go" data-href="#/diy-student/${a(t.id)}"><td><div class="td-main">${a(t.name)} ${t.convertedTo || t.converted_to ? '<span class="pill ok">已转正</span>' : t.active ? "" : '<span class="pill plain">停用</span>'}</div><div class="td-sub">${a(t.phone)} · 注册 ${p(t.createdAt)}</div></td><td class="small">${a(ot(t.majorId))} · ${a(wa(t.level))}<br><span class="td-sub">${a(t.season || "")}</span></td><td>${ea.of("apps", t.id).length}</td><td class="small"><span class="diy-badge ${s.cls}">${a(s.short)}</span><div class="td-sub">${e.expiresAt ? `至 ${p(e.expiresAt)}` : `免费解锁 ${ua.openSchools(t).length} 校`}</div></td><td>${"booked" === e.voucherState?.status ? '<span class="pill warn">已约专家体检券</span> ' : ""}${i.length ? `<span class="pill warn">${i.length} 条请求</span>` : "booked" === e.voucherState?.status ? "" : '<span class="muted2">—</span>'}</td><td class="small">${p(t.lastLogin)}</td><td><button class="btn sm" data-act="go" data-href="#/diy-student/${a(t.id)}">管理 ${I("arrow")}</button></td></tr>`;
          }).join("") || `<tr><td colspan="7">${Me("没有符合筛选条件的 DIY 学员")}</td></tr>`}</tbody></table></div></section>`;
      }();
    } catch (t) {
      console.error(t), i.innerHTML = `<div class="notice err">${I("alert")}<div><strong>页面出错</strong>${a(t.message)}</div></div>`;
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
      return t ? { id: t.id, name: t.name, role: "diy", studentId: t.id, active: !0 } : null;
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
            i.src ||= i.ai ? "AI 建议采纳" : "手动";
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
    aiIt = t => diyModeOn() ? (t ? C[t.platform]?.label || t.name || t.platform || "提交平台" : "提交平台") : It(t),
    ai$t = t => diyModeOn() ? (ha() && (!t || t === ha().id) ? ha().name : String(t || "")) : $t(t);
  try { Object.defineProperty(window, "FQAPP", { value: Object.freeze({ st: aiSt, bt: aiBt, ce: aiCe, se, ae: aiAe, de, ne, oe, Vs, Ae, Jt, Kt, Zt, ft: aiFt, yt, It: aiIt, $t: ai$t, it, dt, ot, wa, X, q, O, F, C, V, c, l, p, u, w, x, mk: i, now: d, server: t }), configurable: false }); } catch (_) {}
}();
