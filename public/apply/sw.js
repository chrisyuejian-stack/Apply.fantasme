/* 枫琴申请工作站 · 最小安全 PWA Service Worker（仅缓存公开品牌图标，严禁缓存任何 API / HTML / 学员隐私数据） */
const ICON_CACHE = 'fq-pwa-icons-v1';
const PUBLIC_ICONS = new Set([
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
  '/share-logo.png',
  '/logo.png',
  '/manifest.webmanifest'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(ICON_CACHE)
      .then((cache) => cache.addAll([...PUBLIC_ICONS]).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== ICON_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  if (!PUBLIC_ICONS.has(url.pathname)) return;
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.status === 200) {
        const clone = res.clone();
        caches.open(ICON_CACHE).then((c) => c.put(req, clone)).catch(() => {});
      }
      return res;
    }))
  );
});
