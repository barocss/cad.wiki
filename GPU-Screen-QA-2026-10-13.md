# GPU screen QA — 2026-10-13

## Scope and source

Execute Tester checked the GitHub `develop` branch in a fresh, isolated clone. No product source was changed. The first test group used `31ad07d5234326bf68b937c070000e94d2c45501`. After `develop` moved, the native Viewer and point-light group used `62affc3f5b001de0f72e71980a63fa55421517b6`. Results are tied to those commits, not to a moving branch name.

Host: macOS, Headless Chrome 147, Apple M3 Max. The browser reported WebGL2 through ANGLE Metal and a WebGPU adapter with Apple vendor and `metal-3` architecture. Local Vite or static servers served the checked-out files on `127.0.0.1`. This is one machine and one browser. It is not a cross-device, device-loss, production, or release qualification.

Branch movement: at 2026-10-13 13:14 UTC, remote `develop` had advanced to `cca705f73e5337d5006425bb6bcb4b0aed1b2f9f`. That commit changed GPU, Viewer, CAD and Render files after the two tested snapshots. Those later changes were not retested here. The results below remain pinned to the stated commits.

The active screen inventory came from [GPU Product Roadmap](GPU-Product-Roadmap), [GPU Engine Roadmap](GPU-Engine-Roadmap), [3D Library Progress](3D-Library-Progress), and linked issues. Historical examples and planned profiles remain separate from the tested routes below.

## Observed screen results

| Screen and route | Commit | Result | What was observed |
| --- | --- | --- | --- |
| GPU Scene `/`, WebGL2 | `31ad07d5` | PASS, bounded | Sphere and Box rendered. Invalid scene text was refused while the prior image stayed visible. [Accepted image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gpu-scene-canvas.png), [refusal image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gpu-scene-invalid-retained-canvas.png). |
| GPU Mesh `/mesh.html`, WebGL2 | `31ad07d5` | PASS, bounded | The quarter cylinder rendered and the page reported `Mesh accepted`. [Image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gpu-mesh.png). The later asymmetric-patch screenshot was unreliable, so no patch pixel verdict is recorded. |
| Generic EngineUV WebGPU proof | `31ad07d5` | PASS for the listed browser steps; further gates OPEN | A real adapter mounted at 320×240. Six predeclared pixel-window phases, left/right Canvas picking, accepted updates and resize, refused invalid texture/camera with retained RGBA, saved-original reopen on a second Canvas, remount pixels and repeated disposal passed. [Initial image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/engineuv-canvas.png), [remount image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/engineuv-remounted-phase5.png), [raw receipt](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/engineuv-receipt.json). Receipt status is `CLIENT_STEPS_RECORDED_REQUIRES_ROOT_REVIEW`; independent review here checked the receipt and images. Device-loss injection, a new process, driver cleanup and named-consumer integration were not run. |
| CAD Editor constrained plate `/#/model`, WebGL2 | `31ad07d5` | PASS for numeric flow; visual comparison LIMITED | Loaded the 32×24×8 mm plate. Volume was 6144 mm³; width 40 gave 7680; Undo/Redo returned 6144/7680; height 16 from baseline gave 4096. The visible solid rendered with GL error 0. [Width image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-constrained-width40-shape.png), [height image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-constrained-height16.png). The captures do not show a reliable selected-face before/after pair. |
| CAD Editor top-entry pocket `/#/model`, WebGL2 | `31ad07d5` | PARTIAL | Depth 4, 6 and 8 mm changed displayed `part` volume to 5632, 5376 and 5120 mm³. The output body rendered. [Depth 8 image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-top-pocket-depth8.png). The camera capture does not prove the cavity/window shape by pixels. |
| CAD Editor bracket slot `/#/model`, WebGL2 | `31ad07d5` | PARTIAL | The selected slotted body showed a notch; displayed volume was 2816 mm³ from a 3072 mm³ bracket. Width 8→12 changed the displayed slotted volume to 2688. [Initial notch image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-bracket-slot-canvas.png). The changed-state Canvas capture was blank, so the post-edit notch image remains unqualified. |
| Render Editor directional Light workbench `/material.html?workbench=lights`, WebGPU | `31ad07d5` | PASS for edit/history and controlled file reopen; physical Open gate OPEN | The scene showed `WebGPU · ready`. Added a source Surface, framed it, changed an original control point Z −700→−600 mm, then used Undo and Redo. The Canvas changed and restored. Saved JSON was reopened and showed the accepted −600 value after a controlled confirmation. [Initial](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-light-initial.png), [added](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-light-added-surface.png), [edited](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-point-after.png), [Undo](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-point-undo.png), [Redo](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-point-redo.png), [reopen](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-point-reopened-accepted.png). The first three automated Open attempts reported `STALE_CANDIDATE` before confirmation was controlled. A normal human file chooser/confirmation flow was not proven. |
| Native Viewer UV01 `/`, WebGPU | `62affc3f` | PASS, bounded | Two original Surfaces rendered. Physical Canvas clicks selected left and right aliases with the same Surface ID but distinct full identities. Changing the left shader yellow→green changed only its visible material and advanced generation 1→2. An incomplete shader was refused; generation 2 and the accepted image stayed. [Initial](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-uv01-full.png), [picked](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-uv01-picked-left.png), [edited](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-uv01-material-edited.png), [refused](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-uv01-invalid-retained.png). |
| Native Viewer directional lights `/`, WebGPU | `62affc3f` | PASS, bounded | Two Surfaces rendered. Disabling the Blue +Z light changed the image from purple to gray; generation 1→2. Resize 800×600→640×480 gave ready generation 3. [Initial](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-directional-initial.png), [disabled](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-directional-blue-disabled.png). Save/Open was not completed in this route. |
| Render Editor point Light workbench, WebGPU | `62affc3f` | PASS for mount and accepted controls; pixel change UNPROVEN | The point workspace showed two rendered Surfaces and `WebGPU · ready`. Position X 0→2 and then light disable were accepted. [Initial](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-point-initial-full.png), [disabled](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-point-disabled.png). These captures do not establish a visible illumination delta. |

