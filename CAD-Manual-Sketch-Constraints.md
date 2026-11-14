# XY sketch constraints and degree-of-freedom diagnostics

[CAD manual](CAD-Manual) · [Native source](CAD-Manual-Source-and-Parameters)

## Availability

Native #558 `f4ef7066` passed exact full, packed, independent rank and original-file reader checks. Final GPU current-host integration remains pending. Use a checkout containing that native commit for this API. Interactive sketch editing is not yet available in the workspace. Driving distance extension #559 is active implementation, not completed.

Last checked: 2026-10-06. The package remains private experimental. Build the local package; save the Node example at the repository root.

## Purpose and procedure

Author XY points and line segments, add actual point/segment constraints, then solve the complete candidate document. Adopt only a successful complete result. Authoring seed positions and solved coordinates remain separate.

```js
import {solveXYLinearSketch} from './packages/barocss-cad/dist/index.js';
const document={format:'barocss-xy-linear-sketch',version:0,id:'sketch',lengthUnit:'mm',
  points:[{id:'a',position:[0,1]},{id:'b',position:[4,3]}],
  segments:[{id:'line',startPointId:'a',endPointId:'b'}],
  constraints:[{id:'h',kind:'horizontal',segmentId:'line'},
    {id:'pin_a',kind:'fixed',pointId:'a',target:[0,5]}]};
const solved=solveXYLinearSketch(document);
if(!solved.ok) throw new Error(solved.diagnostics[0].message);
console.log(solved.solution.points,solved.report);
const candidate=structuredClone(document);
candidate.constraints.push({id:'pin_b',kind:'fixed',pointId:'b',target:[4,6]});
const failed=solveXYLinearSketch(candidate);
console.log(failed.ok,failed.ok?null:failed.diagnostics[0].code);
console.log(solved.solution.points); // Previous successful result remains usable.
```

Expected solved points A(0,5),B(4,5), rank3/DOF1 and fullyConstrained false. The contradictory B target gives CONFLICT and no adopted source/Model/report. The original document retains seed Ys1/3; the previous solved line remains at Y5.

## Supported records

| Kind | Fields after id/kind | Meaning |
|---|---|---|
| horizontal | segmentId | Equal endpoint Ys |
| vertical | segmentId | Equal endpoint Xs |
| coincident | pointA,pointB | Equal Xs and Ys |
| fixed | pointId,target:[x,y] | Absolute fixed point in mm |

Resolve every reference before solving. All document/point/segment/constraint IDs are distinct bounded ASCII identifiers. Points must participate in a segment; segment endpoints and coincidence references use distinct IDs.

## Results and numerical rules

Success is `{ok:true,document,solution,report}`. Solution contains owned points, actual generated source0, native Model0 and IR1. Every solved segment is built as an original degree1/two-pole/unit-weight Curve and the complete source is compiled through `compileCadModel`. The same segment IDs remain native Curve IDs.

Coordinate equality components with no fixed target take the seed coordinate mean in original point order. A singleton copies its value, including -0. Anchored components use the first fixed target. Close distinct fixed values conflict exactly; +0 and -0 are compatible, retaining the first target's representation. Every member receives the same scalar value, so equalities have exact residual0.

DOF is remaining unanchored scalar component count; rank=2N−DOF; fullyConstrained means DOF0. A repeated condition can be redundant without making the equations inconsistent. A constraint with one redundant axis and one independent axis is not wholly redundant. Related conflict IDs include actual participating anchors/equalities and exclude unrelated components.

## Errors and limits

2..16 points,1..8 lines,0..32 constraints. Coordinates/targets are finite mm within ±10000. Snapshot limits:512 own values/depth4/arrays32/records8/strings128. Reject wrong versions/units/kinds/IDs/references, duplicate/unused points, extra fields/accessors/prototypes/sparse arrays and oversized data without partial adoption.

Failure is `{ok:false,diagnostics}` with code/message/path/constraintIds. Codes distinguish invalid document, unsupported family, limit/reference, conflict, degenerate geometry and compilation. Solved collapsed or shorter-than0.001 mm lines fail as DEGENERATE_GEOMETRY. An initially collapsed seed may still become a valid solved line. There is no implicit global state/history stack.

## Driving dimensions: active extension #559

The assigned V1 extension adds signed `distance-x`/`distance-y` relations B−A=distanceMM. The first family requires integer offsets and integer fixed anchors in every distance-bearing scalar component. Changing a target must regenerate actual line endpoints and report requested versus measured distance. V0 remains unchanged and rejects these new kinds. This planned document version is not source1 or application project1. Unanchored/fractional affine placement, general Euclidean/radius/angle/tangent solvers, closed regions/solids and GUI/file workflows remain separate work. Do not call this extension completed before its own exact gates.

## Evidence and related work

[#558 native handoff](https://github.com/barocss/barocss/issues/558#issuecomment-6014146453):192 native tests, seven original solved-sketch IGES files,19 Curve126 entities,361 position/D1 pairs, independent coefficient/augmented/prefix rational rank and corrupt/readable wrong-geometry controls. Planner checked3,178 retained hashes,58 archive files,29 runtime hashes and12 owned paths. Parent941 artifacts stay exact. These are native proof, not final application availability.

[#559 driving dimensions](https://github.com/barocss/barocss/issues/559) · [#550 broader solver workflow](https://github.com/barocss/barocss/issues/550) · [#549 dimension UI](https://github.com/barocss/barocss/issues/549). Existing examples: `examples/cad-nurbs/xy-linear-sketch.json`, `xy-linear-sketch-demo.mjs`.
