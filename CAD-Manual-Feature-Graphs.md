# Native parametric feature graphs

Status: **prototype-integrated for the named specialized profiles**. [Parent #551](https://github.com/barocss/barocss/issues/551) remains open for general editable parametric parts. This manual uses current public source and historical exact Integration receipts; it does not claim a new test run or current whole-workspace certification.

## Choose the native profile

| Profile | Public APIs | Actual evidence and limits |
|---|---|---|
| XY rectangle graph v0 | `evaluateSketchRectangleFeatureGraph`, `updateSketchRectangleFeatureGraph`, `serializeSketchRectangleFeatureGraph`, `parseSketchRectangleFeatureGraph` | [#585](https://github.com/barocss/barocss/issues/585#issuecomment-6022251112), merge `f442e5ac3037bc2509ad7e14d4b187b9530a1351`. One to eight integer typed lengths and one to four original rectangle extrusions. |
| Rectangle parameter lifecycle | `editSketchRectangleFeatureGraphParameters` | [#589](https://github.com/barocss/barocss/issues/589#issuecomment-6023692233), merge `e4f01fa3731655efa153edbd7e35685283334b0f`. Explicit parameter upsert/remove and same-batch feature/reference repair. |
| XY circle graph v0 | `evaluateSketchCircleFeatureGraph`, `updateSketchCircleFeatureGraph`, `serializeSketchCircleFeatureGraph`, `parseSketchCircleFeatureGraph` | [#601](https://github.com/barocss/barocss/issues/601#issuecomment-6027969844), merge `eff0da29d9bf0c066a5433e28ffd08b936cb1724`. One to eight fractional typed lengths and one to four circle extrusion features. |
| Circle feature/height lifecycle | `editSketchCircleFeatureGraphFeatures`, `editSketchCircleFeatureGraphParameters` | [#603](https://github.com/barocss/barocss/issues/603#issuecomment-6028257788), merge `15b3ba64f570ab2d3725a7f82cb7a4fea556caa3`; [#604](https://github.com/barocss/barocss/issues/604#issuecomment-6028706281), merge `2b83a8c00240d4da78bf2c597b499a563d2fe576`. Atomic feature/parameter add/remove/rebind with explicit repair. |
| Driven circle graph v1 lifecycle | `editDrivenSketchCircleFeatureGraphParameters` | [#608](https://github.com/barocss/barocss/issues/608#issuecomment-6028945377), merge `56bc541ebb7f0eae1dfed01d78832ee57d616e61`. Joint radius/height parameter and feature repairs, using the existing driven graph evaluator. |

These are distinct authored formats, not interchangeable versions of the canonical direct-geometry document. The rectangle root is `barocss-sketch-rectangle-feature-graph` v0; circle root is `barocss-sketch-circle-feature-graph` v0; driven circle root is `barocss-driven-sketch-circle-feature-graph` v1. Units are mm and original sketch workplane is XY. Feature outputs use their actual native constructors and per-profile validity reports; a graph does not certify a general Solid.

## Evaluate, edit and persist

```js
import {
  evaluateSketchRectangleFeatureGraph,
  updateSketchRectangleFeatureGraph,
  serializeSketchRectangleFeatureGraph,
  parseSketchRectangleFeatureGraph,
} from '@barocss/cad';

// document is a complete admitted rectangle graph, such as the original demo.
const before = evaluateSketchRectangleFeatureGraph(document);
const after = updateSketchRectangleFeatureGraph(before.document, {
  parameterEdits: [{
    parameterId: 'baseHeight',
    definition: { kind: 'literal', valueMM: 9 },
  }],
});
const saved = serializeSketchRectangleFeatureGraph(after.document);
const reopenedIntent = parseSketchRectangleFeatureGraph(saved);
const rebuilt = evaluateSketchRectangleFeatureGraph(reopenedIntent);
```

The example refers to `baseHeight` in the actual rectangle demo. It is a usage snippet, not a newly executed test. Callers own complete admitted input documents and accepted results. Changes stage an independent candidate, resolve dependencies, then rebuild supported original geometry. On refusal, retain the prior accepted document/result. Keep rendering, selection, camera, pending UI edits and mesh caches separate.

Length definitions are literal values or one referenced parameter plus an offset. Forward references resolve in deterministic dependency order; authored order breaks ties among ready nodes. Missing references and cycles refuse. All definitions, including unused parameters and suppressed-feature dependencies, still validate. This is not a general expression language or geometric constraint solver.

Each feature keeps explicit feature/profile/output-body-or-shell/distance-parameter IDs. Existing upserts retain admitted stable identity and authored slot; new entities append. Removal does not rename survivors, cascade or silently retarget references. Referenced removals require explicit repairs in the same transaction. Removed starting identities remain reserved during that transaction. Native role IDs and intentional source/Model aliases follow each profile's actual rule; they do not establish general persistent topology naming after arbitrary operations.

Rectangle lengths are integer values within ±10000 mm, with valid positive construction dimensions. Circle height parameters can be fractional; active extrusion distance is 0.001..10000 mm and underlying native coefficients have their own limits. Final graph limits remain one to eight parameters and one to four features. Circle lifecycle working candidates can admit up to 16 parameters/eight features before the final limits are checked, allowing complete replacement in one transaction. A suppressed feature is authored state, not deletion; an invalid suppressed dependency is not ignored.

Serialize the **authored document**, not evaluation output. Native parsers/serializers preserve the declared schema and signed-zero rules; derived source, Models, topology bindings and reports are reconstructed. Plain JSON replacement or storing a display mesh does not prove native feature persistence. UI Undo/Redo, autosave, crash recovery, arbitrary operation history and cross-format migration need their own contracts.

## Existing runnable examples

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/sketch-rectangle-feature-graph-demo.mjs /tmp/barocss-rectangle-graph
node examples/cad-nurbs/sketch-circle-feature-graph-demo.mjs /tmp/barocss-circle-graph
```

Use Node 22 and existing repository dependencies. The linked exact receipts record the author/integration build and actual native demo/import evidence at those heads. This documentation update did not rerun demos, independent readers, packed/archive checks, broad units or the workspace/gallery. Example consumers and source-first development remain separate from eventual registry publication.

## General part graph remains open

General feature-to-feature geometry edges, arbitrary native support, mixed operations, selective regeneration, reorder rules, persistent topology naming and whole-document integration are open under #551/#533. The specialized graphs above must not be relabelled as that full engine.

[Native Boolean extrusion #888](CAD-Manual-Boolean-Regions#native-capped-extrusion) is now integrated geometry/topology along an arbitrary affine support normal; [#896](https://github.com/barocss/barocss/issues/896) separately prepares filled Shell preview. Neither is editable construction intent. [#903](https://github.com/barocss/barocss/issues/903) now tracks the planned native Boolean/extrusion intent graph. It owns original Plane/Line Face inputs, operation/length parameters and typed dependencies, composes actual #648/#881/#888, rejects failed candidates atomically and saves/cold-rebuilds intent. It does not serialize derived mesh/pcurve/report caches as editing authority. Exact schema/API/work limits and native parent are frozen by CAD before code; CAD chooses order and preserves #896. No root FIFO or implicit canonical-document widening follows.

[Capability map](3D-Capability-Issue-Map) · [CAD backlog](CAD-Feature-Backlog) · [Native Boolean functions](CAD-Manual-Boolean-Regions).