## Selected images

![WebGL2 GPU Scene accepted frame](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gpu-scene-canvas.png)

![WebGPU native UV01 after accepted material edit](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-uv01-material-edited.png)

![Render Editor directional Light workbench after original control-point edit](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-point-after.png)

## CAD Editor follow-up at `62affc3f`

The later `develop` commit contains the merged Enter/Escape dimension shortcut change. In a new real-browser run, the constrained plate loaded at 32×24×8 mm and displayed 6144 mm³. Enter in the width field accepted 40 mm and 7680 mm³; a Canvas click then showed `Selected part face`, including native Solid and face IDs. Escape in a staged height field restored 24 mm and kept 7680 mm³. Enter with height 16 mm accepted 5120 mm³ and cleared the old face selection. All four captures have distinct SHA-256 values. This proves the bounded keyboard/controller/selection path on the later commit; it does not prove pixel highlighting or all modeling examples.

[Baseline](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-constrained-62aff-baseline-1200.png) · [Width 40 after Enter](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-constrained-62aff-width40-enter.png) · [Selected face detail](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-constrained-62aff-selected-detail.png) · [Height 16 after Enter](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-constrained-62aff-height16-enter.png).

## Viewer route survey at `62affc3f`

All 24 discovered `examples/viewer-*/server.mjs` routes were served from their own bundled hosts and opened in Chrome. Each returned a WebGL2 context and GL error 0 on readback. Twenty-two captured canvases had pixels different from their background. `viewer-clear` ended on its intended blank frame; its page reported `ok:true`, native/posed/cleared hashes and refusal checks. `viewer-fluid-scene` ended blank after its proof disposed the Viewer; its separate [raw receipt](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-fluid-receipt.json) reports `ok:true`, 16 point draws, 16 uploads, one Canvas/context and GL error 0. `viewer-shell-scene` showed rendered pixels while the sampled status still said “Loading original native graphs”; readiness after that sample was not certified. These are entry/readback observations, not all route interactions.

[Machine-readable route ledger](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-route-smoke.json). `Different pixels` counts all backing pixels whose RGB differs from the lower-left background sample by more than 9 summed channel values. It is a screen-presence check, not a geometry oracle.

