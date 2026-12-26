# Setting up Stubcal

This takes about 10 minutes on a computer. See the [README](README.md) for what Stubcal does.

> [!NOTE]
> Does not support non-reserved tickets.

## What it reads

| Ticket | Event title | Notes |
| --- | --- | --- |
| TRA (台鐵), reserved | `[TRA] Songshan > Hualien` | `Puyuma No. 228 \| Car 4, Seat 27` |
| HSR (高鐵), reserved | `[HSR] Taipei > Chiayi` | `No. 825 \| Car 7, Seat 15D` |
| Cinema (see below) | `[Movie] Spirited Away` | `Studio 5 \| Seat F7` |

Cinema tickets: VieShow (威秀), Showtime (秀泰), Ambassador (國賓), Miramar (美麗華) and in89 (豪華). Stubcal has only been built around VieShow so far among these, so check the first ticket from the others carefully. A numbered seat row is written as `Row 10, Seat 5`.

You can also edit the color, location, reminders and guests before saving.

## Before you start

- A Google account
- A Gemini API key (you'll get one in step 3)
- A computer for setup, about 10 minutes
- You must be 18 or older to use the Gemini API

## Setup

### 1. Create the project

1. Go to [script.google.com](https://script.google.com) and click **New project**.
2. Click "Untitled project" at the top and rename it **Stubcal**.
3. Open **Project Settings** (gear icon) and tick **Show "appsscript.json" manifest file in editor**.

### 2. Add the three files

Go back to **Editor** (`< >` icon). For each file, copy its full contents from this repository and replace whatever is there.

| File in this repo | In Apps Script |
| --- | --- |
| `Code.gs` | `Code.gs` (already exists) |
| `appsscript.json` | `appsscript.json` (visible after step 1) |
| `Index.html` | Click **+** > **HTML** and name it exactly `Index` |

Click **Save** (disk icon).

### 3. Add your Gemini key

1. Go to [aistudio.google.com/apikey](https://aistudio.google.com/apikey) and create an API key.
2. In Apps Script, open **Project Settings** and scroll to **Script properties**.
3. Click **Add script property**. Name it `GEMINI_API_KEY`, paste your key as the value, and save.

Keep the key there. Don't paste it into the code or commit it to GitHub.

### 4. Deploy

1. Click **Deploy** > **New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as** to **Me** and **Who has access** to **Only myself**.
4. Click **Deploy**, then **Authorize access**.
5. Google will warn that the app isn't verified. That's because it's your own unpublished script. Click **Advanced** > **Go to Stubcal (unsafe)**.
6. Allow all the permissions, then copy the **Web app URL** (it ends in `/exec`).

### 5. Put it on your phone

Open the URL on your phone, signed in to the same Google account. Then use **Add to Home Screen** from the browser's share menu (iPhone) or ⋮ menu (Android).

## Using it

<img src="docs/home.png" width="260" alt="Home screen with Scan ticket and Upload image buttons and the supported tickets">

1. Tap **Scan ticket** to use the camera, or **Upload image** for a saved photo. On a computer you can also drag or paste an image.
2. Check the event. A yellow box points out anything that needs attention.

   For several tickets, lay them side by side without overlapping, or upload up to 4 photos at once. Tickets that differ only by seat become one event with every seat in the notes. Other tickets are reviewed one after another, followed by one summary of everything saved. The X skips a ticket, and each event is saved as soon as you tap Save. Saving a second seat for an event already in your calendar adds it to that event's notes.

   <img src="docs/multi.png" width="240" alt="Summary of two train tickets saved together, two seats each">

3. For movies with no listed runtime, pick one so the event gets an end time.
4. Tap **Save**.

| Train ticket | Movie ticket without a runtime | After saving |
| :---: | :---: | :---: |
| <img src="docs/review-hsr.png" width="240" alt="Event editor for an HSR ticket"> | <img src="docs/movie.png" width="240" alt="Event editor with a warning and runtime choices"> | <img src="docs/saved.png" width="240" alt="Confirmation that the event was added"> |

The screenshots use sample data.

## Permissions

| Permission | Why |
| --- | --- |
| Calendar | Create the event, check for duplicates, undo |
| Connect to an external service | Gemini, the VieShow website, Wikipedia |
| Contacts and other contacts (read only) | Suggest guests as you type |

## Privacy

Your ticket photo is sent to Google's Gemini API to be read. On the free tier, Google may use what you send to improve its products, and human reviewers may see it. See the [Gemini API terms](https://ai.google.dev/gemini-api/terms). Turn on billing if that matters to you.

## Limitations

- Does not support non-reserved tickets.
- English addresses are saved for branches of the five cinema chains in `CINEMAS` in `Code.gs`. They were not all compared with Google Maps. For a missing or wrong one, edit the location or the list.
- Smaller TRA stations are spelled however Gemini reads them.
- English movie titles and runtimes depend on the VieShow site and Wikipedia for every chain, so check them.
- Times are Taipei time.

## Updating

Paste in the new files, save, then **Deploy** > **Manage deployments** > pencil icon > **Version: New version** > **Deploy**. The URL stays the same. **New deployment** would give you a new URL.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| "Add GEMINI_API_KEY..." | The script property is missing or misspelled (step 3). |
| "Gemini is busy or out of quota" | Wait a minute and try again. |
| Google says it can't open the file | Your browser is probably using a different Google account. Sign in to only the one that owns the script, or use a private window. |
| Changes don't show up | Deploy a new version (see Updating). |
| "Couldn't load contacts" | Redeploy and allow the contacts permissions. You can still type emails. |

## Using an AI agent

If you'd like an AI assistant to walk you through setup, point it at [AGENTS.md](AGENTS.md).
