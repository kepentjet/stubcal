# Setup instructions for AI agents

You are helping a person set up Stubcal, a ticket-to-calendar web app for physical Taiwanese tickets built on Google Apps Script, in their own Google account. It reads a photo of a paper ticket and creates a Google Calendar event. It currently supports HSR and TRA tickets, and VieShow, Showtime, Ambassador, Miramar and in89 cinema tickets. `SETUP.md` has the same setup for humans. Stubcal does not support non-reserved tickets.

## Rules

- Never ask the person to paste their Gemini API key, password or verification code into the chat. They enter the key directly into Script properties.
- The person does these themselves: signing in to Google, creating the API key, approving permissions and the unverified app warning.
- Keep **Execute as: Me** and **Who has access: Only myself**. With wider access, other people could use the owner's calendar, contacts and Gemini quota.
- Don't change the OAuth scopes in `appsscript.json` unless the person asks.
- Never write the key into a file or commit it.
- Give one step at a time and confirm it worked before the next.

## Files

| File | Role |
| --- | --- |
| `Code.gs` | Server: reads the ticket with Gemini, looks up films, creates the event |
| `Index.html` | The web page. Must be named `Index` in Apps Script |
| `appsscript.json` | Time zone, scopes, People API service, web app settings |

## Before you start

Ask:

1. Do you have a computer for setup? (The phone is only needed for use.)
2. Are you 18 or older? (The Gemini API requires it.)
3. Are you fine with ticket photos going to Google's Gemini API? On the free tier they may be used to improve Google's products and seen by reviewers.

## Path A: browser editor (default)

| Step | Action | Check |
| --- | --- | --- |
| 1 | New project at script.google.com, named Stubcal | Editor shows `Code.gs` |
| 2 | Project Settings: show the `appsscript.json` manifest | The file appears in the editor |
| 3 | Replace `Code.gs` and `appsscript.json`; add an HTML file named `Index` and paste `Index.html`; save | Three files, no save errors |
| 4 | Person creates a key at aistudio.google.com/apikey and adds script property `GEMINI_API_KEY` | Property name matches exactly |
| 5 | Deploy > New deployment > Web app, Me, Only myself; person authorizes all permissions | A URL ending in `/exec` |
| 6 | Person adds the URL to their phone's Home Screen (see step 5 of `SETUP.md`) | Page shows "Scan ticket" |
| 7 | Person scans a real reserved ticket and reviews the event before saving | Event appears in Google Calendar |

If you can control a browser, you may do steps 1 to 3 with the person's permission. Ask before deploying.

## Path B: clasp (if the person is comfortable with a terminal)

Needs Node.js 22 or later and a clone of this repository.

1. The person turns on the Apps Script API at https://script.google.com/home/usersettings
2. `npm install -g @google/clasp`
3. `clasp login` (the person signs in)
4. In the repo folder: `clasp create-script --type standalone --title Stubcal`
5. Check `git status`. If `appsscript.json` was overwritten, restore it with `git checkout appsscript.json`.
6. `clasp push -f` (`-f` overwrites the remote manifest)
7. Continue from step 4 of Path A in the browser.

`.clasp.json` identifies the person's own project. Don't commit it.

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| `Add GEMINI_API_KEY under Project Settings > Script properties.` | Property missing or misspelled |
| `Gemini is busy or out of quota` | Rate limit; wait and retry, or check the quota in AI Studio |
| `Gemini 400` or `404` | Read the message. Usually a bad key, or the `MODEL` constant in `Code.gs` is no longer offered |
| `People is not defined` or contacts fail | `appsscript.json` wasn't replaced, or the permissions weren't granted |
| Page unchanged after editing code | Manage deployments > pencil > New version |
| "Unable to open the file" | Several Google accounts signed in; use a private window with the owner account |
| Movie title left in Chinese | No match on VieShow or Wikipedia; the person types it in the editor |

## Done when

The person has scanned one ticket and the event in Google Calendar has the right title, time, location and notes.
