# CAD direct and one-chamfer Split physical QA — 2026-10-15

Issue [#2022](https://github.com/barocss/barocss/issues/2022) extends the normal CAD Editor Split command from [#2018](https://github.com/barocss/barocss/issues/2018) to a rectangular blank and a blank with one front chamfer. The tested source was the adopted develop commit `e52aafadc22d6d4b615d9793169b3d0d2f3df880`; [exact-head CI](https://github.com/barocss/barocss/actions/runs/38589793890) passed. Product source was not changed during this QA.

A headed Chrome 155 session opened the local source CAD Editor on Apple M3 Max with WebGL2. The tester used the actual UI to create a 32 × 24 × 8 mm rectangular part at the XY origin, selected Extrude 01, and used MODIFY → Split part at model X = 16 mm. The Native preview showed 3,072 mm³ for each side. Apply created `m2_neg` and `m2_pos`; separate Canvas clicks picked the two outputs. Undo restored the original one-body part and Redo restored both outputs. History moved 2/2 → 1/2 → 2/2.

In the second path, the tester applied a 1 mm front chamfer to the same blank. The pre-Split Native part was `m2_kept` with measured volume 6,128 mm³. Split at X = 16 mm previewed 3,064 mm³ for each side. Apply created `m3_neg` and `m3_pos`; separate Canvas clicks picked both outputs. Undo restored the one-body chamfered part and Redo restored the two outputs. History moved 3/3 → 2/3 → 3/3. The original face lineage shown in Inspect was `m1_t/m1_t_f`. Both browser paths showed the visible split seam.

## Evidence

- [Full receipt](evidence/cad-2022-physical-2026-10-15/receipt.json) — SHA-256 `1b4e0abde45ad531d69b98f4b29f98614f8792e8ec107aa1ae9fabb395528900`.
- [Accepted blank Split screen](evidence/cad-2022-physical-2026-10-15/original-playwright-cli/page-2026-10-14T15-43-48-158Z.png) — SHA-256 `75d7977188e873afb9eb2a933353ef39a68ca908f1c6921fa43584b1bab944e6`.
- [Accepted one-chamfer Split screen](evidence/cad-2022-physical-2026-10-15/original-playwright-cli/page-2026-10-14T15-46-03-403Z.png) — SHA-256 `808aabeae34b8a032386994b2b29b531eb83be7d930df672e7e10fc97c1204ab`.
- [Original browser snapshots and console](evidence/cad-2022-physical-2026-10-15/original-playwright-cli/) are retained with individual SHA-256 values in the receipt. The only browser resource error was missing `favicon.ico` (404); product console errors were zero.

One browser automation click used an expired element reference after Replace had already succeeded. A fresh snapshot showed the expected blank. No product failure was observed.

**Scope:** These are the two new #2022 prefixes on one local WebGL2 source build. Canvas face picks are approximate. The earlier #2018 physical QA covers the shared two-bevel Split and file Save/Open path; it was not rerun here. Other shapes, axes, WebGPU, manufacturing, installed consumer behavior, and release acceptance remain outside this check.
