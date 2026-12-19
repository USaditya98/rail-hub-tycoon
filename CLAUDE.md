# Rail Hub Tycoon: notes for Claude

Idle train-station tycoon game. Static site split into `style.css` and plain scripts in `js/`, no build step, no dependencies except the Fredoka font from Google Fonts.

- Live: https://usaditya98.github.io/rail-hub-tycoon/ (GitHub Pages, deploys from `main`, root)
- Claude artifact copy: slug `01ba407d-a85f-467e-9842-54e418181f35`. Republish the changed files (and `sw.js`) with `publish_files` after each change so it matches.

## Files

- `index.html`: page markup only; loads `style.css` and the scripts below **in this order** with plain `<script src>` tags. Top-level `const`/`let`/functions are shared across files (one global scope, no modules), so a file may only *call* code from earlier files while loading; later code is fine inside functions and callbacks. Start-up calls live at the end of `js/main.js`.
- `style.css`: all styles (desktop layout is under `body.desk`).
- `sw.js`: service worker. **Bump `VERSION` (`rht-vN`) on every release**, and add any new file to `SHELL`.
- `manifest.webmanifest`, `icons/`: PWA. `promo/`: screenshots and `og.jpg` for README and social previews.

| File | What it holds |
|---|---|
| `js/data.js` | Helpers (`$`, canvas), `THEMES` (10 city looks), `ROOMS`, `LAYOUTS` (10 floor plans, path grid, `applyLayout`), `TRAINS`, `localTrain`, `KIOSKS`, upgrade defs |
| `js/state.js` | Save shape `def()` / `S` (localStorage `railhub-idle-v1`), formulas, globals, missions, rider spawning helpers |
| `js/events.js` | Clock events (`clockEv`, `CEV`), train upgrades, achievements (`ACH`), royal story (`STORY`), realism systems (rider types, booking, rating `RTM()`, fares, costs `spend`, drivers, wear, cancellations, freight, litter, seasons, `opsTick`) |
| `js/trains.js` | `reserve` (timetable scheduling) and `tickTrain` (state machine `away → in → stop → closing → out`) |
| `js/sim.js` | `update(dt)`: spawning and the rider state machine |
| `js/draw.js` | Canvas drawing (world width 400, y from -210 to 850), camera, `draw()` |
| `js/audio.js` | Install prompt, music, SFX, train sounds |
| `js/panel.js` | Right-panel tabs: `items(t)` cards and `renderPanel` |
| `js/input.js` | Pointer, wheel, tap handling, HUD, `timetable()` |
| `js/board.js` | Departures board views (Departures, Log, Today), announcements, platform changes, save/offline |
| `js/progress.js` | Progression hooks: station level/XP (`gainXP`, `lvM`, kept on relocate), on-time combo (`depDone`, `comboM`), daily login streak (`dailyCheck`), free crate every 30 min (`openCrate`), reward popup queue (`rewardQ`, `showReward`) |
| `js/ops.js` | Operations settings in `S.ops`: train service hours (`svcOpen`, `canRun`), frequency (`freqM` in `interval`), trains-per-day cap (`countRun`, `dayFull`), board projection (`svcNext`), profit breakdown popover on the Profit / min pill (`finPop`, `finRender`, `revBy(0)` tickets / `revBy(1)` shops; `earn()` tags shop income by its green pop colour `#8ff0c8`), single fare per passenger (`fareOf`, paid at desk or gate, depends on booked train `r.bty`; departures earn nothing), passenger limit (`paxMax`), shop hours (`shopOpen`, closed shops drawn in `drawRoom`) |
| `js/fleet.js` | Train editor dialog `#tedit` (Trains tab → Fleet): per-train config in `S.tcfg[k]` (name, from, to, passenger limit `lim`, coaches `cars`, status run/depot/maint). Applied through `tcfgApply` in `allTrains()`; `fleet()` only returns trains in service; `maintTick` repairs |
| `js/india.js` | Indian Railways layer: 5-digit train numbers (`trainNo`, by type in `TNB`), origin (`fromOf`), coach class labels (`CLS`, `coachTag`), Hindi names (`HI`), station codes (`STCODE`), yellow nameboard (`nameBoard`), bilingual announcements (`irSay`, `annArr`, `speakIR` uses a hi-IN voice when the system has one), Indian dress on people (`attire`, called from `person`), train nose and number plate (`trainFront`), platform `pillars`, entrance `rangoli` |
| `js/fore.js` | Station forecourt left/right of the hall (world x `FXL`=-190 to `FXR`=590): `FORE` areas (auto stand, bus stop, parking, food plaza, cloak room, ad hoardings) in `S.fore`, income each game minute (`foreTick`), extra riders (`foreRid`), cards appended to the Shops tab by wrapping `items`, `drawFore`, tap/hover (`foreTap`, `foreHit`). Camera pans across `FXL..FXR`. Moving traffic (`VEH` autos/buses/cars, `WALK` pedestrians) on a service road at `RX` with left-hand lanes, ticked by `trafficTick`, drawn by `drawTraffic` after the street. Right side has its own road at `RX2`: food plaza customers (`SIT`), cloak room travellers, delivery/poster vans (`rightTick`, `vanArrive`) |
| `js/art.js` | Illustrations: card art `ART[id]` (48×48 SVG, shown by `artFor(i)` in the card template; trains drawn from their colours by `trainArt`), popup art `POPART` (`setPopArt` in the reward box and `showModal`) |
| `js/tt.js` | Real train system. Fixed daily timetable `S.tt2` (`mode` auto/custom, services `{no,k,dep,pl,from,to}`; auto rebuilt by `ttBuild` when fleet/upgrades/ops change), replaces `reserve` (keeps the old one as `_res0` for the royal train), done set `S.ttDone` keyed `pl@absMinute`, board rows `ttUpcoming`. `trainNo`/`fromOf` read the service via `svcAt`. Live running map (`GEO`, `running`, `netRender`, real distances ×1.25, speeds `SPD`). Signal box (`sigTick`, `T.sigHold`, `T.platHold`, send now, move platform). Auto route setting in trains.js: one entering train per side; waiting trains are flagged `T.rw` (with `T.rwAt`) and `sigTick` releases them by `T.prio` (Priority toggle, reset on departure), then longest wait. Delay refund `delayRefund(T)` on departure: 5 min grace, then 5% per minute of the fares on board (`T.fares`, from `r.paid`), max 50%, logged as negative ticket income. Board status classes: `warn` 1–5 min, `late` 6+ |
| `js/minimal.js` | Minimal style (Settings → Display → Style, `S.set.min`): `MIN` flag, remaps every `ctx.fillStyle`/`strokeStyle` to a grey palette (`mcol`; wrap in `raw()` to keep real colours), wraps `box` (outlines), `txt` (monospace, uppercase), `person` (dots), `deco`/`rangoli` (off); UI restyle is `body.minimal` in style.css |
| `js/station.js` | Station detail from the reference layout, step 1: platform `canopy`, two covered `footbridges` with stairs (x from `FB()`, avoiding escalators; drawn over trains), `platKit` (vending machine, enquiry/TTE booth), `overhead` wires and masts, `xover` crossover between tracks C and B. Overhead wires are drawn per track by `wireFor(y)` inside `track()`, and track B plus the crossover are drawn before train C, so nothing paints over trains (only footbridges are drawn above trains, on purpose). Step 2: brick `facade` with arched windows and doorways at the escalators (`arch`), striped `storefront` awnings on open shops, waiting seats and WC placed in free floor per layout (`amenities`, cached by layout; `drawAmenities`). Step 3: `outsideDecor` (fountain, benches, bike rack on the plaza below the forecourts; skipped in Minimal), `streetDecor` (zebra crossings at the entrance and service-road mouths, traffic lights, street lamps); disabled bays are drawn in fore.js parking |
| `js/parking.js` | Module 3, parking & drop-off: `S.parking` {twoWheelers, autos, cars: slots, occupied, fee, upgradeCost, upgradeStep}; `PK()` fills defaults for old saves and repairs bad values; fees/costs × `cityM()`. `parkTick` each game minute during service hours (arrivals scale with `period().dm` and departure frequency; stays in `PK_INFO`), fees logged as income category 2 via `revLog` (Parking line in the Profit / min popover). ≥90% full → `parkSlow()` slows rider spawns by 15% and the card shows a Parking full badge. Card added to the Station tab after Finances (`pkCard`, upgrade buttons `.pkup`, ×1.5 cost). Live map pills `pkPills` (amber ≥75%, red 100%) |
| `js/mood.js` | Module 4, station mood: `S.mood` 0–100 (default 75, `MOOD()` repairs bad values; kept on relocate). `moodTick` each game minute in service hours: drift to 70, −0.4 per late train (6+ min) waiting outside, −0.2 when no shop is open, −0.15 when parking is ≥90%; `moodDep` +0.5 per on-time departure. `moodM()` (×1.15 ≥80, ×0.8 <40) is applied in `earn()` to shop-tagged income, so it flows into the Shops line. Badge `#moodB` (top bar on desktop via `MOV`, top-left on phones) with popover `#moodPop` (multiplier and main problem from decaying `MNEG`) |
| `js/season.js` | Module 5, four-season cycle: `S.season` (spring/summer/monsoon/winter, default spring), `S.isFoggy`, `S.seaDay`, `S.seaMode` (auto or fixed, Settings → Display → Season); rotates every `SEA_DAYS`=3 game days (`seasonTick`). `SM()` returns `SEA_MODS` (fog: entry 0.8, dwell 1.1; all 1.00 when Weather effects is off) used for dwell (boarding time in trains.js), entry speed (approach), wear, demand (`demandM`), and `shopSeaM(k)` (hot: cafe, bakery, food plaza; cold: icecream). Wraps the old `seasonOf` so `SEA` follows the cycle (Christmas/New Year still overlay). Monsoon rain via `seaWx` in `wxKind`, Colourful tint + fog haze `seaTint`, pill `#seaB` with popover |
| `js/flow.js` | Module 6. (a) Station flow tab in the Live running window (`#netTabs`, canvas `#flowCv`): schematic platforms / concourse shops / entry, passenger dots `FD` (cap 50, scale with `riders.length`), ~40% visit an open shop, the rest go to a platform with a train due within 30 min and vanish when it departs; ticks only while visible (`flowTick` from sim, so it follows speed and pause; frozen outside service hours). (b) Onboarding checklist `S.onboarding` (new saves all false via `def()`, older saves loaded without it get everything done and dismissed in state.js), card `#obCard` (`obTick` auto-checks timetable open, any shop open, any `T.prio`), one-off reward 100×cityM coins + 25 XP |
| `js/routing.js` | Routing upgrades: platform changes only when useful (`xovTick`: if any platform is still occupied when its next service is due and another is free, the service is booked there — same island first, then the C–B crossover pair, then any; random swaps in `platChange` are disabled). Passengers booked on a moved train follow it (`followTrain`, by `r.dest`). C–B moves use the crossover: the train enters from the other side; `T.xov`, `T.xdir`, `T.dirSave`, vertical offset `T.yo` from `xovY`, 0.6× speed while crossing; direction restored when the train leaves). Freight warning `FRW` (`warnFreight` 3–6 min ahead, `frwTick` starts it; countdown in the signal box). Royal buffer (`royalWin` skips P1 services within 15 min of the Maharaja Express; `royalTick` releases P1 platform hold). AC lounge as first-class lounge (`loungeOpen`: business fare ×1.1, excluded from platform crowd, small mood lift). `routingTick` runs from sim |
| `js/opsdash.js` | Operations dashboard card at the top of the Trains tab (`opsdash`). Own container `#opsDash` appended to the card (renderPanel leaves it alone); `opsRender` rebuilds the structure only when `OD.key` changes and nothing inside has focus, and refreshes live bits (`[data-live]`, `[data-lane]`) in place. Views: Trains (inline name/status/from/to/cap/coaches per type in `S.tcfg`, condition from `S.wear`, live badges and Priority/Hold for matching `TA`–`TD`) and Platforms (lane per platform, entry side + busy highlight, current/next train, next 3 timetable services with Reassign, conflict tint `cfa`/`cfr`, Build for locked). Filters `OD.filter`. Buttons act on pointerdown (`odAct`), inputs on change; every edit calls `save()`. Generic `.card button` styles are reset under `.card #opsDash` |
| `js/line.js` | Long line. Camera pans `MXL`=-1150 to `MXR`=1550 and zooms out to 0.5. Trains become real (`st` 'in') at the home signal (`LHOME`=80 outside the station); before that an approach image runs along the line at line speed (`T.gx`, started `APPW` min before entry, waits at the home signal when held), and departures continue as `DEPG` images to the map edge — timetable timing is unchanged. Home (H) and distant (D) signals per open track (`lineSignals`: home green only while the train is entering, distant yellow when home is red), km posts, extra trees. Freight starts/ends `LINE` out and runs 3× faster off the station. Forecourt vehicles start at the map edge |
| `js/main.js` | Desktop mode, game speed, keyboard, tooltips, glance panel, settings window (`#settings`, `S.set`), frame loop and start-up |

