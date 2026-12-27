/* 我的邮电局 PWA Service Worker
 * 网络优先：在线时始终取最新页面与资源；离线时使用最近一次缓存。
 * 数据文件（data/*.json）由页面 fetchJson 写入 my-post-office-data 缓存，离线时由这里直接回退读取。
 */
const CACHE_PREFIX = "my-post-office-shell-";
const CACHE_NAME = CACHE_PREFIX + "v2";
const APP_SHELL = [
  "index.html",
  "manifest.json",
  "icons/icon-192.png?v=2",
  "icons/icon-512.png?v=2",
  "icons/icon-maskable-512.png?v=2",
  "icons/apple-touch-icon.png?v=2",
];

function scopeUrl(path) {
  return new URL(path, self.registration.scope).href;
}

function indexUrl() {
  return scopeUrl("index.html");
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL.map(scopeUrl)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function cacheResponse(url, response) {
  if (!response || !response.ok) return Promise.resolve();
  const copy = response.clone();
  return caches
    .open(CACHE_NAME)
    .then((cache) => cache.put(url, copy))
    .catch(() => {});
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigate = request.mode === "navigate";
  const isData = url.pathname.indexOf("/data/") >= 0;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok && !isData) {
          const key = isNavigate ? indexUrl() : request.url;
          return cacheResponse(key, response).then(() => response);
        }
        return response;
      })
      .catch(() =>
        caches.match(request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (isNavigate) {
            return caches.match(indexUrl()).then((page) => page || Response.error());
          }
          return Response.error();
        })
      )
  );
});
