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
