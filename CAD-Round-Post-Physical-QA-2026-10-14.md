# CAD round-post physical QA — 2026-10-14

Issue: [#1683](https://github.com/barocss/barocss/issues/1683). The software was adopted at `59b44b6f7bfa5e7135bca9c391e3ce2519aced20`. This later real Chromium 148/WebGL2 run used a clean checkout of develop `cb7298bf3fb5cc119c2b907bb6625ad9965fa4c4` and the actual `#/model` workspace.

The browser loaded **Create a round post**, applied height 6→9 and diameter 8→4, and restored both source states through Undo/Redo. Actual canvas clicks reported original `m1_shell_z_max` top-cap and `m1_shell_wall` wall provenance. Diameter 0 produced the native circle refusal while the accepted source SHA, history 3/3, visible post and selected wall provenance stayed intact. The before/after screenshots have different bytes because the inspected panel and refusal message changed; the retained canvas object is visible in both. This run does not assert byte-identical complete frames.

The actual **Download model** returned a 402-byte `part.cad.json` (SHA-256 `27d2e2b0d2923e9f4690081913ae8a09ac8da11f4dfee971c9dc58191a3a1506`). A fresh browser context selected that physical file. Selection alone left the existing history at 1/1. Explicit Open restored the saved diameter 4/height 9 source, and another real edit set diameter 6. Five screenshots show the stages. No page exception was recorded; one favicon 404 appeared in the console and did not affect the flow.

- [Final receipt](evidence/cad-round-post-1683-2026-10-14/receipt.json) — SHA-256 `edf1c5a3ad1685ed8947f8f0b2e8b86529e6cfc8cfb4aee1a15167420700c0a2`.
- [Downloaded file](evidence/cad-round-post-1683-2026-10-14/part.cad.json) and [fresh Open/re-edit screenshot](evidence/cad-round-post-1683-2026-10-14/fresh-context-open-reedit-diameter6.png).
- [First](evidence/cad-round-post-1683-2026-10-14/first-failure-receipt.json), [second](evidence/cad-round-post-1683-2026-10-14/second-failure-receipt.json), [third](evidence/cad-round-post-1683-2026-10-14/third-failure-receipt.json) and [fourth](evidence/cad-round-post-1683-2026-10-14/fourth-failure-receipt.json) driver failures remain available with the [final driver](evidence/cad-round-post-1683-2026-10-14/round-post-physical-flow.mjs). They were not relabeled as first-pass success.

This closes the issue's bounded round-post browser, provenance, refusal and genuine file gate. It does not certify manufacturing, exact pixel equivalence, every body family, release readiness, or the wider integrated acceptance in [#1254](https://github.com/barocss/barocss/issues/1254) and [#674](https://github.com/barocss/barocss/issues/674).
