/* Service worker of the F1 Timeline site (GitHub Pages build). Filled in by scripts/build_site.py.
   It caches files of this site and, since 11.11.2026 (owner's decision), the portraits and car pictures from
   media.formula1.com that the page has already shown, so they open at once and offline. Requests to the data APIs
   (Jolpica, OpenF1, Open-Meteo, Wikipedia) are not touched: the app has its own queue, limits and caches for them. */
const VERSION = 'news-overview-02';
const SHELL = ["./","manifest.webmanifest","assets/app.a70f80f2a5.css","assets/chart.548863aac1.js","assets/app.51e85e37cf.js","assets/more.bda120bd55.js","data/core.a530e58b83.js","assets/exo2-1.f6117b252d.woff2","assets/exo2-2.74c8522938.woff2","assets/analytics.4206dc3195.js","assets/analytics.7bd9c411ab.css","assets/on-this-day.409285bfe8.js","assets/product.c32a3ae1c3.js","assets/product.12097730d3.css","data/news.json","assets/vasseur.jpg","assets/aston.jpg"];
const SEASONS = ["data/seasons/2016.75bcdc85f0.json","data/seasons/2017.d8b18b1062.json","data/seasons/2018.6501bb63f8.json","data/seasons/2019.a914ff17f8.json","data/seasons/2020.f028e95978.json","data/seasons/2021.bd35e0aecc.json","data/seasons/2022.f23f728793.json","data/seasons/2023.ab657078e2.json","data/seasons/2024.8383abedbc.json","data/seasons/2025.d2800b6f14.json"];
const C_SHELL = 'f1-shell-' + VERSION;
const C_DATA = 'f1-data';
const BASE = new URL('./', self.location).pathname;
// картинки Формулы-1: отдельный кэш на календарный месяц (старый месяц удаляется: фото обновляются не реже раза в месяц),
// не больше IMG_MAX штук — самые старые записи уходят первыми
const IMG_HOST = 'media.formula1.com';
const IMG_MAX = 160;
const imgCacheName = () => 'f1-img-' + new Date().toISOString().slice(0, 7);

self.addEventListener('install', e => {
  // Refresh the URLs that can change between versions. Fingerprinted files can reuse the HTTP cache.
  const mutable = new Set(['./', 'manifest.webmanifest', 'data/news.json']);
  const requests = SHELL.map(url => new Request(url, { cache: mutable.has(url) || url.includes('assets/') ? 'reload' : 'default' }));
  e.waitUntil(caches.open(C_SHELL).then(cache => cache.addAll(requests)));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const names = await caches.keys();
    const previousShell = names.filter(name => name.startsWith('f1-shell-') && name !== C_SHELL).pop();
    for (const k of names) {
      if ((k.startsWith('f1-shell-') && k !== C_SHELL && k !== previousShell) ||
          (k.startsWith('f1-img-') && k !== imgCacheName())) await caches.delete(k);
    }
    const data = await caches.open(C_DATA);
    const keep = new Set(SEASONS.map(u => new URL(u, self.location).href));
    for (const r of await data.keys()) if (!keep.has(r.url)) await data.delete(r);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

async function cacheFirst(req, cacheName, { allowPrevious = false } = {}) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok) {
      await cache.put(req, res.clone()).catch(() => {});
    } else if (allowPrevious) {
      return await caches.match(req) || res;
    }
    return res;
  } catch {
    return allowPrevious && await caches.match(req) || Response.error();
  }
}

async function versionedAsset(req) {
  const stored = await caches.match(req, { cacheName: C_SHELL }) ?? await caches.match(req);
  return stored || cacheFirst(req, C_SHELL);
}

async function image(req) {
  const name = imgCacheName();
  const cache = await caches.open(name);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req).catch(() => Response.error());
  // картинка с чужого сервера приходит «непрозрачной» (status 0): её можно хранить, но нельзя прочитать; ошибки 4xx/5xx не храним
  if (res.ok || res.type === 'opaque') {
    await cache.put(req, res.clone()).catch(() => {});
    const keys = await cache.keys();
    for (const k of keys.slice(0, Math.max(0, keys.length - IMG_MAX))) await cache.delete(k);
    for (const k of await caches.keys()) if (k.startsWith('f1-img-') && k !== name) await caches.delete(k);
  }
  return res;
}

async function page(req) {
  const cache = await caches.open(C_SHELL);
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 4000);
  const cachedPage = () => cache.match(req, { ignoreSearch: true });
  try {
    const res = await fetch(req, { signal: ctl.signal }).finally(() => clearTimeout(timer));
    if (res.ok) await cache.put(req, res.clone()).catch(() => {});
    if (res.status >= 500) return await cachedPage() || await cache.match(BASE) || res;
    return res;
  } catch (err) {
    // no network: the page as it was last seen, or the home page (the app reads the tab from the address)
    return (await cachedPage()) || (await cache.match(BASE)) || (await cache.match('./')) || Response.error();
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === IMG_HOST && url.protocol === 'https:' && req.destination === 'image' && req.mode === 'no-cors') { e.respondWith(image(req)); return; }
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;
  const rel = url.pathname.slice(BASE.length);
  if (req.mode === 'navigate') { e.respondWith(page(req)); return; }
  if (rel.startsWith('data/seasons/')) { e.respondWith(cacheFirst(req, C_DATA)); return; }
  if (/^(?:assets\/|data\/core\.)[^/]*\.?[a-f0-9]{10}\.(?:js|css|woff2)$/.test(rel)) {
    e.respondWith(versionedAsset(req)); return;
  }
  if (rel.startsWith('champions/') || rel.startsWith('cars/')) {
    e.respondWith(cacheFirst(req, C_SHELL, { allowPrevious: true })); return;
  }
  if (rel.startsWith('assets/') || rel.startsWith('icons/') ||
      rel === 'data/news.json' || rel === 'manifest.webmanifest') {
    e.respondWith(cacheFirst(req, C_SHELL));
  }
});
