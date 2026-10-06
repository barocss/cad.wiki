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

## Assigned native multi-feature child585

[585](https://github.com/barocss/barocss/issues/585) freezes a distinct native graph format: embedded actual583 XY sketch,1..8 typed length literal/offset parameters with stable topological dependency order,1..4 original555 rectangle extrusion features and separate body identities. Shared height edits and actual sketch numeric changes rebuild all active outputs in one candidate; suppression retains references, missing/cyclic/deleted/unsupported inputs reject before publication. Native file stores intent only. CAD owns this isolated native child froma6705795; final GPU integration waits583. This first551/534 foundation is assigned/dispatched, not an implemented generic feature graph, Boolean union, UI tree or assembly. Broader validation remains deferred.
