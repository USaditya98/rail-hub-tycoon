# Rail Hub Tycoon: complete game guide

Rail Hub Tycoon is a railway station tycoon set on Indian Railways. You run a station: passengers arrive, buy tickets, shop, walk to the platforms and catch trains that run to a fixed daily timetable. You set routes, manage platforms, choose locomotives and coaches, and grow the station from one platform to four across ten cities.

- **Play:** https://usaditya98.github.io/rail-hub-tycoon/ (installable, works offline)
- **Developer notes:** [`CLAUDE.md`](../CLAUDE.md) (file map, code rules, internals)

---

## Contents

1. [Getting started](#1-getting-started)
2. [Screen layout and controls](#2-screen-layout-and-controls)
3. [The station](#3-the-station)
4. [Passengers](#4-passengers)
5. [Trains, timetable and platforms](#5-trains-timetable-and-platforms)
6. [Signals and route setting](#6-signals-and-route-setting)
7. [Delays and their consequences](#7-delays-and-their-consequences)
8. [Locomotives](#8-locomotives)
9. [Coaches (rakes)](#9-coaches-rakes)
10. [Freight trains](#10-freight-trains)
11. [Money: income and costs](#11-money-income-and-costs)
12. [Shops, kiosks and the forecourt](#12-shops-kiosks-and-the-forecourt)
13. [Parking and drop-off](#13-parking-and-drop-off)
14. [Station mood](#14-station-mood)
15. [Seasons, weather and fog](#15-seasons-weather-and-fog)
16. [Staff and operations](#16-staff-and-operations)
17. [Tools: dashboard, signal box, timetable, live map](#17-tools-dashboard-signal-box-timetable-live-map)
18. [Progression and rewards](#18-progression-and-rewards)
19. [Cities and moving on](#19-cities-and-moving-on)
20. [Settings](#20-settings)
21. [Saving, offline play and installing](#21-saving-offline-play-and-installing)
22. [Strategy tips](#22-strategy-tips)
23. [Reference tables](#23-reference-tables)

---

## 1. Getting started

The game opens on a **start screen**: **Continue** (with your city, station level and coins), **New station**, **How to play** and **Settings**. The game stays paused until you press Continue or Start game (or Enter).

A new game starts in **Mysuru** with one platform, a ticket desk, gates and one train type (the Suburban Local).

The **Getting started** card walks you through three first steps, and gives a small coin and XP bonus when they're done:

1. Open the **Daily Timetable**.
2. Open or upgrade a **shop stall**.
3. Set **Priority** on a train in the **Signal Box**.


**Your first minutes:**
- Open the Newspaper stall (₹60).
- Upgrade the ticket desk.
- When a train stops at the red home signal outside the station, **tap it** to clear its route. Until you buy Interlocking, this is your job.

## 2. Screen layout and controls

**Desktop** (1100 px or wider with a mouse):
- **Top bar:** logo, date and clock, season, station level, money and gems, Profit / min, Mood, game speed and tool buttons.
- **Left rail:** the departures board drawer (Departures, Log, Today).
- **Right rail:** the management tabs (Station, Trains, Shops, Staff, Goals).
- **Middle:** the station map, which you can drag, scroll and zoom.

**Phones and tablets:** money, clock and profit pills sit at the top, with mood and season below them. Zoom and tool buttons are on the right, and a pull-up panel at the bottom holds the tabs.

| Key | Action |
|---|---|
| Space | Pause / resume |
| 1, 2, 3 | Game speed (1×, 2×, 3×) |
| W A S D / arrows | Move the map |
| + / − or mouse wheel | Zoom (down to half size to see the whole line) |
| Z X C V B | Station, Trains, Shops, Staff, Goals tabs |
| L | Switch departures board view |
| M / N | Music / sound effects |
| O | Settings |
| ? | Shortcut help |
| Esc | Close the open window |

**Touch:** drag to move, pinch to zoom, tap shops, trains, VIP passengers and lost bags.

**Time:** one real second is one game minute. A game day lasts 24 real minutes at 1×. The clock keeps running while the game is closed. Offline earnings are small: without Interlocking only shops and parking earn (20%, up to 1 h); with Interlocking trains run unattended at 25% of your profit rate (up to 2 h), or 35% (up to 3 h) with Auto platform control.

## 3. The station

From top to bottom:

```
                  ┌─ Track D ── Platform 4 ─┐
 eastbound main ══╪═ Track C ── Platform 3 ═╪══ eastbound main
                  ═══ Island 2 (platforms 3, 4) ═══
                  ═══ Island 1 (platforms 1, 2) ═══
 westbound main ══╪═ Track B ── Platform 2 ═╪══ westbound main
                  └─ Track A ── Platform 1 ─┘
 ▓▓ Brick station building: hall, ticket desk, gates, shops ▓▓
 Plaza, kiosks, street
```

Outside the station the line is **double track**: one main line each way. At each end of the station, points fan the two mains out to the four platform tracks. Platforms 1 and 2 take trains from the right (westbound), and platforms 3 and 4 take trains from the left (eastbound).

- **Platforms:** platform 1 is open from the start. Build platforms 2, 3 and 4 in the Trains tab, or with the dashboard's Build buttons.
- **Getting to the platforms:** passengers use escalators from the hall to the islands. The covered footbridges are decoration.
- **Platform furniture:** each island has a canopy, pillars, benches, a vending machine, an enquiry or TTE booth and yellow nameboards (Hindi, English and station code).
- **Long line:** the double-track main line runs about 1,400 units beyond each side of the station, with home and distant signals, overhead wires, kilometre posts, and crossovers between the two mains.
- **Forecourt (beside the hall):**
  - Left: auto-rickshaw stand, bus stop and parking, each with real traffic on a left-hand service road.
  - Right: food plaza, cloak room and ad hoardings.
- **Plaza (in front):** fountain, bike rack, rangoli, zebra crossings, traffic lights and street lamps.

## 4. Passengers

- **Arriving:** passengers come in from the street, the bus stop and the auto stand. More arrive at rush hour, on weekends and festival days, and with the forecourt built.
- **Passenger types:**
  - **Commuters:** the most common.
  - **Tourists:** pay more and shop more.
  - **Business travellers:** pay most and use first class.
  - **Season-pass holders:** pay less, at the gates.
- **The journey:** ticket desk (or the gates with an e-ticket) → maybe a shop → gates → escalator to the island where their train will stop → board.
- **Fares:** a passenger pays **once**, at the desk or gate. The fare depends on the train they've booked: train type, coach type and lounge.
- **Platform changes:** passengers follow their own train when it changes platform, hurrying at 1.6× speed.
- **Crowding:** more than about 55 people on one island makes "Crowded platforms" and hurts mood.
- **Tapping bonuses:** tap glowing **VIP** passengers for coins and a gem, and **lost bags** for coins.

## 5. Trains, timetable and platforms

### Daily timetable
Every service has a fixed **5-digit train number, type, platform, time, origin and destination**, and repeats every day.

- **Auto mode:** the timetable is built from your trains, upgrades, platforms and Operations settings. Each platform gets a service at most every 18 minutes, and fewer at night and on weekends.
- **Custom mode:** add and remove services yourself. If a platform is busy at the time you pick, you get one-click suggestions: another free platform, or the next free time.
- **Local trains** only run to nearby cities.

### Train states
`away → in (entering) → stop (boarding) → closing (doors) → out (departing)`

- A train appears on the long line about a minute before it arrives.
- It **enters** past the home signal, then stays at the platform for its scheduled stop: Vande Bharat 6 min, Suburban Local and Shatabdi 8, Mail Express 10, Intercity and Double Decker 12, Rajdhani and Toy Train 15, Maharaja Express 20. Boarding takes at least 4 minutes, longer with crowds. Season and coach type change this.
- Doors close half a minute before departure. People still walking to the train miss it.
- At departure, the game charges running costs, adds wear, makes any delay refunds and updates mood.

### Trains you own
Buy train types in the Trains tab. For each one, use the **Operations dashboard** or the **Train editor** to set:
- the name;
- origin and destination;
- the passenger cap (10–100%);
- coaches (2–6);
- locomotive and coach type;
- status: In service, Depot (parked: no running, no wear) or Maintenance (repairs over a few minutes).

### Platform changes
A platform changes **only when it helps**: a platform is still occupied when its next service is due, and another platform is free.

- **The platform chosen:** a free platform on the same island first. Then the crossover pair (3 ↔ 2), where the train is seen crossing at 0.6× speed. Then any free platform.
- **Without the Auto platform control upgrade,** you're warned and choose the platform yourself. Use "Send to Pf X" in the dashboard, or the Signal box.
- **After a change,** the board shows a **Pf X → Y** badge, the train gets +0.5 min of extra boarding time, and its passengers walk across.
- **Moving trains yourself:** use "Move to…" in the Signal box, or "Reassign" in the dashboard's Platforms view.

## 6. Signals and route setting

- **Home signal (H1–H4):** on the main line before the points, one per platform. It's red until the train's route is set, and held trains wait here. Trains for two platforms that share a main line queue one behind the other, keeping a safe gap.
- **Distant signal (D):** one per main line, further out. It shows yellow when no route ahead is set, and green when a train is cleared in.
- **Platform-end signals:** show red while a platform is occupied.
- **One train per side at a time:** platforms 1 and 2 share the right-hand (westbound) entry, and platforms 3 and 4 share the left-hand (eastbound) entry. If a train is already entering from that side, the next one waits at the signal. When the route clears, the waiting train with **★ Priority** goes first. If both or neither have priority, the one waiting longest goes first.

### Manual route setting (default)
Until you buy **Interlocking**, every arriving train stops at its home signal and waits for you. Clear its route in any of these ways:
- **tap the train** (or its signal) on the map;
- press **Clear route** in the Signal box;
- press **Clear route** in the dashboard.

Clearing is refused while another train is entering from that side. A train left waiting runs late.

### Signal failures
At random times, depending on the season, a home signal fails for about 15 minutes. The signal blinks, and trains to that platform must be cleared by hand, even with Interlocking.

## 7. Delays and their consequences

| Delay | Departures board | Money | Mood |
|---|---|---|---|
| 0 min | normal | none | +0.5 when it leaves on time |
| 1–5 min | amber **+N** | none (5-minute grace) | none |
| 6+ min | red **+N** | refund of 5% of the fares on board for each minute over 5, up to 50% | −0.4 per tick while it waits outside |

- **Causes of delay:** small random delays, storms, crew shortages ("No driver"), signal holds, waiting for a route, signal failures, long boarding and freight passing.
- **Late trains recover** time during boarding when they can.
- **Refunds** appear as a red "− delay refund" pop-up, and reduce the **Tickets** line of the Profit / min breakdown.

## 8. Locomotives

Each train type runs behind a real Indian Railways locomotive. Swap it in the dashboard's **Loco** menu. A new loco costs a one-off fee (horsepower × 2); switching back to one you already own is free.

| Effect | How it works |
|---|---|
| Acceleration | how quickly the train clears the platform (MEMU fast, steam slow) |
| Top speed | running speed on the live map |
| Wear | steam ×1.45, diesel slightly more than electric |
| Running cost | diesel ×1.25, steam ×1.5, dual-mode ×1.1, multiple units ×0.9; regenerative braking −10%, head-on generation −5% |
| Mood | steam trains lift mood a little on each departure |

**Defaults:**

| Train | Loco |
|---|---|
| Suburban Local | MEMU |
| Local trains | EMU / DEMU |
| Mail Express | WAP-4 |
| Intercity, Rajdhani, Double Decker | WAP-7 |
| Shatabdi | WAP-5 |
| Vande Bharat | Train 18 |
| Heritage Toy Train | WP (steam) |
| Maharaja Express | WDP-4D |

**Available passenger locos:** WAP-1, WAP-4, WAP-5, WAP-7, WDAP-5, WDM-3A, WDM-3D, WDP-3A, WDP-4D, WP, MEMU, EMU/DEMU and Vande Bharat.

## 9. Coaches (rakes)

Choose a coach type per train in the dashboard's **Coaches** menu. Changing it is free.

| Coach type | Seats/coach | First class | Boarding | Fare | Upkeep |
|---|---|---|---|---|---|
| LHB AC Chair Car (EC/CC) | 72 | 25% | ×1.10 | ×1.26 | ×1.33 |
| LHB Mixed (SL/3A/2S/GEN) | 84 | 25% | ×1.00 | ×1.00 | ×1.00 |
| ICF Unreserved / 2S | 90 | 0% | ×0.90 | ×0.78 | ×0.79 |
| MEMU Commuter | 110 | 0% | ×1.25 | ×0.74 | ×0.71 |
| Luxury Suites (Maharaja) | 10 | 100% | ×0.80 | ×3.04 | ×2.33 |

- Fare and upkeep are shown relative to LHB Mixed.
- **Seats** scale the train's capacity.
- **First class** is reserved for business passengers.
- **Boarding** speed shortens or lengthens time at the platform.
- **Fare** changes what passengers on that train pay.
- **Upkeep** changes the running cost per coach.
- **Coach length** is shown as information only; all coaches are drawn at one size.

**Defaults:**

| Trains | Coaches |
|---|---|
| Suburban Local, local trains | MEMU Commuter |
| Mail Express, Intercity | LHB Mixed |
| Shatabdi, Rajdhani, Double Decker, Vande Bharat | LHB AC Chair Car |
| Heritage Toy Train | ICF Unreserved / 2S |
| Maharaja Express | Luxury Suites |

## 10. Freight trains

- **Warning:** freight and through trains are announced **3–6 minutes ahead**. The Signal box and dashboard show a countdown such as "Coal Rake (WAG-7) through in 4 min". Use the warning to hold a passenger train, or move it to another platform.
- **Consists:**

  | Consist | Loco | Wagons | Speed | Platform block |
  |---|---|---|---|---|
  | Container Freight (BOXN/BLC) | WAG-9 | 40 | 75 km/h | 2.4 min |
  | Coal Rake (BOXN) | WAG-7 | 58 | 60 km/h | 3.1 min |
  | Cement Express (BCN) | WDG-4 | 42 | 65 km/h | 2.7 min |
  | Parcel Express (VPU) | WAP-4 | 18 | 100 km/h | 1.6 min |

- A freight train passes without stopping, turns that platform's signal red, and pays a small access fee.

## 11. Money: income and costs

Hover over **Profit / min** (or tap it on a phone) to see the breakdown:

| Line | What it counts |
|---|---|
| **Tickets** | fares at the desk and gates, minus delay refunds |
| **Shops** | shops, kiosks and forecourt businesses, with the mood and season multipliers applied |
| **Parking** | parking and drop-off fees |
| **Coaches** | running cost per coach per departure, adjusted for loco and coach type |
| **Staff** | drivers and cleaners |
| **Upkeep** | grows with open shops, extra platforms and forecourt levels, plus 12% of shop and parking takings |

A hint appears underneath when something is draining your money.

**Bonuses:**
- Station level gives +1.5% per level, up to +40%.
- The on-time streak gives +1% per train, up to +15%.
- Each city multiplies all income by 3^city number.
- Boosts: gem boosts (double income, time warp).

## 12. Shops, kiosks and the forecourt

- **Hall shops (8):** Newspaper stall, AC lounge, Chai cafe, Kirana store, Sweet shop, Handicrafts, Book stall and Game zone.
  - Open shops get coloured awnings.
  - Each level raises earnings per visit, which double every 10 levels. Milestones give gems.
- **Street kiosks (4):** Kulfi cart, Garland stall, Chaat cart, and a local speciality in each city.
- **AC lounge = first-class lounge.** When it's open, business passengers pay 10% more, wait in the lounge instead of on the platform, and lift mood slightly.
- **Hot and cold stalls:**
  - Hot: Chai cafe, Sweet shop and the food plaza.
  - Cold: the Kulfi cart.
  - The season changes their sales.
- **Forecourt:** each area earns income every minute. The auto stand and bus stop also bring more passengers, up to +60%.
- **Shop hours:** set in Settings → Operations. Closed shops show a sign and earn nothing.

## 13. Parking and drop-off

The **Parking & Drop-Off** card in the Station tab: build it first (₹1,500 × city), then it tracks two-wheelers, autos/taxis and cars:

| Type | Starting slots | Fee | First upgrade |
|---|---|---|---|
| Two-wheelers | 20 | ₹10 | +10 slots for ₹250 |
| Autos / Taxis | 6 | ₹20 | +4 slots for ₹400 |
| Cars | 4 | ₹40 | +4 slots for ₹600 |

- Fees and upgrade prices scale with the city, and each upgrade costs ×1.5 more than the last.
- Vehicles arrive more at rush hour and with more frequent trains. Two-wheelers and cars stay about 8 hours; autos just drop off.
- At **90% or more full**, passengers arrive 15% more slowly and the card shows **Parking full**.
- The Live running window shows occupancy pills: amber from 75%, red when full.

## 14. Station mood

Mood runs from 0 to 100 and starts at 75. It's shown in the top bar.

- **Each game minute during service hours:**
  - it drifts back toward 70;
  - −0.4 for each train 6+ minutes late waiting outside;
  - −0.2 when no shop is open;
  - −0.15 when parking is 90% or more full;
  - −0.3 when platforms are crowded.
- **Rises:**
  - +0.5 for each on-time departure;
  - a small lift from steam locos;
  - a small lift from the lounge when business passengers are in the station.
- **Effect on shop sales:**

  | Mood | Crowd | Shop sales |
  |---|---|---|
  | 80 or more | Happy | ×1.15 |
  | 40–79 | Calm | ×1.00 |
  | Below 40 | Frustrated | ×0.80 |

- Hover over or tap the mood badge to see the multiplier and the main problem.

## 15. Seasons, weather and fog

Seasons rotate every 3 game days, or you can fix one in Settings → Display → Season.

| Season | Riders | Tea & sweets | Kulfi | Boarding | Entry speed | Wear | Fog mornings | Signal failures |
|---|---|---|---|---|---|---|---|---|
| Spring | ×1.05 | ×1.00 | ×1.00 | ×1.00 | ×1.00 | ×1.00 | 5% | 3%/h |
| Summer | ×1.00 | ×0.90 | ×1.25 | ×1.00 | ×1.00 | ×1.10 | 2% | 4%/h |
| Monsoon | ×0.95 | ×1.15 | ×0.85 | ×1.15 | ×0.90 | ×1.25 | 15% | 12%/h |
| Winter | ×1.10 | ×1.20 | ×0.80 | ×1.05 | ×0.90 | ×1.05 | 35% | 5%/h |

- **Fog** (05:00–08:30 on foggy days) sets entry speed to 0.80 and boarding to 1.10.
- **Monsoon** brings rain.
- **Colourful style** adds a soft seasonal tint.
- **Turning Weather effects off** sets every multiplier to 1.00.
- **Clock events:** festivals (Mysuru Dasara, Goa Carnival and others), weekend markets, storms and signal-failure events.
- **Holidays:** Christmas and New Year's Eve add extra crowds and lights.

## 16. Staff and operations

- **Staff (Staff tab):**
  - **Station master:** faster desk and gates.
  - **Greeter:** more passengers.
  - **Shop manager:** higher shop income.
  - **Conductor:** higher fares.
  - Staff are paid in gems and carry over when you move city.
- **Drivers:** each train moving or at a platform needs one. Every platform comes with its own driver. The "Driver called in sick" incident can leave you one crew short for 3 game hours ("No driver" delays) unless you pay overtime or have hired a relief driver.
- **Cleaners:** keep litter down, which protects your rating.
- **Maintenance depot:** halves train wear and repairs trains over time. Worn trains can break down and be cancelled.
- **Operations (Settings):** train service hours, passenger limit, shop hours, and a "real-world hours" preset.
- **Automation upgrades (Trains tab):**
  - **Interlocking** (₹25K): sets routes automatically.
  - **Auto platform control** (₹150K): moves trains to free platforms automatically.

## 17. Tools: dashboard, signal box, timetable, live map

- **Operations dashboard** (top of the Trains tab), with filters: All, Active, Waiting / Delayed, Depot and Maint.
  - **Trains view:** edit each train in place: name, status, route, cap, coaches, loco and coach type. It shows live badges (On time, +N, No driver, Held, At signal, Route wait, Xov, Freight, Signal failure) and buttons for Priority, Hold and Clear route.
  - **Platforms view:** one lane per platform. Each shows its entry side (highlighted when busy), the current or next train, the next 3 services with **Reassign** and conflict tint, "Send to Pf X" for blocked services, and **Build** for locked platforms.
- **Signal box:** per platform, a signal light with Clear route, ★ Priority, Hold at signal, Hold at platform, Send now and Move to… It also shows freight countdowns and No driver.
- **Daily timetable:** every service with its arrival and departure times. Add or remove services, switch between Auto and Custom, and use the conflict suggestions.
- **Live running window:**
  - **Network:** a map of India with trains running between cities at loco speed, plus a running-status list.
  - **Station flow:** a diagram of passengers moving from the entrance to shops and platforms.
  - **Corridor:** shown in Mysuru and Bengaluru. The SBC–MYS line with its 9 stations at real kilometres, with trains plotted "near Mandya" and so on.
- **Departures board:** Departures, Log and Today views. Delays are colour-coded, platform changes have badges, and announcements are in Hindi and English.

## 18. Progression and rewards

- **Station level:** XP comes from departures, passengers and upgrades. Each level gives gems, coins and a lasting income bonus, which carries over when you move city.
- **On-time streak:** gives gems at 5, 10, 25, 50 and 100 on-time trains in a row.
- **Daily login bonus:** a 7-day cycle, with a big reward on day 7.
- **Missions, achievements and milestones:** give gems.
- **Royal visit story:** 4 chapters, ending with the Maharaja Express.
  - The game keeps platform 1 clear for 15 minutes around the royal arrival.
  - Platform 1 holds are released for it.

## 19. Cities and moving on

| # | City | Style |
|---|---|---|
| 0 | Mysuru | Garden city |
| 1 | Goa | Seaside |
| 2 | Shimla | Snowy mountains |
| 3 | Jaisalmer | Desert fort |
| 4 | Shillong | Blossom hills |
| 5 | Mumbai | City of lights |
| 6 | Amritsar | Harvest fields |
| 7 | Munnar | Rainforest hills |
| 8 | Leh | Himalayan night |
| 9 | Bengaluru | City of tomorrow |

- Earn the target amount, then **Relocate** (Goals tab). All income in the new city is ×3 higher.
- **Kept when you move:** gems, staff, achievements, story, station level, mood, season, settings, train setups and the checklist.
- **Reset when you move:** coins, upgrades, shops, platforms, trains, the forecourt and parking.

## 20. Settings

Open with the gear button or **O**.

- **Operations:** service hours, passenger limit, shop hours.
- **Sound:** music, effects, volumes and spoken announcements. Trains sound like their locomotive: diesels throb and notch up when pulling away, electrics whine with speed, steam engines chuff. You hear wheels clicking over rail joints in bogie pairs, rail roar, brake squeal on arrival, the air-brake hiss when a train stops, the compressor while it stands, and Indian-style two-tone horns. Sound pans left and right with the train's position on screen.
- **Display:**
  - Weather effects, day/night lighting and tooltips.
  - **Season** (Auto or fixed).
  - **Style:** Colourful, or Minimal (a flat blueprint look with monospace text).
  - **Text size:** Small, Normal or Large.
- **Save:** copy or load a save code, or reset your progress.

## 21. Saving, offline play and installing

- **Saving:** progress saves automatically in your browser. Copy a **save code** in Settings to back up or move devices.
- **Offline:** the game works offline once loaded.
- **Install:**
  - **Chrome / Edge:** use the install button or the browser menu.
  - **iPhone:** Safari → Share → Add to Home Screen.
- **Updates:** they download automatically. Refresh once to get the newest version.

## 22. Strategy tips

- **Early on, clear routes quickly.** Every minute a train waits makes it later. Buy **Interlocking** once routing becomes a chore.
- **Watch the breakdown.** If Coaches or Upkeep is larger than Tickets, run fewer or shorter trains. Use MEMU coaches on locals, and park unprofitable trains in the depot.
- **Keep trains under 6 minutes late.** Refunds start after that and mood drops. Priority helps express trains get through busy entries first.
- **Use the freight warning** to move a passenger train off the affected platform.
- **Open shops early.** They're the steadiest income and keep mood up. The AC lounge pays off with business passengers.
- **Upgrade parking** before rush hour if it keeps filling. A full car park slows passenger arrivals.
- **Expect slow mornings in monsoon and winter fog.** Give trains more room in a custom timetable.
- **Use steam (WP) sparingly.** It's slow and expensive, but it lifts mood.

## 23. Reference tables

### Train types

| Type | Default loco | Default coaches | Train numbers |
|---|---|---|---|
| Suburban Local | MEMU | MEMU Commuter | 66501+ |
| Mail Express | WAP-4 | LHB Mixed | 16301+ |
| Intercity Express | WAP-7 | LHB Mixed | 12601+ |
| Shatabdi | WAP-5 | LHB AC Chair Car | 12001+ |
| Rajdhani Sleeper | WAP-7 | LHB AC Chair Car | 12431+ |
| Double Decker | WAP-7 | LHB AC Chair Car | 12931+ |
| Vande Bharat | Train 18 | LHB AC Chair Car | 20601+ |
| Heritage Toy Train | WP | ICF Unreserved | 52541+ |
| Maharaja Express | WDP-4D | Luxury Suites | 04001 |
| Local train (per city) | EMU / DEMU | MEMU Commuter | 56301+ |

### Bengaluru–Mysuru corridor

| Code | Station | km |
|---|---|---|
| SBC | KSR Bengaluru | 0 |
| KGI | Kengeri | 12 |
| RMGM | Ramanagaram | 45 |
| CPT | Channapatna | 56 |
| MAD | Maddur | 75 |
| MYA | Mandya | 93 |
| PANP | Pandavapura | 119 |
| S | Srirangapatna | 124 |
| MYS | Mysuru Junction | 139 |

### Platform entries

| Platform | Track | Enters from | Shares its entry with |
|---|---|---|---|
| 1 | A (curves onto the westbound main) | right | 2 |
| 2 | B (westbound main) | right | 1 |
| 3 | C (eastbound main) | left | 4 |
| 4 | D (curves onto the eastbound main) | left | 3 |


## Tutorial

A new station starts a guided tutorial: a dark card at the bottom of the screen walks you through your first train. It covers reading the timetable, setting the route for a train waiting at the red signal, boarding, delay refunds and opening a shop. Steps move on by themselves when you do the action. **Show me** moves the camera to the train, and **Fast forward** skips the waiting. Finishing pays 30× the ticket price. You can skip it at any time.

## Incidents

About once per game day (during service hours) something happens and a card pops up on the right. You choose what to do before the red timer runs out. If you don't choose in time, the last (default) option happens.

| Incident | Choices |
|---|---|
| Loco failure | Relief loco (costs coins, +8 min) or repair on the spot (free, +25 min) |
| Chain pulled | RPF reset (+2 min, fine earned) or guard resets it (+7 min) |
| Passenger unwell | Ambulance (coins, mood up), first aid (small mood drop) or nothing (mood drops) |
| Ticketless travellers | TTE check drive (fines earned, small mood drop) or let it go |
| Cattle on the line | Send staff (small cost) or horn and wait (+6 min) |
| VIP special | Clear P1 (big reward, P1 train +12 min) or decline (mood drops) |
| Cracked rail | Emergency repair (coins, next trains +5 min) or speed restriction (+3 min, 20% risk of a big repair bill) |
| Lost child | Announce and help (mood up) or ignore (mood drops) |
| Water-logging (monsoon) | Run pumps (coins) or wait (mood drops, trains +2 min) |

You can turn incidents off under Settings → Incidents.


## Station grades

Your station climbs the real Indian Railways categories, from **NSG-6** (halt station) to **NSG-1** (premier station). The grade card at the top of the Goals tab shows what the next grade needs.

| Grade | Needs |
|---|---|
| NSG-5 | 400 tickets, 15 departures, 70% on time |
| NSG-4 | 2,500 tickets, 60 departures, 75% on time, mood 60, Platform 2 |
| NSG-3 | 10,000 tickets, 160 departures, 80% on time, mood 62, 1 scenario |
| NSG-2 | 35,000 tickets, 400 departures, 84% on time, mood 65, Platform 3, Interlocking, 2 scenarios |
| NSG-1 | 100,000 tickets, 1,000 departures, 88% on time, mood 70, Platform 4, 4 scenarios |

Each promotion pays coins, gems and XP, and adds +2% to all income at the station.

## Scenarios

Timed challenges in the Goals tab. Start one, then meet every goal before the clock runs out. A box on the map shows the time left and your progress.

| Scenario | Unlocks | Length | What happens | Goals |
|---|---|---|---|---|
| 🌅 Morning Rush | NSG-6 | 3 h | 1.6× passengers | 5 departures, 80% on time, 250 tickets |
| 🌧️ Monsoon Day | NSG-5 | 5 h | fog all day | 8 departures, 70% on time, mood ≥ 55 |
| 🪔 Diwali Homecoming | NSG-4 | 7 h | 2.2× passengers | 12 departures, 1,500 tickets, 75% on time |
| 🎖️ Railway Board Inspection | NSG-4 | 4 h | no late trains allowed | 6 departures, 100% on time, mood ≥ 72 |
| 🏏 Cricket Final | NSG-3 | 5 h | 2.6× passengers | 10 departures, 3,000 tickets, mood ≥ 60 |
| 🕉️ Kumbh Mela Special | NSG-2 | 10 h | 3× passengers | 25 departures, 8,000 tickets, 80% on time, mood ≥ 60 |

The first clear pays coins and gems; repeats pay 40% of the coins. Completed scenarios count towards your grade. You can give up at any time.


## Railway realism

**Non-stop expresses.** Rajdhani, Shatabdi, Vande Bharat, Duronto and others sometimes pass through without stopping. You get an announcement and a red card 5–8 minutes ahead naming the platform (usually P2 or P3, the main lines). Before it arrives:
- the platform must be empty: send the train standing there (Send now) or let it leave first;
- before you own Interlocking, tap **Clear main line** on the card.

On time, it pays track charges. Every minute it is held costs a fine and some mood. After 20 minutes it is diverted with a big fine.

**Connections.** Some passengers change trains. When a train is due to arrive 6–25 minutes before another departs from a different platform, a connection is planned. If the arriving train docks first, the connection is made (announcement and fare bonus). If the departing train leaves first, the passengers are left behind (mood drops, refund). Use **Hold at platform** in the signal box to wait for a late connection.

**Coach position boards.** Amber LED boards on the platform edge show where each coach will stop (GEN, S1, S2, B1, A1, SLR, LADIES, FIRST…) for the arriving or standing train. Coach labels on the trains use the same composition.

**Platform tickets.** Visitors seeing people off or meeting them buy a platform ticket at each departure. Set the price in the Station tab: Off, ₹10 (big crowds, mood drops when busy), ₹20, or ₹50 (few visitors, calm platforms).


## Railway depot

Build the **Maintenance depot** in the Trains tab and a loco shed appears west of the station: a lead track off the main line, four sidings, a shed with repair bays, a wash plant, diesel tanks and the depot office. Tap the depot (or **Open depot** on its card) to manage it.

- **Repair:** a train sent for repair takes a bay and gets back in shape quickly. With more trains than bays, the extras queue.
- **Park:** take a train out of service to rest in the sidings.
- **To service:** put it back on the timetable. At least one train always stays in service.
- **At night**, idle trains stable in the depot.

| Upgrade | Effect |
|---|---|
| Bay 2 + pit line | 2 trains repaired at once, faster repairs |
| Bay 3 + overhead crane | 3 bays, fastest repairs |
| Wash plant | clean trains lift station mood |
| Auto-send at 70% wear | worn trains go to a free bay by themselves |

**Real depot movements.** Trains drive to and from the depot as empty stock (ECS):
- **Park or Repair:** the train finishes the trip it is on, then runs empty along the westbound main, takes the depot turnout, goes down the ladder and stops in its line or repair bay.
- **To service or repair done:** it runs out of the depot back to the station.
- **Night:** at the end of service hours, running trains stable in the depot one after another, and drive out when service opens.
- **Signals:** only one depot move uses the main line at a time. It waits for departing westbound trains and the eastbound Platform 1 train, and they wait for it.

Trains still wear half as fast once the depot is built.

**Platform 1 both ways.** Platform 1 serves trains in both directions. About half its services arrive from the west on the eastbound main, cross over to Platform 1 and leave east. The rest come in from the east as before. Before Interlocking, eastbound P1 trains wait at the left home signal, so look on both sides for the "Tap to let in" bubble. Crossings are interlocked: an eastbound P1 train and a westbound train never use a crossover at the same time. Whichever reaches it first goes, and the other waits at its signal for a moment.


## Trips, trains and routes

- **Train numbers:** the first digits show the type (66xxx suburban/MEMU, 56xxx passenger, 16xxx express, 12xxx superfast, 20xxx premium, 52xxx hill train, 04xxx special). Each trip of the day adds 2 (66501, 66503…), and the same number is the same trip at the same time every day. Trips you add in Custom mode get the next free number.
- **Your timetable:** the timetable is always your own and only changes when you add or remove trips. A new station starts with a starter timetable. When you buy a train or open a platform it has no trips: tap the train's chip in the Daily timetable, then **＋ Fill free slots** to add trips wherever its platforms are free, or add trips one by one with **Add trip**. **Remove all its trips** clears a train's trips.
- **Running days:** a trip can run Daily, Mon–Fri, Sat & Sun, Mon/Wed/Fri, Tue/Thu/Sat or Sundays only. Pick it when adding the trip, or tap the blue days tag on any trip to change it. On other days the trip doesn't run and isn't on the board.
- **Distance matters:**
  - **Fares:** a ticket costs more the further the passenger travels: roughly ×1.1 to Mandya, ×1.9 to Bengaluru, ×4 to Chennai and ×14 to Varanasi.
  - **Travel time from speed:** journey time = distance ÷ the train's average speed (Suburban 55 km/h, Express 65, Intercity 75, Bullet 95…; a slower loco lowers it). Each trip shows its estimate, e.g. "504 km at 65 km/h · arrives Chennai 13:45 · back here 05:30 (+1)", and the add form shows it live before you add.
  - **Round trips:** each trip keeps its train away until it's back here (there, turnaround and back). The train can't start another trip until it's back. Short local runs repeat many times a day; long-distance trips run a few times a day, or only on some days.
  - **Adding trips:** Add trip refuses a trip the train can't make and suggests running days for long routes. Fill free slots only adds trips your trains can make. A trip that can't run is greyed out with the reason ("train still away on another trip").
  - **The choice:** frequent short trips earn a little each; long trips earn a lot but tie a train up, so buy more trains to run both.
- **Per-train limit:** a train (rake) can only work so many trips a day: Suburban Local 24, Local 16, Maglev 12, Bullet and Double-decker 10, Express and Intercity 8, Heritage 6, Sleeper 4, Royal 2. Each gets +1 for every 2 station levels above 1 and +1 per grade. The train's chip in the Daily timetable shows its maximum. Trips beyond it are greyed out and don't run, so buy more trains to run a busier timetable.
- **Trip limit:** the most trips you can run in one day is 45, plus 5 for every station level above 1, plus 10 for every grade above NSG-6. The timetable header shows your busiest day against the limit. (The old "Trains per day" and "Train frequency" settings are gone: the timetable is yours.)
- **Trains and trips:** each train you own (a rake) runs many **trips** a day, and every trip has its own train number (odd numbers, as on Indian Railways). The Daily timetable says how many trips a day are run by how many trains you own. Tap a train's chip to see only its trips; each row shows "trip n of m".
- **Real routes:** every city has its own real destinations. Suburban and local trains go to nearby places (for Mysuru: Bengaluru, Mandya, Chamarajanagar, Hassan, Arsikere). Expresses go long-distance (Chennai, Talguppa, Shivamogga, Mangaluru, Tirupati, Varanasi, Ajmer, Dharwad). Most trips start at your station, as at a real terminal; some are through trains.


## Platform extension

Platforms start long enough for **4 coaches**. Buy **Platform extension** in the Station tab to lengthen every platform by 2 coaches at each end: **8**, then **12**, then **16** coaches. The curves, signals, crossovers and depot move out with them. A train with more coaches than the platforms can hold runs with only as many coaches as fit (the card lists which trains are cut short) until you extend.


## Playing on a phone

- **Jump bar:** the bar at the bottom of the map jumps the view to the **Station**, the **West** or **East** signals, or the **Depot**.
- **Action button:** when a train is waiting at a red signal, a big red **🚦 Let in** button appears there. Tap it to let the train in, or 👁 to look at it. Non-stop expresses get a **Clear main line** button.
- **Panel:** the bottom panel stays folded so the map has room. Tap a tab to open it; touching the map folds it again.
- **Text and buttons** are larger on phones.


## Desktop view

- **Whole map:** **⤢** in the top bar (or the **F** key) zooms out to show the whole line, station and both ends. Press it again to go back. You can also scroll out that far yourself.
- **Smooth camera:** Fit map, the phone jump bar, Show me and Show on map glide to their view instead of jumping; dragging or scrolling takes over at once.
- **Side panels:** the Board (left) and the tabs panel (right) slide over the map. Close one with the **‹ / ›** tab on its edge, its rail icon, or **Esc**.


## Professional mode

Rail Hub Tycoon is an advanced railway and platform management game for adults. There are no arcade extras:
- no reward popups (rewards appear as a one-line notice), daily login gifts, gems or crates;
- no particle bursts or flying coins;
- no VIP riders or lost bags to tap, and no royal story;
- no emoji in the interface;
- a plain professional font.

Some older sections of this guide still mention those features; they are no longer in the game.

## Station art details

- Zoom out past about 60% and the station roof and entrance porch appear over the ticket hall, labelled with the junction name; zoom in again to see inside.
- With the RPF Post built, two RPF officers patrol the concourse and Platform 1. Each cleaner you hire (up to 3 shown) sweeps the hall.
- The main line outside the station carries overhead electrification: portal gantries across both tracks with cantilever masts in between. Platforms have concrete paving and the roads are asphalt.
- People face the way they walk (front, back, left or right), and some passengers use wheelchairs. Staff are on duty: RPF officers on patrol, cleaners, the Station Master on Platform 1, a TTE beside every stopped train, a porter and a platform vendor.
- Busy platforms fill with seated and waiting passengers; each island has indicator boards, bins, fire buckets, CCTV and trolleys.
- Along the line east of the station you'll see the signal cabin, traction substation, water tower and staff quarters; to the west a permanent-way gang works beside the track.
- Diesel locomotives leave exhaust smoke and the heritage steam loco puffs steam. At night trains run with headlight beams, and in the rain splashes show on the plaza and platform ends.
- Built forecourt areas get their own details: auto shelter, prepaid taxi booth and cycle rickshaws at the auto bay, food carts at the food plaza, two-wheelers in the parking, and a police jeep by the RPF post.
- Shops and facilities show their interiors edge to edge with a small name and level tag; the forecourt food plaza, cloak room and hoardings use paved, realistic layouts.
- Passengers play their walking animation only while they move; anyone queuing or waiting on a platform stands still.

## Settings and controls

Settings (O, or the gear) is a tabbed control centre:

- **Gameplay:** difficulty (Relaxed halves delay refunds and spaces incidents out; Realistic raises refunds by 60% and brings incidents sooner), pause when an incident needs a decision, pause when a train waits for a route, notifications (All, Important only, Off; everything is still written to the event log), incidents and season.
- **Operations:** service hours, passenger limit, shop hours.
- **Display:** style (Detailed or Schematic), weather, day and night, tooltips, text size; graphics quality (High, Balanced without smoke and rain splashes, Performance without platform crowds and furniture at standard resolution), minimap and a frame-rate overlay.
- **Audio:** music, sound effects, spoken announcements.
- **Controls:** edge panning and its speed, inverted wheel zoom, zoom sensitivity, and the full keyboard list.
- **Data:** save code export and import, reset.

Command palette: press Ctrl K (Cmd K on a Mac) and type, for example "platform 3", "timetable", "let in" or "depot", then Enter.

Keys: Space pause, 1 2 3 speed, W A S D move, + − zoom, F fit the whole line, T timetable, G signal box, Enter let in the train that has waited longest, I minimap, Z X C V B panel tabs, L board view, M / N music / sound, O settings, Esc close.

The minimap (bottom right) shows the whole line, the station, depot and every train: blue moving, amber at a platform, red waiting for a route. Click or drag it to move the view.

## Professional tools

- **Platform occupancy (P):** a graphical working timetable. Each platform is a row; each train is a bar from arrival to departure. Blue bars are on the platform or approaching, grey have departed, red hatching shows a train running late, and a red outline marks a conflict (two trains on one platform less than 2 minutes apart). Use Earlier / Now / Later and the 4, 12 and 24 h ranges; the footer shows today's utilisation of each platform.
- **Performance KPIs (K):** punctuality today and overall (departures within 5 minutes), average delay, departures run against scheduled, late departures, delay refunds paid, operating result, passenger satisfaction, passengers handled, throughput and automation, plus a table of today's worst delays.
- The top bar shows the station grade (NSG-6 to NSG-1) and passenger satisfaction. Milestones are written to the event log instead of popping up.

## Train Signal Register and terminology

- **Train Signal Register (R):** every passenger train that departs is recorded with its number, service, route, platform, scheduled and actual arrival, the time its signal was taken off (line clear), scheduled and actual departure, minutes late (RT = right time) and a cause code. Filter to late trains only. Below the table, today's delay minutes are broken down by cause.
- **Cause codes:** S&T failure (SNT), unusual occurrence (INC), crew not available (CREW), operating: signal not taken off in time (OPTG), traffic: route or platform occupied (TRAF), signal held (SIG), fog (FOG), late running of the incoming rake (LATE), commercial: extended dwell (PAX). The first one recorded, in that priority order, is the cause.
- **Terminology** (Settings → Gameplay): Standard, or Railway (IR), which uses Indian Railways terms such as take off signal, grant line clear, SM panel, right time and run-through.

## Route setting panel (main screen)

On a desktop the game opens on the route setting panel, a schematic of the station like a real signalling display. Press V (or the PANEL / MAP switch at the top) for the station view.

- **Track:** UP and DN mains, the platform loops for P1 and P4, the islands and the crossovers. A section lights **red** when a train occupies it and **white** when a route is set through it.
- **Signals:** H = home signal for each platform (on the main where trains arrive), S = starter at the platform exit, D = distant. Red, yellow and green show the real aspect.
- **Train describer:** every train's number is shown on the track where it is, red when more than 5 minutes late, flashing amber when it is waiting for you.
- **Controls:** click a home signal to set the route for the waiting train (or to put it to danger and clear it again); click a starter to dispatch the train standing at that platform; right-click a starter to hold the train.
- **Boards below:** route requests with SET ROUTE, each platform's status with DISPATCH and HOLD, and the next arrivals.

## Side panel

The panel keeps only railway operations: Station (rating, finances, platform extension, fare policy), Trains (dashboard, interlocking, auto platforming, platforms 2–4, depot, timetable, running map, signal box, fleet), Shops (station facilities and forecourt), Staff (train drivers, Station Master, RPF, cleaners) and Goals (station grade, scenarios, station log). Speed and multiplier upgrades, platform tickets, street kiosks, starter missions, relocation and the achievements list have been removed.

## Duty shifts

Press START DUTY at the top of the route setting panel to take an 8-hour shift. The strip shows time left, trains handled and right-time percentage; HAND OVER ends it early. At the end you get a shift report: assessment A–E, trains handled, right-time running, average delay, how quickly you set routes for waiting trains, passengers, operating result and delay minutes by cause, marked as signaller/regulation (operating, traffic) or external. Past shifts are listed in Goals → Duty.

## Main menu and first shift

The game opens on the main menu: Continue (with your station, grade, platforms and budget), New game, How to play, Settings and Credits. New game lets you choose any of the 10 stations (higher-income stations are harder to run) and a difficulty. A new game starts with a short guided first shift on the control screen: set a route for the first train, watch it run in and depart, find the Timetable and Management tabs, and start a duty shift. You can skip the guide at any time.
