# Mixed SDF and native Surface depth — #1059

[Issue #1059](https://github.com/barocss/barocss/issues/1059). GPU owns this preparation.

## Status and product need

PLANNED provider specification. No mixed renderer API, frame or runtime support is implemented by this page. [Render Editor Stage 5](Render-Editor-Product-Roadmap#10-stage-5--true-mixed-sdf-and-native-cad-depth) names the concrete future task: original SDF scene source and an original CAD asset must occlude each other in one view. Current editor startup [#1047](https://github.com/barocss/barocss/issues/1047) uses existing source1 rendering and does not depend on this provider. CAD Editor [#1043](https://github.com/barocss/barocss/issues/1043) also remains independently deliverable.

GPU owns a bounded common-depth provider contract and future isolated backend changes. Viewer owns any public mixed-mode facade. Render Editor owns authored documents, draft/apply/save/open and file references. Integration alone adopts provider changes and writes shared paths. This preparation transfers no paths and creates no editor or library Work.

## Existing capability and duplicate check

Fixed GPU source head `061adf54b07cd49d4bac0733321bdf26f1ca8087`:

- `renderer.ts` draws SDF into the default framebuffer and disables depth testing.
- `compiler.ts` generates an opaque hit color and an opaque background on a miss. It emits no projected `gl_FragDepth`. Existing distance kernels, 128 steps, maximum travel100 and hit epsilon0.001 remain the provider.
- `scene-view.ts` applies the public camera basis/FOV, but its near/far values bound radial travel. Native mesh clipping uses eye-space clip planes. Equal camera DTO values alone do not make these meanings equal.
- `primitive-scene-renderer.ts` stages native Surface triangles/Curve lines in a private RGBA8/DEPTH_COMPONENT24 framebuffer, uses LESS and depth writes, and presents color. It exposes no shared target for an SDF pass.
- `compileGpu` admits a scene OR an indexed mesh. Existing primitive entries do not admit SDF source. Current Viewer has no SDF source admission method.

Thus two ordinary public mounts, draw ordering, or a two-canvas overlay can display separate views, but cannot provide the required cross-pipeline depth. Opaque SDF misses also overwrite a prior native view. No replacement distance/native kernel is justified. The missing seam is one owned candidate target and a depth-aware lowering of the existing generated SDF pass.

Open and closed searches for SDF/CAD/shared depth found the product parent #503, proposal #1029, Render Editor #1047 and existing independent renderer/material cards. They found no bounded common-depth provider card. #1018 Shell materials and #1019 Shell selection have different contracts and remain reused for those needs. #1036/#1055 add native Curve admission, not SDF depth.

## Bounded first deliverable proposal

Use one original source1 Sphere plus one original rational native Surface in one WebGL2 candidate. No Curve, Shell, Body, material source, simulation, transparency, clipping tool or picking admission in this first profile. Existing source1 supports many shapes; this proposed mixed profile deliberately has a smaller supported subset. A future larger subset needs its own evidence and version decision.

The new profile must be additive and explicitly named. Existing SDF source1/schemaVersion2, independent SceneRenderer appearance/radial clipping, primitive Scene0/1/2, whole-frame0/1, adaptive and uniform Curve profiles remain unchanged. An old execution/DTO must never be retagged as a mixed frame.

Proposed public boundary: one caller canvas, one complete authored mixed-frame request, an explicit camera, a prepare/admit operation and one complete update transaction. Do not expose mutable WebGL handles or caller GLSL. Public names, exact own-field envelope, frame/version/profile discriminants, error DTO and return metadata are NOT yet frozen for implementation. The specification must decide whether native input is an existing qualified Surface packet with host-retained source authority or a source-reconstructed envelope. It must name the actual public validator and source/packet consistency rule; an unverified adapter is not availability.

## Required authority and compatibility decisions

| Field or behavior | Required contract before READY code |
| --- | --- |
| SDF authority | Byte-exact source1 text, copied actual AST/IR, original object ID and current compiler diagnostics. Generated GLSL is derived, never saved authority. |
| CAD authority | Original Source0/F64 Surface poles, weights, knot/UV definitions and qualified model/geometry IDs. Original native data remain independent of derived F32/indices/depth. Choose exact complete input/validator; no topology identity from pixels. |
| Coordinates/units | Right-handed Y-up view; SDF numeric scene coordinates. Native XYZ/mm uses declared pose and exactly one explicit mm-to-scene conversion. No inferred unit or frame conversion. |
| Camera/depth | One actual validated MeshCamera/view/projection, common aspect and viewport. Project SDF hit position through the same matrices to hardware depth; it is not radial travel written directly as depth. |
| Clip/inside/tie | Choose the first profile's near/far ray interval, camera-inside-Sphere refusal or exit policy, near-plane intersections, maximum travel, grazing epsilon and equal-depth winner. Record how this differs from legacy radial clipping. No exact CAD intersection claim. |
| Background/empty | One explicit clear authority. An SDF miss must preserve the candidate native color/depth; choose discard and common background clear rather than opaque miss overwrite. Decide empty/missing/duplicate/refusal input. |
| Copies/ownership | Bounded exact own-data admission, no invoked accessors/foreign/cyclic data; copied/frozen authored and native snapshots; private derived GL resources. Caller retains canvas/DOM and native source. |
| Transaction/errors | Stage source/native/camera/units/options together, then render/present/accept once. CPU compile, native validation, shader/link, framebuffer and late allocation refusals retain prior accepted CPU metadata/pixels/handles while context is live. Context loss preserves CPU authority, not old visible pixels. |
| Work/resources | Explicit source/AST/shader/ray-step/native-sample/array/F32/framebuffer and accepted-plus-candidate handle bounds. Enforce before allocation; no timing/FPS/physical-memory certificate from arithmetic. |
| Consumer | Name one real Render Editor/Viewer future request shape and lifecycle seam. Agreement records compatibility decisions, not Planner assignment permission. Startup #1047 has no new dependency. |

Proposed depth composition is native draw then SDF draw with a shared depth attachment, depth writes and LESS; an SDF hit uses projected depth and an SDF miss discards. This is a specification proposal, not an executed result. Preserve existing kernels and make any generated shader transformation fail explicitly if its expected source seam is absent.

## Capacity preparation, not measurement

A small first fixture can use17x17 native Surface observations:289 positions/normals and512 triangles. Position plus normal F32 arrays are6936 bytes;1536 U16 indices are3072 bytes; geometry arrays total10008 bytes, or20016 across accepted/candidate copies. Original Surface control grid limits remain2..16 per axis/256 poles; tessellation observations are a separate count. The current packet validator must confirm this admission before a code freeze.

A proposed1024-per-axis/1048576-pixel target with128 ray steps has a declared upper iteration count134217728 for a full framebuffer. This is shader work accounting, not successful maximum-device behavior or runtime duration. Exact program/VAO/buffer/attachment counts depend on the accepted allocation policy and must be reconciled with actual implementation before code. Do not import the larger existing primitive capacities as mixed-profile support.

## ONE future acceptance flow

Run the affected GPU build and one source/API/file/browser flow after implementation. Retain authentic Sphere source and rational native Surface source/coefficients/UV/IDs, exact compiled metadata, declared camera and one mm conversion.

1. Put the declared native Surface in front: its central pixels occlude the Sphere.
2. Put it behind: Sphere pixels occlude the Surface.
3. Outside the Sphere silhouette, native pixels remain visible, proving misses do not overwrite native color/depth.
4. Save both original sources and the admitted envelope through actual files; cold reconstruction retains authority without accepting serialized GLSL/F32 as native source.
5. Reject an invalid combined source/native/version/frame and a late allocation candidate, retaining prior complete metadata/pixels/handles. Check camera/resize, live console/GL and double disposal0 in this same flow.

This proves the declared local sampled/raymarched display and its transaction only. It does not prove exact CAD topology, approximation error, picking, all source shapes, every device/capacity, editor Save/Open adoption or publication. Browser access uses the existing authorized target and respects actual denial/port ownership.

## Readiness and stage ledger

- Specification/composition: current fixed-source incompatibilities and bounded first-profile proposal recorded; no runtime execution in this preparation.
- READY implementation gates: exact public envelope/validator/profile; common clip/inside/tie policy; resource/copy/error limits; named actual future consumer seam; clean isolated owned paths and one frozen acceptance.
- Native implementation: absent.
- Integration: absent.
- Viewer/Render Editor adoption: absent; first editor milestones remain independent.
- Publication: absent.

Next preparation resolves those existing decisions as real consumer requirements arrive. No additional speculative expansion card is needed. Continue a genuinely ready owned source/compiler/backend issue when available; pending unrelated consumers do not block independent GPU language work.
