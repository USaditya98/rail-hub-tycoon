# Rail Hub Tycoon

**[Play in your browser →](https://usaditya98.github.io/rail-hub-tycoon/)** Free, installable, and playable offline.

![Rail Hub Tycoon](promo/og.jpg)

A railway station tycoon set on Indian Railways. Passengers walk in from the street, buy tickets, shop, ride the escalators to the platforms and catch trains that run to a fixed daily timetable. You set routes, manage platforms, choose locomotives and coaches, and grow the station from one platform to four across ten Indian cities.

**Full guide:** [docs/GAME_GUIDE.md](docs/GAME_GUIDE.md) · **Developer notes:** [CLAUDE.md](CLAUDE.md)

## Features

- **Ten Indian cities** (Mysuru, Goa, Shimla, Jaisalmer, Shillong, Mumbai, Amritsar, Munnar, Leh, Bengaluru), each with its own station layout, look, weather and festival
- **Fixed daily timetable** with 5-digit train numbers, routes and platforms, in Auto or Custom mode
- **Real signalling**: home and distant signals on long approach tracks, one entering train per side, manual route setting until you buy Interlocking, Priority, holds and signal failures
- **Up to four platforms** on two islands, a working crossover between platforms 3 and 2, and platform changes that passengers follow
- **Indian Railways locomotives** (WAP-4/5/7, WDP-4D, MEMU, Vande Bharat, WP steam and more) and **coach types** (LHB, ICF, MEMU, luxury), each changing speed, capacity, fares and costs
- **Freight consists** (container, coal, cement, parcel) with advance warnings
- **Delays with consequences**: colour-coded departures board, 5-minute grace, then refunds and mood loss
- **Money that needs managing**: tickets, shops, parking, coaches, staff and upkeep, shown in a Profit / min breakdown
- **Station mood**, **four seasons** with morning fog, **parking capacity**, a **forecourt** with live traffic, and a **plaza**
- **Operations dashboard**, signal box, timetable editor, live India map, station flow and the Bengaluru–Mysuru corridor
- Hindi and English announcements, Indian dress, rangoli, ₹ money
- Station level, daily bonus, crates, missions, achievements and the royal Maharaja Express story
- Colourful or Minimal style, desktop and phone layouts, offline play and save codes

## Screenshots

| | |
|---|---|
| ![Festival day in Ashford](promo/screenshot-festival.jpg) | ![Night in Neon Harbor](promo/screenshot-neon-night.jpg) |
| ![Snowstorm in Frostholm](promo/screenshot-snowstorm.jpg) | ![Sakura Vale on a phone](promo/screenshot-phone.jpg) |

## How to play

Rail Hub Tycoon is designed for desktop: a top bar with money, date and game speed, a docked departures board with a train log, the station map in the middle and the management panel on the right. On phones it switches to a touch layout.

**Mouse:** drag to pan, scroll to zoom, hover trains, shops, riders and gates for details, click to manage.

**Keyboard:**

| Key | Action |
|---|---|
| Space | Pause or resume |
| 1, 2, 3 | Game speed |
| W A S D / arrow keys | Move the map |
| + / − | Zoom |
| Z X C V B | Station, Trains, Shops, Staff, Goals tabs |
| L | Departures, train log, today's stats |
| M / N | Music / sound effects |
| O | Settings |
| ? | Shortcut help |

On phones: drag to move, pinch or use the + and − buttons to zoom, tap trains waiting at a signal to clear their route. See the [full guide](docs/GAME_GUIDE.md) for every system.

## Install as an app

Rail Hub Tycoon is a Progressive Web App (PWA). After you install it, it opens in its own window and plays offline.

- **Android / Chrome / Edge:** tap the green install button on the map, or use **Install app** in the browser menu.
- **iPhone / iPad:** open the game in Safari, tap **Share**, then **Add to Home Screen**.
- **Desktop Chrome / Edge:** click the install icon in the address bar.

Updates download automatically the next time you open the game while online.

## Hosting

The game is a static site with no build step:

- `index.html`: page markup
- `style.css`, `js/`: styles and game scripts (see CLAUDE.md for the file map)
- `docs/GAME_GUIDE.md`: complete player guide
- `manifest.webmanifest`: app name, colours and icons
- `sw.js`: service worker for offline play
- `icons/`: app icons
- `promo/`: screenshots and the social preview image

It loads only the Fredoka font from Google Fonts, which is saved for offline use after the second visit.
