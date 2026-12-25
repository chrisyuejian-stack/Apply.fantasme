// Standalone adapter for the application system extracted from portal v2.2.1.
function applicationAssets(env) {
  return {
    async fetch(input, init) {
      const request = input instanceof Request ? input : new Request(input, init);
      const assetUrl = new URL(request.url);
      assetUrl.pathname = "/apply" + assetUrl.pathname;
      const get = (url) => env.ASSETS.fetch(new Request(url, {
        method: request.method === "HEAD" ? "HEAD" : "GET",
        headers: request.headers,
        redirect: "manual",
      }));
      let response = await get(assetUrl);
      for (let count = 0; count < 2 && response.status >= 300 && response.status < 400; count++) {
        const location = response.headers.get("Location");
        if (!location) break;
        const target = new URL(location, assetUrl);
        if (target.origin !== assetUrl.origin || !target.pathname.startsWith("/apply/")) break;
        response = await get(target);
      }
      return response;
    },
  };
}

const FQ_INDEXABLE_PUBLIC_PATHS = new Set([
  "/login",
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/login.js",
  "/logo.png",
  "/share-logo.png",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
  "/manifest.webmanifest",
]);

function fqWithRobotsPolicy(response, request, url) {
  const isPublicGet = (request.method === "GET" || request.method === "HEAD") &&
    response.status === 200 &&
    FQ_INDEXABLE_PUBLIC_PATHS.has(url.pathname);
  if (isPublicGet) {
    if (!response.headers.has("X-Robots-Tag")) return response;
    const out = new Response(response.body, response);
    out.headers.delete("X-Robots-Tag");
    return out;
  }
  const out = new Response(response.body, response);
  out.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return out;
}

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    let response;
    if (url.pathname.startsWith("/api/ai/") || url.pathname.startsWith("/api/diy/ai/")) {
      response = await fqaiRoute(request, env, url);
    } else if (url.pathname === "/__portal") {
      let site = String(env.SITE_URL || "").replace(/\/+$/, "");
      if (!site) {
        const host = url.hostname.toLowerCase();
        const domain = host.replace(/^apply\./, "");
        site = url.protocol + "//" + (domain === host || /pages\.dev$/.test(host) ? host : "www." + domain);
        if (url.port) site += ":" + url.port;
      }
      response = Response.redirect(site + "/portal", 302);
    } else {
      response = await $t.fetch(request, {
        DB: env.APPLY_DB,
        FILES: env.FILES,
        FILE_DAILY_UPLOAD_COUNT: env.FILE_DAILY_UPLOAD_COUNT,
        FILE_DAILY_UPLOAD_BYTES: env.FILE_DAILY_UPLOAD_BYTES,
        BOARD_V12_ENABLED: env.BOARD_V12_ENABLED,
        ASSISTANT_BRIDGE_SECRET: env.ASSISTANT_BRIDGE_SECRET,
        REQ_API_TOKEN: env.REQ_API_TOKEN,
        BRAND_HUB_ORIGIN: env.BRAND_HUB_ORIGIN,
        BRAND_BRIDGE_KEY: env.BRAND_BRIDGE_KEY,
        DIY_CODE_ENV: env.DIY_CODE_ENV,
        ASSETS: applicationAssets(env),
        SETUP_KEY: env.APPLY_SETUP_KEY,
        PBKDF2_ITERATIONS: env.PBKDF2_ITERATIONS,
        SITE_URL: env.SITE_URL,
        STATIC_CDN_ORIGIN: env.STATIC_CDN_ORIGIN !== undefined
          ? env.STATIC_CDN_ORIGIN
          : (url.hostname === "apply.fantasmearts.com" ? "https://fq-static.yijiexingtu.com" : ""),
      }, ctx);
    }
    return fqWithRobotsPolicy(response, request, url);
  },
};
export default worker;
