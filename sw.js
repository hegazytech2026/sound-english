const CACHE = 'sound-english-v7';
const SHELL = [
  './', './index.html', './css/styles.css', './css/fonts.css',
  './js/data-letters.js', './js/data-units.js', './js/audio.js', './js/app.js', './ocrad.js', './tess/tesseract.min.js', './tess/worker.min.js',
  './manifest.webmanifest',
  './fonts/cairo-arabic-400.woff2', './fonts/cairo-arabic-700.woff2',
  './fonts/cairo-latin-400.woff2', './fonts/cairo-latin-700.woff2',
  './icons/icon-192.png', './icons/icon-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match('./index.html'))));
});
