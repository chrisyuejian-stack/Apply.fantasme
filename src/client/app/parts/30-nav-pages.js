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
        desc: `${e?.name || "独立网申院校"} 采用学校自有申请系统${(prof.hasPrescreenVideo || prof.hasPortfolio) && ch.mediaPortals?.length ? `（另含 ${mediaLab}）` : ""}，网申主表、专业材料与奖学金申报常有不同截止要求，提交前请逐项对照。`,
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
