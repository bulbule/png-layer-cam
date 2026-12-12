// Cache aplikasi supaya kebuka instan & tetap jalan walau sinyal jelek
const CACHE = 'malika-cam-v13';
const FONT_CACHE = 'malika-fonts-v1';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest', 'favicon.ico', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png',
  'templates/malika-open.webp', 'templates/malika-open-sabtu.webp',
  'templates/malika-open-ramadhan.webp', 'templates/malika-visiting.webp', 'templates/malika-live-report.webp', 'templates/malika-biru.webp',
  'fonts/Cinzel-Regular.woff', 'fonts/Cinzel-Bold.woff', 'fonts/CinzelDecorative-Bold.woff'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FONT_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// stale-while-revalidate: tampil dari cache dulu, update di belakang
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const host = new URL(req.url).hostname;
  // font Google: simpan permanen setelah sekali unduh
  if (host === 'fonts.googleapis.com' || host === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONT_CACHE).then(async c => (await c.match(req)) ||
      fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; })));
    return;
  }
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
