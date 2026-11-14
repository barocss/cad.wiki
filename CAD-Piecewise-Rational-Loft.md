# Piecewise Rational Loft Through Independent Sections

Status: #1139 native complete at9e97d402; [receipt](https://github.com/barocss/barocss/issues/1139#issuecomment-6093399065); Integration adoption/checks separate. #1134 is merged with integration validation pending. Next#1147 Surface source editing contract preparation. #1129 bounded CPU/API/file integration complete; general smoothLoft/Solid/display open.

## Actual construction gap

Different positive section weights already work for two-section #630 and three-section #847. Do not duplicate those features. Current #952 buildMultiSectionLoftSurface has2..15sections, U/V degrees1..3, U poles<=16 and requires identical U degree/count/knot AND weight bits. #1014 aligns two equal-degree/exact-domain sections, then uses independent-weight #630. No existing piecewise-loft or independently weighted multi-section child was found.

The new useful result is an explicitly PIECEWISE RULED native Surface through four or more differently weighted sections, using the actual degree1..5 Surface kernel. V degree1 is a declared construction mode, not a substitute or fallback for a requested smooth/G1/G2 loft. General smooth independently weighted lofts remain open.

## Proposed public contract and real providers

Proposed buildPiecewiseRationalLoftSurface(sections,parametersV,options), owned validator and typed result/report/error/provenance; names are not existing exports. Primary freezes exact names/schema/options/error/copy/work/native-observation/source-emission contract before code.

Use actual validateCurve/validateSurface/compileCadModel/evaluateCurve/evaluateSurface and original D1 evaluators plus existing decimal emission. No new evaluator, curve repair, fitting solver or external kernel. Native Curve supports degree1..5/64poles, but resulting Surface U axis is<=16; therefore admitted input sections have common U degree1..5 and2..16poles with degree below count. Do not claim128poles from GPU sample capacity.

2..15 ordered original Curves, identical U degree/count/knot/domain bits, independent native positive weights1e-6..1e6, finite coordinates within1e6mm. All section IDs and the new Surface ID must be distinct under actual native/source rules. Keep order; do not sort/reparameterize/elevate/refine/normalize weights or silently rename inputs. V stations are explicit finite strictly increasing originals with finite positive adjacent/full spans; parameter units are not millimetres. Exact wrapper limits are frozen before code.

## Native construction law

For each U pole i and section j, copy section[j].controlPoints[i] into surface.controlPoints[i][j] and its original weight into surface.weights[i][j]. Copy original U degree/knots unchanged. V degree=1 with knot vector [v0,v0,v1,...,vLast,vLast]. The Surface contains each original section at its supplied station.

Between stations, V blends homogeneous numerator/denominator. Unequal section weights do NOT imply ordinary Cartesian linear interpolation at the same V fraction. Record actual original parameter and weight authority. Interior V stations have formal C0 basis continuity; preserve actual D1 refusal there and at any inherited U C0 knot. Never fabricate a derivative or claim smooth loft certification.

Own result retains every original section/ID/coordinate/weight/knot/signed bit, V stations, actual constructed Surface, provenance and independent copied CPU data. Emit a NEW Source0 construction Model containing ordered copied section geometry plus the final Surface (<=16objects), then compile and compare actual native geometry bits. This source is new construction output; it does not replace a caller's complete mixed original file or promise preservation of unseen source text/sibling objects. Caller originals remain unchanged. Live document/topology/parametric recipe binding is a separate native/editor contract.

Admission, ID/basis/station/native/representability/source/copy/work and owned-tamper failure publishes no partial result or file. Quality is observed native evaluation/structural admission; no closed Solid, global binary64 enclosure, topology, smoothness, manufacturing or renderer certificate.

## Ownership and one real flow

CAD owns a new helper/module, barrel/types/README and one new examples/cad-nurbs/piecewise-rational-loft-demo.mjs. Existing #616/#630/#631/#847/#952/#1014, math/compiler/degree/pole caps/manifests/shared files stay unchanged. Current Source0 Surface axes<=16 and Model<=16 are real dependencies; source/own-byte/work caps and exact call counts are frozen by primary, not assumed unlimited.

