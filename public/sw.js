const CACHE_NAME = 'it-studio-v32b';
const SHELL_ASSETS = [
  '/manifest.json',
  '/i18n.js',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Always bypass live display routes so TVs never receive stale code
  if (
    url.pathname.startsWith('/countdown') ||
    url.pathname === '/tv.html' ||
    url.pathname.startsWith('/signage') ||
    url.pathname === '/signage.html' ||
    url.pathname.startsWith('/meeting') ||
    url.pathname === '/meeting.html' ||
    url.pathname.startsWith('/wish') ||
    url.pathname === '/wish.html' ||
    url.pathname.startsWith('/tizen/')
  ) {
    return;
  }
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
