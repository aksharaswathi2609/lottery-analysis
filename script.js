/* ===========================================================
   Kerala Lottery Data Analysis — Dark navy + white theme
   =========================================================== */
:root {
  --navy-900: #060d20;
  --navy-850: #08122b;
  --navy-800: #0a1733;
  --navy-700: #0e1f47;
  --navy-600: #142a5c;
  --line: #233665;
  --line-soft: #1a2c57;
  --text: #eef2fb;
  --muted: #9fb0d6;
  --muted-2: #6f82ad;
  --gold: #f5b301;
  --gold-soft: #ffd766;
  --green: #28c08a;
  --amber: #f5a623;
  --blue: #4aa3ff;
  --red: #ef5b6b;
  --radius: 14px;
  --shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  --font: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
}

* { box-sizing: border-box; }

html, body { margin: 0; padding: 0; }

body {
  font-family: var(--font);
  color: var(--text);
  background:
    radial-gradient(1200px 600px at 80% -10%, rgba(74, 163, 255, 0.10), transparent 60%),
    radial-gradient(1000px 500px at -10% 10%, rgba(245, 179, 1, 0.08), transparent 55%),
    linear-gradient(180deg, var(--navy-900), var(--navy-850));
  background-attachment: fixed;
  min-height: 100vh;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}

a { color: var(--blue); text-decoration: none; }
a:hover { text-decoration: underline; }

/* ---------------- Status banner ---------------- */
.status-banner {
  padding: 11px 18px;
  font-size: 14px;
  text-align: center;
  border-bottom: 1px solid transparent;
}
.status-banner a { color: #fff; text-decoration: underline; }
.status-banner.alert {
  background: linear-gradient(90deg, rgba(245, 166, 35, 0.20), rgba(239, 91, 107, 0.18));
  border-bottom-color: rgba(245, 166, 35, 0.5);
  color: #ffe8bf;
}
.status-banner.warn {
  background: rgba(74, 163, 255, 0.14);
  border-bottom-color: rgba(74, 163, 255, 0.4);
  color: #d6ecff;
}

/* ---------------- Top bar ---------------- */
.topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 12px 22px;
  background: rgba(8, 18, 43, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--line-soft);
}
.brand { display: flex; align-items: center; gap: 12px; color: var(--text); }
.brand:hover { text-decoration: none; }
.brand-mark {
  width: 42px; height: 42px;
  display: grid; place-items: center;
  font-weight: 800; letter-spacing: 0.5px;
  color: #1a1300;
  background: linear-gradient(135deg, var(--gold-soft), var(--gold));
  border-radius: 11px;
  box-shadow: 0 6px 18px rgba(245, 179, 1, 0.35);
}
.brand-text { display: flex; flex-direction: column; line-height: 1.15; }
.brand-title { font-weight: 800; font-size: 15px; letter-spacing: 0.4px; }
.brand-sub { font-size: 11.5px; color: var(--muted-2); }

