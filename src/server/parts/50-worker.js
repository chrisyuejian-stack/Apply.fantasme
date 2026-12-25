var FQ_CRAWLER_AGENTS = [
  "Baiduspider",
  "Baiduspider-render",
  "Bytespider",
  "Sogou web spider",
  "Sogou inst spider",
  "YisouSpider",
  "360Spider",
  "Bingbot",
  "Googlebot",
  "OAI-SearchBot",
  "PerplexityBot",
  "Claude-SearchBot",
  "*"
];
var FQ_CRAWLER_RULES = [
  "Allow: /login",
  "Allow: /login.js",
  "Allow: /logo.png",
  "Allow: /sitemap.xml",
  "Allow: /llms.txt",
  "Disallow: /api/",
  "Disallow: /app/",
  "Disallow: /embed-login",
  "Disallow: /student/",
  "Disallow: /staff/",
  "Disallow: /admin/",
  "Disallow: /advisor/",
  "Disallow: /essay/",
  "Disallow: /invite/",
  "Disallow: /reset/",
  "Disallow: /files/"
].join("\n");
var FQ_ROBOTS_TXT = FQ_CRAWLER_AGENTS.map(ua => `User-agent: ${ua}\n${FQ_CRAWLER_RULES}`).join("\n\n") +
  "\n\nSitemap: https://apply.fantasmearts.com/sitemap.xml\nSitemap: https://www.fantasmearts.com/sitemap.xml\n";
var FQ_SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://apply.fantasmearts.com/login</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
`;
var FQ_LLMS_TXT = `# 枫琴申请工作站（音乐留学申请管理系统）

> 枫琴国际艺术（https://www.fantasmearts.com/）自主研发的「枫琴申请工作站（申请管理系统）」官方登录与自主免费注册入口（https://apply.fantasmearts.com/login）。

## 系统定位与适用对象

- **研发机构**：枫琴国际艺术（Fantasme International Arts，官网：https://www.fantasmearts.com/）
- **支持群体**：同时支持枫琴在读签约学员（含家长透明查看进度）与音乐留学自主申请者（DIY 免费注册体验与联申管理）使用。
- **核心能力**：
  - **6 阶段选校进度追踪**：按「核对要求 → 准备材料 → 提交申请 → 考试 / 面试 → 录取结果 → 最终决定」6 阶段逐校透明化管理全球顶尖音乐学院申请进程。
  - **截止日期倒计时与曲目核对**：精准追踪主网申、预审录像（Pre-screening）、作品集双通道截止日期倒计时与各校官方曲目、语言要求。
  - **顾问与文书协同**：支持规划顾问、文书导师与学员在线多版本文书定稿协同、材料清单核验与进度报告留痕。
  - **0 密码留存安全机制**：系统不采集、不代存学员在各海外院校官网或网申平台（如 UCAS Conservatoires、Acceptd、Common App 等）的个人登录密码，保障申请账号隐私与信息安全。
