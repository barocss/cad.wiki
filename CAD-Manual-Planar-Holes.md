# CAD planar faces with polygon holes

[CAD manual](CAD-Manual) · [Polygon regions and shells](CAD-Manual-Polygon-Regions) · [Commercial feature backlog](CAD-Feature-Backlog)

## Availability

Original one-hole planar face #572 is native implemented at `a6c05ad4762f76e6de92a04454d29a23c3170c17`, parent571 `80fcaef1730f080cebe0d2d5f71a0a7dab92bd3d`. Affected build/real native demo passed; serial GPU integration and actual browser display remain queued. Tessellation consumer #575 is now native implemented at `10a7ef7832819508bd48e3af4768c54bd3538ae6`, with affected build and actual API demo passed; GPU raster/integration remain queued. Broader validation is deferred; private experimental.

## Create and classify a native cutout face

```js
import {buildXYPolygonRegion,buildXYPolygonPlanarFaceWithHole,
 classifyXYPolygonPlanarFaceWithHolePoint} from './packages/barocss-cad/dist/index.js';
const outer=buildXYPolygonRegion({id:'outer',points:[[0,0],[10,0],[10,10],[0,10]]}).curve;
const hole=buildXYPolygonRegion({id:'hole',points:[[3,3],[7,3],[7,7],[3,7]]}).curve;
const {bundle,report}=buildXYPolygonPlanarFaceWithHole(outer,hole,{faceId:'plate'});
console.log(report.areasMM2); // outer100,hole16,net84
console.log(classifyXYPolygonPlanarFaceWithHolePoint(bundle,[5,5,0]).classification); // outside
console.log(classifyXYPolygonPlanarFaceWithHolePoint(bundle,[3,5,0]).classification); // boundary
```

The actual Model owns both authored source Curves, one shared degree1-by-degree1 +Z Surface and one native segment Curve per original edge. The distinct version0 `xy-polygon-planar-face-with-hole` topology has outer CCW and inner CW directed loops/pcurves, preserving original authored order/orientation and IDs. Every edge binds its native Curve, source segment/parameter, loop role and vertices. `[1,1,0]` is inside the remaining face; `[5,5,0]` is outside in the cutout; `[3,3,0]` has two original inner boundary hits. UV remains affine and unclamped even for outside queries.

## Limits and failures

Exactly one hole, each canonical simple integerXY/Z0 loop has>=3 vertices, combined<=12; coordinates+/-10000 mm. Hole is strictly inside actual outer polygon, with no crossing/touch/shared endpoint/collinear contact. Exact safe-integer segment predicates and vertex winding reject a hole edge that exits a concave outer despite inside endpoints. No centroid/bounds substitute, snapping/healing or construction tolerance.

Face ID ASCII1..80; all native/derived IDs distinct and<=128. CombinedN+3<=15 Model objects preserve existing16 limit. Owned snapshot budgets16384values/depth12/arrays128/records16/strings128. Actual endpoint/midpoint pcurve-to-Curve/Surface evaluation comparison is1e-9mm, not manufacturing tolerance. Whole invalid bundle/query rejects; previous good bundle/query stay usable. Point query is integerXYZ/Z0 only. GeometricValidity:not-certified,topologyCertified:false,solid:false remain.

## Actual evidence

