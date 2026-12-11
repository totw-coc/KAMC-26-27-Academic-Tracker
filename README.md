# KAMC EM Study Tracker 2026/27

A static, offline-friendly study tracker for the KAMC Emergency Medicine Residency academic activity objectives (2026/2027).
Overview page, quiz countdowns, 12 topic blocks (all lectures), per-topic status (Not started, Studying, Reviewed), search and filters.

No build step, no Node.js, no API keys, no paid hosting.

## Publish free on GitHub Pages
1. Create a new GitHub repository and upload all files in this folder (keep `.nojekyll`).
2. Go to **Settings > Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, then Save.
3. Your tracker goes live at `https://<your-username>.github.io/<repo-name>/`.

You can also just double-click `index.html` to run it locally.

## Your progress and backups
Progress lives in your browser's localStorage (private to you, per device and per browser).
- **Export progress** downloads a `.json` backup. A banner reminds you if your last export is over 14 days old.
- **Import** restores that file on any device or browser.
- Clearing site data erases progress, so export first.

## Customising
- `data.js`: quiz dates, blocks, topics, levels. Keep topic order stable once you start tracking.
- `style.css`: colour tokens at the top (taken from the KAMC logo: teal-navy, forest green, crescent gold, sky, lilac).
