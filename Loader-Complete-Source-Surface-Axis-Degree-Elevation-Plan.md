# #1411 complete-source Surface axis degree elevation reader

[Issue1411](https://github.com/barocss/barocss/issues/1411). PLANNED, new reader execution UNRUN.

# feat(loader): ingest complete-source Surface axis degree elevation receipts

## State and user requirement

PLANNED Issue; private/public implementation contract and exact author parent will be fixed in this Issue and Wiki before code. The external caller needs to load a saved complete CAD Surface operation result as independent CPU data. The result must retain both sources, both full Models, selected Surfaces, four AST patches, every actual strip receipt and actual whole-validation report. This reader does not elevate or display a Surface. No new reader, codec, provider, evaluator, oracle, build, type or browser acceptance ran during this audit.

## Duplicate check and roadmap

Canonical ALL-state searches on barocss/barocss found no matching Loader card. Exact public producer/validator queries find only CLOSED CAD1401. Loader surface+degree title query finds CLOSED1340, a degree-five Surface display/edit host; elevation title query finds OPEN1398, a Curve reader. CLOSED1374 admits Surface knot insertion with a different schema; OPEN1390 consumes aligned Loft results; CLOSED792 is selected Curve reverse/interval/refinement. Existing1381/1382/1383 Body engines retain their scope. #801 stays HELD. Recheck latest canonical ALL-state once at creation. The current Loader roadmap lacks a complete Surface degree-reader row; Root adds one if this card is selected, preserving historical receipts.

## Actual available native authority

CAD1401 exact native range 317fdf24cfd86277ee441f9b17b82d30e1084302 → 6d60a50894660ea16aa90e9e669219633e370027 is locally adopted at 6ad37b27526ea7e755120dad3d968851f54c9caf; native receipt6101507535 / adoption audit6101537480. Native/adopted leaf packages/barocss-cad/src/source-surface-degree-elevation.ts is byte identical: blob e74e63147eac4853e5b7bdd277089f3241c28c17, SHA256 9f05ae3c0f1b9ea7af85bd8606fca636d4240a9a63bef1559830ffbd05b5c9ff. Actual index exports were read from that immutable adoption. New Loader/native ingestion acceptance remains UNRUN.

Actual public operation is elevateSourceSurfaceAxisDegree; actual whole validator is validateSourceSurfaceAxisDegreeElevation. The latter returns SourceSurfaceDegreeElevationReport ONLY. It safely copies the complete supplied eight-field candidate, checks canonical file size, reconstructs the matching original request once, compares all retained fields using Object.is semantics, and separately snapshots the expected report. Calling a whole validator includes genuine inherited compile/native strip work; do not call it zero-provider work or synthesize an allocation counter.

Request exact SIX fields: source/sourceVersion/surfaceId/axis/targetDegree/maximumObservations. Result exact EIGHT: request/source/originalModel/model/originalSurface/surface/provenance/report. Discriminator is report.schema=barocss-source-surface-degree-elevation-report and report.version=0; no outer schema/version exists. Actual Error/DiagnosticCode are SourceSurfaceDegreeElevationError and SourceSurfaceDegreeElevationDiagnosticCode. Native codes and nested causes remain unchanged.

## Proposed optional API and ownership

Optional @barocss/cad-interop/source-surface-axis-degree-elevation. Proposed parseBaroCadSourceSurfaceAxisDegreeElevation(text:string) and readBaroCadSourceSurfaceAxisDegreeElevation(input:unknown) return exact {native,validationReport,profile,sourceText}. Proposed Read type BaroCadSourceSurfaceAxisDegreeElevationRead and ReadError/DiagnosticCode const+type with INPUT/JSON/OWNED/BUDGET/SCHEMA/NATIVE. Names and final frozen profile/error order are proposals until Root selects the measured contract. No URL, byte input, serializer, renderer, disposal, operation invocation or format autodetection.

Native is the complete independently copied actual SourceSurfaceDegreeElevationResult, not a generated report replacement. Safe own-copy → exact root8/report schema-v0 → ONE matching whole-validator per eligible admission → separate report copy. sourceText is the exact admitted JSON string or null for owned data. Native/report may remain mutable owned data with no aliases across calls or with input; only metadata profile is deeply readonly/frozen. No target flags are added to native/report.

Use a dedicated family strict JSON/descriptor copier derived from the actual adopted old451 algorithm, family names/context and 4MiB byte/UTF16 caps only. Preserve old2MiB codec and existing4MiB Surface insertion codec byte-for-byte. Limits apply raw text AND canonical compact sign-preserving JSON+one newline, before native invocation; one-million value budget is per decode/copy pass, not an invented combined one-million budget. Retain decoded duplicate-key refusal, scalar Unicode validation, finite standard JSON number conversion and original numeric -0, getter0, plain own-data descriptors, symbols/hidden/sparse/cycle refusals, prototype/key quota before descriptor allocation, per-occurrence alias duplication charged each time. Do not add safe-integer or fractional-rounded-integer policies. A RECORD envelope alias/control may meet canonical4MiB before occurrence1M; report actual first BUDGET without claiming isolated work evidence.

## Exact supported native profile and honest fixture coverage

Selected original U OR V degree1..4 elevates exactly once to p+1≤5. Only single Bezier or exact-multiplicity C0 Bernstein chains are admitted on that selected axis. U and V are both supported. Each receipt elevates only its selected axis once and preserves the opposite axis. General lower-multiplicity B-spline elevation and another degree step are outside scope. Native limits: original selected poles≤13, elevated selected≤16, opposite poles≤16, complete net≤256, selected spans≤7, both knot arrays≤22, full Model objects≤16, full source256KiB UTF8/UTF16. Original/end/join poles and negative-zero knots, opposite degree/knots/domain, object siblings and original comments/CRLF/Unicode spelling remain authority. Four nonoverlapping UTF16 AST patches cover selected degree token, selected knots, full control-points and weights; no source writer or lexical normalization. Every provenance strip contains fixedPoleIndex/originalCurve/calculation with complete actual coefficient receipts.

Authentic positives are MAIN U quartic4→5 net5×5→6×5; fresh V quartic4→5 net5×5→5×6; nonuniform U C0 quartic4→5 net9×2→11×2; capacity U quadratic2→3 five-span net11×16→16×16. All FOUR originals have three full Model objects, not sixteen. Capacity uses20/18 candidate knot slots and21×31 stations/651 observations; do not relabel native limit13/7spans/22knots/Model16 as observed fixture coverage. MAIN/V/C0 have15/15/27 observations and5/5/2 complete strips; capacity has16 complete strips/80 span receipts.

At genuine C0 joins, actual SurfaceD1 is a whole point/du/dv evaluation-or-refusal union. Both original/elevated values are null on refused-c0 and BOTH relativeDuDifference/relativeDvDifference are null; no invented one-partial success, normal or smoothing. C0 fixture has3 refused sites (6 original+elevated attempts); capacity has362 refused sites (724 attempts). Preserve u=-0 sign, native reason and complete signed data.

Independent coefficient oracles are DATA, not new matching-validator positives or rerun math. The three retained campaigns have120+120+96=336 ideal coefficient residuals allzero, while rounded stored nonzero counts are96/99/75. Stored residual hashes/actual private strip identities remain separate from ideal exact fractions. Capacity had no full ideal campaign; no new 256net rational audit or exact-stored/global error certificate is promised.

Actual1147 generated-pole edit request binds MAIN candidate source. It edits uIndex1/vIndex2 zMM to0.6544117647058822, then has observed local point change0.012451171875mm. Its request/result are DATA only, not elevation-schema positives and not a new edit invocation. Preserve both full Models and the real edited patch association by reading saved fields; do not regenerate the edit or invent new geometry.

## Exact proposed scope: fifteen paths

1. `packages/barocss-cad-interop/src/source-surface-axis-degree-elevation.ts`
2. `packages/barocss-cad-interop/src/source-surface-axis-degree-elevation-json.ts`
3. `packages/barocss-cad-interop/package.json`
4. `packages/barocss-cad-interop/README.md`
5. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-verify.mjs`
6. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-contract.ts`
7. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/main-u-quartic.result.json`
8. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/fresh-v-quartic.result.json`
9. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/nonuniform-u-c0.result.json`
10. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/capacity-u2-five-span.result.json`
11. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/main-u-quartic.independent-coefficient-oracle.json`
12. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/fresh-v-quartic.independent-coefficient-oracle.json`
13. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/nonuniform-u-c0.independent-coefficient-oracle.json`
14. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/actual1147-generated-pole-edit.request.json`
15. `packages/barocss-cad-interop/examples/source-surface-axis-degree-elevation-native-data/actual1147-generated-pole-edit.result.json`

Arithmetic reader1+dedicatedcodec1+Rootmetadata2+verify/type2+originaldata9=15. Root owns full CURRENT package/README additive edits; implementation workers own disjoint leaves/example/data. No CAD/helper/barrel/kernel/oldcodec/SDK/renderer/root/lock/policy/dependency/version change. The four full result files already contain request/source/strips/patches and both Models; no redundant original/candidate source or full-strip copies are required. Three oracle files and two edit files retain their actual DATA roles.

## Actual input pins

Original directory /Users/user/.barocss-ai/v3/evidence-source-surface-degree-elevation-cad2/demo-output. All nine exact bytes/SHA match native output-manifest.json, total 833271B. No reformatting or fixture regeneration.

| File and role | Bytes | SHA256 |
| --- | ---: | --- |
| main-u-quartic.result.json (complete-native-result) | 46689 | `8031547dbd251a0148bf9b8e655998c9d39f36fa1b1a4c2819853aad5f19e159` |
| fresh-v-quartic.result.json (complete-native-result) | 46783 | `308293ab12cdd80842fa296793d9d5fd127b3c68d797a2acb7a92e3b3e7f2488` |
| nonuniform-u-c0.result.json (complete-native-result) | 47977 | `3253aa9472a911f891c73ecba6b3a89c743d727e3b1dea3df75635be95280d36` |
| capacity-u2-five-span.result.json (complete-native-result) | 650134 | `030915f7da7ea837a3f1b8ecb6499f44905a017f88bf63102c8d9c90a884ff85` |
| main-u-quartic.independent-coefficient-oracle.json (independent-comparison-data) | 8028 | `0dbd0b6b63afde0389b44c606e4a20f14268289db5631a0b9a93f41e51a57a0b` |
| fresh-v-quartic.independent-coefficient-oracle.json (independent-comparison-data) | 7974 | `0e595193956b9797184e26872560a0e5a05c26eb7b0ba6e6bbabe6dc0aaee9f8` |
| nonuniform-u-c0.independent-coefficient-oracle.json (independent-comparison-data) | 6536 | `20b18436998c3cc27c6512e47157be4dccc6c6e310b78eccbfc590eb5e42ee1f` |
| actual1147-generated-pole-edit.request.json (actual1147-edit-provenance-data) | 2190 | `245388d5d0b1989275516b8b65cf79080bf70e0324854424d8ba44d99fb0eb07` |
| actual1147-generated-pole-edit.result.json (actual1147-edit-provenance-data) | 16960 | `6fe351c48b507b89c385875d270707e3af9676209eaba82d426048d4a0e3eed6` |

## Start conditions and one bounded acceptance flow

1. Root rechecks duplicates, selects Issue/Wiki and actual clean immutable author containing the adopted native leaf, trusted C0 coefficient helper and public barrel with compatible original closure. Availability does not imply consumer pass; pending composed UI/file/recovery does not require producer replay.
2. Node22/offline frozen install and fixed before/after hashes/current full maps; own CAD/Interop dist absent before source FIRST. Preserve available author/WIP trees and raw donor pins. Fix all names, caps, path list, raw error order and exact named controls in Issue/Wiki before code.
3. Small private prerequisite proposed: four literal complete originals → safe decode/owncopy → one matching whole validator each; three fixed independent native tamper controls (candidate source append, MAIN degree-patch replacement, C0 refusal reason) with accepted prior values/refs/pins retained; seven representative strict JSON/owned/quota controls, no provider campaign. Preserve exact primary SourceSurfaceDegreeElevationError OWNED/cause or actual refusal reason, without inventing a code. Signed native-only cold save/redecode does not call native again. Root freezes measured counters, not predictions.
4. Public single source/file flow then actual emitted flow: each of four files gets text parse, owned read and fresh saved full-native reopen, retaining whole native/report/profile/sourceText and all Object.is signs/arrays/Models/strip receipts. That is twelve proposed successful admissions per MODE, one native call per eligible admission; the fresh reopen is a new public read and must not be mislabelled zero-native private cold decode. Native tamper/codec/early-schema named controls and attempt counts fixed after private preparation. Check no getters/aliases/mutation, accepted results after each refusal, full native savedfile byteSHA equal, three DATAoracles and actual1147 associations unmodified. One flow per MODE; do not replay author40refusals or128 outputs.
5. Ordinary publicsource resolver before ownbuild, actual publishedJS path resolver with0ownsrcfallback afterward, affected build/type/lint once, strict selected published NodeNext declarations and meaningful same-value readonly profile canaries. Typed native Result/Report are actual CAD types; sourceText exact string|null, profile literals deeply frozen. No fake engine/camera/GPU evidence. Source/emitted signed complete results identical; normalize only operational path/time records, never native IDs, number signs or source text.
6. Record actual first failure/reason/repair/raw outputs, direct attempt ledger versus inherited native work, exact parent→child15paths and scoped current-full aggregate adoption in Issue/ONE674/Wiki. Product native completion, exact code adoption, current composed1254/674 UI/SaveOpen/recovery and npm publication remain separate. No remote productpush/PR/npm/deploy/release; #801 held.

## Limits of this draft

Only read-only Git/GitHub/Wiki/source and pure saved JSON/hash inspection ran. A static audit once read edit patches at report.patches, causing TypeError; actual edit has top-level patches and the inspection was corrected. This is a saved-data audit harness error, not a native or consumer failure. Native author passed existing build/source-flow; the new reader/codec/source-emitted/type/freshprocess acceptance remains UNRUN. Root owns final Issue creation/Wiki updates and FIRST execution.

## Root planning record

2026-10-11: Root read the full draft and independent static review. Current ALL-state canonical title queries found CAD628 and GPU1409 only, with no duplicate Loader reader. This Issue records future work; it does not claim new reader execution or select a product implementation parent. #1382 native/public completion proceeds first, and #1390 public implementation is next. Original CAD1401 failures and successful adoption remain linked above.
