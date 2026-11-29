import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";

const tempoApp = readFileSync("components/TempoApp.jsx", "utf8");
const legacyStyles = readFileSync("styles/tempoLegacyInlineStyles.js", "utf8");

test("Phase 146 removes the giant inline CSS append from TempoApp", () => {
  assert.doesNotMatch(tempoApp, /<style>\{memoAppCSS \+ `/);
  assert.match(tempoApp, /import \{ tempoLegacyInlineCSS \} from "\.\.\/styles\/tempoLegacyInlineStyles";/);
  assert.match(tempoApp, /import \{ tempoMobileFooterPopupSafetyCSS \} from "\.\.\/styles\/tempoMobileFooterPopupSafety";/);
  assert.match(tempoApp, /const memoAppCSS\s*=\s*appCSS\(cvars, fontScale\) \+ tempoLegacyInlineCSS \+ tempoMobileFooterPopupSafetyCSS \+ miniTempoCSS \+ tempoUiPolishCSS;/); // UI polish loads last
  assert.match(tempoApp, /import \{ miniTempoCSS \} from "\.\.\/styles\/miniTempoReleaseStyles";/);
  assert.match(tempoApp, /<style>\{memoAppCSS\}<\/style>/);
});

test("Phase 146 keeps the extracted legacy CSS out of the component but still loaded", () => {
  assert.match(legacyStyles, /export const tempoLegacyInlineCSS = `/);
  assert.match(legacyStyles, /\.editable-chip\{/);
  assert.match(legacyStyles, /:root\{--mobile-nav-h:/);
  assert.match(legacyStyles, /\.mobile-nav\{/);
});