## Rules of the game clock

1 real second = 1 game minute (`NOW()` in minutes). Durations like `ARR`, `OUTT`, `dwell` are in game minutes. The clock keeps running while the game is closed (`offline()`).

## Platform, train and track logic

**Layout.** Four tracks, two island platforms. Each track belongs to one platform and one train object; trains never change track (the C–B crossover and the footbridges are drawn only).

| Track | Train | Platform | y | Enters from | Unlock |
|---|---|---|---|---|---|
| D | `TD` | 4 | −180 | left (`dir` 1) | `S.plat4` |
| C | `TC` | 3 | −50 | right (`dir` −1) | `S.plat3` |
| B | `TB` | 2 | 10 | left (`dir` 1) | `S.plat2` |
| A | `TA` | 1 | 140 | right (`dir` −1) | always open |

Island 1 (y 70–140) serves P1/P2, island 2 (y −120 to −50) serves P3/P4; passengers reach them by escalator from the hall (`LAY.e`). `TNUM` maps train → platform number (strings '1'..'4'), `opened(T)` checks the unlock.

**Timetable (`tt.js`).** Each service has fixed number, type, platform, departure minute, origin and destination, repeated daily. Auto mode (`ttBuild`) spaces services per platform by a headway of about `interval() × ty.wait × period().hw`, never shorter than `ARR + dwell + OUTT + 1.5`, inside service hours and under the daily limit. Custom mode lets the player add/remove services; a clash offers one-click alternatives (other free platforms at that time, or the next free time on the same platform: `ttBusy`, `ttAddSvc`, `#taSug`). `reserve(T)` books the next unrun service for that platform (`S.ttDone` keyed `pl@absMinute`); the royal train keeps the old `_res0` scheduler.

