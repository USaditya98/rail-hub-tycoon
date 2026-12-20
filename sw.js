// Rail Hub Tycoon service worker: offline play and quiet updates.
const VERSION = 'rht-v90';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './style.css',
  './js/data.js',
  './js/state.js',
  './js/events.js',
  './js/trains.js',
  './js/sim.js',
  './js/draw.js',
  './js/audio.js',
  './js/panel.js',
  './js/input.js',
  './js/board.js',
  './js/progress.js',
  './js/ops.js',
  './js/fleet.js',
  './js/india.js',
  './js/fore.js',
  './js/art.js',
  './js/tt.js',
  './js/routes.js',
  './js/minimal.js',
  './js/station.js',
  './js/parking.js',
  './js/mood.js',
  './js/season.js',
  './js/flow.js',
  './js/routing.js',
  './js/opsdash.js',
  './js/yard.js',
  './js/line.js',
  './js/challenge.js',
  './js/locos.js',
  './js/specs.js',
  './js/trackart.js',
  './js/start.js',
  './js/guide.js',
  './js/incident.js',
  './js/grades.js',
  './js/realism.js',
  './js/depot.js',
  './js/ext.js',
  './js/mobile.js',
  './js/pro.js',
  './js/hub.js',
  './js/map2.js',
  './js/ops3.js',
  './js/main.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];
const FONT_CACHE = 'rht-fonts';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONT_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // The game page: try the network first so updates arrive, fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Google Fonts: serve the saved copy at once and refresh it in the background.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONT_CACHE).then(c => c.match(req).then(hit => {
        const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
    return;
  }

  // Game code and styles from this site: network first so a new version never mixes with old files; saved copy offline.
  if (url.origin === self.location.origin && /\.(js|css|webmanifest)$/.test(url.pathname)) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req)));
    return;
  }
  // Icons and other files from this site: saved copy first.
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
