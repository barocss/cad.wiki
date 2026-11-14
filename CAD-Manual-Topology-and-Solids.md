# Surface boundaries, face incidence, adjacency and restricted solids

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Boundary/face/adjacency/axis-box shell and separate restricted solid validators are integrated. Their validity scopes differ.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Purpose and procedure

Extract oriented boundary curves, build explicit face incidence, then use only the supported adjacency/shell family. Compute a solid report separately after actual shell validation.

```js
import { extractSurfaceBoundary, buildParametricFace, validateFaceBundle }
  from './packages/barocss-cad/dist/index.js';
const surface = {
  kind: 'surface', id: 'patch', degreeU: 1, degreeV: 1,
  knotsU: [0,0,1,1], knotsV: [0,0,1,1],
  controlPoints: [[[0,0,0],[0,5,0]],[[10,0,0],[10,5,0]]],
  weights: [[1,1],[1,1]],
};
const edge = extractSurfaceBoundary(surface,{boundary:'v-min',id:'bottom'});
const face = buildParametricFace(surface,{
  faceId:'face',loopId:'loop',
  vertexIds:['v0','v1','v2','v3'],edgeIds:['e0','e1','e2','e3'],
  curveIds:['c0','c1','c2','c3'],
});
console.log(edge.controlPoints,validateFaceBundle(face));
```

Expected bottom line poles `[0,0,0]` and `[10,0,0]`; report incidenceValid true, geometricValidity `not-certified`, solid false.

| Function | Supported result | Main condition |
|---|---|---|
| `extractSurfaceBoundary` | Exact oriented native Curve | Open-clamped endpoint boundary |
| `buildParametricFace` / `validateFaceBundle` | Fixed four-edge incidence and original pcurves | C1+ interiors; distinct corners and valid exact mappings |
| `buildRectangleAdjacency` / `validateRectangleAdjacency` | One shared edge, open two-face pair | Exact supported coplanar axis rectangles |
| `buildOrthogonalRectangleAdjacency` / corresponding validator | One shared orthogonal edge | Exact perpendicular rectangle family |
| `buildAxisBoxShell` / `validateAxisBoxShell` | Six-face closed boundary | Canonical outward integer axis box |
| `validateAxisBoxSolid` | Separate filled-box validity, volume, area and bounds | Same validated restricted box snapshot |

## Input rules and errors

Boundary order is v-min, u-max, v-max, u-min. The latter two reverse curve poles/weights and reflect original knots. Face IDs are explicit; surface, face, loop, four vertex IDs, four edge IDs and four curve IDs are distinct. Topology references must reach the actual geometry; wrong order, boundary mapping, missing/duplicate references and foreign data fail.

The shell requires six complete outward canonical faces in x-min/x-max/y-min/y-max/z-min/z-max order. Integer origin/sides and bounded corners define its restricted family. Each of12 global edges has two opposite qualified uses. Counts or a positive calculated volume alone do not establish validity.

## Limits and report meaning

A FaceBundle report checks incidence and selected mappings; it does not certify arbitrary folded surfaces. A shell report is closed true and solid false. `validateAxisBoxSolid` recognizes only the exact supported box and returns solid true plus `volumeMM3`, `areaMM2`, `boundsMM`. Existing face/shell reports are not promoted by that result.

Use the existing end-to-end example from a built checkout:

```sh
node examples/cad-nurbs/box-solid-demo.mjs examples/cad-nurbs/axis-box.css examples/cad-nurbs/box-shell-input.json /tmp/barocss-box-manual
```

It writes six per-face IGES files and separate shell/solid reports. Those files do not serialize a global shared-edge solid. General trimming, sewing, rotated bodies and Boolean operations remain separate features.

## Evidence and related work

