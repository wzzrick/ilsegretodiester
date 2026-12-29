/* Prima la rete, poi la cache quando si è offline */
const CACHE = 'segreto-v8'; /* nome próprio: o app do upsell usa 'ester-' */
const FILES = [
  './',
  'index.html',
  'entrar.html',
  'css/styles.css',
  'css/simple.css',
  'css/theme.css',
  'css/esther.css',
  'css/experience.css',
  'css/reader.css',
  'js/icons.js',
  'js/data.js',
  'js/store.js',
  'js/books.js',
  'js/views.js',
  'js/app.js',
  'assets/img/logo-bible.svg',
  'assets/img/hero.png',
  'assets/img/welcome-bible.jpg',
  'assets/img/welcome-cross.jpg',
  'assets/img/module-secret.jpg',
  'assets/img/module-roots.jpg',
  'assets/img/module-prayers.jpg',
  'assets/img/module-journal.jpg',
  'manifest.webmanifest',
];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('segreto-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
