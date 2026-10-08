# Native coplanar Face Boolean regions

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

[#887](https://github.com/barocss/barocss/issues/887#issuecomment-6069538470) is **prototype-integrated** at `ab886bc0acbb61fe5cf5234caf775c609e1e3075`: a dedicated raw authored XYZ/mm mesh v0 for all admitted nonconvex/disconnected/hole/empty regions. It is not PreviewPacket0 or a native rectangular Surface. [Loader #890](https://github.com/barocss/barocss/issues/890) owns the actual filled Three target; no target adoption is inferred from this CPU producer.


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

## Planned 3D native part construction

[#888](https://github.com/barocss/barocss/issues/888) constructs actual bottom/top trimmed supports, ruled outer/hole walls and vertical native edges from ALL Boolean components along the original support normal. It is planned, not implemented. Source/control/native-parameter lineage stays original; top/side geometry and IDs are derived. Cap/side orientation, paired logical uses and unsnapped binding residuals must be explicit, with finite source/object limits and one actual source/native/file/compiled flow.887 filled preview is separate from native construction authority. A capped Shell is not automatically a certified solid or general Boolean/sewing/manufacturing proof.
