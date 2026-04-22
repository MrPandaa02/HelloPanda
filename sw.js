const CACHE = 'hello-panda-v8';
const CORE = ['./', './index.html', './manifest.json', './favicon-96x96.png', './apple-touch-icon.png', './web-app-manifest-192x192.png', './web-app-manifest-512x512.png', './img/panda-0-baby.jpg', './img/panda-1-cub.jpg', './img/panda-2-teen.jpg', './img/panda-3-adult.jpg', './img/panda-4-master.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Bypass YouTube and external domains
  if (url.hostname.includes('youtube.com') || url.hostname.includes('ytimg.com') || url.hostname.includes('googleapis.com') || url.hostname.includes('gstatic.com')) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    if (resp && resp.status === 200 && e.request.method === 'GET') {
      const clone = resp.clone();
      caches.open(CACHE).then(c => c.put(e.request, clone));
    }
    return resp;
  }).catch(() => caches.match('./index.html'))));
});
