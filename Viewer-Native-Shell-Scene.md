# Viewer #998 — native qualified Shell contract frozen before code

Status: SPECIFICATION FROZEN; implementation starts from immutable Viewer997 author9d3eda0953ab6f414805ce03a973e1758f171eed. Providers CAD927/GPU908/941 are adopted. Viewer980/997 separate Integration remains pending. No new provider API or approval gate.

## Public result and exact inputs

Show explicitly selected current normal-extrusion graph leaves, including holes/disconnected components/genuine empty outputs, on the same Viewer canvas with one shared-depth native Shell backend. No Shell picking in this first adoption.

```ts
export interface ViewerShellEntry {
  ref: BooleanShellLeafRef;
  mesh: CoplanarFaceBooleanExtrusionMeshOptions;
  color: [number,number,number];
  edges: {color:[number,number,number]} | null;
}
export interface ViewerShellLoadOptions {
  basis: 'authored-xyz-matches-rhyup';
  entries: ViewerShellEntry[];
}
export interface ViewerShellState {
  graph: BooleanExtrusionFeatureGraphResult;
  scene: BooleanShellSceneInputV0;
  boundsScene: {min:[number,number,number];max:[number,number,number]} | null;
}
loadShellGraph(graph: BooleanExtrusionFeatureGraphResult, options: ViewerShellLoadOptions): void;
// copied additive state
getState().shell: ViewerShellState | null;
```

Exact plain-own enumerable data fields, dense plain arrays, no accessors/symbols/sparse/extra fields. Entries0..4 in caller order. Exact ref fields graphId/graphRevision/featureId/outputSlotId must match the whole validated current graph and one existing normal-extrusion evaluation. Duplicates/foreign/stale/non-extrusion/wrong-slot fail. Validate complete graph with public validateBooleanExtrusionFeatureGraph, then copy; do not trust report-only/first-leaf/foreign cached meshes. Each entry mesh options has exactly the existing public five fields meshId/maximumVertices/maximumTriangles/maximumEdgePaths/maximumNativeSamples; Delegate existing public deriveBaroCadBooleanExtrusionFeatureMesh from @barocss/cad-interop/boolean-extrusion-feature-mesh with ref mapped to {graphId,revision:graphRevision,featureId,outputSlotId}; it validates current selection, tessellates that exact evaluation and validates the complete native mesh. No duplicate leaf-selection/tessellation implementation. A tuple plus caller-supplied native mesh is not accepted. Preserve original native sources/UV/face/Shell/Curve IDs and signed-zero numbers. Native input keeps authored graph intent, not original JSON whitespace/text; the example retains its original file bytes separately. No fake primitive packets, topology union, source truncation or assembly poses. Copy appearance and all state; mutations of request/getters cannot change accepted authority.

Explicit basis/raw XYZ/mm. Apply Viewer mmToSceneUnit once, translate fixed[0,0,0], existing background/optional lighting. RGB exactly finite three values0..1. Edges null or exact color. Existing native mesh limits384vertices/288triangles/192paths/80faces/8Shells and1024wrapper samples per leaf; aggregate four-entry1536/1152/768/320/32, sampled segments1536 and77568derived geometry-array bytes. Native/public GPU admission remains authoritative; no truncation. Scene points within±1000, existing positive conversion and native precision/F32 checks. Frame1..4096/area4194304. Existing CAD authored graph capacity/reconstruction limits unchanged.

## Camera, modes and transaction

CPU prepare every selected mesh and public prepareBooleanShellBuffers to obtain union display bounds before any mount. Nonempty candidate uses existing Viewer cameraForBounds fit on derived display bounds; zero entries or genuinely empty leaves retain accepted camera. Bounds null/entries0 and boundsnull/entries>0 are distinct copied states; both status empty, while occupied Shell status ready. Native graph and selected empty leaf provenance remain. This display fit is not certified native hull/bounds. fit() refuses on null bounds; otherwise fits all selected Shell display positions. setView/orbit/pan/zoom, pointer camera controls, keyboard F, resize/readPixels are supported. Escape through null selection is a live no-op in Shell mode. Camera adopts only after successful GPU options transaction.

