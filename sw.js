// Permite instalar la app y usarla sin conexión.
// Estrategia: primero la red (así siempre ves la versión más nueva) y, si no hay internet, la copia guardada.
const CACHE = 'ecep-v1';
const FILES = [
  './', 'index.html', 'manifest.json', 'css/styles.css', 'js/app.js',
  'data/temario.js', 'data/preguntas-lenguaje.js', 'data/preguntas-matematica.js',
  'data/preguntas-historia.js', 'data/preguntas-ciencias.js', 'data/reales.js',
  'img/icon-192.png', 'img/icon-512.png', 'img/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
