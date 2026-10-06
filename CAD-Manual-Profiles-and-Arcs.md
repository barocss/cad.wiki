# XY lines, polylines, rectangles, circles and quarter arcs

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Line/polyline/rectangle #553 is integrated at `c7b958f8` after exact native/current-host gates. Arc/circle #554 is integrated at `78118c71489df2814f7cdda4f31477e9d2ff2783`; historical full/native/reader evidence is preserved. Use a checkout containing native #557 `5f23c77b` for the combined examples. Interactive sketch tools remain planned.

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

## Editable XY sketch intent583 (prototype-integrated)

Implemented at immutable `a6705795018500757badfc8b27cd95f74fe18a8d`, parent581 `70b7f4fe47ad994a96dd7c5270b346de5b840030`. Actual affected CAD build and native API/file demo exit0;18 invalid-input families reject with prior caller data reusable. [Native handoff](https://github.com/barocss/barocss/issues/583#issuecomment-6021728508). GPU integrated this child at `c435dc921034eb32ffde083b2dfbe4d3b44362ea`, task `9762ed3e63775e652982ae6edf77b43a5ff085c4`; exact affected build/API-file/focused host-import pre/post exit0 (22.5s/13.5s),44 served/43 runtime modules. [Integration receipt](https://github.com/barocss/barocss/issues/583#issuecomment-6022190456). Workplane UI547 remains planned; broader validation deferred.

Use evaluateXYSketchDocument, updateXYSketchDocument, serializeXYSketchDocument and parseXYSketchDocument on distinct barocss-xy-sketch version0/mm/xy. Example:

```js
const doc = {format:'barocss-xy-sketch',version:0,id:'draft',lengthUnit:'mm',workplane:'xy',profiles:[]};
const initial = evaluateXYSketchDocument(doc);
const added = updateXYSketchDocument(initial.document,[{kind:'upsert',profile:{id:'line_A',kind:'line',points:[{id:'a0',xy:[0,0]},{id:'a1',xy:[10,0]}]}}]);
const text = serializeXYSketchDocument(added.document);
const reopened = evaluateXYSketchDocument(parseXYSketchDocument(text));
```

Retain owned document/profiles/report. Each profile evaluation calls actual original553 buildXYProfile and returns source0/Model/Curve/report, pointBindings with authored point/corner ID, original Curve ID, actual pole index and parameter. Rectangle poles0/4 bind the same first authored corner at parameters0/4. C0 join derivative rejection and regionCertified:false/face:false/solid:false remain.

Document admits ordered0..8 profiles, combined authored points/corners<=128, globally distinct ASCII1..64 identities. Lines have2 point records, open polylines2..64; rectangles have originMM,widthMM,heightMM and4 cornerIds. Numeric upsert preserves existing kind, count and point/corner IDs/order; additions append, remove resolves, each target once in1..8-operation whole-candidate batch. Changed topology needs accepted removal followed by a fresh-ID profile. Every remaining profile actually recompiles before adoption. Original builder limits remain finiteXY±10000mm, segments>=0.001mm, rectangle dimensions0.001..10000mm and resulting corners in bounds.

Save/Open execute complete original intent. Actual file preserves coordinate order and authored−0, omits caches/source/Model/metrics/revision/camera/constraints/certificates. UTF-8<=128KiB, bounded lexical duplicate decoded-key guard before JSON.parse,4096values/keys/depth8/arrays64/records12/strings128; exact fields/own dense plain data. Unsupported formats/fields/accessors, zero lines/closed polylines/invalid rectangles/duplicateIDs/missing removals/repeated targets/changed topology reject. Native API availability does not supply screen drawing/snap/constraints or other workplanes.

Actual empty→line/polyline/rectangle add→line endpoint12/rectangle width6→remove polyline→real Save/read/Open→rectangle height5, native points[26,5,0]/[20,5,0] and stable IDs passed. Evidence `/Users/user/.barocss-ai/v3/evidence-583-cad`,44 native module records.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-sketch-document-demo.mjs /tmp/barocss-xy-sketch-prototype
```

[585](https://github.com/barocss/barocss/issues/585#issuecomment-6022251112) is prototype-integrated at `f442e5ac` with: actual583 sketch rectangle inputs and555 source2 extrusions, bounded typed length dependencies, stable separate output bodies, atomic rebuild/suppression and native Save/Open. Wider551 tree/constraints/assembly/topology-reference scopes remain planned.

## Assigned circle/quarter-arc intent587

[587](https://github.com/barocss/barocss/issues/587) is ready/dispatched, not implemented. A distinct native arc-sketch document will reuse actual554 circles/four CCW quarter quadrants, authored centre/radius/end or seam identities and actual numeric edits/SaveOpen. The centre is a construction point, not a fabricated NURBS pole. Quarter endpoints map to actual poles0/2 and parameters0/1; circle seam has one authored ID at actual poles0/8 and parameters0/4. No arbitrary angles/periodicity/region/solid/interactive arc UI or old583/graph0 file widening is assigned.
