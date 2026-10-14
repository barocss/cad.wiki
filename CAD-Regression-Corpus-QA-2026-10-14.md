# CAD regression corpus QA — 2026-10-14

Issue: [#1661](https://github.com/barocss/barocss/issues/1661). Adopted by [PR #1682](https://github.com/barocss/barocss/pull/1682) at `16d83133b7c70dd94180b6501fe1d854461c029d`.

A clean detached checkout of develop `cb7298bf3fb5cc119c2b907bb6625ad9965fa4c4` ran Node 22.22.0 and pnpm 10.11.0. The affected `@barocss/cad` library build passed. The argument-driven `qualified-solid-regression.mjs` CLI then used the actual source, JSON input and receipt output paths. Its positive case certified the exact axis-box solid with volume 30 mm³, area 62 mm² and a closed shell. The corrupted duplicate first edge-use sense was refused with the recorded association diagnostic. Both commands exited zero.

- [Verification record](evidence/cad-regression-1661-2026-10-14/verification.json) — SHA-256 `41f27f318e20b18ecc265bc51657c7df83d7fdb239ee040e372538bf6d2ccd6b`.
- [CLI receipt](evidence/cad-regression-1661-2026-10-14/qualified-solid-regression.receipt.json) — SHA-256 `cf77b4501f7293ca01ad67e3421767b51dcefd11f7fb71c0b3a685d19a089f2b`.
- [Source](evidence/cad-regression-1661-2026-10-14/axis-box.css) — SHA-256 `3e914e94f2a853d5ba7f8788c744ac02dcf309186c021ff8125ae39623e237a5`.
- [Input JSON](evidence/cad-regression-1661-2026-10-14/box-shell-input.json) — SHA-256 `acb9a27c2a783e9cd1ad90eab3975c2c73a12eb0c74fc84e7ef3a5e7ef6b2651`.
- [Build output](evidence/cad-regression-1661-2026-10-14/build.stdout.txt) and [CLI output](evidence/cad-regression-1661-2026-10-14/qualified-solid-regression.stdout.txt).

This proves the scoped clean-checkout native positive/refusal replay. Document roundtrip, browser and Loader status remain unrun in this receipt and are not certified by #1661 closure.