For Shell→Shell use renderer.update complete scene/options. Other→Shell stage CPU then mountBooleanShellScene on the SAME canvas with same WebGL2 attributes, keeping prior renderer/state until candidate presentation succeeds. Failure releases candidate, calls prior.render and preserves old public state, camera, pixels, request generation and GL handles. Success installs candidate, disposes prior, clears every primitive/native/document/model-set/assembly binding/selection/hidden/material/fluid/cloth/measurement/motion field, records shell, then increments sceneRequest once. Actual context loss cannot promise visible restoration: retain copied CPU provenance, refuse GPU operations, require a fresh Viewer/canvas after caller restoration; no automatic recreation.

All existing successful native/document/model-set/assembly/setPackets loads and Clear stage their normal complete candidate before clearing Shell state. Shell→Surface must mount a mesh renderer; Shell must not enter old mesh.update branch. Candidate failure restores Shell render and leaves metadata intact. A pending URL is superseded only by a successful synchronous loadShellGraph; failed Shell candidate lets it win. URL success clears Shell mode. Clear produces blank PrimitiveViewport, shell null, same camera. Disposal releases active renderer/listener; shell null, repeated disposal safe. Context-lost getState retains shell data/camera, GPU load/view/fit/resize/read/pick refuse; disposal clears copied Shell metadata. Track both backends' handles during overlap, not only one renderer's local resourceCounts.

## Existing API boundaries

No Shell selection/picking/topology inverse is exposed. pick/pickGeometry explicitly refuse with Shell-mode guidance; non-null select/selectGeometry refuse; null selections are no-ops. setVisibleGeometry, primitive/document fit methods, all primitive native measurement/projection, assembly point query, motion apply/reset, and all Surface material calls explicitly refuse in Shell mode. Non-null fluid/cloth refuse; null frame clear is a live no-op because Shell owns no such layer. Existing primitive refs/kind filters/poses and geometry lists stay empty/null; Shell source authority is only shell.graph/scene. No material language, persistent face naming, pixel-exact or certified native picking claim. CPU source snapshot getState is readable after loss; mutating methods/pick/read refuse. Existing errors retain native CAD/GPU errors; Viewer own shape/mode/lifecycle violations are RangeError. No new error taxonomy.

## Paths and one actual Viewer acceptance

Own only new packages/barocss-viewer/src/shell-graph.ts, src/index.ts, package README, and new examples/viewer-shell-scene/{app.js,index.html,server.mjs,README.md}. Helper/core/example disjoint ownership. No manifests/configs/GPU/CAD/root/lock/policy/shared checkout edits.

Consume original committed interop boolean-extrusion-fanout-three-data authored three-leaf/edited/empty JSON and original feature-mesh revision1/revision3 JSON, plus saved authentic CAD903 containment-hole/strip graph files as read-only controls when needed; record exact bytes/hashes and retain them. Public graph parse/rebuild → explicit selected current refs → Viewer-generated exact native mesh → actual permitted HTTP/Chromium WebGL2. Inspect all selected leaf distances/qualification/native source/UV/IDs/copies; no foreign cache. Show hole and disconnected components, repeated local IDs when present under distinct qualification, three/four selected leaves, true empty leaves vs0selected.

Actual shared depth: fixed overlapping pixel, separate near/far selection and full forward/reverse selected list compared to independent nearest native cap expectation. Edges optional preview, no hidden-line certification. Native source/camera copies, pan/orbit/fit/resize, primitive→Shell→primitive and previous genuine980cloth/997assembly transitions and failed retention. Fullgraph/ref duplicates/stale/nonextrusion/wrongslot/fifth/RGB/mesh-budget/basis/accessors(getters0)/late allocation failures retain old state/pixels/all active resources. Successful Shell supersedes held HTTP URL, failed Shell lets winner commit. Context loss retains copies/refuses GPU and double disposal clears Shell. One actual context, GL0, all seven resource classes0 normally, browser warnings/errors0. Lost-context deletion counters0 not claimed. Ordinary source and actual transitive publishConfig compiled builds/inputs are separate; no publication/deploy.

Record first failures and surgical repairs. Native completion leaves998 OPEN until separate sole Integration adoption/build/short actual receipt. Shell editing/picking/material/assembly/graph UI Apply-Save-Open and numerical/product performance remain separate work.

Before-code receipt: https://github.com/barocss/barocss/issues/998#issuecomment-6083713740
