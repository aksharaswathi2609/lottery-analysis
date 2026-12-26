# Kerala Lottery Data Analysis

A modern, **read-only** historical statistics dashboard for Kerala State Lottery data, built with plain **HTML, CSS, and JavaScript** — no framework, no build step.

Website

    Live website: https://aksharaswathi2609.github.io/lottery-analysis/

    The live website is hosted with GitHub Pages. The local URL works after starting the downloaded project with the command shown below.
> ⚠️ **Data integrity is the top priority.** This repository ships with **clearly-labeled SAMPLE data** so every feature works out of the box. The sample numbers are **illustrative placeholders, not real lottery results.** Load verified data from authorized sources before relying on anything here, and the app will never present sample data as real.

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

## "I downloaded the HTML and only see a few lines of text"

This is expected **if you downloaded only `index.html`**. The app is a multi-file site — the page itself just references the real pieces:

- `css/styles.css` → **all** visual styling
- `js/data.js` → the embedded dataset
- `js/app.js` → the **entire interactive application** (router, search, database, companies, update system)

Without those files the browser has nothing to style or run, so it shows only the raw static shell: the title bar, the nav links, the disclaimer and the footer — no dashboard, no styling, no search.

**Two ways to open it properly:**

1. **Single self-contained file (easiest):** open **`kerala-lottery-data-analysis.html`** — CSS + JS + data are all inlined, so it works double-clicked from disk (`file://`) with no server. Keep it as your "download me" copy. Rebuild it after any change:
   ```bash
   node scripts/build-single.js
   ```
   *Note:* in this bundled mode the app honestly reports "Bundled copy" in the status bar, and **"Check for updates" cannot fetch live data** — it just tells you to use the hosted site. Everything else works fully offline.

2. **Serve the whole folder over HTTP:** the proper multi-file site needs a web server (browsers block `fetch` of the JSON from `file://`):
   ```bash
   node scripts/serve.js   # → http://localhost:8080
   ```
   Or deploy the folder publicly (see below).

Never fix this by copying paths — always keep `index.html`, `css/`, `js/`, and `data/` together, or use the single-file build.

---

## Running it locally

**Option A — single self-contained file (works by double-clicking):**
`kerala-lottery-data-analysis.html` has CSS + JS + the bundled dataset inlined, so it opens directly from disk (`file://`) with no server. Why the plain `index.html` download looks broken is explained in the previous section. Rebuild it after any change:
```bash
node scripts/build-single.js
```

**Option B — Node static server (needed for the multi-file site + JSON updates):**
```bash
node scripts/serve.js
# open http://localhost:8080
```

**Option C — Python:**
```bash
python3 -m http.server 8080
# open http://localhost:8080
```

**Option D — npx:**
```bash
npx serve .
```

---

## Loading REAL verified data

The app reads data from two places, in order:
1. `data/lottery-data.json` (fetched at runtime — the "live" store).
2. `js/data.js` (embedded fallback — always works, even offline / `file://`).

To populate with **your own verified records**:

1. Collect results from an **authorized** source only, e.g.:
   - Directorate of Kerala State Lotteries — https://statelottery.kerala.gov.in/
   - Official results portal — https://www.lotteryagent.kerala.gov.in/result/public/
2. Create `data/raw-input.json` using this schema (see `scripts/fetch-data.js` header for the full spec):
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
4. Reload the site. The status banner disappears once `dataStatus` is `verified`/`partial`.

> The pipeline **never scrapes or invents numbers.** If `data/raw-input.json` is missing, the script stops with a clear error. You remain fully responsible for the legality and accuracy of whatever you load.

---

## Deploying as a public website

It's a static site — deploy the whole folder to any static host.

**Netlify / Vercel (zero config):** drag-and-drop the folder, or connect the Git repo. `netlify.toml` and `vercel.json` are included.

**GitHub Pages:**
```bash
git init && git add -A && git commit -m "Kerala lottery dashboard"
# push to GitHub, then enable Pages on the branch (root).
```

**Any web server:** copy the folder to your web root; it works from the domain root.

### Keeping data fresh in production
The in-browser "Check for updates" only re-reads `data/lottery-data.json`. For **automated periodic retrieval** from an authorized source, run a small backend/cron that:
1. Pulls verified results from the authorized API/portal you are licensed to use.
2. Writes `data/raw-input.json`.
3. Runs `node scripts/fetch-data.js` to regenerate the store.

(For very large datasets, swap the JSON store for SQLite/Postgres and have a thin API serve the same shape — the front-end only needs `meta` + `companies[].draws[].winningNumbers`.)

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
│   ├── build-single.js     # Bundles everything into one file (below)
│   └── fetch-data.js       # Verified-data ingestion (validates + writes)
├── kerala-lottery-data-analysis.html   # Single-file build — opens offline via file://
├── netlify.toml
└── vercel.json
```

---

## Legal & responsible-use notes
- This is a **statistics / reference tool**, not a lottery operator.
- It does **not** sell tickets, accept bets, predict winning numbers, or imply any number is "due."
- Past draws do **not** influence future outcomes; frequency counts are descriptive only.
- Always verify against the official Kerala State Lotteries Department publications before acting on any number.
