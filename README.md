# Rail Hub Tycoon

**[Play in your browser →](https://usaditya98.github.io/rail-hub-tycoon/)** Free, installable, and playable offline.

![Rail Hub Tycoon](promo/og.jpg)

An idle train station tycoon. Riders walk in from the street, buy tickets, browse shops and street kiosks, ride the escalators to the platforms and catch trains that run to a real clock-based timetable.

## Features

- **Ten cities**, each with its own station layout, look and weather
- **Twelve shops per city**: eight in the hall and four street kiosks, including a local speciality
- **Ten trains per city**, including a local train unique to each city, with upgrades for every train type
- **Up to four platforms** on two island platforms
- **Real-life timetable**: a station clock and calendar, rush hours, weekends and night service
- **Delays and platform changes** with banners, a station chime and spoken announcements
- **Clock events**: weekend markets, a festival day in every city, and snowstorms, thunderstorms, sea fog and sandstorms
- **Royal visit story** in four chapters, ending with the Royal Express
- **24 achievements** with gem rewards
- Staff, missions, gem boosts, VIP riders and lost bags to tap
- Generated music and sound effects
- Progress saves in your browser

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
| ? | Shortcut help |

On phones: drag to move, pinch or use the + and − buttons to zoom. Spend coins on upgrades, shops, trains and platforms. Gems come from missions, achievements, VIP riders and milestones.

## Install as an app

Rail Hub Tycoon is a Progressive Web App (PWA). After you install it, it opens in its own window and plays offline.

- **Android / Chrome / Edge:** tap the green install button on the map, or use **Install app** in the browser menu.
- **iPhone / iPad:** open the game in Safari, tap **Share**, then **Add to Home Screen**.
- **Desktop Chrome / Edge:** click the install icon in the address bar.

Updates download automatically the next time you open the game while online.

## Hosting

The game is a static site with no build step:

- `index.html`: the whole game
- `manifest.webmanifest`: app name, colours and icons
- `sw.js`: service worker for offline play
- `icons/`: app icons
- `promo/`: screenshots and the social preview image

It loads only the Fredoka font from Google Fonts, which is saved for offline use after the second visit.
