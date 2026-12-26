# Kerala Lottery Data Analysis

**Live website:** https://aksharaswathi2609.github.io/lottery-analysis/#/home
**Repository:** https://github.com/aksharaswathi2609/lottery-analysis

A modern, **read-only** historical statistics dashboard for Kerala State Lottery data, built with plain **HTML, CSS, and JavaScript** — no framework, no build step.

> ⚠️ **Data integrity is the top priority.** This project ships with **clearly-labeled SAMPLE data** so every feature works out of the box. The sample numbers are **illustrative placeholders, not real lottery results.** Load verified data from authorized sources before relying on anything here, and the app never presents sample data as real.

> 🔴 **Current live-site status (checked 26 Dec 2026):** the URL above currently renders *this README* (GitHub Pages serves Jekyll's default page). The application files are **not deployed yet** — `/css/styles.css`, `/js/app.js`, `/js/data.js` and `/data/lottery-data.json` all return **404**. Follow [Deploying to GitHub Pages](#deploying-to-github-pages-aksharaswathi2609githubiolottery-analysis) below to make the dashboard actually go live.

---

## What it does

| Feature | Description |
|---|---|
| **Home dashboard** | Title, last data-update timestamp, total records, numbers monitored, date-range coverage, quick links. |
| **Number search** | Enter any 4-digit number `0000`–`9999`; see historical appearance frequency + the records behind it. Filter by company and draw date. Clear "no records" message when nothing is found. |
| **Complete database** | All 10,000 numbers in ascending order with appearance count + available records. Numbers with **zero** appearances are dimmed. Search, filter (all / has records / zero), and paginate (100/page). |
| **Company-wise dashboard** | A clickable card per lottery brand with coverage stats. |
| **Company details** | Draw records table, full `0000`–`9999` frequency list, count of numbers with zero appearances, and date range. |
| **Update system** | "Check for updates" fetches `data/lottery-data.json`, reloads if changed, shows last-updated time, and warns on failure / stale data. Runs automatically every 5 minutes. |
| **Design** | Dark navy + white, responsive (desktop & mobile), smooth hash-based navigation, **no editing controls** for visitors. |

Performance: the 10,000-number list is indexed once in memory and paginated, so the UI stays fast.

---

## Deploying to GitHub Pages (aksharaswathi2609.github.io/lottery-analysis)

The repository currently contains only the README, so Pages renders this page instead of the app. Fix it with either approach:

**Option 1 — deploy the full multi-file site (recommended):**
1. Copy the entire project into your repo — it **must** keep this structure:
   ```
   index.html
   css/styles.css
   js/app.js
   js/data.js
   data/lottery-data.json
   ```
2. Push to the branch you deploy from, then **GitHub repo → Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`** and Save.
3. Wait ~1 minute and reload `https://aksharaswathi2609.github.io/lottery-analysis/` — the dashboard should render.
4. If you see the README instead of the app, the app files are missing from the repo root — re-check step 1.

**Option 2 — single-file deploy (simplest, bulletproof):**
1. `git mv kerala-lottery-data-analysis.html index.html` (or just upload that one file as `index.html`).
2. Everything — CSS, JS, dataset — is inlined, so nothing else can go missing. Works immediately on Pages.
   *Trade-off:* "Check for updates" can't fetch `data/lottery-data.json` in this mode; it shows a "Bundled copy" notice instead.

**Option 1 needs a `.nojekyll` file** (included in this repo) or Jekyll may ignore files/folders starting with underscores and mangle others. If pages look odd on Pages, add an empty `.nojekyll` at the root.

### Other static hosts
Netlify / Vercel (zero config, `netlify.toml` and `vercel.json` included): drag-and-drop the folder or connect the repo. Any static web server works too.

### Keeping data fresh in production
The in-browser "Check for updates" only re-reads `data/lottery-data.json`. For **automated periodic retrieval** from an authorized source, run a small backend/cron that:
1. Pulls verified results from the authorized API/portal you are licensed to use.
2. Writes `data/raw-input.json`.
3. Runs `node scripts/fetch-data.js` to regenerate the store.

---

## Running it locally

**Option A — single self-contained file (works by double-clicking):**
`kerala-lottery-data-analysis.html` opens directly from disk (`file://`). Rebuild it after changes:
```bash
node scripts/build-single.js
```

**Option B — Node static server (needed for the multi-file site + JSON updates):**
```bash
node scripts/serve.js   # → http://localhost:8080
```

**Option C — Python:** `python3 -m http.server 8080`
**Option D — npx:** `npx serve .`

> **"I downloaded only the HTML and see a few lines of text"** → the page is a multi-file site; it needs `css/`, `js/`, `data/` alongside `index.html` over HTTP. Without them the browser shows only the raw shell. Use the single-file build or a local server — never copy individual files piecemeal.

---

## Loading REAL verified data

The app reads data from two places, in order:
1. `data/lottery-data.json` (fetched at runtime — the "live" store).
2. `js/data.js` (embedded fallback — always works, even offline).

To populate with **your own verified records**:

1. Collect results from an **authorized** source only, e.g.:
   - Directorate of Kerala State Lotteries — https://statelottery.kerala.gov.in/
   - Official results portal — https://www.lotteryagent.kerala.gov.in/result/public/
2. Create `data/raw-input.json` (see `scripts/fetch-data.js` header for the full spec):
   ```json
   {
     "meta": { "dataStatus": "verified", "disclaimer": "...", "sources": [{"name":"...","url":"..."}] },
     "companies": [
       {
         "id": "win-win", "name": "Win-Win", "frequency": "Weekly (Mondays)",
         "description": "...", "status": "verified",
         "draws": [
           { "date": "2024-01-01", "drawName": "Win-Win W-700",
             "winningNumbers": ["4521", "8830"], "reference": "https://...", "status": "verified" }
         ]
       }
     ]
   }
   ```
3. Run the ingestion script — it **validates** every number, normalizes to 4 digits, stamps `lastUpdated`, and writes both `data/lottery-data.json` and `js/data.js`:
   ```bash
   node scripts/fetch-data.js
   ```
4. Reload the site. The sample-data banner disappears once `dataStatus` is `verified`/`partial`.

> The pipeline **never scrapes or invents numbers.** If `data/raw-input.json` is missing, the script stops with a clear error. You remain responsible for the legality and accuracy of whatever you load.

---

## Project structure
```
.
├── index.html              # App shell + nav
├── css/styles.css          # Dark navy theme, responsive
├── js/
│   ├── data.js             # Embedded data store (fallback) — SAMPLE
│   └── app.js              # Router, search, database, companies, update system
├── data/
│   └── lottery-data.json   # Live data store (what the app fetches)
├── scripts/
│   ├── serve.js            # Local static server
│   ├── build-single.js     # Bundles everything into one file
│   └── fetch-data.js       # Verified-data ingestion (validates + writes)
├── kerala-lottery-data-analysis.html   # Single-file build — opens offline via file://
├── netlify.toml
├── vercel.json
└── .nojekyll               # Tells GitHub Pages to skip Jekyll processing
```

---

## Legal & responsible-use notes
- This is a **statistics / reference tool**, not a lottery operator.
- It does **not** sell tickets, accept bets, predict winning numbers, or imply any number is "due."
- Past draws do **not** influence future outcomes; frequency counts are descriptive only.
- Always verify against the official Kerala State Lotteries Department publications before acting on any number.

*"Lottery” results referenced for analysis are illustrative samples included for demonstration. The site makes no claim about real draws unless explicitly marked verified against official sources.*
