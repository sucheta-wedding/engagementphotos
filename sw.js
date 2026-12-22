// Photo Finder service worker: lets the app open instantly, work as an installed app,
// and show your saved photos with no signal. It never stores Drive, Firebase or photo data.
const SHELL = 'pf-shell-v1';
const CDN = 'pf-cdn-v1';
const SHELL_FILES = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];
// versioned libraries, face models and fonts: safe to keep because they never change
const CDN_HOSTS = ['cdn.jsdelivr.net', 'www.gstatic.com', 'vladmandic.github.io', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL)
    .then(c => Promise.all(SHELL_FILES.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('pf-') && k !== SHELL && k !== CDN).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const withTimeout = (p, ms) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('slow')), ms); p.then(v => { clearTimeout(t); res(v); }, e => { clearTimeout(t); rej(e); }); });

// the app's own files: always try the network first so updates show up, fall back to the saved copy
async function ownFile(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await withTimeout(fetch(req), 4000);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch (e) {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === 'navigate') { const shell = (await cache.match('index.html')) || (await cache.match('./')); if (shell) return shell; }
    throw e;
  }
}
// libraries and models: keep the first copy (fonts stylesheet is refreshed in the background)
async function libraryFile(req, url) {
  const cache = await caches.open(CDN);
  const hit = await cache.match(url.href);
  const refresh = () => fetch(url.href, { mode: 'cors', credentials: 'omit' }).then(res => { if (res.ok) cache.put(url.href, res.clone()); return res; });
  if (hit) { if (url.hostname === 'fonts.googleapis.com') refresh().catch(() => {}); return hit; }
  try { return await refresh(); } catch (e) { return fetch(req); }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) e.respondWith(ownFile(req));
  else if (CDN_HOSTS.includes(url.hostname)) e.respondWith(libraryFile(req, url));
  // everything else (Google Drive, sign-in, thumbnails) goes straight to the network
});
