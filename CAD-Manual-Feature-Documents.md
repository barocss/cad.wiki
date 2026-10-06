# Editable native rectangle extrusion documents

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Native #557 clean `5f23c77b` has historical full/packed/reader proof. Prototype integration completed under the owner build/run-only policy. #546 now provides Box Create/Update/native intent Save/Open at `/workspace.html#box`; generic file migration and feature-tree UI remain later.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Purpose and input

Retain one original rectangle profile, five length parameters and a positive-Z extrusion feature. Save this example as `document.json`:

```json
{
  "format": "barocss-axis-rectangle-feature",
  "version": 0,
  "id": "part_doc",
  "lengthUnit": "mm",
  "parameters": [
    {
      "id": "_rect_ox",
      "type": "length",
      "valueMM": 4
    },
    {
      "id": "_rect_oy",
      "type": "length",
      "valueMM": -3
    },
    {
      "id": "_rect_w",
      "type": "length",
      "valueMM": 7
    },
    {
      "id": "_rect_h",
      "type": "length",
      "valueMM": 5
    },
    {
      "id": "_rect_d",
      "type": "length",
      "valueMM": 6
    }
  ],
  "profile": {
    "id": "footprint",
    "kind": "xy-rectangle",
    "originX": "_rect_ox",
    "originY": "_rect_oy",
    "width": "_rect_w",
    "height": "_rect_h"
  },
  "feature": {
    "id": "extrusion",
    "kind": "axis-rectangle-extrude",
    "profileId": "footprint",
    "bodyId": "body",
    "distance": "_rect_d"
  }
}
```

## Evaluate, edit and serialize

```js
import {readFileSync} from 'node:fs';
import {evaluateAxisRectangleFeatureDocument,editAxisRectangleFeatureDocument,
  serializeAxisRectangleFeatureDocument}
  from './packages/barocss-cad/dist/index.js';
const document = JSON.parse(readFileSync('document.json','utf8'));
const accepted = evaluateAxisRectangleFeatureDocument(document);
const edited = editAxisRectangleFeatureDocument(accepted.document,[
  {parameterId:'_rect_w',valueMM:8},{parameterId:'_rect_d',valueMM:10},
]);
const json = serializeAxisRectangleFeatureDocument(edited.document);
const reopened = evaluateAxisRectangleFeatureDocument(JSON.parse(json));
console.log(accepted.evaluation.solidReport.volumeMM3);
console.log(reopened.evaluation.solidReport.volumeMM3,reopened.evaluation.solidReport.areaMM2);
console.log(reopened.bindings.featureId);
```

Expected initial volume210 mm³; edited/reopened volume400 mm³, area340 mm², stable feature ID `extrusion`. Result is `{document,evaluation,bindings}`. Evaluation compiles actual source2 and rebuilds native profile/six faces/shell/fresh solid validity; the document stores intent rather than a certificate.

## Input rules, failures and limits

Exactly five ordered reserved parameters: `_rect_ox`, `_rect_oy`, `_rect_w`, `_rect_h`, `_rect_d`, all length numeric mm values. Bindings and profileId must match actual records. The existing integer box-family bounds apply. Edits contain1..5 exact `{parameterId,valueMM}` records; duplicates/unknown IDs fail. All changes form one candidate, evaluated once. Failure throws contextual errors and leaves caller/prior result unchanged.

Own-data admission:512 values/depth4/arrays5/records8/strings128. Document/feature/body IDs≤80, profile≤128, all distinct from reserved/derived identities. Serialization writes authoring-only canonical JSON≤8192 UTF-8 bytes and preserves -0. Standard JSON.stringify is not a lossless -0 encoder.

This separately named document0 is not source2, Model0 or application project1. Its serializer provides self-produced round trips; it does not implement an arbitrary-text/duplicate-key/migration/GUI admission policy. Multiple features, suppression/reorder/delete and generic topology naming remain planned. Changing dimensions preserves only the supported box's semantic roles.

## Evidence and related work

