# CAD Studio prototype (2026-10-15)

A new, viewport-first CAD app built on `@barocss/cad`, answering the editor review in [CAD and GPU engine review §11](CAD-GPU-Engine-Review-2026-10-14#11-cad-editor-app-review-2026-10-15): the existing editor does not feel like CAD because it is not built around the CAD interaction loop. This prototype is that loop.

- **Where:** `apps/cad-studio` on the local review branch `review/cad-gpu-engine-2026-10-14` (commits `43d0d692` → `06c79d4b`, based on develop `373aeaf8`). Not pushed, no PR. It does not touch `apps/cad-editor` or `packages/barocss-cad-editor`.
- **Design direction:** "A — Plasticity-like": dark graphite, viewport fills the screen, floating icon toolbar / outliner / command HUD, command palette, keyboard-first, one yellow accent. Chosen by the owner over a Fusion/SolidWorks-like light layout (which survives as the light theme).
- **Run:** `pnpm --filter @barocss/cad-studio-app dev` → `http://127.0.0.1:52020`. Unit tests: `node apps/cad-studio/scripts/test.mjs`. Browser flow: `PW_DIR=<playwright package> CHROME=<chrome binary> node apps/cad-studio/test/browser-flow.mjs [out-dir]`.
- **Dependency note:** the app reuses dependency versions already in the workspace. `pnpm install` rewrote the whole lockfile (~3.5k lines), so the lockfile was not committed; registering the app's importer is left to Integration at merge time.

## What works (verified)

Verified by 6 engine unit tests and an 8-step real-browser flow (headless Chrome, all pass): starter load · box · second box + union · undo/redo · supported hole · plain-language refusal · pattern from the right-click menu · palette + light theme.

| area | behaviour |
|---|---|
| Viewport | WebGL2, MSAA, plane-aware SSAO, clay shading, wide crease edges, ground grid with X/Y axes, contact shadow, gradient background; right-drag orbit, middle / Shift-right pan, wheel zoom to cursor, Alt-drag orbit for trackpads; F frame; Iso / Top / Front / Right; orthographic; live axis triad |
| Selection | GPU ID-buffer face picking, screen-space edge picking, hover pre-highlight, face / edge / body selection, Shift-click multi-body, window (left→right) and crossing (right→left) marquee |
| Commands | Selection-driven: Box, Cylinder, Sketch, Hole (on a top face, click sets the centre), Chamfer (on a picked edge), Move (with drag gizmo), Rotate, Mirror, Linear / Circular pattern, Split, Union / Subtract / Intersect. Fillet, Shell, Draft, Revolve-to-solid, Loft-to-solid are present but disabled with “isn’t available in the kernel yet”. |
| Command HUD | Few fields, keyboard-first (Tab / Enter / Esc), live preview evaluated in a Web Worker as values change; Apply is only possible for the evaluated values; kernel refusals inline in plain language with the kernel text behind “Kernel detail”. |
| Sketch | Enter on the XY plane or a selected top face (camera looks at the plane, bodies ghosted); rectangle / circle / polygon on a 1 mm snap; live dimension chips (click to edit); inferred H/V constraints drawn and kept while editing points; concave outlines flagged; Finish → Extrude with Join / New body / Cut when on a face. |
| History | Feature strip with icons; click to edit a feature’s dimensions (downstream features rebuild); double-click to roll back; undo / redo (50 steps). |
| Other | Command palette (Space) with reasons for unavailable commands; right-click context menu with the commands that apply to what was clicked; outliner; selection card with type, normal, area, length, bounds, volume, mass (Al 6061); Save / Open `.bcad` (the kernel’s own model JSON); STL export (kernel writer, mesh fallback); New part; dark / light theme (remembered); AO toggle. |

![Union with AO](images/cad-studio-03-second-box-and-union.png)
![Refusal in plain language](images/cad-studio-06-unsupported-size-explains-itself.png)
![Context menu pattern](images/cad-studio-07-pattern-from-the-context-menu.png)
![Light theme](images/cad-studio-08-command-palette-and-light-theme.png)

## How it is built

- **Document = the kernel’s saved model JSON** (`format: barocss-cad-model`, nodes + outputs). Commands append or edit nodes; rollback evaluates a prefix; Save/Open is that JSON. Visible bodies are derived from the node graph (patterns and mirrors keep their parent; other operations consume it).
- **Evaluation in a Web Worker** (`cad.load`), newest request wins, results transferred as typed arrays.
- **One display mesh per body** from the four kernel body families (convex-planar, plate-with-hole, circle prism, orthogonal-cell panels): triangles with a face index per vertex, face records, and crease edges. Coplanar orthogonal panels are merged into one face. The edge builder tolerates the kernel’s hole-preview T-junctions (see the review §9.7).
- **Renderer** (`src/viewport/renderer.ts`, ~400 lines) keeps GPU resources persistent: a camera move only writes uniforms; hover/selection only rewrites small state buffers.

## What the prototype surfaced about the kernel

- Model-level limits the UI must explain before evaluation, now pre-checked in the command layer: a part with a hole cannot also have chamfers, splits, subtractions or intersections; Move/Rotate only as the last step of a single-body part; Booleans only between whole-millimetre axis-aligned boxes; sizes that are not dyadic ratios are refused (e.g. any Ø6 hole on 100 × 60 × 5).
- These limits shape the app far more than any UI choice. The general B-rep and tolerance work in the review §9 is what turns this from a careful demo into a usable modeller.

## What the viewport needs from `@barocss/gpu`

The studio could not use `@barocss/gpu` for its viewport (review §10): no single renderer combines lit multi-mesh, edges, highlight and a camera-only fast path. The in-app renderer is a concrete requirement list for the unified core:
persistent geometry buffers + uniform-only camera updates · per-vertex/per-segment state buffers for hover/selection · instanced wide lines with depth bias · ID-buffer picking · MSAA target + resolve + SSAO composite · theme-driven palette · DPR-aware sizing.

## Next steps

1. Owner review of the prototype in the browser; decide whether `apps/cad-studio` becomes the product editor path and how it lands (Integration owns the lockfile and workspace registration).
2. Sketch: a real constraint solver path (the kernel’s constrained-polygon requires fully constrained sketches), arcs and slots, sketch-on-any-planar-face.
3. Hook the studio’s viewport requirements into the GPU unified-core plan, then swap the in-app renderer for `@barocss/gpu`.
4. As the kernel generalises (B-rep core, tolerance policy), remove the pre-checks one by one; the browser flow gains a step per capability.
