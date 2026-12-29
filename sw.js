/* Prima la rete, poi la cache quando si è offline */
const CACHE = 'segreto-v101';
const FILES = ['./', 'index.html', 'css-v101/app.css', 'css-v101/libri.css', 'js-v101/audios.js', 'js-v101/data.js', 'js-v101/books.js', 'js-v101/voice.js', 'js-v101/store.js', 'js-v101/art.js', 'js-v101/views.js', 'js-v101/dove.js', 'js-v101/coach.js', 'js-v101/app.js', 'js-v101/stage.js', 'js-v101/dove3d.js', 'manifest.webmanifest', 'assets/img/welcome.jpg', 'assets/img/esther.jpg', 'assets/img/bible.jpg', 'assets/img/hands.jpg', 'assets/img/tree.jpg', 'assets/img/journal.jpg', 'assets/img/cross.jpg', 'assets/img/l1.jpg', 'assets/img/l2.jpg', 'assets/img/l3.jpg', 'assets/img/l4.jpg', 'assets/img/l5.jpg', 'assets/img/l6.jpg', 'assets/img/l7.jpg', 'assets/img/p1.jpg', 'assets/img/p2.jpg', 'assets/img/p3.jpg', 'assets/img/p4.jpg', 'assets/img/p5.jpg', 'assets/img/p6.jpg', 'assets/img/p7.jpg'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('segreto-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const { origin } = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  /* Fonts: keep a copy so the app looks the same offline */
  if (/^https:\/\/fonts\.(googleapis|gstatic)\.com$/.test(origin)) {
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })));
    return;
  }
  if (origin !== location.origin) return;
  if (e.request.headers.has('range') || /\.mp3$/.test(e.request.url)) return; /* audio goes straight to the network */
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((r) => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});

