/* ── Phase 146 final mobile footer/popup safety layer ──────────────────────
   This file is intentionally composed AFTER tempoStyles.js and the extracted
   TempoApp legacy CSS. Keep Budget footer + popup guarantees here so older
   hotfix blocks cannot override them from TempoApp.jsx again. */
export const tempoMobileFooterPopupSafetyCSS = `
@media(max-width:768px){
  :root{
    --tempo-footer-h:var(--mobile-nav-h,calc(74px + env(safe-area-inset-bottom,0px)));
    --tempo-footer-gap:18px;
    --tempo-footer-clearance:calc(var(--tempo-footer-h) + var(--tempo-footer-gap));
  }
}
`;
