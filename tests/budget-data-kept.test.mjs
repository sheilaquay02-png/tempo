import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";

// Budget and Overall were removed from Tempo on 2026-11-29 at the user's request.
// The screens are gone, but the user's budget records must keep loading and saving unchanged.
const app = readFileSync("components/TempoApp.jsx", "utf8");
const shell = readFileSync("components/layout/AppShell.jsx", "utf8");

test("no Budget or Overall screens, menus or mode switch", () => {
  assert.equal(existsSync("components/budget/BudgetApp.jsx"), false);
  assert.doesNotMatch(app, /<BudgetApp|<OverallPage|navigateBudgetPage/);
  assert.doesNotMatch(shell, /AppModeSwitch|budgetNavItems|budget-mobile-nav|onNavigateBudgetPage|Overall/);
});

test("budget records are still loaded from, and written to, the save", () => {
  for (const key of ["budget_profile", "budget_accounts", "budget_ledgers", "budget_buckets", "budget_transactions"]) {
    assert.match(app, new RegExp(`load\\(\`\\$\\{uk\\}_${key}\``), `${key} loaded`);
    assert.match(app, new RegExp(`save\\(\`\\$\\{userKey\\}_${key}\``), `${key} saved locally`);
  }
  for (const field of ["budgetProfile", "budgetAccounts", "budgetLedgers", "budgetBuckets", "budgetTransactions"])
    assert.match(app, new RegExp(`${field}: normalize\\w+\\(${field}\\)`), `${field} in cloud settings`);
});

test("tidy-up: no Budget / Overall / mode-switch styles left, and no old streak/rhythm chips on the Calendar", () => {
  for (const f of ["styles/tempoStyles.js", "styles/tempoLegacyInlineStyles.js", "styles/tempoMobileFooterPopupSafety.js", "styles/miniTempoReleaseStyles.js", "styles/tempoUiPolish.js"])
    assert.doesNotMatch(readFileSync(f, "utf8"), /budget|overall-page|app-mode-/, f);
  assert.doesNotMatch(app, /d streak<\/div>|Gentle rhythm/);
});
