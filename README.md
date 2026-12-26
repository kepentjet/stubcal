<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
  <img src="docs/logo.svg" alt="Stubcal" height="72">
</picture>

A ticket-to-calendar web app for physical Taiwanese tickets, built on Google Apps Script.

Photograph your paper ticket, check the details, and save it to Google Calendar. Stubcal currently supports HSR (高鐵) and TRA (台鐵) train tickets, and cinema tickets from VieShow (威秀), Showtime (秀泰), Ambassador (國賓), Miramar (美麗華) and in89 (豪華).

Traveling with someone? Stubcal reads several tickets at once, from one photo or up to 4. Tickets that differ only by seat become one event that lists every seat. Different trips or screenings are checked one after another, with one summary at the end.

Stubcal is a private tool that you set up yourself. It runs in your own Google account with your own Gemini API key.

| Scan | Check | Saved | Several at once |
| :---: | :---: | :---: | :---: |
| <img src="docs/home.png" width="200" alt="Home screen with Scan ticket and Upload image buttons and the supported tickets"> | <img src="docs/review.png" width="200" alt="Event editor filled in from a TRA ticket"> | <img src="docs/saved.png" width="200" alt="Confirmation that the event was added"> | <img src="docs/multi.png" width="200" alt="Summary of two train tickets saved together, two seats each"> |

The screenshots use sample data.

```mermaid
flowchart LR
  A[Paper ticket] --> B[One or more photos] --> C[Gemini reads it] --> D[You check it] --> E[Google Calendar]
```

## Limitations

- Does not support non-reserved tickets.
- Of the cinemas, only VieShow has had much testing. Check tickets from Showtime, Ambassador, Miramar and in89 carefully.

## Get started

- [SETUP.md](SETUP.md) has the step-by-step instructions.
- [AGENTS.md](AGENTS.md) is for an AI assistant helping you set it up.
- [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add a new kind of ticket.

## License

[MIT](LICENSE). Change your own copy however you like.

Stubcal is a personal project and isn't affiliated with Taiwan Railway, Taiwan High Speed Rail or any of these cinema chains. Their names are their own trademarks.
