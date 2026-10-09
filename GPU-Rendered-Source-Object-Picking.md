# Rendered source1 object identity query

Status: PREPARED executable GPU provider candidate. No picking API or runtime support is claimed. Commercial Render Editor needs a canvas location associated with the current authored source object; current row selection is not canvas picking.

## Existing code and gap

Fixed observed Integration `bbfd8b6d6823f824a23a69d9285ec8e7197ae4e4`:

- Public SceneRenderer has scene/shaders/camera getters and update/setCamera/resize/readPixels/dispose, but no screen-to-object query.
- compiler.ts currently retains the nearest object's color, using strict `d < nearest`; same-color objects cannot be distinguished from framebuffer RGB.
- Renderer uses WebGL2 with antialias:false, one accepted synchronous frame, no clock. Current canvas limits are4096 per side and4194304 pixels.
- Render Editor's inventory row selects through setActiveObject; its presenter has no source-object canvas pick.
- GPU #1019 is Shell ownership/picking preparation and Viewer pickGeometry is primitive/native inspection. #1059 mixed, #1072 Faces and #1082 section do not supply this source1 query. Current open/closed searches found no matching execution leaf.

## Owner and proposed public contract

Owner: Execute GPU, existing package and one new focused gpu-scene flow. No editor/Viewer/root/lock/native CAD edits. Parent #660/#1029/Render Editor roadmap. Existing accepted source1 compiler/renderer/camera APIs are available; no native assets, mixed scene, Face, Physics or unrun integration UI dependency.

Proposed `SceneRenderer<1>.pickObject({xCss,yCss})`. The author freezes exact signature/result/errors/path set/clean parent before code. Follow current UpdateResult-style refusal handling or explicitly document the chosen synchronous error contract.

Success is a copied current-frame result or null: sceneName,sourceVersion:1,objectId and approximate:true; a private/current generation may be exposed if actually frozen. Source0, native CAD picking, highlighting and drag/gizmo are excluded. Consumers discard results when their presented state changes.

The query must leave current accepted source/camera, selection, visible pixels and resources intact on ordinary refusal. Context loss/disposal truthfully refuses; no old-pixel survival claim.

## Actual rendered association

Reuse the same trusted distance lowering, transforms, ray construction,128steps,travel100,epsilon0.001,radial clipping and strict less-than tie order. Do not copy a second SDF kernel, use host AABBs or accept caller GLSL.

A private identity pass maps exact accepted object order to codes1..32, zero miss. It depends on the original compiled identity, not lighting or color. Reuse the common generated pass; do not change existing visible shader/source/IR contracts or retag mixed/native modes.

Freeze CSS coordinates→backing pixel, floor/center/Y-flip/boundary/DPR rules and CSS-zero-size response. Bind code IDs to copied private accepted metadata, independent of caller mutation of public getters/results. Freeze lazy/eager target allocation, shader/pixel/handle budgets, accepted+candidate peak, device limit refusals, cached generation and GL state restoration.

Successful source/camera/resize invalidates cached identity. Failed updates retain the previous accepted identity mapping. Repeated unchanged queries may reuse the target. No second canvas, timer or scene mutation. Allocation/link/framebuffer/readback failure retains the visible accepted frame and records a real cause. Capacity arithmetic is not physical memory or performance certification.

## One observable checkpoint

Affected GPU build and one short source/API/file/actual browser flow:

- Same-color overlapping objects plus a torus from original source1. Physical clicks identify the front object, exposed back object,torus body,hole/background through actual ID query.
- An independent projected known interior point supplies expected original IDs; RGB guessing is not evidence.
- Camera movement and source reorder/replacement query the current accepted frame. Old hits are not persistent topology or cross-revision IDs.
- Invalid/unsupported coordinates, wrong version, real failed update and late identity-target allocation preserve accepted source/camera/pixels.
- Save actual original source and cold-open, preserving names/IDs; dispose twice with live GL/console/owned resources evidence.
- Ordinary source and actual compiled JS/declarations remain separately labelled; broader suites/readers/packed/gallery/Review remain deferred.

Native proof, exact serial merge and later integrated screen/file checks are separate under [merge-first workflow](Integration-Merge-First-Workflow). The module chooses its next ready order; this candidate does not reopen completed work.
