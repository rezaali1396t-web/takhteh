/* Keeps the game on the phone, so that it opens at once and also without internet. */
const CORE = ["./","./assets/index-Dhfusntl.js","./assets/index-EcgGgim6.css","./assets/lalezar-arabic-400-normal-jqFRSqPh.woff2","./assets/vazirmatn-arabic-wght-normal-DNu_iU-z.woff2","./assets/weights-Bde_LkKV.bin","./manifest.webmanifest","./icon-192.png"];
const APP = 'takhteh-app-5cd1945ffa';
/** Pictures change far less often than the game, so they are kept apart. */
const TEX = 'takhteh-tex-0a37e5b566';
/** Settings of the site, which must be fresh, voices and videos, which the game keeps by itself, and the panel, which is a page of its own. */
const APART = /relay\.(json|php)$|\/(clips|panel)\//;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(APP)
      .then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((all) => Promise.all(all.filter((n) => n.startsWith('takhteh-') && n !== APP && n !== TEX).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

/** The network first for the page itself, but never waiting long for it. */
async function page(request) {
  const c = await caches.open(APP);
  const kept = await c.match('./');
  const fresh = fetch(request).then((r) => {
    if (r.ok) void c.put('./', r.clone());
    return r;
  });
  if (!kept) return fresh;
  const late = new Promise((ok) => setTimeout(() => ok(kept), 2500));
  return Promise.race([fresh.catch(() => kept), late]);
}

/** Everything else never changes under the same name within one version. */
async function file(request) {
  const c = await caches.open(request.url.includes('/tex/') ? TEX : APP);
  const kept = await c.match(request, { ignoreSearch: true });
  if (kept) return kept;
  const r = await fetch(request);
  if (r.ok && r.status === 200) void c.put(request, r.clone());
  return r;
}

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (APART.test(u.pathname)) return;
  if (e.request.mode === 'navigate') return e.respondWith(page(e.request));
  e.respondWith(file(e.request));
});

/** What the page had already loaded before this worker began: keep that too. */
self.addEventListener('message', (e) => {
  const keep = e.data && e.data.keep;
  if (!Array.isArray(keep)) return;
  e.waitUntil(
    Promise.all(
      keep
        .filter((u) => typeof u === 'string' && u.startsWith(self.registration.scope) && !APART.test(u))
        .map((u) => file(new Request(u, { cache: 'force-cache' })).catch(() => {})),
    ),
  );
});
