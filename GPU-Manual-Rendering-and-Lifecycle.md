# Renderer creation, updates, readback and cleanup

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
