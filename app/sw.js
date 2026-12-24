// Psychic101 service worker — offline support (v1.9.5)
// Strategy: precache the app shell (all pages + assets); network-first for
// navigations (fresh when online, cached when offline); cache-first for
// static assets (respects the ?v= cache-bust since the full URL is the key).
// Cross-origin requests (picsum.photos, wikipedia) are never intercepted.
const VERSION = 'p101-1.11.1';
const ASSET_CACHE = VERSION + '-assets';
const PAGE_CACHE = VERSION + '-pages';

const PRECACHE_URLS = [
  "/about",
  "/accessibility-he",
  "/accessibility",
  "/analyzer",
  "/card-guess",
  "/clair-id",
  "/color-sense",
  "/community",
  "/dial-trainer",
  "/dream-catcher",
  "/dream-tracker",
  "/energy-pulse",
  "/focus-orb",
  "/grounding",
  "/",
  "/intuition-dice",
  "/journal",
  "/mind-reader",
  "/partner",
  "/privacy-he",
  "/privacy",
  "/profile",
  "/random-viewer",
  "/rv-trainer",
  "/spaceshooter",
  "/telepathy-game",
  "/terms-he",
  "/terms",
  "/zener",
  "/utils.js?v=1.11.1",
  "/styles.css?v=1.11.1",
  "/index-app.js?v=1.11.1",
  "/og-image.png",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-512.png",
  "/manifest.webmanifest"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(ASSET_CACHE)
      .then((cache) => Promise.all(PRECACHE_URLS.map((url) =>
        cache.add(url).catch((err) => console.warn('[sw] precache skip', url, err))
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== ASSET_CACHE && k !== PAGE_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // let cross-origin targets go to the network

  // Navigations: network-first, fall back to cache for offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(PAGE_CACHE).then((c) => {
            c.put(req, copy);
            // The site 308-redirects .html -> clean URL; also store the final URL.
            if (res.url && res.url !== req.url) c.put(res.url, copy.clone());
          });
          return res;
        })
        .catch(() => {
          const path = url.pathname;
          const clean = path.replace(/\.html$/, '');
          return caches.match(req)
            .then((m) => m || (clean !== path ? caches.match(clean) : null))
            .then((m) => m || caches.match('/'))
            .then((m) => m || Response.error());
        })
    );
    return;
  }

  // Static assets: cache-first, then network (store same-origin 200s).
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(ASSET_CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => Response.error());
    })
  );
});
