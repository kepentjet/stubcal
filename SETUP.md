# Setting up Stubcal

## Introduction

Setup takes about 10 minutes on a computer. You need:

- A Google account
- A Gemini API key (you'll get one in step 2)
- To be 18 or older, which the Gemini API requires

### Permissions

| Permission | Why |
| --- | --- |
| Calendar | Create the event, check for duplicates, undo |
| Connect to an external service | Gemini, the VieShow website, Wikipedia |
| Contacts and other contacts (read only) | Suggest guests as you type |

### Privacy

Your ticket photo is sent to Google's Gemini API to be read. On the free tier, Google may use what you send to improve its products, and human reviewers may see it. See the [Gemini API terms](https://ai.google.dev/gemini-api/terms). Turn on billing if that matters to you.

## Setup

### 1. Copy the project

1. Open the [Stubcal template](https://script.google.com/home/projects/10CvMq6ouf2AjegZuo5na4xjADbjyKna6l8bglmmSER5-HrXLKn-2I6Vi) while signed in to your Google account.
2. On the **Overview** page, click **Make a copy** (the two-pages icon).
3. In your copy, click the title and rename it **Stubcal**.

### 2. Add your Gemini key

1. Go to [aistudio.google.com/apikey](https://aistudio.google.com/apikey) and create an API key.
2. In Apps Script, open **Project Settings** and scroll to **Script properties**.
3. Click **Add script property**. Name it `GEMINI_API_KEY`, paste your key as the value, and save.

Keep the key there. Don't paste it into the code or commit it to GitHub.

### 3. Deploy

1. Click **Deploy** > **New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as** to **Me** and **Who has access** to **Only myself**.
4. Click **Deploy**, then **Authorize access**.
5. Google will warn that the app isn't verified. That's because it's your own unpublished script. Click **Advanced** > **Go to Stubcal (unsafe)**.
6. Allow all the permissions, then copy the **Web app URL** (it ends in `/exec`).

### 4. Put it on your phone

Save the URL once so you don't have to keep a tab open or copy the link again. On your phone, stay signed in to the same Google account.

**iPhone, with the Stubcal icon**

1. Save [docs/icon.png](docs/icon.png) to your Photos.
2. In the **Shortcuts** app, tap **+**, add the **Open URLs** action and paste your web app URL.
3. Name the shortcut **Stubcal**.
4. Open the shortcut's menu and choose **Add to Home Screen**. Tap the icon next to the name, pick the photo from step 1, then tap **Add**.

To open it without finding the icon, you can also assign the shortcut to **Back Tap** (Settings > Accessibility > Touch) or to the **Action button**, on iPhones that have them.

**Android**

Open the URL in Chrome, tap **⋮**, then **Add to Home screen**.

**Computer**

Bookmark the URL, or create a shortcut from Chrome's menu.

## Updating

Your copy doesn't update by itself. Paste the new `Code.gs`, `Index.html` and `appsscript.json` from this repository into it (to see `appsscript.json`, open **Project Settings** and tick **Show "appsscript.json" manifest file in editor**), save, then **Deploy** > **Manage deployments** > pencil icon > **Version: New version** > **Deploy**. The URL stays the same. **New deployment** would give you a new URL.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| "Add GEMINI_API_KEY..." | The script property is missing or misspelled (step 2). |
| "Gemini is busy or out of quota" | Wait a minute and try again. |
| Google says it can't open the file | Your browser is probably using a different Google account. Sign in to only the one that owns the script, or use a private window. |
| Changes don't show up | Deploy a new version (see Updating). |
| "Couldn't load contacts" | Redeploy and allow the contacts permissions. You can still type emails. |

## Using an AI agent

If you'd like an AI assistant to walk you through setup, point it at [AGENTS.md](AGENTS.md).