| Route | Different pixels | Capture |
| --- | ---: | --- |
| `viewer-assembly-scene` | 1,333 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-assembly-scene.png) |
| `viewer-clear` | 0 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-clear.png) |
| `viewer-cloth-scene` | 228,484 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-cloth-scene.png) |
| `viewer-curve-length` | 314 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-curve-length.png) |
| `viewer-curve-scene` | 25,235 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-curve-scene.png) |
| `viewer-document` | 921 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-document.png) |
| `viewer-fluid-scene` | 0 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-fluid-scene.png) |
| `viewer-mixed-depth-scene` | 29,584 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-mixed-depth-scene.png) |
| `viewer-mixed-material` | 13,702 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-mixed-material.png) |
| `viewer-model-set` | 5,248 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-model-set.png) |
| `viewer-model-set-urls` | 5,248 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-model-set-urls.png) |
| `viewer-motion-scene` | 33,067 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-motion-scene.png) |
| `viewer-motion-transition` | 33,067 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-motion-transition.png) |
| `viewer-multi-material` | 24,623 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-multi-material.png) |
| `viewer-native-bounds` | 17,566 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-native-bounds.png) |
| `viewer-native-scene-replacement` | 707 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-native-scene-replacement.png) |
| `viewer-object-tree` | 422 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-object-tree.png) |
| `viewer-qualified-face-scene` | 44,135 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-qualified-face-scene.png) |
| `viewer-scene` | 33,067 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-scene.png) |
| `viewer-selected-uniform-curve-scene` | 202 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-selected-uniform-curve-scene.png) |
| `viewer-shell-scene` | 9,926 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-shell-scene.png) |
| `viewer-surface-area` | 34,222 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-surface-area.png) |
| `viewer-surface-material` | 17,885 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-surface-material.png) |
| `viewer-uniform-curve-scene` | 202 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/viewer-routes/viewer-uniform-curve-scene.png) |

The 24 screenshots and ledger are tied to this one commit/browser. Their entry/readback result does not prove edits, input handling, file exchange, loss recovery, cross-device output or release readiness.

## Package check

At `31ad07d5`, `@barocss/gpu` built with Node 22.22.0 and pnpm. Its actual WebGL2 browser suite passed 3/3: frames/lifecycle, camera transaction, and mesh/depth/failure retention. This check is additional evidence; it does not replace a product-screen test.

## Open gates and issue routing

1. [#1184](https://github.com/barocss/barocss/issues/1184): EngineUV device-loss and driver cleanup, fresh-process reopen, and named-consumer original-source/TEN integration remain OPEN. The proof does not close the generic EngineUV goal.
2. [#1512](https://github.com/barocss/barocss/issues/1512), [#1553](https://github.com/barocss/barocss/issues/1553), [#1574](https://github.com/barocss/barocss/issues/1574), [#1579](https://github.com/barocss/barocss/issues/1579), [#1584](https://github.com/barocss/barocss/issues/1584): these screen observations cover named paths only. Full fallback, resource/loss, multi-Surface profile, point-light pixel oracle and integrated-consumer gates stay OPEN unless separately proved.
3. [#1867](https://github.com/barocss/barocss/issues/1867): top-entry pocket cavity/window pixel confirmation and ordinary file flow remain OPEN. [#1865](https://github.com/barocss/barocss/issues/1865) and [#1751](https://github.com/barocss/barocss/issues/1751) retain their separate physical visual/selection gates.
4. [#1861](https://github.com/barocss/barocss/issues/1861): directional Light point edit and history passed here. Normal system file chooser/confirmation and other device/lifecycle paths remain OPEN.
5. [#1183](https://github.com/barocss/barocss/issues/1183): generic EngineScene WebGPU is still in separate open PRs. A complete generic product screen was not available in the tested `develop` commits. No generic EngineScene GPU verdict is implied.

No issue, PR, profile, release or deployment is accepted by this page alone. See issue and PR comments for their exact linked claims.

## Additional screen survey at `62affc3f`

The CAD preview workspace at `/workspace.html#box` mounted a WebGL2 Canvas with GL error 0. The orange box was visible. Changing width 40→50 mm and pressing Apply changed the displayed model. [Before](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-workspace-62aff.png) · [After](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-box-width50-62aff.png). This is a bounded edit check, not a Save/Open or all-tool acceptance.

The same workspace exposed ten tool modes. Each has a visual capture below. Only the Box edit was exercised above. The first automated Polygon prism probe ended with a blank screenshot and WebGL error `0x502` after the probe accessed hidden Canvases. A fresh browser session and a normal UI switch both rendered the L-shaped prism with GL error 0. The first probe is preserved as [evidence](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/polygon-prism-first-probe.png); it is not a confirmed product defect. [Mode ledger](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-mode-survey.json).

| CAD workspace tool | Screen capture |
| --- | --- |
| `revolve` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/revolve.png) |
| `surface` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/surface.png) |
| `box` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/box.png) |
| `polygon-prism` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/polygon-prism.png) |
| `cutout-prism` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/cutout-prism.png) |
| `rectangle-features` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/rectangle-features.png) |
| `circle-face` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/circle-face.png) |
| `circle-prism` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/circle-prism.png) |
| `circle-features` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/circle-features.png) |
| `driven-circle-features` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-preview-modes/driven-circle-features.png) |

