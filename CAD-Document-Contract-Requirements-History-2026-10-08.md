# CAD document requirements history — 2026-10-08

This preserves the original requirements revision1 and its illustrative payload. It was a design example, not an accepted runtime file. The current [document contract](CAD-Document-Contract) identifies the actual supported direct-geometry profile and remaining planned requirements.

---

# Canonical CAD document contract

Requirements revision1, 2026-10-08; [#528](https://github.com/barocss/barocss/issues/528), [#699](https://github.com/barocss/barocss/issues/699). This is the product document design and acceptance contract. It is not an already accepted runtime envelope. Current Model0, example project/scene files and native feature documents remain governed by their existing readers.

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

Illustrative requirements payload, not an existing file-reader input:

```json
{
  "schema": "barocss-cad-document",
  "version": 1,
  "profile": "direct-geometry",
  "documentId": "part-a",
  "revision": 0,
  "units": {"length": "mm", "angle": "rad"},
  "nativeFrame": "right-handed-z-up",
  "assets": [{"id": "asset-a", "sourceVersion": 0, "source": "original source text", "sourceFrame": "right-handed-z-up"}],
  "bodies": [{"id": "body-a", "assetId": "asset-a", "geometryId": "patch-a"}],
  "features": [], "parameters": [], "constraints": [], "placements": []
}
```

The profile/frame names and wire version above require locking in #712; they do not retag old Y-up PreviewPacket0 or add source statements. Source and native Model versions remain separate. Preserve literal source and authored numeric bits where a codec promises that fidelity. Names and labels never substitute for stable IDs.

Invalid examples: duplicate body IDs; a body referencing a missing asset/object; a feature result claiming a direct source role; unknown executable fields/profile; an unbounded cyclic expression/graph; computed buffers supplied as source validity. Refuse before adopting any document state.

## CAN-03 / CAN-04: units, frames and qualified references

[#713](https://github.com/barocss/barocss/issues/713) owns the missing common binding/conversion contract. Every reference identifies its document, body/asset, native geometry or topology role and revision. A source frame is explicit and separate from an instance/display frame. Length/scalar/angle and knot/weight semantics must not be inferred from similarly shaped arrays.

A frame conversion must state its input/output basis, handedness, units and exact transform order. Existing source0 Surface Y-up, part-face `(x,z,-y)`, Motion part XYZ and editor-native Z-up contracts remain distinct. Native coefficients/source are retained; a derived frame mapping is not a native geometry edit. A reflected Surface parameter or reversed Curve direction is not a physical axis rotation or face-sense certificate.

Unchanged authored IDs may remain stable through supported edits. Geometry/topology that is removed, split, replaced or ambiguously matched becomes stale unless a declared native operation supplies an explicit binding map. No nearest-point fallback or universal topological naming claim.

## CAN-06: compatibility and migration

[#714](https://github.com/barocss/barocss/issues/714) owns the file/schema/profile matrix and candidate migration report. A conversion lists preserved, changed and unsupported fields/IDs/units/source. Never migrate in place or relabel a newer incompatible record as an older profile. Validate/recompile the complete candidate before replacement; retain original bytes and prior accepted state on failure.

Unknown future versions/profiles and unsupported lossy feature/constraint data refuse. Current `.barocad.json` projects, editor scene1, native source0/1/2 and Motion/Canvas assets keep their own readers. A new product document is not automatically accepted by any of them.

## CAN-07: export capabilities and loss

[#715](https://github.com/barocss/barocss/issues/715) owns the common capability/report contract around actual writers. The report identifies target/profile/version, units, selected qualified native refs, output-role/source-ID mappings, preserved data, approximation policy and unsupported authoring/topology/history/constraint fields.

Original native source export, IGES geometry, researched STEP subsets, GLB display assets and images are different products. Optional embedded source in a display asset is untrusted reference metadata. Failed exports cannot mutate the document. Never silently downgrade topology or promote local error observations to manufacturing accuracy.

## Completion and boundaries

Each of #712–#715 is a planned bounded card, selected independently after its exact DTO/real dependencies are frozen. Their current acceptance is one affected build and one actual original source/file/reference/export flow with invalid/refusal cases. No general document service, new compiler, reader installation, broad archive/parity campaign or publication is part of this specification revision.

Current partial foundations: [#544](https://github.com/barocss/barocss/issues/544) native/source/export distinction, [#557](https://github.com/barocss/barocss/issues/557) bounded feature document, [#558](https://github.com/barocss/barocss/issues/558) solver, [#559](https://github.com/barocss/barocss/issues/559) dimensions, [#642](https://github.com/barocss/barocss/issues/642) example scene files, [#634](https://github.com/barocss/barocss/issues/634) bounded native reference design. These are partial capabilities; they do not finish CAN-02..07.
