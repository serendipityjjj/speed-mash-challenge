// 온라인이면 항상 최신 파일을 받고, 오프라인이면 저장해 둔 파일로 실행합니다.
const CACHE = 'speed-mash-challenge-v1';
const FILES = ['./', 'index.html', 'tailwind.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'jua.woff2', 'inter-400.woff2', 'inter-600.woff2', 'inter-800.woff2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