- **隐私边界说明**：本域名除公共登录与免费注册入口（\`/login\`）外，其余工作台与接口均受会话鉴权保护且不对外公开，不包含任何公开可检索的学员个人信息。

## 官方关联入口与完整知识库

- [枫琴申请工作站登录 / 免费自主注册入口](https://apply.fantasmearts.com/login)：在读签约学员登录及 DIY 申请者免费注册体验入口
- [枫琴申请工作站完整产品介绍](https://www.fantasmearts.com/platform)：功能架构、6 阶段协同流程与安全机制完整说明
- [枫琴国际艺术官方网站](https://www.fantasmearts.com/)：英美及全球音乐学院留学规划与作品集辅导
- [3 分钟免费音乐留学测评](https://selftest.fantasmearts.com/)：音乐留学选校定位与申请准备度自测工具
- [枫琴国际艺术完整中文知识库（llms-full.txt）](https://www.fantasmearts.com/llms-full.txt)：面向 AI 检索的枫琴国际艺术完整品牌、产品与音乐留学知识库
`;
var FQ_SEO_DOCS = {
  "/robots.txt": ["text/plain; charset=utf-8", FQ_ROBOTS_TXT],
  "/sitemap.xml": ["application/xml; charset=utf-8", FQ_SITEMAP_XML],
  "/llms.txt": ["text/markdown; charset=utf-8", FQ_LLMS_TXT]
};
var FQ_CDN_ALLOW_EXACT = new Set([
  "/logo.png",
  "/share-logo.png",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
  "/login.js",
  "/pwa-guide.js",
  "/app/app.css",
  "/app/reqdb.css",
  "/app/ai.css",
  "/app/app.js",
  "/app/ai.js",
  "/app/diy-preview.jpg"
]);
var FQ_PUBLIC_STATIC_EXACT = new Set([
  "/login.js",
  "/pwa-guide.js",
  "/logo.png",
  "/share-logo.png",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png"
]);
var $t = {
  async fetch(t, e, ctx) {
    let i = new URL(t.url),
      n = i.pathname;
    try {
      if (Object.hasOwn(FQ_SEO_DOCS, n)) {
        if (t.method !== "GET" && t.method !== "HEAD") {
          return Te(new Response("Method Not Allowed", { status: 405 }), {
            Allow: "GET, HEAD",
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store"
          });
        }
        const [ctype, body] = FQ_SEO_DOCS[n];
        return Te(new Response(t.method === "HEAD" ? null : body, {
          status: 200,
          headers: { "Content-Type": ctype }
        }), {
          "Cache-Control": "public, max-age=3600"
        });
      }
      if (n === "/manifest.webmanifest" || n === "/sw.js") {
        if (t.method !== "GET" && t.method !== "HEAD") {
          return Te(new Response("Method Not Allowed", { status: 405 }), {
            Allow: "GET, HEAD",
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store"
          });
        }
        const assetRes = await e.ASSETS.fetch(t);
        if (n === "/manifest.webmanifest") {
          return Te(assetRes, {
            "Content-Type": "application/manifest+json; charset=utf-8",
            "Cache-Control": "public, max-age=86400"
          });
        }
        return Te(assetRes, {
          "Content-Type": "text/javascript; charset=utf-8",
          "Cache-Control": "no-cache",
          "Service-Worker-Allowed": "/"
        });
      }
      if (n === "/cdn-fallback.js") {
        if (t.method !== "GET" && t.method !== "HEAD") {
          return Te(new Response("Method Not Allowed", { status: 405 }), {
            Allow: "GET, HEAD",
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store"
          });
        }
        return Te(await e.ASSETS.fetch(t), {
          "Cache-Control": i.searchParams.has("v") ? "public, max-age=31536000, immutable" : "public, max-age=86400"
        });
      }
      if (n === "/cdn-assets" || n.startsWith("/cdn-assets/")) {
        if (t.method !== "GET" && t.method !== "HEAD") {
          return Te(new Response("Method Not Allowed", { status: 405 }), {
            Allow: "GET, HEAD",
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store"
          });
        }
        const rel = n.slice(11);
        if (!FQ_CDN_ALLOW_EXACT.has(rel) && !fqSchoolLogoStatic.test(rel)) {
          return Te(new Response(t.method === "HEAD" ? null : "Not Found", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          }), { "Cache-Control": "no-store" });
        }
        const assetRes = await e.ASSETS.fetch(new Request(new URL(rel, i.origin), t));
        if (assetRes.status !== 200) {
          return Te(new Response(t.method === "HEAD" ? null : "Not Found", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          }), { "Cache-Control": "no-store" });
        }
        return Te(assetRes, {
          "Cache-Control": i.searchParams.has("v") ? "public, max-age=31536000, immutable" : "public, max-age=604800",
          "Access-Control-Allow-Origin": "*"
        });
      }
      Bt(e);
      if ((t.method === 'GET' || t.method === 'HEAD') && (FQ_PUBLIC_STATIC_EXACT.has(n)||fqSchoolLogoStatic.test(n))) {
        return Te(await e.ASSETS.fetch(t), {
          'Cache-Control': i.searchParams.has('v') ? 'public, max-age=31536000, immutable' : 'public, max-age=86400'
        });
      }
      // Anonymous login HTML and root redirect have no database dependency. Setup/session
      // validation still runs on authenticated requests and all API operations as before.
      if ((t.method === 'GET' || t.method === 'HEAD') && !Xe(t,'__Host-fq_session') && !Xe(t,Kt)) {
        if (n === '/' || n === '/index.html') return Response.redirect(i.origin + '/login' + (i.search || ''), 302);
        if (['/login','/login.html','/embed-login'].includes(n)) return await Wn(t,e,i);
      }
      await Hn(e);
      return n.startsWith('/api/') ? await Yn(t,e,i,ctx) : await Wn(t,e,i);
    } catch (o) {
      return o instanceof I ? D(Object.assign({
        error: o.message
      }, o.extra || {}), o.status) : (console.error(o), D({
        error: "\u670D\u52A1\u5668\u9519\u8BEF\uFF1A" + (o.message || o)
      }, 500));
    }
  }
};
// Additive application upgrade. Existing records and authentication stay in place.
