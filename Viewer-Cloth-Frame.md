# Viewer #980 CLOTH-03 — caller-owned cloth frame contract

Status: **native implementation and actual author verification complete; separate Integration pending**. Clean parentab81aacade3def44e1736ab0b935a8f6b72278ae → author049a1c399d2b07a259c622f0f856a14b5c8d8be7. [Native receipt](https://github.com/barocss/barocss/issues/980#issuecomment-6082347466) records seven owned paths, first affected five-package build, actual compiled0src/169dist and source203src/0dist, real public Physics0/60/240, original CAD/shared depth, exact copy/unit/refusal/FrameV1/lifecycle, normal one context/GL0/resources0/console0. Warm30distinct submissions p954.5ms with test-only readback disabled; this is Viewer wall time, not GPU execution. First example ref misuse, prior readback timing and empty-clear injection correction remain recorded. Issue980 stays OPEN for separate merged-head acceptance. No981playback or publication claim.

The specification below was frozen before code in6080770260. Its original sequencing note is historical; independent execution was selected in6081986341 after providers were adopted.

Execution selected on independent branch codex/issue-980-viewer-cloth from committed local develop ab81aacade3def44e1736ab0b935a8f6b72278ae. Existing987/1020 are native complete and await separate example Integration; they are not cloth-provider gates. Three disjoint owners handle helper/example/main connection. No manifest/config/root/lock edits. The source-default1010 manifests are committed locally; its separate final acceptance remains unclaimed. Ordinary public-name source development and test-only transitive publishConfig compiled browser checkpoint with zero own src are explicitly distinct. The eight decisions below are accepted for this bounded bridge. #987 remains the active implementation; this existing #980 is the next prepared consumer after its separate native/Integration sequence. Both upstream dependencies are accepted. No new Viewer implementation or producer replay is claimed by this specification.

## Verified dependencies and product result

Inspected current base 2503bbcb50d4fde992be45a9cf85d4838185bcda. Physics #978 is locally adopted at 8dd457b9e976ad8cd19d8927ff91e79378caa84f, Integration receipt https://github.com/barocss/barocss/issues/978#issuecomment-6080225303. It is an ancestor of current base. GPU #979 is adopted at current base, receipt https://github.com/barocss/barocss/issues/979#issuecomment-6080295609. Their numerical/GPU acceptance does not establish this Viewer bridge or #981 playback host.

A caller explicitly submits one copied 17×17 Physics sheet beside one qualified original native Surface. Viewer adapts metres into scene units once and retains a derived frame. The host supplies identity, reset and clock. Viewer does not step Physics, forge CAD geometry or infer collision certification.

## Exact public DTO and command

Export ViewerClothFrameV0 from @barocss/viewer:

```ts
export interface ViewerClothFrameV0 {
  version: 0;
  layerId: string;
  contextId: string;
  sceneRevision: string;
  stepIndex: number;
  vertexCount: 289;
  triangleCount: 512;
  positionsM: Float64Array;
  triangles: Uint16Array;
}
// Viewer method
setClothFrame(input: ViewerClothFrameV0 | null): void;
// ViewerState additive field
clothFrame: ViewerClothFrameV0 | null;
```

Exactly nine own enumerable data fields on an ordinary Object.prototype record. Reject missing/extra/symbol/accessor fields before invoking getters. version/count literals must match. No Physics profile/diagnostic/collider/velocity/native ref is accepted in this display DTO. The host projects the actual Physics state into these exact fields and adds layerId/contextId; it does not submit the entire producer state.

layerId/contextId/sceneRevision are opaque ASCII strings matching GPU's /^[A-Za-z_][A-Za-z0-9_.:-]{0,127}$/. The Physics revision profile is a stricter compatible subset. Do not infer ordering from revision strings or bind the simulation revision to a CAD document revision. stepIndex is an integer 0..240. Display admission: source positions need only be finite and satisfy the GPU scene limit after conversion, following the existing fluid bridge; do not add an unrequested ±10m simulation-world limit. This is display validation, not proof that supplied arrays originated in Physics.

positionsM is an ordinary same-realm Float64Array, length867, backed by nonshared ArrayBuffer. triangles is an ordinary same-realm Uint16Array, length1536, backed by nonshared ArrayBuffer. Reject custom prototypes and extra/symbol/accessor own fields; allow only the fixed typed-array index data. Validate intrinsic typed-array brand, length and buffer through built-in accessors, and exact own index descriptors, before reading data. Reject spoofed/proxy/detached views and overridden own length/buffer/accessor properties without invoking caller getters. Copy into independent owned typed arrays before GPU submission. ArrayBuffer-backed views with nonzero byteOffset are valid if their view lengths are exact. Typed arrays' original signed-zero position bits remain in the owned frame. Caller mutations and mutations of getState() results cannot change accepted Viewer/GPU state.

Canonical triangles: for z=0..15, x=0..15, a=z*17+x, append [a,a+17,a+1,a+1,a+17,a+18] in that order. No alternate winding/order, repeated repair, triangulation or arbitrary mesh.

Map each copied positionsM[i] using precisely positionsM[i] * 1000 * mmToSceneUnit, in that operation order. The converted value must be finite and |scene|≤1000. No axis change, native display pose, fit recenter, extra scale or Float32 narrowing occurs in Viewer. GPU alone derives F32 positions and area-weighted normals. Viewer delegates original/lowered triangle-area and normal refusal to the public GPU API and commits its frame only when GPU returns ok.

GPU DTO: {version:0,kind:'simulation-cloth',layerId,contextId,sceneRevision,stepIndex,coordinateSystem:'right-handed-y-up-scene-units',positions:number[867],indices:number[1536]}. Cache only an owned copy for preserving complete-frame routes.

## Admission, identity and atomic failure

Call live() and reject context loss before null/non-null handling, including a nominal no-op. Non-null requires modelSet or document authority, exactly one total native Surface packet, no Curves, that Surface currently visible, and PrimitiveSceneRendererV2 or PrimitiveViewport. Generic setPackets and single legacy loadNative are not qualified. Hidden Surface, empty scene, Curve-only, mixed scene, multiple Surface scene and disposed/lost contexts refuse. Existing native selection is permitted; existing selected-material incompatibility stays authoritative.

Active identity is (layerId,contextId,sceneRevision). A new identity requires explicit setClothFrame(null) or a successful native source-generation replacement. The bridge has no cloth-only implicit full-frame identity replacement. A decreasing step refuses. Same-step submission requires Object.is for every ORIGINAL metre position and exact canonical topology; changed +0/-0 refuses even when a scale would conceal it. Idempotence: after all current liveness/profile/DTO/data checks, return without GPU submission when the exact original same-step identity/data are equal. Document no timing/allocation promise for later steps or camera changes.

setClothFrame(null) clears only cloth/cursor through renderer.setClothLayer(null), retaining native/options/materials/particles, source, poses, visibility, selection and measurements. Commit Viewer clothFrame/cache null after GPU success only. If already null in a live context, it is a no-op. A reset to Physics step0 after step240 requires explicit null first. Reusing the same opaque tags after that explicit clear is allowed.

Every malformed, stale, changed-equal, degenerate, F32-collapse, cancelling-normal, shader/allocation/draw/presentation failure preserves the complete accepted Viewer native+derived frame, metadata, pixels and owned resources (subject to the existing honest context-loss status). Viewer validation uses RangeError like its fluid bridge; propagate returned public GPU Error without changing its type/code. No new error-code subsystem.

## Required retaining routes and source-generation routes

Current Viewer present() qualified branch uses update()/updateFrameV0; both explicitly clear GPU cloth. Add a final optional explicit clothLayer argument defaulting to the accepted cache. In the qualified V2/Viewport branch, when clothLayer is active, use updateFrameV1 exactly {version:1,scene:inputV2,options,particles:particleLayer,materials:qualifiedMaterialList,cloth:clothLayer}. Do not spread a public frame getter or infer native fields from cloth. Preserve current no-cloth V0/update routes to limit regression scope. All inputs/candidate refs must be prepared before mutation.

| Viewer path | Exact cloth behavior |
| --- | --- |
| setView/orbit/pan/zoom, fit/native fits | Carry accepted cloth via complete FrameV1. Fits still calculate native-only bounds. |
| select/selectGeometry, applyMotionFrame/applyGeometryMotionFrame, resetMotion | Carry accepted cloth via FrameV1. Native pose changes only native geometry; cloth coordinates remain scene-fixed. |
| setVisibleGeometry | Refuse requested visibility with no native Surface while cloth is active, before changing state/GPU. First profile has one Surface, so hiding it requires cloth null first. A redundant retain-visible request carries cloth. |
| setSurfaceMaterial | Existing GPU dedicated setMaterial retains cloth and particles. Bound-Surface selection refusal remains. |
| setFluidFrame (including null) | Existing GPU dedicated setParticleLayer retains cloth. Fluid/cloth identities and cursors are independent. |
| resize | Existing renderer.resize retains cloth; preserve source/Viewer metadata and camera behavior. |
| accept successful loadNative/loadModelSet/loadDocument and URL equivalents; setPackets | Explicit cloth:null candidate, then clear Viewer cloth metadata/cache after present success. A new native generation resets other derived/appearance fields as already specified. Failed/aborted/superseded/invalid load retains old cloth along with accepted scene. |
| clear | Explicit cloth:null candidate with particles/materials empty; clear metadata only after success. Active cloth never survives a successful native-empty replacement. |
| context loss | Keep copied clothFrame inspectable in getState until disposal; all GPU mutation/read/submission refuses, including cloth clear. No context restoration promise. |
| dispose | Idempotent renderer disposal, release all Viewer-owned GPU classes, clear cloth metadata/cache, status disposed. Caller canvas and Physics world remain caller-owned. |

No accidental default cloth retention on accept/clear: their existing present() calls must append explicit null. An active cloth cannot reach a nonqualified/empty native present retaining branch through an allowed user action. Refusals leave hiddenGeometry/selection/motion/camera assignments after present untouched.

## Compatibility and truthful scope

Cloth coexists with existing qualified opaque Surface material and the 256-particle fluid layer. Test both together with exact FrameV1 retaining camera/pose routes and dedicated material/particle setters; do not assume GPU producer acceptance proves Viewer compatibility. Material modifies only native Surface; fixed cloth RGB[0.76,0.52,0.22]/two-sided lighting is unchanged. Selection still refuses the bound native Surface according to existing Viewer contract, so clear material before selection acceptance.

Native pick()/pickGeometry()/document rectangle query and all native measurements/bounds refer to original native entries only. Cloth contributes no native ref, face, hit, native bounds, fit inventory or exact CAD authority. Visually nearer cloth can cover a native Surface while native picking still finds it; explicitly disclose that limitation. fit() may exclude cloth extent and clip it; caller supplies a camera covering both, without an implicit sheet-camera adjustment. No native sphere/collider identity or cloth/Surface collision certification follows from shared depth.

## Owned paths

packages/barocss-viewer/src/cloth-frame.ts for pure own-data/copy/topology/identity/unit adaptation; thin Viewer entry/state/private cache and retaining-route changes in src/index.ts; package README. A new bounded examples/viewer-cloth-scene/{app.js,index.html,server.mjs,README.md} exercises public bridge with authentic original CAD Surface and public Physics /cloth state0/60/240. No root/lock/GPU/Physics source edits. No new public subpath/package dependency is necessary: Viewer does not import Physics, the example consumer does. #981 owns the separate meaningful host/playback controller; this example has an explicit Run proof action, no RAF simulation loop or product playback controls.

## Required one actual consumer acceptance

Affected Node22 Viewer build and one short compiled HTTP/Chromium WebGL2 flow. Use genuine public @barocss/physics/cloth states0/60/240, authentic compiled CAD/native qualified Surface, one context/shared target. This is bridge consumption, not a repeat numerical producer campaign. Independently witness input typed arrays and accepted getState bits/topology, one metre conversion, changing actual cloth pixels, both native/cloth shared-depth camera directions, and original native source/IDs/UV/bindings preservation.

Verify copied inputs/results, signed zero, canonical topology, same-step exact no-op, changed-equal/stale/different layer/context/revision, unknown/count/typed/sparse-like/accessor/NaN, late GPU allocation or delegated F32/area refusal retention. Test clear/reset0; camera, native pose, resize, visibility refusal and retained visible request; material and real256-particle coexistence through FrameV1; source replacement success dropscloth and failed generation preservescloth; context-loss metadata retention/refusal and double disposal, seven resource classes0, GL0/console warnings/errors0. Record first failure and narrow repair.

Measure only actual Viewer submission wall time around setClothFrame with warmup and a declared bounded set of 30 distinct accepted step submissions, plus optional separately labelled completion wait. Do not report same-step early-return samples as real GPU submission timing. Do not attribute gl.finish wall time to GPU execution time. Fixed derived upload10008bytes comes from GPU contract; validate actual array lengths/source rather than claim physical memory or FPS. No broad solver/time/convergence/GPU throughput campaign.

## Viewer owner decisions fixed before code

1. Exact nine-field ViewerClothFrameV0 with layerId/count literals and copied typed arrays; tag regex1..128.
2. No extra ±10m source-position restriction; finite original positions plus converted scene ±1000 and public GPU geometry checks.
3. Strict typed-array own-index-only admission with ordinary ArrayBuffer views; shared/custom/accessor/extra inputs rejected.
4. Viewer same-step original-bit idempotence returns early after complete validation.
5. One visible qualified Surface/noCurves total first profile; hide requires cloth clear.
6. Active-cloth FrameV1 preserving present routes, explicit null accept/clear, dedicated material/particle compatibility.
7. Native-only picking/fit/bounds disclosure and context-loss retained CPU metadata until disposal.
8. Proposed thin pure helper and bounded public-producer acceptance example; #981 remains separate playback.

Source pointers: GPU cloth-layer.ts (ClothLayerV0 and prepareClothLayer), primitive-scene-renderer.ts:38,218..279,296..344; GPU README:1147..1198. Viewer index.ts present:597..724, accept:752..770, clear/fluid/material:870..965, motion:1000..1077, visibility:1205..1230, camera:1477, selection:1675..1708, getState/dispose:1714..1738. Physics cloth/types.ts is the exact public producer data shape. All pointers reflect base2503 before active #987 edits.
