// Service worker for the whole site: lets it be installed and open without a connection.
// Pages, words and stories: newest version first, and the saved copy when offline or very slow.
// Song clips: the saved copy first, because the recordings do not change. If a clip is ever replaced,
// change the number in CLIPS here and in shell.js, so everyone gets the new one.
const PAGES = 'seerah-pages', CLIPS = 'seerah-clips-v1';
const CORE = ['/', '/shell.css', '/app.css', '/theme.js', '/shell.js', '/stories.js', '/app.js', '/lyrics.js', '/icons.svg', '/favicon.svg', '/manifest.webmanifest', '/offline.json',
  '/sahaba/', '/sahaba/timeline.css', '/sahaba/people.js', '/sahaba/paths.js', '/sahaba/people.json', '/sahaba/timeline.js', '/sahaba/wavy.js', '/sahaba/icon-192.png', '/sahaba/icon-512.png'];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(PAGES).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => /^(seerah|sahaba)-/.test(k) && k !== PAGES && k !== CLIPS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin === location.origin) e.respondWith(url.pathname.startsWith('/clips/') ? clip(req, url) : fresh(req, url, e));
  else if (FONTS.includes(url.hostname)) e.respondWith(saved(req));
});

async function fresh(req, url, e) {
  const cache = await caches.open(PAGES), key = url.pathname;
  const net = fetch(req, { cache: 'no-cache' }).then(async res => {
    if (res.ok && !res.redirected) await cache.put(key, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  const hit = await cache.match(key);
  try {
    if (!hit) return await net;
    return await Promise.race([net, new Promise(r => setTimeout(r, 4000, hit))]);
  } catch {
    if (hit) return hit;
    return req.mode === 'navigate' ? (await cache.match(key.startsWith('/sahaba') ? '/sahaba/' : '/')) || Response.error() : Response.error();
  }
}

async function saved(req) {
  const cache = await caches.open(PAGES), hit = await cache.match(req, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
  return res;
}

// Phones ask for sound in pieces (a Range), so a piece is cut from the whole saved clip.
async function clip(req, url) {
  const cache = await caches.open(CLIPS);
  let res = await cache.match(url.pathname);
  if (!res) {
    res = await fetch(url.pathname);
    if (!res.ok) return res;
    await cache.put(url.pathname, res.clone()).catch(() => {});
  }
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
  if (!m) return res;
  const buf = await res.arrayBuffer(), from = +m[1], to = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  if (from >= buf.byteLength) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${buf.byteLength}` } });
  return new Response(buf.slice(from, to + 1), { status: 206, headers: {
    'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': to - from + 1, 'Content-Range': `bytes ${from}-${to}/${buf.byteLength}` } });
}
