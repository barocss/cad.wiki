# Presentation cameras and mouse orbit

[Manual index](GPU-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated mesh camera #506, host orbit #516 and opt-in SDF camera #556. Camera source grammar remains unchanged.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Camera data

```js
import {validateMeshCamera,prepareCamera} from './packages/barocss-gpu/dist/index.js';
const camera={eye:[4,3,6],target:[0,0,0],up:[0,1,0],
  fovYDegrees:45,near:.01,far:100};
const accepted=validateMeshCamera(camera);
const matrices=prepareCamera(accepted,640/480);
console.log(matrices.view.length,matrices.projection.length);
```

Expected two column-major Float32 matrices of length16. Eye/target/near/far use scene units; up is a direction, FOV is degrees. Default camera: eye[0,0,6], target[0,0,0], up[0,1,0], FOV45, near.01, far100.

## Renderer usage

For an SDF scene, opt in when mounting: `mountScene(canvas,source,camera)`. `renderer.camera` returns an owned copy; `renderer.setCamera(nextCamera)` returns the usual update result. On an already camera-enabled renderer, this camera-only action retains parsed geometry, shader program and resources. Omitting the third argument preserves original fixed-camera shader behavior. In the current implementation, the first `setCamera` on a renderer created without a camera prepares the view-enabled program; subsequent view updates reuse it. Mount with a camera when allocation-free camera updates are required.

For a mesh, put camera in MeshOptions and call `renderer.update(renderer.packet,{...renderer.options,camera})`. Packet geometry remains unchanged; the existing mesh transaction handles the view. Source updates and resize retain the accepted SDF camera. Normals/light remain world-space; camera movement does not rotate native CAD data.

## Mouse workflow and errors

In the gallery, left-button drag orbits every existing example. In the workspace, presets/reset/explicit fields and left-button orbit are available. Downward drag raises eyeY under the current convention. Distance/up/FOV/clipping remain; pitch stops before a singular basis. Cancellation/blur/context loss/disposal or another accepted action ends the gesture. Zoom/pan/inertia and a renderer animation loop are not included.

Eye/target components are within ±1000 and separation≥1e-4. Up norm and normalized forward/up cross are≥1e-6. FOV10..100°, near≥1e-4 and near<far≤10000. Float32 clipping endpoints must remain distinguishable/stable. Invalid basis/optics or failed draw retain prior view/pixels when context is usable. No clamping or automatic fit. Lost/disposed camera updates reject.

## Evidence and related work

[#506 camera](https://github.com/barocss/barocss/issues/506) · [#516 orbit](https://github.com/barocss/barocss/issues/516) · [#556 verified SDF drag](https://github.com/barocss/barocss/issues/556#issuecomment-6013653360). Reference: `src/camera.ts`, `src/renderer.ts`, host `orbit.mjs`.