**State machine (`tickTrain` in `trains.js`).** `away → in → stop → closing → out → away`.
1. `away`: booking sets `sched`, `delay`, `dep = sched + delay` (random small delays, storms, late previous train; worn trains can be cancelled). Entry starts at `dep − dwell − ARR` (`ARR` = 5.7 min) unless crew is short (`inService() ≥ drivers()`), `T.sigHold` is set, or the route is busy.
2. `in`: approach slows near the stop point; speed × season `entrySpeedMult`. A held train first stops at the signal (`T.hold`).
3. `stop`: alighting riders spawn; waiting riders on that island board up to capacity = carriage capacity × seats × coaches × Train editor limit (`lim`); trains with 4+ coaches keep 25% first class for business riders. Dwell is at least ~1.2 min plus crowd time, × season `dwellMult`; overrunning `sched` makes the train late. `T.platHold` keeps doors open, Send now sets `dep` to now.
4. `closing`: doors shut 0.5 min before `dep`; riders still walking miss the train.
5. `out`: logs the departure, adds wear (× season, halved with a depot), charges running cost per coach (`spend(...,'Trains')`), `delayRefund`, on-time streak, mood; then books the next service.

**Signals and routes.** One train enters from each side at a time (P1+P3 share the right entry, P2+P4 the left). A train arriving while another enters from its side waits at the signal (`T.rw`, `T.rwAt`, delay announced); `sigTick` releases the waiting train with `T.prio` first, then the longest wait. Map signal lights are red while a train is entering, docked, held, or a freight train passes. Random signal holds (1–3 min) are likelier in storms and signal-failure events.

