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
