# XY sketch constraints and degree-of-freedom diagnostics

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Implementation active in #558. No completed native or current-host gate is claimed. The contract below is planned API usage, not an available interactive sketch tool.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Planned supported workflow

The bounded native child accepts2..16 XY points,1..8 line segments and0..32 constraints. Allowed relations are coincidence, horizontal, vertical and fixed-point targets. Point/segment/constraint IDs and actual references must resolve before solving. Units are mm; coordinates/targets are within ±10000.

`solveXYLinearSketch(document)` is the assigned API contract. Each equality joins scalar coordinate components; fixed targets anchor them. Free components take original-seed means. Distinct pinned values in one component conflict. DOF is the number of unanchored scalar components; rank=2N−DOF. Redundancy and inconsistency have different meanings.

## Expected examples after validation

| Sketch | Expected result |
|---|---|
| A(0,1),B(4,3), horizontal line | A(0,2),B(4,2); rank1/DOF3 |
| Same line, fixed A=(0,5) | A(0,5),B(4,5); rank3/DOF1 |
| Four H/V rectangle relations | rank4/DOF4 |
| Fix one rectangle corner | DOF2 |
| Fix opposite corner as well | DOF0 |
| Add a repeated satisfied relation | Redundancy, no rank increase |
| Join incompatible fixed components | Conflict with actual participating constraint IDs |

## Planned failure and scope rules

Success must return fresh original compiled line geometry and owned report/data. Failure must return structured diagnostics with no adopted partial Curve/Model. Solved collapsed/subminimum segments reject. Earlier accepted results remain usable after failed solving. Independent exact-rank and original IGES reader controls are required before this page can say native verified.

This first kernel supplies no angular/radius/tangent/nonlinear constraint solver, closed-region/solid proof, source grammar extension, project admission or interactive drag/history workflow. Driving dimension UI remains #549; parent #550 retains its broader product dependencies.

## Evidence and related work

[#558 executable native contract](https://github.com/barocss/barocss/issues/558) · [#550 product workflow](https://github.com/barocss/barocss/issues/550). Update this manual only from the exact native and integration evidence.