One affected build plus ONE source/request/result/file/cold/actual published-JS/types flow. Four genuine differently weighted sections on nonunit U/V domains -> native Surface -> all section-station and between-station D0 checks -> Source0/cold owned rebuild -> change one original section pole/weight and rebuild. Include degree5 and declared maximum grid if frozen, positive independent weights, caller-copy/negative-zero preservation, actual C0 D1 refusal, mismatched basis/duplicate IDs/nonmonotonic station/native bound/budget/tamper refusals and previous-file retention. A single-span Bernstein homogeneous witness may be verifier-only; product geometry comes from our native constructor/kernel. Record direct construction/evaluation/emission/compilation work separately from inherited validators.

No old constructor/demo replay, broad unit/reader/packed/archive/parity/workspace campaign or publication. Preserve first failure and exact immutable native range. Sole Integration adopts once and announces code availability immediately; later actual current-provider consumer/editor/compiled/release acceptance stays separately tracked. Editor task UI uses an explicit ruled/piecewise construction choice inside creation workflow, not an inactive button or a false smooth-loft promise.


Tracking: [#1139](https://github.com/barocss/barocss/issues/1139). Current1134claim and module-selected order remain; this constructor is planned, not executed.


## Piecewise rational loft: native contract frozen — #1139

[Before-code contract](https://github.com/barocss/barocss/issues/1139#issuecomment-6093298366) starts from native436f8d291d53abe538f3b51bf6b891a0d5253df5 in a new owned checkout, four CAD/example paths and runtime4/type4.2..15originalsections with exactcommon Udegree1..5/count2..16/knot/domain bits and independent nativepositiveweights copy into an actual Surface with Vdegree1 and original strictly increasing finite stations. No Curve64/Surface16 confusion, input sorting/normalization/elevation/renaming or oldctor/profile changes. NewSource0Model copiedsections+Surface<=16objects compiles and matches every geometry bit; it does not replace unseen mixed original files.

Root nativevalidators/source compiler and actual D0/D1 providers remain authority. Three represented original Uqueries at every station and adjacent represented midpoint give at most87point comparisons/87nativeSurfaceD1attempts; interval expected positions use actual nativebasis weightdenominators and homogeneous blend, with naiveCartesian difference only an observed witness. Observed1e-7mm comparison guard is notglobalerrorcertification. InternalVformalC0/inheritedUC0/arithmetic refusal is retained as actual evaluated/refused nativeD1 union, without fabricated derivative or smoothG1/G2claim. Point failure is atomic. Directcallcaps CurveD0129/SurfaceD087/Basis84/decimal2306/copy1M/source262144 and full owned reconstruction are frozen.

One primary affected build/new actual4weightednonunit/U5/16x15maxgrid/request/source/file/cold/owned/compiled flow; statichelpers only. Implementation in progress, no1139native/integrated/display/closedSolid pass claimed. #1134 remains native complete and its integration availability separately tracked.


## Independent-weight piecewise rational loft: native complete — #1139

[Receipt](https://github.com/barocss/barocss/issues/1139#issuecomment-6093399065) records clean `9e97d402517487c04c38cdda536ddaf83d9418f4`, exact four-path range from436f8d291d53abe538f3b51bf6b891a0d5253df5/260added lines. FIRST affected Node24 CAD build and FIRST new actual request/API/new-construction-source/file/cold/owned/publishConfigcompiled/declaration flow passed7cases/54refusals/getters0,source158/runtimeJS159/public8. No repair/retry or oldconstructor/demo replay. All three native commit author/committer emails actually verifiedcyberuls. Existing630/847/952/1014/math/compiler/caps/manifests unchanged.

| Actual native family | Grid U×V | Model objects | Point/D1 queries | D1 evaluated/refused | Evidence |
|---|---:|---:|---:|---:|---|
| Four nonuniform independent-weight quadratic sections |3×4|5|21|15/6|NonunitU[-3,7],V[-2,.5,4,9]; independent rationalBernstein witness |
| One section pole+weight rebuild |3×4|5|21|15/6|Caller originals retained/currentSurface changed |
| Degree5Bezier sections |6×4|5|21|15/6|NativeU5 and exact newSourceModel |
| Actual maximum grid/U5/V1 |16×15|16|87|48/39|129CurveD0/84nativebasis/2306decimalemissions completecaps |
| Original knot/coordinate/station−0 |3×4|5|21|15/6|Bit-faithful request/owned/newSource/cold/compiled |
| Inherited U C0 |3×4|5|21|10/11|Real native derivative refusal union |
| Subnormal V stations |3×4|5|21|0/21|Repeated represented midpoints/actualC0/arithmetic refusal |

Independent verifier-only single-span rationalBernstein denominators/points agree with native station/interval geometry. Four original independently NONUNIFORM weights produce observed maximum0.8686398260454619mm difference from naiveCartesian interpolation; homogeneous comparison residual0 in this fixture. Maximum-grid observed homogeneous residual7.17448075233818e-15mm passes local1e-7guard. These are observations, not global binary64 enclosures or G1/G2/Solid certification.

Curvecolumns/weights/commonoriginalUknots and explicit clampedlinearVstations retain exact bits. NewSource0 Model contains orderedoriginalsectiongeometry plusSurface<=16; it does not replace unseen complete mixedoriginal source text. Actual native validation/compiler/fullModel+provenance/currentD0D1/owned/cold/compiled checks agree. ActualD0 failure retains positive-finite rational denominator Error; sourcecapacity fails during private boundedappend and publishes no partialModel/file. All prior inputs/results/file bytes survive native/input/ID/basis/station/sourcebudget/copy/getter/owned source/provenance/refusal/counter tampering.

Root direct limits2..15sections/U2..16/U1..5/V1/point87/D1attempt87/CurveD0129/basis84/decimal2306/source262144UTF16UTF8/copy1Mdepth64. Vstations have positive finite adjacent/full spans. NativeD1 samequery unions preserve formalV-C0/inheritedU-C0/arithmetic guard messages without fabricated derivative or smoothLoft fallback. Source/kernel/profile caps are unchanged; direct counters exclude inherited validators.

Native complete, handed once for Integration. No local adoption or sharedNode22/UI/recovery/GPU/Loader/liveDoc/topology/packed/release pass claimed here. General smooth independent-weight loft, guides/transport/caps/Solid/globalerror and curved/rotated/cylindricalBoolean remain open. Next new [#1147](https://github.com/barocss/barocss/issues/1147) is selected for before-code contract preparation; [native degree-five Surface source specification](CAD-Native-Surface-Source-Editing) closes the actual old619/1071 selected3/16edit/64patch authoring gap without fake oldreport or consumer rebind.


## Current public use

```js
const loft = cad.buildPiecewiseRationalLoftSurface(sections, stationsV, {
  surfaceId: 'loft_surface', modelName: 'new_loft',
  maximumSections: 15, maximumUPoles: 16,
  maximumPointObservations: 87, maximumDerivativeObservations: 87,
});
const ownedReport = cad.validatePiecewiseRationalLoftSurface(loft);
// Save loft.source only after the native construction succeeds.
```

Result9fields request/sections/parametersV/surface/source/sourceVersion/model/provenance/report remain independent copies. Expected homogeneous interval positions use actual native Curvepoints and basis-weight denominators. Point failure is atomic; nativeSurfaceD1 refusal is an actual union. Vstations are parameters, not mm coordinates. Original IDs/weight representations influence this declared construction; no normalization/sorting/refinement/elevation is implied. Source output is a new construction model, not a source-preserving edit of unknown caller files.

## Merge-first code availability — #1139

Exact436f8d29→9e97d402 four-path native delta adopted once at17848126ca0ab8d39b60cd714031df56f2fd2b91 from30f1a55a. CAD checked first-parent pathset and allfour blob IDs: exactmatch, no product/runtime changes or oldproducer replay. **Merged; integration validation pending.** Integration reports currentaffectedbuild/CPU/filechecks unrun and queued separately; native firstNode24 proof7cases54refusals/getters0 remains distinct. Code availability resolves1147directparent, not consumer/globalgeometry/Solid/publication acceptance.
