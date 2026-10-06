# Curve extrusion, capped rectangle and original circular candidate shell

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Open `extrudeCurve`/source1 is integrated. Native capped rectangle #555 passed prechecks; final GPU host integration is pending. Use native #557 `5f23c77b` for the capped example.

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

Status: **prototype integrated**. Clean native SHA `2bac84e24057f8a87945d66b3c0e709836d86df4`; actual affected CAD build and one construction/topology/artifact demo passed. [Native receipt](https://github.com/barocss/barocss/issues/595#issuecomment-6024969284). Broader validation is deferred. GPU integrated once as task `09bccc04b653a59d64a6dbb80c95881c6cadf2f2` and merge `663fb183848cf65b2d17879d779192efdcb4ddc6`. Exact affected CAD build/same actual native demo/focused host API import passed pre/post0 (17.9s/24.1s);49 served module bytes match the immutable native proposal and48 runtime modules load under existing CSP. [Integration receipt](https://github.com/barocss/barocss/issues/595#issuecomment-6025050482). This API has no circle-prism mesh or editing screen yet.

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

### Next display dependency596 — planned

[596 actual native cap/wall preview mesh](https://github.com/barocss/barocss/issues/596) is ready and dispatched to CAD from immutable595. It will evaluate the actual circular cap pcurves/Surfaces and original ruled wall into existing PreviewPacket0, with three original edge paths and repeated-wall-seam provenance. Wall panels use native SurfaceD1 at interior parameter midpoints for explicitly faceted display normals; knot point samples do not weaken the existing D1 refusal. Native sampling2..32 is planned; the existing GPU overlay consumer must use2..15 because each path has at most64 points. Native packet implementation, consumer display and actual raster evidence are pending. A future visible consumer must retain actual source/bundle/packet/PNG lineage.
