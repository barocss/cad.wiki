# CAD Editor linear-pattern count 4 physical QA — 2026-10-14

Issue: [#2016](https://github.com/barocss/barocss/issues/2016), with the [bounded result recorded once](https://github.com/barocss/barocss/issues/2016#issuecomment-6171009130). The check ran at adopted develop commit `c997a35b7daaeacdee958920b47f50a529dcfd60`; the Editor feature commit is `00966188a047c63b19fae50ebbcfc42559d14188`. This is a development evidence record. Issue #2016 remains open for any other acceptance scope.

A headed Chromium 155.0.8059.40 session used the local Vite source CAD Editor, native Worker/model loader and WebGL2 canvas on Apple M3 Max ANGLE Metal at DPR 2. No compiled build or deployed product was tested. From the untransformed 32×24×8 mm rectangular rail, the tester applied 1 mm front and 2 mm opposite chamfers. CREATE → Linear pattern, count 4, spacing 40 mm previewed four 6,064 mm³ bodies. Changing that ready count-4 preview to count 2 cleared the old preview labels and disabled Apply while the accepted model still had one output. After selecting count 4 again, Preview and Apply yielded four visibly separate rails. Top-view pointer clicks picked `part`, `railCopy1`, `railCopy2`, and `railCopy3` separately. Observed WebGL error was 0.

Editing `patternSpacing` from 40 to 44 mm kept four outputs. Undo restored 40 mm; Redo restored 44 mm. A genuine browser download saved `part.cad.json`. A second fresh headed browser session used the file chooser and explicit replacement confirmation to Open those bytes, then showed and picked all four outputs again. A separate cold native load of the downloaded file found four distinct solid IDs: `m3_kept`, `m4_i1_solid`, `m4_i2_solid`, `m4_i3_solid`. Their X bounds after the edit are 0–32, 44–76, 88–120, and 132–164 mm. Each result has 8 faces, 18 edges, 12 vertices and 20 fan triangles. The cold native check is separate from browser observation; Canvas face picks are approximate.

## Published development evidence

- [Full receipt](evidence/cad-linear-pattern-count4-2016-physical-2026-10-14/receipt.json) — SHA-256 `404f139c39d12050fa7fa5f9e4d3cf4adee46bf6a90cfe70d49d90f1acdc0682`.
- [Accepted count-4 Top view](evidence/cad-linear-pattern-count4-2016-physical-2026-10-14/top-count4.png) — SHA-256 `44b62e8f6f00695fa8c45b1c1b93a0ccf2649a34e827a8a79efa727d614a5235`.
- [Count-2 change invalidates the prior preview](evidence/cad-linear-pattern-count4-2016-physical-2026-10-14/count2-invalidated.png) — SHA-256 `44b72f90ea0287e082691d41ccea63aa672dceda812828156c24e32777d4f2fd`.
- [Fresh file Open with the fourth copy picked](evidence/cad-linear-pattern-count4-2016-physical-2026-10-14/fresh-open-pick-copy3.png) — SHA-256 `3517f03fec9c3e06fac214c07ad503f8f2ceba1db3dbece36276304cbc7e359f`.
- [Cold native summary](evidence/cad-linear-pattern-count4-2016-physical-2026-10-14/native-open.json) — SHA-256 `d326e22c501a209bb2342311ad0e5dc2ff53ff3680169b6c69639dc59db5b723`.
- [Accepted authored model](evidence/cad-linear-pattern-count4-2016-physical-2026-10-14/accepted-count4-spacing44.cad-model.json) — SHA-256 `29457c0ec62d7f7fbe415c5b8ab239daa1e851b4b829a7b5c43c4a97483f6d40`.

Both sessions requested a missing `favicon.ico` and received 404; no modeling operation failed. Playwright CLI intercepted the file chooser during a code command. Its pending chooser completed with the CLI upload command; this was one product Open attempt. The local receipt retains the first failures and more screenshots/logs. Product source was unchanged.

**Limits:** WebGPU, count-2/count-3 Apply and native/pixel campaigns, automated pixel diff or color/contrast acceptance, STL or manufacturing acceptance, cross-browser and lifecycle stress, and the unavailable Library upload helper were not run. This one count-4 Editor flow does not close broad CAD or release acceptance.
