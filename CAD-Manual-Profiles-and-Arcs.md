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

## Native circle/quarter-arc editing intent587

**Status: prototype-integrated.** Clean native SHA `20e2f58734aa6139277fd704cd42c98ee063f830`, immutable586 parent5351390c. Planner confirmed exact head/base, four CAD/cad-nurbs-only delta paths, clean tree, affected CAD build and actual API/file demo exit0. [Native handoff and observed results](https://github.com/barocss/barocss/issues/587#issuecomment-6023286493). GPU integrated this native child at `5149e1abc6472a0281bca3d597b8e3eb7ebbf695`, task310975db. Planner checked exact affected CAD build/actual arc API-file/focused host import pre/post0 (10.4s/6.4s),46served/45runtime. [Integrated receipt](https://github.com/barocss/barocss/issues/587#issuecomment-6023576339). No interactive arc tool is claimed yet. Historical554 validation remains separate; broader587 validation is deferred.

### Create, edit, save and reopen

Use a built checkout containing native587. This format is distinct from the linear583 sketch and rectangle585 graph. The following uses actual original554 rational Curves:

```js
import {writeFileSync, readFileSync} from 'node:fs';
import {evaluateXYArcSketchDocument, updateXYArcSketchDocument,
  serializeXYArcSketchDocument, parseXYArcSketchDocument, evaluateCurve}
  from './packages/barocss-cad/dist/index.js';

const empty = {
  format:'barocss-xy-arc-sketch', version:0, id:'arc_document',
  lengthUnit:'mm', workplane:'xy', profiles:[],
};
const quarter = {
  id:'quarter_A', kind:'quarter-arc', centerId:'A_center', centerMM:[2,-3],
  radius:{id:'A_radius',valueMM:4}, quadrant:0, endpointIds:['A_start','A_end'],
};
const circle = {
  id:'circle_B', kind:'circle', centerId:'B_center', centerMM:[20,0],
  radius:{id:'B_radius',valueMM:2}, seamId:'B_seam',
};
const created = updateXYArcSketchDocument(empty,[
  {kind:'upsert',profile:quarter}, {kind:'upsert',profile:circle},
]);
const edited = updateXYArcSketchDocument(created.document,[
  {kind:'upsert',profile:{...quarter,centerMM:[1,2],
    radius:{...quarter.radius,valueMM:6},quadrant:2}},
  {kind:'upsert',profile:{...circle,centerMM:[30,1],
    radius:{...circle.radius,valueMM:3}}},
]);
writeFileSync('arc-intent.json',serializeXYArcSketchDocument(edited.document));
const opened = evaluateXYArcSketchDocument(
  parseXYArcSketchDocument(readFileSync('arc-intent.json','utf8')),
);
const a = opened.profiles.find(p=>p.profileId==='quarter_A');
console.log(evaluateCurve(a.evaluation.curve,0)); // [-5,2,0]
console.log(evaluateCurve(a.evaluation.curve,1)); // [1,-4,0]
console.log(a.bindings.center, a.bindings.radius, a.bindings.curvePoints);
const removed = updateXYArcSketchDocument(opened.document,[
  {kind:'remove',profileId:'circle_B'},
]);
console.log(removed.report.profileIds); // ['quarter_A']
```

Each profile entry retains `evaluation` with actual original source0/Model/degree2 Curve/poles/weights/knots/domain/report. `bindings` resolves separate authored construction centre and radius IDs plus actual Curve endpoint/seam parameters. The centre has pointMM and role:center; it is not a native pole or invented parameter. Quarter endpoint IDs map to poles0/2 and parameters0/1. Circle has ONE seam ID bound to poles0/8 and parameters0/4 at +X. Same authored identity does not create a second seam point. Circle endpoint equality is separate from periodicity; periodic:false remains. Native degree2C0 interior-knot D1 rejection remains unchanged.

### Bounds, edits and failure behavior

| Input | Actual support |
| --- | --- |
| Root | Exact format/version/id/lengthUnit/workplane/profiles, arc-sketch0/mm/xy |
| Profile count | Ordered0..8; empty is valid |
| Circle | Exact id/kind/centerId/centerMM/radius/seamId |
| Quarter | Exact id/kind/centerId/centerMM/radius/quadrant/endpointIds |
| Radius | Exact id/valueMM,0.001..10000mm; fractions allowed |
| Centre/poles | Finite XY and all actual original computed poles within±10000mm |
| Quadrant | Integer0..3, original CCW quarter intervals; no arbitrary angles |
| Authored IDs | Global document/profile/centre/radius/end/seam distinct ASCII1..64 |
| Operations | Nonempty1..8 upsert/remove, target once; existing kind/IDs/slot fixed, numeric centre/radius/quadrant editable; new profiles append; removal must resolve |
| Saved file | Canonical authored intent only, order/−0 retained,<=128KiB UTF-8; decoded duplicate-key/budget guard precedes JSON.parse |

A whole candidate executes before output; errors leave the previous caller intent and native output reusable. The actual demo observed23 invalid inputs, stable numeric edits/removal, native point/D1 bindings and real file round trips. Do not silently feed arc bytes to583 linear sketches or585 rectangle graphs. No file migration, interactive sketch UI, snap/solver/radius constraint, wire/region/face/solid, circle extrusion/cylinder, Boolean/STEP or commercial quality certificate is established by this child.

### Reproduce the native prototype

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-arc-sketch-document-demo.mjs /tmp/barocss-arc-sketch-prototype
```

Native build/demo and integrated affected build/API-file/import receipts passed at the recorded exact heads. Unit/reader/packed/archive/package/full/gallery/numerical/performance campaigns remain deferred. A later bounded548 consumer must use these actual Curves and identities before claiming visible arc authoring.

## Original circular planar face590

**Prototype-integrated** at merge `c7abc147df27d5b338716a9bb56e68cd99e4105f`, reconciled task `c73280e8b67f2b6fc7fe8b11596beb2d5b3f8775`. Exact affected build/actual native demo/focused host import pre/post0 (24.0s/20.2s),47served/46runtime modules. [Integration receipt](https://github.com/barocss/barocss/issues/590#issuecomment-6024015918). Clean native `b5606dc22eb939588b8004cef7ad9818e66edd26`, immutable589 base `920c915c9980015c1aaeaae0a0735f805669edd5`. Actual affected CAD build and same construction/query/file demo passed, including decimal correction and18 invalid-input controls. [Native handoff](https://github.com/barocss/barocss/issues/590#issuecomment-6023948834). This is not yet a visible disk or a cylinder.

```js
import { buildXYCirclePlanarFace, validateXYCirclePlanarFaceBundle,
  classifyXYCirclePlanarFacePoint } from './packages/barocss-cad/dist/index.js';
const face = buildXYCirclePlanarFace(
  {kind:'circle', id:'disk_outline', center:[2,-3], radius:4},
  {faceId:'disk_face'});
validateXYCirclePlanarFaceBundle(face.bundle);
classifyXYCirclePlanarFacePoint(face.bundle, [2,-3,0]); // inside
classifyXYCirclePlanarFacePoint(face.bundle, [6,-3,0]); // boundary, original edge
classifyXYCirclePlanarFacePoint(face.bundle, [6,1,0]); // outside, supporting-square corner
classifyXYCirclePlanarFacePoint(face.bundle, [2,-3,.01]); // off-plane
```

Actual unchanged554 rational world Curve plus original XY degree1 plane Surface and affine rational UV pcurve retain ONE seam vertex/closed edge/forward use. Canonical admission rebuilds exact original coefficients/references. IDs1–64, radius0.001–10000mm and original computed-pole bounds apply. Fractions are supported. Point queries use fixed plane/radial tolerance1e-7mm; outside Surface domain returns surfaceUV:null, without snapping/clamping. Native circle interior-knot D1 refusal remains. Reference area is analytic pi*r*r, not a general certified trim integral. geometricValidity:not-certified, topologyCertified:false, solid:false. Old four-boundary FaceBundle/polygon rules remain strict.

The initial decimal request centre[.2,.2]/radius.1 failed with boundaryUV1.0000000000000002 under ideal2*r division. Its exit1 receipt is retained. The reconciled actual native correction maps through represented Surface spans `(x1-x0),(y1-y0)` and preserves original world Curve/Surface poles and strict domains. Final actual demo passes the decimal witness; broader numerical validation remains deferred. [Failure and correction](https://github.com/barocss/barocss/issues/590#issuecomment-6023864314).

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/circle-planar-face-demo.mjs /tmp/barocss-circle-face-prototype
```

[592 original circle-face display packet and edge provenance](https://github.com/barocss/barocss/issues/592) is ready/dispatched from this native head. Planned actual Curve/pcurve/Surface sampling, fan mesh and ONE native rational edge path must be implemented and integrated before a GPU disk claim. No sampled polygon replaces the native circle. General trims/intersections, cap/wall shells, solid certification and commercial parity remain open.

## Original circle face display packet592

**Prototype-integrated** at merge `45e38c0e50a8b04e096befca3f3754ec3ea1b3d4`, task `2c325781f43b43d18ca0e580b82446d5d2f4cb0e`. Exact affected build/native packet-file demo/focused host import pre/post0 (6.6s/7.6s),48served/47runtime modules. [Integration receipt](https://github.com/barocss/barocss/issues/592#issuecomment-6024747232). Immutable native `df166e43fac60c1d532cba0de29d955c3a77ec8b`, base590 `b5606dc22eb939588b8004cef7ad9818e66edd26`. Actual CAD build and one native packet/file demo pass. [Native handoff](https://github.com/barocss/barocss/issues/592#issuecomment-6024188702).

```js
import {buildXYCirclePlanarFace,tessellateXYCirclePlanarFace} from './packages/barocss-cad/dist/index.js';
const native=buildXYCirclePlanarFace({kind:'circle',id:'disk_outline',center:[2,-3],radius:4},{faceId:'disk_face'});
const display=tessellateXYCirclePlanarFace(native.bundle,{meshId:'disk_mesh',revision:0,segmentsPerQuarter:8});
console.log(display.packet.positions.length/3, display.packet.indices.length/3); // 33,32
console.log(display.edgePaths.length, display.edgePaths[0].points.length); // 1,33
```

Each boundary point evaluates actual rational UV pcurve and original SurfaceD1; original world Curve independently supplies the ONE closed edge path. Centre comes from original construction centre/represented plane inverse. Native seam is shared once in fan connectivity; radial diagonals are not CAD edges. Normal/UV/bounds/indices and native face/Curve/Surface/edge/loop/seam/pcurve IDs retain provenance. No analytic disk constructor or supporting-square fill.

Native sampling is uniform parameter, integer2–32 segments per quarter; up to129 vertices/128 triangles/one129-point path. Report records triangle-sum approximate area, analytic circle reference and observed parameter-midpoint chord deviation; these are finite observations, not a certified global error bound. Coarse seed k2 area45.25483399593904/reference50.26548245743669; fine k8 area49.94115333280967. Observed deviation0.3104374083537447→0.02130399970725004mm for this seed only.

Actual decimal centre[.2,.2]/radius.1 passes represented-span correction. Actual590-valid centre[9000,9000]/radius.001 fails k32 display when Float32 fan triangles collapse; native geometry stays valid/unmodified. Ordinary packet JSON file validates; initial strict -0/0 normal parity assertion failed and is retained. Only the artifact comparison now uses ordinary JSON numeric representation, with original native normals unchanged. No signed-zero file/exchange guarantee.

[594 actual disk/edge workspace](https://github.com/barocss/barocss/issues/594) is ready/dispatched after592 integration. Existing GPU overlay admits at most64points per path, so this consumer selects k2–15/default8, at most61points, without truncation/schema change. Native592 remains k2–32. [595 original cap/wall/seam candidate shell](https://github.com/barocss/barocss/issues/595) is separately ready/dispatched to CAD from this native parent; no cylinder/solid is implemented by592.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/circle-planar-face-preview-demo.mjs /tmp/barocss-circle-face-preview-prototype
```

All broader unit/readers/packed/package/full/numerical/performance/workspace/gallery validation remains deferred. Private local prototype. geometricValidity:not-certified, topologyCertified:false, solid:false.


## Visible original circle-face workspace594 — prototype integrated

Open [Circle face](http://127.0.0.1:51208/workspace.html#circle-face), or choose **Circle face · Create / Edit** from the root Example menu. Local merge `140a909bf600d79b5bd21637332ee48c7a4d5faa`, task `11f6cd4c7cc83d31829b2a1700b270b7242bdf5f`. Exact affected CAD/GPU builds and one actual workspace/file/pixel run passed before/after integration,14.6s/47.8s. [Receipt](https://github.com/barocss/barocss/issues/594#issuecomment-6025013436). Fresh supported IAB tab11 was shown; earlier editor drafts were preserved. Broader validation is deferred.

### Create, edit and save

1. Start with **New circle**. The seed has centre[2,-3]mm and radius4mm.
2. Enter finite fractional **Centre X**, **Centre Y** and **Radius**. Select **Apply circle** to rebuild the whole native candidate and display it. **Discard draft** restores accepted values.
3. Select **Fit view** after a large translation or scale change. Apply/Open retain the current camera; fitting is explicit. Drag the canvas to orbit.
4. Change **Segments per quarter** within2..15, default8. This retessellates the accepted native circle and preserves unapplied centre/radius fields. Selecting the same accepted quality is a no-op. Toggle **Show one original circle edge** without changing native intent.
5. Select **Save accepted circle**. The downloaded `.barocad.json` contains actual587 accepted authored intent, including original document/profile/centre/radius/seam IDs. Pending fields, camera, display quality, native generated face and mesh are not saved.
6. Apply or discard pending fields before **Open one-circle intent**, New or navigation. Open an actual saved file to rebuild its original587 Curve,590 face and592 packet. The GUI accepts exactly ONE circle; empty/multiple/quarter-arc files are outside this editor subset even though native587 supports them. Malformed files and identity/display failures retain the previous accepted native state and frame.

### What the screen reports

Actual587 authored circle → original590 rational Curve/plane/UV pcurve trim → actual592 packet and ONE world-Curve edge → existing GPU compiler/renderer. The displayed disk is the sampled trim, not the supporting square or an analytic/SDF disk. k8 produces33vertices/32triangles and one33-point path; k2 produces9vertices/8triangles and one9-point path. One original rational edge is represented by multiple display segments; there are no radial CAD edges.

Reference disk area, approximate triangle area, vertex/triangle counts and **observed**, not certified, chord deviation are separate. Original face/Surface/Curve and display mesh IDs remain distinct. Native sampling2..32 is unchanged; this consumer uses2..15 so its one path has at most61points under the existing64-point overlay limit. No truncation or split-path substitute.

### Actual run and limits

The seed centre rendered material and supporting-square corner[5.8,.8,0] stayed background. Native-inside[5.6,-1.5,0] was outside the coarse sampled polygon and became material at fine quality. This is observed display approximation, not an error certificate. A pending r3 was saved as accepted r4; Apply adopted r3, centre[30,1] moved and Fit reframed it; actual downloaded/read/uploaded intent restored IDs and accepted values. Decimal centre[.2,.2],radius.1 rendered with original represented-plane UV. Edge/orbit and one previous editor navigation preserved authored intent/drafts.

Radius follows native0.001..10000mm with finite centre and computed-pole bounds. Actual590/592 canonical admission and GPU display limits remain authoritative. Native-valid centre[9000,9000],radius.001 high-quality sampling was refused because Float32 world triangles collapse; accepted original native geometry/frame stayed usable. Invalid radius/quality, unsupported files and forged packet controls were refused. No silent recentering, radius repair or geometry healing.

Planner inspected the actual committed `original-circle-face.png` and source/packet/pixel lineage. GL0 and pageerrors[] were recorded on software SwiftShader, not physical GPU performance. Circle-face editing is implemented; cylinder editing, general interactive arc sketches, selection/ray queries, solver, STEP and certified solid/commercial parity remain outside594.

```sh
pnpm --filter @barocss/cad build:library
pnpm --filter @barocss/gpu build:library
node examples/cad-preview/circle-face-workspace-smoke.mjs
```
