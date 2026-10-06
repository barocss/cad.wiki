# Renderer creation, updates, readback and cleanup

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
