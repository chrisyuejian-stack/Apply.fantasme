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
      se.login(t.dataset.id), location.hash = "#/home", Vs();
    },
    "toggle-nav": () => document.body.classList.toggle("nav-open"),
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
      if ("switch-user" === s) return se.login(e.value), Ae("已切换为 " + ae().name + "（" + A[ae().role].label + "）"), void Rs("#/home");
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
          s = e.value,
          i = dt(s);
        if (i && ke(s) && (document.getElementById("roundHint").textContent = "正在加载院校要求…", Ie(s).then(() => {
          e.isConnected && e.dispatchEvent(new Event("change", {
            bubbles: !0
          }));
        })), t.elements.schoolName.closest(".field").style.display = "__custom" === s ? "" : "none", i) {
          const e = function (t, e) {
            const s = (dt(t)?.system || "").toLowerCase();
            return s.includes("ucas conservatoires") ? "ucas_conservatoires" : s.includes("ucas") ? "ucas_ug" : s.includes("common app") ? "common_app" : (s.includes("直申") || s.includes("direct") || s.includes("portal"), "school_portal");
          }(s);
          t.elements.platform.value = e, document.getElementById("platHint").textContent = `院校库：${i.system}` + (C[e].shared ? " · 共用平台会并入该学生已有的提交记录" : "");
          const d = {
              schoolId: s,
              level: t.elements.level.value,
              majorId: t.elements.majorId.value
            },
            n = mt(d);
          document.getElementById("dlHint").innerHTML = n.map(t => `${t.d ? p(t.d) : "未公布"}${t.p ? " · " + a(t.p) : ""}`).join("<br>") + '<div class="tiny muted2">将作为“待核实”预填</div>';
          const o = f(pt(d).filter(t => "audition" === t.cat || "portfolio" === t.cat).flatMap(t => (t.stages || []).map(t => t.t || rt(t.k)))),
            l = i.notOffered || {},
            r = Object.keys(l).find(t => {
              const [e, s] = t.split(":");
              return ("ALL" === e || e === d.level) && (s === d.majorId || s && "@" === s[0] && ct([s], d.majorId));
            });
          document.getElementById("roundHint").innerHTML = (r ? `<span style="color:var(--err)">注意：${a(l[r])}</span><br>` : "") + (o.length ? "院校库中的考试路径：" + a(o.join(" / ")) : "院校库没有该专业的考试路径，请手动选择。");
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
    })), "function" == typeof fqFeeCloseLightbox && fqFeeCloseLightbox(), Ce(), Vs(), window.scrollTo(0, 0), t && "1" !== document.body?.dataset?.diy && Date.now() - st.lastLoad > 2e4 && st.refresh();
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
.diy-shot{display:block;width:100%;margin-top:14px;padding:0;border:0;border-radius:10px;overflow:hidden;background:#fff;cursor:zoom-in;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.diy-shot img{display:block;width:100%;height:auto}
.diy-promo .cap{font-size:11.5px;opacity:.75;margin-top:8px}
.diy-seg{display:flex;gap:4px;background:#F1EEF4;border-radius:10px;padding:4px;margin-bottom:12px}
.diy-seg button{flex:1;border:0;background:transparent;border-radius:8px;padding:8px;font:inherit;font-size:13px;color:var(--muted);cursor:pointer}
.diy-seg button.on{background:#fff;color:var(--accent);font-weight:800;box-shadow:0 1px 2px rgba(0,0,0,.06)}
.nav-sec{margin:14px 10px 4px;font-size:11px;font-weight:800;letter-spacing:.06em;color:var(--focus)}
.nav-btn.diy-locked{color:#9A93A6}
.diy-lockico{display:inline-flex;margin-left:auto;opacity:.75}.diy-lockico .ui-icon{width:13px;height:13px}
.nav-btn.diy-service{background:linear-gradient(135deg,#F6EEF7,#EFE6F7);color:var(--focus);font-weight:800;margin-top:8px;border:1px solid #E5D4EC}
.diy-badge{display:inline-block;font-size:11px;font-weight:800;color:var(--focus);background:#F6EEF7;border-radius:99px;padding:2px 9px;vertical-align:middle}
.diy-badge.pro{background:#EDE9FE;color:#5B21B6}.diy-badge.vip{background:#FEF3C7;color:#92400E}.diy-badge.ro{background:#FEE2E2;color:#991B1B}
.fq-grad-plum{position:relative;overflow:hidden;flex-shrink:0;background:linear-gradient(135deg,#2D1E4A 0%,#482B72 58%,#6B2D6C 100%);color:#fff;border-radius:18px;box-shadow:0 10px 28px rgba(45,30,74,.18)}
.fq-grad-gold{position:relative;overflow:hidden;flex-shrink:0;background:linear-gradient(135deg,#3E2611 0%,#6A4218 55%,#8B5A23 100%);color:#FEF3C7;border-radius:16px;box-shadow:0 10px 26px rgba(62,38,17,.18)}
.fq-wm-logo{position:absolute;right:-14px;bottom:-14px;width:215px;max-width:52%;height:auto;filter:brightness(0) invert(1);opacity:.085;transform:rotate(-6deg);pointer-events:none;user-select:none;z-index:0}
.fq-grad-inner{position:relative;z-index:1}
.fq-gold-btn{background:#FCD34D!important;color:#3B1F0B!important;border-color:#FCD34D!important;font-weight:800!important}
.fq-gold-btn:hover{background:#FDE68A!important}
.diy-blur{filter:blur(2.6px);opacity:.54;pointer-events:none;user-select:none}
.diy-cover{position:relative;border-radius:14px;overflow:hidden}
.diy-cover>.diy-cover-msg{position:absolute;inset:0;display:grid;place-items:center;padding:16px;background:linear-gradient(180deg,rgba(255,255,255,.35) 0%,rgba(255,255,255,.88) 70%)}
.diy-cover-msg>div{background:#fff;border:2px solid var(--focus);border-radius:16px;padding:18px 20px;font-size:13px;text-align:center;box-shadow:0 12px 32px rgba(59,42,94,.18);max-width:460px;width:100%}
.diy-promo{position:relative;overflow:hidden;flex-shrink:0;background:linear-gradient(135deg,#2D1E4A 0%,#482B72 58%,#6B2D6C 100%);color:#fff;border-radius:16px;padding:18px 20px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;box-shadow:0 8px 24px rgba(45,30,74,.16)}
.diy-promo b{font-size:16px}.diy-promo p{margin:6px 0 0;font-size:12.5px;opacity:.9;line-height:1.68}
.diy-qr{width:96px;height:96px;flex:none;border-radius:10px;background:#fff;border:1px dashed #B9AECB;display:grid;place-items:center;font-size:11px;color:var(--muted);text-align:center;overflow:hidden;padding:4px}
.diy-qr img{width:100%;height:100%;object-fit:contain}
.diy-qr.lg{width:124px;height:124px}
.diy-stage{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.diy-stage button{border:1px solid var(--line);background:#F7F5F9;border-radius:10px;padding:10px 4px;font:inherit;font-size:12.5px;color:var(--muted);cursor:pointer}
.diy-stage button.done{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:700}
.diy-pick{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:1.5px solid var(--line);background:#fff;border-radius:11px;padding:10px 12px;font:inherit;cursor:pointer;margin-top:7px}
.diy-pick.locked{background:#F6F4F8;color:#8A8394}
.diy-pick.sel{border-color:var(--focus);box-shadow:0 0 0 3px rgba(142,47,140,.1);background:#FDFBFF}
.diy-pick .abbr{width:36px;height:36px;border-radius:9px;background:var(--accent);color:#fff;display:grid;place-items:center;font-size:11px;font-weight:800;flex:none}
.diy-pick.locked .abbr{background:#D9D4E0;color:#6B6476}
.diy-tpl{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}
.diy-tpl button{border:1px solid var(--line2);background:#fff;border-radius:10px;padding:9px 11px;font:inherit;font-size:12.5px;text-align:left;cursor:pointer;display:flex;gap:6px;align-items:center}
.diy-tpl button.locked{background:#F6F4F8;color:#8A8394;border-color:#E6E2EA}
.diy-modal-grid{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start}
.diy-modal-grid>.l{flex:7 1 340px;min-width:0}
.diy-modal-grid>.r{flex:5 1 260px;min-width:0;background:#F8F6FB;border:1px solid var(--line);border-radius:14px;padding:15px}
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
.diy-pw-opt{border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:10px 12px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px;transition:border-color .15s}
.diy-pw-opt.on{border-color:var(--focus);background:#FDF9FF;box-shadow:0 0 0 3px rgba(142,47,140,.08)}
.diy-ob-shell{min-height:100vh;background:var(--bg);padding:20px 16px 40px}
.diy-ob-box{max-width:960px;margin:0 auto}
.diy-ob-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:12px}
.diy-ob-step{text-align:left;border:1.5px solid var(--line);background:#F8F6FB;border-radius:11px;padding:8px 10px;font:inherit;cursor:pointer;transition:all .15s}
.diy-ob-step.curr{border-color:var(--focus);background:#FDF8FF;box-shadow:0 0 0 3px rgba(142,47,140,.08)}
.diy-ob-step.done{border-color:#A7F3D0;background:#ECFDF5}
.diy-ob-chip{border:1.5px solid var(--line2);background:#fff;border-radius:99px;padding:5px 13px;font:inherit;font-size:12.5px;font-weight:700;color:var(--fg);cursor:pointer}
.diy-ob-chip.on{background:var(--accent);border-color:var(--accent);color:#fff}
.diy-quest-bar{border:1.5px solid #D8B4FE;background:linear-gradient(90deg,#FAF5FF,#FDF4FF);border-radius:16px;padding:14px 18px;margin-bottom:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}
.diy-quest-prog{height:7px;border-radius:99px;background:#E9D5FF;overflow:hidden;margin-top:7px;max-width:420px}
.diy-quest-prog>i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--focus));border-radius:99px}
.diy-en-box{margin-top:8px;background:#F8F6FB;border:1px dashed #DDD5E7;border-radius:8px;padding:7px 10px;font-size:12px}
.diy-en-box summary{cursor:pointer;color:var(--focus);font-weight:700;user-select:none}
.diy-en-box pre{white-space:pre-wrap;word-break:break-word;font-family:inherit;margin:6px 0 0;color:#463E52;line-height:1.6}
.diy-wm{font-size:11px;color:#9E96AA;letter-spacing:.04em;user-select:none}
.diy-ai-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}
.diy-ai-card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px;text-align:left;cursor:pointer;font:inherit;transition:border-color .15s,box-shadow .15s}
.diy-ai-card:hover{border-color:var(--focus);box-shadow:0 4px 14px rgba(59,42,94,.08)}
.diy-xhs-preview{position:relative;overflow:hidden;background:linear-gradient(145deg,#2E1F47 0%,#51306E 55%,#8E2F8C 100%);color:#fff;border-radius:16px;padding:22px;max-width:420px;margin:0 auto}
.diy-faq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}
.diy-print-wm{display:none}
@media (max-width:680px){.diy-ob-steps{grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}.diy-ob-step span{display:none}}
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
              title: "录制预录像",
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
      const t = await ge.call("GET", "/diy/bootstrap"),
        prevRecs = (ea.reqdb?.records || []).filter(r => diyLoadedSchools.has(r.school)),
        inRecs = t.reqdb?.records || [];
      for (const r of inRecs) r.school && diyLoadedSchools.add(r.school);
      const mergedRecs = inRecs.length ? inRecs : prevRecs;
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
      }, ea.reqdb = Object.assign({}, t.reqdb || { schools: [] }, { taxonomy: Object.assign({ majors: [], levels: [], countries: [], cats: [], stages: [] }, t.reqdb?.taxonomy), records: mergedRecs }), st.reqdb = ea.reqdb, st.lastLoad = Date.now(), Ys = t.templates || [], Ks = t.lockedTemplates || 0, va.id = t.me.id, Vs(), window.FQAI?.refresh?.(), t.me.mustChange && setTimeout(() => ms["diy-pw"](), 50);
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
    return t ? (da ||= ge.call("GET", "/diy-admin/state").then(t => {
      ea.d = {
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
      }, ea.codesSummary = t.codesSummary || null, Ys = t.templates || [];
    }).catch(t => Ae("DIY 数据加载失败：" + t.message, {
      error: !0
    })).finally(() => {
      da = null, daAt = Date.now();
    }), da) : Promise.resolve();
  }
  const oa = t => na().then(() => {
    t && Ae(t), Vs();
  });
  function la() {
    return {
      qr: "",
      shopUrl: "",
      shopLabel: "",
      freeSchools: (it().schools || []).slice().sort((t, e) => (t.order || 0) - (e.order || 0)).slice(0, 3).map(t => t.id),
      freeTemplates: ["dt-ps", "dt-ref", "dt-submit"],
      freeSchoolQuota: 15,
      openRegister: !0,
      serviceTitle: "枫琴英美音乐留学申请服务",
      serviceText: "专属顾问 + 文书老师全程陪跑：选校定位、文书逐稿修改、曲目与录像指导、面试辅导。"
    };
  }
  const diyWmLogo = () => `<img class="fq-wm-logo" src="${a(e)}" alt="" aria-hidden="true">`;
  function diyShopBtn(t = "btn sm", e = "") {
    const s = S(ea.d?.config?.shopUrl || "");
    if (!s) return "";
    const i = (ea.d?.config?.shopLabel || "").trim() || e || "前往小红书 / 微店自助拍码（自动发码）";
    return `<a class="${t}" href="${a(s)}" target="_blank" rel="noopener noreferrer">🛒 ${a(i)} →</a>`;
  }
  function diyEnt(t, e = Date.now()) {
    if (!t) return { plan: "free", planEffective: "free", readOnly: !1, expired: !1, renewingWindow: !1, daysLeft: null, appLimit: 3, schoolQuota: 15, allSchools: !1, allTemplates: !1, multiSubmission: !1, hasRepertoire: !1, hasRecommenders: !1, hasEssayVersions: !1, cleanPdf: !1, hasVoucher: !1, aiFlashLimit: 2, aiProLimit: 0, unlockedSchoolIds: [], voucherState: null, deductionCredit: null };
    if (t.entitlements && "object" == typeof t.entitlements) return t.entitlements;
    const s = t.grants || {},
      a = ea.d?.config || la(),
      i = Number(a.freeSchoolQuota) || 15,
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
      p = {
        free: { app: 3, allS: !1, allT: !1, multi: !1, rep: !1, rec: !1, ver: !1, pdf: !1, vou: !1, fl: 2, pr: 0 },
        starter_599: { app: 30, allS: !0, allT: !0, multi: !0, rep: !1, rec: !1, ver: !1, pdf: !0, vou: !1, fl: 15, pr: 0 },
        pro_899: { app: 30, allS: !0, allT: !0, multi: !0, rep: !0, rec: !0, ver: !0, pdf: !0, vou: !1, fl: 80, pr: 20 },
        escort_1299: { app: 30, allS: !0, allT: !0, multi: !0, rep: !0, rec: !0, ver: !0, pdf: !0, vou: !0, fl: 200, pr: 60 },
        expired: { app: 30, allS: !1, allT: !1, multi: !1, rep: !1, rec: !1, ver: !1, pdf: !1, vou: !1, fl: 0, pr: 0 }
      }[u];
    return {
      plan: n, planEffective: u, expiresAt: s.expires_at || null, daysLeft: r, renewingWindow: c, expired: l, readOnly: l,
      cycleKey: s.cycle_key || ("free" === n ? "free" : n), appLimit: p.app, schoolQuota: p.allS ? 9999 : i,
      allSchools: p.allS, allTemplates: p.allT, multiSubmission: p.multi, hasRepertoire: p.rep, hasRecommenders: p.rec,
      hasEssayVersions: p.ver, cleanPdf: p.pdf || !!s.report && !l, hasVoucher: p.vou,
      aiFlashLimit: l ? 0 : p.fl + (Number(s.addon_ai_flash) || 0),
      aiProLimit: l ? 0 : p.pr + (Number(s.addon_ai_pro) || 0),
      unlockedSchoolIds: d, voucherState: s.voucher_state || null, deductionCredit: s.deduction_credit || null
    };
  }
  function diyPlanMeta(t) {
    const e = t?.planEffective || "free";
    return "escort_1299" === e ? { name: "DIY 护航版 ¥1299", short: "护航版", cls: "vip" } : "pro_899" === e ? { name: "DIY 进阶版 ¥899", short: "进阶版", cls: "pro" } : "starter_599" === e ? { name: "DIY 启航版 ¥599", short: "启航版", cls: "" } : "expired" === e ? { name: "已到期 · 只读保护", short: "只读保护", cls: "ro" } : { name: "DIY 免费版", short: "免费版", cls: "" };
  }
  function diyMaskPhone(t) {
    const e = String(t?.phone || "");
    return e.length >= 7 ? e.slice(0, 3) + "****" + e.slice(-4) : e || "DIY";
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
    const e = ea.cfg.qr;
    return `<div class="diy-qr ${t}">${e ? `<img src="${a(e)}" alt="枫琴顾问二维码">` : "顾问二维码<br>（主管后台上传）"}</div>`;
  }
  let diyObSeq = 0;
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
    if (/欧洲|德国|奥地利|法国|意大利|瑞士/i.test(s) && /德国|奥地利|法国|意大利|瑞士|欧洲|荷兰|芬兰/i.test(a)) return !0;
    if (/澳洲|澳大利亚|加拿大/i.test(s) && /澳|加拿大|Canada|Australia/i.test(a)) return !0;
    return a && s.includes(a);
  }
  function diyBuildObPitfalls(t, e) {
    const s = e?.schoolId ? dt(e.schoolId) : null,
      a_sys = e?.system || s?.system || "",
      i = diyPrimaryDeadline(t, e).date || e?.deadline || c(l(), 60),
      d = diyLangCheck(t, e),
      n = /英国|UK/i.test(s?.country || "") || /ucas/i.test(a_sys),
      o = [];
    if (n) {
      o.push({
        badge: "高危双截止错位",
        title: "英系音乐学院 UCAS 主网申与 Acceptd 预审录像往往分两次截止",
        desc: `${e?.name || "该院校"}通常需先在 UCAS Conservatoires 锁定主网申报名，再单独于 Acceptd 或学院端口上传预审视频（两者常相差数周至两个月），切勿按最晚视频日期倒推网申！`,
        task: `【AI避坑】核实 ${e?.name || "本校"} UCAS 主网申与预审视频两个独立截止日`,
        due: c(i, -21)
      });
    } else {
      o.push({
        badge: "多通道漏项提醒",
        title: "留意主网申、预审作品集（Acceptd）与奖学金表的独立截止项",
        desc: `${e?.name || "美欧音乐学院"}常将主申请表、Prescreening 预审视频及 Financial Aid 奖学金申报拆为不同入口，漏勾一项即可能丧失预审或奖学金资格。`,
        task: `【AI避坑】逐一核对 ${e?.name || "本校"} 主网申、预审录像通道与奖学金申报截止`,
        due: c(i, -21)
      });
    }
    o.push({
      badge: "跨校曲目红线",
      title: /英国/.test(t.countries || "") && /美国/.test(t.countries || "") ? "英美混申预审曲目单不可 100% 直接照搬复用" : "预审与终审曲目须逐条核对时期覆盖、排除曲号与不剪辑规定",
      desc: "各音乐学院对巴洛克复调、古典奏鸣曲指定乐章/排除曲号、浪漫派练习曲及 Post-1950 现当代作品要求差异显著，且普遍要求单曲一镜到底（Unedited single take）。",
      task: `【AI避坑】对照官方英文原文核查 ${e?.name || "本校"} 预审曲目时期、时长与机位要求`,
      due: c(i, -35)
    });
    o.push("gap" === d.status ? {
      badge: "语言分差预警",
      title: d.text,
      desc: "音乐学院专业面试通过后若语言未达直录或语言班底线，仍可能无法换取无条件录取，建议尽早锁定重考场次与最晚补交语言日。",
      task: `【AI避坑】规划语言冲刺重考时间，确认 ${e?.name || "本校"} 最晚补交语言成绩期限`,
      due: c(i, -15)
    } : {
      badge: "推荐信网推防漏",
      title: "多校联申时须向推荐教授清晰区分共用平台与独立院校网推邮件",
      desc: "UCAS Conservatoires 为共用推荐信通道，而美系及独立院校每申一所都会给老师发一封独立上传链接，极易被教授误认为重复邮件而漏传。",
      task: `【AI避坑】提前与 2 位推荐老师确认 ${e?.name || "本校"} 推荐信接收邮箱与网推通道`,
      due: c(i, -28)
    });
    return o;
  }
  function $a(t) {
    return t ? (t.name || t.schoolName || "") + (t.program ? " · " + t.program : "") : "所有院校共用";
  }
  function diyAppTasks(t, e) {
    return ea.of("tasks", t.id).filter(t => (t.appId || t.applicationId || "") === e);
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
      shared: /ucas|common\s*app/i.test(e.system || ""),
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
    let s = e.match(/ielts[^0-9]*([0-9](?:\.[05])?)(?:[^0-9]+([0-9](?:\.[05])?))?/i);
    if (!s && /^\s*([4-9]\.[05])(?:\s*[（(,/]\s*([4-9]\.[05]))?/.test(e)) s = e.match(/^\s*([4-9]\.[05])(?:\s*[（(,/]\s*([4-9]\.[05]))?/);
    return s ? { o: parseFloat(s[1]), m: s[2] ? parseFloat(s[2]) : null } : null;
  }
  function diyLangOptsOf(t, e) {
    return fa(t, e).filter(t => "english" === t.cat && (t.ielts || []).length).flatMap(s => s.ielts.filter(s => !s.mj || ct(s.mj, e.majorId || t.majorId)).map(t => ({
      o: t.o,
      m: t.m,
      label: t.p
    })));
  }
  function diyLangCheck(t, e, s) {
    const a = s || e?.reqConfirmed?.lang || diyLangOptsOf(t, e)[0] || null;
    if (!a) return { status: "info", text: t.lang ? `已登记 ${t.lang}（本校语言条款无固定结构化分档，请对照英文原文核实）` : "尚未登记语言成绩（可在「我的资料」填写）" };
    if (!t.lang) return { status: "warn", text: `目标档位 ${a.label}（IELTS ${a.o} / 单项 ${a.m}），你尚未登记语言成绩` };
    const i = diyParseIelts(t.lang);
    if (!i) return { status: "info", text: `已登记「${t.lang}」· 目标 ${a.label}（IELTS ${a.o} / 单项 ${a.m}），非雅思成绩请对照院校换算表核实` };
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
        meta: $a(s.find(t => t.id === (i.appId || i.applicationId))) + " · " + p(a),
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
          level: i.verified ? "err" : "warn",
          cert: i.verified ? "sure" : "check",
          text: `${a.name} ${i.verified ? "已过已核实截止日期，仍未提交" : "参考截止日期已过（日期尚未标为已核实）"}`,
          meta: "截止 " + p(i.date) + (i.verified ? " · 已核实" : " · 待官网核实"),
          href: "#/app/" + a.id
        });
        else if (!n && d <= 30) e.push({
          level: "warn",
          cert: i.verified ? "sure" : "check",
          text: `距 ${a.name} 截止还有 ${d} 天，尚未完成提交`,
          meta: "截止 " + p(i.date) + (i.verified ? " · 已核实" : " · 待核实"),
          href: "#/app/" + a.id
        });
        else if (!n && !i.verified) e.push({
          level: "info",
          cert: "check",
          text: `${a.name} 的截止日期（${p(i.date)}）尚未核实本季官网`,
          meta: "在「院校详情 · 概览」核对官网后标为已核实",
          href: "#/app/" + a.id
        });
      } else e.push({
        level: "info",
        cert: "check",
        text: `${a.name} 截止日期未公布或未填写`,
        meta: "在「院校详情 · 概览」补充提交项与日期",
        href: "#/app/" + a.id
      });
      if (ua.school(t, a.schoolId)) {
        if (!a.reqConfirmed) e.push({
          level: "info",
          cert: "check",
          text: `${a.name} 尚未勾选确认适用条款`,
          meta: "在「院校要求」标签页核对原文并生成任务",
          href: `#/app/${a.id}/requirements`
        });
        const s = diyLangCheck(t, a);
        "gap" === s.status && e.push({
          level: "warn",
          cert: "sure",
          text: `${a.name} ${s.text}`,
          meta: "语言分档差距预警",
          href: `#/app/${a.id}/requirements`
        });
      }
    }
    !t.lang && s.length && e.push({
      level: "warn",
      cert: "check",
      text: "语言成绩未登记",
      meta: "在「我的资料」填写后可自动比对已选语言档位",
      href: "#/profile"
    });
    const i = { err: 0, warn: 1, info: 2 };
    return e.sort((t, e) => i[t.level] - i[e.level]);
  }
  const ya = t => `<div class="item click" data-act="go" data-href="${a(t.href)}"><div class="mark ${"info" === t.level ? "" : t.level}">${I("err" === t.level ? "alert" : "warn" === t.level ? "clock" : "flag")}</div><div class="main"><div class="title"><span class="pill ${"sure" === t.cert ? "err" === t.level ? "err" : "warn" : "plain"}" style="margin-right:6px">${"sure" === t.cert ? "确定项" : "待核实"}</span>${a(t.text)}</div><div class="meta">${a(t.meta)}</div></div></div>`;
  function diyTopBanner(t, e) {
    return e.readOnly ? `<div class="diy-banner ro diy-noprint"><div><b>会员已到期 · 只读保护模式</b>（到期于 ${p(e.expiresAt)}）<br><span class="small">你的历史申请、文书、曲目单及到期前已解锁的院校要求永久保留可读，绝不自动删除；续费或兑换 365 天会员码后立即恢复全部编辑权限。</span></div><div class="row" style="gap:8px"><button class="btn sm" data-act="diy-export">${I("download")} 导出 JSON 备份</button><button class="btn sm" data-act="go" data-href="#/report">带水印归档打印</button><button class="btn sm primary" data-act="go" data-href="#/membership">续费恢复 365 天写入</button></div></div>` : e.renewingWindow ? `<div class="diy-banner renew diy-noprint"><div><b>会员 30 天续航提醒</b> · 当前 ${diyPlanMeta(e).name} 还剩 <b>${e.daysLeft}</b> 天（${p(e.expiresAt)} 到期）<br><span class="small">到期后将自动转为「停写不停看」只读保护，数据不删；建议提前导出备份，或同档续费顺延 +365 天。</span></div><div class="row" style="gap:8px"><button class="btn sm" data-act="diy-export">${I("download")} 导出备份</button><button class="btn sm primary" data-act="go" data-href="#/membership">顺延 +365 天</button></div></div>` : "";
  }
  function diyClauseEnBox(t) {
    const e = [t.en, ...(t.stages || []).map(t => t.en ? `[${t.t || rt(t.k)}] ${t.en}` : "")].filter(Boolean).join("\n\n").trim();
    return e ? `<details class="diy-en-box"><summary>查看官方英文原文（防机器归纳偏差）</summary><pre>${a(e)}</pre></details>` : "";
  }
  function diyAppPage(t, e, s = "overview") {
    const d = ea.d.apps.find(s => s.id === e && s.acct === t.id);
    if (!d) return Me("找不到该申请");
    const n = diyEnt(t),
      o = !n.readOnly,
      l = ua.school(t, d.schoolId),
      r = d.schoolId ? dt(d.schoolId) : null,
      c = r || ca().find(t => t.en === d.name || t.zh === d.name) || null,
      m = diyPartsOf(t, d),
      g = diyPrimaryDeadline(t, d),
      k = diyAppTasks(t, d.id).sort((t, e) => $(diyTaskDue(t), diyTaskDue(e))),
      w_rounds = ea.of("rounds", t.id).filter(t => t.applicationId === d.id),
      w_reps = ea.of("repertoire", t.id).filter(t => (t.applicationIds || []).includes(d.id)),
      w_tabs = [
        ["overview", "概览"],
        ["requirements", "院校要求", l && !d.reqConfirmed ? { n: "!", hot: !0 } : null],
        ["audition", "考试与曲目", w_rounds.length + w_reps.length || (n.hasRepertoire ? null : "🔒")],
        ["files", "文书与材料"]
      ],
      curTab = w_tabs.some(t => t[0] === s) ? s : "overview";
    let body = "";
    if ("requirements" === curTab) {
      if (l && diyNeedSchoolLoad(t, d.schoolId)) {
        diyLoadSchool(d.schoolId);
        body = `<div class="panel-body">${Me("正在按需加载该校要求记录…")}</div>`;
      } else if (l && r) {
        const e = fa(t, d),
          s = mt({ schoolId: d.schoolId, level: d.level || t.level, majorId: d.majorId || t.majorId }),
          i = d.reqConfirmed,
          u = new Set(i?.ids ? i.ids : e.map(t => t.id)),
          v = diyLangOptsOf(t, d),
          b = i?.lang,
          $ = diyWatermarks.get(d.schoolId) || diyMaskPhone(t);
        body = `<form class="panel-body stack" id="diyReqForm" data-id="${a(d.id)}">
          ${i ? `<div class="notice ok">${I("check")}<div><strong>已于 ${a(p(i.at))} 核对确认本校要求</strong>如官网要求有更新，可调整下方条款勾选或语言档位后重新确认，并在弹窗中预览要补充的任务（已有任务自动去重）。</div></div>` : `<div class="notice">${I("alert")}<div><strong>请逐条核对适用本项目的要求</strong>音乐院校不同系别/曲目方向常有弹性条款：勾选适用项、展开核对英文原文与官网链接，确认后先预览待办再勾选生成。</div></div>`}
          <div class="card"><div class="row between"><b class="small" style="color:var(--accent)">院校信息</b><div class="row" style="gap:8px"><span class="diy-wm">快照水印：${a($)}</span>${S(r.web) ? `<a class="btn sm" href="${a(S(r.web))}" target="_blank" rel="noopener">院校官网 ${I("external")}</a>` : ""}</div></div>
            <div class="kv-grid mt8"><div class="kv"><div class="k">默认申请系统</div><div class="v">${a(r.system || "—")}</div></div><div class="kv"><div class="k">中国考点 / 面试信息</div><div class="v">${a(r.china || "以官网当年通知为准")}</div></div><div class="kv"><div class="k">院校库核实批次</div><div class="v">${a(r.verified || "—")} · ${a(r.cycle || "")}</div></div></div></div>
          <div class="card"><b class="small" style="color:var(--accent)">院校库参考截止日期</b>
            <div class="stack tight mt8">${s.map(t => `<div class="row" style="flex-wrap:wrap;gap:8px"><b class="${h(t.d)}">${t.d ? p(t.d) : "官网未公布"}</b><span class="small muted">${a(t.p || "通用截止")}</span>${o && t.d ? (m.length ? m : [{ id: "primary", label: "主申请", platformName: d.system || r.system || "主申请" }]).map(e => `<button type="button" class="btn sm" data-act="diy-deadline-adopt" data-id="${a(d.id)}" data-part="${a(e.id)}" data-date="${a(t.d)}">采用到「${a(e.label)}」并标为已核实</button>`).join("") : ""}</div>`).join("") || '<span class="small muted2">院校库暂无固定截止日期，请以官网本季公布为准并在「概览」记录。</span>'}
            <div class="tiny muted2">当前本校提交项：${m.map(t => `${a(t.label)}（${a(t.platformName)}）：${t.deadline?.date ? p(t.deadline.date) + (t.deadline.verified ? " [已核实]" : " [待核实]") : "未公布/未填"}`).join("；") || "尚未设置提交项"}</div></div></div>
          ${v.length ? `<div class="card"><b class="small" style="color:var(--accent)">语言要求分档比对</b><div class="tiny muted2">同一院校不同学位/方向常有不同语言线，可选择本申请适用的一档进行比对：</div>
            <div class="stack tight mt8">${v.map((t, e) => `<label class="row small"><input type="radio" name="lang" value="${e}" ${(b ? b.label === t.label : 0 === e) ? "checked" : ""} ${o ? "" : "disabled"}> <b>${a(t.label)}</b> · IELTS 总分 ${a(t.o)} / 单项 ${a(t.m)}</label>`).join("")}</div>
            ${(() => { const e = diyLangCheck(t, d, b || v[0]); return `<div class="gap ${"ok" === e.status ? "ok" : "gap" === e.status ? "err" : "warn"}">${a(e.text)}</div>`; })()}</div>` : `<div class="card"><b class="small" style="color:var(--accent)">语言要求说明（非单一固定分数线）</b><div class="small muted mt8">该院校/专业未设单一结构化雅思总分框（例如采取面试综合评估、多语种或按方向豁免），系统不强套死板分值；请直接对照下方语言条款及官方英文原文核对。</div></div>`}
          <div class="stack tight"><div class="row between"><b class="small" style="color:var(--accent)">要求条款明细（${e.length} 条）</b><button type="button" class="btn sm" data-act="diy-ai-open" data-app="${a(d.id)}" data-prompt="${a(`请结合 ${d.name} (${d.program || ot(t.majorId)}) 的院校库要求，帮我梳理容易遗漏的曲目、提交平台和截止注意事项。`)}">AI 帮我解读条款</button></div>
            ${e.map(t => `<div class="req ${u.has(t.id) ? "" : "off"}"><div class="req-head">${o ? `<input type="checkbox" name="ids" value="${a(t.id)}" ${u.has(t.id) ? "checked" : ""}>` : ""}<div style="flex:1;min-width:0">
              <div class="row" style="flex-wrap:wrap;gap:6px"><span class="pill info plain">${a(lt(t.cat))}</span><b class="small">${a(t.prog || "")}</b><span class="tiny muted2">核实于 ${a(t.verified || "—")}</span></div>
              ${t.zh ? y(t.zh) : ""}
              ${(t.stages || []).map(t => `<div class="stage-box"><b>${a(t.t || rt(t.k))}</b>${y(t.zh)}</div>`).join("")}
              ${diyClauseEnBox(t)}
              ${(t.src || []).filter(t => S(t)).length ? `<div class="row mt8" style="flex-wrap:wrap;gap:6px">${t.src.filter(t => S(t)).map((e, s) => `<a class="btn sm" href="${a(S(e))}" target="_blank" rel="noopener">官方来源${t.src.length > 1 ? " " + (s + 1) : ""} ${I("external")}</a>`).join("")}</div>` : ""}
            </div></div></div>`).join("") || Me("院校库暂无与你当前层次/专业完全匹配的细分记录", "可在下方自由备注补充官网要求，或调整个人资料中的层次/专业方向。")}</div>
          ${o ? `<div class="row" style="flex-wrap:wrap;gap:10px"><button type="button" class="btn primary" data-act="diy-req-confirm" data-id="${a(d.id)}">${I("check")} ${i ? "重新确认勾选要求，并预览待补充任务" : "确认勾选要求，并预览可生成的任务"}</button><span class="tiny muted2">不会直接覆盖你已有的任务，弹窗中可逐条勾选</span></div>` : ""}
          <input type="hidden" id="diyLangOpts" value="${a(JSON.stringify(v))}">
        </form>`;
      } else if (c && !l) {
        const e = n.unlockedSchoolIds.length,
          s = !n.readOnly && !n.allSchools && e < n.schoolQuota;
        body = `<div class="panel-body stack"><div class="diy-cover"><div class="diy-blur diy-req" style="padding:12px"><h4>预审与现场考试曲目（中英双语核实）</h4><div>巴洛克复调、古典奏鸣曲指定乐章、浪漫派炫技练习曲及现当代曲目背谱与时长红线……</div><h4>双平台提交与截止</h4><div>UCAS 主申请平台与 Acceptd 预录像系统分别截止，推荐信独立网推通道……</div><h4>语言分档与最晚补交期限</h4><div>各学位层次总分、单项豁免及面试通过后补交语言成绩最后节点……</div></div><div class="diy-cover-msg"><div><span class="diy-badge">官方条款库已收录</span><h4 style="margin:6px 0 4px;color:var(--accent);font-size:15px">解锁「${a(c.en)}」官方完整要求</h4><div class="small muted">${s ? `免费版可自选永久解锁 ${n.schoolQuota} 所院校要求详查（当前已用 ${e} / ${n.schoolQuota} 所，解锁后永久保留、只增不减）` : n.readOnly ? "当前处于到期只读保护模式，仅可查看历史已解锁院校" : `你已用满免费 ${n.schoolQuota} 所详查额度；升级启航版 ¥599 即可无限畅查整座英美欧音乐院校库`}</div><div class="row mt8" style="justify-content:center;gap:8px;flex-wrap:wrap">${s ? `<button class="btn sm primary" data-act="diy-unlock-school" data-school="${a(c.id)}" data-app="${a(d.id)}">免费永久解锁本校（剩 ${n.schoolQuota - e} 所）</button>` : `<button class="btn sm primary" data-act="diy-paywall" data-key="library_quota" data-ref="${a(c.id)}">输入兑换码 / 解锁整座院校库 (¥599+)</button>`}</div></div></div></div></div>`;
      } else {
        body = `<div class="panel-body stack">
          <div class="notice info">${I("book")}<div><strong>手动添加 / 库外小众院校自由核对模式</strong>院校库未收录或官网本季要求特殊时，无需硬套固定表单：你可在下方保存官网要求链接与原文摘录，或把英文要求粘贴给 AI 拆解成待办任务。</div></div>
          <form class="card stack tight" id="diyCustomReqForm" data-id="${a(d.id)}">
            <b class="small" style="color:var(--accent)">官网要求链接与自由摘录</b>
            <div class="form-grid mt8">${Le("customReqUrl", "官方要求网页链接（http/https）", d.customReqUrl || "", "url", { full: !0, placeholder: "https://..." })}${Le("customReqNote", "要求摘录 / 曲目与材料备注（最多 4000 字）", d.customReqNote || "", "textarea", { full: !0, rows: 7, placeholder: "可直接粘贴官网对预录像曲目、推荐信封数、面试日期或作品集格式的原文说明…" })}</div>
            ${o ? `<div class="row mt8" style="flex-wrap:wrap;gap:8px"><button class="btn primary" type="submit">${I("check")} 保存官网要求备注</button><button class="btn" type="button" data-act="diy-ai-paste" data-app="${a(d.id)}">粘贴官网英文让 AI 拆解任务</button><button class="btn" type="button" data-act="diy-req-plan" data-id="${a(d.id)}">按通用申请模板预览补充任务</button></div>` : ""}
          </form>
        </div>`;
      }
    } else if ("audition" === curTab) {
      if (!n.hasRepertoire && !w_rounds.length && !w_reps.length) {
        body = `<div class="panel-body"><div class="diy-cover" style="min-height:310px"><div class="diy-blur stack tight" style="padding:10px">
          <div class="row between small"><b>跨校预审/终审曲目复用统筹表（共 5 首 · 合计 42'15"）</b><span class="pill err">AI 检测：美系院校缺 1 首 Post-1950 现当代作品</span></div>
          <div class="card" style="padding:10px 12px"><b>J.S. Bach</b> · Prelude &amp; Fugue in B-flat minor, BWV 867（巴洛克 · 6'30"） · <span style="color:var(--ok);font-weight:700">已背谱 · 同时复用 RCM / RAM / Juilliard / NEC</span></div>
          <div class="card" style="padding:10px 12px"><b>L.v. Beethoven</b> · Sonata No.23 in F minor, Op.57 "Appassionata"（古典全乐章 · 23'00"） · <span style="color:var(--ok);font-weight:700">已录制 · 符合曲号要求</span></div>
          <div class="card" style="padding:10px 12px"><b>F. Chopin</b> · Etude in C-sharp minor, Op.10 No.4（浪漫派炫技练习曲 · 2'15"） · <span style="color:var(--focus);font-weight:700">打磨中 · 预审+终审</span></div>
          <div class="card" style="padding:10px 12px"><b>预审录像（Acceptd）</b> · 2026-12-01 截止 · <b>现场终审（London / New York）</b> · 2027-02 等待邀请</div>
        </div><div class="diy-cover-msg"><div>
          <span class="diy-badge pro">🔥 82% 多校联申学员为此升级</span>
          <h4 style="margin:8px 0 5px;color:var(--accent);font-size:15.5px">解锁「跨校曲目统筹表 + 考试轮次 + AI 合规核对」</h4>
          <div class="small muted" style="line-height:1.65">多校联申最怕曲目混用漏时期或撞上排除曲号！开启进阶版即可统计每首曲目复用了哪几所学校、背谱与录制进度，并让 AI 逐条对照官方英文曲目要求排雷。</div>
          <div class="row mt16" style="justify-content:center;gap:8px;flex-wrap:wrap">
            <button class="btn sm primary" data-act="diy-paywall" data-key="repertoire">输入兑换码 / 解锁进阶版 ¥899 →</button>
            <button class="btn sm" data-act="diy-paywall" data-key="escort_voucher">或选 ¥1,299 含资深导师审曲目单（可全额抵扣）</button>
          </div>
        </div></div></div></div>`;
      } else {
        const e = fa(t, d).filter(t => ["audition", "portfolio"].includes(t.cat)),
          s = { todo: ["选曲中", "plain"], practicing: ["排练/打磨", "info"], recorded: ["已录制", "blue"], ready: ["已定稿", "ok"] };
        body = `<div>
          <div class="panel-head"><div><h3>考试 / 录像 / 面试轮次</h3><p>自由登记预审录像、作品集、现场或线上面试，不限制轮次形态</p></div>${o && n.hasRepertoire ? `<button class="btn sm primary" data-act="diy-round-new" data-app="${a(d.id)}">${I("plus")} 添加轮次</button>` : ""}</div>
          ${w_rounds.length ? `<div class="table-wrap"><table><thead><tr><th>轮次类型</th><th>平台 / 考点</th><th>截止日期</th><th>考试日期</th><th>状态</th><th>备注</th><th></th></tr></thead><tbody>${w_rounds.map(t => {
            const e = M(t.kind), s = e[t.status] || [t.status || "准备中", "plain"];
            return `<tr><td class="td-main">${a(L[t.kind]?.label || t.kind)}</td><td class="small">${a([t.platform, t.location].filter(Boolean).join(" · ") || "—")}</td><td>${t.deadline ? p(t.deadline) : '<span class="muted2">待定</span>'}</td><td>${t.date ? p(t.date) : '<span class="muted2">待定</span>'}</td><td><span class="pill ${s[1]}">${a(s[0])}</span></td><td class="small">${a(t.note || "")}</td><td>${o && n.hasRepertoire ? `<button class="btn sm ghost" data-act="diy-round-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`;
          }).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("还没有添加考试轮次", "如预审录像（Acceptd）、作品集初审、现场/线上终审或面试")}</div>`}
          <div class="panel-head" style="border-top:1px solid var(--line)"><div><h3>本校曲目 / 作品单</h3><p>时长与轮次均为自由选填；可一键调用 AI 对照院校曲目条款</p></div><div class="row" style="gap:6px">${w_reps.length && l ? `<button class="btn sm" data-act="diy-ai-rep" data-app="${a(d.id)}">AI 对照曲目要求</button>` : ""}${o && n.hasRepertoire ? `<button class="btn sm primary" data-act="diy-rep-new" data-app="${a(d.id)}">${I("plus")} 添加曲目 / 作品</button>` : ""}</div></div>
          ${w_reps.length ? `<div class="table-wrap"><table><thead><tr><th>作曲家 / 类别</th><th>曲目 / 作品名称</th><th>时长（选填）</th><th>适用轮次</th><th>状态</th><th>录像外链</th><th></th></tr></thead><tbody>${w_reps.map(t => {
            const e = s[t.status] || [t.status || "排练中", "info"];
            return `<tr><td class="td-main">${a(t.composer)}</td><td><div>${a(t.title)}</div>${t.note ? `<div class="td-sub">${a(t.note)}</div>` : ""}</td><td class="small">${a(t.duration || "—")}</td><td class="small">${a(t.round || "通用")}</td><td><span class="pill ${e[1]}">${a(e[0])}</span></td><td>${S(t.link) ? `<a href="${a(S(t.link))}" target="_blank" rel="noopener">打开外链</a>` : '<span class="muted2">—</span>'}</td><td>${o && n.hasRepertoire ? `<button class="btn sm ghost" data-act="diy-rep-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`;
          }).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("还没有登记本校曲目", "添加曲目后可跨校复用，也能让 AI 核对时期与时长合规性")}</div>`}
          ${e.length ? `<details class="panel-body" style="border-top:1px solid var(--line)"><summary class="small" style="cursor:pointer;color:var(--accent);font-weight:700">展开对照本校考试 / 作品集原文条款（${e.length} 条）</summary><div class="stack tight mt8">${e.map(t => `<div class="req"><b class="small">${a(t.prog || lt(t.cat))}</b>${t.zh ? y(t.zh) : ""}${(t.stages || []).map(t => `<div class="stage-box"><b>${a(t.t || rt(t.k))}</b>${y(t.zh)}</div>`).join("")}${diyClauseEnBox(t)}</div>`).join("")}</div></details>` : ""}
        </div>`;
      }
    } else if ("files" === curTab) {
      const e = ea.of("docs", t.id).filter(t => !(t.applicationIds || []).length || (t.applicationIds || []).includes(d.id)),
        s = ea.of("mats", t.id).filter(t => !(t.applicationIds || []).length || (t.applicationIds || []).includes(d.id)),
        i = { todo: ["未开始", "plain"], doing: ["准备中", "warn"], collecting: ["收集中", "warn"], done: ["已就绪", "ok"], approved: ["已定稿", "ok"] };
      body = `<div>
        <div class="panel-head"><div><h3>关联文书（在线 ≤ 5,000 词 + 云盘外链）</h3><p>包含通用母版文书与本校专属补充文书</p></div>${o ? `<button class="btn sm primary" data-act="diy-doc-new" data-app="${a(d.id)}">${I("plus")} 新建本校文书</button>` : ""}</div>
        <div class="list">${e.map(e => {
          const s = ea.of("versions", t.id).filter(t => t.documentId === e.id).length;
          return `<div class="item click" data-act="diy-doc-edit" data-id="${a(e.id)}"><div class="mark">${I("file")}</div><div class="main"><div class="title">${a(e.title)} ${(e.applicationIds || []).includes(d.id) ? '<span class="pill info plain">本校专属</span>' : '<span class="pill plain">通用</span>'} ${s ? `<span class="tag">V${s}</span>` : ""}</div><div class="meta">${a(F[e.type]?.label || "申请文书")} · ${e.text ? w(e.text) + " / 5000 词" : "未写在线正文"}${S(e.link) ? " · 已挂云盘外链" : ""} · 更新于 ${m(e.updatedAt)}</div></div></div>`;
        }).join("") || `<div class="panel-body">${Me("暂无关联文书")}</div>`}</div>
        <div class="panel-head" style="border-top:1px solid var(--line);flex-wrap:wrap"><div><h3>材料与录像外链清单（零服务器传文件 · 纯 http/https 云盘链接）</h3><p>支持百度网盘 / 阿里云盘 / Google Drive / OneDrive / Dropbox 等分享链接；系统绝不抓取网盘内容</p></div>${o ? `<div class="row" style="gap:6px;flex-wrap:wrap">${["预录像网盘链接", "中英文成绩单", "语言成绩单", "艺术简历 CV", "作品集链接"].map(t => `<button class="btn sm" data-act="diy-mat-new" data-app="${a(d.id)}" data-title="${a(t)}">+ ${a(t)}</button>`).join("")}<button class="btn sm primary" data-act="diy-mat-new" data-app="${a(d.id)}">${I("plus")} 自定义材料</button></div>` : ""}</div>
        <div class="table-wrap"><table><thead><tr><th>材料名称</th><th>适用范围</th><th>状态</th><th>外部云盘链接</th><th>备注</th><th></th></tr></thead><tbody>${s.map(t => {
          const e = i[t.status] || ["未开始", "plain"];
          return `<tr><td class="td-main">${a(t.title)}</td><td class="small">${(t.applicationIds || []).includes(d.id) ? "本校专属" : "通用材料"}</td><td><span class="pill ${e[1]}">${e[0]}</span></td><td>${S(t.link) ? `<a href="${a(S(t.link))}" target="_blank" rel="noopener noreferrer">打开云盘 ${I("external")}</a>` : '<span class="muted2">未填外链</span>'}</td><td class="small">${a(t.note || "")}</td><td>${o ? `<button class="btn sm ghost" data-act="diy-mat-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`;
        }).join("") || `<tr><td colspan="6">${Me("还没有登记申请材料")}</td></tr>`}</tbody></table></div>
      </div>`;
    } else {
      const e = diyLangCheck(t, d),
        s = ea.of("apps", t.id),
        i = ea.of("activity", t.id).filter(t => t.applicationId === d.id).sort((t, e) => String(e.at).localeCompare(String(t.at))).slice(0, 8),
        r = B[d.outcome?.type || "pending"] || B.pending,
        c = P[d.decision?.type || "pending"] || P.pending;
      body = `<div class="panel-body"><div class="grid cols-main">
        <div class="stack">
          <div class="card">
            <div class="fact"><span>提交项与平台</span><div class="stack tight">
              ${m.map(t => {
                const e = _[t.status] || _.not_started,
                  a_peers = t.sub && t.shared ? s.filter(e => e.id !== d.id && diyPartsOf(ha(), e).some(e => e.submissionId === t.submissionId)) : [];
                return `<div class="card" style="padding:10px 12px">
                  <div class="row between" style="flex-wrap:wrap;gap:6px"><div class="row" style="gap:6px;flex-wrap:wrap"><span class="tag">${a(t.label)}</span><b class="small">${a(t.platformName)}</b><span class="pill ${e[1]}">${a(e[0])}</span></div>
                    ${o ? `<button class="btn sm ghost" data-act="diy-part-edit" data-id="${a(d.id)}" data-part="${a(t.id)}">${I("edit")} 编辑平台/日期</button>` : ""}</div>
                  <div class="row mt8" style="gap:8px;flex-wrap:wrap"><span class="tiny muted2">截止日期</span>${t.deadline?.date ? `<b class="small ${["submitted", "received"].includes(t.status) ? "" : h(t.deadline.date, 14)}">${p(t.deadline.date)}</b><span class="tiny muted2">${v(t.deadline.date)}</span>` : '<span class="small date-warn">未公布 / 待填</span>'}<span class="pill ${t.deadline?.verified ? "ok" : "warn"}">${t.deadline?.verified ? "已核实官网" : "待核实"}</span>${t.deadline?.note ? `<span class="tiny muted2">${a(t.deadline.note)}</span>` : ""}</div>
                  ${t.sub && (t.sub.submittedAt || t.sub.ref) ? `<div class="tiny muted2 mt8">${t.sub.submittedAt ? "提交于 " + p(t.sub.submittedAt) : ""}${t.sub.ref ? " · 申请编号 " + a(t.sub.ref) : ""}</div>` : ""}
                  ${t.shared ? `<div class="tiny muted mt8">${I("link")} 共用平台机制：${a_peers.length ? `与 ${a(a_peers.map(t => t.name).join("、"))} 共用同一套基础申请表与推荐信` : "后续添加同平台院校可一键关联共用提交状态"}；注意预审录像通常仍需在 Acceptd / 自有系统单独提交。</div>` : ""}
                </div>`;
              }).join("") || '<span class="pill warn">尚未配置提交平台与截止日期</span>'}
              ${o ? `<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn sm" data-act="diy-part-new" data-id="${a(d.id)}">${I("plus")} ${m.length ? "添加第二提交项（如 Acceptd 预录像 / 学院补充表）" : "设置主申请平台与截止"}</button>${!n.multiSubmission && m.length >= 1 ? `<button type="button" class="linkbtn tiny" data-act="diy-paywall" data-key="dual_platform">启航版 ¥599+ 支持一校双平台独立截止防漏交 →</button>` : ""}</div>` : ""}
            </div></div>
            <div class="fact"><span>考试 / 录像轮次</span><div class="row" style="gap:8px;flex-wrap:wrap">${w_rounds.length ? w_rounds.map(t => `<span class="tag">${a(L[t.kind]?.label || t.kind)} · ${t.date ? p(t.date) : t.deadline ? "截止 " + p(t.deadline) : "待定"}</span>`).join("") : '<span class="muted2">暂未登记轮次</span>'}<button class="linkbtn small" data-act="diy-app-tab" data-id="${a(d.id)}" data-tab="audition">管理轮次与曲目 →</button></div></div>
            <div class="fact"><span>语言核对</span><div class="gap ${"ok" === e.status ? "ok" : "gap" === e.status ? "err" : "warn"}" style="margin:0">${a(e.text)}</div></div>
            <div class="fact"><span>录取结果与决定</span><div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill ${r[1]}">${a(r[0])}</span>${d.outcome?.conditions ? `<span class="small muted">条件：${a(d.outcome.conditions)}</span>` : ""}<span class="muted2">·</span><span class="pill ${c[1]}">${a(c[0])}</span>${o ? `<button class="btn sm" data-act="diy-outcome-edit" data-id="${a(d.id)}">登记结果 / Offer</button>` : ""}</div></div>
            ${d.note ? `<div class="fact"><span>申请备注</span><div class="small">${a(d.note)}</div></div>` : ""}
          </div>
        </div>
        <div class="stack">
          <div class="card" style="padding:0"><div class="panel-head"><div><h3>本校任务（${k.filter(t => !["done", "na"].includes(t.status)).length} 待办 / ${k.length} 总计）</h3></div>${o ? `<div class="row" style="gap:6px"><button class="btn sm" data-act="diy-req-plan" data-id="${a(d.id)}">按要求预览生成</button><button class="btn sm primary" data-act="diy-task-new" data-app="${a(d.id)}">${I("plus")} 新建</button></div>` : ""}</div>${xa(0, k)}</div>
          <div class="card"><div class="row between"><b class="small" style="color:var(--accent)">本校申请进展备忘</b>${o ? `<button class="btn sm" data-act="diy-act-new" data-app="${a(d.id)}">+ 记一条进展</button>` : ""}</div>
            <div class="timeline mt8">${i.map(t => `<div class="tl"><i></i><div><div class="t">${a(t.text)}</div><div class="m">${m(t.at)}</div></div></div>`).join("") || '<span class="small muted2">记录招生办回复、面试感受或提交回执编号；未来若转入枫琴全案，备忘将 1:1 完整带入。</span>'}</div></div>
        </div>
      </div></div>`;
    }
    const markText = (r?.abbr || d.name || "SCH").slice(0, 8);
    return `<div class="profile-head"><div class="profile-main"><div class="school-mark ${markText.length > 4 ? "long" : ""}">${a(markText)}</div><div>
      <h2>${a(d.name)}<em>${a(r?.zh || "")}</em></h2>
      <p>${a(d.program || ot(d.majorId || t.majorId))} · ${a(wa(d.level || t.level))} · ${a(t.season || "")} · ${l ? '<span style="color:var(--ok);font-weight:700">已连院校库</span>' : c ? '<span style="color:var(--focus);font-weight:700">院校库可解锁</span>' : "自定义院校"} · 主截止 ${g.date ? `${p(g.date)}（${g.verified ? "已核实" : "待核实"}）` : "待核实"}</p>
    </div></div>
    <div class="page-actions">
      <button class="btn" data-act="diy-ai-open" data-app="${a(d.id)}">AI 诊断本校</button>
      ${o ? `<button class="btn" data-act="diy-app-edit" data-id="${a(d.id)}">${I("edit")} 编辑</button><button class="btn danger" data-act="diy-app-del" data-id="${a(d.id)}">删除</button>` : ""}
    </div></div>
    <section class="panel" style="margin-bottom:14px"><div class="panel-body"><div class="diy-stage">${Js.map((t, e) => `<button class="${e <= (d.stage || 0) ? "done" : ""}" ${o ? `data-act="diy-stage" data-id="${a(d.id)}" data-i="${e}"` : "disabled"}>${a(t)}</button>`).join("")}</div><div class="tiny muted2" style="margin-top:8px">${o ? "点击上方节点可随时更新本校主线进度" : "只读保护模式下进度已锁定保存"}</div></div></section>
    <section class="panel">${Be(w_tabs, curTab, "diy-app-tab", { id: d.id })}${body}</section>`;
  }
  function diyRecommendersPage(t) {
    const e = diyEnt(t),
      s = !e.readOnly,
      i = ea.of("recommenders", t.id),
      d = ea.of("refRequests", t.id),
      n = diyTargetsOf(t),
      o = { not_invited: ["未邀请", "plain"], invited: ["已发邀请", "warn"], submitted: ["已提交", "ok"] };
    if (!e.hasRecommenders && !i.length) return `<div class="page-head"><div><h2>推荐人投递矩阵<em>Recommenders</em></h2><p>清晰区分 UCAS / Common App 共用推荐信与各音乐学院独立网推</p></div></div>
      <section class="panel"><div class="panel-body"><div class="diy-cover" style="min-height:290px"><div class="diy-blur" style="padding:8px">
        <div class="row between small" style="margin-bottom:8px"><b>推荐教授 × 各音乐学院网推通道实时状态矩阵</b><span>已上传 4 / 6 封 · 1 封距截止剩 5 天</span></div>
        <div class="table-wrap"><table><thead><tr><th>推荐人</th><th>UCAS Conservatoires（英系共用）</th><th>Juilliard（独立网推）</th><th>NEC（Acceptd 网推）</th></tr></thead><tbody>
          <tr><td><b>张教授</b> · 本科主课导师</td><td><span class="pill ok">✓ 已上传</span></td><td><span class="pill ok">✓ 已上传</span></td><td><span class="pill warn">⏳ 待催交 (剩5天)</span></td></tr>
          <tr><td><b>Prof. Miller</b> · 室内乐指导</td><td><span class="pill ok">✓ 已上传</span></td><td><span class="pill warn">📩 邀请邮件已发</span></td><td><span class="pill ok">✓ 已上传</span></td></tr>
        </tbody></table></div>
      </div>
      <div class="diy-cover-msg"><div>
        <span class="diy-badge pro">进阶版 ¥899 联申防漏神器</span>
        <h4 style="margin:8px 0 5px;color:var(--accent);font-size:15.5px">别让教授漏传一封网推邮件耽误整份申请！</h4>
        <div class="small muted" style="line-height:1.65">英皇系走 UCAS 共用通道，美系每所学校单独给老师发上传链接。解锁<b>推荐人 × 院校二维催交矩阵</b>，谁交了哪所一目了然，还可一键让 AI 起草得体的中英文催件邮件。</div>
        <div class="row mt16" style="justify-content:center;gap:8px;flex-wrap:wrap">
          <button class="btn sm primary" data-act="diy-paywall" data-key="recommenders">输入兑换码 / 立即解锁二维矩阵 (¥899) →</button>
        </div>
      </div></div></div></div></section>`;
    return `<div class="page-head"><div><h2>推荐人投递矩阵<em>Recommenders</em></h2><p>共用平台（如 UCAS Conservatoires / Common App）只需提交一次；独立院校需逐校跟进网推链接</p></div>
      <div class="page-actions"><button class="btn" data-act="diy-ai-ref">AI 起草推荐人邀请/催件邮件</button>${s && e.hasRecommenders ? `<button class="btn primary" data-act="diy-rec-new">${I("plus")} 添加推荐人</button>` : ""}</div></div>
      <div class="stack">
        <section class="panel"><div class="panel-head"><div><h3>推荐人名录（${i.length}）</h3></div></div>
          ${i.length ? `<div class="table-wrap"><table><thead><tr><th>姓名</th><th>职称 / 机构</th><th>与你的关系 / 授课</th><th>联系邮箱</th><th>备注</th><th></th></tr></thead><tbody>${i.map(t => `<tr><td class="td-main">${a(t.name)}</td><td>${a(t.title || "—")}</td><td class="small">${a([t.relation, t.course].filter(Boolean).join(" · ") || "—")}</td><td class="small">${a(t.email || "—")}</td><td class="small">${a(t.note || "")}</td><td>${s && e.hasRecommenders ? `<button class="btn sm ghost" data-act="diy-rec-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("还没有登记推荐人", "建议登记 2-3 位主课导师与音乐理论/室内乐推荐老师")}</div>`}
        </section>
        ${i.length ? `<section class="panel"><div class="panel-head"><div><h3>跨校 / 共用平台投递状态矩阵</h3><p>点击任一单元格即可更新邀请状态与截止提醒日期</p></div></div>
          ${n.length ? `<div class="table-wrap"><table><thead><tr><th>推荐人</th>${n.map(t => `<th><div>${a(t.label)}</div><div class="tiny muted2" style="font-weight:400">${a(t.sub)}</div></th>`).join("")}</tr></thead><tbody>${i.map(t => `<tr><td class="td-main">${a(t.name)}</td>${n.map(i => {
            const n_req = d.find(e => e.recommenderId === t.id && e.target === i.key),
              l = o[n_req?.status || "not_invited"] || o.not_invited;
            return `<td><button type="button" class="btn sm ghost" ${s && e.hasRecommenders ? `data-act="diy-refreq-edit" data-rec="${a(t.id)}" data-target="${a(i.key)}" data-label="${a(i.label)}"` : "disabled"}><span class="pill ${l[1]}">${l[0]}</span>${n_req?.dueAt ? `<span class="tiny muted2" style="margin-left:4px">${p(n_req.dueAt).slice(5)}</span>` : ""}</button></td>`;
          }).join("")}</tr>`).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("请先在「我的申请」中添加目标院校，矩阵列将按共用平台与独立院校自动生成")}</div>`}
        </section>` : ""}
      </div>`;
  }
  function diyDocsPage(t) {
    const e = diyEnt(t),
      s = !e.readOnly,
      i = ea.of("docs", t.id),
      d = ea.of("apps", t.id),
      n = ea.of("versions", t.id);
    return `<div class="page-head"><div><h2>文书工作台<em>Essays</em></h2><p>全档支持 5,000 词长文在线写作 + AI 内嵌诊断 + 外部云盘链接；进阶版支持历史版本回滚与母版派生分校变体</p></div>
      <div class="page-actions">${s ? `<button class="btn primary" data-act="diy-doc-new">${I("plus")} 新建文书</button>` : ""}</div></div>
      <div class="grid cols-main">
        <section class="panel"><div class="panel-head"><div><h3>我的文书（${i.length}）</h3></div></div>
          <div class="list">${i.map(t => {
            const o = n.filter(e => e.documentId === t.id).sort((t, e) => (e.no || 0) - (t.no || 0)),
              l = t.parentDocumentId ? i.find(e => e.id === t.parentDocumentId) : null,
              r = (t.applicationIds || []).map(t => d.find(e => e.id === t)?.name).filter(Boolean);
            return `<div class="item"><div class="mark">${I("file")}</div>
              <div class="main click" data-act="diy-doc-edit" data-id="${a(t.id)}">
                <div class="title">${a(t.title)} <span class="pill plain">${a(F[t.type]?.label || "文书")}</span> ${o.length ? `<span class="tag">V${a(o[0].no || o.length)}</span>` : ""} ${l ? `<span class="pill info plain">派生自：${a(l.title)}</span>` : ""}</div>
                <div class="meta">${r.length ? `适用：${a(r.join("、"))} · ` : "通用母版 · "}${t.text ? `${w(t.text)} / 5000 词` : "暂无在线正文"}${t.wordLimit ? `（目标上限 ${a(t.wordLimit)}）` : ""}${S(t.link) ? " · 已登记云盘链接" : ""} · 更新于 ${m(t.updatedAt)}</div>
              </div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                ${S(t.link) ? `<a class="btn sm" href="${a(S(t.link))}" target="_blank" rel="noopener">云盘</a>` : ""}
                ${e.hasEssayVersions || o.length ? `<button class="btn sm" data-act="diy-doc-versions" data-id="${a(t.id)}">版本 (${o.length})</button>` : `<button class="btn sm ghost" data-act="diy-paywall" data-key="essay_versions" title="进阶版支持多版本快照与回滚">版本 🔒</button>`}
                ${s ? e.hasEssayVersions ? `<button class="btn sm" data-act="diy-doc-derive" data-id="${a(t.id)}">派生分校稿</button>` : "" : ""}
                <button class="btn sm primary" data-act="diy-doc-edit" data-id="${a(t.id)}">${s ? "写作 / AI 检查" : "查看"}</button>
              </div>
            </div>`;
          }).join("") || `<div class="panel-body">${Me("还没有文书", "点击右上角「新建文书」，打开编辑器即可使用内嵌 AI 语法/结构/院校事实核查")}</div>`}</div>
        </section>
        <div class="stack">
          ${e.hasVoucher && "available" === e.voucherState?.status ? `<div class="fq-grad-gold" style="padding:16px 18px">${diyWmLogo()}<div class="fq-grad-inner"><span class="diy-badge vip">护航版专属权益</span><h3 style="margin:8px 0 4px;color:#fff">你有 1 张资深导师人工体检券可用</h3><p class="small" style="color:rgba(254,243,199,.9);margin:0">初稿完成后，可预约枫琴资深导师对你的核心文书（或选校曲目单）做 1 次 1v1 深度把关。</p><button class="btn sm fq-gold-btn mt8" data-act="diy-voucher-modal">立即预约导师 1v1 体检 →</button></div></div>` : ""}
          <div class="diy-promo">${diyWmLogo()}<div class="fq-grad-inner row" style="gap:14px;align-items:center;flex-wrap:wrap;width:100%"><div style="flex:1 1 200px"><b>担心个人陈述不够打动音乐学院招生官？</b><p>DIY 助手严守学术诚信绝不代写；升级护航版 ¥1,299 立享 <b>1 次枫琴资深导师人工把关券</b>，且 <b>18 个月内签约枫琴全案 100% 全额抵扣 ¥1,299</b>，草稿无损迁入！</p><button class="btn sm fq-gold-btn" style="margin-top:10px" data-act="diy-paywall" data-key="escort_voucher">了解导师把关与 ¥1,299 全额抵扣 →</button></div>${ba()}</div></div>
        </div>
      </div>`;
  }
  function diyLibraryPage(t, e) {
    const s = diyEnt(t),
      i = ca(),
      d = e ? i.find(t => t.id === e) : null;
    if (d && ua.school(t, d.id)) {
      if (diyNeedSchoolLoad(t, d.id)) return diyLoadSchool(d.id), `<div class="page-head"><div><h2>${a(d.en)}</h2></div></div><section class="panel"><div class="panel-body">${Me("正在加载院校要求…")}</div></section>`;
      const e = pt({ schoolId: d.id, level: t.level, majorId: t.majorId }),
        n = mt({ schoolId: d.id, level: t.level, majorId: t.majorId }),
        o = diyWatermarks.get(d.id) || diyMaskPhone(t);
      return `<div class="page-head"><div><h2>${a(d.en)}<em>${a(d.zh)}</em></h2><p>${a(d.country || "")} · ${a(d.system || "自有申请系统")} · 当前匹配：${a(wa(t.level))} / ${a(ot(t.majorId))}</p></div>
        <div class="page-actions"><button class="btn" data-act="go" data-href="#/library">返回院校库</button>${S(d.web) ? `<a class="btn" href="${a(S(d.web))}" target="_blank" rel="noopener">官网 ${I("external")}</a>` : ""}${!s.readOnly ? `<button class="btn primary" data-act="diy-app-new" data-school="${a(d.id)}">${I("plus")} 加入我的申请</button>` : ""}</div></div>
        <section class="panel"><div class="panel-body stack">
          <div class="row between" style="flex-wrap:wrap;gap:8px"><div class="small muted">核实批次：<b>${a(d.verified || "—")}</b> ${a(d.cycle || "")} · 中国考点：<b>${a(d.china || "以官网为准")}</b></div><span class="diy-wm">专属防爬水印：${a(o)}</span></div>
          ${n.length ? `<div class="card"><b class="small" style="color:var(--accent)">参考截止日期</b><div class="row mt8" style="gap:12px;flex-wrap:wrap">${n.map(t => `<span class="tag"><b>${t.d ? p(t.d) : "未公布"}</b> · ${a(t.p || "通用")}</span>`).join("")}</div></div>` : ""}
          <div class="diy-req stack tight">${e.length ? e.map(t => `<div class="req"><div><div class="row" style="gap:6px;flex-wrap:wrap"><span class="pill info plain">${a(lt(t.cat))}</span><b class="small">${a(t.prog || "")}</b><span class="tiny muted2">核实于 ${a(t.verified || "—")}</span></div>${t.zh ? y(t.zh) : ""}${(t.stages || []).map(t => `<div class="stage-box"><b>${a(t.t || rt(t.k))}</b>${y(t.zh)}</div>`).join("")}${diyClauseEnBox(t)}${(t.src || []).filter(t => S(t)).length ? `<div class="row mt8" style="gap:6px;flex-wrap:wrap">${t.src.filter(t => S(t)).map((e, s) => `<a class="btn sm" href="${a(S(e))}" target="_blank" rel="noopener">官方来源${t.src.length > 1 ? " " + (s + 1) : ""} ${I("external")}</a>`).join("")}</div>` : ""}</div></div>`).join("") : Me("暂无与你当前层次/专业完全一致的记录", "可在「我的资料」切换本科/研究生或专业方向后查看对应要求")}</div>
        </div></section>`;
    }
    const n = ua.openSchools(t).length,
      o = f(i.map(t => t.country).filter(Boolean)),
      l = i.filter(t => (!diyLibFilter.country || t.country === diyLibFilter.country) && (!diyLibFilter.q || (t.en + " " + t.zh + " " + (t.abbr || "")).toLowerCase().includes(diyLibFilter.q.toLowerCase()))),
      r = !s.readOnly && !s.allSchools && n < s.schoolQuota;
    return `<div class="page-head"><div><h2>音乐院校要求库<em>Conservatory Library</em></h2><p>${s.allSchools ? `已解锁整座院校库（共 ${i.length} 所英美欧顶尖音乐院校）` : `免费版详查额度：已永久解锁 ${n} / ${s.schoolQuota} 所（含默认示范校，自选解锁后永久可读、只增不减）`}</p></div>
      <div class="page-actions"><button class="btn" data-act="diy-share-card">${I("award")} 生成我的目标选校分享卡</button>${!s.allSchools ? `<button class="btn primary" data-act="diy-paywall" data-key="library_quota">升级 ¥599 解锁整座院校库</button>` : ""}</div></div>
      <section class="panel"><div class="filters"><select class="select" data-act="diy-lib-country"><option value="">全部国家 / 地区</option>${o.map(t => `<option value="${a(t)}" ${diyLibFilter.country === t ? "selected" : ""}>${a(t)}</option>`).join("")}</select><input class="input" placeholder="搜索学校英文 / 中文 / 缩写…" value="${a(diyLibFilter.q)}" data-act="diy-lib-q"><span class="spacer"></span><span class="small muted2">共 ${l.length} 所</span></div>
        <div class="panel-body">${l.map(e => ua.school(t, e.id) ? `<button class="diy-pick" data-act="go" data-href="#/library/${a(e.id)}"><span class="abbr">${a(e.abbr || "")}</span><span style="flex:1"><b>${a(e.en)}</b><br><span class="tiny muted2">${a(e.zh)} · ${a(e.country || "")}${e.system ? " · " + a(e.system) : ""}</span></span><span class="pill ok">已解锁 · 查看原文要求</span></button>` : `<button class="diy-pick locked" data-act="${r ? "diy-unlock-school" : "diy-paywall"}" ${r ? `data-school="${a(e.id)}"` : `data-key="library_quota" data-ref="${a(e.id)}"`}><span class="abbr">${a(e.abbr || "")}</span><span style="flex:1"><b>${a(e.en)}</b><br><span class="tiny">${a(e.zh)} · ${a(e.country || "")}</span></span>${r ? `<span class="pill info plain">免费解锁（剩 ${s.schoolQuota - n} 所）</span>` : `<span class="pill plain">整库解锁 ${Qs()}</span>`}</button>`).join("") || Me("没有匹配的院校")}</div>
      </section>`;
  }
  function diyAiPage(t) {
    const e = diyEnt(t),
      s = [
        { act: "check", title: "全流程漏项与排期体检", desc: "程序零额度扫描重复任务、前置倒挂与提交前漏项；还可一键让 AI 生成可执行建议卡片，逐条点「采纳」落库。", badge: "程序扫描免费 / 生成建议扣额度" },
        { act: "repertoire", title: "曲目单对照各校时期与背谱条款", desc: "把你的曲目表与已解锁目标院校的预录像/终审曲目条款逐校核对，标出冲突与缺漏（需已登记曲目）。", badge: "Flash / Pro" },
        { act: "schools", title: "基于专业与语言的选校梯队建议", desc: "结合你的专业方向、学位层次、当前语言成绩与剩余准备时间，在已解锁院校范围内梳理冲刺/匹配/保底建议。", badge: "Flash / Pro" },
        { act: "paste", title: "粘贴招生办英文邮件 / 网页拆解待办", desc: "收到学校 Audition 邀请、补件通知或官网长段英文要求？粘贴原文直接拆成带截止日期的建议任务卡片。", badge: "Flash" },
        { act: "draft", title: "起草推荐人催件 / 招生办问询草稿", desc: "一键起草得体的推荐信邀请与礼貌催交、考试改期问询或家长进度汇报草稿。", badge: "Flash" },
        { act: "chat", title: "自由问答与模糊条款解读", desc: "随时针对已解锁院校的具体条款提问；所有引用均标注院校库条目编号，拒绝无依据瞎编。", badge: "Flash / Pro" }
      ];
    return `<div class="page-head"><div><h2>AI 申请助手<em>AI Copilot</em></h2><p>与枫琴内部顾问同构的建议卡片机制：AI 只读诊断，任何修改均由你点击「采纳」写入并支持一键「撤销」</p></div>
      <div class="page-actions"><button class="btn primary" data-act="diy-ai-open">打开右侧 AI 助手抽屉</button></div></div>
      <div class="grid stats">
        ${Je("当前会员档位", diyPlanMeta(e).short, e.expiresAt ? `有效期至 ${p(e.expiresAt)}` : "永久免费基础体验", { href: "#/membership" })}
        ${Je("本周期快速额度 (Flash)", e.readOnly ? "只读暂停" : `${e.aiFlashLimit} 次`, "365 天会员周期总额度")}
        ${Je("本周期深度推理 (Pro)", e.readOnly ? "只读暂停" : `${e.aiProLimit} 次`, e.aiProLimit ? "适合跨校曲目与复杂文书结构诊断" : "进阶版 ¥899+ 开放 Pro 深度推理")}
        ${Je("文书内嵌 AI 工具栏", "已启用", "在「文书」打开任意文书即可使用", { href: "#/docs" })}
      </div>
      <section class="panel"><div class="panel-head"><div><h3>一键场景工作流</h3><p>点击任一卡片将自动打开右侧 AI 抽屉并带入你的当前申请上下文</p></div></div>
        <div class="panel-body"><div class="diy-ai-grid">${s.map(t => `<button type="button" class="diy-ai-card" data-act="diy-ai-card" data-kind="${t.act}"><div class="row between"><b style="color:var(--accent)">${a(t.title)}</b><span class="tag">${a(t.badge)}</span></div><p class="small muted mt8" style="margin-bottom:0;line-height:1.65">${a(t.desc)}</p></button>`).join("")}</div>
          <div class="notice info mt16">${I("shield")}<div><strong>学术诚信与隐私边界承诺</strong>DIY AI 助手仅基于你的申请进度与已解锁院校库提供核对、诊断、邮件草稿与文书润色建议，<b>绝不代写整篇文书或推荐信</b>，不主动抓取你登记的外部云盘链接，且发送模型前自动剥离手机号与账号敏感信息。</div></div>
        </div>
      </section>`;
  }
  function diyMembershipPage(t) {
    const ent = diyEnt(t),
      s = diyPlanMeta(ent),
      i = ent.voucherState,
      d = ent.deductionCredit,
      shopLink = diyShopBtn("btn sm fq-gold-btn", "前往小红书 / 微店自助拍码"),
      n = [
        { key: "free", badge: "新手首校试水", name: "免费体验版", price: "¥0", unit: "永久基础体验", cls: "", pts: ["最多建档管理 3 所目标院校", `自选永久解锁 ${ent.schoolQuota} 所音乐学院要求详查（只增不减）`, "5,000 词在线文书工作台 + 外部云盘链接管理", "赠送 2 次 Flash AI 避坑诊断 + 程序免费体检", "带枫琴水印选校分享卡与归档预览"] },
        { key: "starter_599", badge: "查全库 + 双截止防漏", name: "启航版", price: "¥599", unit: "/ 365 天", cls: "", pts: ["无限畅查整座英美欧音乐院校官方库（含中英原文）", "扩容至 30 所目标院校/专业方向 + 全部 12 套音乐申请模板", "一校多平台拆分追踪（UCAS + Acceptd 独立截止防漏交）", "15 次 Flash AI 额度 + 纯净无水印家长进度汇报 PDF", "到期数据永久只读保留不删 + JSON 完整备份导出"] },
        { key: "pro_899", badge: "🔥 82% 多校联申首选", name: "进阶工作流版", price: "¥899", unit: "/ 365 天 · 主推", cls: "hot", pts: ["包含启航版 ¥599 全部权益", "跨校曲目单复用统筹 + 多轮次预审/现场考试追踪", "AI 逐校核对曲目时期覆盖、背谱时长与排除曲号红线", "推荐人 × 共用平台 / 独立院校二维催交状态矩阵", "文书多版本历史快照一键回滚 + 母版派生分校定制稿", "80 次 Flash + 20 次 Pro 深度文书润色 AI 额度"] },
        { key: "escort_1299", badge: "🛡️ 100% 全额抵扣全案", name: "护航版（零试错成本）", price: "¥1,299", unit: "/ 365 天 · 含导师券", cls: "vip", pts: ["包含进阶版 ¥899 全部功能 + 200 Flash / 60 Pro 顶配 AI", "赠送 1 张「枫琴资深导师 1v1 人工把关体检券」（选校曲目或核心文书深度诊断）", "18 个月内签约枫琴全案服务：已付 ¥1,299 100% 全额抵扣合同款", "支持一键 1:1 无损迁入正式顾问工作台（院校/曲目/推荐人/文书版本零重填）"] }
      ],
      cmpRows = [
        ["官方音乐院校条款库详查", `任选 ${ent.schoolQuota} 所（只增不减）`, "整库全部开放", "整库全部开放", "整库全部开放"],
        ["目标院校 / 方向建档容量", "3 所", "30 所", "30 所", "30 所"],
        ["一校多平台独立截止（UCAS + Acceptd）", "仅单主线", "✓ 无限多提交项", "✓ 无限多提交项", "✓ 无限多提交项"],
        ["音乐专业申请时间线模板", "基础 3 项", "全部 12 项模板", "全部 12 项模板", "全部 12 项模板"],
        ["跨校曲目单统筹 & 考试轮次跟进", "高仿真预览", "高仿真预览", "✓ 完整解锁", "✓ 完整解锁"],
        ["AI 曲目时期 / 排除曲号合规核对", "—", "—", "✓ 完整解锁", "✓ 完整解锁"],
        ["推荐人 × 院校二维投递催交矩阵", "高仿真预览", "高仿真预览", "✓ 完整解锁", "✓ 完整解锁"],
        ["文书历史版本快照 & 分校派生稿", "单篇 5,000 词当前稿", "单篇 5,000 词当前稿", "✓ 多版本回滚 + 派生稿", "✓ 多版本回滚 + 派生稿"],
        ["音乐留学 AI 周期额度（Flash / Pro）", "2 次 / 0 次", "15 次 / 0 次", "80 次 / 20 次深度润色", "200 次 / 60 次深度润色"],
        ["申请进度与选校汇报 PDF 导出", "含 DIY 试用角标", "✓ 纯净无水印版", "✓ 纯净无水印版", "✓ 纯净无水印版"],
        ["枫琴资深导师 1v1 选校/曲目/文书把关券", "—", "—", "—", "✓ 赠送 1 次真人导师体检"],
        ["转枫琴全案 100% 全额抵扣 + 无损转正", "可申请转全案", "可申请转全案", "可申请转全案", "✓ 18个月内 ¥1,299 全额抵扣"]
      ];
    return `<div class="fq-grad-plum" style="padding:26px 28px;margin-bottom:16px">
        ${diyWmLogo()}
        <div class="fq-grad-inner stack">
          <div class="row between" style="flex-wrap:wrap;gap:8px">
            <span class="diy-badge" style="background:rgba(255,255,255,.16);color:#fff">枫琴 DIY 申请会员中心 · 专为英美欧音乐学院联申打造</span>
            <div class="row" style="gap:8px"><span class="small" style="color:#FDE68A;font-weight:700">当前身份：${a(s.name)}${ent.expiresAt ? `（至 ${p(ent.expiresAt)}）` : ""}</span><button class="btn sm" style="background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.25)" data-act="diy-export">${I("download")} 导出数据 JSON</button></div>
          </div>
          <div style="max-width:740px">
            <h2 style="margin:2px 0 8px;font-size:24px;line-height:1.35;color:#fff">不到一节专业大师课的费用，<br><span style="color:#FCD34D">守住整个申请季的双平台截止日、跨校曲目单与文书版本</span></h2>
            <p class="small" style="color:rgba(255,255,255,.88);margin:0;line-height:1.7">所有付费档位均享 <b>365 天完整申请季有效期</b>，支持兑换码 1 秒核销开通；若 DIY 途中决定交给枫琴导师团队全程操盘，<b>护航版 ¥1,299 可在 18 个月内 100% 全额抵扣全案合同款，且已填记录 1:1 无损迁入顾问系统</b>。</p>
          </div>
          <form id="diyRedeemForm" style="background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:12px 14px">
            <div class="row" style="gap:10px;flex-wrap:wrap;align-items:center">
              <div style="flex:1 1 240px;min-width:0"><b class="small" style="color:#FDE68A">🎟️ 已持有小红书 / 微店 / 顾问兑换码？当场输入秒级开通</b><div class="tiny" style="color:rgba(255,255,255,.78)">同档位未到期自动顺延 +365 天；跨档升级立享新档位完整权益</div></div>
              <input class="input" name="code" style="flex:1 1 230px;background:#fff;color:#1E1A26;font-family:monospace;font-weight:700;text-transform:uppercase;letter-spacing:.05em" placeholder="输入兑换码，如 XHS-PRO899-XXXXXX-XXXXXX" required>
              <button class="btn fq-gold-btn" type="submit">立即核销激活 →</button>
              ${shopLink}
            </div>
          </form>
        </div>
      </div>

      ${"escort_1299" === ent.plan || i || d ? `<section class="panel" style="margin-bottom:16px"><div class="panel-head"><div><h3>${I("shield")} 护航版专属：资深导师体检券与 ¥1,299 全案全额抵扣凭证</h3></div></div>
        <div class="panel-body"><div class="grid cols-main">
          <div class="card"><b style="color:var(--accent)">1 次资深导师人工体检券</b><div class="small mt8">${!i ? "升级护航版 ¥1,299 后自动发放" : "available" === i.status ? ent.readOnly ? "会员已到期，体检券已冻结" : "状态：<span class='pill ok'>可使用</span> · 建议在确定选校曲目单或写完第一篇核心文书草稿时预约" : "booked" === i.status ? `状态：<span class='pill warn'>已预约，等待顾问排期联系</span>（方向：${"essay" === i.choice ? "核心文书诊断" : "选校与曲目把关"} · ${p(i.bookedAt)}）` : `状态：<span class='pill plain'>已完成核销</span>（${p(i.usedAt)}）`}</div>${i && "available" === i.status && !ent.readOnly ? `<button class="btn sm primary mt8" data-act="diy-voucher-modal">预约使用体检券</button>` : ""}</div>
          <div class="card"><b style="color:var(--accent)">¥1,299 签约全案 100% 全额抵扣凭证</b><div class="small mt8">${d ? `凭证单号：<code>${a(d.orderId || "—")}</code> · 抵扣金额：<b>¥${a(d.amount || 1299)}</b> · 状态：${"applied" === d.status ? '<span class="pill ok">已抵扣转正</span>' : '<span class="pill info">有效可抵扣</span>'}（有效期至 ${p(d.expiresAt)}）` : "开通护航版后自动生成绑定订单号的 18 个月全额抵扣凭证"}</div><div class="tiny muted2 mt8">1:1 无损转正保障：转入枫琴正式全案时，你的院校、多平台提交记录、考试轮次、曲目表、推荐人矩阵、文书全部历史版本、外链材料与待办任务将单事务完整迁入顾问工作台。</div></div>
        </div></div></section>` : ""}

      <div class="diy-tier-grid">${n.map(t => {
        const isVip = "escort_1299" === t.key,
          isCur = ent.planEffective === t.key;
        return `<div class="diy-tier-card ${t.cls}">
          ${isVip ? diyWmLogo() : ""}
          <div class="fq-grad-inner" style="display:flex;flex-direction:column;gap:8px;height:100%">
            <div class="row between" style="gap:6px"><span class="diy-badge ${"pro_899" === t.key ? "pro" : isVip ? "vip" : ""}">${a(t.badge)}</span>${isCur ? '<span class="pill ok">当前档位</span>' : ""}</div>
            <b style="font-size:16px;color:${isVip ? "#fff" : "var(--accent)"}">${a(t.name)}</b>
            <div class="diy-tier-price">${a(t.price)} <small>${a(t.unit)}</small></div>
            <div class="stack tight" style="flex:1">${t.pts.map(t => `<div class="diy-check"><b>✓</b><span>${a(t)}</span></div>`).join("")}</div>
            ${"free" === t.key ? `<button class="btn sm mt8" data-act="go" data-href="#/onboarding">体验首校 5 步实操向导</button>` : isCur ? `<button class="btn sm mt8" data-act="diy-paywall" data-key="${isVip ? "escort_voucher" : "pro_899" === t.key ? "repertoire" : "dual_platform"}" data-tier="${t.key}">续期顺延 +365 天</button>` : `<button class="btn ${isVip ? "fq-gold-btn" : "pro_899" === t.key ? "primary" : ""} sm mt8" data-act="diy-paywall" data-key="${isVip ? "escort_voucher" : "pro_899" === t.key ? "repertoire" : "dual_platform"}" data-tier="${t.key}">${isVip ? "解锁护航版 / 咨询全额抵扣 →" : "pro_899" === t.key ? "立即解锁进阶版 ¥899 →" : "购码 / 兑换启航版 ¥599"}</button>`}
          </div>
        </div>`;
      }).join("")}</div>

      <section class="panel mt16"><div class="panel-head"><div><h3>${I("user")} 顾问微信购码 &amp; ¥1,299 全案抵扣咨询通道</h3><p>支持微信转账秒发兑换码、主管后台人工直开，或 1v1 咨询 DIY 转全案无损衔接</p></div>${shopLink}</div>
        <div class="panel-body"><div class="row" style="gap:16px;align-items:center;flex-wrap:wrap">${ba("lg")}<div class="small" style="flex:1 1 260px;line-height:1.75">微信扫码添加枫琴顾问，发送你的登录手机号 <b>${a(diyMaskPhone(t))}</b> 及目标档位（如「<b>进阶版899</b>」或「<b>咨询1299护航抵扣</b>」），即可即时获取兑换码或由主管为你直开。<div class="row mt8" style="gap:8px;flex-wrap:wrap"><button class="btn sm primary" data-act="diy-paywall" data-key="repertoire">打开兑换码 / 双通道升级窗</button><button class="btn sm" data-act="diy-request-direct" data-feature="service">我已添加顾问，登记跟进提醒</button></div></div></div></div>
      </section>

      <section class="panel mt16"><div class="panel-head"><div><h3>四档功能与服务权益完整对比矩阵</h3></div></div>
        <div class="table-wrap"><table><thead><tr><th>核心能力模块</th><th>免费版 ¥0</th><th>启航版 ¥599</th><th style="color:var(--focus)">进阶版 ¥899（主推）</th><th style="color:#B45309">护航版 ¥1,299（可全额抵扣）</th></tr></thead><tbody>
          ${cmpRows.map(t => `<tr><td class="td-main">${a(t[0])}</td><td class="small muted">${a(t[1])}</td><td class="small">${a(t[2])}</td><td class="small" style="color:var(--focus);font-weight:700">${a(t[3])}</td><td class="small" style="color:#92400E;font-weight:700">${a(t[4])}</td></tr>`).join("")}
        </tbody></table></div>
      </section>

      <section class="panel mt16"><div class="panel-head"><div><h3>常见问题与安心保障</h3></div></div>
        <div class="panel-body"><div class="diy-faq-grid">
          <div class="card"><b class="small" style="color:var(--accent)">Q1：365 天会员到期后，我写的文书、曲目单和选校记录会丢吗？</b><p class="small muted mt8" style="margin-bottom:0;line-height:1.65"><b>绝对不会删除！</b>到期后账号自动转为「安全只读保护模式」，你录入的全部院校、曲目、文书历史版本与申请记录永久保留可查阅、可导出 JSON 备份，续费即可随时恢复编辑。</p></div>
          <div class="card"><b class="small" style="color:var(--accent)">Q2：¥1,299 护航版怎么 100% 全额抵扣全案？已填数据要重填吗？</b><p class="small muted mt8" style="margin-bottom:0;line-height:1.65">自开通护航版起 <b>18 个月内</b>，若你决定签约枫琴全程申请服务，已付 ¥1,299 直接 100% 抵扣合同款；顾问后台支持<b>单事务 1:1 无损转正</b>，你的目标校、曲目与文书版本完整迁入正式系统！</p></div>
          <div class="card"><b class="small" style="color:var(--accent)">Q3：兑换码在哪里购买？输入后多久生效？</b><p class="small muted mt8" style="margin-bottom:0;line-height:1.65">可在枫琴小红书/微店官方店铺自助拍下自动发码，或微信扫码联系枫琴顾问购码。在本页顶部或任意功能升级弹窗输入兑换码，<b>1 秒实时核销解锁全部对应权益</b>。</p></div>
          <div class="card"><b class="small" style="color:var(--accent)">Q4：免费版的 ${ent.schoolQuota} 所音乐学院详查额度会重复扣减吗？</b><p class="small muted mt8" style="margin-bottom:0;line-height:1.65"><b>同一所院校永久只计 1 次！</b>解锁后该校各层次/专业要求可无限次免费查看，只增不减；当你需要横向对比全球超过 ${ent.schoolQuota} 所音乐院校时，再升级启航版或进阶版即可。</p></div>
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
    return `<div class="page-head diy-noprint"><div><h2>申请进度报告<em>${r ? "HD Report" : "带水印归档预览"}</em></h2><p>${r ? "高清无水印版，可直接打印或另存为 PDF 发给家长与导师" : "当前为带枫琴 DIY 水印归档版；升级启航版 ¥599+ 可去除水印导出纯净家长汇报 PDF"}</p></div>
      <div class="page-actions"><button class="btn" data-act="diy-export">${I("download")} 导出 JSON 数据包</button>${!r ? `<button class="btn" data-act="diy-paywall" data-key="clean_pdf">升级去水印 (¥599+)</button>` : ""}<button class="btn primary" data-act="print">${I("download")} 打印 / 另存为 PDF</button></div></div>
      <section class="panel"><div class="panel-body" style="padding:26px 30px;position:relative">
        <div class="diy-print-wm ${r ? "" : "on"}">枫琴申请工作站 DIY 自助归档 · ${a(diyMaskPhone(t))}</div>
        <div class="row between" style="flex-wrap:wrap;gap:8px"><div class="tiny" style="letter-spacing:.1em;color:var(--focus);font-weight:800">申请进度报告${r ? "" : " · DIY 预览水印版"}</div>${r ? "" : `<span class="diy-wm">枫琴 DIY 归档水印 · ${a(diyMaskPhone(t))}</span>`}</div>
        <h2 style="margin:6px 0 2px;color:var(--accent)">${a(t.name)} · ${a(t.season || "")} ${a(ot(t.majorId))} ${a(wa(t.level))}</h2>
        <div class="tiny muted2">生成于 ${p(l())} · 枫琴申请工作站 · ${a(diyPlanMeta(e).name)}</div>
        <div class="grid stats mt16">${Je("申请院校", s.length, "")}${Je("任务完成", `${d} / ${i.length}`, "")}${Je("最近截止", o ? p(o.dl.date).slice(5) : "—", o ? o.app.name : "")}${Je("需关注事项", n.filter(t => "info" !== t.level).length, "")}</div>
        <h3 class="mt16" style="color:var(--accent)">各院校提交与进度</h3>
        <div class="table-wrap"><table><thead><tr><th>院校 · 项目</th><th>提交平台</th><th>主截止</th><th>当前阶段</th><th>下一项待办</th></tr></thead><tbody>${s.map(e => {
          const s = diyPartsOf(t, e),
            d = diyPrimaryDeadline(t, e),
            n = i.filter(t => (t.appId || t.applicationId) === e.id && !["done", "na"].includes(t.status)).sort((t, e) => $(diyTaskDue(t), diyTaskDue(e)))[0];
          return `<tr><td class="td-main">${a(e.name)}<div class="td-sub">${a(e.program || "")}</div></td><td class="small">${a(s.map(t => t.platformName).join(" + ") || e.system || "—")}</td><td>${d.date ? p(d.date) + (d.verified ? "" : " (待核实)") : "—"}</td><td>${Js[e.stage || 0]}</td><td class="small">${n ? a(n.title) + (diyTaskDue(n) ? "（" + p(diyTaskDue(n)) + "）" : "") : "—"}</td></tr>`;
        }).join("") || `<tr><td colspan="5">${Me("暂无申请记录")}</td></tr>`}</tbody></table></div>
        <h3 class="mt16" style="color:var(--accent)">风险与待核实事项</h3>
        <div class="small" style="line-height:1.9">${n.map(t => `· [${"sure" === t.cert ? "确定项" : "待核实"}] ` + a(t.text)).join("<br>") || "暂无异常事项"}</div>
        <p class="tiny muted2 mt16">本报告根据申请者在枫琴申请工作站 DIY 系统中的记录自动汇总；各音乐院校最终要求与截止时间以学校官网最新通知为准。</p>
      </div></section>`;
  }
  function diyOnboardingPage(acct, ent, ob) {
    const apps = ea.of("apps", acct.id),
      firstApp = (ob.appId && apps.find(t => t.id === ob.appId)) || apps[0] || null,
      schools = ca(),
      matchedSchools = schools.filter(t => diyMatchCountry(acct.countries, t)),
      orderedSchools = [...matchedSchools, ...schools.filter(t => !matchedSchools.includes(t))],
      openCnt = ua.openSchools(acct).length,
      stepDefs = [
        [1, "补全申请画像"],
        [2, "解锁第 1 所梦校"],
        [3, "语言算差与排期"],
        [4, "首校 AI 避坑诊断"],
        [5, "首校通关诊断书"]
      ],
      curStep = firstApp || ob.step <= 2 ? ob.step : 2;
    let body = "";
    if (1 === curStep) {
      const curCountries = acct.countries || "英国、美国",
        countryList = ["英国", "美国", "欧洲", "澳洲/加拿大"],
        langPresets = ["IELTS 5.5", "IELTS 6.0", "IELTS 6.5", "IELTS 7.0", "TOEFL 85", "暂未出分"];
      body = `<form id="diyObStep1Form" class="stack">
        <div>
          <span class="diy-badge">STEP 1 / 5 · 约 20 秒</span>
          <h2 style="margin:8px 0 4px;color:var(--accent)">你好，${a(acct.name)}！先确认你的音乐申请画像</h2>
          <p class="small muted" style="margin:0">系统将按你的意向国家、学位层次与当前语言分数，自动筛选匹配音乐学院并计算语言分差。</p>
        </div>
        <div class="card stack tight">
          <b class="small" style="color:var(--accent)">1. 意向留学国家 / 地区（点击可多选，也可自由补充）</b>
          <div class="row" style="gap:8px;flex-wrap:wrap">${countryList.map(t => `<button type="button" class="diy-ob-chip ${curCountries.includes(t) ? "on" : ""}" data-act="diy-ob-country" data-val="${a(t)}">${curCountries.includes(t) ? "✓ " : "+ "}${a(t)}</button>`).join("")}</div>
          <input class="input mt8" name="countries" value="${a(curCountries)}" placeholder="如 英国、美国、德国">
          <div class="tiny muted2">提示：英美混申最常遇到「UCAS+Acceptd 双截止 + 预审曲目时期差异」，后续步骤将自动为你标出。</div>
        </div>
        <div class="form-grid">
          ${Le("level", "申请层次", acct.level || "PG", "select", { options: us })}
          ${Le("majorId", "主申专业方向", acct.majorId || "piano", "select", { options: cs() })}
          ${Le("season", "目标入学季", acct.season || "2027 Fall")}
          ${Le("currentSchool", "目前就读学校与年级", acct.currentSchool || "", "text", { placeholder: "如 某音乐学院本科大三 / 附中高二" })}
        </div>
        <div class="card stack tight">
          <b class="small" style="color:var(--accent)">2. 当前语言成绩（用于第 3 步自动比对梦校直录线，未考可点「暂未出分」）</b>
          <div class="row" style="gap:8px;flex-wrap:wrap">${langPresets.map(t => `<button type="button" class="diy-ob-chip ${(acct.lang || "") === t ? "on" : ""}" data-act="diy-ob-lang" data-val="${a("暂未出分" === t ? "" : t)}">${a(t)}</button>`).join("")}</div>
          <input class="input mt8" name="lang" value="${a(acct.lang || "")}" placeholder="如 IELTS 6.0 (5.5) / TOEFL 82；暂未出分可留空">
        </div>
        <div class="notice ok" style="align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>${I("check")}<div><strong>已匹配院校库 ${schools.length} 所顶尖音乐院校</strong>你拥有 <b>${ent.allSchools ? "整库无限" : ent.schoolQuota + " 所免费永久"}</b> 详查额度，现在去挑第 1 所样板梦校！</div></div>
          <button class="btn primary" type="submit">保存画像，下一步挑选第 1 所梦校 →</button>
        </div>
      </form>`;
    } else if (2 === curStep) {
      const defSchoolId = firstApp?.schoolId || orderedSchools[0]?.id || "",
        canFreeUnlock = !ent.readOnly && (ent.allSchools || ent.unlockedSchoolIds.length < ent.schoolQuota);
      body = `<form id="diyObStep2Form" class="stack">
        <div class="row between" style="flex-wrap:wrap;gap:8px">
          <div>
            <span class="diy-badge">STEP 2 / 5 · 体验免费详查额度（当前已解锁 ${openCnt} / ${ent.allSchools ? "全库" : ent.schoolQuota} 所）</span>
            <h2 style="margin:8px 0 4px;color:var(--accent)">挑选你最想冲刺的第 1 所梦校，免费解锁官方完整条款</h2>
            <p class="small muted" style="margin:0">先选 1 所作为你的首校样板，亲手走通「中英条款核对 → 语言自动算差 → 一键倒推排期 → AI 避坑扫描」。</p>
          </div>
        </div>
        <div style="max-height:340px;overflow:auto;padding-right:4px">
          ${orderedSchools.map(t => {
            const isOpen = ua.school(acct, t.id),
              isSel = defSchoolId === t.id;
            return `<label class="diy-pick ${isSel ? "sel" : ""}"><input type="radio" name="schoolId" value="${a(t.id)}" ${isSel ? "checked" : ""} ${!isOpen && !canFreeUnlock ? "disabled" : ""}><span class="abbr">${a(t.abbr || "")}</span><span style="flex:1"><b>${a(t.en)}</b> <span class="small muted">${a(t.zh || "")}</span><br><span class="tiny muted2">${a(t.country || "")}${t.system ? " · 通道：" + a(t.system) : ""}</span></span>${isOpen ? '<span class="pill ok">✓ 已解锁</span>' : canFreeUnlock ? `<span class="pill info plain">🎁 免费解锁 (1/${ent.schoolQuota})</span>` : '<span class="pill plain">额度已满</span>'}</label>`;
          }).join("")}
          <label class="diy-pick ${!defSchoolId ? "sel" : ""}"><input type="radio" name="schoolId" value="" ${!defSchoolId ? "checked" : ""}><span class="abbr" style="background:#8E8798">＋</span><span style="flex:1"><b>手动输入其他库外音乐院校</b><br><span class="tiny muted2">如欧洲国立音乐学院或综合大学音乐学院，不消耗院校库额度</span></span></label>
        </div>
        <div class="form-grid">
          ${Le("customName", "若选手动输入：院校名称", firstApp && !firstApp.schoolId ? firstApp.name : "", "text", { placeholder: "如 Universität Mozarteum Salzburg" })}
          ${Le("program", "目标项目 / 专业名称", firstApp?.program || ot(acct.majorId))}
        </div>
        <div class="row between" style="flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid var(--line)">
          <button type="button" class="btn" data-act="diy-ob-goto" data-step="1">← 返回修改画像</button>
          <button type="submit" class="btn primary">免费解锁并设为我的第 1 所目标校 →</button>
        </div>
      </form>`;
    } else if (3 === curStep) {
      if (firstApp.schoolId && ua.school(acct, firstApp.schoolId) && diyNeedSchoolLoad(acct, firstApp.schoolId)) {
        diyLoadSchool(firstApp.schoolId);
        body = `<div class="panel-body">${Me("正在为你读取该校官方中英双语条款与参考截止日…")}</div>`;
      } else {
        const clauses = fa(acct, firstApp),
          dls = firstApp.schoolId ? mt({ schoolId: firstApp.schoolId, level: firstApp.level || acct.level, majorId: firstApp.majorId || acct.majorId }) : [],
          langRes = diyLangCheck(acct, firstApp),
          candTasks = diyCandidateTasks(acct, firstApp),
          existTasks = diyAppTasks(acct, firstApp.id),
          audClause = clauses.find(t => ["audition", "portfolio"].includes(t.cat));
        body = `<form id="diyObStep3Form" data-app="${a(firstApp.id)}" class="stack">
          <div>
            <span class="diy-badge">STEP 3 / 5 · 实操体验 ①：语言自动算差 + 官方条款拆解 + 一键倒推排期</span>
            <h2 style="margin:8px 0 4px;color:var(--accent)">已建好「${a(firstApp.name)}」！看看系统帮你自动算出了什么</h2>
            <p class="small muted" style="margin:0">无需自己翻几十页英文简章，语言分差、核心曲目门槛和倒推准备任务已为你自动对齐。</p>
          </div>
          <div class="grid cols-main">
            <div class="stack tight">
              <div class="card" style="border-color:${"gap" === langRes.status ? "#F59E0B" : "ok" === langRes.status ? "#34D399" : "var(--line)"};background:${"gap" === langRes.status ? "#FFFBEB" : "ok" === langRes.status ? "#ECFDF5" : "#fff"}">
                <div class="row between"><b class="small" style="color:var(--accent)">${"gap" === langRes.status ? "⚠️ 语言分差自动预警" : "ok" === langRes.status ? "✅ 语言成绩已达直录线" : "ℹ️ 语言要求自动比对"}</b><span class="tag">自动算差</span></div>
                <div class="small mt8" style="line-height:1.65">${a(langRes.text)}</div>
              </div>
              <div class="card stack tight">
                <div class="row between"><b class="small" style="color:var(--accent)">🎹 官方条款与提交通道摘要（共匹配 ${clauses.length} 条）</b><span class="pill ok">教研已核实</span></div>
                <div class="small" style="line-height:1.65;max-height:120px;overflow:auto">${audClause?.zh ? y(audClause.zh) : '<span class="muted">已关联本校申请框架；进入单校「院校要求」标签页可随时展开查看完整中英原文。</span>'}</div>
                <div style="border-top:1px solid var(--line);padding-top:8px" class="small">
                  <b>📅 截止通道识别：</b>${dls.length ? dls.map((t, e) => `<span class="tag" style="margin:2px 4px 2px 0">${a(t.p || "主申请")}：<b>${t.d ? a(p(t.d)) : "待公布"}</b></span>`).join("") : `主通道 ${a(firstApp.system || "学校网申")} ${diySafeDate(firstApp.deadline) ? a(p(firstApp.deadline)) : "待官网核实"}`}
                  <div class="tiny muted2 mt8">提示：音乐学院常含「主网申 + Acceptd 预录像」双截止日；启航版 ¥599+ 支持一校多提交项独立倒计时防漏交。</div>
                </div>
              </div>
            </div>
            <div class="card stack tight">
              <div class="row between"><b class="small" style="color:var(--accent)">📋 为首校一键生成倒推排期任务</b><span class="tiny muted2">${candTasks.length ? `推荐勾选 ${candTasks.length} 项` : `已有 ${existTasks.length} 项任务`}</span></div>
              ${candTasks.length ? `<div class="stack tight" style="max-height:250px;overflow:auto">${candTasks.map((t, e) => `<label class="row small" style="gap:8px;align-items:flex-start;padding:7px 9px;border:1px solid var(--line);border-radius:10px;background:#FDFBFF"><input type="checkbox" name="ob_pick_${e}" checked style="margin-top:3px"><div style="flex:1;min-width:0"><b>${a(t.title)}</b><div class="tiny muted2">建议完成日：${p(t.due)}</div></div><input type="hidden" name="ob_due_${e}" value="${a(t.due)}"></label>`).join("")}</div>` : `<div class="notice ok">${I("check")}<div>该校已有 <b>${existTasks.length}</b> 项排期任务就绪，可直接进入下一步体验 AI 避坑诊断！</div></div>`}
              <button type="submit" class="btn primary mt8" style="width:100%">一键写入首校排期，下一步体验 AI 避坑诊断 →</button>
            </div>
          </div>
          <div class="row between" style="padding-top:6px;border-top:1px solid var(--line)">
            <button type="button" class="btn" data-act="diy-ob-goto" data-step="2">← 更换首所目标校</button>
            <span class="tiny muted2">生成的任务会真实保存在你的工作台任务清单与时间线中</span>
          </div>
        </form>`;
      }
    } else if (4 === curStep) {
      const tips = diyBuildObPitfalls(acct, firstApp),
        taskTitles = new Set(diyAppTasks(acct, firstApp.id).map(t => (t.title || "").trim()));
      body = `<div class="stack">
        <div class="row between" style="flex-wrap:wrap;gap:10px">
          <div>
            <span class="diy-badge pro">STEP 4 / 5 · 实操体验 ②：首校专属避坑排雷 &amp; AI 申请助手（赠送 ${ent.aiFlashLimit} 次免费额度）</span>
            <h2 style="margin:8px 0 4px;color:var(--accent)">扫描完成！「${a(firstApp.name)}」最容易踩的 3 个隐形坑</h2>
            <p class="small muted" style="margin:0">点右侧按钮即可将避坑提醒一键写入你的首校待办；也可随时唤起右侧 AI 助手针对本校深度追问。</p>
          </div>
          <button type="button" class="btn sm primary" data-act="diy-ob-open-ai" data-app="${a(firstApp.id)}">🤖 打开 AI 助手深度追问本校</button>
        </div>
        <div class="stack tight">
          ${tips.map(t => {
            const done = taskTitles.has(t.task);
            return `<div class="card row between" style="gap:14px;flex-wrap:wrap;align-items:center">
              <div style="flex:1 1 360px;min-width:0">
                <div class="row" style="gap:8px;flex-wrap:wrap"><span class="pill err">${a(t.badge)}</span><b style="color:var(--accent)">${a(t.title)}</b></div>
                <p class="small muted mt8" style="margin-bottom:0;line-height:1.65">${a(t.desc)}</p>
              </div>
              <button type="button" class="btn sm ${done ? "" : "primary"}" data-act="diy-ob-adopt-tip" data-app="${a(firstApp.id)}" data-title="${a(t.task)}" data-due="${a(t.due)}" ${done ? "disabled" : ""}>${done ? "✓ 已采纳进首校待办" : "+ 一键采纳为待办提醒"}</button>
            </div>`;
          }).join("")}
        </div>
        <div class="row between" style="flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid var(--line)">
          <button type="button" class="btn" data-act="diy-ob-goto" data-step="3">← 返回上一步</button>
          <button type="button" class="btn primary" data-act="diy-ob-complete">完成首校实操，查看我的《首校建档通关诊断书》 →</button>
        </div>
      </div>`;
    } else {
      const appName = firstApp?.name || "首所目标音乐院校",
        appTasksCnt = firstApp ? diyAppTasks(acct, firstApp.id).length : ea.of("tasks", acct.id).length,
        remApps = Math.max(0, ent.appLimit - apps.length),
        isPaidNow = "free" !== ent.planEffective;
      body = `<div class="stack">
        <div class="fq-grad-plum" style="padding:22px 24px">
          ${diyWmLogo()}
          <div class="fq-grad-inner row between" style="gap:16px;flex-wrap:wrap;align-items:center">
            <div style="flex:1 1 380px">
              <span class="diy-badge" style="background:rgba(52,211,153,.22);color:#A7F3D0">🎉 首校建档 100% 通关 · 工作台已就绪</span>
              <h2 style="margin:8px 0 6px;color:#fff;font-size:21px">恭喜 ${a(acct.name)}！你已搭好「${a(appName)}」完整申请框架</h2>
              <div class="small" style="color:rgba(255,255,255,.88)">已解锁 <b>${openCnt}/${ent.allSchools ? "全库" : ent.schoolQuota}</b> 所详查校 · 已建立 <b>${appTasksCnt} 项</b> 倒推排期与避坑任务 · ${isPaidNow ? `当前已激活 <b>${a(diyPlanMeta(ent).name)}</b>，可继续建档 <b>${remApps} 所</b> 目标校。` : `免费版还可继续建档 <b>${remApps} 所</b> 目标校。`}</div>
            </div>
            <button type="button" class="btn" style="background:rgba(255,255,255,.16);color:#fff;border-color:rgba(255,255,255,.3)" data-act="diy-ob-finish" data-href="${firstApp ? "#/app/" + a(firstApp.id) : "#/home"}">${isPaidNow ? "进入已解锁工作台 →" : "先用免费版进入工作台 →"}</button>
          </div>
        </div>

        <div>
          <h3 style="margin:4px 0 4px;color:var(--accent);font-size:16px">💡 建好 1 所学校只需 3 分钟；当你开始 <span style="color:var(--focus)">5–8 所多校联申</span> 时，这 3 个高频痛点怎么破？</h3>
          <p class="small muted" style="margin:0">按你的联申阶段随时解锁对应工具包（支持<b>小红书/微店兑换码当场秒开</b>或<b>扫码找枫琴顾问购码</b>；到期数据永不删除）：</p>
        </div>

        <div class="diy-tier-grid">
          <div class="diy-tier-card">
            <span class="diy-badge">解决：查全库 + 双截止防漏</span>
            <b style="font-size:15.5px;color:var(--accent)">启航版</b>
            <div class="diy-tier-price">¥599 <small>/ 365 天</small></div>
            <div class="stack tight" style="flex:1">
              <div class="diy-check"><b>✓</b><span><b>整座音乐院校官方库无限详查</b>（不限 ${ent.schoolQuota} 所）</span></div>
              <div class="diy-check"><b>✓</b><span>扩容至 <b>30 所目标校</b> + 全套 12 项专业模板</span></div>
              <div class="diy-check"><b>✓</b><span><b>一校多平台（UCAS + Acceptd）独立截止追踪</b></span></div>
              <div class="diy-check"><b>✓</b><span>15 次 Flash AI + <b>纯净无水印家长汇报 PDF</b></span></div>
            </div>
            <button type="button" class="btn sm mt8" data-act="diy-paywall" data-key="dual_platform" data-tier="starter_599">输入兑换码 / 解锁启航版 ¥599</button>
          </div>

          <div class="diy-tier-card hot">
            <div class="row between"><span class="diy-badge pro">🔥 82% 多校联申首选</span><span class="tiny" style="color:var(--focus);font-weight:800">平均每校不到 ¥110</span></div>
            <b style="font-size:15.5px;color:var(--accent)">进阶工作流版</b>
            <div class="diy-tier-price" style="color:var(--focus)">¥899 <small>/ 365 天</small></div>
            <div class="stack tight" style="flex:1">
              <div class="diy-check"><b>✓</b><span>含启航版 ¥599 全部权益</span></div>
              <div class="diy-check"><b>✓</b><span><b>跨校曲目单统筹 + AI 曲目时期合规核对</b></span></div>
              <div class="diy-check"><b>✓</b><span><b>推荐人 × 院校二维投递催交矩阵</b></span></div>
              <div class="diy-check"><b>✓</b><span><b>文书多版本快照回滚</b> + <b>80 Flash / 20 Pro AI</b></span></div>
            </div>
            <button type="button" class="btn sm primary mt8" data-act="diy-paywall" data-key="repertoire" data-tier="pro_899">立即解锁进阶版 ¥899（支持输码秒开）</button>
          </div>

          <div class="diy-tier-card vip">
            ${diyWmLogo()}
            <div class="fq-grad-inner" style="display:flex;flex-direction:column;gap:8px;height:100%">
              <span class="diy-badge vip">🛡️ 零试错成本 · 100% 全额抵扣全案</span>
              <b style="font-size:15.5px;color:#fff">护航版（含真人导师把关）</b>
              <div class="diy-tier-price">¥1,299 <small>/ 365 天</small></div>
              <div class="stack tight" style="flex:1">
                <div class="diy-check"><b>✓</b><span>含进阶版全部功能 + <b>200 Flash / 60 Pro AI</b></span></div>
                <div class="diy-check"><b>✓</b><span>赠 <b>1 次枫琴资深导师 1v1 选校/曲目/文书体检券</b></span></div>
                <div class="diy-check"><b>✓</b><span><b>18 个月内签约枫琴全案 100% 全额抵扣 ¥1,299！</b></span></div>
                <div class="diy-check"><b>✓</b><span>转正时<b>所有已填选校/曲目/文书 1:1 无损迁入顾问系统</b></span></div>
              </div>
              <button type="button" class="btn sm fq-gold-btn mt8" data-act="diy-paywall" data-key="escort_voucher" data-tier="escort_1299">解锁护航版 / 咨询全额抵扣 ¥1,299 →</button>
            </div>
          </div>
        </div>

        <div class="row between" style="flex-wrap:wrap;gap:10px;padding-top:8px;border-top:1px solid var(--line)">
          <button type="button" class="btn" data-act="diy-ob-goto" data-step="4">← 查看上一页避坑建议</button>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button type="button" class="btn" data-act="diy-ob-finish" data-href="#/membership">前往会员中心对比完整表格</button>
            <button type="button" class="btn primary" data-act="diy-ob-finish" data-href="${firstApp ? "#/app/" + a(firstApp.id) : "#/home"}">进入我的首校 4-Tab 工作台 →</button>
          </div>
        </div>
      </div>`;
    }

    return `<div class="diy-ob-shell"><div class="diy-ob-box stack">
      <div class="panel" style="padding:16px 20px">
        <div class="row between" style="flex-wrap:wrap;gap:10px">
          <div class="row" style="gap:10px"><img src="${a(e)}" alt="Fantasme" style="width:36px;height:34px;object-fit:contain"><div><b style="color:var(--accent);font-size:15px">枫琴申请工作站 · 3 分钟建好你的第一所梦校</b><div class="tiny muted2">沉浸式新手实操向导 · 所有操作均真实保存到你的个人工作台</div></div></div>
          ${curStep < 5 ? `<button type="button" class="btn sm" data-act="diy-ob-skip">先跳过，稍后在首页继续（保留进度） ✕</button>` : `<button type="button" class="btn sm primary" data-act="diy-ob-finish" data-href="#/home">进入工作台首页 →</button>`}
        </div>
        <div class="diy-ob-steps">
          ${stepDefs.map(([t, s]) => {
            const isCurr = curStep === t,
              isDone = t < curStep || (5 === curStep && 5 === t);
            return `<button type="button" class="diy-ob-step ${isCurr ? "curr" : isDone ? "done" : ""}" data-act="diy-ob-goto" data-step="${t}"><b class="tiny" style="display:block;color:${isCurr ? "var(--focus)" : isDone ? "var(--ok)" : "var(--muted)"}">${isDone && !isCurr ? "✓ " : ""}第 ${t} 步</b><span class="small" style="font-weight:700;color:var(--fg)">${a(s)}</span></button>`;
          }).join("")}
        </div>
      </div>
      <div class="panel" style="padding:22px 24px">${body}</div>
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
                return `<tr class="click" data-act="go" data-href="#/app/${a(e.id)}"><td><div class="td-main">${a(e.name)}</div><div class="td-sub">${a(e.program || "")}</div></td><td class="small">${a(n.map(t => t.platformName).join(" + ") || e.system || "—")}</td><td><span class="pill info">${Js[e.stage || 0]}</span></td><td>${o.date ? `${b(o.date, 14)}<span class="tiny ${o.verified ? "muted2" : "date-warn"}">${o.verified ? "已核实" : "待核实"}</span>` : '<span class="muted2">未公布/未填</span>'}</td><td>${d} / ${i.length}</td>
                <td>${s ? "ok" === l.status ? '<span class="pill ok">达标</span>' : "gap" === l.status ? '<span class="pill err">有差距</span>' : t.lang ? `<span class="small">${a(t.lang)}</span>` : '<span class="pill warn">未填成绩</span>' : `<span class="muted2" title="解锁该校要求库后自动比对">${Xs.replace("ui-icon", 'ui-icon" style="width:13px;height:13px')}</span>`}</td>
                <td>${s ? '<span class="pill ok">院校库</span>' : '<span class="pill plain">手动/待解锁</span>'}</td></tr>`;
              }).join("");
            return `<div class="page-head"><div><h2>我的申请<em>Applications</em></h2><p>已建 ${e.length} / ${ro ? "只读" : ent.appLimit} 所 · ${a(t.season || "")} · ${a(wa(t.level))} · ${a(ot(t.majorId))}</p></div><div class="page-actions"><button class="btn" data-act="diy-share-card">生成选校清单卡</button>${!ro ? `<button class="btn primary" data-act="diy-app-new">${I("plus")} 添加院校</button>` : ""}</div></div>
            <section class="panel"><div class="table-wrap"><table><thead><tr><th>院校 · 项目</th><th>提交平台</th><th>阶段</th><th>主截止</th><th>任务</th><th>语言核对</th><th>来源</th></tr></thead><tbody>${s || `<tr><td colspan="7">${Me("还没有添加院校", "点击右上角「添加院校」从音乐院校库导入或自由手填")}</td></tr>`}</tbody></table></div></section>`;
          }(s);
          break;
        case "app":
          n = diyAppPage(s, i.a, i.b || "overview");
          break;
        case "tasks":
          n = function (t) {
            const e = ea.of("tasks", t.id),
              s = e.filter(t => !["done", "na"].includes(t.status)),
              i = [["已逾期", s.filter(t => diyTaskDue(t) && u(diyTaskDue(t)) < 0)], ["14 天内到期", s.filter(t => diyTaskDue(t) && u(diyTaskDue(t)) >= 0 && u(diyTaskDue(t)) <= 14)], ["后续与未定日期", s.filter(t => !diyTaskDue(t) || u(diyTaskDue(t)) > 14)], ["已完成 / 不适用", e.filter(t => ["done", "na"].includes(t.status))]];
            return `<div class="page-head"><div><h2>任务清单<em>Tasks</em></h2><p>跨院校与共用平台任务统一排期；也可由 AI 体检发现重复或倒挂任务</p></div><div class="page-actions"><button class="btn" data-act="diy-ai-card" data-kind="check">AI 检查任务排期</button>${!ro ? `<button class="btn primary" data-act="diy-task-new">${I("plus")} 新建任务</button>` : ""}</div></div>
            <div class="stack">${i.filter(t => t[1].length).map(([t, e]) => `<section class="panel"><div class="panel-head"><div><h3>${a(t)}</h3></div><span class="count">${e.length}</span></div>${xa(0, e.sort((t, e) => $(diyTaskDue(t), diyTaskDue(e))))}</section>`).join("") || `<section class="panel"><div class="panel-body">${Me("还没有任务", "可在「院校详情 · 院校要求」勾选条款后预览生成，或点击右上角新建")}</div></section>`}</div>`;
          }(s);
          break;
        case "timeline":
          n = function (t) {
            const e = ea.of("apps", t.id),
              s = [
                ...e.flatMap(e => diyPartsOf(t, e).filter(t => t.deadline?.date).map(t => ({
                  date: t.deadline.date,
                  t: `${e.name} · ${t.label}截止（${t.platformName}）`,
                  s: t.deadline.verified ? "已核实官网日期" : "待核实参考日期",
                  kind: "dl",
                  href: "#/app/" + e.id
                }))),
                ...ea.of("rounds", t.id).filter(t => t.date || t.deadline).map(t => ({
                  date: t.date || t.deadline,
                  t: `${$a(e.find(e => e.id === t.applicationId))} · ${L[t.kind]?.label || "考试"}`,
                  s: [t.platform, t.location].filter(Boolean).join(" · ") || "考试/录像节点",
                  kind: "dl",
                  href: "#/app/" + t.applicationId + "/audition"
                })),
                ...ea.of("tasks", t.id).filter(t => diyTaskDue(t) && !["done", "na"].includes(t.status)).map(t => ({
                  date: diyTaskDue(t),
                  t: t.title,
                  s: $a(e.find(e => e.id === (t.appId || t.applicationId))),
                  kind: "task",
                  href: "#/tasks"
                }))
              ].sort((t, e) => $(t.date, e.date)).reduce((t, e) => ((t[e.date.slice(0, 7)] ||= []).push(e), t), {});
            return `<div class="page-head"><div><h2>申请时间线<em>Timeline</em></h2><p>汇总多提交平台截止、考试轮次与待办到期节点</p></div></div>
            <div class="stack">${Object.entries(s).map(([t, e]) => `<section class="panel"><div class="panel-head"><div><h3>${a(t.replace("-", " 年 "))} 月</h3></div><span class="count">${e.length}</span></div><div class="list">${e.map(t => `<div class="item click" data-act="go" data-href="${a(t.href)}"><div class="mark ${"dl" === t.kind || u(t.date) < 0 ? "err" : u(t.date) <= 7 ? "warn" : ""}">${I("dl" === t.kind ? "flag" : "checksq")}</div><div class="main"><div class="title">${a(t.t)}</div><div class="meta">${a(t.s || "")}</div></div><div class="side"><b class="small ${h(t.date)}">${p(t.date)}</b><span class="tiny muted2">${v(t.date)}</span></div></div>`).join("")}</div></section>`).join("") || `<section class="panel"><div class="panel-body">${Me("还没有关键日期", "在院校概览中补充提交截止或创建任务后会自动汇总于此")}</div></section>`}</div>`;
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
              i = { todo: ["未开始", "plain"], doing: ["准备中", "warn"], collecting: ["收集中", "warn"], done: ["已完成", "ok"], approved: ["已定稿", "ok"] };
            return `<div class="page-head"><div><h2>材料外链库<em>Cloud Links</em></h2><p>统一管理成绩单、预录像、作品集等外部网盘链接（仅支持 http:// 或 https://，零文件上传更安全轻便）</p></div><div class="page-actions">${!ro ? `<button class="btn primary" data-act="diy-mat-new">${I("plus")} 登记外链材料</button>` : ""}</div></div>
            <section class="panel"><div class="table-wrap"><table><thead><tr><th>材料名称</th><th>关联院校</th><th>状态</th><th>云盘外链</th><th>备注</th><th></th></tr></thead><tbody>${e.map(t => {
              const e = i[t.status] || ["未开始", "plain"],
                d = (t.applicationIds || []).map(t => s.find(e => e.id === t)?.name).filter(Boolean);
              return `<tr><td class="td-main">${a(t.title)}</td><td class="small">${a(d.length ? d.join("、") : "通用")}</td><td><span class="pill ${e[1]}">${e[0]}</span></td><td>${S(t.link) ? `<a href="${a(S(t.link))}" target="_blank" rel="noopener noreferrer">打开链接 ${I("external")}</a>` : '<span class="muted2">—</span>'}</td><td class="small">${a(t.note || "")}</td><td>${!ro ? `<button class="btn sm ghost" data-act="diy-mat-edit" data-id="${a(t.id)}">${I("edit")}</button>` : ""}</td></tr>`;
            }).join("") || `<tr><td colspan="6">${Me("还没有登记任何外链材料")}</td></tr>`}</tbody></table></div></section>`;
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
            const e = pa(t);
            return `<div class="page-head"><div><h2>我的资料<em>Profile</em></h2><p>手机号 ${a(diyMaskPhone(t))}（登录账号，不可修改）</p></div><div class="page-actions">${!ro ? `<button class="btn" data-act="go" data-href="#/onboarding">首校 5 步实操向导</button>` : ""}<button class="btn" data-act="diy-export">${I("download")} 导出全部数据 JSON</button><button class="btn primary" data-act="go" data-href="#/membership">会员与兑换码</button></div></div>
            <div class="grid cols-main"><section class="panel"><div class="panel-head"><div><h3>${I("user")} 基本申请画像</h3><p>用于匹配院校库要求层次与语言分档比对</p></div>${!ro ? `<button class="btn sm primary" data-act="diy-profile-edit">${I("edit")} 编辑</button>` : ""}</div><div class="panel-body">
              ${[["姓名", t.name], ["申请层次", wa(t.level)], ["申请季", t.season], ["主申专业方向", ot(t.majorId)], ["目前学校 / 专业", t.currentSchool], ["目标国家 / 地区", t.countries], ["当前语言成绩", t.lang]].map(([t, e]) => `<div class="diy-kv"><span>${t}</span><b>${a(e || "—")}</b></div>`).join("")}</div></section>
            <div class="stack">
              <section class="panel"><div class="panel-head"><div><h3>${I("shield")} 会员权益概览</h3></div><span class="diy-badge ${pm.cls}">${a(pm.name)}</span></div><div class="panel-body small" style="line-height:1.9">
                有效期：<b>${ent.expiresAt ? p(ent.expiresAt) + (ent.readOnly ? "（已到期 · 只读保护）" : `（剩 ${ent.daysLeft} 天）`) : "永久基础免费"}</b><br>
                申请院校上限：<b>${ro ? "只读保留" : ent.appLimit + " 所"}</b> · 院校库详查：<b>${ent.allSchools ? "全库已开" : `${ua.openSchools(t).length} / ${ent.schoolQuota} 所`}</b><br>
                曲目/推荐人/文书历史版本：<b>${ent.hasRepertoire ? "已全部开放" : "进阶版 ¥899+ 开放"}</b><br>
                AI 助手周期额度：<b>Flash ${ent.aiFlashLimit} 次 / Pro ${ent.aiProLimit} 次</b>
                ${e.length ? `<div class="mt16" style="color:var(--warn)">待顾问处理的联系请求：${e.map(t => a("voucher" === t.kind ? "专家体检券预约" : "service" === t.kind ? "会员/全案咨询" : t.kind)).join("、")}</div>` : ""}
              </div></section>
              <section class="panel"><div class="panel-head"><div><h3>账号与数据安全</h3></div></div><div class="panel-body stack tight"><button class="btn" data-act="diy-pw">修改登录密码</button><button class="btn" data-act="diy-export">导出本人全量申请备份 (JSON)</button><button class="btn danger" data-act="diy-delete-self">注销账号（彻底删除我的全部数据）</button></div></section>
            </div></div>`;
          }(s);
      }
    } catch (t) {
      console.error(t), n = `<div class="notice err">${I("alert")}<div><strong>页面出错</strong>${a(t.message)}</div></div>`;
    }
    const o = "app" === i.name ? "apps" : i.name,
      r = function (t) {
        const e = ea.of("tasks", t.id).filter(t => !["done", "na"].includes(t.status)).length,
          s = ua.openSchools(t).length;
        return [
          ["home", "home", "工作台"],
          ["apps", "book", "我的申请", ea.of("apps", t.id).length],
          ["tasks", "checksq", "任务", e],
          ["timeline", "calendar", "时间线"],
          ["recommenders", "users", "推荐人矩阵", ent.hasRecommenders ? ea.of("recommenders", t.id).length : "🔒"],
          ["docs", "file", "文书", ea.of("docs", t.id).length],
          ["files", "folder", "材料外链库"],
          ["library", "search", "院校要求库", ent.allSchools ? "全库" : `${s}/${ent.schoolQuota}`],
          ["ai", "message", "AI 申请助手"],
          ["report", "report", "进度报告"],
          ["membership", "award", "会员与兑换码", ent.hasVoucher && "available" === ent.voucherState?.status ? "券" : ""],
          ["profile", "user", "我的资料"]
        ];
      }(s),
      c = (r.find(t => t[0] === o) || [])[2] || "工作台";
    d.innerHTML = `<div class="shell">
    <aside class="sidebar">
      <div class="brand"><img src="${e}" alt="Fantasme"><div><div class="brand-title">枫琴申请工作站</div><div class="brand-en">DIY Workspace 2.0</div></div></div>
      <nav class="nav">${r.map(([t, e, s, i]) => `<button class="nav-btn ${o === t ? "active" : ""}" data-act="go" data-href="#/${t}">${I(e)}${a(s)}${i ? `<span class="nav-count">${a(i)}</span>` : ""}</button>`).join("")}
        <button class="nav-btn diy-service" data-act="go" data-href="#/membership">${I("award")}${"escort_1299" === ent.planEffective ? "护航体检券与全案抵扣" : "兑换码 / 升级会员权益"}</button>
      </nav>
      <div class="side-bottom">
        <div class="fq-grad-gold" style="padding:10px 11px;margin-bottom:10px;border-radius:12px">
          ${diyWmLogo()}
          <div class="fq-grad-inner tiny" style="line-height:1.45">
            <b style="color:#FCD34D;display:block">觉得多校 DIY 太耗时？</b>
            <span style="color:rgba(254,243,199,.88)">护航版 ¥1,299 <b>100% 全额抵扣</b>全案，已填记录 <b>1:1 无损迁入</b>顾问系统。</span>
            <button type="button" class="linkbtn tiny" style="color:#FDE68A;font-weight:800;display:block;margin-top:4px" data-act="diy-paywall" data-key="escort_voucher">了解导师把关与全额抵扣 →</button>
          </div>
        </div>
        <div class="me">${Ve(s.name)}<div><b>${a(s.name)}</b><span>${a(pm.name)}</span></div><span class="spacer"></span><button class="btn icon ghost" data-act="diy-logout" title="退出登录">${I("logout")}</button></div>
        <div class="tiny muted2">${j} · ${a(pm.short)}${t ? "" : " · 本地演示"}</div>
      </div>
    </aside>
    <main class="main">
      <header class="topbar"><div class="row" style="gap:10px;min-width:0"><button class="btn icon mobile-toggle" data-act="toggle-nav" aria-label="菜单">☰</button><div class="crumbs"><span class="cur">${a("app" === i.name ? "院校工作台" : c)}</span></div></div>
        <div class="top-actions">${!ro && "free" === ent.planEffective ? `<button class="btn sm" data-act="go" data-href="#/onboarding">首校5步向导</button>` : ""}<button class="btn sm" data-act="diy-ai-open">AI 助手</button><button class="diy-badge ${pm.cls}" style="border:0;cursor:pointer" data-act="go" data-href="#/membership">${a(pm.name)}</button></div></header>
      <div class="content">${diyTopBanner(s, ent)}${n}</div>
    </main></div>`, document.body.classList.remove("nav-open");
  }
  function Ia(t) {
    const apps = ea.of("apps", t.id),
      s = diyEnt(t),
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
          s: `${t.platformName} · ${t.deadline.verified ? "已核实" : "待核实"}`,
          href: "#/app/" + e.id
        }))),
        ...i.filter(t => diyTaskDue(t)).map(t => ({
          date: diyTaskDue(t),
          t: t.title,
          s: $a(ea.d.apps.find(e => e.id === (t.appId || t.applicationId))),
          href: "#/tasks"
        }))
      ].filter(t => {
        const e = u(t.date);
        return null !== e && e >= 0 && e <= 30;
      }).sort((t, e) => $(t.date, e.date)),
      showVoucherPrompt = s.hasVoucher && "available" === s.voucherState?.status && !s.readOnly;

    let stagePromo = "";
    if (showVoucherPrompt) {
      stagePromo = `<div class="fq-grad-gold" style="padding:18px 20px">${diyWmLogo()}<div class="fq-grad-inner"><div class="row between"><span class="diy-badge vip">护航版专家体检券待使用</span><span class="tiny" style="color:#FDE68A">限核销 1 次</span></div><h3 style="margin:8px 0 4px;color:#fff">卡在曲目搭配或核心文书定方向？</h3><p class="small" style="color:rgba(254,243,199,.9);margin:0;line-height:1.65">预约枫琴资深导师做 1 次 1v1 人工深度把关；18 个月内若转入枫琴全案，已付 ¥1,299 <b>100% 全额抵扣</b>且当前所有记录 1:1 无损迁入。</p><button class="btn sm fq-gold-btn mt8" data-act="diy-voucher-modal">立即预约资深导师 1v1 体检 →</button></div></div>`;
    } else if ("free" === s.planEffective && apps.length >= s.appLimit) {
      stagePromo = `<div class="diy-promo" style="display:block">${diyWmLogo()}<div class="fq-grad-inner row" style="gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1 1 200px"><span class="diy-badge" style="background:#FCD34D;color:#3B1F0B">阶段提醒 · 免费 3 校已满</span><b style="display:block;margin-top:6px">音乐留学稳妥联申通常需 6–8 所冲刺/主申/保底梯度</b><p>升级进阶版 ¥899 立享 <b>30 所目标校扩容 + 跨校曲目复用核对 + 推荐人二维催交矩阵</b>；或选护航版 ¥1,299 赠导师把关券且全案 100% 全额抵扣。</p><div class="row mt8" style="gap:8px;flex-wrap:wrap"><button class="btn sm fq-gold-btn" data-act="diy-paywall" data-key="fourth_school">立即扩容至 30 校 (支持输码秒开) →</button></div></div>${ba()}</div></div>`;
    } else if ("starter_599" === s.planEffective) {
      stagePromo = `<div class="diy-promo" style="display:block">${diyWmLogo()}<div class="fq-grad-inner row" style="gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1 1 200px"><span class="diy-badge" style="background:rgba(255,255,255,.18);color:#fff">多校联申进阶装备</span><b style="display:block;margin-top:6px">多校曲目混用怕撞雷？教授网推怕漏传？</b><p>升级进阶版 ¥899 解锁<b>跨校曲目统筹 + AI 曲目合规核对 + 推荐人二维矩阵 + 文书多版本快照</b>；护航版 ¥1,299 更含真人导师体检券与全案全额抵扣。</p><div class="row mt8" style="gap:8px;flex-wrap:wrap"><button class="btn sm fq-gold-btn" data-act="diy-paywall" data-key="repertoire">升级进阶版 ¥899 / 护航版 ¥1,299 →</button></div></div>${ba()}</div></div>`;
    } else {
      stagePromo = `<div class="diy-promo" style="display:block">${diyWmLogo()}<div class="fq-grad-inner row" style="gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1 1 200px"><div class="tiny" style="color:#FDE68A;font-weight:800">枫琴音乐联申防漏装备 · 零试错无缝升级</div><b style="display:block;margin-top:4px">别让双平台截止错位或曲目漏时期毁掉一年准备</b><p>启航版 ¥599 开整库与 UCAS+Acceptd 双平台截止；进阶版 ¥899 开跨校曲目、二维网推与文书多版本；护航版 ¥1,299 含<b>导师 1v1 体检券 + 转全案 100% 全额抵扣</b>。</p><div class="row mt8" style="gap:8px;flex-wrap:wrap"><button class="btn sm fq-gold-btn" data-act="diy-paywall" data-key="repertoire">输入兑换码 / 查看升级方案 →</button>${diyShopBtn("btn sm", "小红书/微店自助拍码")}</div></div>${ba()}</div></div>`;
    }

    return `${showQuestBar ? `<div class="diy-quest-bar">
      <div style="flex:1 1 320px;min-width:0">
        <div class="row" style="gap:8px;flex-wrap:wrap"><span class="diy-badge pro">新手首校通关指南 · 已完成 ${doneSteps} / 5 步</span><span class="tiny muted2">还差约 1 分钟即可生成《首校建档通关诊断书》</span></div>
        <b style="display:block;margin-top:5px;color:var(--accent)">${0 === apps.length ? "挑 1 所梦校免费解锁官方条款，自动计算语言分差并生成倒推排期" : `继续完成「${a(apps[0].name)}」倒推排期与首次免费 AI 避坑扫描`}</b>
        <div class="diy-quest-prog"><i style="width:${Math.max(15, 20 * doneSteps)}%"></i></div>
      </div>
      <div class="row" style="gap:8px">
        <button class="btn sm primary" data-act="go" data-href="#/onboarding">继续完成第 ${ob.step} 步 →</button>
        <button class="btn sm ghost" data-act="diy-ob-dismiss" title="收起引导条">收起</button>
      </div>
    </div>` : ""}
    <div class="page-head"><div><h2>${Ye()}，${a(t.name)}<em>${a(diyPlanMeta(s).short)}</em></h2><p>${p(l())} · 区分「确定风险」与「待官网核实项」，不遗漏音乐院校双平台与曲目细节</p></div>
    <div class="page-actions"><button class="btn" data-act="diy-share-card">选校分享卡</button><button class="btn" data-act="diy-ai-card" data-kind="check">AI 全面体检</button>${!s.readOnly ? `<button class="btn primary" data-act="diy-app-new">${I("plus")} 添加院校</button>` : ""}</div></div>
    <div class="grid stats">
      ${Je("申请院校", `${apps.length} / ${s.readOnly ? "只读" : s.appLimit}`, `${apps.filter(e => ua.school(t, e.schoolId)).length} 所已连院校库`, { href: "#/apps" })}
      ${Je("确定风险 / 待核实", `${n} / ${o}`, n ? `${n} 项确定风险需立即处理` : "无确定逾期或硬性差距", { cls: n ? "err" : o ? "warn" : "" })}
      ${Je("待办任务", i.length, `7 天内到期 ${i.filter(t => diyTaskDue(t) && u(diyTaskDue(t)) <= 7).length} 项`, { href: "#/tasks" })}
      ${Je("院校库详查额度", s.allSchools ? "全库已开" : `${r} / ${s.schoolQuota}`, s.allSchools ? "含英文原文与考点" : `还可免费永久解锁 ${Math.max(0, s.schoolQuota - r)} 所`, { href: "#/library" })}
    </div>
    <div class="grid cols-main"><div class="stack">
      <section class="panel"><div class="panel-head"><div><h3>${I("alert")} 风险与核实清单</h3><p><span class="pill warn" style="margin-right:4px">确定项</span>为逾期/已核实截止/已选分档差距；<span class="pill plain" style="margin:0 4px">待核实</span>提示你对照官网确认</p></div></div>
        <div class="list">${d.map(ya).join("") || Me("一切正常", "目前没有逾期任务或紧急截止事项")}</div></section>
      <section class="panel"><div class="panel-head"><div><h3>${I("checksq")} 近期优先任务</h3></div><button class="btn sm" data-act="go" data-href="#/tasks">全部任务 ${I("arrow")}</button></div>${xa(0, i.slice().sort((t, e) => $(diyTaskDue(t), diyTaskDue(e))).slice(0, 6))}</section>
    </div><div class="stack">
      ${stagePromo}
      ${!s.readOnly && "escort_1299" !== s.planEffective ? `<form class="card stack tight" id="diyHomeRedeemForm"><div class="row between"><b class="small" style="color:var(--accent)">🎟️ 已有小红书 / 微店 / 顾问兑换码？</b><button type="button" class="linkbtn tiny" data-act="go" data-href="#/membership">对比四档权益 →</button></div><div class="row" style="gap:8px"><input class="input" name="code" style="flex:1;font-family:monospace;text-transform:uppercase" placeholder="输入兑换码秒级开通" required><button class="btn sm primary" type="submit">立即激活</button></div></form>` : ""}
      <section class="panel"><div class="panel-head"><div><h3>${I("calendar")} 未来 30 天关键节点</h3></div><button class="btn sm" data-act="go" data-href="#/timeline">时间线 ${I("arrow")}</button></div>
        <div class="list">${m.slice(0, 8).map(t => `<div class="item click" data-act="go" data-href="${a(t.href)}"><div class="mark ${u(t.date) <= 7 ? "warn" : ""}">${I("clock")}</div><div class="main"><div class="title">${a(t.t)}</div><div class="meta">${a(t.s)}</div></div><div class="side"><b class="small ${h(t.date)}">${p(t.date)}</b><span class="tiny muted2">${v(t.date)}</span></div></div>`).join("") || Me("未来 30 天没有紧急节点")}</div></section>
    </div></div>`;
  }
  const wa = t => (us.find(e => e[0] === t) || [, t || ""])[1];
  function xa(t, e) {
    const s = ha(),
      i = diyEnt(s).readOnly;
    return e.length ? `<div class="table-wrap"><table><thead><tr><th style="width:34px"></th><th>任务</th><th>院校</th><th>截止</th><th>状态</th><th></th></tr></thead><tbody>${e.map(t => {
      const e = ea.d.apps.find(e => e.id === (t.appId || t.applicationId)),
        s = diyTaskDue(t),
        d = ["done", "na"].includes(t.status);
      return `<tr><td><input type="checkbox" data-act="diy-task-done" data-id="${a(t.id)}" ${"done" === t.status ? "checked" : ""} ${i ? "disabled" : ""} aria-label="完成"></td><td><div class="td-main" style="${d ? "text-decoration:line-through;color:var(--muted2)" : ""}">${a(t.title)}</div><div class="td-sub">${a(t.src || (t.ai ? "AI 建议采纳" : ""))}${t.note ? " · " + a(t.note) : ""}</div></td><td class="small">${a(e ? e.name : "所有院校共用")}</td><td>${b(s)}</td>
      <td><select class="select" data-act="diy-task-status" data-id="${a(t.id)}" ${i ? "disabled" : ""}>${Object.entries(Ws).map(([e, s]) => `<option value="${e}" ${t.status === e ? "selected" : ""}>${s}</option>`).join("")}</select></td>
      <td>${i ? "" : `<button class="btn sm ghost" data-act="diy-task-edit" data-id="${a(t.id)}">${I("edit")}</button>`}</td></tr>`;
    }).join("")}</tbody></table></div>` : `<div class="panel-body">${Me("暂无任务")}</div>`;
  }