.mainnav { margin-left: auto; display: flex; align-items: center; gap: 6px; }
.mainnav a {
  color: var(--muted);
  padding: 9px 14px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 14px;
}
.mainnav a:hover { color: var(--text); background: rgba(255, 255, 255, 0.05); text-decoration: none; }
.mainnav a.active { color: #1a1300; background: linear-gradient(135deg, var(--gold-soft), var(--gold)); }

.update-btn {
  margin-left: 8px;
  background: rgba(74, 163, 255, 0.12);
  color: var(--blue);
  border: 1px solid rgba(74, 163, 255, 0.4);
  padding: 9px 13px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  font-family: var(--font);
}
.update-btn:hover { background: rgba(74, 163, 255, 0.22); }

.nav-toggle {
  display: none;
  margin-left: auto;
  background: transparent;
  border: 1px solid var(--line);
  color: var(--text);
  font-size: 20px;
  border-radius: 10px;
  padding: 6px 12px;
  cursor: pointer;
}

/* ---------------- Update status line ---------------- */
.update-status {
  font-size: 12.5px;
  color: var(--muted-2);
  padding: 6px 22px;
  border-bottom: 1px solid var(--line-soft);
  background: rgba(0, 0, 0, 0.15);
}
.update-status.ok { color: #9fe6c9; }
.update-status.err { color: #ffc2c9; }
.update-status .stale { color: var(--amber); font-weight: 600; }

/* ---------------- Layout ---------------- */
.app { max-width: 1180px; margin: 0 auto; padding: 26px 22px 60px; }
.panel {
  background: linear-gradient(180deg, rgba(14, 31, 71, 0.85), rgba(10, 23, 51, 0.85));
  border: 1px solid var(--line-soft);
  border-radius: var(--radius);
  padding: 22px 24px;
  box-shadow: var(--shadow);
  margin-bottom: 22px;
}
.panel h2 { margin: 0 0 6px; font-size: 21px; letter-spacing: 0.2px; }
.panel h3 { margin: 22px 0 8px; font-size: 16px; color: var(--gold-soft); }
.muted { color: var(--muted); font-size: 14px; }
.copy { color: var(--muted-2); font-size: 12.5px; }

/* ---------------- Hero ---------------- */
.hero { margin-bottom: 22px; }
.hero h1 {
  font-size: clamp(26px, 4.5vw, 40px);
  font-weight: 800;
  margin: 0 0 8px;
  letter-spacing: 0.5px;
  background: linear-gradient(90deg, #fff, var(--gold-soft));
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hero-sub { color: var(--muted); margin: 0 0 14px; font-size: 15px; }
.meta-row { display: flex; flex-wrap: wrap; gap: 10px; }
.meta-chip {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--line-soft);
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 13px;
  color: var(--muted);
}
.meta-chip strong { color: var(--text); }

/* ---------------- Stat cards ---------------- */
.stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 22px; }
.stat-card {
  background: linear-gradient(180deg, rgba(20, 42, 92, 0.7), rgba(10, 23, 51, 0.7));
  border: 1px solid var(--line-soft);
  border-radius: var(--radius);
  padding: 18px;
  text-align: center;
}
.stat-value { font-size: 28px; font-weight: 800; color: var(--gold-soft); font-family: var(--mono); }
.stat-value.small { font-size: 16px; line-height: 1.25; }
.stat-label { font-size: 12.5px; color: var(--muted); margin-top: 6px; }
.small-grid { grid-template-columns: repeat(4, 1fr); }

/* ---------------- Quick links ---------------- */
.quick-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 22px; }
.quick-card {
  display: flex; gap: 14px; align-items: center;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--line-soft);
  border-radius: var(--radius);
  padding: 16px 18px;
  color: var(--text);
}
.quick-card:hover { border-color: var(--gold); text-decoration: none; transform: translateY(-2px); transition: 0.15s; }
.qc-icon { font-size: 26px; }
.quick-card h3 { margin: 0 0 2px; font-size: 15px; color: var(--gold-soft); }
.quick-card p { margin: 0; font-size: 13px; color: var(--muted); }

/* ---------------- Pills ---------------- */
.pill { display: inline-block; padding: 3px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 700; letter-spacing: 0.3px; }
.pill-verified { background: rgba(40, 192, 138, 0.16); color: #6ff0c0; border: 1px solid rgba(40, 192, 138, 0.4); }
.pill-sample { background: rgba(245, 166, 35, 0.16); color: #ffcf85; border: 1px solid rgba(245, 166, 35, 0.4); }
.pill-partial { background: rgba(74, 163, 255, 0.16); color: #9ccdff; border: 1px solid rgba(74, 163, 255, 0.4); }
.pill-unavailable { background: rgba(159, 130, 173, 0.16); color: #c9b8d6; border: 1px solid rgba(159, 130, 173, 0.4); }

/* ---------------- Search ---------------- */
.search-bar { display: flex; gap: 10px; margin: 14px 0; }
.search-input {
  flex: 1;
  max-width: 320px;
  font-family: var(--mono);
  font-size: 22px;
  letter-spacing: 4px;
  text-align: center;
  padding: 12px 14px;
  background: var(--navy-900);
  border: 1px solid var(--line);
  border-radius: 12px;
  color: var(--text);
}
.search-input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(245, 179, 1, 0.18); }

.btn {
  border: none; cursor: pointer; font-family: var(--font); font-weight: 700;
  padding: 11px 18px; border-radius: 11px; font-size: 14px;
}
.btn.primary { background: linear-gradient(135deg, var(--gold-soft), var(--gold)); color: #1a1300; }
.btn.primary:hover { filter: brightness(1.05); }
.btn.ghost { background: transparent; color: var(--muted); border: 1px solid var(--line); }
.btn.ghost:hover { color: var(--text); border-color: var(--gold); }
.btn.back { display: inline-block; margin-bottom: 14px; }

.filters { display: flex; flex-wrap: wrap; gap: 14px; align-items: end; margin: 14px 0; }
.filters label { display: flex; flex-direction: column; gap: 5px; font-size: 12.5px; color: var(--muted); }
select, .filters input {
  background: var(--navy-900); color: var(--text);
  border: 1px solid var(--line); border-radius: 10px;
  padding: 9px 11px; font-size: 14px; font-family: var(--font); min-width: 150px;
}
.filters input { min-width: 170px; }
select:focus, .filters input:focus { outline: none; border-color: var(--gold); }

.search-results { margin-top: 10px; }
.search-headline { display: flex; align-items: center; gap: 18px; margin-bottom: 14px; flex-wrap: wrap; }
.big-number {
  font-family: var(--mono); font-size: 44px; font-weight: 700; color: var(--gold-soft);
  background: rgba(245, 179, 1, 0.08); border: 1px solid var(--line);
  padding: 4px 18px; border-radius: 12px; letter-spacing: 3px;
}
.sh-meta { font-size: 14px; }

/* ---------------- Tables ---------------- */
.table-wrap { overflow-x: auto; border-radius: 12px; border: 1px solid var(--line-soft); }
.data-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.data-table thead th {
  position: sticky; top: 0;
  background: var(--navy-700);
  color: var(--gold-soft);
  text-align: left; padding: 11px 14px;
  font-weight: 700; border-bottom: 1px solid var(--line);
  white-space: nowrap;
}
.data-table tbody td { padding: 10px 14px; border-bottom: 1px solid var(--line-soft); vertical-align: top; }
.data-table tbody tr:hover { background: rgba(255, 255, 255, 0.03); }
.data-table tbody tr.zero { opacity: 0.5; }
.data-table tbody tr.zero .num-chip { background: rgba(255, 255, 255, 0.04); color: var(--muted-2); }

.num-chip {
  font-family: var(--mono); font-weight: 700; color: var(--text);
  background: rgba(74, 163, 255, 0.12); border: 1px solid rgba(74, 163, 255, 0.3);
  padding: 2px 9px; border-radius: 8px; letter-spacing: 1px;
}
.link-btn {
  background: none; border: none; color: var(--blue); cursor: pointer;
  font-family: var(--font); font-size: 13px; padding: 0; text-decoration: underline;
}

/* ---------------- Empty / warning states ---------------- */
.empty {
  padding: 22px; text-align: center; color: var(--muted);
  background: rgba(255, 255, 255, 0.03); border: 1px dashed var(--line);
  border-radius: 12px; margin-top: 10px;
}
.warn-empty { color: #ffd9a8; background: rgba(245, 166, 35, 0.08); border-color: rgba(245, 166, 35, 0.35); }

.db-stats { font-size: 13px; color: var(--muted); margin: 8px 0 12px; }

/* ---------------- Pager ---------------- */
.pager { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 14px; }
.pg {
  background: var(--navy-700); color: var(--text);
  border: 1px solid var(--line); border-radius: 9px;
  padding: 7px 11px; font-size: 13px; cursor: pointer; font-family: var(--font);
}
.pg:hover:not(:disabled) { border-color: var(--gold); }
.pg.active { background: linear-gradient(135deg, var(--gold-soft), var(--gold)); color: #1a1300; border-color: var(--gold); font-weight: 700; }
.pg:disabled { opacity: 0.4; cursor: not-allowed; }
.pg-ell { color: var(--muted-2); padding: 0 4px; }
.pg-info { margin-left: auto; font-size: 12.5px; color: var(--muted-2); }

/* ---------------- Company cards ---------------- */
.company-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.company-card {
  background: linear-gradient(180deg, rgba(20, 42, 92, 0.7), rgba(10, 23, 51, 0.7));
  border: 1px solid var(--line-soft); border-radius: var(--radius);
  padding: 18px; color: var(--text); display: flex; flex-direction: column; gap: 8px;
}
.company-card:hover { border-color: var(--gold); text-decoration: none; transform: translateY(-3px); transition: 0.15s; }
.cc-top { display: flex; justify-content: space-between; align-items: start; gap: 8px; }
.cc-top h3 { margin: 0; font-size: 17px; }
.cc-freq { font-size: 12.5px; color: var(--muted); }
.cc-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 6px 0; }
.cc-stats > div { background: rgba(0,0,0,0.2); border-radius: 10px; padding: 8px; text-align: center; }
.cc-stats .v { display: block; font-weight: 800; font-size: 17px; color: var(--gold-soft); font-family: var(--mono); }
.cc-stats .l { display: block; font-size: 11px; color: var(--muted-2); }
.cc-range { font-size: 12px; color: var(--muted); }
.cc-desc { font-size: 12.5px; color: var(--muted-2); margin-top: 2px; }

.company-head { margin: 4px 0 8px; }
.company-head .meta-row { margin-top: 8px; }

/* ---------------- Footer ---------------- */
.site-footer {
  max-width: 1180px; margin: 0 auto; padding: 22px; color: var(--muted-2);
  font-size: 12.5px; border-top: 1px solid var(--line-soft);
}
.site-footer a { color: var(--blue); }

/* ---------------- Toast ---------------- */
.toast {
  position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%) translateY(20px);
  background: var(--navy-600); color: var(--text); border: 1px solid var(--line);
  padding: 12px 18px; border-radius: 12px; font-size: 14px; font-weight: 600;
  box-shadow: var(--shadow); opacity: 0; pointer-events: none; transition: 0.25s; z-index: 100;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
.toast.ok { border-color: rgba(40, 192, 138, 0.6); }
.toast.err { border-color: rgba(239, 91, 107, 0.6); }

/* ---------------- Responsive ---------------- */
@media (max-width: 860px) {
  .stat-grid, .small-grid { grid-template-columns: repeat(2, 1fr); }
  .quick-grid { grid-template-columns: 1fr; }
}
@media (max-width: 720px) {
  .nav-toggle { display: block; }
  .mainnav {
    position: absolute; top: 66px; right: 12px; left: 12px;
    flex-direction: column; align-items: stretch; gap: 4px;
    background: var(--navy-800); border: 1px solid var(--line);
    border-radius: 12px; padding: 10px; display: none; box-shadow: var(--shadow);
  }
  .mainnav.open { display: flex; }
  .mainnav a { padding: 12px; }
  .update-btn { margin: 4px 0 0; }
  .brand-title { font-size: 13px; }
  .app { padding: 18px 14px 50px; }
  .panel { padding: 16px; }
  .stat-value.small { font-size: 14px; }
}
@media (max-width: 460px) {
  .stat-grid, .small-grid { grid-template-columns: 1fr; }
  .big-number { font-size: 34px; }
}
.update-status.warn { color: #ffd98a; }