[#557 verified native handoff](https://github.com/barocss/barocss/issues/557#issuecomment-6013709078) · [#551 broader feature workflow](https://github.com/barocss/barocss/issues/551). Reference: `src/axis-rectangle-feature-document.ts`.

Existing examples: `examples/cad-nurbs/axis-rectangle-feature-document.json`, `axis-rectangle-feature-document-demo.mjs`.

## Native multi-feature graph585

**Native implemented; integration queued; UI planned; broader validation deferred.** [Actual585 handoff](https://github.com/barocss/barocss/issues/585#issuecomment-6021979667) is clean `8308374bb528becbef6916930ae96aa3c9d95597`, based on native583 `a6705795`. The final committed affected build and original API/file demo passed exit0. GPU serial integration remains pending after583; this API is not yet claimed on the current preview host.

Use the585 native checkout for this bounded API. It retains an actual583 XY sketch,1..8 typed length parameters (literal or another parameter plus offset),1..4 original555 rectangle extrusion features and separate body IDs. Forward references resolve in stable dependency order. Shared heights rebuild all dependent bodies. No generic expressions, Boolean union, assembly, graph UI or whole-graph solid certificate is provided.

### Run the actual example

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/sketch-rectangle-feature-graph-demo.mjs /tmp/barocss-feature-graph-prototype
```

The demo writes original authored intent, actual source0/source2/Models/IR/FaceBundles/shells, bindings and a real saved/reopened file. Starting rectangles A4x3/B2x5 and shared heights6/8 give volumes72/80 mm3. Base height8 gives96/100. One batch changes Awidth5/base9 to135/110. SuppressingA retains onlyB; real Save/Open and unsuppression restore bodyA/volume135 with the same IDs.19 concrete invalid-input receipts passed in the same short demo. A first demo dependency-report schema assumption failed; its receipt is retained and the final corrected demo passed. No new broad campaign was run.

### Edit heights, suppression and files

After generating the example above, use the native585 module:

```js
import {readFileSync,writeFileSync} from 'node:fs';
import {parseSketchRectangleFeatureGraph,evaluateSketchRectangleFeatureGraph,
  updateSketchRectangleFeatureGraph,serializeSketchRectangleFeatureGraph}
  from './packages/barocss-cad/dist/index.js';
const document = parseSketchRectangleFeatureGraph(
  readFileSync('/tmp/barocss-feature-graph-prototype/original.intent.json','utf8'));
const accepted = evaluateSketchRectangleFeatureGraph(document);
const edited = updateSketchRectangleFeatureGraph(accepted.document,{
  parameterEdits:[{parameterId:'baseHeight',definition:{kind:'literal',valueMM:8}}],
  featureEdits:[{featureId:'feature_A',suppressed:true}],
});
writeFileSync('/tmp/my-rectangle-graph.json',
  serializeSketchRectangleFeatureGraph(edited.document));
const reopened = evaluateSketchRectangleFeatureGraph(parseSketchRectangleFeatureGraph(
  readFileSync('/tmp/my-rectangle-graph.json','utf8')));
console.log(reopened.report.activeBodyIds); // body_B only
console.log(reopened.features[1].evaluation.solidReport.volumeMM3); // 100
```

This usage follows the implemented API and actual demo; the combined snippet is documentation, not an additional executed validation claim. `parameterEdits` replaces an existing length definition, `sketchEdits` uses actual583 upsert/remove operations, and `featureEdits` changes existing suppression only. Optional arrays must be nonempty. Build one complete candidate; if any profile/reference/parameter/native output fails, retain the prior accepted result. Do not copy partially rebuilt output into application state.

### Bounds and identity

Literal/offset/resolved lengths are finite integers within +/-10000mm. Extrusion height is1..10000mm and profiles must satisfy the actual555 integer rectangle family; native583 line/polyline/fractional sketches cannot become solids through this graph. All authored graph/sketch/profile/point/parameter/feature/body IDs are globally distinct ASCII1..64. The original source0 Curve matches each actual source2 extrusion input Curve; generated `_rect_*` parameter IDs remain local to each body Model. Suppressed features still admit their references and native geometry.

Save/Open uses distinct `barocss-sketch-rectangle-feature-graph` version0/mm and executes the original candidate. Files contain authored intent only and preserve order/minus-zero. UTF-8<=128KiB, own/parser budgets8192 values/keys,depth10,arrays64,records12,strings128; duplicate decoded JSON keys reject before JSON.parse. Missing/self/cyclic parameters, invalid height, deleted/unsupported profiles, global/native derived-ID collisions and repeated edits reject with context. No migration of557/583/Box/polygon/cutout files.

### Next assigned child586

[586 feature creation/removal/rebinding](https://github.com/barocss/barocss/issues/586) is ready/dispatched from native585. Its separate additive API keeps existing body identity, admits new features and whole-candidate reference repair, and retains graph0 bounds1..4 features. It is planned, not implemented. Workplane547 and feature-tree551 UI remain separate future consumers.
