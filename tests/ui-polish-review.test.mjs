import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { tempoUiPolishCSS as css } from "../styles/tempoUiPolish.js";

const read = f => readFileSync(f, "utf8");
const shell = read("components/layout/AppShell.jsx");

test("Today: stat cards fill the row, compact empty Top 3, sparkle stays with the greeting", () => {
  assert.match(css, /\.today-rhythm-strip\{display:grid!important;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)!important;/);
  assert.match(css, /\.today-top3-card \.today-empty-sugar\{min-height:0!important;/);
  assert.match(read("components/today/TodayDashboard.jsx"), /<h1>\{greeting\}\{"\\u00a0"\}✨<\/h1>/);
});

test("sync status on phones is a dot on Menu, not a banner over the page", () => {
  assert.doesNotMatch(shell, /<div className="mobile-sync-strip/);
  assert.match(shell, /menu-sync-dot/);
  assert.match(css, /\.mobile-sync-strip\{display:none!important;\}/);
});

test("menu: labelled modes, one highlight, no gap", () => {
  assert.match(shell, /<span className="app-mode-label">\{mode\.label\}<\/span>/);
  assert.doesNotMatch(shell, /mobile-nav-btn \$\{sidebarOpen \? "active" : ""\}/);
  assert.match(css, /\.sidebar \.sidebar-nav\{flex:0 0 auto!important;\}/);
});

test("calendar toolbar: one Sync, extras in ⋯, '1 event', phone date on its own line", () => {
  assert.equal((shell.match(/<SyncStatusPill /g) || []).length, 1, "only the sidebar shows the full sync pill");
  assert.match(shell, /<details className="topbar-more"/);
  assert.match(shell, /todayEventCount === 1 \? "event" : "events"/);
  assert.match(css, /\.topbar \.view-tabs\{order:10!important;flex:1 1 100%!important;/);
});

test("tasks: card header, phone hint, counts match the columns, finished tasks can't be moved", () => {
  const tasks = read("components/tasks/Tasks.jsx");
  assert.match(tasks, /tasks-hint-phone/);
  assert.match(tasks, /\+ \{otherOpen\} on other dates/);
  assert.equal((tasks.match(/\{!t\.done && cardScope !== /g) || []).length, 3);
});

test("budget and Overall: names clear of ✎, plain Overall wording", () => {
  const budget = read("components/budget/BudgetApp.jsx");
  const overall = budget.slice(budget.indexOf("export function OverallPage"));
  assert.doesNotMatch(overall, /skeleton ready|Budget V1|combined shell/);
  assert.match(css, /\.budget-home-card-record strong\{display:block;padding:0 24px!important;/);
});

test("settings: one time format, compact categories, Sync debug hidden, one app font", () => {
  const settings = read("components/settings/SettingsPanel.jsx");
  assert.match(settings, /const hourLabel = h =>/);
  assert.match(settings, /\{showSyncDebug && <div className=\{`sync-debug-panel/);
  assert.match(settings, /settings-cat-row/);
  assert.match(css, /:root\{--mono:var\(--font,'Nunito',sans-serif\)!important;\}/);
});

test("week gridlines are 50% transparent; the Tasks header stays inside the page", () => {
  assert.match(css, /\.wt-hour-cell,\.wt-day-header\{border-color:color-mix\(in srgb, var\(--border\) 50%, transparent\)!important;\}/);
  assert.match(css, /margin:12px 0 0!important;width:auto!important;max-width:100%!important;/);
  assert.doesNotMatch(css, /tasks-page-head\{margin:10px 10px 0/);
});