**Delays.** 0 min: normal row, mood +0.5 on departure. 1–5 min: amber `+N` (board class `warn`), no penalty. 6+ min: red `+N` (`late`), refund 5% per minute over 5 of the fares on board (`T.fares`), max 50%, logged as negative ticket income; mood −0.4 per tick while waiting outside. Late trains recover time during boarding when they can; platform changes happen only when a platform is still occupied as its next service is due (see routing.js); manual moves are in the signal box. Riders booked on the moved train walk across (`followTrain`).

**Crossover and swaps.** P3↔P2 services can be rerouted over the crossover (see routing.js). Swapped trains get +0.5 min boarding grace (`T.curChg`), transferring riders hurry at 1.6× (`r.hurry`), and the board shows a `Pf X → Y` badge. A crew shortage shows as No driver (`T.crewWait`) on the board and in the signal box.

**Other track traffic.** Freight/through trains (`T.frt`, `freightTick`) are announced 3–6 min ahead (`FRW`), pass without stopping and turn the signal red. Parked or unowned trains in the timetable are skipped.

## Working conventions

- Edit with small targeted replacements in the relevant `js/` file (Python `str.replace` with an exact-count assert works well).
- Watch for name clashes in the single scope: `RM` (reduced motion), `cars` (road cars), `TR` (train list), `S` (save), `STN` (train state labels in main.js), `person` (draw.js), `NB` (data.js), `.dot` CSS class (rail/tab badges), `FH`/`W0` (data.js), `fx` (particles), `HOME` (main.js) are taken.
- Test on **one map (Mysuru, city 0) first**, only test other cities when asked. Quick check: load `index.html` in Playwright, wait ~10 s, fail on `pageerror`. Keep screenshots to a minimum.
- Desktop-first (≥1100 px with a mouse): full-width map with icon rails; `#side` (board) and `#panel` (tabs) are slide-out drawers (`drawer()`, `openTab2()` in main.js). Phones keep the touch layout.
- Commit as `USaditya98`, push to `main`, bump `sw.js` VERSION, then republish the artifact.

## Open to-do

1. Test the other 9 cities with the realism systems and desktop layout.
2. Realism ideas not built yet: engineering works, connections, express/stopping patterns, train length by demand, driver shifts, ticket checks, incidents.
3. A fuller tutorial beyond the 3-step checklist; an in-map minimap (the Station flow view is a schematic only).

When adding a new saved field that should survive relocation, add it to the `keep` object in the `move` card in `js/panel.js`.