The advanced examples gallery opened 25 selected GPU/CAD modes. Every selected mode mounted one WebGL2 Canvas; 25 screenshots were distinct. These are screen-entry observations. The gallery survey did not test each mode's controls, geometry accuracy, GL error readback, device loss or Save/Open. [Mode ledger](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-mode-survey.json).

| Advanced example | Screen capture |
| --- | --- |
| `sphere` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/sphere.png) |
| `box` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/box.png) |
| `sphere-box` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/sphere-box.png) |
| `torus` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/torus.png) |
| `rounded-box` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/rounded-box.png) |
| `capsule` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/capsule.png) |
| `cylinder` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cylinder.png) |
| `rotated-box` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/rotated-box.png) |
| `cad-native-circle-shell` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-native-circle-shell.png) |
| `cad-native-l-shell` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-native-l-shell.png) |
| `cad-native-hole-shell` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-native-hole-shell.png) |
| `cad-native-hole-face` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-native-hole-face.png) |
| `native-box` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/native-box.png) |
| `cad-triangle-region` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-triangle-region.png) |
| `cad-l-region` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-l-region.png) |
| `cad-triangle-prism` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-triangle-prism.png) |
| `cad-l-prism` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-l-prism.png) |
| `cad-cylinder` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-cylinder.png) |
| `cad-flat_patch` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-flat_patch.png) |
| `cad-weighted_patch` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-weighted_patch.png) |
| `cad-wall` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-wall.png) |
| `cad-oblique_wall` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-oblique_wall.png) |
| `cad-multi_native` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-multi_native.png) |
| `cad-multi_construction` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-multi_construction.png) |
| `cad-shared_parameters` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/gallery-modes/cad-shared_parameters.png) |

Two Physics water screens used the real WebGL2 Viewer at this commit. In `physics-scene/fluid-viewer`, the scene showed 256 blue particles and a CAD floor. One Step changed step 0→1 and changed the displayed position hash. [Initial](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/physics-fluid-initial.png) · [Step 1](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/physics-fluid-step1.png). In `physics-scene/fluid-cad-viewer`, the scene showed 256 particles and an original CAD Surface with a derived collision shelf. One Step changed 0→1. The source-change refusal then reported that the screen and Physics state were retained. [Initial](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/physics-cad-fluid-initial.png) · [Refusal](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/physics-cad-fluid-refused.png). Both screens had GL error 0 on sampled readback. This does not prove 120 Hz performance, collision accuracy, engineering analysis or device-loss behavior.

### Routing for this survey