[#572 native handoff](https://github.com/barocss/barocss/issues/572#issuecomment-6019431114): all four authored outer/hole CW/CCW combinations retain source data, areas100/16/84,8vertices/8edges/2loops/11objects, actual directed areas+100/-16. ConcaveL with a strict triangle hole gives700/30/net670 and12objects. Hole-edge exit, touching/outside holes, corrupt inner pcurve and original Curve reference reject; prior result is reusable. Original Surface/Curves/pcurves are evaluated; no GPU raster/mesh/extrusion or solid certification is claimed.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-planar-face-hole-demo.mjs /tmp/barocss-planar-face-hole-prototype
```

Evidence `/Users/user/.barocss-ai/v3/evidence-572-cad` retains exact source/Model/two-loop topology/query/report/receipts and38-module import closure. GPU alone serially integrates the572-only child after ancestors. Existing566 single-loop and567/569/571 shell/preview/ray APIs stay unchanged; this new hole family is not accepted by them automatically.

## Actual native face tessellation575 — native implemented

```js
import {tessellateXYPolygonPlanarFaceWithHole} from './packages/barocss-cad/dist/index.js';
// bundle is the actual572 two-loop face created above.
const preview=tessellateXYPolygonPlanarFaceWithHole(bundle,{meshId:'plate_preview',revision:0});
console.log(preview.edgePaths.length); // 8 original outer/inner native edges
```

Native `10a7ef7832819508bd48e3af4768c54bd3538ae6` consumes the actual unchanged572 bundle. Original Curve endpoints define at most11 vertical slabs. Checked reduced rational midpoint intersections/pairing create original hole-preserving connectivity; exact collapsed triangle pieces alone are omitted. Each emitted corner's UV comes from its actual native pcurve/parameter fraction, then actual owning SurfaceD1 gives position/+Z unit normal. Actual Curve/rational cut binding uses1e-9mm evaluation comparison. This is real native-to-packet lineage, not an independent analytic fixture.

Output is unchanged PreviewPacket0, original `{id,points}` edgePaths, native edge/Curve/source segment/range/loop-role/use-sense provenance and decomposition/native/display report. Slab seams and triangle diagonals are derived display structure, not native edges. Mesh ID is ASCII1..128 distinct from native IDs/Model name; revision0..2147483647. Input retains16384 values/depth12/arrays128/records16/strings128; display<=66trapezoids/264vertices/132triangles/12two-point paths. Rational numerator<=1.2e9, denominator<=40000 and intermediate operations must stay safe integers. Positive CCW world triangles must remain positive in Float32, otherwise reject without healing. Packet bounds derive from actual positions; invalid input and native mesh-ID collisions reject and retain previous results.

[Actual575 handoff](https://github.com/barocss/barocss/issues/575#issuecomment-6019751624). All four authored square loop orientations retain original native data and produce16vertices/8triangles/8paths with mesh/native area84mm2; [1,1] covered, [5,5] cutout and [11,5] outside empty. Actual concaveL/triangle-hole produces20/10/9 and670mm2, excluding its hole/missing quadrant. Triangular outer/triangle-hole produces16/7/6 and70mm2 with one exactly collapsed piece omitted. Native-vs-display area comparison is1e-8+1e-12*max(1,nativeArea)mm2. Every corner and original path resolves actual native Surface/D1/UV/Curve/source/loop references; corrupt inner pcurve/reference rejects and previous bundle/packet stays reusable.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-planar-face-hole-preview-demo.mjs /tmp/barocss-hole-face-preview-prototype
```

Evidence `/Users/user/.barocss-ai/v3/evidence-575-cad` contains actual bundles/packets/paths/provenance/slabs/limits/area/coverage/receipts and39-module closure. Status is native implemented, GPU serial integration/raster queued. No extrusion, curved/multiple holes, general constrained triangulation, Boolean/solid or manufacturing certificate. Broader validation remains deferred.

## Assigned next: original through-hole shell576

[#576](https://github.com/barocss/barocss/issues/576) is ready and dispatched from native575. It extrudes the actual572 face into real placed annular caps plus outer/inner lateral Surfaces and shared original edge incidence. CombinedN<=12, +Z integer height1..10000mm, N+2faces/2Nvertices/3Nedges/6Nqualified uses. Hole wall normals point into the void; no triangle welding as native identity. Annular caps contribute0 to weighted Euler and expected shell Euler is0, not the naive disk-face V-E+F=2 check. Closed/incidence are combinatorial only, topologyCertified:false/solid:false remain. Actual shell mesh and GPU display are later consumers; no shell result exists yet.