[#509 boundaries](https://github.com/barocss/barocss/issues/509) · [#511 faces](https://github.com/barocss/barocss/issues/511) · [#515 coplanar](https://github.com/barocss/barocss/issues/515) · [#519 orthogonal](https://github.com/barocss/barocss/issues/519) · [#523 shell](https://github.com/barocss/barocss/issues/523) · [#524 solid](https://github.com/barocss/barocss/issues/524).

Existing examples: `boundary-demo.mjs`, `face-demo.mjs`, `adjacency-demo.mjs`, `orthogonal-demo.mjs`, `box-shell-demo.mjs`, `box-solid-demo.mjs` in `examples/cad-nurbs`.

## Exact shared curved Face boundary incidence — #1013

[Native receipt](https://github.com/barocss/barocss/issues/1013#issuecomment-6082066557), repaired head `4ebe202b7d93b6cff186ea05594a3cd12b3205fc`. Integration and renderer adoption remain separate.

`buildExactBoundaryFaceAdjacency(assets,pairs,options)` returns assets/options/sharedEdges/vertexClasses/freeBoundaries/report. Each asset is `{sourceId,source,face}` with an actual Source0 Model5 and validated FaceBundle. Each pair selects `{sourceId,boundary}` in first/second. Options are evaluationId/resultIdPrefix/maximumCurveReversals/maximumObservationPairs. `validateExactBoundaryFaceAdjacency(result)` reconstructs the whole owned operation. Typed error codes are INPUT/BUDGET/IDENTITY/BASIS/ORIENTATION/BINDING/NATIVE/OWNED.

Two through four C1 NURBS patch Faces are admitted: degree1..3,grid<=16x16,XYZ absolute<=10000mm,positive native weights and existing Face corner rules. Zero through eight explicit pairs are allowed. All reversal and three-observation-pair budgets per pair are checked before child work. A boundary can occur in only one pair; a third use refuses. Disconnected input with no pairs has zero new reversal/observation work.

Full second-boundary reversal, degree, domain, knots, poles and weights must match the first by Object.is. Native D0/D1 observations are diagnostics, not proof of whole-edge equality. Same-direction traversal, partial domains, different middle poles, scaled weights and unproved equal shapes refuse. Exact parent reflection arithmetic can produce unequal bits for some knot representations; these inputs refuse.

All original Face/loop/edge/Curve/pcurve and parameter references remain source-qualified. Original uses/pcurves have no independent IDs and receive none. Explicit exact endpoint associations produce additive vertex classes; unrelated equal coordinates are not welded. Output remains geometricValidity not-certified,closed false,solid false. General sewing,manifold and G1/G2 need separate work.

Actual saved-source flow covered a rational curved split, a disconnected pair and a four-patch grid. It passed three families/21 refusals, cold reconstruction, owned rebuild, built JS/declarations and previous-file retention. Initial whitespace-negative fixture error and its fixture-only bit-mismatch repair remain in the receipt.

```sh
node examples/cad-nurbs/exact-boundary-face-adjacency-demo.mjs --source EVIDENCE_DIR
```

## Closed exact quad-patch incidence — #1057 native complete

[Native receipt](https://github.com/barocss/barocss/issues/1057#issuecomment-6084073719), immutable39fe2200 → cleanfc54be6d3eb3515be13b71240a02488fd6445235. First affected build/source-file flow passed three families/20 refusals,145sourceinputs/146compiledJS/EIGHTpublicnames. Integration/consumers remain separate.

`buildClosedExactPatchShell(assets,pairs,options)` composes unchanged exact pair proofs across2..6 source-qualified FaceBundles. Exactly2N pairs cover all4N boundaries once. Options shellId/resultIdPrefix/maximumPairEvaluations/maximumObservationPairs use prefix<=5,max12children/36observations. Complete budgets/IDs/Face connectivity precede child work. Each child has2assets/1pair and retains its ENTIREoriginal open report/free6 boundary data. Parent1013API/caps/ownedreport remain unchanged.

Global endpoint union uses actualchild class members and exactqualified source/Face/vertex/pointbits, not coordinate welding. EveryEdge has distinctends/twooppositeuses; alloriginalentities areaccounted. EachFaceCORNER contributes a vertex-link arc(previousGlobalEdge,nextGlobalEdge). Degree includes multiplicity; connectedorienteddegree2cycles permit2-nodeparallel-arclinks. The wholeownedvalidator reconstructs everychild/source/globalgraph/link/counter. EulerV-E+F is diagnostic, not a forced sphere/volume.

Actualsix p2/p2 warpedpatches give12Edges/8Vertexclasses/triangularlinks. Boundarymidpoint[5,10,1] differsfromchord[5,10,2]. Publicinteriorpoleedit changes actualSurfacecenterz10.5→11 withunchangedboundary/graphbits. Abstracttwo-Face flatpillowcloses butSTILLSolidfalse/noembeddedcertificate. Disconnectedcomponents/missingpairs/repeateduses/nativeSource/orientation/gap/middlepole/budget/getter/owned tamper refuseatomically. ExistingaxisBoxShellbuilder genuinelyrefuses canonicaldegree1unitrectangle requirements.

At12pairs, summedchildDIRECTcounts are compile24/Facevalidate24/boundaryextract24/reverse12/obspairs36/D0calls72/D1calls72. Rootchildcalls12; parentinternalworkexcluded. Wholepayload1Mvalues/depth64/arrays8192/fields64/source262144 canrefuseoverlargeproofs. OriginalC1/degree1..3/grid16²/source/Facecorner profiles apply unchanged.

Reportsclosed/orientedabstractincidencemanifold are DISTINCTfrom geometricembedding/selfintersection/insideoutside/occupiedvolume/Solid. GeometricValiditynot-certified/solidfalse remain. General3DBoolean stillneedsoriginal intersections/trims/classification/geometricvalidity. No source/use/pcurveID invention, tolerancehealing or renderer claim.

```sh
node examples/cad-nurbs/closed-exact-patch-shell-demo.mjs --source EVIDENCE_DIR
```

## Local code availability — 2026-10-10

#1057 native `fc54be6d3eb3515be13b71240a02488fd6445235` is adopted at `1c1f262c875f0dddb18dd3e6f5433c7cfb44a056`. Status: **merged; integration validation pending**. Native receipts are preserved; integrated screen/file/recovery checks are pending. Dependent native implementation can use the actual code.

## Native original-support trim candidates — #1083

[Native receipt](https://github.com/barocss/barocss/issues/1083#issuecomment-6086364869), clean `4b95cf6422b796af4fe7bd1f1f3611eba74405f7`, exact four-path range from `e9d59973512b06b7d67ed177487942b8ce6cb8c3`. Repaired affected build and new source/API/file/cold/owned/actual publishConfig compiled flow passed four families and32root refusals, plus two direct inherited degree4 provider-limit refusals; getters0. Source149/runtimeJS150/eight public names. Initial SurfaceUV union type error and first negative fixture's real interval D1 BINDING refusal remain preserved. Same-value type wrapper and fixture-only expected-code correction passed; parent math and proofs remain unchanged.

Two original-support curved trim candidates retain the complete1069section, four natural boundaries, four full interval children, Source0Model8, dimensionlessUV sidecars, six logical vertices/sevenedges/two oriented cycles and sharedcut opposite uses. Exact storedUV U-monotonicity and strictV hull certify simple UV regions. Exact degree2 cross-products/positive denominator minima plus BOTH-side affine inverse residuals certify all7 edge-to-Support coefficient-model position gaps<=1e-7mm. Independent exact coefficients and native21D0/D1/chain observations match; actual source edit rebuild and cold files agree. Maximum observed model-bound across the four families is4.661566057716244e-15mm; nonunit left reflection residual3.3306690738754696e-16 stays explicit.

This is native completion. Integration adoption and integrated screen/file/recovery checks remain separate. StoredUV regions do not establish idealPlane-side, world embedding/self-intersection, support regularity, global float evaluator/D1 bounds, manufacturing tolerance, inside/outside of occupied volume, manifold Solid or general3D Boolean. Original interval local-only reports remain unchanged.

CAD implemented [#1098](https://github.com/barocss/barocss/issues/1098), exact stored curved trim UV material classification. Max4queries/16subdivisions, original dimensionless chart, exact positive-weight restricted hulls and monotoneU brackets, exact boundary witnesses or explicituncertain at the iteration limit. Hard exact-arithmetic caps remain atomic failures. Existing line/circle/polygon classifiers do not cover this stored curved graph on original nonplanar Support. The native pass and subsequent merge are recorded in the current completion section below.

## Current completion and next 3D Boolean work — 2026-10-10

[#1098 native receipt](https://github.com/barocss/barocss/issues/1098#issuecomment-6086602954) records clean `818f514a66b01dccc2706cacd995b7c532b76ab7`. The first affected build and first new source/API/file/cold/owned/actual compiled-export flow passed. Six parent families, ten query groups,31queries and37refusals passed; getters0. Source150/runtimeJS151/eight public names. Independent exact fractions replay every de Casteljau step, bracket, sign, selected hull and boundary witness. The real16-step case returns successful uncertain with a strict U bracket and final V signs[-1,1,1,1]. Exact dyadic roots and the constant-V all-zero witness also passed. Original full source edits and saved files rebuild identically.

This is material classification in the original dimensionless UV chart against the stored curved graph. It does not certify world projection, ideal Plane side, occupied Solid volume, arbitrary embedding or general3D Boolean. The parent model-gap proof stays unchanged.

| Issue | Native child | Actual local merge | Status |
|---|---|---|---|
| #1083 | `4b95cf6422b796af4fe7bd1f1f3611eba74405f7` | `96f3aca52e841034c19c3cc1f09e4af396a953a9` | Merged; integration validation pending |
| #1098 | `818f514a66b01dccc2706cacd995b7c532b76ab7` | `14f650de5ec49e1598610a003216cc4ac6476c36` | Merged; integration validation pending |

Each first-parent merge delta has exactly four owned paths, and every adopted blob matches its native child. This is Git/source evidence; no new integrated build, screen, Save/Open or recovery pass is claimed. Native dependency code is available. Earlier first failures and native receipts remain preserved.

CAD created, froze and started [#1101](https://github.com/barocss/barocss/issues/1101): regularized integer axis-box3D Boolean with native manifold boundary. It requires two actual Source0-bound integer AxisBoxSolid operands with positive overlap on all three axes. Exact open-cell occupancy, internal-face cancellation, two opposed edge uses, oriented vertex links, native FaceBundle/Source0Model5 panels, material and void components, cavity Shells and signed-volume agreement form the result. Limits are27cells/64gridvertices/144segments and72admitted boundary panels. The first profile includes containment, an empty difference, a cavity, a rectangular through hole and separated difference material. Six-Face Box and abstract Shell validators stay unchanged. This is now native complete within its restricted profile; see the #1101 receipt below. Rotated/floating/curved/disjoint operands and cylindrical holes remain later work.

## Restricted 3D Solid Boolean: native complete — #1101

[Native receipt](https://github.com/barocss/barocss/issues/1101#issuecomment-6086967511) records clean `346c07fa624c87dafa8e087d30ce5511c3eec2e4`, exact four-path native range from `818f514a66b01dccc2706cacd995b7c532b76ab7`. The FIRST affected build and FIRST actual source/API/file/cold/owned/compiled-export flow passed eight cases,33refusals and zero getter executions. Source151/runtimeJS152/eight new public names. Original full Source0 models and unchanged AxisBoxSolid reports remain retained.

| Actual result | Volume mm3 | Area mm2 | Panels | Shells | Bodies | Euler |
|---|---:|---:|---:|---:|---:|---:|
| Union |120|168|42|1|1|2|
| Intersection |8|24|6|1|1|2|
| Difference |56|96|24|1|1|2|
| Cavity |208|240|60|2|1|4|
| Rectangular through hole |64|128|32|1|1|0|
| Severed material |64|128|12|2|2|4|
| Empty difference |0|0|0|0|0|0|
| Blind pocket |204|240|46|1|1|2|

This is an actual restricted3D operation with native boundaries, not a planar Boolean, mesh-only result or bounding-box approximation. The union volume is120, whereas its AABB volume is216. The cavity keeps signed Shell volumes216 and-8. The through hole's Euler0 and two-Shell cavity's Euler4 are valid; no sphere-only gate is used.

The profile is TWO Source0-bound integer axis-aligned boxes with positive overlap on all three axes. Exact occupied open cells and neighbor cancellation create outward boundary panels. Complete two-opposed-use and oriented vertex-link checks precede native output construction. Every panel retains an actual open FaceBundle and compiled Source0Model5. Material/void/Shell associations, exact safe-integer volume/area, signed Shell volumes, source-qualified lineage and native D0/D1 records are verified. Saved original and panel sources plus owned results rebuild identically in source and actual compiled consumers.

Nonempty results certify the restricted cubical coefficient-model Solid boundary, embedding and regularized material. Empty results have no boundary source or Body and solid:false. This does not certify arbitrary curved/floating/rotated/disjoint operands, cylindrical holes, manufacturing tolerance, global float evaluator error, rendering or authored feature lifecycle. Existing six-Face Box and abstract closed-Shell validators are unchanged. Native completion and later merge/integrated display/save/recovery checks remain separate.

Next functional gap: exact World XYZ material point queries on this owned cell-Solid family, including internal grid planes, cavity/through-hole voids, separated Bodies, boundary source references and empty results. The selected child is now [#1105](https://github.com/barocss/barocss/issues/1105), native complete; see its current receipt below. General Surface–Surface and arbitrary curved Solid Boolean remain open.

## Available restricted Solid and active point queries — 2026-10-10

#1101 native346c07fa624c87dafa8e087d30ce5511c3eec2e4 is adopted at `059891face3efa449cebe06bf4d674c6f3467315`. First-parent delta has four owned paths and every resulting blob matches the native child. Status: **merged; integration validation pending**. The native first build/flow and eight actual Solid cases remain recorded separately; no new integrated build, screen, file or recovery run is claimed.

CAD created and started [#1105](https://github.com/barocss/barocss/issues/1105), exact World XYZ material queries on the owned axis-box Boolean Solid. Finite represented points use exact integer grid incidence and actual native panel membership. Limits are8queries/64incident-cell checks/576panel tests, with one actual parent owned validation and no new native Curve/Surface evaluation or source compilation. Internal occupied grid interfaces remain inside; cavities/exterior voids, separate Bodies, boundary references and empty outputs are explicit. The native pass and subsequent merge are recorded in the current #1105 completion section below.

## Exact XYZ material query: native complete — #1105

[Native receipt](https://github.com/barocss/barocss/issues/1105#issuecomment-6087260407) records clean `f83a80fbec00442e5e36889526a737d73115182e`. FIRST affected build and FIRST new actual source/API/file/cold/owned/compiled flow passed five Boolean parents,23points and38refusals; getters0. Source152/runtimeJS153/eight public names. Cancelled internal planes are inside; AABB false positives are outside. Native panel/source/Body/Shell/void references distinguish bounded cavities, exterior through-hole voids and separated Bodies. Exact boundary probes, signed zero, empty results and extreme finite outside coordinates passed without coordinate arithmetic or tolerance.

The exact four-path native range346c07fa→f83a80fb is now adopted at `9ab76c4fd846ef75760b2615936f9ca4b4cf1f38`; first-parent delta and all native child blobs match. Status: **merged; integration validation pending**. No new integrated build, display, file or recovery run is claimed.

CAD created, froze and started [#1108](https://github.com/barocss/barocss/issues/1108), regularized disjoint and face-contact integer box Boolean support. It changes only contact admission and current documentation/demo expectations. The existing API, schema, diagnostics, native providers, manifold/material proof and Point classifier stay unchanged. Disjoint and face-touch operations become valid; edge/corner-only union remains unsupported CONTACT. Intersection and difference use regularized empty/unchanged material. Frozen actual positive-overlap digests check all eight original results in the new flow. The native pass is now complete; see the current #1108 receipt below.

## Disjoint and face-contact Boolean: native complete — #1108

[Native receipt](https://github.com/barocss/barocss/issues/1108#issuecomment-6087656018) records clean `de09dfc13184428d62aa200dfc9a39648ecb8ab2`, exact four-path range from `f83a80fbec00442e5e36889526a737d73115182e`. FIRST affected build and FIRST new contact flow passed27Boolean cases (19new +8 frozen baselines),15Point queries,19refusals and zero getter executions. Source152/runtimeJS153; no new public names. Existing Boolean and Point APIs, result schema, diagnostics and all providers remain unchanged.

| New union case | Volume mm3 | Area mm2 | Panels | Bodies |
|---|---:|---:|---:|---:|
| Disjoint |72|120|12|2|
| Full face contact |128|160|10|1|
| Partial face contact |96|152|30|1|
| Far unit boxes |2|12|12|2|

All three operations support disjoint and face contacts. Edge/corner-only union remains CONTACT; intersection is regularized empty and difference retains A material. Negative separation on another axis is disjoint even if plane coordinates coincide. Exact source/native boundary/manifold/material/volume checks still run. Far EMPTY gap volume19998^3 is a safe integer and never becomes occupied material or a native panel. All eight original positive-overlap request/result digests match exactly, including source strings, signed zero, coefficients, IDs, order and counters. Old demo maintenance was static; the old producer was not replayed. New source/JSON/cold/owned/actual compiled consumers passed.

Native completion and integrated display/file/recovery remain distinct. This is integer-cell coefficient-model Solid support; arbitrary curved/floating/rotated/cylindrical geometry, pinched touching compounds, manufacturing tolerance and global evaluator error remain open. Historical #1101 positive-only receipt is preserved and not rewritten as broader evidence.

CAD created and selected [#1112](https://github.com/barocss/barocss/issues/1112), exact mass/centroid/inertia moments for this owned cell Solid under ENG-02. Existing units are densitykg/m3, masskg, centroidmm and inertiakg*m2. Occupied-cell analytical moments must retain per-Body/total/cavity/empty results and exact model/conversion authority. The existing normal-prism construction estimate cannot accept this family. The frozen contract has now passed native verification; see the current receipt below.

## Current code availability — #1108

#1108 native `de09dfc13184428d62aa200dfc9a39648ecb8ab2` is adopted at `beb947f95dda87586b74613c6346d5602c5bb6a1`. The first-parent merge delta has four owned paths; all resulting file blobs match the native child. Status: **merged; integration validation pending**. Native first build/contact flow and unchanged positive baselines remain preserved. No new integrated build, screen, Save/Open or recovery pass is claimed. The widened integer-box Boolean and unchanged exact XYZ Point API are available for dependent implementation.

## Exact Solid moments: completed native contract — #1112

[Contract](https://github.com/barocss/barocss/issues/1112#issuecomment-6089513893) freezes native base `de09dfc13184428d62aa200dfc9a39648ecb8ab2`, four owned CAD/example paths and one new build/source-file flow. `measureAxisBoxSolidBooleanMass` and its owned validator accept the complete current Boolean and declared uniform density in kg/m3. Results retain the parent plus per-Body/total values.

For each occupied cell, exact volume, first and second moments produce the centroid and inertia about it. All products and translated-centre cancellation use bounded rational arithmetic. Mass divides by exact integer1e9 and inertia by1e15; final units are kg, mm and kg*m2. Final nearest-even values retain exact/upward conversion errors. Exact and represented inertia matrices must have positive principal minors; nonzero underflow refuses. Empty material returns mass0 and null centroid/tensor.

Limits are27cells, at most2Bodies plus total,60float conversions and the existing200k operation/GCD/8192-bit rational caps. New root native D0/D1/source calls are0 apart from the inherited one owned Boolean validation. Density is declared, not a certified material property. Existing normal-prism mass/principal and geometry providers remain unchanged. The native pass is complete; see the current #1112 receipt below.

## Exact cell-Solid mass properties: native complete — #1112

[Native receipt](https://github.com/barocss/barocss/issues/1112#issuecomment-6091937301) records clean `3d765753fffc1b7ab74f98b8dad36030b6cc46b7`, exact four-path range from `de09dfc13184428d62aa200dfc9a39648ecb8ab2`. FIRST affected build and FIRST new actual flow passed11measure cases,28refusals and zero getter executions. Source153/runtimeJS154/eight new public names. Exact endpoint-integral oracles, final nearest-even/least-upward bounds, exact/stored PD minors, full source/parent/owned/cold/compiled consumers passed.

At density1000kg/m3, the10x20x30mm analytical box gives0.006kg, centre[5,10,15]mm and inertia diagonal[6.5e-7,5e-7,2.5e-7]kg*m2. The cavity independently agrees with outer-minus-inner central moments1936/3mm5. Disconnected total tensors include parallel-axis contributions. Large translated geometry preserves exact central moments and stored inertia. Empty material has mass0/null centre/tensor, including subnormal declared density; nonempty underflow genuinely refuses REPRESENTABILITY.

Only occupied cells contribute. Uniform density is declared, not physically certified. Raw/central moments and exact integer SI conversion produce per-Body and total results. Largest observed new exact work was56757operations/9416GCD steps; actual float conversions up to42. Existing Boolean/Point/prism/principal/rational/math/compiler providers remain unchanged. This is exact restricted coefficient-model mass computation, not general curved/manufacturing/physical pose/principal-axis acceptance. Native and integrated consumer states remain separate. See [Solid Properties Manual](CAD-Manual-Solid-Properties) for the public contract.

CAD created and selected [#1118](https://github.com/barocss/barocss/issues/1118), principal inertia and axes for this actual owned mass family. The old principal API accepts only a normal-prism mass DTO. The new child must retain exact moments/conversion-error authority, analyze the stored tensor with bounded iterations/residuals, return sorted moments/right-handed axes and disclose nonunique repeated-eigenvalue clusters. Contract preparation only; no1118 code or native pass is claimed.

## Local code availability — #1112

Native `3d765753fffc1b7ab74f98b8dad36030b6cc46b7` is adopted at local develop `3cf860756a1ef4a26fdf3d2f904e4deee2a43336`. The first-parent delta contains four owned paths, and every adopted file blob matches the native child. Status: **merged; integration validation pending**.

The native first build and new source/API/file/compiled flow passed11measures/28refusals/getters0. Actual observed float conversions reached42; the separate logical final/error conversion ceiling is60. Exact/stored tensor PD and conversion-error witnesses remain preserved. Empty mass0/null centre/tensor carries no PD claim. Declared density is not physically certified.

This update verifies Git/source adoption only. No new integrated build, screen, Save/Open, recovery, physics-pose or renderer check is claimed. Dependent native work may use the actual merged provider. [#1118](https://github.com/barocss/barocss/issues/1118) remains selected for principal analysis; no implementation or native pass is claimed.


## Restricted translated-strip Body and complete material boundary — #1301

[Native receipt](https://github.com/barocss/barocss/issues/1301#issuecomment-6097864946) records clean `3ab8b83c → 51821d21`, one commit and five frozen CAD paths. FIRST affected build and one new source/API/file/cold/owned/public Body flow both passed. Actual 8 Vertices, 12 shared Edges, 6 Faces, 24 opposing Uses, eight oriented vertex links and one connected Shell are constructed. A separate exact proof covers all six entire Face images, an injective cube parameterization, positive piecewise Jacobian, original Plane cap strip surjectivity and outward orientation. The result is a restricted certified Body/Solid for the source-defined translated-strip family. Counts and scalar volume alone are not its certification. Parent Face reversal is applied once through the stored Use convention.

Seven positive families, 168 root endpoint D0 slots with observed gap0, 45 genuine refusals and getters0 passed. Volume is520mm3 for the main family,92.5mm3 single span and650mm3 after real18-pole SourceY+1. Full complete parents, sources, signed zero and flags are retained. Real Models[16,2] cover all18 geometry objects without widening Model16. Largest complete result2,044,025 UTF16/UTF8, within the pre-frozen2MiB family cap. Root exact work reaches61,649 operations/25bits/zero float conversions.

See [full Body contract and receipt](CAD-Qualified-Translated-Strip-Body). Native qualification is complete; exact local adoption and integrated screen/file/recovery are separate, with later checks tracked in#1254/#674. General Boolean, arbitrary curved Solid, membership, global C1/binary64, manufacturing and commercial parity remain open. Next ready independent native child is exact WorldXYZ membership for the qualified1287 source-defined occupied region. It must retain that region's semantics and not borrow Body flags. All129 requirements and eight stages remain.


## Exact local adoption — #1301

Integration adopted native `3ab8b83cab24a875381888b4ef8100769539bcdf → 51821d21c7880edbdb54ad7f2688b848ae56bde2` once at local develop `ded1ef68b9877de2b487721bc7228e37daed2865`. All five adopted file blobs exactly match the qualified native child; no additive composition was necessary. Status: **merged; integration validation pending**. This receipt checks local Git/source only. Native first build/new Body flow remains preserved. Current-root Node22, consumer, screen, Save/Open and recovery checks remain pending in#1254/#674. Dependent native implementation may use this actual merged restricted Body provider.

Next author work #1319 is independently implementing exact WorldXYZ point membership of the complete1287 source-defined region. Its frozen contract is [World XYZ region queries](CAD-Translated-Strip-World-Points). Membership does not borrow Body/BRep flags; no deferred integrated check is an author gate.


## Exact WorldXYZ occupied-region membership — #1319 native complete

[Native receipt](https://github.com/barocss/barocss/issues/1319#issuecomment-6098074374) records clean `4c7b0db8 → bed16bc6`, one commit/four frozen CAD paths. FIRST affected build/new actual source/API/file/cold/owned/public flow both pass. Complete1287 region and all source/model/proof/false Body flags remain unchanged. Thirteen genuine fresh producers/16 batches pass141 exactXYZ queries:37inside/28outside/76boundary. Positive/negative quadraticX, linearX/quadraticY, L±/L0, all threshold branches and irrational-root exact boundaries are admitted without square root or root approximation. An independent exact surd sign oracle verifies the predicates. Internal joins are not material boundaries; outside conditions take priority. Real sourceY h4→5 changes[10,6.75,1] from outside to inside.

64 genuine refusals/getters0/atomic retained files pass. New direct native/source/refinement/float calls0, exact operations22028/bits2160. Largest complete result748374/request690823 meet the frozen1MiB UTF16/UTF8 limit.380outputs/175sourceinputs/352emitted hashes and actual runtime/types retained. [Full source-defined predicate contract](CAD-Translated-Strip-World-Points). Native handoff sent once; exact adoption and later1254/674consumer/UI/file checks are separate. No Body/BRep/Boolean/arbitrary curvedSolid/renderer/manufacturing/global evaluator/publication upgrade. Existing1316 source-Loft feature is implementing concurrently; common-map interval Boolean is only a source/math feasibility audit. All129 requirements/eight stages remain.


## Exact local adoption — #1319

Integration adopted native `4c7b0db85ebe43e745b49b6dc5791191d4194225 → bed16bc6cd124700756a3aee7621218c50aff1e0` once at local develop `ed8c545b76480aff2c7b37a594856cea576f64a9`. New leaf/demo blobs exactly match native. Current index/README preserve base/end/Body1301 groups and the exact native1319 additions. Status: **merged; integration validation pending**. This receipt checks local Git/source only; the native first build/new source flow is preserved. Current-root Node22/renderer/screen/file/recovery remain pending#1254/#674. Complete1287 parent false Body/BRep flags remain unchanged.

Existing1316 runtime is written and stopped; its dedicated demo is still being completed and first gate remains unrun. Common-map interval Boolean is a source/math proposal only; no Boolean Issue, code or native pass yet.


## Original Surface band Face between two cuts — #1327 native complete

[Native receipt](https://github.com/barocss/barocss/issues/1327#issuecomment-6098735141) records clean `7b4341ea → 876f38fb`, one commit and four frozen CAD paths. The FIRST affected build and new source/API/file/cold/owned/public flow both pass. Two full exact bindings share the SAME complete original Surface source and Model, with separate genuine Plane cuts. Unchanged World/native UV cuts and two exact fixed-U side Lines form a new 4-Vertex, 4-Edge, 4-Use embedded Face and compiled Model5. Whole UV gap/chart hulls, X/Z projection and side coefficient residuals certify the individual disk. Reversal changes the entire stored Use order and senses once.

Eight Face states, 296 native slots, 57 genuine refusals and zero getter calls pass. Main native gap is 3/8; wide V gap is 3. Normal bound is 80 and Gram bound 6400. An actual 18-pole source Y edit regenerates BOTH cuts from the SAME edited source. World, UV and Surface D1 each retain 254 evaluated and 42 exact-C0-refused states. Point gap7.1e-15 and relative chain3.67e-16 are sampled observations; whole coefficient model gaps are exactly zero. Genuine crossing at physical x24, touching, reversed order, nonpositive projection and different full source context reach their named new guards. Out-of-chart1201 refusal remains separate.

Largest full request272273/result354347 UTF8 and corresponding UTF16 fit the pre-frozen new 2 MiB family cap. Root exact operations5686/bits14/float conversions0. All 198 output files,181 source inputs,364 emitted hashes and actual runtime/types are retained. [Full frozen contract](CAD-Exact-Surface-Band-Trim). Native handoff is sent once; exact adoption and later1254/674 checks are separate. This Face does not certify Body splitting, sewn topology, Solid, occupied volume, general trim/Boolean, manufacturing or global evaluator error. All129 requirements/eight stages remain.


## Restricted common-map Body Boolean — #1328 native complete

[Native receipt](https://github.com/barocss/barocss/issues/1328#issuecomment-6098802571) records clean `ed8c545b → d0f84deb`, one commit and five frozen CAD paths. FIRST affected build and one new source/API/file/cold/owned/public flow both pass. Actual qualified Body operands share exact X/Z, native bases, uniform weights, original Plane and stored roof, with constant relative Y shape. Exact regularized open slabs produce union, intersection or A-minus-B. Every positive output is a newly rebuilt full Body through eleven real providers and unchanged original endpoint assets.

Fifteen authored cases produce fourteen initial actual Bodies,154 direct provider delegations and336 retained Body endpoint slots; required owned/public replays perform additional real work. Main overlap volumes are780/260/260mm3. Contact union1040/intersectionempty; disjoint union has two Bodies; containment difference has two Bodies; equal difference is empty. All outputs retain actual8V/12E/6F/24Uses, vertex links, whole material/outward certification and Model16+2. Empty output constructs no degenerate geometry.

53 genuine refusals, zero getters and zero prior producer refusals pass. Source-qualified original Model names may repeat; fixed profile namespaces are retained; fresh ID sets are reserved and verified. Original endpoint coefficient/source bits stay unchanged. Root q operations10372/bits15/float conversions0. Largest complete request3968473/result7983259UTF16/UTF8 fit the pre-frozen new6MiB/12MiB caps; parent2MiB/Source262144/Model16+2 limits remain unchanged.409 full output files,181source inputs,364emitted hashes and actual runtime/types are preserved. [Full contract](CAD-Translated-Strip-Interval-Boolean).

Native handoff is sent once. Exact local adoption and later1254/674checks are separate. Generic curved/rotated/X-or-roof-clipped Boolean, ID repair, tolerance welding, global C1/binary64, manufacturing, renderer and publication remain open. Next source/math work prepares an actual trimmed-sixFace mesh provider for the current qualified Body family and Loader1325; whole-Support preview is not a material boundary. No new packet API or native pass is claimed yet. All129 requirements/eight stages remain.


## Exact local adoption — #1327

Integration adopted qualified native `876f38fbb21729453fdb5c440322b16564c88307` once at local develop `7e96b959746a3fee957644fd1b5ccaf79c992c6c`. The 2 new product leaf/demo file blobs exactly match native. Current index/README preserve every earlier family and the exact new native additions. Status: **merged; integration validation pending**. This receipt verifies local Git/source only. Native FIRST build/new source/API/file/cold/owned/public flow remains preserved. Current-root Node22, renderer, screen, Save/Open and recovery remain pending#1254/#674; dependent authors may continue from actual merged code.

Next independent author scope is an actual trimmed-sixFace native mesh packet for the qualified Body family and existing Loader1325. Source/domain/math plans are ready; complete before-code API/records/counters/budgets/one-flow freeze is in progress. No new packet API or native acceptance is claimed. No ownership or publication authority changes.


## Exact local adoption — #1328

Integration adopted qualified native `d0f84deb63fc087838abe20d1c6e6d15456c6cc8` once at local develop `ed5084bcb443e4844524b21bb3ddd315366b2c97`. The 3 new product leaf/demo file blobs exactly match native. Current index/README preserve every earlier family and the exact new native additions. Status: **merged; integration validation pending**. This receipt verifies local Git/source only. Native FIRST build/new source/API/file/cold/owned/public flow remains preserved. Current-root Node22, renderer, screen, Save/Open and recovery remain pending#1254/#674; dependent authors may continue from actual merged code.

Next independent author scope is an actual trimmed-sixFace native mesh packet for the qualified Body family and existing Loader1325. Source/domain/math plans are ready; complete before-code API/records/counters/budgets/one-flow freeze is in progress. No new packet API or native acceptance is claimed. No ownership or publication authority changes.


## Qualified trimmed Body mesh native1348 — 2026-10-11

[Native receipt](https://github.com/barocss/barocss/issues/1348#issuecomment-6099158478).

#1348 native CAD mesh complete — ready for serial adoption

Clean immutable parent `ed5084bcb443e4844524b21bb3ddd315366b2c97` → native `84b7389cad5b330917ef3c1560993977d6672a5f`, branch `codex/cad2-qualified-strip-body-mesh`, exactly five frozen CAD package/example paths. FIRST affected `pnpm --filter @barocss/cad build:library` and ONE `node examples/cad-nurbs/qualified-translated-strip-body-mesh-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-qualified-strip-body-mesh-cad2/demo-output` both exit0. No retry or first failure. Full runtime/logs/sources/output hashes are preserved at `/Users/user/.barocss-ai/v3/evidence-qualified-strip-body-mesh-cad2`; `native-handoff.json` records the five blob IDs and all commands.

The new public tessellator and full owned validator consume an actual complete qualified1301 Body, retain all original Models16+2/material/parents, sample the six OCCUPIED trimmed Faces with actual UV, and return one shared binary64 indexed packet plus six separately tagged approximate Float32 faceted chunks. Real native calls, canonical shared12Edge cache, duplicate local-corner UV witnesses, stored8corner authority, one Face orientation, genuine C0 D1 refusals/null normals, directed two-triangle incidence, connected vertex link cycles and Euler2 are independently checked. No CurveDTO reversal, UV snap, averaging, welding, source writer/compiler, new Body, rational-float conversion or root solver.

Three fresh source chains pass: main h4/exact520 →290 vertices/576 triangles/864 meshEdges/390 Face occurrences/1104 direct native attempts; real UPPER18Y+1 Wide source edit, lower and Plane unchanged, h5/exact650 →same counts; fresh single linear signed-zero case →98/192/288/150/480. Four-span D1 states345 evaluated +45 actual C0 refusals; single150 evaluated/0 refused. Six chunks expand main to1728 corners. Independent actual source/grid/chart/normal/Float32/counter/whole-file/cold Model and one current compiled same-MAIN replay pass. 31 genuine refusals include20 nonnoop owned mutations; getter calls0, prior producer refusals0. Largest full mesh request2011904 bytes/result2806407 bytes fit the explicit new4MiB envelope; old Body2MiB and all old provider/source/Model caps remain unchanged. 101 output files, 185 CAD source inputs and 372 emitted JS/d.ts hashes retained.

This certifies indexed closed manifold topology and sampled/display arithmetic only. Parent exact material flags stay in the retained Body. No geometric triangle embedding, exact mesh volume, global approximation error, new Solid/manufacturing, Renderer/Loader or publication acceptance. Actual consumer contracts remain Loader1325/GPU1351.

Sole Integration can adopt this exact delta once. The three new leaf/private/demo blobs must match; compose additive barrel/README groups if current base advanced. Notify the actual local merge immediately; current-root screen/file/recovery stay1254/674. Planner handles once-only qualified GPU/Loader availability. No product push/PR/npm/deploy/release or broad validation. Next source-only candidate: complete-source degree4/5 Curve knot insertion under537; duplicate audit/contract freeze underway, no code/pass claimed.


## Exact local adoption1348 — 2026-10-11

Sole Integration adopted native ed5084bc→84b7389c at `aa25a3653922cd50637d5564a7604b2e635a2b44`. All FIVE native blobs match exactly; no composition needed. Code is available to existing Loader1325/GPU1351. Native source/compiled/file/topology evidence is preserved above. Status: merged; integration validation pending. Consumer and current-root screen/file/recovery1254/674 remain separate.


#1437 native partial delivery: conserved Plane Split and public codec

Clean immutable parent `4d3ea53641428cc3e414a4efabf4bae64dbc27ea` → `3505af21fa1e563e1aec848b4452432baf4cf0f2` on `codex/cad2-translated-strip-plane-split`, worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths. FIRST affected CAD build and ONE real source/API/file flow both exit0. No native failure or retry. The end-Face observation24 correction was preparation prose only, before FIRST; imported type/header and every old provider cap remain unchanged.

Actual single FULL1301 qualified material Body1040mm³ plus an original caller Source0 cut Surface Y=3 creates two freshly qualified outputs390+650. The cut is a SIDE endpoint donor; every section still uses the SAME original roof Plane. Exact occupied intervals have disjoint open interiors and closed union equal to input. Full material/embedding/closed/outward certificates and exact volume residual0 bind both real outputs, not samples or a finite-width subtraction. Each output has8 vertices,12 edges,6 Faces,6 loops,24 Uses,8 vertex links,24 corner arcs, one closed shell and two real catalogs16+2. Full same-cut world/UV coefficients, opposite effective Uses, four boundary maps and original Face/Edge/Vertex lineage are retained. Original sources, Models, siblings, weights, domains, units and names stay qualified and unchanged. Abstract Shell1433 is not cast to Solid.

Public PRODUCT serializeTranslatedStripPlaneSplit/parseTranslatedStripPlaneSplit save a canonical small versioned authored recipe, then cold-reconstruct the actual original Body through ELEVEN providers and execute the real split. Both saved files are8240UTF8 bytes with verified hashes; fresh parse returns the same complete result. It reuses the unchanged strict parser, preserves negative-zero/source/comment/Unicode/CRLF/IDs, and refuses decoded duplicate keys. Derived multi-megabyte data is not stuffed into Direct CadDocument. After fresh reopen, ONE real1147 edit changes all four cutY poles3→4 with the same original Body/IDs/recipes. New exact outputs520+520 conserve1040 and the second public codec/full comparison passes. The full editor receipt is separate.

Each successful split makes22 actual public producers: sections4,bindings4,walls4,caps2,bases2,ends2,volumes2,qualifiedBodies2. Original wholeBody validation1 and cut compilation1 give total24 direct authority/delegations. Child native/arithmetic work remains in full receipts. Root native sampling, float conversion, Boolean and source writer0. Actual root rational work is20112 operations/2373 gcd steps for cut3 and19671/1932 for cut4; maximum observed bits11, float conversions/search0. Root200000/8192-bit caps are limits. The independent oracle's14927 operations/20M cap is separate, not performed producer work.

Public MAIN split/wholeowned/serialize/parse and all TEN names (runtime6/types4) pass. Codec originalBody11 cold calls and serialize's whole validation are excluded from stable split24 report and recorded separately; no parse-history mutation of the complete result. Supplemental three existing World classifiers observe the SAME region authority and do not replace the material theorem.

Actual35 refusals include15 OWNED (13 non-noop changes plus cycle/sparse), getter0 and prior raw/caller/result/file retention. On/outside cut, unsupported general plane/weights, stale source/DTO, real IDs, parent material, source-string262145, producer cap21 and malformed/duplicate/version/extra-field codec controls reach their actual stages. Valid request/result/authored overflow witnesses remain explicitly untested. Native full request/result envelopes6/12MiB and own4M, separate authored2MiB, each oldBody2MiB/Model16/Source262144 remain atomic refusal limits. Main request694207/result2137460UTF8; cut4 result2136691, while the authored recipe is only8240. Some individually valid parents may still refuse whole-envelope admission.

66 artifacts,196 actual CAD source inputs with NO virtual demo parser bridge,394 emitted JS/declaration files,390 inherited runtime files and14 source providers unchanged. Evidence `/Users/user/.barocss-ai/v3/evidence-split-body-cad2` pins native-handoff.json, checkpoint.initial.json, output-manifest.json, full logs/runtime and actual source/codecs. Native availability notices were delivered once to Integration and Planner. Ready for immediate exact SINGLE-commit serial adoption; actual local adoption is pending.

This is native partial delivery only. KEEP1437/536/1029 OPEN. Existing downstream1446 still needs an actual Solid Editor session, whole two-output1348 mesh/1351 GPU/Viewer admission, two real draws, one history operation/cut handle, Undo/Redo, Download/fresh Open/re-edit and lifecycle/ref repair acceptance. Existing providers do not prove those uses. General roof-band/rotated/curved cuts need real trim/component/two-cap/material authority;1426 sampled branch is not an exact trim. Existing1119 denial and shared WIP/lock9b798/paused629/Release0.12.2 remain preserved. No product push/release/new dependency or broad old campaign/current-root wait gate.

[Native partial receipt](https://github.com/barocss/barocss/issues/1437#issuecomment-6104301746). Actual local adoption remains pending.


#1437 native partial adoption independently verified

Integration adopted exact native `4d3ea53641428cc3e414a4efabf4bae64dbc27ea` → `3505af21fa1e563e1aec848b4452432baf4cf0f2` at local develop `c361993b8222304f40d79f78a7f717dd98228d3f`. Actual acknowledgement was received. Fixed local Git confirms both new files match native bytes, exact additive README/index suffixes remain and all14 inherited providers are unchanged. All18 checks pass in `/Users/user/.barocss-ai/v3/evidence-split-body-cad2/adoption.json`. No native flow was repeated.

FIRST affected build and ONE real source/API/file flow passed0/0 without native failure/retry. Actual full qualified Body1040mm³ plus source-backed SIDEcutY3 produces two true qualified outputs390+650, exact conserved material/volume, closed embedding/outward/source-qualified lineage and opposite cut image. Public canonical8240-byte authored save/hash/fresh parse restores FULL result; actual1147 cut-only editY4 produces520+520 with same originalBody/roof/IDs and second codec equality. Runtime6/type4 TEN names/public split/owned/serialize/parse,35 refusals/15 OWNED/getter0 and full raw/source/data/file retention remain qualified. Each output has8V/12E/6F/24Uses/8links/24arcs, separate catalogs16+2. Root22 producers+2 authorities=24; codec originalBody11 work remains separate. All full parent/child receipts are retained.

Valid request/result/authored overflow witnesses remain explicitly untested. Full6/12MiB/own4M and authored2MiB are refusal caps, not all-parent-fit guarantees. Each oldBody2MiB/Model16/Source262144 stays unchanged. End-Face24 preparation-prose correction was beforeFIRST, not a native failure or cap change. Two transport recovery requests referred to this SAME scope, adopted once without replay. [Native partial receipt](https://github.com/barocss/barocss/issues/1437#issuecomment-6104301746).

KEEP1437/536/1029 OPEN. Native/adopted availability does not complete1446 actual Solid Editor session, two1348 meshes/1351 GPU/Viewer draws, history/cut handle/UndoRedo/Download/freshOpen/re-edit/reference lifecycle or general cuts. Existing1119 denial/current-root/pausedRelease/WIP remains.1433 abstract Shell is not cast to Solid. Future1442 graph/1440 sampler work remains read-only preparation, no code authorization or order override. Both native and verified adoption notices were delivered to Integration/Planner; recipient use remains separate. No product push/release or broad old campaign.

[Verified native partial adoption](https://github.com/barocss/barocss/issues/1437#issuecomment-6104372086). Both verification notices were tool-accepted.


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


# #1499 native exact paired curved Surface curves verified; local adoption pending

Immutable native parent `d5decae7468f24f06d697db8cfc7aa2096e85487` → FIRST `897eab3f8d8b40ccc0ffd1c503807a516fcfb524` → demo-only repair `8d8eda4b391928efc446f8978f3eef83510d268b`, clean branch `codex/cad2-exact-paired-vlinear-intersection`. Exactly five frozen paths: new public leaf/private polynomial/demo, additive CAD index/README. Full contract was published before code at Wiki27d41e6. The physical-mm versus dimensionless-UV observation field meaning was clarified statically before FIRST at930986e, without schema/tolerance/profile changes.

FIRST affected build0/ONEflow1 stopped at an ineffective OWNED oracle: equal-byte comments changed, while the complete data still matched coherent reconstruction from the new request. Full26 partial files/412 observed runtime/logs/hashes remain preserved. One distinct demo-only line now changes retained Source size against its stale report. No product validator restriction, new hash contract, numerical/cap/geometry/provider change. SAMEretry1 affected build0 and ONEsource/API/file flow0. [FIRST receipt](https://github.com/barocss/barocss/issues/1499#issuecomment-6106724829).

Actual two genuine curved Source0 Surfaces A=(u,v,u²),B=(s−3,(s−3)²,t), original domains A.U[-1,1]/V[-.5,1.5],B.U[2,4]/V[-.25,1.25], retain both full Models3 and unrelated siblings. Repeated selected Surface id support and Model name intersection_model stay qualified by distinct sourceIds and actual object indices1/2. An unrelated sibling at X12000 remains preserved; selected bounds are not imposed on unrelated original objects.

On original-UA interval[-.75,.75], World=(u,u²,u²),UVA=(u,u²),UVB=(u+3,u²). All three native Curves share degree4/five poles/ten copied original-UA clamp knots/unit weights. Full stored-source profile reduction, exact physicalX affine map, nonzero coupled determinant, both original UV hull gaps and complete polynomial composition prove actual stored World=SA(UVA)=SB(UVB) over the entire declared interval. This is exact model-coefficient authority, not interpolation of1426 stations or a generic all-branch theorem.

ONE actual1147 edit A[1][0].z−1→−.875 changes WorldZ and UVB.V to f=3/64+59u²/64+u⁴/32. Exact degree4 controls are[4713,303,−951,303,4713]/8192; X[-.75,-.375,0,.375,.75] andY[9/16,0,-3/16,0,9/16] stay unchanged. CenterZ becomes3/64. SourceB and every unrelated original object remain unchanged. Native editor work is separate: original/candidate compiles1/1, selected validation1/domain1,18 point/18 derivative observations, one decimal emission. Editor owned replay remains its separate flow phase.

World has one actual millimetre Source0/Model1 through unchanged compileCurveSource. Both UVs remain complete native Curve DTOs in owned JSON, dimensionless originalUV XY with Z0, bound to their respective original Surface/source/Model. UV source compilation0. They are not emitted into World geometry. Full raw original/edited/World files, UV JSON, hashes, fullrequest fresh-reading/cold reconstruction and once-owned completeReport comparison pass. Runtime4/type4 eight public names and current emitted MAIN constructor/owned replay pass; no new codec/private parser bridge.

Each accepted constructor performs2 original Source compiles,2 selected Surface validations,2 domain queries,3 direct Curve validations and1 World source adoption. Five original-parameter native observations perform15 CurveD0/15 CurveD1/10 SurfaceD0/10 SurfaceD1 attempts=50. Trace/fit/rootSolve/originalSourceEdit calls0 within constructor. Original/compiler/native descendants and additional CLI work remain separate. Maximum observed PHYSICAL point gap is1.5700924586837752e−16mm in both states; relative chain gaps3.14018491736755e−16 and3.1973443004256305e−16. Dimensionless UV D0↔D1 gaps remain separately retained. Whole stored composition residuals are exactly0.

One shared rational context: actual operations54074/64525,gcd6639/10103,floatSearch1575/1827,floatConversions25/29,observedbits1028/1037; limits200000/200000/8192 and<=45 final scalar conversion attempts. All derived coordinates require exactFloat round-trip error0. Zero coefficients can avoid float searches, so measured conversions are not claimed45. The separate small independent polynomial oracle uses120444 operations/1075bits/851 coefficient comparisons, not an old kernel campaign.

38 refusals include16 non-noop OWNED mutations, separate cyclic/sparse/getter owned checks, getter invocations0 and original source/profile/axis/domain/identity/cap controls. Genuine unchanged MAIN interval[-.5,.5] requires nonbinary elevated Y control−1/12 and refuses REPRESENTABILITY after2 real source compiles/2selected validations/2domains, before new Curve/source/native observations. The reused converter's message mentions a derived weight; this executed control concerns a derived coordinate, with unit output weights unchanged.

Genuine valid Source cap witness: two whole original Sources with200000 NUL characters in comments compile to the SAME complete Models first. Their UTF8 sizes200664/200671 remain within262144; escaped full request2402112UTF8/2402104UTF16 exceeds2MiB and actual constructor refuses FILE before any delegate. No fabricated parent or forced result overflow. Accepted prior raw source/curves/proofs/caller values/files remain unchanged after failures.

33 artifacts/205 actual CAD source inputs/no parser bridge/412 emitted JS/declarations/406 inherited runtime files unchanged and24 protected native source files unchanged. MAIN request2096/result24608UTF8; edited2104/25608; both results2221 own values. Root request2MiB/result4MiB/own1M/depth64 and all original Source262144/Model16/native bounds remain refusal limits. Rational-work, own-value,4MiB-result and maximum conversion-boundary witnesses are explicitly untested.

Evidence `/Users/user/.barocss-ai/v3/evidence-exact-paired-vlinear-intersection-cad2` contains native-handoff.json, checkpoint.initial.json/checkpoint.retry1.json, first-failure-manifest.json, output-manifest.json, full native runtime/logs/World and UV files/exact Git blobs. Native availability was delivered once to GPU, Loader and Integration; actual use and actual local adoption are separate. KEEP1499 OPEN until fixed local adoption. Parents #535/#537/#503 retain originalUVtrim→valid splitFace→materialBoolean and all129 requirements/eight stages. TrimFace/topology/Body/Solid, arbitrary Surface pairs, other branches, turning/tangency, global binary64/manufacturing/Editor/Viewer/release remain unclaimed. No old1426 numerical replay or Source/compiler/kernel/dependency/product push/PR/release changes.

[Native receipt](https://github.com/barocss/barocss/issues/1499#issuecomment-6106761280).


# #1499 exact local adoption independently verified

Exact native `d5decae7468f24f06d697db8cfc7aa2096e85487` → FIRST `897eab3f8d8b40ccc0ffd1c503807a516fcfb524` → demo-only repair `8d8eda4b391928efc446f8978f3eef83510d268b` adopted once at local develop `3527c952428d1fb0ed5771a3d496296dab3d06ea`. Actual trusted Integration acknowledgement received. Fixed local Git independently confirms all three new files match native bytes, current CAD index/README remain complete with exact native suffixes, and all24 protected source/provider files remain unchanged. All29 checks pass in adoption.json; no native flow was repeated.

Restricted exact paired axis-graph Surface intersection now has native+merged availability. Whole stored World=SA(UVA)=SB(UVB) coefficient identity, original source-qualified UV/domain/Model/sibling binding and nonzero chart prove the unique complete branch only on the admitted declared interval. Actual genuine MAIN and1147-edited quartic pass full native/source/file/cold/once-owned/current-public8 proof. World has physical Source0/Model1; both dimensionless UV DTOs remain owned JSON and are not emitted into World Source. Fifty direct native observations and measured gaps remain separate from exact coefficient proof and nonzero rational/GCD/Floatsearch/conversion work. [Native receipt](https://github.com/barocss/barocss/issues/1499#issuecomment-6106761280).

FIRST build0/flow1 ineffective equal-byte comment oracle,26 partial artifacts/412 observed runtime/logs and distinct one-line demo repair remain. SAME retry1 build0/ONEflow0,33 artifacts/205 native source inputs/no parser bridge/406 inherited runtime unchanged and all original evidence are retained.38 refusals/16non-noop OWNED/getter0 and genuine−1/12 coordinate REPRESENTABILITY + two valid Source escaped2MiB FILE refusal before delegates remain. MAIN result24608/edited25608UTF8, both2221 own values. Rational-work/own/result4MiB/maximum-conversion cap-edge witnesses remain explicitly UNTESTED.

Bounded1499 native scope is complete after fixed adoption. Original UV trimmed Face consumption, valid split Face and material Boolean still need genuine next providers; no cast into1253/1261/1327 is permitted. Generic Surface/all branches/turning/tangency, topology, Body/Solid, globalbinary64/manufacturing, Editor/Viewer and current Root global acceptance/release remain unclaimed. Parents #535/#537/#503 and #1254/#674 stayOPEN with all129 requirements/eightstages. GPU/Loader/Integration received native availability once; GPU/Loader/Integration/Planner received actual fixed verified merged availability separately, tool-accepted. Their actual consumer execution is separate. Current clean authorcheckout/branches/native proof/firstfailure/otherdirtyWIP/pausednon3D/denials remain. No product push/PR/publication/release.

[Verified adoption receipt](https://github.com/barocss/barocss/issues/1499#issuecomment-6106800501).


# #1511 native complementary embedded original-A Faces verified

Immutable native parent `8d8eda4b391928efc446f8978f3eef83510d268b` → SINGLE clean child `67f8a943bcc2e2eeb3361ca9752eb4ef97aa427c`, branch `codex/cad2-paired-uv-complementary-faces`. Exactly five frozen paths: new public leaf/private proof/demo and additive CAD index/README. Before-code contract Wiki f157c0c. FIRST affected library build0 and ONE source/API/file flow0; no native failure or repair. Existing1499/1253/1261/1327/iso/interval/adopt/compiler/kernels remain unchanged.

Actual FULL1499 from two genuine curved sources over UA[-1,.5] produces two valid complementary Faces on ORIGINAL A, covering this U window and its full native V[-.5,1.5]. Entire original A and B sources/Models/siblings/both UVs/parent proof remain. The original quartic World cut and original-A UV curve are unchanged. Source-qualified support/Model8 refs bind actual objects rather than assumed prefix names.

Actual two V-boundary isocurves and two full1378 source-interval receipts restrict U[-1,1] to[-1,.5], using one native right cut alpha3/4. Four exact fixed-U World Lines and six dimensionless UV Lines copy actual boundary/cut endpoint data. One real World Source0/Model8 contains originalA and seven World Curves; UVs/topology remain owned data and are not World geometry. Full old source/Models/stages/provenance/counts are retained. No FaceBundle/Plane-parent cast or old interval repair.

The graph has6 vertices,7 canonical edges,2 Faces,2 loops,8 Uses and38 reserved roles. All seven entire stored edge/pcurve compositions agree exactly with original A. Strict cutV−Vmin/Vmax−cutV hull gaps3/8 and1/2 plus nonzero original XY determinant/Gram prove globally injective Surface graph and two embedded closed disks. Their interiors are disjoint and their closed union equals the declared UV window; outside-window coverage is not claimed. The shared cut has opposite effective Uses. Reverse mode reverses both complete loops/senses ONCE without reversing native Curves; World Source hash remains the same.

ONE actual1147 edit A[1][0].z−1→−.875 rebuilds the genuine exact paired parent, natural/side/cut images and both Faces. OriginalB is unchanged. Exact UV areas remain9/8 +15/8 =3 with conservation residual0. These are dimensionless UV² values, not physical Surface areas or occupied volume. Whole source/model/UV/edge coefficient proof, geometry/corner/loop checks, raw Source/UV JSON/fullrequest save/hash/fresh cold constructor, once-owned fullReport and runtime4/type4 emitted-public eight names pass. No new codec/private parser bridge.

Each success performs parent whole validation1,actualiso2,actualsourceInterval2,sideWorldvalidations4,UVvalidations6,WorldModel8 adoption1. Seven GLOBALedges are observed once at five native stations:35 slots,70 CurveD0/70 CurveD1/35 SurfaceD0/35 SurfaceD1 attempts=210 root native calls. All105 root D1 calls evaluated,0 root refusals. Parent/compiler/iso/interval descendants are separate. Each actual interval child retains12 D0/12 D1 attempts,11 evaluated/1 real native C0 refusal from its internal insertion witness; this is not a new Face-edge refusal or zero transitive work.

Root exact arithmetic MAIN/reverse60847operations/11353gcd/5bits,edited66995/14364/17bits; Floatsearch/conversions0. Limits200000/200000/8192 and no new rational Float conversion. Maximum physical point gap1.6653345369377348e−16mm and relative chain gap2.96059473233375e−16; dimensionless UV gaps remain separate. Whole stored model residuals0. Independent demo oracle56811operations/1075bits/1891 comparisons is separate, not an old kernel campaign.

34 refusals include18 non-noop OWNED controls and getter invocations0, source/identity/region/domain/cap and atomic accepted-state/file retention. Actual valid1499 midpoint window[-.75,.75] executes the real old two-cut interval path, then refuses REPRESENTABILITY at edge0 because its stored World coefficient does not exactly compose with originalA. Error phase proof retains parent1/iso2/interval2/side4/UV6/adopt1 and0 new observations. Native interval output is not healed. A full-U control reaches earlier1499 coordinate REPRESENTABILITY; it is not relabeled as this wrapper's proper-subrange failure. Both controls preserve accepted sources/results/files.

55 artifacts,207 actual CAD source inputs/no parser bridge,416 emitted JS/declaration files,410 inherited runtime files unchanged and32 protected native source/provider files unchanged. MAIN request24594/result122421UTF8; edited25202/124815; reverse same asMAIN. Each result11216 own values. Fullrequest4MiB/result16MiB/own4M and oldSource262144/Model16/provider limits remain atomic refusal bounds. Aggregate request/result, rational-work and own-value boundaries are explicitly UNTESTED, not all-parent-fit guarantees.

Evidence `/Users/user/.barocss-ai/v3/evidence-paired-uv-split-faces-cad2` pins native-handoff.json/checkpoint.initial.json/output-manifest.json/full logs/runtime/exact blobs/raw source/UV/graphs/proofs. Native availability delivered once to GPU, Loader and Integration; actual consumer use and fixed local adoption remain separate. KEEP1511 OPEN until actual fixed adoption. Parents535/537/536/503 retain B-side/whole-window continuation, sewn material topology/Body/occupied-volume Boolean/general or holed trims/globalbinary64/manufacturing/Editor/Viewer/release requirements and all129 requirements/eight stages. No product push/PR/dependency/oldcampaign/newWork/release or paused-role changes.

[Native receipt](https://github.com/barocss/barocss/issues/1511#issuecomment-6107173743).


# #1511 exact local adoption independently verified

Immutable native `8d8eda4b391928efc446f8978f3eef83510d268b` → SINGLE child `67f8a943bcc2e2eeb3361ca9752eb4ef97aa427c` adopted once at local develop `34638bba16745caa719dde702c8f7379aee04080`. Actual trusted Integration acknowledgement received. Fixed local Git independently confirms all three new files match native bytes, complete current CAD index/README preserve exact native additions, and all32 protected source/provider files remain unchanged. All37 checks pass in adoption.json. No native flow was repeated.

FIRST native build0/ONE source/API/file flow0, no failure/retry. FULL1499 from genuine paired curved sources overoriginalA UA[-1,.5]×fullV produces two valid complementary embedded XYgraph Faces. FullA/B sources/Models/bothUVs/exact parent/quartic cut stay retained. Whole7-edge source/pcurve/Surface composition0, strictVgaps/nonzeroXYGram, global6V7E2F8Uses/opposite sharedcut/closed simpleUVdisks/disjoint interiors/closedwindowcover pass. Reverse mode flips both complete loops once with World Source/Curves unchanged. Actual1147 edit changes geometry and rebuilds both Faces; UV areas remain9/8+15/8=3 dimensionless with exactsum residual0. Physical Surface area and outsidewindow coverage remain unclaimed. [Native receipt](https://github.com/barocss/barocss/issues/1511#issuecomment-6107173743).

35 root stations/210 direct native attempts retain105 evaluatedD1/0 root refusals. Each actual1378 interval descendant retains12D1 attempts/11evaluated/1nativeC0 witness refusal; parent/iso/compiler work is separately scoped. Rootq operations60847/66995,gcd11353/14364,bits5/17,Floatsearch/conversions0 do not imply zero descendants. Raw WorldSourceModel8+dimensionlessUV/topology/fullrequest cold rebuild/once-owned/current-public8/34refusals18non-noopOWNED/getter0 and accepted-state/file retention pass. The SourceModel8 geometry file is not a Face codec.

Actual valid1499 midpoint window executes old interval generation then fails new exact wholeedge binding with REPRESENTABILITY. No output/source/kernel healing. FullU control reaches earlier1499 representation refusal; stages remain honest. Aggregate4MiB-request/16MiB-result, rational-work and own4M cap-edge witnesses remain UNTESTED.55artifacts/207source inputs/no parser bridge/416runtime/410inherited unchanged/32protected files retained; main24594/122421UTF8,edited25202/124815,own11216.

Bounded1511 native scope is complete after fixed adoption. GPU/Loader/Integration received native availability once and actual verified merged availability separately; Planner received newIssue and finalfixedavailability. Tool acceptance is not actualconsumer execution. Parents #535/#537/#536/#503 and all129requirements/eightstages remainOPEN. B-side/outsidewindow/general or holed trims, sewn material topology/Body/Solid/occupiedBoolean, globalbinary64/manufacturing/Editor/Viewer/currentRoot/release remain separate. Activeclean authorcheckout/branches/evidence/oldfailureproof/otherdirtyWIP/fourpausedroles/denials preserved. No product push/PR/dependency/newWork/release.

[Verified adoption receipt](https://github.com/barocss/barocss/issues/1511#issuecomment-6107223980).