- [#504](https://github.com/barocss/barocss/issues/504): CAD-to-GPU preview screen-entry evidence; native-source lineage and geometry tolerances are outside this gallery survey.
- [#814](https://github.com/barocss/barocss/issues/814) and [#816](https://github.com/barocss/barocss/issues/816): bounded visual water and CAD-obstacle screen observations; no solver or release acceptance.
- [#660](https://github.com/barocss/barocss/issues/660): family-level index to all tested routes and outstanding gates.

## Later `develop` recheck at `cca705f7`

The remote `develop` branch advanced after the earlier screen survey. At exact commit `cca705f73e5337d5006425bb6bcb4b0aed1b2f9f`, the native UV01 and directional-light Viewer example screens each mounted a real WebGPU viewport. Both reported `ready`, generation 1, and showed two distinct Surfaces on the first accepted frame. [UV01 image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/latest-uv-ready-full-cca705.png) · [directional image](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/latest-direction-ready-cca705.png). These examples do not call the new `Viewer.loadNativeSceneAppearance` API from [PR #1902](https://github.com/barocss/barocss/pull/1902). That API's separate browser consumer and failure/recovery flow remain OPEN.

The Render Editor directional and point Light workbenches mounted with `WebGPU · ready` and rendered two Surfaces. Each displayed an `Export accepted CAD source` control. In a browser, programmatic button activation captured one anchor download request and its Blob for directional body A, directional body B, directional body B with an unapplied body-position draft, and point body A. All four requests carried 322 characters of accepted CAD text with SHA-256 `8d3c423e8031bfa76d1606a982819b5e9a8d28c4915d4de2a86879f2f8d0af20`. The filenames were `asset-preview-a.barocad` for A and `asset-preview_b.barocad` for B. The dirty draft left Apply enabled and did not change the exported text. [Directional screen](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/latest-render-directional-cca705.png) · [point screen](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/latest-render-point-cca705.png) · [bounded receipt](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/latest-cca705-receipt.json). This proves a browser download request and accepted-text payload, not physical file persistence or a normal file chooser flow.

The focused software regression for the GPU WebGPU terminal-cleanup change passed 4/4 at this commit. It is not a physical device-loss or cleanup observation.

Remote `develop` later advanced again to `daf34cdb8249b90d4f48ec43c411100c7fae9140` for [#1917](https://github.com/barocss/barocss/issues/1917). The `cca705f7` observations do not cover that new Light material-copy UI.

## Directional material copy at `daf34cd` (#1917)

At exact `develop` commit `daf34cdb8249b90d4f48ec43c411100c7fae9140`, the Render Editor directional Light workbench opened at `material.html?workbench=lights` in Headless Chrome 147 on Apple M3 Max. Its WebGPU adapter reported vendor `apple`, architecture `metal-3`; the app reported `WebGPU · ready`. The published [reference fixture](https://raw.githubusercontent.com/barocss/barocss/daf34cdb8249b90d4f48ec43c411100c7fae9140/apps/library-docs/docs/public/examples/render-editor-directional.light-scene.json) was verified at 5,501 bytes and SHA-256 `901f9d8e48185310b4c6cf109660e041790bdb44677be09807be33b5876dda23`. The browser started from its initial directional workspace, without a file chooser.

Surface A began gray; Surface B began purple. A was the destination. The UI source chooser selected B. `Stage material copy` created an unapplied draft and left the Canvas PNG byte-identical to the initial frame (SHA-256 `cc554c7cd9f075b31ebd49736c3f7da74337b4e65faf35ac92ec949d24f06311`). Apply changed A to purple while B stayed purple; the destination Inspector showed `directional-study-material`, revision 1, amount override 0.75. B still showed `native-blend-b`, revision 0, amount override 0.75. Undo restored the initial Canvas bytes. Redo restored the applied Canvas bytes (SHA-256 `ccd62443269ffa0220c1ecf0a7f768d9061ec33b81511d5bc92b9802af8ec677`). The accepted counter advanced 0→1→2→3. Selecting B and then A reset the source chooser to empty. The browser reported no page errors.

| Step | Canvas | Screen |
| --- | --- | --- |
| `initial` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-initial-canvas.png) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-initial-page.png) |
| `staged` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-staged-canvas.png) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-staged-page.png) |
| `applied` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-applied-canvas.png) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-applied-page.png) |
| `undo` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-undo-canvas.png) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-undo-page.png) |
| `redo` | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-redo-canvas.png) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/1917-redo-page.png) |

[Raw receipt with hashes and limits](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/render-material-copy-1917-receipt.json). This is a bounded PASS for directional browser DOM event → WebGPU frame → Undo/Redo behavior. In this session, the automation tool's pointer-click command did not activate Stage and Apply, while direct DOM `button.click()` did. Normal pointer activation remains unverified; this is not a confirmed product defect. Point Light pixels were unproven at this commit; the later `ea249b0` follow-up below adds a bounded point-light pixel test. File chooser, device loss, other fixtures and release acceptance remain OPEN.

## CAD Editor STL download at `ea249b0` (#1918)

At exact `develop` commit `ea249b0de2de79b6de4bc6db063de7692e87848b`, the CAD Editor Modeling screen ran at `http://127.0.0.1:52010/#/model` in Headless Chrome 147 on Apple M3 Max. The actual Canvas used WebGL2 through ANGLE Metal; sampled GL error was 0. The committed `initial.cad-model.json` was selected through the page's file input and explicitly opened with replacement confirmed. Its source SHA-256 was `a11009a9be6fea93f459d7f486282fe9876ca0af10d040c42b5647bd4d817c87`. The accepted screen showed spacing 48 mm, width 40 mm, height 24 mm, and two named outputs at 6912 mm³ each. [Baseline screen](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-editor-stl-1918/1918-baseline-full.png).

