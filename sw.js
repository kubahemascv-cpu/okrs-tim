// SW OKR Multi — HTML & config.js: jaringan dulu (maks 2,5 detik) lalu cache; aset statis: cache dulu.
// Nama cache memakai slug dari config.js, jadi beberapa app di satu origin (github.io) tidak saling menghapus cache.
try { importScripts('config.js'); } catch (e) {}
const SLUG = String((self.OKR_CONFIG && self.OKR_CONFIG.slug) || 'okr-multi').toLowerCase().replace(/[^a-z0-9-]/g, '-');
const CACHE = 'okr-' + SLUG + '-v2';
const MINE = new RegExp('^okr-' + SLUG + '-v\\d+$');
const ASSETS = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'config.js', 'fonts/poppins-latin-400-normal.woff2', 'fonts/poppins-latin-500-normal.woff2', 'fonts/poppins-latin-600-normal.woff2', 'fonts/poppins-latin-700-normal.woff2', 'fonts/poppins-latin-800-normal.woff2'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return Promise.all(ASSETS.map(function (a) { return c.add(a).catch(function () {}); })); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return MINE.test(k) && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
function netFirst(req) {
  return new Promise(function (resolve) {
    var done = false;
    var timer = setTimeout(function () {
      caches.match(req).then(function (r) { if (r && !done) { done = true; resolve(r); } });
    }, 2500);
    fetch(req).then(function (res) {
      clearTimeout(timer);
      if (res && res.status === 200) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      if (!done) { done = true; resolve(res); }
    }).catch(function () {
      clearTimeout(timer);
      caches.match(req).then(function (r) { return r || caches.match('index.html'); }).then(function (r) { return r || caches.match('./'); }).then(function (r) { if (!done) { done = true; resolve(r || Response.error()); } });
    });
  });
}
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = e.request.url;
  // Apps Script & Google Sheets: selalu langsung ke internet, jangan pernah di-cache
  if (/script\.google\.com|script\.googleusercontent\.com|docs\.google\.com/.test(url)) return;
  var isHTML = e.request.mode === 'navigate' || /\.html($|\?)/.test(url) || /config\.js($|\?)/.test(url) || /\/$/.test(url.split('?')[0]);
  if (isHTML) { e.respondWith(netFirst(e.request)); return; }
  e.respondWith(
    caches.match(e.request).then(function (r) {
      return r || fetch(e.request).then(function (res) {
        if (res && res.status === 200) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, cp); }); }
        return res;
      });
    })
  );
});
