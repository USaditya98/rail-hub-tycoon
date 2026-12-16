# Rail Hub Tycoon: notes for Claude

Idle train-station tycoon game. Single static page, no build step, no dependencies except the Fredoka font from Google Fonts.

- Live: https://usaditya98.github.io/rail-hub-tycoon/ (GitHub Pages, deploys from `main`, root)
- Claude artifact copy: slug `01ba407d-a85f-467e-9842-54e418181f35`. Republish `index.html` and `sw.js` with `publish_files` after each change so it matches.

## Files

- `index.html` (~160 KB): all CSS, HTML and JS. The script is one block `{ ... }` with no globals except a few `window.*` listeners.
- `sw.js`: service worker. **Bump `VERSION` (`rht-vN`) on every release** so clients refresh.
- `manifest.webmanifest`, `icons/`: PWA. `promo/`: screenshots and `og.jpg` used by README and social preview tags.

## Code map (search for these markers in index.html)

| Marker | What it holds |
|---|---|
| `const THEMES` | 10 city looks (colours, floor style, deco, weather, night) |
| `const ROOMS`, `const LAYOUTS` | 8 hall shops; 10 floor plans (desk, queue lane, gates, escalators, rooms, obstacles). `applyLayout` builds the path grid |
| `const TRAINS`, `localTrain`, `const KIOSKS` | 9 train types + one local per city (`wait`, `dwell`, `cars`, `seat`, `fare`); 4 plaza kiosks |
| `const def=` | Save shape (`S`), stored in localStorage key `railhub-idle-v1`. Add new fields with `??` fallbacks; relocation keeps fields listed in `keep={...}` |
| `// clock events` | Festival / weekend market / storm by game date (`clockEv`, `CEV`, `evm()`) |
| `// achievements`, `// royal visit story` | `ACH` list, `STORY` chapters, `ROYAL` special train |
| `// realism` | Rider types, destination booking (`book`, `DESTS`), rating (`rateTick`, `RTM()`), fares (`FP`, `priceM`, `demandM`), costs (`spend`, `costLog`), drivers, wear, cancellations, freight, litter, seasons; `opsTick()` runs once per game minute |
| `function reserve`, `function tickTrain` | Timetable scheduling per platform and the train state machine `away → in → stop → closing → out` |
| `function update` | Rider state machine (`pre, kio, q, buy, shop, in, go, gq, gate, esc, down, up, plat, board, xfer, al1, al2, leave`) |
| `// drawing`, `function draw` | Canvas rendering (world units: width 400, y from -210 to 850) |
| `// audio` | Generated music and SFX (`SFX`, `sfx()`, `trainAudio`) |
| `// panel`, `function items` | Right-panel tabs: station, train, rooms, staff, goals. Cards are `{id,n,lv,eff,cost,tag,can,act,...}` |
| `function timetable`, `// train log` | Departures board, Log and Today views |
| `// desktop mode` | `setDesk` moves HUD nodes into the top bar/sidebar; speed (`SPEED`), keyboard, tooltips (`hitInfo`), glance panel |

## Rules of the game clock

1 real second = 1 game minute (`NOW()` in minutes). Durations like `ARR`, `OUTT`, `dwell` are in game minutes. The clock keeps running while the game is closed (`offline()`).

## Working conventions

- Edit with small targeted replacements (Python `str.replace` with an exact-count assert worked well); the file is too large to rewrite.
- Watch for name clashes in the single scope: `RM` (reduced motion), `cars` (road cars), `TR` (train list), `S` (save) are taken.
- Test on **one map (Ashford, city 0) first**, only test other cities when asked. Quick check: load `index.html` in Playwright, wait ~10 s, fail on `pageerror`. Keep screenshots to a minimum.
- Desktop-first (≥1100 px with a mouse); phones keep the touch layout.
- Commit as `USaditya98`, push to `main`, bump `sw.js` VERSION, then republish the artifact.

## Open to-do

1. Test the other 9 cities with the realism systems and desktop layout.
2. Punctuality is low (~42% on time): reduce small random delays.
3. Trains run mostly empty: riders spread across too many destinations.
4. Tutorial, settings window, save export/import, minimap.