The `STL output` selector listed `left · convex-planar` and `right · convex-planar`. The browser downloaded both selected files. The actual binary files matched the frozen hashes:

| Output | Bytes | Facets | SHA-256 | File | Screen |
| --- | ---: | ---: | --- | --- | --- |
| `right` | 684 | 12 | `c2a8c63ec1a0ff9ea8d1cded0737bc0cb9e79ceeea9f689eeefcedb5430f7d6e` | [right.stl](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-editor-stl-1918/right.stl) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-editor-stl-1918/1918-right-downloaded-full.png) |
| `left` | 684 | 12 | `69d3626394ef2dbad8e2ba0d87cdee39b74d4e20bf2fd60e22fef3a5a5a82f1d` | [left.stl](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-editor-stl-1918/left.stl) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-editor-stl-1918/1918-left-downloaded-full.png) |

After both downloads, the accepted source hash, both output volumes and history `1 / 1` were unchanged. Staging spacing 50 mm disabled both the selector and Download STL. [Dirty draft](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-editor-stl-1918/1918-dirty-draft-full.png). Discard restored 48 mm and re-enabled export. [Restored screen](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-editor-stl-1918/1918-discarded-full.png). No page errors were reported. [Raw receipt](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/cad-editor-stl-1918/receipt.json).

This is a bounded PASS for the two pinned convex outputs and the draft gate. Lost-worker recovery did not occur and remains UNRUN. Other output families, slicer/manufacturing and cross-device acceptance remain OPEN. Downloading STL does not save editable model intent.

## Point Light pixel and Canvas-pick follow-up at `ea249b0` (#1584)

Execute Tester reopened the Render Editor point Light workbench on the exact `develop` commit `ea249b0de2de79b6de4bc6db063de7692e87848b` in Headless Chrome 155 on Apple M3 Max. The browser adapter reported `apple` / `metal-3`, and the screen reported `WebGPU · ready`. No product source was changed. The source was the committed `reference-panel.barocad` seed.

The default point position Y=1 produced the same Canvas PNG when its light was enabled and disabled. This did not prove an illumination change. For a controlled comparison, the tester set point Y to −1, ambient to 0, intensity to 1, Surface A position X to −500 mm, and kept the camera and both Surfaces fixed. With range 10 and white light, enabled versus disabled changed 24,002 of 745×466 screenshot pixels. All changed pixels fell within x=240..547, y=195..280, over the two visible Surfaces. At Surface A pixel (300,250), RGBA changed from `[0,0,0,255]` to `[85,91,94,255]`; at Surface B pixel (450,250), it changed from `[0,0,0,255]` to `[57,0,95,255]`. Background pixel (200,250) stayed `[6,10,15,255]`. Undo restored the enabled PNG byte for byte; Redo restored the disabled PNG byte for byte.

An enabled light with range 0.1 produced the same PNG as the disabled frame. Increasing range to 10 and setting linear RGB to `[1,0,0]` produced a red Surface frame: the two sampled Surface pixels became `[85,0,0,255]` and `[57,0,0,255]`; the background sample stayed unchanged. Physical mouse down/up on the right and left Canvas Surfaces selected `body_preview_b` and `body_preview_a` in turn. The accepted scene counter stayed at 11 during selection. These observations establish a bounded real-WebGPU point-light distance, color, enable, Undo/Redo and two-Surface screen path. They do not qualify every #1584 runtime or lifecycle requirement.

| State | Canvas | Screen with controls |
| --- | --- | --- |
| Default seed, enabled | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-baseline.png) | — |
| Default seed, disabled | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-applied-disabled.png) | — |
| Point Y −1, white, enabled | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-front-enabled.png) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-enabled-fields-page.png) |
| Point Y −1, disabled | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-front-disabled.png) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-disabled-fields-page.png) |
| Undo / Redo | [Undo PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-front-undo.png) · [Redo PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-front-redo.png) | — |
| Enabled, range 0.1 | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-range-short.png) | — |
| Enabled, range 10, red | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-red.png) | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-red-page.png) |
| Right Surface picked | — | [PNG](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/point-picked-b-page.png) |

[Raw receipt with image hashes and pixel samples](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-13/point-light-followup/receipt.json). Still OPEN: device loss and explicit remount, resize and recoverable refusal on this consumer, normal Save/Open, other browsers/devices, and the rest of [#1584](https://github.com/barocss/barocss/issues/1584) / [#1512](https://github.com/barocss/barocss/issues/1512) acceptance.
