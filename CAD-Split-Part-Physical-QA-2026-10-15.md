# CAD Editor Split part physical QA — 2026-10-15

Issue: [#2018](https://github.com/barocss/barocss/issues/2018). This bounded development check used adopted develop `86624b25bb068b4903f7a5893e948a4717130830` and Editor feature `03d4a7cd184e3602faa4b9348d32065aac175a24`. [CI for the exact develop commit](https://github.com/barocss/barocss/actions/runs/38583596137) completed successfully. Product source was unchanged.

A headed Chromium 155.0.8059.40 session used the local Vite source CAD Editor, native Worker/model loader and WebGL2 canvas on Apple M3 Max ANGLE Metal at DPR 2. The tester authored a 32×24×8 mm rectangular rail, then applied 1 mm front and 2 mm opposite bevels. MODIFY → Split part X16 previewed native `negative` and `positive` volumes of 3,032 mm³ each. Changing the ready coordinate to X8 cleared the prior preview, disabled Apply, and retained the accepted one-body rail. Restoring X16, Preview and Apply yielded two visible bodies with a Top-view seam. Trusted Canvas clicks picked the `negative` and `positive` faces separately. WebGL error was 0.

Editing the named `splitAt` dimension to X8 previewed 1,516 and 4,548 mm³. Apply kept two outputs; Undo restored X16 and Redo restored X8. A genuine browser Download saved `part.cad.json`. A second fresh browser session started with the default example, used the file chooser and explicit replacement confirmation to Open the downloaded bytes, then showed the edited two-body rail and picked both faces. The fresh Open history was 1/1, as expected for a newly loaded accepted file.

A separate cold native load of the exact downloaded file found `m4_neg` at X 0–8 mm and `m4_pos` at X 8–32 mm, both with Y 0–24 mm and Z 0–8 mm. Their volumes were 1,516 and 4,548 mm³. Each has 8 faces, 18 edges and 12 vertices. The bodies touch at X8; no visible gap was claimed. The cold native check is separate from browser observation. Canvas face picks are approximate.

## Published development evidence

- [Full receipt](evidence/cad-split-part-2018-physical-2026-10-15/receipt.json) — SHA-256 `db1ae1fc89cd332290b1e7d2d4b1f57d038dfe68bed211ee1733d287317afdd2`.
- [Accepted X16 Top view](evidence/cad-split-part-2018-physical-2026-10-15/x16-applied-top.png) — SHA-256 `17281a5ec21c5c9a9000db146c4f14a3aea4d5fc96e0624ddce336575dc30286`.
- [X8 change invalidates X16 preview](evidence/cad-split-part-2018-physical-2026-10-15/x8-invalidated.png) — SHA-256 `f6761d3bed1481e633f9cfeee08c6f0b80f61ec28c131e763ae8cec925e29c25`.
- [Edited X8 fresh Open Top view](evidence/cad-split-part-2018-physical-2026-10-15/x8-fresh-open-top.png) — SHA-256 `bbbdb1a47e0132cad251c4a81a1ca6d7402c294499e80ba3acf86fa409220bf0`.
- [Fresh Open negative pick](evidence/cad-split-part-2018-physical-2026-10-15/x8-fresh-pick-negative.png) and [positive pick](evidence/cad-split-part-2018-physical-2026-10-15/x8-fresh-pick-positive.png) — positive screenshot SHA-256 `f1935bcd57b4e7ffd65175e497b670a4afd2b2075f5f4aa2fe6331d7bd4ebb7d`.
- [Cold native summary](evidence/cad-split-part-2018-physical-2026-10-15/native-open.json) — SHA-256 `4b11d4a1802e578cfc37cf57baa76fcc462a44b4a846b02b59519a2023002cfa`.
- [Accepted authored file](evidence/cad-split-part-2018-physical-2026-10-15/split-x8-accepted.cad-model.json) — SHA-256 `6c550d26a2f81e5649ee81820d2471f2b102ce9df7fd87e68b0e49a33d4f7285`.
- [Source hashes](evidence/cad-split-part-2018-physical-2026-10-15/source-hashes.txt) and [fresh browser console](evidence/cad-split-part-2018-physical-2026-10-15/fresh-console.log).

Both browser sessions requested a missing `favicon.ico` and received 404; no modeling operation failed in this normal path. The receipt also records the first CLI screenshot syntax error and the first cold mass-properties call's missing density option, both corrected before collecting the result. An [independent invalid X40 check](CAD-Rail-Split-Physical-Progress-2026-10-15) found that its error alert covers the panel's Cancel button. That defect requires a UI fix and a browser retest before #2018 can close.

**Limits:** This is one local source Editor model on WebGL2. This run did not exercise invalid X40, the independent check cited above did. Compiled/deployed product, WebGPU, other axes/models, broad native or pixel campaigns, automated color/contrast acceptance, STL, cross-browser and lifecycle stress, Library upload, and release acceptance were not run. Issue #2018 remains open.
