# CAD edges with shaded GPU geometry

[GPU manual](GPU-Manual) · [CAD preview](CAD-Manual-Preview-and-Workspace) · [Actual transfer](CAD-GPU-Manual-Transfer)

## Availability

Owner-requested feature [#560](https://github.com/barocss/barocss/issues/560) is planned. Current mesh rendering displays shaded triangles; this page does not claim a completed edge API or toggle. Exact packet/compiler/renderer binding, visibility and resource compatibility must be frozen before ready. Existing serial native integrations and CAD #559 continue.

## Intended display

The target is shaded faces plus original CAD edges. An untrimmed Surface contributes its four natural boundaries. The supported axis box contributes twelve global shared edges once. A triangle diagonal used to fill a face is not a CAD edge and must not appear as a modelling edge.

Sample the actual original boundary Curve in its original parameter domain and retain CAD IDs/mapping. Use accepted tessellation-compatible sampling for the first curved boundary preview. Shared box edges resolve actual canonical qualified face/edge/curve references, with both opposite uses validated. No arbitrary welding or inferred adjacency.

## Intended controls and failure rules

CAD gallery examples use shaded-with-edges while retaining the root canvas + Example layout. Workspace has an Edges on/off view control. Edges follow the same explicit mm conversion, placement, camera and clipping as their bound mesh. A view action does not alter native geometry, source/export or model revision.

First lines are thin dark opaque strokes, one drawing-buffer pixel. Mesh depth hides rear edges; a selected bounded depth-bias policy must pass actual coplanar/occlusion pixel tests. Wide lines, dashed hidden edges, screen silhouettes, picking and selection highlighting are separate follow-ups. [Khronos WebGL specification](https://registry.khronos.org/webgl/specs/1.0/) defines line width/depth state and queried line-width ranges; it does not prove this implementation.

Reject stale/wrong-native bindings even if surfaceId/revision are reused. Edge/mesh resource adoption must be one transaction; a bad edge candidate must retain the prior accepted mesh/view/pixels when the context is usable. Loss/disposal remains explicit. Disabling edges must retain the old no-edge renderer behavior and native/export data.

## Required evidence

A flat patch shows four outer borders and no diagonal at multiple tessellation densities. A supported box supplies twelve distinct edge IDs and hides back edges in front/side/oblique poses. A quarter-cylinder follows actual rational boundary samples. Exact source/native/edge/mesh/options/PNG lineage, real readPixels, duplicate/occlusion/stale/F32/failure/resource controls and all existing native/package/workspace/file/history/reader gates are required. An unrelated analytic line drawing is not real CAD interoperability evidence.

## Architecture and next step

GPU remains independent of CAD. The host calls existing `extractSurfaceBoundary`, curve evaluation and box-shell topology; GPU receives bounded sampled line data with explicit binding. No new source grammar, exporter or saved-project schema is implied. The frozen executable API and example will be added here after the actual contract/gates, not guessed from the proposal.
