# CAD planar faces with polygon holes

[CAD manual](CAD-Manual) · [Polygon regions and shells](CAD-Manual-Polygon-Regions) · [Commercial feature backlog](CAD-Feature-Backlog)

## Availability

Original one-hole planar face #572 is native implemented at `a6c05ad4762f76e6de92a04454d29a23c3170c17`, parent571 `80fcaef1730f080cebe0d2d5f71a0a7dab92bd3d`. Affected build/real native demo passed; serial GPU integration and actual browser display remain queued. Tessellation consumer #575 is ready and assigned, not available yet. Broader validation is deferred; private experimental.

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

## Assigned next: actual native face tessellation575

[#575](https://github.com/barocss/barocss/issues/575) consumes this real two-loop face, with bounded vertical-slab rational connectivity and actual owning Surface/D1 positions/normals/UV. Planned output is unchanged PreviewPacket0 plus original outer/inner Curve paths/provenance, at most264vertices/132triangles/12paths. Slab splits/triangle diagonals are derived mesh seams, not native edges. Square cutout and concave missing quadrant must stay empty. Affected build and one real API demo are the checkpoint; broader quality validation remains deferred. GPU visible consumer and hole-profile extrusion need later explicit contracts.
