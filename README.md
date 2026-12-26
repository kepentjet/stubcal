<p align="center">
  <img src="docs/banner.png" alt="Stubcal: add your physical tickets into Google Calendar" width="100%">
</p>

<p align="center">
  <img src="docs/badges/version.svg" alt="Version: 1.0">
  <img src="docs/badges/license.svg" alt="License: MIT">
  <img src="docs/badges/apps-script.svg" alt="Google Apps Script">
  <img src="docs/badges/gemini.svg" alt="Google Gemini">
</p>

## Introduction

Stubcal turns your paper tickets into Google Calendar events. Take a photo, check the details, and save.

**You set it up yourself.** It's a private tool that runs in your own Google account, with your own Gemini API key. [SETUP.md](SETUP.md) takes about 10 minutes.

### Supported tickets

| Type | Event title format | Notes format |
| --- | --- | --- |
| HSR (高鐵), reserved seats | `[HSR] From > To`<br>e.g. `[HSR] Taipei > Chiayi` | `No. [Train] \| Car [Car], Seat [Seat]`<br>e.g. `No. 825 \| Car 7, Seat 15D` |
| TRA (台鐵), reserved seats | `[TRA] From > To`<br>e.g. `[TRA] Songshan > Hualien` | `[Train name] No. [Train] \| Car [Car], Seat [Seat]`<br>e.g. `Puyuma No. 228 \| Car 4, Seat 27` |
| Movies: VieShow (威秀), Showtime (秀泰), Ambassador (國賓), Miramar (美麗華), in89 (豪華) | `[Movie] English title`<br>e.g. `[Movie] Spirited Away` | `Studio [Hall] \| Seat [Row][Number]`<br>e.g. `Studio 5 \| Seat F7` |

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/steps-dark.png">
  <img src="docs/steps.png" alt="Four steps with screenshots: snap your tickets, Gemini reads it, you edit the details and add guests, and the event is saved to Google Calendar" width="100%">
</picture>

The screenshots use sample data.

### How to use Stubcal

1. Tap **Scan ticket** to use your camera, or **Upload image** to pick a photo. On a computer, you can also drag or paste one.
2. Check the details. A yellow box shows anything you need to fix. You can also change the color, location, reminders and guests.
3. For a movie, pick how long it runs, so the event gets an end time.
4. Tap **Save**.
5. Have more than one ticket? Put them all in one photo, or upload up to 4 photos. Two seats on the same train or show go into one event.
   - In one photo, lay the tickets side by side without overlapping.
   - Different trips or shows are edited one at a time, and you see them all at the end.
   - Tap **X** to skip a ticket.
   - Each event is saved as soon as you tap **Save**.
   - If you scan the second seat later, it's added to the event you already have.

## Limitations

- Non-reserved train tickets aren't supported.
- Of the cinemas, only VieShow has had much testing. Check tickets from the others carefully.
- You pick the runtime for every movie.
- English movie titles come from VieShow and Wikipedia, so check them.
- Some cinema addresses haven't been compared with Google Maps.
- Smaller TRA station names may be spelled differently.
- All times are Taipei time.

## Get started

- [SETUP.md](SETUP.md) has the step-by-step instructions.
- [AGENTS.md](AGENTS.md) is for an AI assistant helping you set it up.
- [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add a new kind of ticket.

## License

[MIT](LICENSE). Change your own copy however you like.

Stubcal is a personal project and isn't affiliated with Taiwan Railway, Taiwan High Speed Rail or any of these cinema chains. Their names are their own trademarks.
