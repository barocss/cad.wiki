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

## Closed exact quad-patch incidence — active #1057

[Frozen contract](https://github.com/barocss/barocss/issues/1057#issuecomment-6083652748) at immutableparent39fe2200. Implementation is active; no new runtime pass is inferred.

The operation composes existing exact pair proofs across2..6 source-qualified FaceBundles. Exactly2N pairs cover all4N local boundaries once. Complete budgets/IDs/Face connectedness precede child work. Each of up to12 actual children receives2 assets/1pair and keeps its entire original open report/free boundaries. Global closure derives only from explicit actual endpoint-class associations and a complete qualified Edge/Face/vertex-link graph. Vertex-link degree counts arc multiplicity and allows two-node parallel-arc cycles. Euler is diagnostic; no forced sphere/volume.

`buildClosedExactPatchShell` and its full owned validator will return originalassets/pairs/options/fullpairResults/globalgraph/report. Options shellId/resultIdPrefix/maximumPairEvaluations/maximumObservationPairs have prefix<=5,12children/36observations. Parent1013 API/limits/owned report schema remain unchanged. Closed and abstract incidence-manifold status stay distinct from geometric embedding/self-intersection/inside-outside/Solid. This is a Boolean foundation; general3D Boolean remains open.
