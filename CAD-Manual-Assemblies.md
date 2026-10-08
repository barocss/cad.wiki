# Native CAD assembly functions

Status: **prototype-integrated**, [#863 merged-head receipt](https://github.com/barocss/barocss/issues/863#issuecomment-6066011878), local `46f3b6a4d559b7633b92d135c571baac52478ac2`. Exact native aggregate `8b54999c6c2fd15b156552d86ae02d20e577bb9f` → `d947fb3c7a903c26e352ac74140272d1e6e0fb4a` contains four commits. Actual affected build and source/canonical/assembly/file/compiled flow passed;20 public names and internal-helper exclusion were checked. [Loader #872](https://github.com/barocss/barocss/issues/872#issuecomment-6066386798) is separately integrated at `1bff50aafada9b0e51291f89206069fcec880b6b` with actual Three package-subpath/file/WebGL2 proof. [GPU #874](https://github.com/barocss/barocss/issues/874#issuecomment-6066248585) remains preserved WIP: required browser verification was denied by the administrative policy check, so GPU adoption is not complete. Viewer adoption and full validation/publication remain separate.

## Purpose and authored format

`CadAssemblyV0` is a genuine assembly domain, schema `barocss-cad-assembly`, version0. It embeds accepted `CadDocumentV1[]` in `parts`, with authored `instances`. It does not widen direct-document placements, duplicate native-body ownership or alter source0 geometry. Shared instances use complete qualified document/body/asset/geometry refs. Equal geometry IDs across different assets stay distinct. Logical instance IDs are not topological names.

The wire has exactly schema/version/assemblyId/revision/lengthUnit/rotationUnit/frame/parts/instances. Units are `mm`, `deg`, `assembly-space-xyz`; embedded canonical angles remain `rad`. Each instance has id/parentId/reference/placement; placement contains translationMM and rotationDegreesXYZ. A root uses parentId:null. Author order and signed authored values are retained; a parent may follow its child in the array.

## Public functions

| Function | Result and use |
|---|---|
| evaluateCadAssembly(wire) | Resolves original parts/refs and computes owned evaluated hierarchy/matrices/report. |
| validateCadAssemblyResult(result) | Reconstructs and compares all owned native/graph/matrix/report fields. |
| serializeCadAssembly(wire) | Validates and serializes authored wire with signed numeric state retained. |
| parseCadAssembly(text) | Strictly reads current assembly0 and returns an evaluated result; rejects duplicate decoded JSON keys. |
| updateCadAssembly(result, edits) | Requires exact expectedRevision and new revision previous+1; changes existing pose/parent fields atomically. |
| queryCadAssemblyInstancePoint(result, query) | Pins assembly revision/instance/complete native ref and original parameter; returns original-local and assembly-space mm points plus lineage. |
| validateCadAssemblyInstancePoint(result, pointResult) | Rebuilds the actual native query/placement and compares the whole owned result. |

`CadAssemblyError`/`CadAssemblyDiagnosticCode` provide typed refusals. Eight core types and three point-query types are exported. Internal JSON/snapshot/equality/matrix helpers remain outside the public barrel.

## Consumer usage

In a consumer with a declared `@barocss/cad` dependency, read a saved assembly0 file and query an original Curve parameter. This usage snippet was not a separate new test; the actual demo/compiled checkpoint below is the execution evidence.

```js
import { readFileSync } from 'node:fs';
import {
  parseCadAssembly, validateCadAssemblyResult,
  resolveCadGeometryReference, curveDomain,
  queryCadAssemblyInstancePoint, validateCadAssemblyInstancePoint,
  updateCadAssembly, serializeCadAssembly,
} from '@barocss/cad';

const result = parseCadAssembly(readFileSync(process.argv[2], 'utf8'));
validateCadAssemblyResult(result);
const instance = result.instances.find(x => x.reference.geometryKind === 'curve');
if (!instance) throw new Error('This example requires a Curve instance');
const part = result.documents.find(x => x.document.documentId === instance.reference.documentId);
if (!part) throw new Error('Referenced part is missing');
const native = resolveCadGeometryReference(part, instance.reference);
if (native.geometry.kind !== 'curve') throw new Error('Curve required');
const [lo, hi] = curveDomain(native.geometry);
const point = queryCadAssemblyInstancePoint(result, {
  assemblyId: result.assembly.assemblyId,
  assemblyRevision: result.assembly.revision,
  instanceId: instance.instanceId,
  reference: instance.reference,
  query: { kind: 'curve', parameter: lo + (hi - lo) / 2 },
});
validateCadAssemblyInstancePoint(result, point);
console.log(point.originalLocalPointMM, point.assemblyPointMM);

const edited = updateCadAssembly(result, {
  expectedRevision: result.assembly.revision,
  revision: result.assembly.revision + 1,
  instanceEdits: [{ instanceId: instance.instanceId, translationMM: [10, 0, 0] }],
});
const authoredFile = serializeCadAssembly(edited.assembly);
```

Pose/reparent patches do not add/delete instances, replace sources/refs or cascade descendants. Even a deliberate no-op advances the revision, invalidating old revision-bound point results. Keep previous accepted files/results on refusal.

## Matrix and source authority

Matrices are fixed16-number **row-major**, applied to column vectors. Local rotation is **Rz*Ry*Rx**; world composition is **parentWorld*local**, never Euler-angle addition. `ancestors` lists root→parent; point lineage includes the selected instance too. The actual nonunit Curve local point[1,0,0] becomes assembly[10,4,0] under parent Z90/translation10 and child local X3. Parent translation20 changes it to[20,4,0]; reparenting to the shared root changes it to[-1,0,0]. Three-axis and Surface witnesses were also actually checked.

Original #713 point/units, #857 length, #859 area and #715 exports remain unposed. Instance placement does not bake, rename or resample geometry. Target matrix storage/basis/unit mapping, rendering capacity, instance labels/picking and shared resource disposal require their own consumer contract; native32-instance admission does not widen GPU's four-entry profile.

Refs bind declared document/asset revisions and embedded snapshots, not content hashes or hidden history. Source authors must advance revisions when changing native source. Fresh evaluation cannot infer a deliberately changed source with unchanged declared revision. External parts/registry/hash pinning are not implemented.

## Actual limits and refusal

1..4 embedded current parts,0..32 instances, depth16, authored IDs1..48, revisions0..2147483647. Local translation components±10000mm, XYZ degrees±360; world translations±1000000mm and point components±10000000mm. File budget16MiB; copied own data has bounded values/depth/arrays/fields. Nonzero arithmetic underflow/nonfinite composition refuses. The rotation-block allowance is an admission check, not a global numerical rigidity certificate.

Actual24 refusals include cycles/self/missing parents, duplicate IDs, stale/foreign refs/point/update, depth17, unsafe placement/underflow, getters with zero invocation, duplicate escaped JSON keys, owned world/point/lineage tampering and unchanged canonical placement/body-ownership boundaries. Geometry/source/prior graph is retained. No scale/reflection, mates/DOF, external refresh, solid/manifold/topological naming, mass/volume, global numerical/manufacturing/performance certificate.

## Actual executable checkpoint

With Node22 and existing workspace dependencies:

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/cad-assembly-demo.mjs --source /tmp/barocss-assembly-demo
```

The recorded merged flow used111 current CAD source inputs, separately checked compiled JS/declarations and saved/cold-reopened23 files: original source/canonical part, four assembly/evaluated revisions and eight point results. Six instances/three bodies/two assets, shared parts, parent edits/reparenting/no-op and24 refusals passed. These are local supported-flow observations; broader validation stays in #538/#541 and actual consumer Issues.

[Document contract](CAD-Document-Contract) · [CAD manual](CAD-Manual) · [Adoption ledger](CAD-Consumer-Adoption-Ledger) · [Capability map](3D-Capability-Issue-Map).

## Planned member authoring

[#876](https://github.com/barocss/barocss/issues/876#issuecomment-6066865596) is native-implemented at `8f533898a35f608d8e449f37520dbb4613b228e7`; serial Integration is pending. Public `transactCadAssemblyMembers` and `validateCadAssemblyMemberTransaction` plus transaction/report/result types support explicit adds/removes/survivor reparenting, unchanged parts and survivor order, caller-ordered additions and exact revision+1. The old pose-only API remains unchanged. Current pose-only update remains unchanged. The new contract must freeze explicit surviving-child/reparent/subtree removal and ordering/ref/revision semantics before code; it cannot silently delete or alter native parts. The native build first failed TS2552 report shorthand at725c3c1f; a syntax-only binding repair preserved that evidence, then build retry and first source/file/compiled flow passed seven accepted transactions and24 refusals. Native32 members do not prove renderer capacity; no integrated/member-edit host adoption is claimed yet.
