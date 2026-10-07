# Renderer creation, updates, readback and cleanup

## 2026-10-07 direct owner priority — actual XYZ transforms643

The owner asked for genuine three-axis Translate, Rotate and Scale, beyond current MoveXY/numeric XYZ placement. [643](https://github.com/barocss/barocss/issues/643) is **planned/ready/assigned GPU, dispatched once** from local cb4f3bd81707dfdb45e8028b06d8c71f8dbe73a5. It will extend the SAME coherent633 scene with real XYZ translation handles, XYZ rotation rings, local-axis/uniform scale, numeric Transform properties, one-command gesture Undo/cancel and real Save/Open. **No643 build/run/availability is claimed yet.** Existing editor remains MoveXY plus numeric translation until the implementation checkpoint.

Frozen authored host transform: native-local-origin pivot; world native point = translation + Rz*Ry*Rx*diag(scaleXYZ)*local native point. Normals inverse-transpose; original edges/bounds/face picking/inverse point mapping match actual transformed geometry; proper XYZ-to-GPU axis conversion once. Native dimensions/intents remain local CAD authority; affine instance scaling is owned scene state, not a new CAD dimension/solid/export certification. Explicit scenev1 Save and checked priorv0 identity rotation/scale migration planned. Translation±10000mm/angles±360degrees/positive scale0.001..100 plus actual display admission; zero/negative/reflections unsupported. Broad validation deferred.

[642](https://github.com/barocss/barocss/issues/642) plate-hole UI claim/clean worktree is preserved and suspended before product edits as reported by GPU; resume it after accepted643 transform parent. CAD641 continues independently. Original633/native635..640 receipts, owner tabs/drafts/live626, inherited render/kiosk/Release stay intact. Five useful next items:643 actual transforms;641 native coplanar clip;resume642 plate adapter;own trim/sewing/Boolean535 plus coherent freeform/feature/constraint adapters;commercial assemblies/drawings/exchange503/537. Earlier active642 priority below is superseded by this direct owner steering.

## 2026-10-07 own plate/face bridge635 + native636..640 — prototype integrated

Current local develop is `cb4f3bd81707dfdb45e8028b06d8c71f8dbe73a5`. Own native636..640 were reconciled once; each final task and merge affected CAD build, original source demo and short real source-host API exited0. Immutable native parents and original evidence remain. Exact receipts `/Users/user/.barocss-ai/v3/private-native-635-640-checkpoint.json` and `private-{636..640}-result.json`. No unit/readers/packed/archive/whole-workspace/numerical/performance campaigns; broader validation deferred.

Own GPU [635](https://github.com/barocss/barocss/issues/635) original clean task `32e897c70660868d85b884806be1e6627e7dbb97`, reconciled task `bf0f4609e00bfa82b2a5aa2329db8391c77bd761`, merge `62910c8ba1931ec77162f7a14c9decd4269d5b5a`. Both affected GPU builds and ONE actual source browser flow on each head exited0, consuming recorded genuine636 DTOs without rerunning the native kernel. Actual R[x,z,-y] position/normal GL uploads, genuine UV/ranges/winding, initial-cut/face-selection/width100 rebuild pixels and native ray/face binding passed. Old-context face refusal, old pinned-context resolution and a real Float32 zero-area display refusal retained accepted frame/context/packet. GL0/errors[]; observed Apple M3 Max ANGLE Metal backend. Receipts `/Users/user/.barocss-ai/v3/evidence-635-gpu/integration-result.json`, `flow-merged/result.json`; captures `flow-merged/{initial-cut,selected-face,rebuilt-width100}.png`. This is a prototype display/selection capability, not general topology/solid/precision/hardware certification.

### Usage and actual limits
```js
const native = cad.buildOwnPlateCircularHole({
  bodyId: 'plate_body', featureId: 'plate_hole',
  parameterIds: {width:'plate_width', height:'plate_height', thickness:'plate_thickness',
    centerX:'hole_center_x', centerY:'hole_center_y', radius:'hole_radius'},
  widthMM:80, heightMM:40, thicknessMM:8, centreMM:[40,20], radiusMM:5,
});
const sampled = cad.tessellateOwnPlateCircularHole(native.bundle, {
  context, segmentsPerQuarter:4, // genuine bounded document/body/revision/task context
});
const preview = gpu.prepareKernelFacePreview(sampled.mesh, {
  displayId:'plate_display', packetRevision:1,
});
// Use the original MeshRenderer/face bindings; no external engine or fake Model object.
```
Context fields are documentId/bodyId/documentRevision/kernelResultRevision/topologyRevision/taskToken, bounded ASCII1..48. `resolveKernelFaceReference` requires the exact original context; repeated face token ordinals in a rebuilt context do not restore a stale reference. Native636 uses safe integer plate dimensions1..10000mm, positive native radius within its own bound and strict represented containment, actual seven Surfaces/15 shared original edges, rational cap trims/cavity wall and native UV. Sampling2..8 per quarter; display limits64chunks/4096vertices/7938triangles and native partXYZ/mm with genuine normals/UV. Native report remains not-certified, topologyCertified:false, solid:false; reference volume is the analytic authored-family formula only. It is not a general Boolean kernel.

### Current editor availability
The existing coherent633 Box/Cylinder editor remains available at `http://127.0.0.1:52002/workspace.html`, source-first. **Plate-hole UI is planned/assigned [642](https://github.com/barocss/barocss/issues/642), dispatched once**, not yet an available Add/property/file flow.642 adds own636 request creation/dimensions/placement/face selection/native Save/Open in this SAME scene using635; no second editor. CAD641 finite coincidence clipping proceeds independently. Original full633 functional flows remain at ecbc50b3/2496cfbb; camera-only e2c6b444/6346e847 has its focused Fit evidence. No full633 replay at later develop is claimed. Historical pending635 statuses below are superseded; original evidence and owner tabs/drafts/live626 remain preserved.

## 2026-10-07 camera Fit correction after633 visible checkpoint

Current editor task is `e2c6b444411c28d0bb138d8c564c978586cce567`; current local integration HEAD is `6346e847ac7192c5aed98912b391776739ea6eec`. A concrete tall-viewport Fit gap seen in the final screenshot was fixed in only `cad-viewport.tsx` and `editor-controller.ts`. Task and merged affected UI builds exited0; focused real source Fit checks on both heads used two actual bodies at normal and tall canvas sizes. All actual projected vertices were inside the frustum (maximum observed |x|0.6741, |y|0.6128; positive w; GL0). Four receipts live in `/Users/user/.barocss-ai/v3/evidence-633-gpu/fit-task/` and `fit-merged/`; final desktop capture was replaced with the corrected view.

The original full editor/native/file/buffer/refusal/compact flows remain successful at original task `ecbc50b33d5a64221e81d08d8587064d6948b594` and merge `2496cfbbebb765dcbe01a5c2aca4a6994c104345`. They were preserved, **not rerun or relabeled** at the camera-only correction heads. Changed camera behavior has its own focused evidence. No whole-suite/gallery/workspace replay, native queue integration or Release change. The original desktop/compact checkpoint below is chronological; current prototype-integrated HEAD is6346e847. Broader validation deferred.



## 2026-10-07 empty/mesh viewport632 and coherent source editor633 checkpoint

[632](https://github.com/barocss/barocss/issues/632) task `1b3de8ec63f97c634694ff51ddf8fde42110a5a5` is merged once as `3bbb97342720b59f7af0b30fb0866317b2e0c22d`, exact parents6e21 and native task verified. GPU reports its merged actual source empty/Box/refusal/resource run exit0, GL0/errors[]. It supplies the framework-independent true empty/mesh viewport used by [633](https://github.com/barocss/barocss/issues/633), task `ecbc50b33d5a64221e81d08d8587064d6948b594`, merge `2496cfbbebb765dcbe01a5c2aca4a6994c104345`.

633 final task and merged affected example builds/source UI flows exited0. Actual New-empty, same scene original Box/Circle, qualified selection, native selected edits, placement drag/one UndoRedo, real file SaveOpen, invalid native/Float32 frame retention and compact/camera/draft states were recorded. Merged states use one real GPU canvas and report GL0/errors[]. Desktop/compact final captures were inspected once. Receipt `/Users/user/.barocss-ai/v3/evidence-633-gpu/integration-result.json` and actual `flow-merged/`.

Run `pnpm dev:cad`, open `/workspace.html` at the printed local port. React/shadcn belongs to the private example; own GPU/CAD source entries and original renderer remain framework-independent. The viewport supports real empty state, atomic mesh candidates/clear and native qualified scene selection. No placeholder patch or external engine supplies empty geometry. Native geometry/placement and camera remain separate, original native boundaries retained. Root canvas+Example and inherited work remain.

This is **prototype-integrated**, not fully-validated.632 isolated lifecycle receipt is a reported lane result;633 actual merged scene/frame witness was read directly. Broad package/unit/readers/parity/gallery/workspace/performance campaigns remain deferred. Existing full evidence preserved, no Release/product publish. Clean635 own face bridge and real636 native pixel proof are still queued; this editor checkpoint does not establish their integration.



[Manual index](GPU-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated dedicated-context SDF and indexed-mesh renderers. Actual WebGL2 functional gates passed; recorded backend is software SwiftShader.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Browser lifecycle

Use a dedicated canvas/context. The following is a browser module on an owned page served with `/gpu.js`; `canvas` is a newly created dedicated canvas, not the gallery's existing renderer canvas.

```js
// Browser-only example.
import {mountScene} from '/gpu.js';
const canvas=document.createElement('canvas');
canvas.width=640;canvas.height=480;document.body.append(canvas);
const source='@scene demo {version:0;sphere #ball;}';
const renderer=mountScene(canvas,source,{
  eye:[0,0,6],target:[0,0,0],up:[0,1,0],fovYDegrees:45,near:.01,far:100,
});
const update=renderer.update('@scene demo {version:0;box #box;}');
if(!update.ok) console.error(update.error.message);
renderer.resize(640,480);
const rgba=renderer.readPixels();
console.log(rgba.length); // 640*480*4, bottom-left origin
renderer.dispose();
```

For mesh data replace mountScene with `mountMesh(canvas,packet,options)` and use the same update/resize/read/dispose lifecycle. The Scene getter exposes the immutable accepted Scene; shader, packet/options and camera getters return owned copies where provided. `dispose` is idempotent and leaves the canvas itself intact.

## Failure handling

Validate and draw a complete candidate before adopting it. Invalid source/packet/options, shader/upload/link/draw failures return unsuccessful updates and retain prior metadata/frame when the context is usable. Mesh candidates draw offscreen and present by blit; failed presentation can restore the accepted framebuffer. Resize failure restores the accepted state.

Missing WebGL2 fails. Context loss explicitly makes usable pixels unavailable; create a fresh renderer after the host recovers a context. Resize/read/getters throw after loss/disposal; updates return failure. Stop host actions on a disposed renderer. There is no CPU renderer fallback.

## Resources and workload

Both renderers use dedicated contexts and change GL state without restoring unrelated host state. SDF owns its program/VAO; mesh additionally owns three buffers, color texture, depth renderbuffer and framebuffer for each resource set. Dispose releases only owned resources/listener.

Buffer sides1..4096, at most4,194,304 pixels. SDF template uses128 ray steps, travel≤100 scene units, epsilon.001 and bounded objects. Tiny/off-camera/inside-surface cases are not visibility guarantees. No renderer timer or animation loop; the host schedules requested updates. Software pixel/readback evidence establishes functionality, not physical GPU performance.

## Evidence and related work

[#499 lifecycle](https://github.com/barocss/barocss/issues/499) · [#501 mesh transactions](https://github.com/barocss/barocss/issues/501) · [#556 camera lifecycle](https://github.com/barocss/barocss/issues/556). Existing browser gates retain real readPixels, hashes, backend, resource failure and loss/disposal controls.
