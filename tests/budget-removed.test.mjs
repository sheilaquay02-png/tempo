import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";
import { mergeTempoData, sanitizeTempoSettingsForMigration, removeLegacyLocalStorageKeys, DATA_MIGRATION_VERSION, REMOVED_BUDGET_SETTING_KEYS } from "../lib/tempo/core.js";

// Budget and Overall were removed from Tempo on 2026-11-29, and the saved budget records were then
// deleted at the user's request (data version 18). Nothing may bring them back.
const app = readFileSync("components/TempoApp.jsx", "utf8");
const shell = readFileSync("components/layout/AppShell.jsx", "utf8");
const budgetSettings = {
  appMode: "budget",
  budgetProfile: { name: "x" }, budgetAccounts: [{ id: "a" }], budgetLedgers: [{ id: "l" }],
  budgetBuckets: [{ id: "b" }], budgetTransactions: [], bonusAllocationRules: [{ bucketId: "b", percentage: 100 }],
};

test("no Budget or Overall screens, menus, mode switch or helper files", () => {
  for (const f of ["components/budget/BudgetApp.jsx", "utils/budgetPlanUtils.js", "utils/budgetUtils.js", "constants/budgetConstants.js"]) assert.equal(existsSync(f), false, f);
  assert.doesNotMatch(app, /<BudgetApp|<OverallPage|navigateBudgetPage/);
  assert.doesNotMatch(shell, /AppModeSwitch|budgetNavItems|budget-mobile-nav|onNavigateBudgetPage|Overall/);
});

test("the app no longer loads, keeps or saves budget records", () => {
  assert.doesNotMatch(app, /budget_|budgetProfile|budgetAccounts|budgetLedgers|budgetBuckets|budgetTransactions|bonusAllocationRules|appMode|_app_mode/);
});

test("data version 18 clears the budget records", () => {
  assert.ok(DATA_MIGRATION_VERSION >= 18);
  assert.deepEqual([...REMOVED_BUDGET_SETTING_KEYS].sort(), Object.keys(budgetSettings).sort());
});

test("a cloud copy or an old device can't bring the budget records back through a merge", () => {
  const merged = mergeTempoData({ settings: { ...budgetSettings, theme: "rose" }, updated_at: "2026-11-28T00:00:00Z" }, { settings: { ...budgetSettings }, updated_at: "2026-11-29T00:00:00Z" }).settings;
  for (const key of REMOVED_BUDGET_SETTING_KEYS) assert.equal(key in merged, false, key);
  assert.equal(merged.theme, "rose");
  const clean = sanitizeTempoSettingsForMigration({ ...budgetSettings, darkMode: true });
  for (const key of REMOVED_BUDGET_SETTING_KEYS) assert.equal(key in clean, false, key);
  assert.equal(clean.darkMode, true);
});

test("this device's stored copies are removed, nothing else", () => {
  const store = new Map(Object.entries({
    u1_budget_profile: "{}", u1_budget_accounts: "[]", u1_budget_ledgers: "[]", u1_budget_buckets: "[]",
    u1_budget_transactions: "[]", u1_bonus_allocation_rules: "[]", u1_app_mode: "\"schedule\"",
    u1_tk: "[]", u1_ev: "[]", u1_game: "{}", u1_settings_updated_at: "{}", u2_budget_profile: "{}",
  }));
  const ls = { removeItem: k => store.delete(k), getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  globalThis.localStorage = new Proxy(ls, { ownKeys: () => [...store.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) });
  try {
    removeLegacyLocalStorageKeys("u1");
    assert.deepEqual([...store.keys()].sort(), ["u1_ev", "u1_game", "u1_settings_updated_at", "u1_tk", "u2_budget_profile"]);
  } finally { delete globalThis.localStorage; }
});

test("tidy-up: no Budget / Overall / mode-switch styles left, and no old streak/rhythm chips on the Calendar", () => {
  for (const f of ["styles/tempoStyles.js", "styles/tempoLegacyInlineStyles.js", "styles/tempoMobileFooterPopupSafety.js", "styles/miniTempoReleaseStyles.js", "styles/tempoUiPolish.js"])
    assert.doesNotMatch(readFileSync(f, "utf8"), /budget|overall-page|app-mode-/, f);
  assert.doesNotMatch(app, /d streak<\/div>|Gentle rhythm/);
});
