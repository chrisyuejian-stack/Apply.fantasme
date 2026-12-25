function fqCanonicalPath(pathname) {
  let cur = pathname;
  for (let k = 0; k < 5; k++) {
    let next;
    try { next = decodeURIComponent(cur); } catch { throw new I(400, '路径无效'); }
    if (next === cur) break;
    cur = next;
  }
  if (/%[0-9a-f]{2}/i.test(cur)) throw new I(400, '路径无效');
  const collapsed = cur.replace(/\\/g, '/').replace(/\/+/g, '/');
  return new URL(collapsed.startsWith('/') ? collapsed : '/' + collapsed, 'https://fq.invalid').pathname;
}
function fqNormalizeStaticCdn(raw) {
  const s = String(raw || "").trim().replace(/\/+$/, "");
  if (!s) return "";
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" || u.username || u.password || u.pathname !== "/" || u.search || u.hash) return "";
    if (!/^[a-z0-9.-]+(?::\d+)?$/i.test(u.host)) return "";
    return u.origin;
  } catch {
    return "";
  }
}
function fqCspWithCdn(baseCsp, cdnOrigin) {
  if (!cdnOrigin) return baseCsp;
  return baseCsp
    .replace("script-src 'self'", `script-src 'self' ${cdnOrigin}`)
    .replace("style-src 'self' 'unsafe-inline'", `style-src 'self' 'unsafe-inline' ${cdnOrigin}`)
    .replace("img-src 'self' data:", `img-src 'self' data: ${cdnOrigin}`);
}
function fqRewriteHtmlForCdn(html, cdnOrigin) {
  if (!cdnOrigin) return html;
  const base = cdnOrigin + "/cdn-assets";
  return html
    .replace('<html lang="zh-CN">', `<html lang="zh-CN" data-cdn="${cdnOrigin}">`)
    .replace('<meta charset="utf-8">', `<meta charset="utf-8"><link rel="preconnect" href="${cdnOrigin}" crossorigin><script src="/cdn-fallback.js?v=20261224-cdn4" async></script>`)
    .replace('<link rel="icon" href="/logo.png">', `<link rel="icon" href="${base}/logo.png">`)
    .replace('<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">', `<link rel="apple-touch-icon" sizes="180x180" href="${base}/apple-touch-icon.png">`)
    .replace(/content="https:\/\/apply\.fantasmearts\.com\/share-logo\.png"/g, `content="${base}/share-logo.png"`)
    .replace(/<link rel="stylesheet" href="(\/app\/(?:app|reqdb|ai)\.css(?:\?v=[A-Za-z0-9._-]+)?)">/g, (_, p) => `<link rel="stylesheet" href="${base}${p}" data-fallback="${p}">`)
    .replace(/<img src="\/logo\.png"/g, `<img src="${base}/logo.png" data-fallback="/logo.png"`)
    .replace(/<img src="\/share-logo\.png"/g, `<img src="${base}/share-logo.png" data-fallback="/share-logo.png"`)
    .replace(/<script src="(\/(?:login\.js|pwa-guide\.js|app\/(?:app|ai)\.js)(?:\?v=[A-Za-z0-9._-]+)?)"( defer)?><\/script>/g, (_, p, d) => `<script src="${base}${p}" data-fallback="${p}"${d || ""}></script>`);
}
async function Wn(t, e, i) {
  let n = i.pathname,
    o = await Ce(e, t),
    r = a => e.ASSETS.fetch(new Request(new URL(a, i.origin), t)),
    s = o ? null : await Ne(e, t),
    cdnOrigin = fqNormalizeStaticCdn(e.STATIC_CDN_ORIGIN),
    htmlCsp = fqCspWithCdn(ot["Content-Security-Policy"], cdnOrigin);
  const canonicalPath = fqCanonicalPath(n);
  if (/^\/app\/vendor(?:\/|$)/i.test(canonicalPath) && (!o || !ve(o.user) || o.user.mustChange)) throw new I(403, '只有内部员工可以访问导出组件');
  if (n === '/embed-login') {
    let origins;
    try { origins = [new URL(e.SITE_URL).origin]; } catch {
      const base=i.hostname.replace(/^apply\./,'');
      origins=['https://'+base,'https://www.'+base];
    }
    const html = fqRewriteHtmlForCdn((await (await r('/login.html')).text())
      .replace('<head>', '<head><meta name="robots" content="noindex,nofollow,noarchive">')
      .replace('<body>','<body class="fq-embedded"'+(o||s?' data-session-ready="1"':'')+'>'), cdnOrigin);
    const res = Te(new Response(t.method === 'HEAD' ? null : html,{headers:{'Content-Type':'text/html; charset=utf-8'}}),{'Cache-Control':'no-store','Content-Security-Policy':htmlCsp.replace("frame-ancestors 'none'","frame-ancestors "+origins.join(' '))});
    res.headers.delete('X-Frame-Options'); return res;
  }
  if (n === "/" || n === "/index.html") {
    if (s) {
      let a = fqRewriteHtmlForCdn((await (await r("/app/index.html")).text()).replace("<body>", '<body data-diy="1">'), cdnOrigin);
      return Te(new Response(t.method === "HEAD" ? null : a, {
        headers: {
          "Content-Type": "text/html; charset=utf-8"
        }
      }), {
        "Cache-Control": "no-store",
        "Content-Security-Policy": htmlCsp
      });
    }
    if (o) {
      const rawRes = await r("/app/index.html");
      if (!cdnOrigin) return Te(rawRes, { "Cache-Control": "no-store" });
      const html = fqRewriteHtmlForCdn(await rawRes.text(), cdnOrigin);
      return Te(new Response(t.method === "HEAD" ? null : html, {
        headers: { "Content-Type": "text/html; charset=utf-8" }
      }), {
        "Cache-Control": "no-store",
        "Content-Security-Policy": htmlCsp
      });
    }
    return Response.redirect(i.origin + "/login" + (i.search || ""), 302);
  }
  if (n === "/login" || n === "/login.html") {
    if (o || s) return Response.redirect(i.origin + "/", 302);
    const rawLogin = await r("/login.html");
    if (!cdnOrigin) return Te(rawLogin, { "Cache-Control": "no-store" });
    const html = fqRewriteHtmlForCdn(await rawLogin.text(), cdnOrigin);
    return Te(new Response(t.method === "HEAD" ? null : html, {
      headers: { "Content-Type": "text/html; charset=utf-8" }
    }), {
      "Cache-Control": "no-store",
      "Content-Security-Policy": htmlCsp
    });
  }
  return /^\/app(?:\/|$)/i.test(canonicalPath) ? !o && !s ? new Response("\u9700\u8981\u767B\u5F55", {
    status: 401,
    headers: ot
  }) : Te(await e.ASSETS.fetch(t), {
    "Cache-Control": canonicalPath !== "/app/index.html" && (i.searchParams.has("v") || /^\/app\/vendor\//.test(canonicalPath))
      ? "private, max-age=31536000, immutable"
      : "private, no-cache"
  }) : Te(new Response(t.method === "HEAD" ? null : "Not Found", {
    status: 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  }), {
    "Cache-Control": "no-store"
  });
}
function fqBrandHubRelay(env, ctx, path, payload, req) {
  try {
    const rawOrigin = env && typeof env.BRAND_HUB_ORIGIN === "string" ? env.BRAND_HUB_ORIGIN.trim() : "";
    if (rawOrigin === "off" || rawOrigin === "0") return;
    const reqHost = req ? new URL(req.url).hostname.toLowerCase() : "";
    const isLiveHost = reqHost === "fantasmearts.com" || reqHost.endsWith(".fantasmearts.com") || reqHost.endsWith(".pages.dev");
    if (!rawOrigin && !isLiveHost) return;
    const base = (rawOrigin || "https://brand.fantasmearts.com").replace(/\/+$/, "");
    const headers = { "Content-Type": "application/json", "X-FQ-Source": "apply" };
    if (env && env.BRAND_BRIDGE_KEY) headers["X-FQ-Bridge-Key"] = String(env.BRAND_BRIDGE_KEY);
    const task = fetch(base + path, {
      method: "POST",
      headers,
      body: JSON.stringify(payload)
    }).catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(task);
  } catch {}
}
function fqApplicationSameOrigin(request) {
  if (request.method === 'GET' || request.method === 'HEAD') return;
  const origin = request.headers.get('Origin');
  if ((origin !== null && origin !== new URL(request.url).origin) || request.headers.get('Sec-Fetch-Site') === 'cross-site') throw new I(403, '请求来源不一致');
}
async function Yn(t, e, i, ctx) {
  let n = i.pathname.replace(/^\/api/, ""),
    o = t.method;
  if (n === "/integrations/assistant" || n.startsWith("/integrations/assistant/")) return fqAssistant(t,e,i);
  if (n === "/internal/req-snapshot") return fqInternalReqSnapshot(t, e);
  if (!["GET", "HEAD"].includes(o) && t.headers.get("X-FQ") !== "1") throw new I(403, "\u8BF7\u6C42\u88AB\u62D2\u7EDD");
  fqApplicationSameOrigin(t);
  if (n === "/utm" && o === "POST") {
    const p = await X(t).catch(() => ({}));
    const ua = t.headers.get("User-Agent") || "";
    const ip = t.headers.get("CF-Connecting-IP") || t.headers.get("X-Forwarded-For") || "local";
    fqBrandHubRelay(e, ctx, "/t/e", {
      product: "apply",
      event_type: ["pageview", "engage", "convert"].includes(p.event_type) ? p.event_type : "pageview",
      utm_source: String(p.utm_source || "").trim().slice(0, 80),
      utm_medium: String(p.utm_medium || "").trim().slice(0, 80),
      utm_campaign: String(p.utm_campaign || "").trim().slice(0, 120),
      utm_content: String(p.utm_content || "").trim().slice(0, 120),
      path: String(p.path || "/login").trim().slice(0, 200),
      referrer: String(p.referrer || "").trim().slice(0, 200),
      visitor_seed: `${ip}|${ua.slice(0, 100)}`,
      is_wechat: /MicroMessenger/i.test(ua)
    }, t);
    return D({ ok: !0 });
  }
  if (n === "/setup-status" && o === "GET") {
    let d = await e.DB.prepare("SELECT COUNT(*) AS n FROM users").first();
    return D({
      needsSetup: !d.n
    });
  }
  if (n === "/setup" && o === "POST") return Zn(t, e);
  if (n === "/login" && o === "POST") return Xn(t, e);
  if (n.startsWith("/diy/") || n.startsWith("/diy-admin/")) return await Vt(t, e, n, o, {
    json: D,
    HttpError: I,
    body: X,
    audit: N,
    ctx,
    readSession: Ce,
    reqdbHead: xe,
    reqdbSchool: async (p, f) => {
      let u = await p.DB.prepare("SELECT value FROM meta WHERE key = ?").bind("reqdb:school:" + f).first();
      return u ? JSON.parse(u.value) : [];
    }
  });
  if(n.startsWith('/reqdb/logo/')&&['GET','HEAD'].includes(o))return fqReqdbLogoRead(t,e,n.slice(12));
  let r = await Ce(e, t);
  if (!r && n === "/bootstrap" && o === "GET" && (await Ne(e, t))) return D({
    diy: !0,
    me: null,
    users: [],
    data: {},
    reqdb: null
  });
  if (!r) throw new I(401, "\u767B\u5F55\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55");
  let s = r.user;
  if (n === "/logout" && o === "POST") return await _t(e, r.tokenHash), D({
    ok: !0
  }, 200, {
    "Set-Cookie": Ie("", 0)
  });
  if (n === "/me" && o === "GET") return D({
    me: s
  });
  if (n === "/password" && o === "POST") {
    let d = await X(t),
      p = await e.DB.prepare("SELECT pw_hash, pw_salt FROM users WHERE id = ?").bind(s.id).first();
    if (!(await ae(String(d.old || ""), p.pw_hash, p.pw_salt))) throw new I(400, "\u5F53\u524D\u5BC6\u7801\u4E0D\u6B63\u786E");
    let f = re(d.new);
    if (f) throw new I(400, f);
    if (d.new === d.old) throw new I(400, "\u65B0\u5BC6\u7801\u4E0D\u80FD\u4E0E\u5F53\u524D\u5BC6\u7801\u76F8\u540C");
    let u = await H(d.new);
    return await e.DB.prepare("UPDATE users SET pw_hash = ?, pw_salt = ?, must_change = 0, updated_at = ? WHERE id = ?").bind(u.hash, u.salt, j(), s.id).run(), await Pe(e, s.id, r.tokenHash), await N(e, s.id, "password-change"), D({
      ok: !0
    });
  }
  if (s.mustChange) throw new I(403, "\u8BF7\u5148\u4FEE\u6539\u521D\u59CB\u5BC6\u7801", {
    mustChange: !0
  });
  if(n==='/reqdb/query'&&o==='GET')return fqReqdbQuery(e,s,i.searchParams.get('country')||'');
  if((n==='/reqdb/schools'&&o==='POST')||(n==='/reqdb/taxonomy'&&o==='PUT')||(n==='/reqdb/import'&&o==='POST')||(/^\/reqdb\/school\/[A-Za-z0-9_-]{1,64}$/.test(n)&&o==='DELETE')||(/^\/reqdb\/school\/[A-Za-z0-9_-]{1,64}\/records$/.test(n)&&o==='POST')||(/^\/reqdb\/school\/[A-Za-z0-9_-]{1,64}\/records\/[A-Za-z0-9_-]{2,80}$/.test(n)&&['PUT','DELETE'].includes(o)))return fqReqdbWrite(t,e,s,n);
  const schoolAsset=n.match(/^\/reqdb\/school\/([A-Za-z0-9_-]{1,64})(\/logo)?$/);
  if(schoolAsset&&((schoolAsset[2]&&['POST','DELETE'].includes(o))||(!schoolAsset[2]&&o==='PATCH')))return fqReqdbSchoolWrite(t,e,s,schoolAsset[1],!!schoolAsset[2]);
  const boardAction=n.match(/^\/board\/tasks\/([A-Za-z0-9_-]{2,80})\/(claim|release|block|done|reassign|delete)$/);
  if (boardAction && o==='POST') return fqBoardAction(t,e,s,boardAction[1],boardAction[2]);
  if (n==='/fees'||n.startsWith('/fees/')) return fqFees(t,e,s,i);
  if (n === '/files' || n.startsWith('/files/')) return fqFiles(t,e,s,i);
  const reviewChecks=n.match(/^\/documents\/([A-Za-z0-9_-]{2,80})\/review-checks$/);
  if(reviewChecks) return fqReviewChecks(t,e,s,reviewChecks[1]);
  const fqAction = n.match(/^\/documents\/([A-Za-z0-9_-]{2,80})\/(revise|proxy-confirm|review)$/);
  if (fqAction && o === 'POST') return fqDocumentAction(t,e,s,fqAction[1],fqAction[2]);
  if (n === "/bootstrap" && o === "GET") return Jn(e, s, i.searchParams.get("reqRev") || "");
  let a;
  if ((a = n.match(/^\/reqdb\/school\/([A-Za-z0-9_-]+)$/)) && o === "GET") {
    if(!ve(s)&&!(await fqReqdbStudentIds(e,s)).has(a[1]))throw new I(403,'尚未申请该院校');
    let d = await e.DB.prepare("SELECT value FROM meta WHERE key = ?").bind("reqdb:school:" + a[1]).first();
    return D({
      records: (d ? JSON.parse(d.value) : []).map(record=>ve(s)?record:fqSanitizeStudentRecord(record))
    });
  }
  if (n === "/reqdb") {
    if (s.role !== "supervisor") throw new I(403, "\u53EA\u6709\u7533\u8BF7\u4E3B\u7BA1\u53EF\u4EE5\u5BFC\u5165\u5BFC\u51FA\u9662\u6821\u5E93");
    if (o === "GET") return await N(e, s.id, "reqdb-export"), D((await Xt(e)) || {});
    if(o==='PUT')return fqReqdbWrite(t,e,s,'/reqdb/import',true);
  }
  if ((a = n.match(/^\/students\/([A-Za-z0-9_-]+)$/)) && o === "DELETE") return Vn(e, s, a[1]);
  if (a = n.match(/^\/t\/([A-Za-z]+)\/([A-Za-z0-9_-]+)$/)) return $n(t, e, s, a[1], a[2], o);
  if (n === "/users" && o === "POST") return Qn(t, e, s);
  if ((a = n.match(/^\/users\/([A-Za-z0-9_-]+)$/)) && o === "PUT") return ei(t, e, s, a[1], r);
  if ((a = n.match(/^\/users\/([A-Za-z0-9_-]+)\/reset$/)) && o === "POST") return ti(e, s, a[1]);
  if (n.startsWith("/admin/")) return ni(t, e, s, n.slice(7), o);
  throw new I(404, "\u63A5\u53E3\u4E0D\u5B58\u5728");
}
