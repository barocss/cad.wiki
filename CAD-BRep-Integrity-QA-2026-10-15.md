# CAD B-Rep integrity: restricted plate-hole Solid QA — 2026-10-15

Issue [#1656](https://github.com/barocss/barocss/issues/1656) tracks bounded B-Rep integrity. [PR #2025](https://github.com/barocss/barocss/pull/2025) merged at `373aeaf8a7905f207473ba936833891691efd6ac`. Its focused tests qualify the stored-rational plate-hole Solid after an authored CAD file and Native bundle round-trip. They also reject a reversed top cap, a broken directed inner loop, and sampled display preview input. [PR #2027](https://github.com/barocss/barocss/pull/2027) exposes the existing known-Solid qualifier through the CAD package root; it was open when this page was written.

## Physical file check

The tested source head was `2f6b34d562198db3f70984cca7a0df4324f37951`, which combines the #2025 merge with the #2027 public API change. Node 22 built the CAD package. The check imported `packages/barocss-cad/dist/index.js`, authored a plate-hole CAD document, wrote the CAD and Native JSON files to disk, reopened each file, and qualified the original Native bundle through the public root API. The reopened result matched the original report. The receipt reports `PASS`, `physicalDiskRead: true`, and `reportParity: true`.

The qualified body has 7 faces, 15 edges, 10 vertices, 9 loops, genus 1, and one material component. The report marks Solid topology and embedded stored geometry certified for the `restricted-stored-rational-plate-hole-solid` family, with authority from its stored coefficient mathematical model.

## Original evidence

- [Full receipt](evidence/brep1656-disk-flow-2026-10-15/receipt.json) — SHA-256 `80c2cfc4ea4996591f08b7580734a3a5d2161265598d65b85f9a8b820bf17178`.
- [Authored CAD file](evidence/brep1656-disk-flow-2026-10-15/mounting-plate.cad.json) — 538 bytes; SHA-256 `a4376d9dfd4ff26bc29d6b633879591ae40a2f25ffe04322dd3c1814f4745c84`.
- [Native source file](evidence/brep1656-disk-flow-2026-10-15/mounting-plate.native.json) — 304 bytes; SHA-256 `3da3cccdd5beacf83b9c638e7709d04c51ae47c5b33534eaf3a174b90b7cc52c`.

## Boundary

The public API retains its admitted Solid validators. Wire, Sheet, and Shell requests return typed unsupported diagnostics for incidence, orientation, trim, and closure. This check does not certify those kinds. A sampled preview is not accepted as certified source geometry. This record does not establish general B-Rep integrity, arbitrary Solid families, an installed `npm pack` consumer, browser behavior, manufacturing tolerance, or release acceptance. The existing package export points to source TypeScript; external Node 22 import from a packed tarball remains unverified because it fails with `ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING`.
