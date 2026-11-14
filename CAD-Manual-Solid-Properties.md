# Native Solid mass properties

## Status

[#1112 native receipt](https://github.com/barocss/barocss/issues/1112#issuecomment-6091937301) records first build and first actual source/API/file/compiled flow passed at `3d765753fffc1b7ab74f98b8dad36030b6cc46b7`:11cases/28refusals/getters0. Geometry is the admitted integer-cell Solid from the current AxisBox Boolean. Integration display/file/recovery and publication are separate.

## API

```js
const result = cad.measureAxisBoxSolidBooleanMass(boolean, {
  densityKgPerM3: 1000,
  maximumCells: 27,
});
const report = cad.validateAxisBoxSolidBooleanMass(result);
```

`boolean` is the complete current owned Boolean result. The operation validates it once and retains all sources, Models, native Face/Shell/Body/material proof. Result fields are boolean/options/bodies/total/report. Each Body measure uses its original Body ID; total uses bodyId:null. No geometry is moved or reconstructed under a fake extrusion family.

Options require positive finite density at most1e6kg/m3 and the fixed cell limit27. Density is uniform and caller-declared. Units are masskg, centroidmm, centroidal inertiakg*m2. Empty material has mass0 and null centroid/tensor, with no positive-definite claim.

## Exact integration and output conversion

Only occupied cells contribute. Cell volume, first coordinate moments and second/cross moments are exact fractions. Total centre is first moment/volume. Subtracting the centre's outer product gives exact central second moments. Multiplying by declared density and exact integer divisors1e9/1e15 produces mass and SI inertia. This avoids overlapping operand double-counting and floating cancellation for translated geometry. Cavity removal and disconnected parallel-axis terms follow the actual cells.

Returned mass, centre and six symmetric upper-triangle tensor entries use nearest-even conversion. The lower entries mirror the upper bits. Each final value retains its exact absolute conversion error and the least upward binary64 error bound. Exact zero is+0; nonzero underflow refuses. Both the exact and stored binary64 tensors must have positive leading principal minors for nonempty material. This certifies the admitted coefficient model and the reported matrix, not an arbitrary floating geometry evaluator.

## Verified examples

| Example | Evidence |
|---|---|
|10x20x30mm box, density1000|mass0.006kg, centre[5,10,15]mm, tensor diag[6.5e-7,5e-7,2.5e-7]kg*m2|
|Density2000|exact mass and tensor double|
|Overlapping union|occupied material counted once|
|Cavity|outer-minus-inner centre/moments agree|
|Disconnected/severed Bodies|per-Body and total parallel-axis identity agree|
|Translated asymmetric difference|exact central moments and stored tensor unchanged|
|Empty/subnormal density|mass0 and null centre/tensor|
|Nonempty subnormal density|actual REPRESENTABILITY underflow, old result/files retained|

Independent BigInt endpoint-polynomial integrals compare all cell/raw/central/SI fractions. Exact/stored principal minors and nearest/upward conversion witnesses agree. Saved sources, requests, full results and compiled public exports reconstruct identically.

## Limits and failure

At most27cells,2Bodies plus total,60logical final/error conversions and3840search steps. Private arithmetic remains bounded to200koperations/GCD,8192-bit integers and5000-character fractions. Own copies use1Mvalues/depth64/arrays8192/fields64/strings262144, with no getter execution or sparse/foreign/cyclic data. Actual maxima were56757operations,9416GCD steps and42float conversions. New root D0/D1/source calls are0; inherited parent work remains in the full proof.

INPUT/BUDGET/BOOLEAN/BINDING/REPRESENTABILITY/OWNED diagnostics preserve actual parent causes. Whole owned validation rebuilds every moment, SI value, error, PD witness and count. Invalid density, stale parent, altered values or exhausted limits fail atomically.

## Remaining work

[#1118](https://github.com/barocss/barocss/issues/1118) will analyze principal moments and axes for the stored tensor. Its repaired native build and actual flow are now verified; integration/consumer stages remain separate. Nonuniform/physical material density, arbitrary curved/rotated/floating Solid properties, physics pose conversion, manufacturing tolerance and general eigenvector/global-error certification remain separate.

## Local code availability — #1112

Native `3d765753fffc1b7ab74f98b8dad36030b6cc46b7` is adopted at local develop `3cf860756a1ef4a26fdf3d2f904e4deee2a43336`. The first-parent delta contains four owned paths, and every adopted file blob matches the native child. Status: **merged; integration validation pending**.

The native first build and new source/API/file/compiled flow passed11measures/28refusals/getters0. Actual observed float conversions reached42; the separate logical final/error conversion ceiling is60. Exact/stored tensor PD and conversion-error witnesses remain preserved. Empty mass0/null centre/tensor carries no PD claim. Declared density is not physically certified.

This update verifies Git/source adoption only. No new integrated build, screen, Save/Open, recovery, physics-pose or renderer check is claimed. Dependent native work may use the actual merged provider. [#1118](https://github.com/barocss/barocss/issues/1118) remains selected for principal analysis; no implementation or native pass is claimed.

## Stored Solid tensor principal analysis: frozen contract — #1118

[Contract](https://github.com/barocss/barocss/issues/1118#issuecomment-6092071388) freezes clean native base3d765753fffc1b7ab74f98b8dad36030b6cc46b7 and four owned CAD/example paths. `analyzeAxisBoxSolidPrincipalInertia` validates the complete owned1112mass once, selects total or an explicit Body, and retains the exact moments/conversion errors/PD proof plus the complete selected measure. The old normal-prism principal API remains unchanged.

Numerical authority is the selected STORED symmetric kg*m2 tensor. Bounded Jacobi rotations retain actual pivots, raw annihilation/similarity/residual traces and reconstruction checks. Limits are64rotations and disclosed residual/cluster tolerances. Sorted moments and canonical right-handed unit axes keep an explicit sign policy; repeated/near-repeated moment clusters indicate nonunique local representatives. Empty total material returns no eigensystem. Exact-geometry eigenvectors/global floating error/manufacturing/physical pose remain unclaimed.

The completed contract required one affected build and one NEW source/API/file/cold/owned/compiled flow to check analytical diagonal, actual off-diagonal, Body selection, disconnected total, repeated and near-repeated clusters, density scaling/translation/empty and real iteration-budget failure. The native pass is now complete; see the current #1118 receipt below.

## Stored Solid principal analysis: native complete — #1118

[Native receipt](https://github.com/barocss/barocss/issues/1118#issuecomment-6092199194) records clean `bff08ca1c3cbf95243997f834db41c082ca872b8`, exact four-path range from3d765753fffc1b7ab74f98b8dad36030b6cc46b7. First affected build passed. First new flow stopped at an overlong Boolean fixture prefix; a fixture-only rename then passed the same build/flow. First logs/output remain preserved. Ten cases/46refusals/getters0, source154/runtimeJS155/eight public names, original sources/exact mass/conversion/PD/cold/compiled evidence passed.

The analytical box gives sorted[2.5e-7,5e-7,6.5e-7]kg*m2 and axesZ/Y/-X with zero rotations. Actual asymmetric/disconnected and near-cavity matrices use2rotations. Body selection, density scaling and translation agree. Repeated and near-repeated clusters explicitly mark nonunique observed axes. The genuine1000cube-minus1mmoffcentre-cavity case uses the declared1e-8 relative threshold; largest normalized reconstruction residual is4.257e-16. Empty returns no eigensystem. These are observed stored-tensor residuals, not rigorous global floating or exact-geometry eigenvalue/axis bounds.

Old prism principal and all geometry/mass providers remain unchanged. One actual owned1112validation retains the full selected measure and exact/conversion/PD proof. Pivots, raw annihilation, similarity traces, unit/orthogonality/right-handed checks, sorted moments/sign policy and cluster state reconstruct from saved requests/results and actual compiled exports. Genuine zero-rotation budget failure on an off-diagonal tensor is atomic. Native completion/merge/integrated display-file-recovery remain separate.

CAD created and selected [#1125](https://github.com/barocss/barocss/issues/1125), explicit rigid-frame centroid/inertia for this owned mass family. First scope is proper signed-axis rotations and bounded translation with explicit target frame and SI parallel-axis conversion. Existing assembly point placement is not inertia transformation or whole-Solid assembly binding; those dependencies remain explicit. Contract preparation only; no1125 code or native pass is claimed.

## Principal API

```js
const result = cad.analyzeAxisBoxSolidPrincipalInertia(mass, {
  selection: {kind: 'total'}, // or {kind: 'body', bodyId}
  maximumRotations: 64,
  scaledResidualTolerance: 1e-12,
  degeneracyToleranceRelative: 1e-10,
});
const report = cad.validateAxisBoxSolidPrincipalInertia(result);
```

The complete owned mass is authoritative; the numerical operation analyzes its selected stored symmetric SI tensor. Results retain mass/options/measure/principal/report. Raw exact moments and conversion errors are not replaced by eigenvalue estimates. First two axis signs follow dominant XYZ components; the third completes the right-handed basis. Exact zero components are+0. Clusters identify observed nonunique local representatives, not persistent geometry axes. Missing Body and invalid options refuse; empty total has no axes. Rotation budget0 is legal for a diagonal tensor and fails for unresolved off-diagonal work.

## Local principal code availability — #1118

Native `bff08ca1c3cbf95243997f834db41c082ca872b8` is adopted at local develop `1a348c7771c01919ad53768ac1aea9300b619a2e`. The first-parent delta contains four owned paths, and all adopted file blobs match the native child. Status: **merged; integration validation pending**.

The native first build passed; the first flow's overlong fixture prefix and label-only repair remain preserved. The same build/flow retry passed10cases/46refusals/getters0. Stored-tensor Jacobi observations, full parent exact/conversion/PD proof, empty null state and cluster/nonunique-axis semantics remain separate. Two observed rotations and residual checks are not rigorous global eigenanalysis, physical pose, manufacturing or renderer certification.

This update checks Git/source adoption only. No new integrated build, screen, Save/Open or recovery run is claimed. Dependent native code may use the actual merged provider. [#1125](https://github.com/barocss/barocss/issues/1125) remains selected for explicit rigid-frame mass transformation; no implementation or native pass is claimed.


## Explicit signed-axis frame API — #1125

```js
const result = cad.transformAxisBoxSolidMassFrame(mass, {
  selection: {kind: 'total'}, // or {kind: 'body', bodyId}
  pose: {frameId: 'target', matrix: [
    0, -1, 0, 100,
    1,  0, 0, -200,
    0,  0, 1, 300,
    0,  0, 0, 1,
  ]},
  maximumConversions: 32,
});
const report = cad.validateAxisBoxSolidMassFrame(result);
```

The complete owned mass is validated once. Options retain the original pose bits and independent named target frame. Row-major4x4 matrices multiply column vectors; rotation admits exactly24proper signed-axis permutations and translations admit safe integer mm with absolute<=1e6. Numeric last row is[0,0,0,1]. Frame labels are ASCII1..48, not inferred assembly identities. Reflection, scale, shear, arbitrary angles, invalid translation/selection/options and malformed parent refuse.

Results retain mass/options/measure/posed/proof/report in independent copies. Parent exact canonical fractions are numeric authority. C'=R*C+t, Ic'=R*Ic*R^T, and Io'=Ic'+M*(norm(C')^2 identity-C'*C'^T)/1000000 use exact SI conversion. Volume/mass stay unchanged. Final nearest-even values retain exact absolute errors and least upward binary64 bounds. Symmetric upper-triangle entries mirror to lower; generated exact zero is+0. BOTH exact and stored centroidal/origin tensors must have three positive leading minors. Nonzero underflow or lost stored positive definiteness refuses REPRESENTABILITY, without repair/fudging. Empty total has mass0/null centre/tensors/PD; an empty Body cannot be selected.

Frozen limits32logical final/error conversions,2048search steps, centroid components<=1e7mm and unchanged private rational200koperations/200kGCD/8192bits/fraction5000characters. Nonempty counts16+16, empty1+1; exact zero performs no float search. Direct new native D0/D1/source-compilation calls0 apart from inherited parent owned validation work.

[Native receipt](https://github.com/barocss/barocss/issues/1125#issuecomment-6092429679) records clean `d8a49733bf96382b4724b198ce06469e53c20f3a`, FIRST build/newflow0,33cases/61refusals/all24proper rotations/getters0/source155/JS156/public8. Independent exact dense matrix/parallel-axis/nearest/upward/PD audit, signed-zero JSON/cold/compiled and atomic prior-file retention passed. Native implementation is complete and handed to Integration; local merge and integrated checks remain separate. This API does not bake posed geometry, bind a whole-Solid assembly instance or certify arbitrary-angle/general curved Boolean, physical dynamics, material/manufacturing/rendering.


## Local signed-axis frame code availability — #1125

Native `d8a49733bf96382b4724b198ce06469e53c20f3a` is adopted at local develop `402e7922a67e65c78d0fab371c9e7c79e9dd5b02`. The first-parent delta contains exactly the four owned paths, and every adopted file blob matches the native child. Status: **merged; integration validation pending**.

The native FIRST Node24 build/newflow33cases/61refusals/all24proper rotations/getters0 remains preserved. This update checks Git/source adoption only. No new integrated build, screen, Save/Open, recovery, whole-Solid assembly, physical pose or renderer check is claimed. Explicit signed-axis properties are available for dependent implementation; arbitrary rotated/curved/cylindrical Boolean remains open. Existing [#1129](https://github.com/barocss/barocss/issues/1129) remains selected for authored source/dimension/operation regeneration; contract preparation only.


## Mass-frame demo identity correction — #1125

[Correction](https://github.com/barocss/barocss/issues/1125#issuecomment-6093004736): actual demo commitd8a49733 author/committer email is easylogic@gmail.com, not cyberuls@gmail.com stated in the native receipt. Core2597d920/barrelc47b6cee use the required cyberuls@gmail.com. Actual immutable metadata is now verified. Preserve handed/merged SHAs; do not rewrite history. Exact native files/Node24 first33case/61refusal flow and local merge402e7922 remain unchanged; integration validation remains separately pending.


# #1474 native implementation verified; local adoption pending

Immutable native parent `823bb697064a3e45edcfa14138bbd31e74a6889b` → clean child `2e85f26a8398ea2004df00b61b915811d212f89e` on `codex/cad2-rectangular-face-extrusion-body`. Exactly five frozen product paths changed. First affected CAD library build and ONE source/API/file flow both exited 0. No native failure or retry. Selected contract was published before code at Wiki `10e59ca`.

Actual complete #1417 width Face → complete #1433 extrusion → fresh existing #1301 qualified material Body passed for 100×5×10 and 100×8×12 mm. Exact volumes are 5000 and 9600 mm³, residual 0. The new restricted material Body has 8 vertices, 12 edges, 6 Faces, 24 Uses, source catalogs 16+2, outward material and whole occupied-region authority. Old abstract Shell flags remain false. Exact whole stored-coefficient correspondence binds all 6 Face images, 12 Edge images and 8 corner classes to actual parent Source/Model contexts, domains and orientations. Degree-elevated actual Body supports are checked through complete polynomial coefficients; no corner-only certificate or geometry mutation.

Each construction performs one full parent validation and 13 new existing factories: 2 ruled supports, 2 sections, 2 bindings, 2 walls, cap, base, ends, volume and qualified Body. All 208 planned identities are reserved first. Full parent and intermediate receipts remain. Main/edited root rational operations are 130334/129639, gcd steps 15485/14790, observed bits 87/88; limits 200000/200000/8192. Root source compilation, native D0/D1 and rational float conversion are 0. Actual inherited Body source compilation 2 and point evaluations 24 remain separate. This is not zero transitive work or zero ordinary Float arithmetic.

Raw full sources, full request JSON, fresh public construction, independent full owned reconstruction and emitted public API passed. Runtime 4 and type 4 names are present; private proof is not a barrel API. No #1433 public codec was invented. Full cold source compilation count is 76 across the SAME flow. The independent small coefficient oracle uses 146289 operations, 9118 gcd steps, 54 bits. The two result envelopes are 1085298/1076202 bytes; request envelopes 329844/325976 bytes. Each result has 93731 own values and depth 16.

31 refusals include 18 non-noop owned mutations, separate sparse owned refusal, getter refusal with 0 invocations, cycle, actual parent/source/identity/budget checks and atomic prior-data/file retention. Genuine old parents at distance 5001 and raw derived section weight 4000000 were actually built and validated, then the bridge refused DISTANCE and REPRESENTABILITY respectively. No upstream refusal was relabeled. Valid aggregate request/result overflow remains explicitly untested. Direct old Vmax/reverse-X wall reuse is a static unsupported route, not a newly executed native failure.

179 output artifacts, 202 actual CAD source inputs without a private parser bridge, 406 emitted JS/declaration files, 400 inherited runtime files unchanged and all 15 inherited source providers unchanged. Exact blobs, logs, runtime, hashes and manifests are at `/Users/user/.barocss-ai/v3/evidence-rectangular-face-extrusion-body-cad2/native-handoff.json`, `checkpoint.initial.json`, `output-manifest.json` and `runtime-closure.initial.json`.

Admission is limited to forward unit-chart XY rectangles at base Z0 with positive Z extrusion, distance ≤5000, unchanged producer conditions and exact raw derived weight in [1e−6,1e6]. Some otherwise valid old parents can refuse. Request 4MiB/result 8MiB/own 4M are refusal limits; unchanged child Source/Model/Body limits remain. Generic Solid, curved/rotated Faces, Boolean, manufacturing, welding, Viewer/Editor, project codec and release remain outside this native result.

Native availability notices to Integration and Planner were tool-accepted. Actual local adoption remains pending. KEEP #1474 OPEN until fixed local adoption is independently verified; parents #534/#536/#503 remain open. No product push, PR, publication, dependency or release change.

[Native receipt](https://github.com/barocss/barocss/issues/1474#issuecomment-6106118635).


# #1474 exact local adoption independently verified

Native `823bb697064a3e45edcfa14138bbd31e74a6889b` → `2e85f26a8398ea2004df00b61b915811d212f89e` adopted once at local develop `cfd3e827e4656a3cfa9eeee7c68e7452940fe634`. Actual Integration acknowledgement received. Fixed local Git independently verifies all three new files, preserved additive index/README and all15 inherited providers:20/20 checks passed. No native validation replay.

FIRST native build and ONE real source/API/file flow passed0/0. Real full source width Face→extrusion→fresh existing restricted material Body has exact volumes5000/9600mm³ and whole six Face/twelve Edge/eight corner correspondence. Old abstract Shell flags remain false. Full raw sources/requests/owned/cold/emitted public8 names,31refusals/18non-noopowned/getter0,179outputs/202CADsourceinputs/406runtime/400inherited unchanged remain preserved. [Native receipt](https://github.com/barocss/barocss/issues/1474#issuecomment-6106118635).

Scope is complete as a native bounded leaf after actual local adoption. Root global build/UI/file/recovery, Viewer/Editor, generic/curved/rotated Solid, valid aggregate overflow and release are separate and unclaimed. Parents #534/#536/#503 stayOPEN. New #1485 authored three-node materialBody graph is isolated four-path WIP, not yet built/run. Both verified availability notices were tool-accepted. Current author checkout, branches,1485WIP and all previous receipts remain preserved. No product push/PR/publication/release.

[Verified adoption receipt](https://github.com/barocss/barocss/issues/1474#issuecomment-6106238834).


# #1485 native saved material-Body graph verified; local adoption pending

Exact native parent `2e85f26a8398ea2004df00b61b915811d212f89e` → FIRST `ad0c38b9fdbeeacbabe6207352c69f7b0271855b` → bounded repair `d5decae7468f24f06d697db8cfc7aa2096e85487`, clean branch `codex/cad2-source-line-width-material-body-graph`. Exactly four frozen paths: new graph leaf/demo, additive CAD index/README. Selected exact contract was published before code at Wiki84882ca. Existing #1442 format and all providers remain unchanged.

FIRST affected build0/ONEflow1 failed on a demo comparison of identical503 planned IDs with different end-Face traversal order. Two partial artifacts, all408 observed emitted files and logs/hashes remain preserved. The distinct repair changes only the new leaf's two-line inevitable Body evaluationId/profile local-parent preflight and the demo's exact membership/count/uniqueness checks plus two corresponding active/suppressed controls. It changes no numeric profile, geometry, recipe caps or old provider. SAMEretry1 affected build0 and ONEsource/API/file flow0. [FIRST receipt](https://github.com/barocss/barocss/issues/1485#issuecomment-6106309809).

The new literal Source0 three-node graph retains complete width→extrusion→fresh restricted material Body results and all actual source-qualified bindings. Seven revisions pass: width5/height10→5000mm³; width8→8000; height12→9600; suppressed→no extrusion or Body; resume→9600; width6 on fresh public Open→7200; equal-value edit→7200 with new revision and no changed producers. Full native material/cube proof, six whole Face/twelve Edge/eight corner correspondence,208 Body identities, old abstract Shell false flags and qualified catalogs16+2 remain. General Solid/feature graph/Boolean and Viewer/Editor are not certified.

Each public update reconstructs and compares its full prior state ONCE, then privately applies selective work. Width changed-feature calls are1/1/1, height0/1/1, suppress0/0/0, resume0/1/1 and no-op0/0/0. Prior active cold calls1/1/1, prior suppressed1/0/0 are separate. Material feature call1 retains #1474's one full parent validation+13 new factories and inherited source/sampler/rational work. Current Report is deterministic retained state, equal to fresh current reconstruction; Transaction alone reports actual prior/changed work. No old1442 API call or retagged old graph result.

Public runtime8/type8 all16 names and emitted evaluate/owned/update/update-owned/serialize/parse pass. Canonical authored intent files are each3578UTF8 bytes (3572UTF16), with fixed root order/sorted nested keys/negative-zero preservation/newline/hash. Public fresh parse rebuilds complete material results; fresh re-edit and second save/Open pass. Raw source/comments/Unicode/CRLF/signed values/siblings and every prior file/result remain unchanged. Strict parser is reused without widening or demo bridge.

56 refusals include14 non-noop current-owned and7 update-owned controls (21total), getter calls0, real source/refs/ID/cap/revision/codec controls and atomic prior-state retention. Planned roles26+269+208=503 remain unique and exact, including suppressed collision controls. Body evaluationId profile controls refuse IDENTITY in both active and suppressed states. Actual valid suppressed width100/height100 intent resumes through real extrusion and then fails MATERIAL→REPRESENTABILITY for raw derived weight4000000; its prior state and all accepted Bodies/files remain unchanged. This is an actual child refusal, not a fabricated parent or relabeled root code.

313 artifacts,203 actual CAD source inputs/no private parser bridge,408 emitted JS/declarations,404 inherited runtime files and20 source providers unchanged. Actual separate flow work: six updates, six current cold oracles,21 current-owned and13 update-owned attempts,135 distinct exactsource/Model cold compilations, three serializations/two parses plus one replay of each of six emitted public operations. No native sampling or rational kernel campaign is added by the demo.

Full main authored/request/result sizes are3578/3749/1466206UTF8 bytes. Active results have124672 own values; suppressed result42118UTF8/3086own values. Actual update sizes range49253..1461952UTF8,3367..125023own values. Authored/request2MiB,current16MiB,update32MiB and currentown4M/update8M are refusal limits; valid aggregate overflow witnesses remain untested. Complete repeated parents count, with unchanged oldSource262144/Model16/perchild limits. Height≤5000 is checked even suppressed; actual Body weight/source/geometry limits can still refuse resume.

Evidence `/Users/user/.barocss-ai/v3/evidence-line-width-material-body-graph-cad2` preserves native-handoff.json/checkpoint.initial.json/checkpoint.retry1.json/first-failure-manifest.json/output-manifest.json/full runtime/logs/saved source/codec files/exact blobs. Native availability notices to Integration/Planner are tool-accepted; actual local adoption remains pending. KEEP #1485 OPEN until fixed local adoption; parents #534/#536/#503 remainOPEN. #1474 native local adoptioncfd3e827 was independently verified20/20 and its bounded issue is CLOSED. No product push/PR/dependency/release or consumer/globalRoot claim.

[Native receipt](https://github.com/barocss/barocss/issues/1485#issuecomment-6106367010).


# #1485 actual local adoption independently verified

Exact native parent `2e85f26a8398ea2004df00b61b915811d212f89e` → FIRST `ad0c38b9fdbeeacbabe6207352c69f7b0271855b` → repair `d5decae7468f24f06d697db8cfc7aa2096e85487` adopted once at local develop `7fc744e3868efba737f3beaffe531cc20de1b68d`. Actual trusted Integration acknowledgement was received. Fixed local Git confirms both new files match native bytes, current CAD index/README remain complete with exact native suffixes, and all20 providers match immutable source. All24 checks pass in adoption.json. No native flow was repeated.

FIRST build0/flow1 (same503 IDs/different inventory traversal), complete first logs/two partial artifacts/408 observed runtime files and narrow two-line Body/profile local-parent guard plus dedicated demo repair remain. SAMEretry1 build0/ONEflow0 proves seven current revisions5000/8000/9600/null/9600/7200/7200mm³, exact full material/source/cube receipts and coupled suppression. Selective width1/1/1,height0/1/1,suppress0/0/0,resume0/1/1,no-op0/0/0 remain separate from one actual prior cold phase. Whole current/update owned replay and actual public16 API/codec Save/Open/re-edit passed. [Native receipt](https://github.com/barocss/barocss/issues/1485#issuecomment-6106367010).

56 refusals/21 non-noop owned/getter0, actual material resume REPRESENTABILITY cause and all prior source/data/files remain. 313 artifacts/203 CAD source inputs/no parser bridge/408 emitted files/404 inherited runtime unchanged/20 unchanged providers are preserved. Authored3578/request3749/mainresult1466206UTF8 are separate. Whole2/16/32MiB andown4/8M remain refusal bounds; valid aggregate overflow is explicitly untested.

The bounded native saved graph scope is complete after fixed local adoption. Existing1442/provider formats remain unchanged. Old abstract Shell flags remainfalse; fresh restricted material authority does not certify general/curved Solid, feature graphs, Editor, Viewer, manufacturing or current Root global UI/file/recovery. Parents #503/#534/#536 and #1254/#674 remainOPEN. Both verified-adoption notices were tool-accepted. Current active checkout/branches/evidence and prior failures/denials/WIP remain. No product push/PR/publication/release.

[Verified adoption receipt](https://github.com/barocss/barocss/issues/1485#issuecomment-6106414910).
