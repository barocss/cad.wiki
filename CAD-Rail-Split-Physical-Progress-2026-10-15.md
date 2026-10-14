# CAD rail Split physical progress — 2026-10-15

Issue [#2018](https://github.com/barocss/barocss/issues/2018) remains OPEN. The implementation is on develop `86624b25bb068b4903f7a5893e948a4717130830`; [CI 38583596137](https://github.com/barocss/barocss/actions/runs/38583596137) passed. An independent headed Chrome 155/WebGL2 browser check exercised the actual Editor command. [Full receipt and original evidence](evidence/cad-split-2018-physical-2026-10-15/README.md) are retained; README SHA-256 is `baa6e0417a674ae02e0a5d26430ff440316c84c9f7b8ab45a3713ac365eecda5`.

- A 32 × 24 × 8 mm rail with two top bevels reached 6064 mm³. Split at X=16 showed two visible, separately pickable 3032 mm³ halves. Split at X=8 produced 1516 and 4548 mm³; Undo and Redo restored the authored values and history.
- Invalid X=40 preview correctly refused an empty positive side and kept the accepted two outputs and history.
- A real browser Download saved an 836-byte authored file, SHA-256 `6c550d26a2f81e5649ee81820d2471f2b102ce9df7fd87e68b0e49a33d4f7285`. A separate fresh browser used the file chooser and explicit Open, restored two outputs, then accepted a bevel edit to 1496/4488 mm³.
- **Closure blocker:** after the refusal, the bottom error alert covered the options panel's Cancel button at 1200 × 1089. A normal click timed out; page Escape did not close it. Top-right Close options worked. [Screenshot](evidence/cad-split-2018-physical-2026-10-15/refusal-alert-over-cancel.png) and DOM record preserve the first failure. A package UI fix and a fresh browser retest are required before closing #2018.

Canvas picks were approximate triangle picks with native output names. This test used one Chrome/WebGL2 device profile and Playwright's browser file chooser. It does not establish STL, other Split axes, device-loss, or broad CAD acceptance.
