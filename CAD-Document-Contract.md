# Canonical CAD document contract

## Current requirement coverage —845

Current845 navigation:713 source-qualified refs/revisions and explicit known-axis mapping is integrated;715 actual IGES capability/loss/native-ref sidecar is integrated. Neither establishes a general frame graph, persistent topology naming, full product feature/assembly document or native GLB/STEP roundtrip.714 current-only inspection/wrapping policy remains; no historical canonical migration layer. [Map](3D-Capability-Issue-Map) · [Backlog](CAD-Feature-Backlog) · [Actual consumer ledger](CAD-Consumer-Adoption-Ledger).

Requirements revision1, 2026-10-08; [#528](https://github.com/barocss/barocss/issues/528), [#699](https://github.com/barocss/barocss/issues/699). This page separates the actual first runtime profile from the full product requirements. The previous illustrative payload is preserved in [requirements history](CAD-Document-Contract-Requirements-History-2026-10-08). Model0, old project/scene files and native feature documents retain their own readers.

## Integrated native assembly domain — #863

[#863](https://github.com/barocss/barocss/issues/863#issuecomment-6066011878) is **prototype-integrated** at `46f3b6a4d559b7633b92d135c571baac52478ac2` for ASM-01/ASM-02 and the authored Save/Open subset of ASM-03. [Actual function usage/API/limits](CAD-Manual-Assemblies). Current document1 still requires empty placements and unique original body ownership; source-qualified refs do not imply an assembly hierarchy. Editor #643 and Viewer poses remain display/host placement contracts.

The actual assembly0 wire embeds unchanged canonical document1 parts; it is a separate authored assembly domain. Public evaluate/serialize/parse/update/validate and original-local/assembly-space point functions have20 exported names, actual build/source/file/compiled proof and24 refusal cases. The following planning boundaries preceded implementation and remain broader limits. There is one original native source authority. Do not silently admit new placement fields or introduce a historical migration layer. Current schema/API/examples may evolve together, with actual consumer dependencies tracked in Issues.

The implemented graph has up to32 distinct instances/depth16, exact native document/body/asset revisions and optional parent instance. Shared instances reuse the same original native body; equal geometry IDs in different assets remain qualified. Rigid local native-XYZ translation in mm and XYZ degrees use Rz*Ry*Rx; ancestor matrices compose parentWorld*local. Native coefficients/knots/weights/domains/source IDs stay unchanged. Original-local #713 queries and measurements stay separate from explicitly named instance-space results. Scale/reflection, mates, simulation and baked source edits are outside this first graph.

Source replacement, reparent/edit revisions, cycle/missing/stale/depth/getter/unsafe arithmetic refusal, whole-owned reconstruction and genuine Save/cold-Open must be specified and run in one source/current-document/compiled/file flow. A nested90-degree rotation with a child local-X translation provides an independently known composition witness. Source/instance/ancestor lineage must survive that flow. This does not certify topology, solid assembly, persistent B-Rep naming, external part lifecycle or global accuracy.

CAD #859 Surface area is also integrated; CAD chooses its next scope. Native assembly closure does not complete the broad assembly checklist. Integration alone adopts an immutable native range; GPU/Loader/Viewer assembly display needs separate consumer Issues and actual instance/source bindings. No new Work, external runtime, broad campaign or publication follows from this candidate.

## Current supported runtime profile — #712

[Integration receipt](https://github.com/barocss/barocss/issues/712#issuecomment-6056737881): `4864c16cc17c21919ff2d8d7f17b5386f9047672`, affected build plus actual document file/write/read/recompile/compiled JS/types flow passed. [Exact frozen profile](https://github.com/barocss/barocss/issues/712#issuecomment-6056402236).

Public operations are `createCadDocument`, `serializeCadDocument`, `parseCadDocument` and `validateCadDocumentResult`. The authored wire has exactly14 fields:

```text
schema: 'barocss-cad-document'
version: 1
profile: 'direct-geometry'
documentId, revision
units: { length: 'mm', angle: 'rad' }
nativeFrame: 'authored-xyz-no-axis-conversion'
assets, bodies
features: [], parameters: [], constraints: [], placements: [], derivedCaches: []
```

Assets have `{id,revision,role:'authored-native-source',sourceVersion:0,sourceFrame:'authored-xyz-no-axis-conversion',source}`. Bodies have `{id,name,kind:'direct-geometry-object',assetId,geometryId}` and reference an actual native Curve or Surface. Document/asset/body IDs and revision admission follow the frozen Issue. A body is not a certified solid. Same geometry IDs in different assets are legal; duplicate ownership of one asset/geometry pair is refused.

Original source TEXT is authoritative and retained exactly. The owned result `{document,compiledAssets,bodyBindings,report}` recompiles source through the real compiler; native Models and body bindings are derived and are not serialized authored wire fields. Nonempty feature/parameter/constraint/placement/cache arrays and unknown fields/profiles/frames refuse. Empty arrays do not establish those systems' support.

The profile admits1–4 assets/1–16 bodies, source at most262144 UTF-8 bytes per asset/1048576 aggregate, and document input/output at most2097152 bytes. It uses a bounded strict JSON parser with duplicate-member refusal and descriptor admission; getters, foreign/sparse/cyclic/unknown data and unsafe revisions refuse. Owned CPU data uses GC and no renderer resources.

Geometry sourceVersion0, native Model0 and file version1 are distinct. The frame is authored XYZ without conversion, not an implicit global Z-up or renderer Y-up tag. Old editor/project files and Loader source0 readers are unchanged. [Loader #740](https://github.com/barocss/barocss/issues/740) is a planned separate neutral document consumer. Renderer projection/adoption needs its own explicit frame, body identity and resource contract.

Use the public serializer or the actual #712 example to produce input for this profile. The old illustrative Z-up payload is historical design material and does not match this runtime wire.

## Scenario and data roles

A user creates a part, changes dimensions or native control coefficients, saves it, reopens it and continues editing with the same authored identities. A failure leaves the last accepted part and the original file intact. Exporting a picture/mesh cannot replace this document.

| Record/domain | Authoritative fields | Derived or transient fields |
|---|---|---|
| Document | Schema/profile/version, document ID/revision, units, coordinate frame, author metadata | Accepted runtime status, pending form edits, open panels |
| Direct geometry asset | Original sourceVersion/source, declared source frame and qualified original geometry IDs | Parsed cache, tessellation/line samples, validity observation cache |
| Body/part | Stable body ID/name and direct-asset or feature-result definition | Current display object/triangle allocation |
| Feature graph | Stable feature ID/kind, ordered dependencies, typed inputs/parameters, enabled/suppressed intent | Evaluated geometry, transient failure/render caches |
| Parameter | Stable ID, length/angle/scalar type, literal or bounded expression and declared units | Evaluation/dependency cache |
| Constraint/sketch | Authored geometry/constraint IDs, operands and driving dimensions | Solve result, residual and degrees-of-freedom observation |
| Placement/instance | Qualified native definition reference and explicit transform frame/order | Camera/Motion pose unless explicitly authored as a document property |
| Native topology reference | Document/body/geometry identity, revision/binding and original entity role | Nearest screen hit, mesh index or guessed correspondence |
| View/session | Selection, camera, display style and editing tool | May be saved separately; cannot change native source authority |

## CAN-02 / CAN-05: versioned authored envelope

[#712](https://github.com/barocss/barocss/issues/712) owns the first explicit document profile. Required domains are document identity/version/profile, native source assets, bodies, authored graph definitions, parameters/constraints and instance placements. These roles must not be merged with computed/display arrays.

The first admitted implementation may be a named direct-geometry profile with unused graph/constraint collections empty. That supported subset must be explicit; no feature/body/history support is implied by empty placeholder fields. The implementation Issue freezes the exact JSON field names, profile tag, count/byte/depth limits and public functions before code. The final commercial target is not limited to the first prototype cap.

The actual first runtime wire is the supported profile above. The wider feature/constraint/placement roles remain product requirements; [the original illustrative payload](CAD-Document-Contract-Requirements-History-2026-10-08) is retained as historical design only. Native numeric/source preservation is governed by the actual codec contract. Names and labels do not substitute for stable IDs.

Invalid examples: duplicate body IDs; a body referencing a missing asset/object; a feature result claiming a direct source role; unknown executable fields/profile; an unbounded cyclic expression/graph; computed buffers supplied as source validity. Refuse before adopting any document state.

## CAN-03 / CAN-04: units, frames and qualified references

[#713](https://github.com/barocss/barocss/issues/713) owns the missing common binding/conversion contract. Every reference identifies its document, body/asset, native geometry or topology role and revision. A source frame is explicit and separate from an instance/display frame. Length/scalar/angle and knot/weight semantics must not be inferred from similarly shaped arrays.

A frame conversion must state its input/output basis, handedness, units and exact transform order. Existing source0 Surface Y-up, part-face `(x,z,-y)`, Motion part XYZ and editor-native Z-up contracts remain distinct. Native coefficients/source are retained; a derived frame mapping is not a native geometry edit. A reflected Surface parameter or reversed Curve direction is not a physical axis rotation or face-sense certificate.

Unchanged authored IDs may remain stable through supported edits. Geometry/topology that is removed, split, replaced or ambiguously matched becomes stale unless a declared native operation supplies an explicit binding map. No nearest-point fallback or universal topological naming claim.

## CAN-06: current-format compatibility and explicit candidates

Latest direct CAD owner decision: this is early development. Current document schema/API/examples may evolve together. There is no obligation to implement historical canonical document readers or automatic version migrations. Geometry sourceVersion0 is a different language; it is not an older document version0.

[#714](https://github.com/barocss/barocss/issues/714#issuecomment-6057491150) is now integrated at `8161b222e21bb0fc47f92a60d39ba47ca45d35ff`. Its public inspection/candidate/owned-validator flow supports current document1 identity and explicitly caller-declared source0 wrapping into a new direct-geometry document. The affected build and actual rational Curve/Surface file/cold-read/recompile/compiled-type flow passed with13 bounded refusals. It reports retained native/source fields and serialization spelling/order changes separately, without replacing the original file in place.

Unknown versions/profiles, unsupported authored feature/cache/placement data and foreign editor formats refuse. The function name `migrateCadDocument` does not establish an automatic historical-version layer or editor-file conversion. Existing current readers keep their stated scopes until an explicit change is agreed. Supported profile evolution is stated in the corresponding Issue; no perpetual schema freeze is inferred from one prototype receipt.

## CAN-07: export capabilities and loss

[#715](https://github.com/barocss/barocss/issues/715) owns the common capability/report contract around actual writers. The report identifies target/profile/version, units, selected qualified native refs, output-role/source-ID mappings, preserved data, approximation policy and unsupported authoring/topology/history/constraint fields.

Original native source export, IGES geometry, researched STEP subsets, GLB display assets and images are different products. Optional embedded source in a display asset is untrusted reference metadata. Failed exports cannot mutate the document. Never silently downgrade topology or promote local error observations to manufacturing accuracy.

## Completion and boundaries

#712 has an integrated first direct-geometry subset; it does not complete the wider product domains. #713–#715 require their own actual receipts, selected independently after exact DTO/real dependencies are frozen. Their current acceptance is one affected build and one actual original source/file/reference/export flow with invalid/refusal cases. No general document service, new compiler, reader installation, broad archive/parity campaign or publication is part of this specification revision.

Current partial foundations: [#544](https://github.com/barocss/barocss/issues/544) native/source/export distinction, [#557](https://github.com/barocss/barocss/issues/557) bounded feature document, [#558](https://github.com/barocss/barocss/issues/558) solver, [#559](https://github.com/barocss/barocss/issues/559) dimensions, [#642](https://github.com/barocss/barocss/issues/642) example scene files, [#634](https://github.com/barocss/barocss/issues/634) bounded native reference design. These are partial capabilities; they do not finish CAN-02..07.
