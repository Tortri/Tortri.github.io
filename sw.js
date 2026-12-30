// Network-first service worker: always fresh when online, cached copy when offline.
// Never touches cross-origin requests (Cloudflare Worker API, CDNs) or non-GET requests.
const CACHE = 'portal-v11';
// Game Night files kept offline, so the solo games work without a connection once the site has been opened.
const PRECACHE = ['/games/', '/games/manifest.webmanifest', '/games/icons/icon-192.png',
  '/games/core/style.css', '/games/core/cards.css', '/games/solo/solo.css', '/games/bankroll/ui.css',
  '/games/core/fonts/lilita-one.woff2', '/games/core/fonts/baloo-2.woff2',
  '/games/core/app.js', '/games/core/api.js', '/games/core/config.js', '/games/core/sound.js', '/games/core/dice.js',
  '/games/core/fx.js', '/games/core/settings.js', '/games/core/cards.js', '/games/core/cardtable.js',
  '/games/registry.js', '/games/avatars.js', '/games/shared/cards.js',
  '/games/bankroll/rules.js', '/games/bankroll/data.js', '/games/core/local.js', '/games/core/polyfills.js', '/games/core/logline.js', '/games/ludo/rules.js', '/games/ludo/ui.js', '/games/ludo/ui.css', '/games/battleships/rules.js', '/games/battleships/ui.js', '/games/battleships/ui.css', '/games/solo/hockey.js', '/games/chess/rules.js', '/games/chess/engine.js', '/games/chess/ui.js', '/games/chess/ui.css', '/games/hexland/rules.js', '/games/hexland/data.js', '/games/hexland/ui.js', '/games/hexland/ui.css', '/games/yaniv/rules.js', '/games/chinchon/rules.js', '/games/poker/rules.js',
  '/games/solo/registry.js', '/games/solo/minesweeper.js', '/games/solo/sudoku.js'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => Promise.all(PRECACHE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api')) return;
  // cache: 'no-cache' revalida con el servidor (ETag) en cada carga: tras un push se ve enseguida lo nuevo.
  const fresh = req.mode === 'navigate' ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req, { cache: 'no-cache' });
  e.respondWith(fresh.then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })));
});
