# Open curve extrusion and capped rectangle extrusion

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

## Assigned original circular candidate shell595

[595](https://github.com/barocss/barocss/issues/595) is ready/dispatched from immutable592, **planned native implementation**. It combines actual590 original circular trim, original9-pole rational Curve and actual extrudeCurve ruled wall. A distinct bounded shell family will retain translated top Curve/plane, original bottom plane, two seam vertices, three unique native edges and six oriented uses. The same vertical seam is used twice by the wall at nativeU0 andU4. Exact plane/wall UV pcurves and opposite-sense incidence are frozen in the Issue. This candidate must remain solid:false/topologyCertified:false; analytic volume/area formulae are references, not certified integrated properties. Height0.001–10000mm and fractional finite inputs are planned, with unchanged native domains/interior-knot D1 refusal. No new renderer, STEP, general trim/Boolean or commercial certificate. Native implementation and affected build/demo evidence remain pending.
