---
work_id: issue-2097
artifact_type: source-contract-plan
status: blocked
owner_role: BaroCSS Planner
source_request: https://github.com/barocss/barocss/issues/2097
last_updated: 2026-10-17
---

# CAD → Rendering connection: current supported boundary

**Implemented in bounded native profiles; full M1 remains incomplete.** [Product roadmap](https://github.com/barocss/barocss/wiki/Rendering-Studio-Roadmap) · [Issue/Wiki index](https://github.com/barocss/barocss/wiki/Rendering-Studio-Backlog-Index) · [Source Issue #2097](https://github.com/barocss/barocss/issues/2097).

| Profile | Current native support | Remaining gate |
|---|---|---|
| cad-part-v1 | Public Part evaluation/tessellation, numeric rectangle/polygon straight extrudes, stable feature/output identity; two-Part v2 files qualified by #2106 | Wider feature families and capacity require new profiles. |
| studio-schema1-linear-v1 | Independent bounded numeric adapter, no CAD app helper copy; source retained | Producer approval/persistent node IDs; changed sources cannot claim stable identity across insertion/reorder. |
| native-surface-document-v1 | Actual CadDocumentV1/file version1,1..4 direct Surface bodies, original native bindings/U/V retained; explicit authored Y-up assertion | Wider topology/assemblies/body profiles require separate qualification. Embedded source language version0 is not document version0. |

Part/Studio mm Z-up maps once to metres Y-up as `(x,z,-y)*.001`; normals rotate once, CCW stays. Native authored mm Y-up scales once by.001. Exact support/budgets and native/browser results are in #2097/#2098 and app README. Both source routes remain separate; GLB/display meshes do not acquire CAD authority.

The first import/edit/file/refresh leaf and equal-name two-asset identity increment exist locally. CAD producer approval, wider mixed profiles, #2107 GPU failure cleanup and Integration adoption remain open. These blockers do not stop independent scene/material/light/camera/output work over already admitted Part data. CAD Studio and engine paths remain with their owners. No source-owner chat is messaged automatically.

New light authoring #2113 uses the existing Part profile and an explicit new authored project copy; it must preserve original source/identity and v1/v2 files/consumer pins. See the product roadmap for its bounded sequence.


<details>
<summary>Original CAD connection planning specification — historical baseline</summary>

> **2026-10-17 startup routing:** The owner has now authorized dedicated Studio Execute chats. Rendering starts the first working-product increment; other products start their independent contracts and bounded work. [Dedicated roles, IDs, ownership and dependency rules](https://github.com/barocss/barocss/wiki/Studio-Execute-Operations). Current execution scope and receipts are in the linked Issues. The earlier planning baseline below is retained.

# CAD to Rendering connection plan

Status: **PLANNING ONLY — IMPLEMENTATION NOT STARTED**. Recorded on 2026-10-17 KST.

Baseline: remote `develop` at `7bd82291afe9fedaedd7b92b940623604209ec70`. This is a source review. No new build, browser, GPU, file-dialog, or Physics test ran. Existing test files and old receipts do not prove acceptance at this head.

The owner requires a new **Rendering Editor**. Do not extend, copy, restore, or rename the legacy Render Editor. Reuse only qualified engine APIs and data contracts. CAD Studio has another owner. Its app, Render workspace, modeling tools, and history are outside this plan. No deletion occurs in this planning task.

Parent: [Studio-Product-Roadmap](https://github.com/barocss/barocss/wiki/Studio-Product-Roadmap). Priority **P0 / 5**. Gate **M1**. This is the first future step.

## Goal and first user flow

A user opens a supported CAD model in the new Rendering Editor. The editor retains the original model reference and creates separate scene instances and appearance. A later CAD update is explicit. It preserves accepted content or reports broken bindings.

M1 produces the connection specification and acceptance fixtures. It does not implement an importer. The first executable consumer belongs to M2, after separate authorization.

## Existing inputs and missing seam

- Native `CadDocumentV1` is a qualified direct-geometry document (file version 1; embedded language sourceVersion 0). Its feature and constraint arrays are empty in this profile: [packages/barocss-cad/src/cad-document.ts:18–50](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/packages/barocss-cad/src/cad-document.ts#L18).
- CAD Studio `StudioDoc` is `barocss-cad-model`, schema 1, mm, nodes, outputs, optional rendering, and instances: [apps/cad-studio/src/engine/doc.ts:68–84](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/apps/cad-studio/src/engine/doc.ts#L68). It must not be sent to the native parser as if it were the same format.
- Native document bindings preserve document/body/asset/source identity: [packages/barocss-cad-interop/src/document.ts:18–59](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/packages/barocss-cad-interop/src/document.ts#L18). This route is bounded. It does not automatically cover a whole arbitrary CAD Studio solid assembly.
- CAD Studio is Z-up; the direct native Viewer route requires explicit Y-up agreement: [apps/cad-studio/src/engine/render.ts:1–42](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/apps/cad-studio/src/engine/render.ts#L1); [apps/cad-studio/src/viewport/gpuRenderer.ts:1–54](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/apps/cad-studio/src/viewport/gpuRenderer.ts#L1); [packages/barocss-cad-interop/src/packet.ts:1–14](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/packages/barocss-cad-interop/src/packet.ts#L1).
- Use current public WebGPU `createViewer` and the appropriate native facade: [packages/barocss-gpu/README.md:10–74](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/packages/barocss-gpu/README.md#L10); [packages/barocss-viewer/README.md:3–57](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/packages/barocss-viewer/README.md#L3). Removed `mount*` APIs are not future dependencies.
- GLB is an optional preview interchange asset. It is not an editable native CAD document: [packages/barocss-cad-interop/src/document-glb.ts:11–78](https://github.com/barocss/barocss/blob/7bd82291afe9fedaedd7b92b940623604209ec70/packages/barocss-cad-interop/src/document-glb.ts#L11).

The missing seam is a supported CAD-producer output contract plus a new Rendering project format. If evaluation currently needs CAD Studio app internals, log that gap. The CAD owner supplies or approves the public boundary. Do not move, copy, or edit CAD Studio code in this plan.

## Contract decisions required at M1

| Area | Required fields or decision | Refusal or retention rule |
|---|---|---|
| Format | Envelope version, import profile, schema version, content type | Refuse unsupported formats before scene replacement. |
| Authority | Original bytes or immutable source URI plus digest; producer version; source revision | Rendering never rewrites the CAD source. A missing source remains explicit. |
| Identity | Project, asset, source, document, body, instance and geometry identifiers; native bindings when applicable | Equal geometry names in different assets remain distinct. No match by display name. |
| Coordinates | Source units, source up/handedness, scene units/basis, one conversion matrix, scale, winding, normal transform | Refuse missing basis or nonfinite conversion. Apply scale and axis conversion once. |
| Shape | Qualified mesh/topology payload, bounds, material targets, selection map, quality/tolerance, producer limits | A display pick is approximate. It is not exact CAD selection or solid certification. |
| Update | Pinned revision, explicit refresh candidate, body/face mapping, additions/removals, incompatible topology | Keep old content until all accepted mappings and warnings are available. No silent retarget. |
| Ownership | Source immutable; instances/transforms/materials/lights/cameras Rendering-owned; buffers derived | Appearance and display pose do not alter native geometry. |
| Files | New project schema, source embedding/reference choice, manifest, unresolved references, migration policy | Validate and stage before accept. No silent conversion of old Render Editor files. |
| Resources | Host cancellation, stale-request handling, disposal, byte/vertex/asset budgets | Failed or stale import retains old scene and releases candidate resources. |

Proposed scene convention is right-handed Y-up in metres. CAD stays in its authored convention. M1 must freeze the actual mapping with the CAD owner. For a Z-up source, specify the exact orthonormal rotation, origin, normals, winding, and inverse display-query mapping. A declaration alone is not a transform.

## Acceptance specification

1. Fixture A is one supported CAD Studio feature model. It is asymmetric and has known dimensions, two distinct body/material targets, a non-origin placement, and two source revisions. CAD owner approves the admitted profile.
2. Fixture B is a separate native direct-geometry Surface document. Its full TEN binding and original U/V remain available. Record its body-count limit.
3. Two assets can have the same geometry name. Their asset and instance identity remains distinct before and after Save/Open.
4. A 100 mm dimension displays as 0.1 m under the proposed convention. Include orientation and normal oracles. Freeze numerical tolerances from the producer precision before execution; do not tune them after a failure.
5. A source revision change keeps an unchanged binding, reports a removed target, and refuses an incompatible remap. Undo restores the previously accepted scene reference and appearance.
6. Corrupt bytes, unsupported schema, missing asset, stale result, and budget refusal leave the previous accepted document, scene, history, and saved file intact. Candidate resources are released.
7. The new Rendering file reopens in a fresh session with the same source digest/revision, asset/instance IDs, material, camera, light, and conversion metadata. Derived GPU buffers are regenerated.
8. Native data, approximate preview, GLB output, and Physics collision proxies have separate labels and acceptance claims.

M1 is complete only when every contract field above has a value or a named blocking decision, both fixture profiles have expected outcomes, source ownership is recorded, and M2 has a bounded implementation contract. Open blockers mean M1 is not complete.

## Candidate ownership and future paths

Rendering owns the proposed `apps/rendering-editor/**` consumer and its project schema. CAD owns source/evaluation output. Interop owns any admitted conversion leaf. GPU and Viewer own their existing public APIs. Integration owns shared root/lock/registration. These are proposed responsibilities, not new lane assignments or path leases.

## Verification

Planning checks only:

```verify
git cat-file -e 7bd82291afe9fedaedd7b92b940623604209ec70:apps/cad-studio/src/engine/doc.ts
git cat-file -e 7bd82291afe9fedaedd7b92b940623604209ec70:packages/barocss-cad-interop/src/document.ts
git show 7bd82291afe9fedaedd7b92b940623604209ec70:packages/barocss-gpu/src/viewer/index.ts
```

At future M2, run the affected app/provider checks and one actual import → select → appearance edit → Save → fresh Open → CAD refresh → re-edit flow. Record exact head, input/output files, visible dimensions/orientation, picked identity, invalid-input retention, device recovery, and disposal. No such run happened in this planning task.

## Planning Issue and dependencies

https://github.com/barocss/barocss/issues/2097 · Parent https://github.com/barocss/barocss/issues/2096

First future step. No product implementation dependency. Requires a CAD-owner producer contract and an explicit later execution decision.

</details>
