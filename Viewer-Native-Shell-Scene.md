# Viewer #998 — native qualified Shell contract frozen before code

Current status: NATIVE COMPLETE at81a1414cb12af4d44e9911672cf9aa1d84568503 with [actual receipt6084127838](https://github.com/barocss/barocss/issues/998#issuecomment-6084127838); separate serial Integration pending.

Before-code frozen status: implementation started from immutable Viewer997 author9d3eda0953ab6f414805ce03a973e1758f171eed. Providers CAD927/GPU908/941 are adopted. Viewer980/997 separate Integration remains pending. No new provider API or approval gate.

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

## Native implementation and actual acceptance

## Native complete — qualified current Shell graph consumer

Clean parent `9d3eda0953ab6f414805ce03a973e1758f171eed` → author `81a1414cb12af4d44e9911672cf9aa1d84568503`, branch `codex/issue-998-viewer-shell`, worktree `/Users/user/.codex/worktrees/viewer-object-tree-935/barocss`. Seven owned Viewer/helper/new-example paths only,609insertions/28deletions; author/committer easylogic <cyberuls@gmail.com>/GitHub easylogic verified, clean checkout. Parent is unchanged #997 native and includes #980 native; sole Integration must accept980 then997 then998 separately. #987/#1020 remain separate example handoffs.

Before-code exact contract6083713740/Wiki381553fe preceded code. Helper/API/example had disjoint ownership. Public `loadShellGraph` validates the whole current graph, copies it, delegates each explicit0..4 exact leaf to existing public Loader deriveBaroCadBooleanExtrusionFeatureMesh, validates/lower-prepares complete native meshes, fits copied display union bounds and presents one qualified shared-depth candidate before state commit. Copied `getState().shell` preserves whole graph/scene/bounds; no fake primitive state, supplied foreign mesh or first-leaf authority. Initial filled/zero/genuine-empty, legacy/native/assembly/cloth mode replacement and request generation are explicit. First mode has no Shell picking, material language or motion/assembly pose support; null selection/frames are live no-ops. Native CPU source keeps authored graph data, not original authored JSON whitespace.

### Builds and actual Viewer evidence

First Node22 affected CAD/GPU/interop/Physics/Viewer builds all0, original manifests/configs unchanged. Focused source check found restored-context primitive replacement bypass; central present guard/null selection loss checks were fixed before browser, scoped Viewer build0. A later actual lifecycle repair had a scoped final Viewer build0.

Actual permitted HTTP/Chromium WebGL2 compiled consumer at52999 uses ALL transitive publishConfig maps: **0ownsrc/163owndist**. Ordinary source consumer at53000: **197ownsrc/0owndist**. Actual source and final compiled startup/loss run, not map-only availability. Eight original committed/read-only graph files retain exact recorded byte counts/SHA256 before and after acceptance, including original CAD927 three/edited/four/empty and CAD903 hole/strip; original assembly fixtures/native979panel are transition controls, not replacement graph authority.

First complete actual main flow passed10cases/16refusals: selected three native leaves and actual converted Float32 GL uploads at0.07scene/mm, exact original copied graph/refs, edited distances, four leaves, hole/strip/revision files, genuine empty3leaves versus0selection/camera retention, invalid refs/report/budget/basis/getter0/late fifth buffer retention, camera/resize, Shell→primitive/Clear. Fixed native overlap pixel[320,240], independent ray/native triangle distances `[3.0000022340209807,2.930002181893825,2.8600021297666682]` chooses `leaf_high`. Near-alone/full/reversed all RGB `[77,128,242]`; far-alone `[242,89,51]`. Forward/reverse full hashes equal. This is actual shared depth, not three separate canvases or provider replay.

Extra actual flow: physical leaf checkbox2entries/Pan/Fit/Show-all; request/state copies, nested graph/mesh getters0, sparse/symbol input and precise no-pick/visibility/material/motion/measurement/assembly/simulation refusals. Independently projected native hole center is background and cap interior filled; both disconnected component centers filled with gap background. Actual optional true-path lines drawn. Original997four-instance assembly and genuine public980cloth867positions/1536indices both survive consumed late Shell allocation failure, then clear their metadata/layers only on accepted Shell. Consumed Shell→primitive buffer failure retains old Shell. Two server-held actual native HTTP requests: successful synchronous Shell yields AbortError; failed Shell leaves URL winner eligible and success clears Shell mode.

Physical attached pointer Move36,16 plus F/Escape retains native source; controller errors0. Consumed Clear texture failure retains full prior state/pixels/resources. Actual blit observer counted **one presentation with old CPU metadata until it returned**, then new graph revision adopted. Normal doubleDispose: one context, GL0, all seven tracked resource classes0, browser console0. Counters cover overlapping backends; observed peaks buffers21/programs4/VAOs8/FBO2/texture2/renderbuffer2/shader2, not declared worst-case/performance certification.

### First failures and narrow repairs

- CLI physical Run proof click completed, then navigation-wait timeout5s while synchronous native proof ran. Did not click/rerun it; first server result passed.
- Extra driver used relative Assembly URL incorrectly; test-only absolute URL fix resumed remaining transition/race stages. First result preserved. No product repair.
- Source restoration driver first tried getExtension after loss(null); saved first error, retained pre-loss extension in driver.
- In-page loss result originally passed, but actual CLI console audit caught16 native GL invalid old-handle deletes when Dispose ran AFTER GL restoration. Scoped Viewer repair recorded6084015403: preventDefault/retire OWNED Shell backend during actual loss, retain all Viewer CPU source/scene/bounds/camera, keep sticky loss and refuse remount. No GPU files/provider fix claim. Fresh exact source and compiled loss→restoration→sticky refusal→doubleDispose flows now pass, actual CLI browser errors/warnings0. Lost-context deletion counters0 remain unclaimed. Original warning logs/first results retained.

Private actual evidence `/Users/user/.barocss-ai/v3/evidence-998-viewer/native/` includes main/extra first+final results, driver scripts, consumed allocation/race/depth/physical witnesses, source/compiled loss-first/repair reports, real console logs, input audits, original file manifest/final hashes, compiled fingerprints and actual screenshots. Own browser sessions and servers closed. Final diff/identity/clean checks passed.

Native implementation and author actual verification are complete. Keep998 OPEN until separate serial Integration adopts this exact parent→child delta and records affected build/short actual merged-head acceptance. No product push/PR/package publication/deploy/release. Prepared next actual Viewer leaf-inspection card1063 is PLANNED, not implemented; ready uniform provider1036 and later1055 adoption are independently verified before next Viewer contract.

Native receipt: https://github.com/barocss/barocss/issues/998#issuecomment-6084127838
