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

**Prototype-integrated; UI planned; broader validation deferred.** [Actual585 handoff](https://github.com/barocss/barocss/issues/585#issuecomment-6021979667) is clean `8308374bb528becbef6916930ae96aa3c9d95597`, based on native583 `a6705795`. The final committed affected build and original API/file demo passed exit0. GPU serial integration completed at `f442e5ac3037bc2509ad7e14d4b187b9530a1351`, task `8c7abd6a55030590134e6463565708b0c41d14ca`; exact affected CAD build/API-file/focused host-import pre/post exit0 (15.2s/21.9s),45 served/44 runtime modules. [Integration receipt](https://github.com/barocss/barocss/issues/585#issuecomment-6022251112). This provides native APIs on the preview host; graph UI remains planned.

Use a local checkout containing585 for this bounded API. It retains an actual583 XY sketch,1..8 typed length parameters (literal or another parameter plus offset),1..4 original555 rectangle extrusion features and separate body IDs. Forward references resolve in stable dependency order. Shared heights rebuild all dependent bodies. No generic expressions, Boolean union, assembly, graph UI or whole-graph solid certificate is provided.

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

### Native feature creation, removal and rebinding586

**Prototype-integrated; UI planned; broader validation deferred.** [586 handoff](https://github.com/barocss/barocss/issues/586#issuecomment-6022207298) is clean `5351390c78d8da83a15dce57923e6db41b385e62`, immutable native585 parent. Affected CAD build and one actual lifecycle/API-file demo exit0;18 invalid-input receipts. GPU integrated this child at `179a306549cdd0c11104bfe1647ff74ff34ffabb`, task `aad87c2405eedc48d32f6f2bebce615d2024a503`; exact affected build/actual lifecycle-file/current-host import pre/post exit0 (19.5s/25.1s),45 served/44 runtime. [586 integration receipt](https://github.com/barocss/barocss/issues/586#issuecomment-6023219261).

`editSketchRectangleFeatureGraphFeatures(document,{featureOperations,parameterEdits?,sketchEdits?})` adds/removes/rebinds supported features in one owned candidate. Each operation is exact `{kind:'upsert',feature}` or `{kind:'remove',featureId}`. Upsert takes the complete existing585 feature record. Existing id/kind/bodyId and authored position stay fixed; profileId/distanceParameterId/suppressed can change. New features append with fresh IDs. Removed identities cannot be recycled in the transaction.1..8 operations target each ID once; final1..4 features. Optional parameter/sketch edits reuse existing585/583 exact edits. No parameter creation/deletion or feature reorder is implemented.

```js
const added = editSketchRectangleFeatureGraphFeatures(accepted.document,{
  featureOperations:[{kind:'upsert',feature:{
    id:'feature_C',kind:'axis-rectangle-extrude',profileId:'rectangle_A',
    bodyId:'body_C',distanceParameterId:'derivedHeight',suppressed:false,
  }}],
});
```

This usage pattern needs the586 native module and the earlier original585 example; it is documentation, not another executed test claim. Actual demo starts A72/B80 mm3, addsC96, rebindsA to profileB/derived while retainingbodyA, then removesB/profileB and rebindsA in one candidate. New actual profile+feature creation, shared height editing and reference repair produce A108/D36. An at-four add-before-remove candidate succeeds when final count4. Real Save/Open retains native bindings/IDs/order/minus-zero; existing585 schema and suppression-only updater remain unchanged.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/rectangle-feature-lifecycle-demo.mjs /tmp/barocss-feature-lifecycle-prototype
```

Missing remove, repeated target, changed body identity, recycled identities, invalid profile/parameter/native IDs, suppressed invalid references, final empty/>4 and cycles reject without partial adoption. Deleting a referenced profile requires removal/rebinding of every remaining feature in the same final candidate. Original585/583/555 geometry and parent reports are reused; no combined solid certificate, union, assembly, face-dependent operation or UI follows.

### Native arc authoring child587

[587 native handoff](https://github.com/barocss/barocss/issues/587#issuecomment-6023286493) is implemented at clean `20e2f58734aa6139277fd704cd42c98ee063f830`: original554 rational Curves, stable authored centre/radius/end-or-seam IDs and numeric edit/removal/actual SaveOpen. Exact affected CAD build/API-file run0 and23 rejection receipts were checked. It is queued once to GPU after active588; current-host integration and interactive arc UI remain pending. Existing583 sketch0 and585 graph0 remain strict. [Usage, examples and actual limits](CAD-Manual-Profiles-and-Arcs#native-circlequarter-arc-editing-intent587).

### Assigned typed parameter lifecycle589

[589](https://github.com/barocss/barocss/issues/589) is ready/dispatched from immutable native587; **planned implementation, not an available API yet**. Additive `editSketchRectangleFeatureGraphParameters` will create/update/remove typed integer height parameters with optional original586 feature operations and583 sketch edits in one fully admitted candidate. Final1..8 parameters; removed references must all be repaired explicitly, including offsets and suppressed features. Existing IDs/slots remain; new IDs are fresh and append; no implicit cascade or same-transaction identity recycling. Actual585 dependency order/source/native geometry/report and unchanged graph0 Save/Open are required. Old update/feature APIs remain unchanged. CAD/cad-nurbs only; GPU588 remains limited to existing parameter-definition editing. A later GUI child is needed for parameter Add/Delete. [Frozen scope and actual runtime oracles](https://github.com/barocss/barocss/issues/589).

### Assigned visible feature workspace588

[588](https://github.com/barocss/barocss/issues/588) is ready/dispatched from integrated586. It will provide `/workspace.html#rectangle-features`: actual native feature list, existing shared height/profile edits, suppression, feature creation/deletion/input rebinding and native accepted-only Save/Open. Display must tessellate the actual585/555 original Surfaces, retain feature/body/face composite mesh ranges and original twelve edges per active body. One-to-four authored features remain separate bodies; all suppressed has an honest empty viewport. Draft Apply/Discard and atomic native/render adoption are required. This is planned, not implemented; no feature-tree GUI is claimed from native integration alone.
