# GPU native edge physical QA — 2026-10-15

Issue: [#1995](https://github.com/barocss/barocss/issues/1995). This page records a local Chromium 155/WebGL2 check of native boundary lines on the retained two-bevel CAD model. The tested develop commit was `e52aafadc22d6d4b615d9793169b3d0d2f3df880`. All 26 renderer and CAD input source files had the same SHA-256 values as the earlier `f4cfed65db7272fa006e8bcd5f84479d83eb39a2` build. The retained model input had SHA-256 `74e9a472c54aaa5d228a23d79b083c9a7c4c539bf5de6a5f274597e5fbfba4af`. No native model evaluation or product source edit took place in this check.

The device was an Apple M3 Max with ANGLE Metal. The canvas was 640×480 CSS pixels at DPR 2, with a 1280×960 backing buffer. The screenshots are 1280×962 pixels because they include the browser capture boundary. The eight original screenshots, test input, browser probe, and instrument script are linked below.

## Observations

| Check | Result |
| --- | --- |
| Near plane | The edge-on and edge-off images differ at 1,497 pixels. Three retained rear edges appear against the background through the **uncapped** near-plane opening. The front fill was clipped there, so it supplied no depth to hide those edges. This is expected for the issue's shared-depth line contract. A sampled rear edge over surviving blue fill did not change that fill. |
| Side plane | The line and fill stop at the right clip boundary in this synthetic view. No line wraps to the left edge. The images differ at 1,547 pixels. |
| Behind eye | The edge-on and edge-off images are identical. GL error was zero. |
| Foreground cover | A translated opaque gray fill hides the original native edges where it covers them. Exposed original edges remain visible. The CPU witness counted four covered and five exposed edge midpoints; the images differ at 1,699 pixels. |
| Dispose | Actual WebGL2 instrumentation counted Buffer 38/38, VertexArray 14/14, Program 1/1, and Shader 2/2 create/delete operations. All counted classes ended with zero live objects, zero unknown deletes, and GL error zero. |

The [earlier source-pinned DPR 1 and DPR 2 check](https://github.com/barocss/barocss/issues/1995#issuecomment-6167588068) showed readable front/bevel boundaries at normal scale, an unchanged original bevel-interior face/triangle pick with lines on and off, Top view, and resize. That earlier check did not cover the clipping and handle counts above. The present check did not repeat the normal-scale pick.

The original [current receipt](evidence/gpu-native-edge-1995-2026-10-15/receipt.json) has SHA-256 `67662f983693b0336d274d29a00605d533a572b5f06389563ad251daf1223a7c`. It retains its provisional `OPEN_BLOCKED_NEAR_PLANE_REAR_EDGES` status and the raw observations. The later contract review treats the open near-plane section as expected **within this bounded depth-only feature**, not as a failed depth test on surviving fill. This page does not alter the original receipt.

## Original files

- [Near plane, edges on](evidence/gpu-native-edge-1995-2026-10-15/near-on.png) and [off](evidence/gpu-native-edge-1995-2026-10-15/near-off.png).
- [Side plane, edges on](evidence/gpu-native-edge-1995-2026-10-15/side-on.png) and [off](evidence/gpu-native-edge-1995-2026-10-15/side-off.png).
- [Behind eye, edges on](evidence/gpu-native-edge-1995-2026-10-15/behind-on.png) and [off](evidence/gpu-native-edge-1995-2026-10-15/behind-off.png).
- [Foreground cover, edges on](evidence/gpu-native-edge-1995-2026-10-15/foreground-on.png) and [off](evidence/gpu-native-edge-1995-2026-10-15/foreground-off.png).
- [Retained model input](evidence/gpu-native-edge-1995-2026-10-15/retained-transport.json), [browser probe](evidence/gpu-native-edge-1995-2026-10-15/probe-browser.mjs), [dispose instrument](evidence/gpu-native-edge-1995-2026-10-15/instrument-dispose.js), [page](evidence/gpu-native-edge-1995-2026-10-15/index.html), and [CLI configuration](evidence/gpu-native-edge-1995-2026-10-15/cli-config.json). The receipt lists byte counts and SHA-256 hashes for each file.

**Limits:** This is a synthetic camera/foreground check of the WebGL2 path. It does not prove exact hidden-line removal, a cap at the near plane, production CAD camera behavior in these clip cases, or WebGPU parity. One browser harness click-gate log occurred; no renderer or WebGL error was observed. This is development acceptance evidence, not a release or deployment claim.
