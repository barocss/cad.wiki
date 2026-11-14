# Native coplanar Face Boolean regions

## Native transverse Curve crossings against Face material — #986

[Native receipt](https://github.com/barocss/barocss/issues/986#issuecomment-6080118835) confirms the first CAD build and actual source/file flow at `74faa34fb1f7293370286f1d923f0726e29ad337`: 13 families, 14 events and 23 expected refusals. [Integration receipt](https://github.com/barocss/barocss/issues/986#issuecomment-6080332989) confirms the first Node22 build and same14-event flow at `fb9f919365787ec0ed0fa4b06eea5d890440686e`. Target use remains separate. [Detailed roadmap](CAD-Product-Roadmap#stage-4--intersections-and-trims) records the next work.

```ts
const result = cad.intersectCurveWithPlanarFaceMaterial(curve, face, {
  evaluationId: 'crossings', resultIdPrefix: 'cross',
  pointEventIds: ['crossing_0', 'crossing_1', 'crossing_2'],
  maximumBracketRestrictions: 192, maximumClassifications: 192,
});
cad.validateCurvePlanarFaceMaterialIntersection(result);
```

The Face must be an actual owned `buildConvexPlanarFaceWithHoles` result. The query retains the actual wide degree1/2 or cubic Curve–Plane result and requires original D1 plus safely opposite side observations. Every contribution keeps its original bracket and actual local Bezier interval extraction. All positive-weight restricted controls are mapped into original dimensionless UV; every chart/loop halfspace must support one consistent decision. The real Face classifier then supplies material/hole/outside/chart/boundary data and original edge/curve/use/pcurve/Line parameter/D1 contributors.

Supported Curve degree1..3/poles<=64 and Face1..2holes/3..8Lines per loop/total<=15 use originalXYZabs<=10000mm. Knot domains remain original. Prefix<=8, root event slots128/192 and explicit direct trim budgets<=192. Rootwork occurs before complete trim-stage admission; no restriction/classification precedes that admission. Face Source0 Model16, parent Curve/Plane Model2 and interval models remain separate. The actual maximum-Face and64-pole/63-span cases passed cold source/owned reconstruction and copied ownership.

A boundary-crossing or near-boundary hull refuses UNCERTAINTY. Exact boundary constraints retain genuine classifier contributors. The stronger512EPS hull guard normally preempts the native65064EPS uncertainty check. A separate classifier reference failure is not attached as a fabricated production cause; actually reached native failures retain their causes. Unsupported endpoint/tangent/coincident data, budgets and tampering refuse atomically.

This is guarded local constructed-control-hull evidence with the inherited1e-7 interval binding policy. It is not an original/global binary64 enclosure or manufacturing certificate. Point/provenance records are not sewn topology, Face trimming, Boolean Solid or persistent naming.

```sh
node examples/cad-nurbs/curve-planar-face-material-demo.mjs --source /tmp/cad-face-crossings
```


Status: **prototype-integrated**, [#881](https://github.com/barocss/barocss/issues/881#issuecomment-6069084692), local `59c1c02b095c6b3ddbf5bd9f9b14754589b9f3f9`. Native aggregate `8f533898` → `69027a2c` was adopted once. Affected CAD build and one source/file/public-compiled flow passed11 cases and15 refusals. This is a native planar-region foundation; solid Boolean/sewing/curved boundaries/general B-Rep naming/global quality and actual renderer adoption remain separate.

## Functions and caller input

`booleanCoplanarFaces(faceA, faceB, options)` accepts two complete owned `ConvexPlanarFaceResult` objects reconstructed by the existing native validator. Each has one strict convex3..8-edge outer loop of original equal-weight two-pole native Lines, no input holes. Support is actual degree1×1/four-pole equal-weight affine Surface. Both coefficient/weight/knot/domain charts must match bitwise apart from IDs. The plane can be tilted/sheared in authored XYZ; it is not restricted to world XY. Different support charts/curved boundaries refuse.

`validateCoplanarFaceBoolean(result)` rebuilds the entire owned input/operation/arrangement/source/fragment/loop/component/report. `CoplanarFaceBooleanError`/DiagnosticCode and eight DTOs are public (12 names total). Native source/mm/IDs/parameters remain authoritative. Support/face/curve IDs are qualified by operand; equal IDs across operands are not merged by name.

```js
import { booleanCoplanarFaces, validateCoplanarFaceBoolean } from '@barocss/cad';
// faceA and faceB are actual validated native convex Face results.
const result = booleanCoplanarFaces(faceA, faceB, {
  operation: 'difference', // A minus B; also 'union' or 'intersection'
  evaluationId: 'native_difference',
  resultIdPrefix: 'difference',
  maximumPairTests: 64,
  maximumFragments: 64,
});
const report = validateCoplanarFaceBoolean(result);
console.log(report.componentCount, report.holeCount, report.areaUV);
```

This usage snippet is documentation, not another executed test. The actual demo below builds genuine inputs and checks the compiled public names separately.

## Output and source ownership

The result is a nonconvex/holed planar-region DTO, not an existing convex-face or solid DTO. It keeps actual operand data, copied derived support, crossing events/vertices, selected native fragments, oriented loops/components, world Source0 chunks and report. Every component's outer/hole loops and source/use/edge/curve/pcurve/parameter lineage are retained. Empty and disconnected results are explicit; no hidden component deletion.

World fragments use the real original Curve interval extractor. Original endpoints/parameters/signs are preserved; crossing binding residuals are observed, never snapped/healed. Each fragment's dimensionless UV pcurve and native point/D1-to-support chain observations are separate from world XYZ/mm. Outer loops are CCW, holes CW in the actual support chart; fragment traversal sense and original face/use orientation are recorded.

`sources` chunks contain the copied world support and at most15 selected world Curves, so each real Model0 stays within the existing16-object limit. UV pcurves remain labelled sidecar parameter geometry. All original input sources/IDs/coefficients/domains stay intact. New support/fragment IDs are derived result identity. The output is not a filled mesh or an all-purpose triangulation reader.

**areaUV is dimensionless support-parameter metadata.** It is not a world mm²/manufacturing area. World area needs the actual support Jacobian/unit contract. Source references and local comparisons do not certify global exactness, incidence sewing, manifold, solid or persistent naming.

## Cases actually exercised

The merged flow saved/cold-reopened11 results. Tilt/shear/nonunit crossing union/intersection/A-minus-B gave24/4/12 UV²; strict containment difference32 UV² with one hole; reverse containment/coincident difference empty. Strip subtraction produced two components18 UV². Disjoint octagons produced two components7 UV² and16 edges across two world sources. An original corner edit changed intersection to4.75 UV² while prior files remained.

Across cases:62 extracted selected fragments,12 proper crossing events,12 real world source chunks and native point/D1 binding observations. Fifteen selected contact/uncertain-root/getter/tamper/work-budget refusals passed. Point touching, partial collinear boundary overlap, unsafe endpoint/root/order/underflow and unsupported support may refuse; exact fully coincident polygon has a separately specified branch. No arbitrary tolerance merge or omitted ambiguous geometry.

Options pair tests1..64, fragments1..64, evaluation IDs1..48 and result prefix1..12. Source coordinates/UV and native-domain/own-output work limits follow the frozen881 claim and report. A finite refusal preserves original operands and prior accepted results. Local1e-7mm/relativeD1 binding policies are observations, not global precision guarantees.

## Run the recorded native route

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/coplanar-face-boolean-demo.mjs --source /tmp/barocss-coplanar-boolean
```

Use Node22/existing dependencies and the current example README. The actual recorded merged flow used114 CAD source inputs and checked12 compiled JS/declaration names. This guide did not rerun a source/reader/archive/test campaign.

## Filled preview and consumers

[#887](https://github.com/barocss/barocss/issues/887#issuecomment-6069538470) is **prototype-integrated** at `ab886bc0acbb61fe5cf5234caf775c609e1e3075`: a dedicated raw authored XYZ/mm mesh v0 for all admitted nonconvex/disconnected/hole/empty regions. It is not PreviewPacket0 or a native rectangular Surface. [Loader #890](https://github.com/barocss/barocss/issues/890#issuecomment-6069668548) is separately integrated at `d534a81e3077d20d59314a66234a727ae0b02263`, actual filled Three hole/disconnected/empty/refusal/resource proof. [GPU #891](https://github.com/barocss/barocss/issues/891#issuecomment-6069643913) separately integrates CPU buffers at `9c6e12c48da4ce5ba5c7701cd3a107152183688b`; GPU renderer/browser adoption is not established by those arrays. [Loader #893](https://github.com/barocss/barocss/issues/893#issuecomment-6069822775) is separately integrated at `cc3a228892c8d6e7eba44593099bf6579ac623f1`: optional `/babylon-boolean-mesh` has actual NullEngine and WebGL2 hole/disconnected/empty/refusal/disposal proof. Each target requires an explicit basis assertion and one mm scale; native dimensionless `_CAD_UV` is not texture UV.


### Actual named filled targets

| Optional interop path | Target evidence | Actual limitation |
|---|---|---|
| `/three-boolean-mesh` | [#890 merged WebGL2](https://github.com/barocss/barocss/issues/890#issuecomment-6069668548) | Dedicated #887 planar result, explicit basis/mm scale, native custom CAD UV and original boundary metadata. |
| `/babylon-boolean-mesh` | [#893 merged NullEngine/WebGL2](https://github.com/barocss/barocss/issues/893#issuecomment-6069822775) | Caller right-handed Scene; dimensionless `_CAD_UV` is not texture UV. |
| `/pixi3d-boolean-mesh` | [#899 merged WebGL2](https://github.com/barocss/barocss/issues/899#issuecomment-6070603211), `ce2064da85561e3820cfea9ab3b771b5a3cd695b` | Pinned Pixi3D 2.5.0/PixiJS 7.2.4 only. Native `cadParametersUV` stays binding data, not texture `uvs`. Generic Node target import failed, so Node runtime support is unclaimed. |

All three have separate actual hole/disconnected/empty/refusal/owned-disposal evidence. That does not certify renderer parity or make them consumers of the dedicated multi-face #896 Shell mesh. Native true boundary paths stay separate from cap triangulation bridges and diagonals.

### Actual filled mesh API and ownership

`tessellateCoplanarFaceBoolean(region, options)` validates the complete native region before mesh allocation. `validateCoplanarFaceBooleanMesh(result)` rebuilds mesh/provenance/diagnostics. Error/Code and seven DTOs are public (11 names). Options explicitly bound meshId, vertices, triangles, candidate pairs, predicates and triangle tests. Maximum64 vertices,80 triangles,2016 candidate pairs,2,000,000 predicates and50,000 triangle tests; callers may lower limits and receive atomic BUDGET refusal.

The result has region/options/mesh/boundaryPaths/triangulation/report. Mesh contains derived identity and binding to original evaluation/support/operands, raw positionsMM, normals, native parametersUV, triangle indices and copied native-vertex provenance. Bounds are null for a true empty result, with empty arrays and no mesh D1 calls. Positions/normals use actual support D1. Original Boolean vertices/world fragments/source/sign bits stay intact; native boundary endpoint differences are observed, never snapped.

Per-component visible native-vertex graphs, general loop winding, hole exclusion, directed boundary incidence, opposite internal uses, triangle separation/counts and guarded area produce material triangles. Boundary paths retain fragment/source/operand/use/edge/Curve/pcurve/native intervals and actual point/D1 observations. Diagonals and hole bridges are INTERNAL DISPLAY edges, not native CAD boundaries. No asset, renderer resource or hidden clock.

Native Node24 build and first saved-region flow passed; merged Node22.22 build and first flow also passed. Eight actual cases had54 total vertices/true boundaries and38 triangles: union6, intersection2, difference4, hole8, two strips4, octagons12, empty0, edited intersection2. Sixteen getter/budget/source/normal/triangle/hole/internal-role/identity/work-counter tamper refusals passed. An eligible old convex-hole producer still returned8 vertices/8 triangles/one bridge; only its unchanged predicate bodies were factored internally, outside the public barrel. No broad producer campaign was rerun.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/coplanar-face-boolean-mesh-demo.mjs --source /tmp/barocss-boolean-mesh --boolean-directory /tmp/barocss-coplanar-boolean
```

The boolean-directory is genuine saved881 output. The actual receipt records116 source inputs/117 compiled JS and11 public names. This usage guide did not execute another run. Derived affine/world-area diagnostics are local preview observations, not global area/manufacturing/triangulation/solid certificates. Targets must declare raw-basis/mm-scale, derived mesh versus original support identity, true boundary paths and owned failure/disposal separately.

Both GPU and Loader received one combined native/integrated availability bundle after881 had already been adopted. Each real target/preview/mapping/capacity/resource use must be in its own Issue. The GPU874 denied browser action remains a separate policy gate; CPU/native or other target evidence does not substitute for it.

[Commercial B-Rep](CAD-Feature-Backlog) · [Capability map](3D-Capability-Issue-Map) · [Adoption ledger](CAD-Consumer-Adoption-Ledger).

## Native capped extrusion

Status: **prototype-integrated**, [#888 merged-head receipt](https://github.com/barocss/barocss/issues/888#issuecomment-6069768007), local `4ffea1a801be8de3e1ef574ff84a629858af1a1a`. The immutable native delta was `c3083d434848d4d7a898b343ad2a212bed87387a` → `183859d37ea5f32fd74e9ac7bedde5e9919f12d1`. Original author Node 24 and separate Integration Node 22 build/file runs are recorded independently.

`extrudeCoplanarFaceBoolean(region, options)` consumes the complete validated native Boolean region. All admitted nonconvex components, holes, disconnected components and true empty material are retained. The positive distance follows the original support normal computed by native Surface D1 in authored XYZ/mm. It is not restricted to XY/+Z. The original region, source, coefficients and parameters remain authority; a planar preview mesh is not construction input.

```js
import {
  extrudeCoplanarFaceBoolean,
  validateCoplanarFaceBooleanExtrusion,
} from '@barocss/cad';

// region is the complete genuine owned #881 Boolean result.
const extrusion = extrudeCoplanarFaceBoolean(region, {
  evaluationId: 'native_extrusion',
  resultIdPrefix: 'extrusion',
  distanceMM: 2,
  maximumVertices: 128,
  maximumFaces: 80,
  maximumSourceChunks: 17,
  maximumBindingSamples: 1152,
});
const report = validateCoplanarFaceBooleanExtrusion(extrusion);
console.log(report.shellCount, report.faceCount, report.solid); // solid is false
```

This is a usage snippet, not another executed test. The dedicated schema is `barocss-native-coplanar-face-boolean-extrusion`, version 0. The exact result fields are `region`, `options`, `normal`, `translationMM`, `vertices`, `edges`, `faces`, `shells`, `sources` and `report`. Error/diagnostic code and seven DTOs join the two functions for eleven public names. The whole-owned validator reconstructs geometry, chunks, pcurves, incidence, orientation, bindings, provenance and work counters.

Bottom and top cap faces own each component's original outer/hole trim cycles and share the two actual derived support Surfaces. Each fragment has an actual compatible ruled wall Surface, bottom/top Curves and vertical native edges. Bottom cap orientation is reverse; top is forward; wall orientation retains fragment traversal. Hard geometric endpoints remain unsnapped. Logical incidence does not tolerance-weld original Curves. Every global edge has exactly two effective opposite face uses. Wall U is the original fragment parameter; wall V is dimensionless extrusion interpolation in [0,1]. Cap UV and wall pcurves remain sidecars, not world-mm Source0 objects. Source chunks keep the existing 16-object Model limit.

Distance is 0.0001..10000 mm; derived world coefficients/canonical vertices must remain within ±10000 mm. Fixed limits are 64 native vertices, 128 output vertices, 192 edges, 80 faces, eight shells, 384 edge uses, 17 world source chunks and 1152 binding samples. Lower caller limits refuse atomically. Empty material returns empty geometry/topology/source arrays and null normal, translation and bounds. Bounds describe selected canonical bottom/top vertices; they do not certify full native geometry extrema.

The actual merged file flow accepted six results: nonconvex union, a contained hole, two strip components, two octagons, true empty material and a real distance edit from 2 to 3 mm. Totals were 96 vertices, 144 edges, 62 faces, seven shells, 17 world chunks and 864 binding samples. Twenty-one refusals passed, including a valid native parent whose translated top would exceed the coefficient limit. Saved native results and Source0 files were cold-rebuilt; eleven compiled public names were found. First build and flow passed without repair.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/coplanar-face-boolean-extrusion-demo.mjs --source /tmp/barocss-boolean-extrusion --boolean-directory /tmp/barocss-coplanar-boolean
```

Use genuine saved Boolean input files. Recorded merged evidence is `/Users/user/.barocss-ai/v3/evidence-888-cad/integration/demo-output/summary.json`; this guide did not rerun it. Paired local incidence and measured point/D1 residuals do not certify exact sewing, a Solid, global manifold, volume or manufacturing validity. Persistence uses dedicated owned JSON and Source0; the canonical document asset profile is not widened.

[#896 merged receipt](https://github.com/barocss/barocss/issues/896#issuecomment-6071540191) is **prototype-integrated** at `a19ff754d9d4852f5eaad6a28fccaa8604873f1e`. Immutable native `183859d37ea5f32fd74e9ac7bedde5e9919f12d1` → `2b56381a428f32caa92490d1539d94b0b2cb43a9` was reconciled once with an identical four-path binary patch. Native Node 24 and merged Node 22 builds and six saved-file flows passed on their first executions. GPU [#904](https://github.com/barocss/barocss/issues/904) owns a separate CPU buffer preparation contract; actual Shell target rendering remains unproven.


### Filled Shell mesh usage and actual limits

```js
import {
  tessellateCoplanarFaceBooleanExtrusion,
  validateCoplanarFaceBooleanExtrusionMesh,
} from '@barocss/cad';

// extrusion is a complete admitted native #888 result, not a mesh cache.
const preview = tessellateCoplanarFaceBooleanExtrusion(extrusion, {
  meshId: 'part_view',
  maximumVertices: 384,
  maximumTriangles: 288,
  maximumEdgePaths: 192,
  maximumNativeSamples: 1024,
});
const report = validateCoplanarFaceBooleanExtrusionMesh(preview);
```

Dedicated `barocss-native-coplanar-face-boolean-extrusion-mesh` v0 owns `{extrusion, options, regionMesh, mesh, faceRanges, edgePaths, shellRanges, report}`. Positions are raw authored XYZ/mm; each face has its own dimensionless native UV. This is a multi-face display DTO, neither a native Surface nor PreviewPacket0. `meshId` has 1–12 admitted ASCII characters; caller budgets can lower the listed maxima and refuse atomically. The public runtime also exports `CoplanarFaceBooleanExtrusionMeshError` and `CoplanarFaceBooleanExtrusionMeshDiagnosticCode`; seven `CoplanarFaceBooleanExtrusionMesh*` types cover Options, Vertex, FaceRange, EdgePath, ShellRange, Report and Result.

Caps reuse actual #887 material triangles and evaluate the real bottom/top native support D1. Genuine ruled walls evaluate their own native D1 and retain hard face normals. Face/Shell ranges keep native sources, IDs, domains and incidence. `edgePaths` contains only original global Curve paths with three native D1 observations and both adjacent face endpoint bindings. Cap bridges, cap diagonals and wall diagonals remain display internals. UV interpolation is display data and does not provide a native inverse or persistent picking reference.

The actual six saved #888 cases are union, containment hole, disconnected strip, octagons, empty and distance 2→3 mm. Totals are 288 face vertices, 168 triangles, 144 true paths, 62 face ranges and 7 Shell ranges; empty has zero of each. Wrapper work is 768 actual D1 calls, with reused #887 work and native parent reconstruction counted separately. Eighteen budget/getter/source/identity/normal/triangle/hole/range/path/provenance/work refusals retained accepted data. These observations do not certify welding, sewing, global manifold, Solid, volume or manufacturing accuracy.

Reproducible affected build and actual file flow:

```
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/coplanar-face-boolean-extrusion-mesh-demo.mjs --source <output-directory> --extrusion-directory <actual-888-saved-directory>
```

Merged evidence: `/Users/user/.barocss-ai/v3/evidence-896-cad/integration/demo-output/summary.json`. This manual records author/Integration evidence; Planner did not rerun it. Native and integrated availability went once to both GPU and Loader. Each consumer creates/reuses its own Issue and proves its actual target; broader validation and npm publication remain separate.


### Multi-face Shell consumer stages

| Scope | Current stage | Evidence boundary |
|---|---|---|
| CAD #896 native filled Shell mesh | Prototype-integrated `a19ff754d9d4852f5eaad6a28fccaa8604873f1e` | Actual native face/edge/source file flow; CPU producer, not renderer |
| GPU #904 Shell buffers | Prototype-integrated `60734bb81999163918078e9461e6345a15344fef` | [Public CPU usage](GPU-Manual-Native-Shell-Buffers); no GL/pixels |
| Loader #905 Three face/edge adapter | Prototype-integrated `efac134978b7bea3926dcd02c2572a5602b4e9a3` | [Separate merged HTTP/WebGL2 receipt](https://github.com/barocss/barocss/issues/905#issuecomment-6072035894), hole/walls/disconnected/empty/distance edit/true-edge/refusal/disposal |
| GPU #908 dedicated own renderer | Frozen source/build scope, actual GL run still constrained by #874 policy | No alternative browser/tool/URL/Integration proxy bypass and no rendered support claim |

#905's optional `@barocss/cad-interop/three-boolean-extrusion-mesh` exports `createBaroCadBooleanExtrusionThreeMesh` with exact options `{unitsPerMillimeter:0.001,basis:'authored-xyz-matches-rhyup'}`. The host attaches returned `root` and optionally `edgeRoot` to its right-handed Scene; adapter disposal releases only owned geometry/material/groups. Face-local data and original Shell/face/Curve/source bindings are preserved. `_CAD_UV` is per-face native parameter data; sampled true-edge Lines are display approximations. Generic planar adapters and another renderer do not imply this multi-face profile is supported. [Loader-owned LDR-42 contract](Loader-Manual) retains the exact public types, usage and native verification.


| Additional Shell consumer | Stage | Actual limits and boundary |
|---|---|---|
| Loader #910 portable display GLB | Prototype-integrated `aac168a3348e57103dac6d5a756d835cf9496234` | [Saved-file/Node/HTTP-WebGL2 receipt](https://github.com/barocss/barocss/issues/910#issuecomment-6072142734); one triangle node per Shell and sampled Lines for true Curves, fixed0.001metres/mm/customCAD_UV/source metadata. GLB is not authored graph or exact continuous Curve. |
| Loader #913 Babylon face/edge adapter | Prototype-integrated `95f8452e47a7d2d4c74a24a326a64e2617950ce9` | [Separate merged receipt](https://github.com/barocss/barocss/issues/913#issuecomment-6072256079); caller RHScene, original hard normals/source bindings and separate disabled true-edge root. Not other-target parity or native inverse/Solid. |
