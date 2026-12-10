/* ==========================================================================
   MREVA MEDIA Service worker
   --------------------------------------------------------------------------
   Network-first for pages, styles and scripts, so a fresh deploy is always
   what visitors see. Cache is only a fallback when the network is unavailable.
   Gallery thumbnails are cache-first. Other images refresh in the background.

   Bump CACHE_VERSION whenever you want to force every visitor onto new files.
   ========================================================================== */

const CACHE_VERSION = 'mreva-v17';
const SHELL = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/site.js',
  '/js/gallery.js',
  '/js/photos.js',
  '/assets/brand/mreva-media-horizontal-lg.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(SHELL).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('mreva-v') && k !== CACHE_VERSION).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;   // let fonts/CDN handle themselves

  if (req.headers.has('range') || /\.mp4$/i.test(url.pathname)) return;

  const isImage = /\.(png|jpe?g|webp|gif|svg|ico)$/i.test(url.pathname);

  if (isImage) {
    const cached = caches.match(req, { cacheName: CACHE_VERSION });
    const fresh = cached.then(hit => {
      if (hit && url.pathname.startsWith('/assets/thumbnails/')) return null;
      return fetch(req);
    });
    event.waitUntil(fresh.then(async res => {
      if (!res?.ok) return;
      const copy = res.clone();
      const cache = await caches.open(CACHE_VERSION);
      await cache.put(req, copy);
    }).catch(() => {}));
    event.respondWith(cached.then(hit => hit || fresh));
    return;
  }

  // Network-first for HTML, CSS and JS
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const hit = await caches.match(req, { cacheName: CACHE_VERSION });
        if (hit) return hit;
        if (req.mode === 'navigate') return (await caches.match('/index.html')) || Response.error();
        return Response.error();
      })
  );
});
