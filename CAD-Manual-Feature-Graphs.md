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

[Native Boolean extrusion #888](CAD-Manual-Boolean-Regions#native-capped-extrusion) is now integrated geometry/topology along an arbitrary affine support normal; [#896](https://github.com/barocss/barocss/issues/896) separately prepares filled Shell preview. Neither is editable construction intent. [#903](https://github.com/barocss/barocss/issues/903) now tracks the planned native Boolean/extrusion intent graph. It owns original Plane/Line Face inputs, operation/length parameters and typed dependencies, composes actual #648/#881/#888, rejects failed candidates atomically and saves/cold-rebuilds intent. It does not serialize derived mesh/pcurve/report caches as editing authority. CAD froze the exact schema/API/work limits and immutable native parent in [claim6071624214](https://github.com/barocss/barocss/issues/903#issuecomment-6071624214). The dedicated Boolean/extrusion profile is now **prototype-integrated** at `558dfbf3286609684c2dde40b18361efa036bcca`, with [actual merged receipt6072171540](https://github.com/barocss/barocss/issues/903#issuecomment-6072171540). CAD chooses its order and preserves #896. No root FIFO or implicit canonical-document widening follows.

[Capability map](3D-Capability-Issue-Map) · [CAD backlog](CAD-Feature-Backlog) · [Native Boolean functions](CAD-Manual-Boolean-Regions).


## Frozen native Boolean/extrusion graph — #903

**Stage: prototype-integrated current contract.** [Author claim](https://github.com/barocss/barocss/issues/903#issuecomment-6071624214) fixes clean native parent `2b56381a428f32caa92490d1539d94b0b2cb43a9`. The nineteen public runtime/type names passed native and separate merged affected builds and actual compiled/source/file flows. The table below is the admitted current public profile. CAD owns implementation. No original producer campaign or broader verification was rerun for this manual.

| Responsibility | Public runtime |
|---|---|
| Build real native dependencies | `evaluateBooleanExtrusionFeatureGraph(document, options)` |
| Stage revision-checked edits | `updateBooleanExtrusionFeatureGraph(previousResult, edits)` |
| Save admitted authored intent | `serializeBooleanExtrusionFeatureGraph(document, options)` |
| Read authored intent with exact numeric/JSON rules | `parseBooleanExtrusionFeatureGraph(text, options)` |
| Rebuild and check complete owned result | `validateBooleanExtrusionFeatureGraph(result)` |
| Errors and bounded context | `BooleanExtrusionFeatureGraphError`, `BooleanExtrusionFeatureGraphDiagnosticCode` |

Twelve frozen public types are `BooleanExtrusionLengthDefinition`, `BooleanExtrusionLengthParameter`, `BooleanExtrusionFaceFeature`, `BooleanExtrusionBooleanFeature`, `BooleanExtrusionExtrusionFeature`, `BooleanExtrusionFeatureGraphV0`, `BooleanExtrusionFeatureGraphOptions`, `BooleanExtrusionFeatureGraphEdits`, `BooleanExtrusionFeatureGraphResolvedParameter`, `BooleanExtrusionFeatureGraphEvaluatedFeature`, `BooleanExtrusionFeatureGraphReport` and `BooleanExtrusionFeatureGraphResult`. Actual native and merged runtime/type evidence for these nineteen names is recorded in the #903 receipts.

### Authored data and dependencies

The dedicated format is `barocss-native-boolean-extrusion-feature-graph` v0. Document fields are `{format, version, id, revision, lengthUnit, sourceFrame, parameters, features}`. Units are mm; `sourceFrame` is `authored-xyz-no-axis-conversion`. Revision0–1,000,000,000 excludes negative zero. Logical IDs are admitted ASCII1–48, globally distinct from native entity IDs.

Exactly four authored feature nodes, in arbitrary authored order, retain two original affine Plane/native-Line Face inputs, one coplanar Boolean and one support-normal extrusion. Actual #648 Face, #881 Boolean and #888 extrusion builders remain the native authority. #896 preview is not an input to geometry or editing.

```mermaid
flowchart LR
  A[Original Plane and Line Face A] --> B[Native coplanar Boolean]
  C[Original Plane and Line Face B] --> B
  B --> D[Native normal extrusion]
  P[Typed mm length dependencies] --> D
  D --> E[Owned native result and qualified report]
```

All four nodes must be consumed. References are typed and complete: distinct Face operands → Boolean → extrusion. Missing, self, cyclic or foreign-kind references refuse before staging geometry. Deterministic evaluation chooses the first authored ready feature. Authored array order is preserved separately from dependency order.

Zero to eight length parameters use literal mm or a reference-plus-mm-offset definition. All literal/offset/resolved values, including unused definitions, are finite within ±10,000mm. Offset arithmetic that loses a nonzero offset refuses. Distance uses the same definitions, with native final range0.0001–10,000mm. Options `{maximumParameterResolutions, maximumFeatureEvaluations}` can lower fixed8/4 budgets; all declared parameters resolve, and a successful full evaluation makes four native feature builder calls. Native internal rebuild/compiler work is separately bounded and excluded from these new graph-call counts. Selective regeneration or performance improvement is not promised.

### Atomic edits and qualified identity

Edit fields are `{expectedRevision, revision, parameterEdits, faceEdits, booleanEdits, distanceEdits}`. They change existing definitions, original Face plane/loop coefficients, one admitted Boolean operation or extrusion distance definition in one copied candidate. Arrays are bounded8/2/1/1, each target appears once per kind and at least one edit is required. Expected revision must match the previous complete owned result; next revision is exactly previous+1.

Logical graph/parameter/feature/output-slot IDs, kinds, order, dependency references and native construction options remain stable. Face edits preserve original Plane, loop and ordered Curve IDs/count. Native IDs may legitimately repeat across operand contexts and are qualified by graph/revision/feature/output slot; they are not rewritten into global geometry aliases. Advancing revision makes prior revision-qualified output references stale even if a generated ordinal string repeats. No persistent arbitrary topology naming or external history registry is inferred.

The owned result has `{document, options, parameters, features, report}`. Feature rows contain actual complete native evaluations. A failure retains accepted intent/results/files. The author plans no node add/remove/suppression/reorder, mixed general operation graph or implicit lifecycle repairs in this card; these remain open parent #551 work.

### Files, copying and refusal limits

Save only admitted authored intent after actual native evaluation. Derived sources, geometry, pcurves, reports, meshes and caches do not become editing authority. Reuse the original exact numeric serializer and internal own-JSON reader, preserving signed zero and duplicate-decoded-key refusal; do not create a second parser or canonical document migration.

Authored-copy bounds are16,384 values/depth12/array64/record16/string128; owned-result bounds1,048,576 values/depth40/array8192/record64/source strings262,144. File limit1MiB. Descriptor-safe copies reject getters, hidden/symbol/sparse/foreign/cyclic/nonfinite data. Diagnostic codes cover INPUT, IDENTITY, PARAMETER, DEPENDENCY, REVISION, BUDGET, NATIVE, REPRESENTABILITY, JSON and OWNED with bounded path and parameter/feature context. Whole-owned validation reconstructs real native evaluations and compares exact numeric data with Object.is.

This format is separate from the canonical direct-geometry document and specialized XY graphs. Existing GPU/Loader/Viewer support is not widened by a frozen authored contract; actual downstream adoption requires its own Issue and receipt.

### Actual executable acceptance

```
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/boolean-extrusion-feature-graph-demo.mjs --source <output-directory> --boolean-directory <actual-881-saved-directory>
```

The author and Integration read four unchanged actual saved #881 original operand contexts for union/hole/disconnected/empty, preserving bytes/hashes. Deliberately out-of-order authored nodes must rebuild in valid dependency order. Actual edits included referenced height2→3mm, union→intersection material24→4 in native UV, and original incident-Line corner edit giving intersection4→4.75 in UV; these are executed native observations, with exact original operand bytes/source retained. UV area is dimensionless, distinct from world mm². Seven authored-only and seven owned files cold rebuilt; thirty refusals retained earlier data, and nineteen compiled names passed. Separate Integration reconciled the exact native delta once. No Solid/sewing/manufacturing/global-error or renderer certificate is claimed.


### Integrated native graph usage — #903

Immutable native `2b56381a428f32caa92490d1539d94b0b2cb43a9` → `a1c44d521b9c6883f33341ede9538b62ac550247` was reconciled once in four native commits to local `558dfbf3286609684c2dde40b18361efa036bcca`. The five-path binary patch matches SHA-256 `4b8d3bd228391c766f333b846ddabd5390e3315e010793293dff44733332afa6`. [Merged receipt](https://github.com/barocss/barocss/issues/903#issuecomment-6072171540) records first Node22 affected CAD build and actual file flow without repair; native build/source flow also passed on its first execution. Source graph121 inputs and nineteen public runtime/type names were checked; native built runtime122 JS files is a separate author observation.

```js
import {
  parseBooleanExtrusionFeatureGraph,
  updateBooleanExtrusionFeatureGraph,
  serializeBooleanExtrusionFeatureGraph,
  validateBooleanExtrusionFeatureGraph,
} from '@barocss/cad';

const options = {
  maximumParameterResolutions: 8,
  maximumFeatureEvaluations: 4,
};
// text is an actual authored #903 graph file from the demo.
// Parse returns a complete native result, not only the authored document.
const before = parseBooleanExtrusionFeatureGraph(text, options);
const after = updateBooleanExtrusionFeatureGraph(before, {
  expectedRevision: before.document.revision,
  revision: before.document.revision + 1,
  parameterEdits: [{
    parameterId: 'base_height',
    definition: { kind: 'literal', valueMM: 3 },
  }],
  faceEdits: [],
  booleanEdits: [],
  distanceEdits: [],
});
validateBooleanExtrusionFeatureGraph(after);
const saved = serializeBooleanExtrusionFeatureGraph(after.document, options);
const reopened = parseBooleanExtrusionFeatureGraph(saved, options);
```

`base_height` is an existing ID in the actual demo. The snippet illustrates the checked API; Planner did not run it again. Serialization retains authored native Plane/Line inputs and length/operation intent, never derived pcurve/mesh/GLB editing authority. Native parser and validator can rebuild the chain; callers must record actual work rather than assume every helper costs only four builder calls.

| Actual accepted state | Distance mm | Native material area in UV | Shells |
|---|---:|---:|---:|
| Cross union | 2 | 24 | 1 |
| Containment hole | 2 | 32 | 1 |
| Disconnected difference | 2 | 18 | 2 |
| Genuine empty | 2 | 0 | 0 |
| Referenced length edit | 3 | 24 | 1 |
| Union→intersection edit | 3 | 4 | 1 |
| Original incident-Line corner edit | 3 | 4.75 | 1 |

Seven authored and seven owned-result files saved/cold-rebuilt;37 genuine native Source0 files cold-compiled. Authored array `[extrusion,FaceB,Boolean,FaceA]` stayed unchanged while dependency evaluation used FaceB→FaceA→Boolean→extrusion. Thirty getter/budget/reference/cycle/revision/native/JSON/owned-output refusals preserved accepted artifacts. Qualified flat native bindings enumerate actual entities owned by each feature, excluding transitive contributors. The same `original_line_0` in two inputs remains two distinct Face-feature refs; contributor provenance routes to its original owning node instead of becoming a false global alias. Advancing revision invalidates old qualified refs, not a persistent topology/history certificate.

Merged evidence `/Users/user/.barocss-ai/v3/evidence-903-cad/integration/demo-output/summary.json`. Combined exact native/integrated availability was sent once to GPU and once to Loader. [Loader #914](https://github.com/barocss/barocss/issues/914) is a planned renderer-neutral authored reader; the real native dependency is ready, but no Loader graph support is inferred until its own acceptance. CAD's module-created [#915](https://github.com/barocss/barocss/issues/915#issuecomment-6072462999) is separately integrated parameter upsert/remove with explicit dependent-reference repair; it is a distinct public transaction API below. Full feature lifecycle/suppression/rebinding/selective regeneration/general operation graph/editor adoption/Solid/manufacturing remains open under #551/#503.


## Integrated parameter lifecycle — #915

**Prototype-integrated** at `548d0f6766cfb07bd13e9f56b9348dcc430a367c`, [merged receipt6072462999](https://github.com/barocss/barocss/issues/915#issuecomment-6072462999). Immutable native `a1c44d521b9c6883f33341ede9538b62ac550247` → `dc162723d313a708f649b9899b56482c34fc8a14` was reconciled once in three commits. All four final file object IDs match the native child; no product repair. Public names are `transactBooleanExtrusionFeatureGraphParameters`, `BooleanExtrusionParameterOperation` and `BooleanExtrusionParameterTransaction`.

```js
import { transactBooleanExtrusionFeatureGraphParameters } from '@barocss/cad';

// before is the actual revision0 cross-union result from the #903 demo/reader.
const after = transactBooleanExtrusionFeatureGraphParameters(before, {
  expectedRevision: before.document.revision,
  revision: before.document.revision + 1,
  parameterOperations: [
    { kind: 'upsert', parameter: { id: 'design_height', type: 'length',
      definition: { kind: 'literal', valueMM: 3 } } },
    { kind: 'remove', parameterId: 'height' },
    { kind: 'remove', parameterId: 'base_height' },
  ],
  distanceEdits: [{ featureId: 'extrusion_feature',
    definition: { kind: 'offset', parameterId: 'design_height', offsetMM: 0 } }],
});
```

The exact four-field transaction keeps current graph0 and returns the existing complete native graph result. Existing parameters upsert in their author slot; new parameters append in declared operation order. Removal targets starting parameters; each target appears once. Required1–16 operations and optional0–1 explicit distance repair stage one independent authored candidate. No hidden replacement height or cascading deletion occurs. Every final dependency, even unused definitions, resolves through the original parser/resolver. Current revisions, finite mm bounds, native distance bounds and caller options remain unchanged.

Starting graph/parameter/feature/output-slot/native identities remain reserved **within the transaction**, even after an item is removed. New names cannot recycle a reserved identity in that transaction. There are no persisted tombstones or cross-transaction history guarantees. Original feature order/kinds/references/native geometry/options/output slots stay intact; only revision, parameter definitions/table and explicit distance definition change. One complete previous-owned validation and one final public evaluation are separate rebuilds. No geometry rebuild per intermediate operation or selective-computation claim.

A working parameter table can contain up to16 entries, while the final graph stays0–8 and obeys the previous caller budget. Actual working9→final8 passed; final9 refused. The real seven snapshots were: original height2/three parameters; replacement height3/two; new dependency height4/three; repaired removed dependency height5/two; literal height2/zero; height2/eight unused; temporary9/final8 at height2. Twenty-five malformed/getter/identity/reference/revision/budget/native/owned failures retained earlier data and files. Native first build/flow and separate merged Node22 first build/source-file flow passed. Source graph122 inputs, native built runtime123JS and three new public names are distinct observations. Seven authored/seven owned files cold-rebuilt and48 native Source0 files cold-compiled.

```
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/boolean-extrusion-parameter-lifecycle-demo.mjs --source <output-directory> --graph-directory <actual-903-saved-directory>
```

Merged evidence `/Users/user/.barocss-ai/v3/evidence-915-cad/integration/demo-output/summary.json`. The snippet documents authentic demo names and the checked API; Planner did not rerun it. Whole graph0 input/Boolean/extrusion/native sources remain authority. Combined exact native/integrated availability went once to GPU and once to Loader. Actual consumer/editor adoption of these lifecycle-produced files remains separately unproven. Feature/node lifecycle, suppression, general rebinding, persistent topology/history, canonical feature/cache ownership, renderer and Solid/manufacturing support stay open under #551/#503.


## Integrated feature replacement and dependency repair — #922

**Prototype-integrated** at `6aa310a97e22d80a8092f5968114988bedd2c604`, [merged receipt6073675541](https://github.com/barocss/barocss/issues/922#issuecomment-6073675541). Immutable native `dc162723d313a708f649b9899b56482c34fc8a14` → `d9d0171d758d51db9a7322526a4fc96b8eaaafaa` was reconciled once in three commits; four final file objects match the native child, no repair. Public names are `transactBooleanExtrusionFeatureGraphFeatures`, `BooleanExtrusionFeatureOperation` and `BooleanExtrusionFeatureTransaction`.

The exact transaction `{expectedRevision, revision, featureOperations}` stages explicit `upsert` of a complete admitted existing/new feature or `remove` of a starting feature ID. Downstream input/Boolean/extrusion references must be repaired explicitly in the same candidate. Starting logical/native identities and slots remain reserved. New logical feature/output-slot identities are fresh; original native A/B Curve names remain qualified by their feature context, never rewritten into a false global namespace.

A working table can contain eight features, but the final current graph stays **exactly two Face inputs, one Boolean and one extrusion**, with its typed dependencies consumed and original parser/resolver/parameter lifecycle/native builders/serde unchanged. A complete eight-operation replacement worked at working8/final4; malformed final3/5 and working9 refused. Full previous-owned validation and final evaluator calls are separate work; no per-intermediate geometry commit or implicit cascade. This replaces the supported native chain, not an arbitrary multi-operation feature DAG, suppression, reordering, tombstone/history or persistent topology system.

Actual saved915/source/file flow passed first affected native and separate merged Node22 builds/runs. Six authored/owned snapshots and31refusals retain earlier data;38 Source0 files cold-compiled. Source graph123 inputs, native built runtime124JS and three new names are separate observations. Real native UV material24→4→4.75 and extrusion3→4mm changed; identity-only replacements retained native output. UV area is dimensionless, not world mm². Original geometry/source IDs and failed candidate files remain intact.

```
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/boolean-extrusion-feature-lifecycle-demo.mjs --source <output-directory> --graph-directory <actual-915-saved-directory>
```

Merged evidence `/Users/user/.barocss-ai/v3/evidence-922-cad/integration/demo-output/summary.json`. Exact native/integrated availability went once to GPU and once to Loader. [Loader924](https://github.com/barocss/barocss/issues/924) exercises915parameter files only, not this new node output. Loader independently proposed a dedicated actual922graph→native extrusion→896preview→905Three bridge and must freeze/execute that consumer before claiming support. Full general part graph, canonical feature/cache, renderer/editor and manufacturing targets remain open under551/503. Planner did not run a new product campaign for this manual.


## Frozen shared-region multiple-output continuation — #927

**Prototype-integrated** at `72f6e62a0990d134c94bde32d8329a17a923870c`, [merged receipt6074064937](https://github.com/barocss/barocss/issues/927#issuecomment-6074064937). [Actual927receipt](https://github.com/barocss/barocss/issues/927#issuecomment-6073969307) records clean `d9d0171d758d51db9a7322526a4fc96b8eaaafaa` → `3b8f7d4fadf62a884db9810f7065e7c02bc6ebcb`, first affected build/real six-state flow,23refusals/69coldSource0files/current arrays. [CAD927](https://github.com/barocss/barocss/issues/927) extends current authored graph0 to two Face inputs, one shared Boolean and one through four independently defined normal extrusions, total4–7 features. Same authored eight fields/node kinds/JSON/public function names; callers explicitly choose feature budget up to7. Every distance is resolved before native construction, and each complete derived sibling role pool must be disjoint. Shared Boolean material/source stays shared; overlapping extrusion geometry remains separate native outputs, not union/assembly/Solid.

The current **derived report** contract changes when this provider is actually available:

| Report field | Planned current contract |
|---|---|
| `distance` | Removed; `distances[]` in actual extrusion evaluation order, each `{featureId,definition,valueMM,dependencyIds}` |
| `summary.extrusionFeatureId`, `summary.shellIds`, `summary.distanceMM` | Removed; `summary.extrusions[]`, each `{featureId,outputSlotId,empty,shellIds,distanceMM}` |
| Shared Boolean summary | `{booleanFeatureId,empty,componentCount,holeCount,materialAreaUV,extrusions}` |
| Explicit constructor work |2Face +1Boolean +E extrusion =3+E; E distance evaluations. Internal validation work remains separate. |

No first-output alias or historical owned-cache migration is planned. Old authored single-output files remain valid and cold-rebuild current reports; old derived owned-cache equality must not be assumed. Existing stable/parameter updates admit up to4distinct distance targets. Existing feature lifecycle keeps working8 and delegates final4–7 admission to the current evaluator; this does not permit14operation full-seven-node replacement or arbitrary mixed feature graphs.

[Loader928](https://github.com/barocss/barocss/issues/928) is a separate module-created consumer task, dependent on real927and926availability. It owns current-array adaptations in existing914/924examples and actual qualified per-leaf selection/mesh/Three proof. Current source still asserts old summary fields in the914verifier; no consumer compatibility is assumed from the declaration alone. Do not change product examples against hypothetical exports, add a legacy alias, reinterpret a derived mesh as intent, or substitute old fixtures for actual multi-output proof. Separate merged Node22 build/current six-state authored/source flow passed with23refusals and current-array declarations;928consumer adaptation remains active with exact clean parent72f6e62a. Source/compiled/consumer stages are recorded from their own receipts; Planner's notes are coordination, not a root order.


## Complete-source NURBS Loft feature — #1316 native complete

[Native receipt](https://github.com/barocss/barocss/issues/1316#issuecomment-6098195675) records clean `ded1ef68 → 2890765a`, two commits/four frozen CAD paths. Initialf31 build0/flow1 was a demo field-sort assertion;16 partial outputs/360 emitted files/logs remain intact. Demo-only repair leaves kernel/source providers unchanged. Final build and same new source/API/file/cold/owned/public flow retry1 pass.

Three real1134 whole-source Curve edit nodes feed actual1139 independent-weight piecewise rational Loft. Eleven current Graph cases/eight selective updates/68 refusals/getters0 pass. Degree5/six-pole lifecycle0..5 uses actual writer/Loft counts1/1,0/0suppression,1/0while suppressed,0/1resume,0/0semantic no-op; complete unaffected native receipts remain bit-identical. Chains recompute exact downstream closure; qualified namespaces admit duplicate unused original object/Model names but reject duplicate used section IDs. Whole original/comment/Unicode/CRLF/signed-zero/sibling data remain separate from the new derived Model4.

Deterministic Graph reports retained receipts. Separately validated update transactions retain nonrecursive prior authored document and actual affected/reused/direct calls. Nine active Loft witnesses have135point slots/27 actual V4 C0 D1 refusals. Authored-only cold codec/full Graph+update owned/public8runtime+8types pass. Largest Graph52962/update56892/authored4707 UTF8; actual UTF16 also fits frozen2MiB/1MiB.146 final files/179 sourceinputs/360 hashes and runtime copies retained. [Full frozen contract](CAD-NURBS-Source-Loft-Feature-Graph).

Native handoff sent once; adoption/current-root1254/674consumer/UI/file checks remain separate. G1/G2/smoothLoft/topology/Solid/global numeric/manufacturing/editor/publication remain open. Independent next work is a common-map translated-strip interval Boolean before-code draft, not yet implementation. All129 requirements/eight stages remain.


## Exact local adoption — #1316

Integration adopted native `ded1ef68b9877de2b487721bc7228e37daed2865 → 2890765ad18b871f9aa69a3f6106ac6e2617bb91` once at local develop `7b4341ea6cc9d7959121dcd42bff99102141f9f1`. New leaf/demo blobs exactly match native; current index/README retain the exact1316 additions and existing1319/Body/base/end groups. Status: **merged; integration validation pending**. This receipt verifies local Git/source only. Initial demo failure and final qualified native source/update/cold/public flow remain preserved. Current-root Node22/consumer/editor/display/file checks remain pending#1254/#674 and do not gate independent author work.

The own independent-weight piecewise Loft feature and affected-only lifecycle are available from actual merged code. G1/G2/smoothLoft/topology/Solid/global numeric/manufacturing/publication remain open. Next native scope is a restricted common-source-map Y-interval Body Boolean; its contract is being corrected for source-qualified producer-fixed model names before Issue/code freeze. No new Boolean implementation pass is claimed.


## #1442 native completion: persisted width and extrusion dependencies

#1442 native implementation complete; local integration pending

Immutable parent `3505af21fa1e563e1aec848b4452432baf4cf0f2` → FIRST `08668542dd9cf3a6861adbb291b95ff04f356308` → demo-only repair/final `fe946c36d33afcfdd9ef595cbd879b8d004f48a6`. Clean branch `codex/cad2-source-line-width-extrusion-graph` in `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four owned paths; source leaf, demo, additive index and README. 8 runtime +8 type public names.

FIRST affected build0/flow1 is preserved: the owned-update baseline width tamper was overwritten by its same width setter and described a coherent alternate transaction. The one-line demo repair tampers retained height instead. Product source/API/schema/providers/caps were unchanged. SAME affected build + ONE real flow at retry1 both exited0. All196 FIRST partial outputs/full logs/runtime remain immutable. [First checkpoint](https://github.com/barocss/barocss/issues/1442#issuecomment-6105355921).

Actual mixed Source0 Line feeds full1417 width Face, and its FULL `.face` feeds full1433 positive-Z extrusion. Lifecycle `rev0w5h10/rev1w8/rev2h12/rev3suppress/rev4resume-save-fresh-parse/rev5w6/rev6semantic-noop` passed; current results equal cold authored construction at every state. Height-only changed phase0width/1extrusion, width change1/1, suppression0/0, resume0/1, semantic no-op0/0 with revision+1. Prior owned-state cold validation is separately counted; no zero-total-width claim. Original complete source/comments/signed values/siblings/qualified identities/full child Models and proofs are retained. Every active Shell carries8V12E6F8links24arcs and12 full boundary pairs; direct child delegations7width+18extrusion remain distinct from inherited Shell child work.

Actual PUBLIC authored graph save/hash/fresh parse reconstructs the full native result. Explicit top9/sorted nested keys, compact signed-zero JSON+newline and reopened serializer idempotence were checked without a cloned writer/parser. A fresh parsed graph accepts the second width edit. Full current/update validators, owned copies, source/file retention, stale refusal and active/suppressed genuine sibling collision preflight pass. 61 refusals, 19 non-noop OWNED controls, getterCalls0. Raw Unicode/duplicate-key/unsupported-version/raw2MiB refusal and actual inherited affine FACE failure preserve diagnostics/causes.

197 actual CAD source inputs, no virtual bridge; 199 saved output files; 396 emitted runtime/declaration files, 392 inherited runtime files unchanged and all10 source providers unchanged. Actual output manifest and full native handoff: `/Users/user/.barocss-ai/v3/evidence-line-width-extrusion-graph-cad2`. Valid current8MiB/update16MiB aggregate-overflow witnesses remain explicitly untested; caps are refusal boundaries, not all-parent-fit guarantees. Old child Source262144/Model16/native limits stay unchanged.

This is a fixed authored two-feature graph and closed abstract Shell. Solid/embedding/certified-volume remain false. General feature graphs/persistent topology naming, Source2 function/formula lowering, Editor/Loader/Viewer/history/UI/current-root/release acceptance remain separate. Parent533/551/503 stays open. Ready for sole Integration exact serial TWO-commit adoption, no old feature campaign replay or product publication.

[Native completion receipt](https://github.com/barocss/barocss/issues/1442#issuecomment-6105371051). Native notices to Integration and Planner were tool-accepted; recipient read and actual adoption remain distinct.


## #1442 local adoption independently verified

#1442 local adoption independently verified

Actual Integration acknowledgement identifies local develop `705ea16d17d23492900b92b3ff1e19e07125ef01`, native `3505af21fa1e563e1aec848b4452432baf4cf0f2` → `fe946c36d33afcfdd9ef595cbd879b8d004f48a6`. Fixed local Git confirms two complete new-file byte matches, exact additive index/README suffixes and all10 unchanged inherited providers. All14 checks pass in `/Users/user/.barocss-ai/v3/evidence-line-width-extrusion-graph-cad2/adoption.json`. No native execution was repeated.

FIRST build0/flow1 and all196 partial files remain preserved; demo-only one-line retained-height refusal witness repair passed SAME retry1 build0/ONEflow0. Complete authored lifecycle, actual public canonical save/fresh parse/re-edit, selective work versus prior validation counts,61refusals/19non-noop OWNED/getter0,199outputs/197actualCADinputs/no bridge/396runtime/392unchanged and all full native receipts remain qualified. [Native receipt](https://github.com/barocss/barocss/issues/1442#issuecomment-6105371051).

The fixed native Line-width Face/extrusion graph scope is complete and adopted. Abstract Shell only: Solid/embedding/certified-volume remain false. General feature graphs/persistent naming, whole Editor/Loader/Viewer/history/current-root/release acceptance and Source3 language are separate. Parents533/551/503 stay open; existing1453 is the next independently frozen pure quantity-function scope. Both native and verified-adoption notices were tool-accepted by Integration/Planner, with actual Integration ack now received.
