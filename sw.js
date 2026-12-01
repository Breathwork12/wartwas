// Offline-Speicher für die Wartwas Test-App.
// Bei jeder Änderung an Dateien CACHE hochzählen, sonst sehen Tester die alte Version.
const CACHE = 'wartwas-mvp-0.1.15';
const FILES = [
  './', './index.html', './styles.css', './app.js', './config.js',
  './content/natur.js', './content/geschichte.js', './content/weltall.js',
  './manifest.webmanifest', './icons/icon.svg', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Audio direkt vom Server laden: Browser spulen über Teil-Anfragen (Range), die sich nicht zwischenspeichern lassen.
  if (url.pathname.includes('/audio/') || req.headers.has('range')) return;
  if (url.origin !== location.origin) {
    // Schriften: aus dem Netz, bei Erfolg zwischenspeichern
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; }).catch(() => hit)));
    return;
  }
  // Eigene Dateien: zuerst Netz (frische Inhalte), sonst Zwischenspeicher
  e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html'))));
});
