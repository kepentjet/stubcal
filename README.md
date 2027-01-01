<p align="center">
  <img src="docs/banner.png" alt="Stubcal: add your physical tickets into Google Calendar" width="100%">
</p>

<p align="center">
  <img src="docs/badges/version.svg" alt="Version: 1.0">
  <img src="docs/badges/license.svg" alt="License: MIT">
  <img src="docs/badges/apps-script.svg" alt="Google Apps Script">
  <img src="docs/badges/gemini.svg" alt="Google Gemini">
</p>

Stubcal turns a photo of a paper train or movie ticket from Taiwan into a Google Calendar event. It runs in your own Google account, so you set up your own copy.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/steps-dark.png">
  <img src="docs/steps.png" alt="Four steps with screenshots: snap your tickets, Gemini reads it, you edit the details and add guests, and the event is saved to Google Calendar" width="100%">
</picture>

## Setup

You need a computer, a Google account, and about 10 minutes.

1. Open the [Stubcal template](https://script.google.com/home/projects/10CvMq6ouf2AjegZuo5na4xjADbjyKna6l8bglmmSER5-HrXLKn-2I6Vi) and click **Make a copy**.
2. Get a [Gemini API key](https://aistudio.google.com/apikey) and save it in your copy as the script property `GEMINI_API_KEY`.
3. Deploy your copy as a web app that only you can access.
4. Open the web app URL on your phone and add it to your Home Screen.

Start with one of these step-by-step setup documents:

- Set Stubcal up yourself: open [SETUP.md](SETUP.md).
- Let an AI walk you through: copy and paste [AGENTS.md](AGENTS.md) into your AI chat.

Notes on the Gemini API key:

- You need to be 18 or older to use the Gemini API.
- The current build uses free-tier models, and Google may use your ticket photos to improve its products.

## Use

Stubcal works best on a phone or tablet.

1. Tap **Scan ticket** to take a photo, or **Upload image** to use one you already have.<br><img src="docs/use/1.png" width="300" alt="Tap Scan ticket to take a photo, or Upload image to use one you already have.">

Then follow the steps for your ticket.

<details>
<summary><b>Movie ticket</b></summary>

2. Check that the title, date and time match your ticket.<br><img src="docs/use/movie-check.png" width="300" alt="Check that the title, date and time match your ticket.">

3. Tap how long the movie runs.<br><img src="docs/use/movie-runtime.png" width="300" alt="Tap how long the movie runs.">

4. To invite someone, type their name or email and tap them.<br><img src="docs/use/movie-guest.png" width="300" alt="To invite someone, type their name or email and tap them.">

5. Tap **Save**, which reads **Save and invite** once you've added a guest.<br><img src="docs/use/movie-save.png" width="300" alt="Tap Save, which reads Save and invite once you've added a guest.">

6. Tap **Open in Calendar** to see your event.<br><img src="docs/use/movie-open.png" width="300" alt="Tap Open in Calendar to see your event.">

</details>

<details>
<summary><b>HSR ticket</b></summary>

2. Check that the title, date and time match your ticket.<br><img src="docs/use/hsr-check.png" width="300" alt="Check that the title, date and time match your ticket.">

3. To invite someone, type their name or email and tap them.<br><img src="docs/use/hsr-guest.png" width="300" alt="To invite someone, type their name or email and tap them.">

4. Tap **Save**, which reads **Save and invite** once you've added a guest.<br><img src="docs/use/hsr-save.png" width="300" alt="Tap Save, which reads Save and invite once you've added a guest.">

5. Tap **Open in Calendar** to see your event.<br><img src="docs/use/hsr-open.png" width="300" alt="Tap Open in Calendar to see your event.">

</details>

<details>
<summary><b>TRA ticket</b></summary>

2. Check that the title, date and time match your ticket.<br><img src="docs/use/tra-check.png" width="300" alt="Check that the title, date and time match your ticket.">

3. To invite someone, type their name or email and tap them.<br><img src="docs/use/tra-guest.png" width="300" alt="To invite someone, type their name or email and tap them.">

4. Tap **Save**, which reads **Save and invite** once you've added a guest.<br><img src="docs/use/tra-save.png" width="300" alt="Tap Save, which reads Save and invite once you've added a guest.">

5. Tap **Open in Calendar** to see your event.<br><img src="docs/use/tra-open.png" width="300" alt="Tap Open in Calendar to see your event.">

</details>

## Multi-ticket handling

Scan several tickets in one photo (side by side, not overlapping) or upload up to 4 photos.

| | When | What happens |
| --- | --- | --- |
| <img src="docs/multi/merge.svg" width="40" alt=""> | Tickets are for the same trip or show | They become one event that lists every seat. |
| <img src="docs/multi/later.svg" width="40" alt=""> | Another seat is scanned later | It is added to the event already saved. |
| <img src="docs/multi/separate.svg" width="40" alt=""> | Tickets are for different trips or shows | Each gets its own event, edited one at a time. |

## Supported tickets

| Ticket | Event title | Event notes |
| --- | --- | --- |
| HSR (高鐵), reserved seats | `[HSR] Taipei > Chiayi` | `No. 825 \| Car 7, Seat 15D` |
| TRA (台鐵), reserved seats | `[TRA] Songshan > Hualien` | `Puyuma No. 228 \| Car 4, Seat 27` |
| VieShow (威秀), Showtime (秀泰), Ambassador (國賓), Miramar (美麗華), in89 (豪華) | `[Movie] Spirited Away` | `Studio 5 \| Seat F7` |

## Limitations

- Non-reserved train tickets aren't supported.
- VieShow is the only cinema with much testing. Check tickets from the others carefully.
- Check English movie titles, smaller TRA station names and cinema addresses, which may be off.
- All times are Taipei time.

## Contributing

New ticket types and test reports are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE). Stubcal is a personal project and isn't affiliated with Taiwan Railway, Taiwan High Speed Rail or any of these cinema chains. Their names are their own trademarks.
