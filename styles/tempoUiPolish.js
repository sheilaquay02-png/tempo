// UI polish (November 2026 review): the approved layout fixes, loaded last so they win over the older
// layered rules in tempoStyles / tempoLegacyInlineStyles. Grouped by page; each block says what it fixes.
export const tempoUiPolishCSS = `
/* ── App-wide: one font. Dates, hours, chips and task details used a typewriter face (--mono). ── */
:root{--mono:var(--font,'Nunito',sans-serif)!important;}
.sidebar-date,.date-big,.topbar-date,.today-badge,.task-period-count,.journal-streak{font-variant-numeric:tabular-nums;}

/* ── Today ─────────────────────────────────────────────────────────────── */
/* Events / Tasks / Free time fill their row (3 equal columns, phone and computer) */
.today-rhythm-strip{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;width:100%!important;gap:10px!important;}
.today-rhythm-strip button{width:100%!important;min-width:0!important;}
@media(max-width:768px){
  .today-rhythm-strip{gap:8px!important;}
  .today-rhythm-strip button{min-height:72px!important;padding:10px 8px!important;}
}
/* the right column (affirmation + Visit my room) reaches the bottom of the row instead of stopping short */
@media(min-width:769px){
  .today-hero-stack{display:flex!important;flex-direction:column!important;gap:12px!important;}
  .today-hero-stack > :first-child{flex:1 1 auto!important;}
}
/* empty Top 3: a compact note, not a full screen */
.today-top3-card .today-empty-sugar{min-height:0!important;flex-direction:row!important;gap:14px!important;padding:14px 16px!important;text-align:left!important;justify-content:flex-start!important;}
.today-top3-card .today-empty-sugar img{width:72px!important;height:72px!important;flex:0 0 72px!important;}
.today-top3-card .today-empty-sugar strong{max-width:none!important;}
@media(min-width:769px){
  .today-top3-card .today-empty-sugar{flex-direction:column!important;text-align:center!important;justify-content:center!important;}
  .today-top3-card .today-empty-sugar img{width:96px!important;height:96px!important;flex-basis:96px!important;}
}

/* ── Sync status on phones: a dot on Menu (full status inside the menu), never a banner over the page ── */
.mobile-sync-strip{display:none!important;}
.mobile-menu-btn{position:relative;}
.menu-sync-dot{position:absolute;top:6px;right:calc(50% - 20px);width:10px;height:10px;border-radius:50%;background:var(--accent,#CB416B);box-shadow:0 0 0 2px var(--surface,#fff);}
.menu-sync-dot.sync-saving{background:#E9A23B;}
.menu-sync-dot.sync-offline{background:#8A8FA8;}
.menu-sync-dot.sync-failed{background:#D64545;}
@media(max-width:768px){ .sidebar-sync-under-user .sync-pill{display:inline-flex!important;max-width:100%!important;} }

/* ── Menu ──────────────────────────────────────────────────────────────── */
/* the three modes have words under their icons */
.app-mode-btn{display:flex!important;flex-direction:column!important;align-items:center!important;gap:3px!important;}
.app-mode-label{font-size:10px;font-weight:800;letter-spacing:.02em;line-height:1;color:inherit;}
/* no empty gap: My Calendars follows straight after the pages */
.sidebar .sidebar-nav{flex:0 0 auto!important;}
.sidebar .sidebar-cals{flex:1 1 auto!important;max-height:none!important;}
/* only the current page is highlighted in the bottom bar */
.mobile-menu-btn[aria-expanded="true"]{background:transparent!important;box-shadow:none!important;}

/* ── Calendar toolbar ──────────────────────────────────────────────────── */
.topbar-more{position:relative;flex:0 0 auto;}
.topbar-more > summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;}
.topbar-more > summary::-webkit-details-marker{display:none;}
.topbar-more-menu{position:absolute;right:0;top:calc(100% + 6px);z-index:200;display:grid;min-width:210px;padding:6px;border-radius:14px;background:var(--surface,#fff);border:1px solid var(--border);box-shadow:var(--shadow,0 12px 30px rgba(116,78,60,.14));}
.topbar-more-menu button{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:0;border-radius:10px;background:transparent;color:var(--text);font:inherit;font-weight:700;text-align:left;cursor:pointer;}
.topbar-more-menu button:hover,.topbar-more-menu button:focus-visible{background:var(--accent-soft,rgba(203,65,107,.08));}
.topbar-more-menu kbd{font:inherit;font-size:11px;color:var(--text3);border:1px solid var(--border);border-radius:6px;padding:0 6px;}
.topbar .sync-now-btn.sync-pending,.topbar .sync-now-btn.sync-failed{color:var(--accent);border-color:var(--accent);}
/* phones: the date gets its own line; Day / Week / Month sit underneath, full width */
@media(max-width:768px){
  .topbar{flex-wrap:wrap!important;row-gap:8px!important;height:auto!important;padding-block:8px!important;}
  .topbar .topbar-date{flex:1 1 auto!important;min-width:0!important;overflow:visible!important;white-space:normal!important;display:flex!important;align-items:center!important;gap:6px!important;flex-wrap:wrap!important;}
  .topbar .today-badge{position:static!important;display:inline-flex!important;font-size:11px!important;padding:2px 8px!important;flex:0 0 auto!important;}
  .topbar .view-tabs{order:10!important;flex:1 1 100%!important;display:flex!important;max-width:none!important;}
  .topbar .view-tabs .view-tab{flex:1 1 0!important;}
}

/* week view: gridlines at 50% transparency (same theme colour, half as strong) */
.wt-hour-cell,.wt-day-header{border-color:color-mix(in srgb, var(--border) 50%, transparent)!important;}

/* ── Tasks ─────────────────────────────────────────────────────────────── */
/* the page header is a rounded card like the other pages */
.tasks-page .tasks-page-head{border-radius:var(--radius,22px)!important;border:1px solid var(--border)!important;background:var(--surface,#fff)!important;box-shadow:var(--shadow-sm,0 10px 28px rgba(116,78,60,.055))!important;padding:16px 18px!important;margin:12px 0 0!important;width:auto!important;max-width:100%!important;box-sizing:border-box!important;align-items:center!important;gap:12px!important;}
.tasks-open-total{display:grid;justify-items:end;gap:2px;flex:0 0 auto;}
.tasks-open-total small{font-size:11px;font-weight:700;color:var(--text3);white-space:nowrap;}
.tasks-page-head > div:first-child{min-width:0;}
.tasks-hint-phone{display:none;}
@media(max-width:768px){
  .tasks-hint-wide{display:none;}
  .tasks-hint-phone{display:inline;}
  .tasks-page .tasks-page-head{margin:10px 0 0!important;padding:14px!important;}
}

/* ── Budget (phones) ───────────────────────────────────────────────────── */
/* the ✎ button no longer covers card names */
.budget-home-card-record strong{display:block;padding:0 24px!important;overflow-wrap:anywhere;}
@media(max-width:768px){
  .budget-home-card-record strong{font-size:13px!important;line-height:1.2!important;padding:0 22px!important;}
  .budget-home-card-edit{width:26px!important;height:26px!important;font-size:12px!important;top:6px!important;right:6px!important;}
  /* ledger name on its own line; month and arrows on one line below */
  .budget-home-month-toolbar{display:grid!important;grid-template-columns:minmax(0,1fr)!important;justify-items:stretch!important;gap:8px!important;}
  .budget-ledger-home-select{width:100%!important;max-width:none!important;}
  .budget-home-month-switcher{justify-content:center!important;}
  .budget-home-month-switcher strong{white-space:nowrap!important;}
}

/* ── Settings ──────────────────────────────────────────────────────────── */
/* meal breaks: name on one line, start – end side by side and wide enough to show the time */
.meal-break-row{display:grid!important;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)!important;align-items:center!important;gap:6px 8px!important;}
.meal-break-row .meal-break-enabled{grid-column:1 / -1!important;}
.meal-break-row .meal-time{width:100%!important;min-width:0!important;max-width:none!important;}
/* work hours: two time pickers in one format */
.work-hours-row{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important;}
.work-hours-row label{display:flex!important;align-items:center!important;gap:6px!important;}
.work-hours-row .wh-select{width:auto!important;min-width:120px!important;}
/* categories: one compact row each (icon, name, colour, remove) */
.settings-cat-row{display:grid!important;grid-template-columns:44px minmax(0,1fr) 44px auto!important;align-items:center!important;gap:6px!important;flex-direction:row!important;}
.settings-cat-row > *{width:auto!important;min-width:0!important;flex:none!important;margin:0!important;}
.settings-cat-row input[type="color"]{width:44px!important;height:38px!important;}
.settings-cat-remove .cat-remove-x{display:none;}
@media(max-width:768px){
  .settings-cat-remove{padding:8px 10px!important;min-width:38px!important;}
  .settings-cat-remove .cat-remove-word{display:none;}
  .settings-cat-remove .cat-remove-x{display:inline;}
}
`;
