# CAD Editor direct Split prefix physical QA — 2026-10-15

Issue [#2022](https://github.com/barocss/barocss/issues/2022) was [acknowledged first](https://github.com/barocss/barocss/issues/2022#issuecomment-6172295749) without a physical pass claim. This bounded result used exact adopted develop `e52aafadc22d6d4b615d9793169b3d0d2f3df880`, which contains Editor product `c467e311cf4fa0406670f2a0780a138fd0a0ce75` and the reconciled #2023 alert fix `af308d82db0aa41b3a0ce73a2200d018615a1510`. [Exact-head CI 38589793890](https://github.com/barocss/barocss/actions/runs/38589793890) completed successfully. Product source remained unchanged in this check.

The local source CAD Editor ran in headed Chromium 155 on macOS. The measured Canvas backend in the completed bevel session was WebGL2 through ANGLE Metal on Apple M3 Max, at DPR 2, with observed WebGL error 0. Native model preview, accepted Canvas display and browser pointer picks were exercised. The direct session's later GPU-error query could not complete because that browser session had reset to `about:blank`; its earlier accepted screenshots and picks remain evidence of that path, but no direct-session WebGL error value is claimed.

## Two bounded paths

| Path | Editor input and operation | Measured native result | Browser result |
| --- | --- | --- | --- |
| Direct | New 32×24×8 mm rectangle → select Extrude 01 → MODIFY Split X16 | 3,072/3,072 mm³; cold load IDs `m2_neg`/`m2_pos`; each 6 faces, 12 edges, 8 vertices | Preview and Apply succeeded. Top view showed the X16 seam. Trusted clicks selected negative and positive separately. Undo restored one `part` at history 1/2; Redo restored both at 2/2. |
| One front bevel | Separate new 32×24×8 mm rectangle → front top bevel 1 mm → select Chamfer 01 → Split X16 | Chamfer preview 6,128 mm³; Split 3,064/3,064 mm³; cold load IDs `m3_neg`/`m3_pos`; each 7 faces, 15 edges, 10 vertices | Preview and Apply succeeded. Top view showed the seam and bevel strip. Trusted clicks selected both outputs. Undo restored one chamfered `part` at history 2/3; Redo restored both at 3/3. |

The cold native loads used the exact accepted authored bytes downloaded from these two browser cases. Direct bounds were X 0–16 and 16–32 mm; bevel bounds were the same. All bodies had Y 0–24 mm and Z 0–8 mm. The halves touch at X16. Cold-load IDs are reported as measured: no earlier `m4` fixture was renamed or reused. Canvas face picks are approximate.

## Evidence

Evidence folder: [cad-direct-split-2022-physical-2026-10-15](evidence/cad-direct-split-2022-physical-2026-10-15/).

- [Full receipt](evidence/cad-direct-split-2022-physical-2026-10-15/receipt.json) — SHA-256 `123890545b1bdc722ef4ea6f72d1a61239f70e339f954dd4d4f6a997ca1bae87`.
- [Cold native result](evidence/cad-direct-split-2022-physical-2026-10-15/native-open.json) — SHA-256 `c1b35ccaa29715f29b245c886f0d98cc20b77d7bbc116d059542df4842e1e60f`.
- [Direct accepted Top view](evidence/cad-direct-split-2022-physical-2026-10-15/direct-applied-top.png) — SHA-256 `daf9e9d04dc1c17b9b79bc710195389bfa76ac1bcb1ca61781e630774b77cb17`; [negative pick](evidence/cad-direct-split-2022-physical-2026-10-15/direct-pick-negative.png), [positive pick](evidence/cad-direct-split-2022-physical-2026-10-15/direct-pick-positive.png), [Undo](evidence/cad-direct-split-2022-physical-2026-10-15/direct-undo.png), [Redo](evidence/cad-direct-split-2022-physical-2026-10-15/direct-redo.png).
- [Bevel accepted Top view](evidence/cad-direct-split-2022-physical-2026-10-15/bevel-applied-top.png) — SHA-256 `b88886e310f2f61f2111ad554c8819f669b7ecd26060fba315ef5d691f36ac8c`; [Isometric](evidence/cad-direct-split-2022-physical-2026-10-15/bevel-applied-isometric.png), [negative pick](evidence/cad-direct-split-2022-physical-2026-10-15/bevel-pick-negative.png), [positive pick](evidence/cad-direct-split-2022-physical-2026-10-15/bevel-pick-positive.png), [Undo](evidence/cad-direct-split-2022-physical-2026-10-15/bevel-undo.png), [Redo](evidence/cad-direct-split-2022-physical-2026-10-15/bevel-redo.png).
- [Direct authored file](evidence/cad-direct-split-2022-physical-2026-10-15/direct-x16.cad-model.json) — SHA-256 `f9b9a264413aee8cec9e4aaaeed0cbdf472bd6eafb3bb4c100a4a20edf57297a`; [bevel authored file](evidence/cad-direct-split-2022-physical-2026-10-15/bevel-x16.cad-model.json) — SHA-256 `3e7544e93fe4dd5360448d500ab549f7b32dfa6f1d36f12c57fefa90b249d68f`.
- [Source hashes](evidence/cad-direct-split-2022-physical-2026-10-15/source-hashes.txt) and [browser console log](evidence/cad-direct-split-2022-physical-2026-10-15/bevel-retry-console.log).

**First failures and recovery:** Initial Vite port 52022 was in use; port 52042 started successfully. The first bevel browser session reset to `about:blank` after its successful Apply screenshot; the first symptom was a stale ref, and Go Back did not restore it. A new headed session recreated that model and completed the picks and Undo/Redo. The direct session was also blank when queried later for its WebGL error. Each initial browser load logged a missing `favicon.ico` 404; no modeling error was seen. The receipt preserves the failure boundary.

**Limits:** This is two local source Editor cases on one Chromium/WebGL2 device profile. The #2018 [browser Download/fresh Open result](CAD-Split-Part-Physical-QA-2026-10-15) was used as prior Split file evidence. These two new files were downloaded and cold-loaded natively, but were not opened in fresh browser sessions. WebGPU, other axes/models, broader GPU/native and pixel campaigns, automated color/contrast checks, STL, device loss, cross-browser/lifecycle stress, deployed product and release acceptance were not run. #2022 remains open for owner disposition beyond this bounded check.
