/* ==========================================================================
   MREVA MEDIA Service worker
   --------------------------------------------------------------------------
   Network-first for pages, styles and scripts, so a fresh deploy is always
   what visitors see. Cache is only a fallback when the network is unavailable.
   Images are cache-first (they never change once uploaded).

   Bump CACHE_VERSION whenever you want to force every visitor onto new files.
   ========================================================================== */

const CACHE_VERSION = 'mreva-v5';
const SHELL = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/site.js',
  '/js/gallery.js',
  '/images/brand/mreva-media-horizontal.png'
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
        keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;   // let fonts/CDN handle themselves

  const isImage = /\.(png|jpe?g|webp|gif|svg|ico|mp4)$/i.test(url.pathname);

  if (isImage) {
    // Stale-while-revalidate: serve the cached copy immediately (fast), but
    // always re-fetch in the background so a replaced photo shows up on the
    // visitor's next load instead of being stuck until CACHE_VERSION changes.
    event.respondWith(
      caches.match(req).then(hit => {
        const fresh = fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(c => c.put(req, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || fresh;
      })
    );
    return;
  }

  // Network-first for HTML, CSS and JS
  event.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then(c => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || caches.match('/index.html')))
  );
});
