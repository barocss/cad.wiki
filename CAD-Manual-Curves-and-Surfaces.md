# NURBS curves, surfaces and geometry queries

## Planned original revolve surface610

[610](https://github.com/barocss/barocss/issues/610) is assigned to CAD under534/537 and acknowledged active. Frozen input: original positive-radius XZ meridian Curve degree1..3/2..16 poles, full revolution about global Z using actual554 circle coefficients. Adopt the actual compiled source0 tensor-product Surface with inherited meridian domain/weights. Cylinder, frustum and rational curved meridians require actual point/D1 comparisons and real native source-file write/read/recompile in ONE demo. The function is not yet available. No arbitrary axis, apex, caps, trim, shell/solid, feature-document or interactive authoring claim. Broad validation deferred.



[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated native geometry, sampling and analytic D1 APIs. General curve/surface authoring UI is planned.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Purpose and procedure

Define original rational B-spline data or compile source. Validate it, obtain its original parameter domain, and query points or derivatives in that domain. Sampling and meshes are derived views.

```js
import { validateCurve, curveDomain, evaluateCurve, evaluateCurveD1,
  evaluateSurface, evaluateSurfaceD1, sampleSurface }
  from './packages/barocss-cad/dist/index.js';
const curve = {kind:'curve',id:'line',degree:1,knots:[0,0,1,1],
  controlPoints:[[0,0,0],[10,0,0]],weights:[1,1]};
validateCurve(curve);
console.log(curveDomain(curve), evaluateCurve(curve,.5));
console.log(evaluateCurveD1(curve,.5));
const surface = {
  kind: 'surface', id: 'patch', degreeU: 1, degreeV: 1,
  knotsU: [0,0,1,1], knotsV: [0,0,1,1],
  controlPoints: [[[0,0,0],[0,5,0]],[[10,0,0],[10,5,0]]],
  weights: [[1,1],[1,1]],
};
console.log(evaluateSurface(surface,.5,.5));
console.log(evaluateSurfaceD1(surface,.5,.5));
console.log(sampleSurface(surface,3,3).length);
```

Expected line midpoint `[5,0,0]`, D1 `[10,0,0]`; patch midpoint `[5,2.5,0]`, du `[10,0,0]`, dv `[0,5,0]`. The surface grid is U-major. The sampled result has three U rows.

## Input rules and errors

Coordinates are mm; knot parameters and weights are dimensionless. For N poles and degree p, use N+p+1 nondecreasing knots, exactly p+1 equal knots at both ends, interior multiplicity at most p and a positive domain. Curves have 2..64 poles; surfaces have 2..16 poles per direction. Degree is 1..5 and less than the pole count. Coordinates are finite within ±1e6 mm; weights are 1e-6..1e6.

Queries outside the original knot domain fail. Exact internal knots reject D1 when degree minus multiplicity is below1, even if a particular curve appears smooth. Endpoints use an interior one-sided derivative. A finite zero derivative is valid but cannot define a unit normal. There is no public epsilon nudge or left/right selector.

## Limits and supported scope

Sampling uses uniform original parameter spacing, not arc length or equal angle. Samples are 2..4096; surface sample count product is at most4096. These APIs return geometry and derivatives, not a certified face/solid or manufacturing tolerance. Periodic/trimmed/general topology operations need their own contracts.

## Evidence and related work

[#500 original geometry](https://github.com/barocss/barocss/issues/500) · [#507 analytic D1](https://github.com/barocss/barocss/issues/507). Reference: `src/types.ts`, `src/math.ts`, `src/derivatives.ts`.

Existing examples: `quarter-circle.css`, `quarter-cylinder.css`, `asymmetric-patch.css`, `derivative-demo.mjs` under `examples/cad-nurbs`.
