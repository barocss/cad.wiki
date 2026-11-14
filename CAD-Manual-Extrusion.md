# Curve extrusion, capped rectangle and original circular candidate shell

## Principal construction inertia and axes — #1012

[Native receipt](https://github.com/barocss/barocss/issues/1012#issuecomment-6080944356) confirms first CAD build/source-file flow at `718727f14f7d82d6b3af21b6f9d2ca98a4335986`: eight families/21 expected refusals/getters0/eight actual built public runtime/type names. [Integration receipt](https://github.com/barocss/barocss/issues/1012#issuecomment-6081372343) confirms the first Node22 build/same eight-family flow at `c1bd3a48cf9ca89f5640952608b2b88bdb88e418`. Actual engineering/physics/display consumers remain separate.

```ts
const result = cad.analyzeExtrusionConstructionPrincipalInertia(mass, {
  maximumRotations: 64, scaledResidualTolerance: 1e-10,
  degeneracyToleranceRelative: 1e-8,
});
cad.validateExtrusionConstructionPrincipalInertia(result);
```

The actual owned993 mass result is fully validated once and retained. Its real centered SI3x3 tensor is scaled and analyzed with bounded symmetric Jacobi rotations. The report keeps actual pivots/angles/raw annihilation residuals/similarity traces and final eigenvalue/eigenvector/reconstruction/unit/orthogonality/right-handed checks. Moments are sorted in kg*m2; worldXYZ axis representatives use the disclosed sign/exact-zero policy. Repeated/near-repeated values produce observed clusters and a nonunique-axis flag. They are not stable or persistent geometry axes.

Actual tilted off-centre/separate-component tensors each used two rotations. Diagonal box/density/rotated-axis controls used zero, including a real zero budget. Fresh native cube has a triple cluster and axisymmetric box a pair cluster. Empty has null principal/axes and zero rotations. Cold Source0/request/owned reconstruction, parent mass/source/center bits, independent rows, prior files and real budget/native/tamper failures passed. SI relative comparison uses the1e-15kg*m2 floor and disclosed scaled guards.

Rotation budget0..64; scaled residual tolerance256EPS..1e-8; observed cluster tolerance256EPS..1e-6. No general Solid/material/global accuracy/physics or rendered principal-axis acceptance.

```sh
node examples/cad-nurbs/extrusion-principal-inertia-demo.mjs --source /tmp/cad-principal-inertia
```


## Uniform-density construction mass and centered inertia — #993

[Native receipt](https://github.com/barocss/barocss/issues/993#issuecomment-6080587173) confirms first CAD build and actual source/file flow at `887f0bd6eb50d691e2aa1cf743c48d7a09ddc2ca`: six analytic families, 26 expected refusals, getterCalls0 and eight actual built public runtime/type names. [Integration receipt](https://github.com/barocss/barocss/issues/993#issuecomment-6080994524) confirms the first Node22 build and same six-family flow at `574cd2496b2444533f54378ca04029f04094d74d`. Actual consumers remain separate. [Detailed roadmap](CAD-Product-Roadmap) tracks the next work.

```ts
const result = cad.estimateCoplanarFaceBooleanExtrusionMass(extrusion, {
  densityKgPerM3: 7850, maximumBoundarySegments: 64,
  maximumSurfaceEvaluations: 8, maximumSurfacePointEvaluations: 64,
});
cad.validateCoplanarFaceBooleanExtrusionMass(result);
```

Density is explicit kg/m³. Mass uses kg, centers retain raw XYZmm and centered inertia uses kg·m². The report records conversions1e9mm³/m³ and1e-6m²/mm². Actual public931 is called once, and its complete properties/bitwise centers remain retained. Real supportD1 converts centered originalUV to physicalmm. Actual SurfaceD0 observes each selected canonical trim vertex once after fullbudget admission. Signed outer/hole loops provide centered physicalmm⁴ area moments; actual translation supplies thickness moments. Full symmetric world tensors aggregate with the parallel-axis term.

The calculation targets declared canonical trim, keeping unsnapped native fragments and inherited binding residuals distinct. It does not move geometry or certify a Solid/material. Empty has mass0, center and centroidal tensor null, no new canonicalpoint work. Density must be positivefinite<=1e6; inherited64boundary/8supportD1 and new64canonicalSurfaceD0 budgets apply. Input/cause/cancellation/representation/budget and owned tampering refuse atomically. Every tensor row and data occurrence is independently owned.

Actual10×20×30mm box at density1000 gives mass0.006kg,center[5,10,15]mm and centered tensor diag[6.5e-7,5e-7,2.5e-7]kg·m². Density2000 doubles mass/tensor; proper90Y rotation and translation preserve SI mass and swap the expected axes. Authentic tilted off-centre hole and separatecomponents verify signed subtraction/offdiagonals/fullparallelaxis against independent covariance formulas. Source/requests/fullowned JSON coldrebuild and previous file bytes passed. SI comparisons use the declared units-aware scale/floors, not max(1,smallSIvalue).

Principal inertia/axes, nonuniformdensity, general Solid integrals, realmaterial certainty, applicationphysics and manufacturing/globalquality remain open. The results are uniform declared-density canonicalprism construction estimates.

```sh
node examples/cad-nurbs/coplanar-face-boolean-extrusion-mass-demo.mjs --source /tmp/cad-extrusion-mass
```


[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Open `extrudeCurve`/source1 and the capped rectangle constructor are available locally. Original circular construction595, packet596, native intent599 and editable viewer600 are prototype-integrated. Use the matching function procedure below; broader validation remains deferred.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Purpose and procedure

Choose an open surface when extruding an arbitrary supported curve. Choose the separately supported integer axis-rectangle constructor when a capped box is required.

```js
import { extrudeCurve, evaluateSurface, buildAxisRectangleExtrusion }
  from './packages/barocss-cad/dist/index.js';
const curve = {kind:'curve',id:'line',degree:1,knots:[0,0,1,1],
  controlPoints:[[0,0,0],[10,0,0]],weights:[1,1]};
const wall = extrudeCurve(curve,{id:'wall',vector:[0,0,6]});
console.log(evaluateSurface(wall,.5,.5));
const part = buildAxisRectangleExtrusion({bodyId:'body',
  profile:{kind:'rectangle',id:'footprint',origin:[4,-3],width:7,height:5},distance:6});
console.log(part.solidReport.volumeMM3,part.solidReport.areaMM2);
console.log(part.solidReport.boundsMM);
```

Expected wall midpoint `[5,0,3]`; capped box volume210 mm³, area214 mm², bounds `[4,-3,0]`..`[11,2,6]`.

## Input rules and errors

Open extrusion implements S(u,v)=C(u)+vD with original U knots and V domain0..1. At most16 curve poles fit its surface grid. D is finite/nonzero; translated poles remain within ±1e6 mm. Collapsed or unrepresentable translations fail. It produces an open surface with no caps.

Capped rectangle input has exactly bodyId/profile/distance. Origin coordinates are integer mm; width/height/distance are integers1..10000. All box corners are within ±10000 mm. Direction is fixed +Z. Body IDs are at most80 characters; profile/derived IDs at most128 and must not collide with reserved parameters or other identities.

## Results, edits and limits

Capped output retains actual source2, IR2, Curve plus six outward Surfaces, original profile, FaceBundles, shell, separate solid report and construction/footprint bindings. Its five parameters are `_rect_ox`, `_rect_oy`, `_rect_w`, `_rect_h`, `_rect_d`.

After editing generated source, compile fresh geometry and rebuild/validate its topology. An old report cannot certify edited coordinates. For supported intent-preserving edits, use the [feature document](CAD-Manual-Feature-Documents). The shell report remains solid false; the separate report recognizes only exact-axis-box-solid-v0. General capped polygons/circles, Boolean operations and whole-solid IGES/STEP are not supplied by this constructor.

## Evidence and related work

[#505 open extrusion](https://github.com/barocss/barocss/issues/505) · [#555 rectangle extrusion](https://github.com/barocss/barocss/issues/555). References: `src/extrusion.ts`, `src/axis-rectangle-extrusion.ts`.

## Original circular candidate shell595 — prototype integrated

Status: **prototype integrated**. Clean native SHA `2bac84e24057f8a87945d66b3c0e709836d86df4`; actual affected CAD build and one construction/topology/artifact demo passed. [Native receipt](https://github.com/barocss/barocss/issues/595#issuecomment-6024969284). Broader validation is deferred. GPU integrated once as task `09bccc04b653a59d64a6dbb80c95881c6cadf2f2` and merge `663fb183848cf65b2d17879d779192efdcb4ddc6`. Exact affected CAD build/same actual native demo/focused host API import passed pre/post0 (17.9s/24.1s);49 served module bytes match the immutable native proposal and48 runtime modules load under existing CSP. [Integration receipt](https://github.com/barocss/barocss/issues/595#issuecomment-6025050482). The separate596 mesh and598 actual GPU gallery consumer are prototype-integrated; the editable-height document599 and actual editor600 are prototype-integrated below.

### Create and inspect

Build the CAD library in the native595 checkout. Save this Node ES-module example at that checkout's root:

```js
import { buildXYCirclePrismShell, validateXYCirclePrismShellBundle }
  from './packages/barocss-cad/dist/index.js';
const part = buildXYCirclePrismShell(
  {kind:'circle',id:'disk_profile',center:[2,-3],radius:4},
  {shellId:'disk_shell',heightMM:6});
const report = validateXYCirclePrismShellBundle(part.bundle);
console.log(report.boundsMM); // [-2,-7,0] .. [6,1,6]
console.log(report.vertexCount, report.edgeCount, report.edgeUseCount); // 2,3,6
console.log(report.faceCount, report.loopCount, report.nativeObjectCount); // 3,3,6
console.log(report.referenceVolumeMM3); // 96*pi, reference only
console.log(report.candidateClosedShell, report.solid); // true,false
```

The result owns `profile`, `baseFace`, `bundle` and `report`. `profile` retains the actual original554 source0 rational circle. `baseFace` is the unmodified original590 Z0 circular trim. The bundle has the original bottom Curve/plane, translated top Curve/plane, a degree1 seam line and the actual `extrudeCurve` ruled-wall Surface. World geometry is in millimetres. Cap UV domains are0..1; wall U is0..4 and V is0..1. UV pcurves are separate topology data.

### Input rules and topology

Provide exactly circle kind/id/centre/radius and shellId/heightMM. Authored profile and shell ASCII IDs have1..48 characters; derived native IDs are distinct and at most80. Radius and positive height are0.001..10000mm, with finite fractional values supported. Original circle centre and computed poles remain inside the native ±10000mm bounds. A quarter arc, identity collision, unsupported field, accessor, nonfinite height or forged native binding is refused. Rebuild from original intent for an edit; mutating generated geometry cannot bypass canonical validation.

There are two seam vertices, three unique native edges, three faces/loops and six directed uses. Bottom cap faces-Z, top cap+Z. The ONE native vertical seam edge has two opposite uses on the SAME wall, at U4/U0, with separate use/pcurve IDs. It is a parameter seam, not two different adjacent faces or a periodic-surface certificate. Original rational coefficients and C0 interior knots remain unchanged. Native D1 at interior knots1/2/3 is refused; interior halfspan derivatives supply the observed outward wall normals.

### Actual observations and limits

The native run checked centre[2,-3],radius4,height6, bounds[-2,-7,0]..[6,1,6], original seam points[6,-3,0]/[6,-3,6], exact coedge Curve/Surface(pcurve) binding, directed loop closure and outward cap/wall normals. Decimal centre[.2,.2],radius.1,height.3 and an actual587 edited circle passed. The ordinary finite bundle artifact was written, read and validated; this is not a new document/exchange or signed-zero file guarantee. Fifteen concrete invalid-input/binding controls were refused.

`candidateClosedShell:true` means canonical incidence and observed loop closure for this family. Reports retain `periodic:false`, `geometricValidity:'not-certified'`, `topologyCertified:false` and `solid:false`. Volume/lateral/boundary area formulae are references, not certified solid mass properties. No general manifold, intersection, Boolean, STEP, regularity or commercial parity claim.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/circle-prism-shell-demo.mjs /tmp/barocss-circle-prism-shell-prototype
```

### Original curved-shell preview596 — prototype integrated

Clean native SHA `bca36b42708d5323c47cc5bf1e8dd73d857c12a4`, immutable595 parent2bac84e2. Affected CAD build and one actual packet/provenance/artifact demo passed0. [Native handoff](https://github.com/barocss/barocss/issues/596#issuecomment-6025228731). Planner checked clean exact HEAD/base, four CAD/cad-nurbs-only paths and matching build/demo receipt. GPU integrated this child once: task `922e3cc0d0044fba607f3d52dae5addfae142fb7` → local develop `09952a2d71636b20d5a75394535bf5808b2d393b`. Exact affected CAD build, actual packet/artifact demo and focused current-host API import passed at both heads (15.8s/22.9s); 50 served modules match the immutable native proposal and 49 runtime modules load. [Integration receipt](https://github.com/barocss/barocss/issues/596#issuecomment-6025284970). Broader validation is deferred. Native availability and GPU packet admission remain separate from actual raster interoperability.

```js
import {buildXYCirclePrismShell,tessellateXYCirclePrismShell}
  from './packages/barocss-cad/dist/index.js';
const part=buildXYCirclePrismShell(
  {kind:'circle',id:'disk_profile',center:[2,-3],radius:4},
  {shellId:'disk_shell',heightMM:6});
const view=tessellateXYCirclePrismShell(part.bundle,
  {meshId:'disk_preview',revision:1,segmentsPerQuarter:8});
console.log(view.report.vertexCount,view.report.triangleCount); // 194,128
console.log(view.edgePaths.map(p=>p.points.length)); // [33,33,2]
console.log(view.faceRanges.map(f=>f.role)); // bottom-cap,top-cap,wall
console.log(view.report.sampling.wallNormalMethod); // native-midpoint-faceted
```

Build the actual596 checkout before this root Node ES-module example. Return fields are `packet`, `faceRanges`, `edgePaths`, `edgeProvenance` and `report`. Existing PreviewPacket0 retains world mm/right-handed-y-up/ccw, original UV and emitted bounds. Cap centre/boundary points and oriented normals come from actual original cap plane SurfaceD1 and rational pcurves. Bottom is reversed once, top+Z. Actual ruled wall emits separate four-vertex display panels with original Surface point evaluation at U boundaries/V0..1. Each panel uses ONE native SurfaceD1 normal at its recorded strict interior midpoint. These are faceted display normals, not smooth endpoint normals. Native C0 knots1/2/3 retain point evaluation and D1 refusal; no nudge, finite difference or radial substitute.

For k=segmentsPerQuarter, N=4*k, counts are6*N+2 vertices/4*N triangles. k2 gives50/32, k8 gives194/128, k32 gives770/512. The THREE original edge paths are bottom/top closed Curves with N+1 points and ONE two-point vertical seam. The seam retains both opposite uses/pcurves on the SAME wall at U4/U0. There are no radial cap/panel-diagonal native edges; native faces remain3. Complete provenance includes actual face/Surface/edge/Curve/loop/use/pcurve IDs and sampled UV bindings.

Options are exact meshId/revision/segmentsPerQuarter. Mesh ID is distinct ASCII1..64; revision integer0..2147483647; k integer2..32. The current GPU overlay allows at most64points per path, so its consumer must select2..15 (at most61). The native report's `withinPathBudget` flag establishes only this path budget, not complete GPU compatibility. Every native/Float32 world triangle must remain finite/nonzero/outward before packet adoption. Native-valid distant small circles can fail display; no automatic recenter/rescale/heal.

Actual runs observed seed k2/k8/k32 counts and native cap/wall/normal/range/three-path bindings, decimal[.2,.2]/radius.1/height.3 and actual587 edited[30,1]/radius3/height2. Ordinary finite packet/provenance JSON file was read under numeric -0→0 semantics; native coefficients were not normalized. Eleven malformed/forged/getter controls and native-valid centre[9000,9000]/radius.001 Float32 collapse were refused with prior results reusable. Native595 candidate flags remain not-certified/topologyCertified:false/solid:false. Area/chord/Curve-Surface observations are not certified mass/error/performance claims. Broader validation deferred.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/circle-prism-shell-preview-demo.mjs /tmp/barocss-circle-prism-shell-preview-prototype
```

### Actual GPU circle-extrusion display598 — prototype integrated

[598 integration receipt](https://github.com/barocss/barocss/issues/598#issuecomment-6025369061). Task `2b8c3721f018da3e7c53224174c31cb2bc08b1d6` → local develop `5e06e88fdf786bbdbe2e334918bb87db5066916e`; exact affected CAD/GPU build and one actual native→packet→compiler→WebGL upload→pixel run passed before/after integration (21.8s/27.3s). Planner inspected the actual merged-head oblique PNG. Fresh IAB13 shows the verified route; broader validation remains deferred.

Procedure: open the existing local root, select **CAD · Original circle prism shell + edges**, or use `http://127.0.0.1:51208/#cad-native-circle-shell` while that approved local host runs. Drag the canvas to orbit. The original circle caps and ruled wall display with three CAD edge paths: bottom boundary, top boundary and one vertical parameter seam. The root retains canvas+Example. This slice has no centre/radius/height editing fields or native Save/Open UI; the separate [600 editor](#original-circle-extrusion-editor600--prototype-integrated) supplies those implemented controls.

Seed centre[2,-3]/radius4/height6 calls actual595/596 with explicitk8:194vertices/128triangles,3original face ranges,33/33/2path points. The same-wall opposite U4/U0 seam uses remain in provenance, but draw one path. Exact original millimetre arrays, original source/Curve/Surface/topology and matching accepted WebGL Float32 position/normal/index/edge buffers are recorded. Top centre has material pixels, supporting-square corner is background, actual wall SurfaceD1 sample is material; seam on/off changes observed pixels and restores the same frame. Camera/overlay do not alter accepted original native data. A real radius3/height8 API candidate refreshes complete native/packet/path data; this is API evidence, not authoring UI.

Display limits: faceted native midpoint-D1 wall normals; exact C0 knot derivatives remain refused. Native-valid distant small circles may fail world Float32 display and retain the prior frame/native model. Invalid height/stale complete binding similarly refuse adoption. Software SwiftShader GL0/pageerrors[] is the recorded backend; physical-GPU speed is not measured. Candidate incidence remains not-certified/topologyCertified:false/solid:false. No general solid/periodicity or commercial certificate.

```sh
pnpm --filter @barocss/cad build:library
pnpm --filter @barocss/gpu build:library
node examples/cad-preview/circle-prism-consumer-smoke.mjs
```

### Authored circle extrusion feature599 — prototype integrated

Native `38a5201dfa7ce55563e24d5b8748f71f9506b514`, immutable596 parent. [Clean native handoff](https://github.com/barocss/barocss/issues/599#issuecomment-6025456695). Planner inspected clean exactHEAD/ancestor base/four CAD-only paths, final CAD build and one actual native edit/file/separate-packet demo exit0. GPU integrated this native child once: task `bcaa26220042964c70d9d6861a712ef6bdbebb2b` → local develop `ad8100e70eb49c50ffd52eb4332819cbb345d5cf`. Exact affected build/same real native-file demo/focused host API import passed pre/post0 (14.6s/21.0s);51 served modules match immutable proposal and50 runtime modules load. [Integration receipt](https://github.com/barocss/barocss/issues/599#issuecomment-6025572858).The separate600 original centre/radius/height editor is now prototype-integrated; procedure and actual limits are below. Broader validation deferred.

After building the actual599 native checkout, save this Node ES-module example at its root:

```js
import {evaluateXYCirclePrismDocument,updateXYCirclePrismDocument,
  serializeXYCirclePrismDocument,parseXYCirclePrismDocument}
  from './packages/barocss-cad/dist/index.js';
const doc={format:'barocss-xy-circle-prism-feature',version:0,
  id:'circle_part_document',lengthUnit:'mm',
  sketch:{format:'barocss-xy-arc-sketch',version:0,id:'part_sketch',
    lengthUnit:'mm',workplane:'xy',profiles:[{id:'part_circle',kind:'circle',
      centerId:'part_center',centerMM:[2,-3],
      radius:{id:'part_radius',valueMM:4},seamId:'part_seam'}]},
  feature:{id:'circle_extrude',kind:'xy-circle-extrude',
    profileId:'part_circle',shellId:'part_shell',height:{id:'part_height',valueMM:6}}};
const seed=evaluateXYCirclePrismDocument(doc);
const edited=updateXYCirclePrismDocument(seed.document,
  {centreMM:[30,1],radiusMM:3,heightMM:2});
console.log(edited.report.boundsMM); // [27,-2,0] .. [33,4,2]
const text=serializeXYCirclePrismDocument(edited.document);
const opened=evaluateXYCirclePrismDocument(parseXYCirclePrismDocument(text));
console.log(opened.report.bindings.heightId); // part_height
```

Evaluate/update return owned `{document,sketchEvaluation,shell,report}`. Parse returns owned authored document; serialize returns canonical exact intent text. British patch key `centreMM` is distinct from original587 authored `centerMM`. One or more exact numeric patch keys centreMM/radiusMM/heightMM are allowed. Original587 sketch contains EXACTLY ONE circle matching the feature profileId; empty/multiple/quarter/reference mismatch refuses. Standalone587 still supports its earlier native range. Radius/height finite fractional0.001..10000mm; actual native centre/poles stay inside±10000mm. Nine authored slots retain global distinct IDs, used profile/shell≤48, other authored slots≤64; intentional profile/sourceCurve and shell/topology identity references remain. Generated Curve/Surface/topology/Model-name collisions refuse without renaming/healing.

Actual587 evaluation/upsert and595 construction preserve source0/rational coefficients/590 cap/595 world Curves/Surfaces/UV/topology. Native evaluation/file admission never imports/calls596 or Float32 display. Atomic centre/radius/height candidate edits preserve all IDs; refusal retains original input and native output reusable. Exact authored format stores root/sketch/feature/height identity only, with original−0 encoder. Generated source/geometry/report/mesh/quality/revision/camera/draft/history are excluded. Parse≤128KiB UTF-8 checks decoded duplicate keys/bounded lexical input before JSON.parse and complete native admission. Own input4096values/depth10/array64/record12/string128; no getters/symbols/hidden/sparse/foreign/nonfinite. Old587/585/579 schemas remain distinct, with no silent migration.

Actual seed[2,-3]/r4/h6 reference96π and bounds[-2,-7,0]..[6,1,6]; atomic[30,1]/r3/h2 reference18π and bounds above. Height-only2.5, decimal[.2,.2]/r.1/h.3 and real saved/read/reopened authored intent retain original identities/native output. Original−0 survives Object.is on Open. Separate596k8 yields194vertices/128triangles/3paths. Native-valid[9000,9000]/r.001/h6 evaluate/Save/Open succeeds while separate596k32 refuses display collapse.28 concrete bounded schema/edit/file controls passed, getter calls0. This does not certify a solid, solver, general graph, Boolean/exchange or numerical quality; candidate flags remain not-certified/topologyCertified:false/solid:false.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/circle-prism-document-demo.mjs /tmp/barocss-circle-prism-document-prototype
```

[600 actual centre/radius/height editor](#original-circle-extrusion-editor600--prototype-integrated) is prototype-integrated and retains original599→595/596→GPU compiler/mesh/THREE-edge transfer and actual accepted native Save/Open GUI. [601 original circle feature graph/shared fractional heights](https://github.com/barocss/barocss/issues/601) is ready/dispatched to CAD from immutable599. 600 is a completed bounded UI;601 is native implemented with real build/file evidence in the [graph manual](CAD-Manual-Feature-Documents#original-circle-feature-graph601--native-implemented). The corresponding602 GUI and603 lifecycle remain active implementation, not completed general-feature/commercial capability.601 preserves old rectangle graph and separates original native validity from display limits.

### Original circle extrusion editor600 — prototype integrated

[600 receipt](https://github.com/barocss/barocss/issues/600#issuecomment-6027052723). Task `a88ed2ece6b6833071fd1179546c800189b5514f` → local develop `8e9cf6f78cc95b4b357536ff97f1a67a87698dd2`, after599. Exact affected CAD/GPU builds plus one actual editor/native/packet/IR/accepted WebGL upload/download/read/Open/pixel flow passed pre20.2s/post14.1s exit0. Planner inspected the merged-head editor PNG. Fresh IAB14 displays verified600; older owner draft tabs stay intact. Prototype checkpoint only, broader validation deferred.

#### Use the editor

1. In the existing local root, choose **Circle prism · Create / Edit**, or open `http://127.0.0.1:51208/workspace.html#circle-prism` while the local host runs.
2. Enter **Centre X**, **Centre Y**, **Radius** and **Height** in millimetres. Choose **Apply prism** to accept one complete original native candidate. **Discard draft** restores the accepted numbers. Native IDs remain stable through numeric edits.
3. Drag the canvas to orbit. Change **Segments per quarter**2..15 for display-only sampling; default8. These actions preserve pending numeric fields and accepted native intent. **Fit view** reframes accepted geometry; Apply/Open preserve the camera. **Show three original edges** displays bottom/top Curve boundaries and one parameter seam, with original same-wall opposite UVuses.
4. **Save** downloads actual599 accepted authored intent. Unapplied numbers, mesh/sampling/camera/report/draft are excluded. **Open** reads the real file with actual599 parser/evaluator and stages the native mesh display before adoption. New/Open/navigation protect pending edits through the existing Apply/Discard gate. **New circle prism** restores/fits the valid seed.
5. A native/schema/file error or **Display rejected** leaves the prior accepted document, camera and frame available. Correct the draft or discard it. Native-valid but Float32-unrenderable files remain valid for native599 Save/Open, although this viewer refuses adoption; no recenter/clamp/heal is applied automatically.

#### Actual supported flow and limits

Seed[2,-3]/r4/h6 calls actual599→original595 caps/ruled wall→596 k8 packet→existing GPU compiler/renderer:194vertices/128triangles/3native faces/33,33,2paths. Radius3/height8 atomic edit has bounds[-1,-6,0]..[5,0,8] and all nine authored identities unchanged. Centre[30,1]+Fit and decimal[.2,.2]/r.1/h.3 native/display/Fit passed. Pendingheight9 survived quality8→2→8 and orbit while acceptedheight8 remained; actual downloaded accepted file then real uploaded Open restored authored numbers/IDs/native output without changing camera. Edges/off/on, height0/malformed file/stale whole binding refusal and native-valid[9000,9000]/r.001/h6 display rejection preserved prior accepted state. Original source/packet/IR/upload/frame/file lineage is retained in prototype-600-post.

Radius/height finite fractional0.001..10000mm and actual original centre/pole bounds apply. This is one circle extrusion with stable authored intent; no formulas, feature lifecycle/graph, arbitrary sketch drawing or format migration. Wall normals remain faceted native interior-midpoint D1; native C0 knot derivatives are refused. Reference volume is reference-only, triangle boundary area approximate, observed chord deviation not certified. Native candidate flags remain not-certified/topologyCertified:false/solid:false. GL0/pageerrors[] on software SwiftShader; no physical-GPU performance measurement or commercial solid certificate.

```sh
pnpm --filter @barocss/cad build:library
pnpm --filter @barocss/gpu build:library
node examples/cad-preview/circle-prism-workspace-smoke.mjs
```

Next [602 shared-height circle graph workspace](https://github.com/barocss/barocss/issues/602) is ready/dispatched after601's real clean native graph/file handoff; GPU first integrates601 once. Multiple-feature edit/Save/Open UI is not implemented in600. Original typed radius driving and lifecycle remain separate follow-ups.


## Planned native construction measures — #931

**Frozen, implementation active; no native build/flow completion claimed.** [CAD931](https://github.com/barocss/barocss/issues/931) measures the admitted #888 affine-support, linear-boundary normal-extrusion construction. Source/trim/geometry remains native authority. Proposed public functions are `measureCoplanarFaceBooleanExtrusion` and `validateCoplanarFaceBooleanExtrusionProperties`, with an owned Error/DiagnosticCode and Options/Component/Report/Result types. Exact clean native parent is `3b8f7d4fadf62a884db9810f7065e7c02bc6ebcb`; only the new CAD leaf/index/README and one native demo are owned by CAD.

The frozen calculation uses signed original canonical trim loops: outer area contributes positively, hole area negatively. First UV moments use an outer-point shift to reduce cancellation. Actual native support D1 at each component centroid supplies the constant affine area Jacobian. Planned component metrics are UV area, world area mm², construction volume mm³, cap centroid XYZ/mm and the normal-sweep centroid at half the actual translation. All disconnected components retain their own Shell/source/loop IDs; aggregate centroid is volume-weighted. Empty returns zero area/volume, null centroid and no new D1. This is not a triangle mesh/bounding-box substitution, density/mass/inertia calculation, overlapping-output union, sewn Solid or manufacturing certificate. A geometric centroid may lie inside a hole or outside material and is not an interior witness.

Options are exact `{maximumBoundarySegments,maximumSurfaceEvaluations}`, lower caller budgets within64segments/8components. Full parent owned validation precedes measure/copy work; native parent reconstruction and new D1 counts remain separate. The result owns `{extrusion,options,components,report}` with schema `barocss-native-coplanar-face-boolean-extrusion-properties` v0. Finite/nonzero arithmetic/cancellation/represented centroid guards can refuse without replacing earlier data. Whole-owned validation rebuilds actual native metrics and bit-sensitive source/report data. Descriptor-safe copies reject getters, hidden/symbol/sparse/foreign/cyclic/nonfinite data.

Planned actual gate is one affected CAD build followed by:

```
node examples/cad-nurbs/boolean-extrusion-properties-demo.mjs --source <output-directory> --extrusion-directory <actual-888-saved-directory>
```

Six authentic tilted/holed/disconnected/empty/distance-edited native files, a shifted-hole first-moment fixture and cold native source/result reconstruction will supply actual evidence. Existing896mesh can be an independent signed-tetrahedral observation, never measure authority. No analytic value or numerical/global-quality result has been executed by Planner or claimed complete here. [ENG-02/#540](https://github.com/barocss/barocss/issues/540) still owns general trimmed/Solid measures, centre of mass/material data and certified quality.


### Actual construction-property checkpoint — #931

[#931 merged receipt6074144289](https://github.com/barocss/barocss/issues/931#issuecomment-6074144289) now proves the bounded API at `6288af61eed5d2d634ececeeaf3b4523a7755e57`: exact native `3b8f7d4fadf62a884db9810f7065e7c02bc6ebcb` → `8e58999ee303dd1c1c197197166c9eea9a592396`, four CAD paths/commits adopted once. Separate Node22 build/current saved-source flow passed seven measurements/seventeen refusals and eight compiled names. Tilted union distance2: area33.9411254969543mm²/volume67.8822509939086mm³; distance3: volume101.8233764908629mm³. Off-centre-hole geometric centroidXYZ/mm was[-2.8008567811865475,-4.0625,-1.3866432188134525]. Empty area/volume0,centroidnull. Original native files and cap mesh witnesses were retained. Evidence `/Users/user/.barocss-ai/v3/evidence-931-cad/integration/`.

This accepts construction measures only. It does not certify general Solid, density/mass/inertia, global floating accuracy/manufacturing or a renderer/editor metric label. Native and integrated availability were each delivered once to GPU and Loader; downstream actual consumption needs its own Issue/evidence. The frozen planned paragraph above retains contract chronology; actual stage is now prototype-integrated. Planner ran no new product flow for this page.


#1433 native completion: direct owned rectangle Face extrusion

Clean immutable parent `6817bbaefc5eb9861206cce0c47f0ce07abbd948` → `6eff873bbd1a6ae39ab03d26a83353c50b886925` on `codex/cad2-direct-face-extrusion`, worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths: the new CAD leaf and demo, plus additive index/README suffixes. FIRST affected library build and ONE source flow both exit0. No failure or retry occurred.

The actual full forward #1417 Face is the direct input. A100×5mm Face is extruded by +Z10mm, then ONLY distance changes to12mm with the same full parent, options and IDs. Full original Convex data, twelve coefficient translation maps, four actual ruled-wall receipts and the complete six-asset Shell remain owned. All six actual Parametric Faces have complete Model5 sources with source-qualified IDs. The bottom chart transposes U/V; top and four wall charts give outward forward Faces. Twelve actual boundary pairs retain all full native child proofs.

Both cases accept8 vertex classes,12 edges,6 Faces,8 vertex links,24 corner arcs and zero free boundaries. The complete provider certifies connected closed oriented abstract incidence. Its24 reserved original inventory slots are distinct from8 accepted vertices. Each local pair proof keeps its closed=false scope. Diagnostic L×W×H values5000→6000mm³ are not volume certificates. Solid, embedding, self-intersection, inside/outside, support regularity, continuity, global error and manufacturing remain uncertified.

Each accepted wrapper makes18 actual direct delegations: original Convex whole-validator1, ruled constructors4, Parametric Face constructors6, source adoption6 and Shell1. Construction17 is separate from parent validation1. Root native samplers/Fraction/Boolean/Affine/extrudeCurve calls0. Actual inherited Shell counters are24 source compiles,24 Face validations,24 boundary extractions,12 Curve reversals,36 observation pairs and72 each D0/D1. These are actual child report counts, not a fabricated transitive trace.

All six sources cold-compile equal to their complete real Face Models. The full owned API request/result is saved separately and replayed. The authored reopen flow saves the actual minimal Face recipe with extrusion options, uses the unchanged private strict parser through a source-only bridge, rebuilds the actual full Convex parent and extrusion, then compares every retained field and represented bit. This avoids the existing parser16-field limit on full Convex reports without cloning/widening it. Geometry sources alone do not restore topology. One current emitted MAIN constructor/owned replay and all eight runtime/type names pass.

Actual33 refusals include18 OWNED (16 non-noop mutations plus cycle/sparse), with getter calls0 and retained prior caller/result/files. Reverse input reaches PROFILE. Genuine distance, identity-prefix and source-string guards are exercised, and a changed actual parent source reaches its preserved parent-validator cause. New complete request/result caps remain2/4MiB in UTF16 and UTF8, signed zeros and one final newline; valid request/result overflow witnesses remain explicitly untested.

MAIN request12129/result332685 bytes; distance12 result332621.80 output artifacts,194 actual CAD source inputs plus1 virtual bridge (195 total),390 emitted JS/declaration files.386 inherited runtime files and nine source providers are unchanged. Evidence `/Users/user/.barocss-ai/v3/evidence-direct-face-extrusion-cad2` pins native-handoff.json, checkpoint.initial.json, output-manifest.json, all logs, the full emitted runtime and actual capability probe. Native notices were delivered once to Integration and Planner.

This is native completion only. Serial Integration adoption and later renderer/Loader/current-root/UI/SaveOpen/recovery/publication remain separate. The initial profile is forward natural degree1 unit-weight XY rectangle at Z0, positive-X/+Y chart, explicit positive-Z distance. Reverse/general planes/trim/holes/directions, Graph, Body/Solid and material properties are outside this leaf. Parent534 remains open. Integration may adopt this exact immutable single-commit delta immediately and send the local commit/head.

[Native completion](https://github.com/barocss/barocss/issues/1433#issuecomment-6103882049). Actual local adoption remains pending.


#1433 local adoption verified

Integration adopted the exact single-commit native range `6817bbaefc5eb9861206cce0c47f0ce07abbd948` → `6eff873bbd1a6ae39ab03d26a83353c50b886925` at local develop `fd0def8e1a2c55ecfa66daf5116347c37185ba4b`. Actual acknowledgement was received. Fixed local Git confirms both new files match native bytes, exact additive README/index suffixes are present and all nine inherited providers remain unchanged. All13 checks pass in `/Users/user/.barocss-ai/v3/evidence-direct-face-extrusion-cad2/adoption.json`. No native flow was repeated for adoption.

FIRST build and ONE real flow passed0/0 without failure or retry. Direct full forward rectangle Face height10→ONLY12 retains original input, twelve maps, four ruled receipts, six actual Parametric Faces/full Model5 sources and twelve full boundary proofs. Both cases accept8 vertices,12 edges,6 Faces,8 links,24 arcs and no free boundaries.33 refusals include18 OWNED, getter0 and full prior-data/file retention. The existing private parser reads the authored minimal Face recipe before a real complete rebuild; the full API request/result stays separate. Valid request/result overflow witnesses remain untested.

This closes only the forward unit-weight natural degree1 XY rectangle/+Z seeded extrusion leaf. Closed abstract incidence does not certify embedding, self-intersection, inside/outside or Solid. Diagnostic5000→6000mm³ is not a volume certificate. Parent534 remains open. General planes/directions/reverse/trim/holes, Graph, material, manufacturing and later renderer/Loader/current-root/UI/SaveOpen/recovery/publication remain separate.

The observed Integration stream-disconnection was recovered with the same pending native scope. It was not a native product failure and did not create a duplicate adoption. Native evidence and branch remain intact. Independently frozen1426 continues with both original Surface UVs. [Native completion](https://github.com/barocss/barocss/issues/1433#issuecomment-6103882049).

[Verified adoption](https://github.com/barocss/barocss/issues/1433#issuecomment-6104005155). Both verification notices were tool-accepted.
