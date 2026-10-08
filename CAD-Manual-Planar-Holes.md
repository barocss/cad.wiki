# CAD planar faces with polygon holes

## 2026-10-08 — Own affine material-hole mesh: native implementation653

**Status: native-implemented; sole GPU integration/current-host adoption pending.** Native653 `a42a0c193d2864b6ca2f211500b0426edf550c98`, immutable651 `15ffe1ec76209c05c8b805c2f7fabaa67e427206`. [Completion and exact local evidence](https://github.com/barocss/barocss/issues/653#issuecomment-6050401867).

Use `tessellateConvexPlanarFaceWithHoles(face)` on a genuine650 face; `validateConvexPlanarFaceWithHolesMesh(result)` rebuilds its original parent and display evidence. Owned result has `face`, `mesh`, `boundaryPaths`, `triangulation`, `report`; mesh positions/normals come from actual original SurfaceD1 at original UV. Native Line paths separately preserve Curve/use/pcurve/loop/vertex identities and native intervals. Internal bridges/diagonals are display metadata, never CAD edges.

Own maximal planar visibility graph uses original native vertices and material boundary/open-hole/SAT constraints. Coverage checks include original boundary incidence, opposite internal uses, nonoverlap, hole exclusion, winding, Euler, V+2H−2 count and guarded outer-minus-hole UV area. No Steiner vertices, external triangulator, integer XY coercion, Float32 geometry replacement or centroid-only proof. Limits:15 vertices/15 true boundaries/2 holes/17 triangles/18 internal edges/2 bridges; arrays XYZ45/normal45/UV30/index51. Model16 unchanged.

One final affected CAD build and one actual source/native-file flow passed at the exact clean head. Four cases (tilted/skew hole, two separated nonrectangular holes/nonunit domains, authored reversal, same-ID moved hole) produced32 vertices/34 triangles/32 true paths/96 native boundary samples; four original source0 and raw lexical signed-zero owned JSON rebuilds passed. Eight guarded refusals retained prior native data. First example strict equality of separately accumulated physical areas failed; full initial logs/files retained, example-only correction used declared existing physical-area policy, native/cases unchanged, same flow retry passed. Local maximum Line/Surface difference7.691850745534255e−16mm and area residual3.552713678800501e−15mm2 are observations, not global certification.

Example: `node examples/cad-nurbs/own-convex-planar-face-holes-preview-demo.mjs --source OUTPUT`. GPU received native653 once, queued safely after active654. Execute Loader also received exact native653 once; its material-hole adapter adoption is separately pending. Native validity may succeed while an unsafe display orientation refuses. Broader tests/readers/archive/parity/Review/precision campaigns deferred. `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`; general curved/nonconvex/touching/nested trims, feature graphs, sewing/Boolean/detail and exchange remain open.

[CAD manual](CAD-Manual) · [Polygon regions and shells](CAD-Manual-Polygon-Regions) · [Commercial feature backlog](CAD-Feature-Backlog)

## Availability

Original one-hole planar face #572 is native implemented at `a6c05ad4762f76e6de92a04454d29a23c3170c17`, parent571 `80fcaef1730f080cebe0d2d5f71a0a7dab92bd3d`. Affected build/real native demo and exact-head current-host API import passed; native572 is prototype-integrated at `49fa77a1d14882bab2e57ec7c6340a9d21051af6`. Actual native575 hole-face raster is prototype-integrated through578; choose CAD · Planar face with hole + edges. Tessellation consumer #575 is now native implemented at `10a7ef7832819508bd48e3af4768c54bd3538ae6`, with affected build and actual API demo passed; Native575 is prototype-integrated at `5c1c828ce8bb0af85d38708410d4166be21e5491`; actual GPU hole-face raster is prototype-integrated through578. Broader validation is deferred; private experimental.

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

Evidence `/Users/user/.barocss-ai/v3/evidence-572-cad` retains exact source/Model/two-loop topology/query/report/receipts and38-module import closure. GPU integrated the572-only child once after ancestors; [receipt](https://github.com/barocss/barocss/issues/572#issuecomment-6019972305). Existing566 single-loop and567/569/571 shell/preview/ray APIs stay unchanged; this new hole family is not accepted by them automatically.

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

Evidence `/Users/user/.barocss-ai/v3/evidence-575-cad` contains actual bundles/packets/paths/provenance/slabs/limits/area/coverage/receipts and39-module closure. Status is prototype-integrated with affected build/API demo/current-host API import smoke passed; actual hole-face raster is prototype-integrated through578. No extrusion, curved/multiple holes, general constrained triangulation, Boolean/solid or manufacturing certificate. Broader validation remains deferred.

## Original through-hole shell576 — native implemented

[#576](https://github.com/barocss/barocss/issues/576) is native implemented at `5413b1b153e1f12e0cfde96e2f1badf76aa6abc7` from native575. It extrudes the actual572 face into real placed annular caps plus outer/inner lateral Surfaces and shared original edge incidence. CombinedN<=12, +Z integer height1..10000mm, N+2faces/2Nvertices/3Nedges/6Nqualified uses. Hole wall normals point into the void; no triangle welding as native identity. Annular caps contribute0 to weighted Euler and expected shell Euler is0, not the naive disk-face V-E+F=2 check. Closed/incidence are combinatorial only, topologyCertified:false/solid:false remain. GPU integrated the576-only child at `f423bba9437c0461538c944993ec56192b0e69dc`, with affected build, actual native demo and focused browser API import smoke passing at task/merged head (6.1s/6.3s). [Integration receipt](https://github.com/barocss/barocss/issues/576#issuecomment-6020112599). This is native availability, not through-hole raster or certification. Actual shell mesh consumer577 is dispatched; its later GPU display remains gated.

## Actual through-hole shell usage and smoke

```ts
const construction = buildXYPolygonPrismShellWithHole(bundle,
  { bodyId: 'cutout_plate', distanceMM: 6 });
const incidence = validateXYPolygonPrismShellWithHole(construction.shell);
```

`bundle` is the original572 owned one-hole face. The shell returns original `sourceFace`, explicit construction, two caps with validated `local` faces, `placement` and actual `world.geometry/topology`, actual outer/inner natural wall FaceBundles, global vertices/edges with two qualified opposite uses, and a report. Bottom orientation is reverse, top forward. Original source identities and authored CW/CCW data remain unchanged; derived world source IDs/Curves/Surface/pcurves are separately bound.

Actual576 square10x10 minus4x4, height6 gives10faces/16vertices/24edges/48uses, referenceSweptVolumeMM3=504 and weightedEuler0. All four authored loop orientations retain source data. The real inner-left wall normal is+X into the void and outer-left normal-X. ConcaveL/triangle hole gives11/18/27/54 and reference4020; cap hole/notch classification remains empty. Corrupt reference/opposite use/missing or duplicate use/misplaced cap/distance0 reject atomically. These construction references are not certified mass properties.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-shell-hole-demo.mjs /tmp/barocss-through-hole-shell-prototype
```

[Actual native handoff](https://github.com/barocss/barocss/issues/576#issuecomment-6019995962), evidence `/Users/user/.barocss-ai/v3/evidence-576-cad`. Native build/demo and integrated current-host API smoke passed; local merge `f423bba9437c0461538c944993ec56192b0e69dc`, broader validation deferred. [577](https://github.com/barocss/barocss/issues/577) is the assigned actual-world shell mesh consumer, planned until its real run completes. Existing569/571/575 do not automatically accept this new shell family.

## Actual through-hole shell mesh577 — native implemented

```ts
const preview = tessellateXYPolygonPrismShellWithHole(construction.shell,
  { meshId: 'cutout_display', revision: 1 });
```

The result contains existing PreviewPacket0, contiguous actual faceRanges, original global edgePaths/edgeProvenance and a native/display report. Caps reuse575 connectivity/UV only; every emitted cap position/normal is evaluated on its actual576 placed world SurfaceD1, with original world pcurve/Curve/source binding. Bottom normals/winding reverse; inner wall normals point into the void. Each actual natural wall produces four face-local hard-normal vertices/two triangles. Each global edge appears once from its canonical qualified native Curve, never welding/triangle/slab seams.

Actual square orientations yield64vertices/32triangles/24paths and84mm2 per annular cap, bounds[0,0,0]..[10,10,6]. ConcaveL/triangle hole yields76/38/27 and670mm2 per cap; hole/notch remain empty. Actual evaluatedZ6.000000000000001 is retained, not snapped, and compared to6 within1e-9mm. Corrupt cap/inner-wall reference/opposed use/ID collision/revision reject, prior shell/packet reusable. Limits: <=14faces/576vertices/288triangles/36two-point paths; mesh ID ASCII1..128 distinct from native IDs/Model names, revision0..2147483647. Existing native snapshot/packet limits and uncertified/solid:false reports remain unchanged.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-shell-hole-preview-demo.mjs /tmp/barocss-through-hole-shell-preview-prototype
```

[Actual577 handoff](https://github.com/barocss/barocss/issues/577#issuecomment-6020215673), native `120ed833e8a87e050c31501de9aa2c5f5a0d8f5f`, evidence `/Users/user/.barocss-ai/v3/evidence-577-cad`. Build/API demo and exact-head current-host API import passed; native577 is prototype-integrated at `726635e3bbfd6bc8e38b62c76453849749d6983d`. Actual through-hole GPU display580 remains active; broader validation is deferred. This differs from completed578 planar-hole raster. Broader validation deferred.

## Assigned native cutout intent579 — planned execution

[579](https://github.com/barocss/barocss/issues/579) adds a distinct `barocss-xy-polygon-prism-hole-feature` version0/mm document with original outer/hole integer profiles and one +Z extrusion feature. Planned APIs evaluateXYPolygonPrismHoleDocument, updateXYPolygonPrismHoleDocument, serializeXYPolygonPrismHoleDocument and parseXYPolygonPrismHoleDocument consume actual572/576/577. Whole outer/hole/height edit candidate must succeed before returning; six stable native intent IDs and strict references stay separate from display identity. Save/Open excludes compiled source/native Models/packet/camera/certificates. Existing single-loop/Box/project formats remain unchanged. Assigned/dispatched only; no new native API or workspace editing is claimed until its actual build/run evidence. Subsequent UI is a separate consumer.

## Actual cutout parts and next workspace

[Cutout parts function manual](CAD-Manual-Cutout-Parts) records completed580 original cap/wall/24-edge GPU display, native579 actual whole-candidate intent/edit/Save/Open and assigned582 workspace plus581 original ray query. Display580 is prototype-integrated; workspace582/ray581 remain active plans. Broader validation is deferred.
