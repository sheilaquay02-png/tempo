import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEFAULT_BUDGET_BUCKETS, DEFAULT_BUDGET_PROFILE } from "../constants/budgetConstants.js";
import { calculateBudgetSummary, normalizeBudgetBuckets } from "../utils/budgetPlanUtils.js";

const styles = readFileSync("styles/tempoStyles.js", "utf8");

test("Phase 145 budget page still keeps Budget V1 allocation balanced by default", () => {
  const summary = calculateBudgetSummary({ profile: DEFAULT_BUDGET_PROFILE, buckets: normalizeBudgetBuckets(DEFAULT_BUDGET_BUCKETS) });
  assert.equal(summary.monthlyIncome, 3198.5);
  assert.equal(summary.allocated, 3198.5);
  assert.equal(summary.remaining, 0);
  assert.equal(summary.protectedMonthly, 1475);
});

