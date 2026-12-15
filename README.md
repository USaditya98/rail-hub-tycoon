# Rail Hub Tycoon

An idle train station tycoon game that runs in the browser. Riders walk in from the street, buy tickets, browse shops and street kiosks, ride the escalators to the platforms and catch trains that run to a real clock-based timetable.

## Features

- Ten cities, each with its own station layout, look and weather
- Twelve shops per city: eight in the hall and four street kiosks
- Ten trains per city, including a local train unique to each city
- Up to four platforms on two island platforms
- Departures board with a station clock, date, rush hours, weekends and night service
- Delays and platform changes with on-screen banners, a station chime and spoken announcements
- Staff, missions, gem boosts, VIP riders and lost bags to tap
- Generated music and sound effects
- Progress saves in your browser

## Play

Open `index.html` in any modern browser, or visit the GitHub Pages link for this repository.

Tap once to start the sound. Drag to move around the station, and pinch or use the + and − buttons to zoom.

## Install as an app

Rail Hub Tycoon is a Progressive Web App (PWA). After you install it, it opens in its own window and plays offline.

- **Android / Chrome / Edge:** open the game page, then use **Install app** in the browser menu, or the **Install** button in the game's Goals tab.
- **iPhone / iPad:** open the game page in Safari, tap **Share**, then **Add to Home Screen**.
- **Desktop Chrome / Edge:** click the install icon in the address bar.

Updates download automatically the next time you open the game while online.

## Hosting

The game is a static site with no build step:

- `index.html`: the whole game
- `manifest.webmanifest`: app name, colours and icons
- `sw.js`: service worker for offline play
- `icons/`: app icons

It loads only the Fredoka font from Google Fonts, which is saved for offline use after the second visit.
