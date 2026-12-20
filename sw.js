// Rail Hub Tycoon service worker: offline play and quiet updates.
const VERSION = 'rht-v95';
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
  './js/sprites.js',
  './js/sprites2.js',
  './assets/sp/canopy_s.webp',
  './assets/sp/canopy_t.webp',
  './assets/sp/canopy_g.webp',
  './assets/sp/fob_ramp.webp',
  './assets/sp/stair_head.webp',
  './assets/sp/esc_land.webp',
  './assets/sp/stairs_top.webp',
  './assets/sp/lift_roof.webp',
  './assets/sp/fob_span.webp',
  './assets/sp/sig_r.webp',
  './assets/sp/sig_y.webp',
  './assets/sp/sig_g.webp',
  './assets/sp/dsig_r.webp',
  './assets/sp/dsig_y.webp',
  './assets/sp/dsig_g.webp',
  './assets/sp/gantry2.webp',
  './assets/sp/ohe2.webp',
  './assets/sp/st_roof.webp',
  './assets/sp/st_porch.webp',
  './assets/sp/st_facade.webp',
  './assets/sp/tile_plat.webp',
  './assets/sp/tile_floor.webp',
  './assets/sp/tile_floor2.webp',
  './assets/sp/tile_road.webp',
  './assets/sp/r_ticket2.webp',
  './assets/sp/porter_0.webp',
  './assets/sp/porter_2.webp',
  './assets/sp/porter_3.webp',
  './assets/sp/porter_4.webp',
  './assets/sp/pax_m1_0.webp',
  './assets/sp/pax_m1_2.webp',
  './assets/sp/pax_m1_3.webp',
  './assets/sp/pax_m1_4.webp',
  './assets/sp/pax_f1_0.webp',
  './assets/sp/pax_f1_2.webp',
  './assets/sp/pax_f1_3.webp',
  './assets/sp/pax_f1_4.webp',
  './assets/sp/pax_m2_0.webp',
  './assets/sp/pax_m2_2.webp',
  './assets/sp/pax_m2_3.webp',
  './assets/sp/pax_m2_4.webp',
  './assets/sp/rpf_0.webp',
  './assets/sp/rpf_2.webp',
  './assets/sp/rpf_3.webp',
  './assets/sp/rpf_4.webp',
  './assets/sp/pax_f2_0.webp',
  './assets/sp/pax_f2_2.webp',
  './assets/sp/pax_f2_3.webp',
  './assets/sp/pax_f2_4.webp',
  './assets/sp/pax_biz_0.webp',
  './assets/sp/pax_biz_2.webp',
  './assets/sp/pax_biz_3.webp',
  './assets/sp/pax_biz_4.webp',
  './assets/sp/pax_old_0.webp',
  './assets/sp/pax_old_2.webp',
  './assets/sp/pax_old_3.webp',
  './assets/sp/pax_old_4.webp',
  './assets/sp/cleaner_0.webp',
  './assets/sp/cleaner_2.webp',
  './assets/sp/cleaner_3.webp',
  './assets/sp/cleaner_4.webp',
  './assets/sp/wap7.webp',
  './assets/sp/wap4.webp',
  './assets/sp/wag.webp',
  './assets/sp/vb_front.webp',
  './assets/sp/vb_mid.webp',
  './assets/sp/vb_end.webp',
  './assets/sp/lhb_eog.webp',
  './assets/sp/lhb_a.webp',
  './assets/sp/lhb_b.webp',
  './assets/sp/lhb_c.webp',
  './assets/sp/icf_gen.webp',
  './assets/sp/icf_ac.webp',
  './assets/sp/icf_slr.webp',
  './assets/sp/wdm.webp',
  './assets/sp/wds.webp',
  './assets/sp/boxn.webp',
  './assets/sp/bcn.webp',
  './assets/sp/tank.webp',
  './assets/sp/flat.webp',
  './assets/sp/auto.webp',
  './assets/sp/auto_b.webp',
  './assets/sp/taxi.webp',
  './assets/sp/car_w.webp',
  './assets/sp/car_s.webp',
  './assets/sp/bus_red.webp',
  './assets/sp/bus_white.webp',
  './assets/sp/bus_green.webp',
  './assets/sp/bus_long.webp',
  './assets/sp/van.webp',
  './assets/sp/truck.webp',
  './assets/sp/car_d.webp',
  './assets/sp/car_s2.webp',
  './assets/sp/car_w2.webp',
  './assets/sp/car_w3.webp',
  './assets/sp/car_r.webp',
  './assets/sp/car_g.webp',
  './assets/sp/car_gr.webp',
  './assets/sp/suv_w.webp',
  './assets/sp/suv_g.webp',
  './assets/sp/park_ang.webp',
  './assets/sp/park_str.webp',
  './assets/sp/shelter.webp',
  './assets/sp/steam.webp',
  './assets/sp/fountain.webp',
  './assets/sp/planter.webp',
  './assets/sp/bench_s.webp',
  './assets/sp/statue.webp',
  './assets/sp/bush.webp',
  './assets/sp/palm.webp',
  './assets/sp/r_ticket.webp',
  './assets/sp/r_lounge.webp',
  './assets/sp/r_food.webp',
  './assets/sp/r_cloak.webp',
  './assets/sp/r_parcel.webp',
  './assets/sp/r_security.webp',
  './assets/sp/r_crafts.webp',
  './assets/sp/r_pharmacy.webp',
  './assets/sp/r_books.webp',
  './assets/sp/canopy.webp',
  './assets/sp/canopy_glass.webp',
  './assets/sp/fob.webp',
  './assets/sp/escalator.webp',
  './assets/sp/lift.webp',
  './assets/sp/stairs.webp',
  './assets/sp/ohe.webp',
  './assets/sp/gantry.webp',
  './assets/sp/signal.webp',
  './assets/sp/signal2.webp',
  './assets/sp/turnout.webp',
  './assets/sp/relay.webp',
  './assets/sp/bench.webp',
  './assets/sp/bench2.webp',
  './assets/sp/water.webp',
  './assets/sp/hydrant.webp',
  './assets/sp/bins.webp',
  './assets/sp/display.webp',
  './assets/sp/clock.webp',
  './assets/sp/kiosk.webp',
  './assets/sp/kiosk_open.webp',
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
