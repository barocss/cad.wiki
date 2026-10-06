# XY lines, polylines, rectangles, circles and quarter arcs

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Line/polyline/rectangle #553 is integrated at `c7b958f8` after exact native/current-host gates. Arc/circle #554 is native verified and its final integration is active. Use a checkout containing native #557 `5f23c77b` for the combined examples. Interactive sketch tools remain planned.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Purpose and procedure

Use `buildXYProfile` or `buildXYArc` with explicit IDs and mm coordinates. Retain returned source/model/curve/report. Export only explicitly selected native curve IDs.

```js
import { buildXYProfile, buildXYArc, evaluateCurve, exportIGES }
  from './packages/barocss-cad/dist/index.js';
const line = buildXYProfile({kind:'line',id:'edge',points:[[0,0],[10,0]]});
const polyline = buildXYProfile({kind:'polyline',id:'path',points:[[0,0],[10,0],[10,5]]});
const rectangle = buildXYProfile({kind:'rectangle',id:'outline',origin:[4,-3],width:7,height:5});
const arc = buildXYArc({kind:'quarter-arc',id:'arc',center:[0,0],radius:10,quadrant:0});
const circle = buildXYArc({kind:'circle',id:'rim',center:[4,-3],radius:10});
console.log(line.report.parameterDomain, polyline.report.segmentCount);
console.log(rectangle.report.endpointClosed, circle.report.periodic);
console.log(evaluateCurve(arc.curve,.5));
console.log(exportIGES(circle.model,['rim']).report);
```

Expected line domain0..1, two polyline segments, rectangle endpointClosed true, circle periodic false. The quarter midpoint is approximately `[7.0710678118654755,7.0710678118654755,0]`.

## Input rules and errors

All shapes lie on XY with Z0. Coordinates and computed poles are within ±10000 mm. Actual adjacent line segments must be at least0.001 mm. A line has exactly two points; an open polyline has2..64 points and different first/last positions. Rectangle width/height and arc radius are0.001..10000 mm; computed corners/poles must remain in range. Strict exact fields and own plain data are required.

Rectangle poles run CCW and repeat the first endpoint in a fresh array. Quarter arcs run CCW in quadrant0 right→top,1 top→left,2 left→bottom,3 bottom→right. A quarter is rational degree2 with weights `[1,Math.SQRT1_2,1]`; a circle has nine poles/four spans and domain0..4.

## Limits and supported scope

Polyline D1 rejects exact internal integer knots. Circle D1 rejects exact internal knots1/2/3 under the existing conservative C0 policy. Rational parameters are not linear angles. Equal endpoints establish geometry closure only: reports remain regionCertified false and solid false. Current IGES126 flags remain general/open/nonperiodic. Arbitrary-angle, clockwise, other-plane, periodic, region and constrained sketch operations are separate work.

## Evidence and related work

[#553 profiles](https://github.com/barocss/barocss/issues/553) · [#554 rational arcs](https://github.com/barocss/barocss/issues/554). References: `src/xy-profile.ts`, `src/xy-arc.ts`.

## Assigned next: editable XY sketch intent583

[583](https://github.com/barocss/barocss/issues/583) is a ready/dispatched native child of547, not an available editor/API yet. It wraps actual553 original profiles in distinct `barocss-xy-sketch` version0/mm/XY intent with0..8 ordered line/open-polyline/rectangle profiles, combined authored points<=128, stable point/corner IDs, atomic numeric/upsert/remove operations and actual native Save/Open file rebuild. Empty sketch is valid. Existing-profile point count/order/IDs and kind remain stable; changed topology needs a later fresh-ID profile. Existing parent builders, constraints and document formats remain unchanged. CAD owns native implementation; GPU later provides workplane UI. Assigned affected build and actual API/file demo only; broader validation deferred.
