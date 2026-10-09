# Viewer Module Plan

## Current delivery roadmap — 2026-10-09

Execute Viewer manages this roadmap, prepares GitHub Issues, freezes specifications before code, implements in an independent worktree and updates the [Viewer contract and evidence ledger](Viewer-v0-Contract). Planner receives an informational notice when a new Viewer issue is created. It is not an assignment or approval gate. Sole Integration alone writes local `develop` and records each separate merged-head acceptance. Completed native implementation, local integration, actual consumer verification and publication are distinct stages.

The product goal is a usable compiled `@barocss/viewer` consumer with original CAD identity, a visible viewport and clear accepted versus staged state. The current supported geometry is 1..4 qualified Surfaces/Curves on one canvas and WebGL2 context. Source0/native CAD data remains authoritative; display poses, sampled picks and labels are derived. The roadmap advances actual user tasks from CAD [#529](https://github.com/barocss/barocss/issues/529), assembly [#538](https://github.com/barocss/barocss/issues/538) and the [own 3D library goal #660](https://github.com/barocss/barocss/issues/660). A bounded Viewer child does not close those full product epics.

## Current delivery status

| User task | Current bounded scope and delivery stage | Evidence |
| --- | --- | --- |
| Open and inspect native geometry | Native source, explicit wide Curve sampling, qualified model sets, selected document bodies and bounded URL transactions | #738, #759, #790, #840, #894; exact receipts in contract ledger |
| Navigate and choose visible objects | Camera controls, approximate Surface/Curve picking, visibility, single-object fit, original one/body-set hull fit and canvas-focused F/Escape | #731, #737, #800, #844, #906, #912, #916 |
| See identity and edit display pose | Four-body list/properties, X/Y/Z mm, Y yaw degrees and uniform scale; original source/bindings stay separate | #935, #942, #955, #957 |
| Move with a pointer | DOM preview then selected display translation; cancellation/refusal retain accepted scene | [#962 integrated](https://github.com/barocss/barocss/issues/962#issuecomment-6077720113), merge `2fbf939f1a97996b91e7b0bb3e8fe76c2f2d9c27` |
| Rotate display Y yaw with a pointer | Native and local Integration complete; physical Surface/Curve drags, numeric bounds and staged state retention passed; wider native cancellation/stale/left-marker evidence preserved | [#969 native](https://github.com/barocss/barocss/issues/969#issuecomment-6078897482), [extra actual flow](https://github.com/barocss/barocss/issues/969#issuecomment-6079087191), author `8d3979059b43a34c31460f218ace78c301cde951`; [Integration receipt](https://github.com/barocss/barocss/issues/969#issuecomment-6079311875), merge `2c7c00dce40390e834ec40b85f3490ba9797e550` |
| Select only eligible Surface/Curve kinds | Native implementation and actual query/host/occlusion flow passed; separate Integration pending | [#977 native receipt](https://github.com/barocss/barocss/issues/977#issuecomment-6079425315), author `4f16272a2b40275ea7d9bf1938a3d54062dfd54a` |
| Native labels and extra display layers | Original Curve arc-length/Surface-area examples; qualified Surface materials and bounded Physics particle consumer | #898, #902, #869, #880, #885, #851 |

The active issue is **#977, native implementation and actual consumer verification complete; separate serial Integration pending**. #969 is closed with a separate native and merged-head acceptance. #977 uses independent core/API and host/UI work with disjoint file ownership; the Viewer owner combines the result and runs one actual consumer flow. Keep native and local Integration stages separate. Shared render manifest/kiosk changes and other module checkouts remain under their owners.

## Delivery 1: eligible Surface/Curve selection filters — #977

**User result:** a user can select only Surfaces or only Curves without hiding the other geometry. This is the bounded UI-04 selection-filter gap; the full multi-selection requirement remains later.

[Issue #977](https://github.com/barocss/barocss/issues/977) freezes `ViewerGeometryPickOptions` with optional `curveTolerancePx` and `kinds`. Omission preserves both kinds; an explicit dense array admits 0..2 unique `surface`/`curve` values. Candidate eligibility changes before depth ordering. Excluded visible opaque Surfaces still occlude Curve hits. The query does not change selection, camera, geometry, source or pixels. Ordinary Surface-only `pick()` stays compatible.

The existing document-body host adds All/Surfaces/Curves selection controls. It keeps the complete list and visibility/fit controls. Ineligible Select buttons disable. A filter change resolves the host draft, and an ineligible current selection clears its handles. Filter preference remains a DOM choice across Reload/Clear; it is not saved native source or a persistent Viewer state field.

**Dependencies:** current public Viewer/GPU/CAD/Loader APIs are integrated; no new backend is needed. Duplicate searches found no matching Viewer filter card. Owned paths are the Viewer package and existing document-body example; the Issue lists exact scope and input/refusal/lifecycle rules.

**Native result:** [#977 receipt](https://github.com/barocss/barocss/issues/977#issuecomment-6079425315) records the actual passed scope and first test-setup repair; immutable author `4f16272a` is ready for sole Integration. The local author worktree is clean.

**Acceptance:** one Node22 affected Viewer build and one actual compiled HTTP/WebGL2 flow with four qualified original bodies. Compare old/All picks, each kind and empty kinds. Exercise a real Surface-occluded Curve. Read-only query snapshots and pixels must remain. Sparse/accessor/unknown/duplicate kinds refuse without getter execution. The real dropdown updates canvas/list eligibility and handles. Existing numeric/Move/Y-yaw controls work for allowed bodies. Record one context, GL0, all seven owned resource classes0 after Dispose and no browser warnings/errors. Native and merged-head receipts are separate.

## Delivery 2: caller-selected original-body fit set — existing #987

**User result:** choose two through four current visible bodies in the document list and frame their original native hulls together, without changing the single primary selection. The public library operation is already integrated [#912](https://github.com/barocss/barocss/issues/912#issuecomment-6072183088); the missing result is a usable host workflow. [Existing #987](https://github.com/barocss/barocss/issues/987) is selected by the Viewer owner as the next ready scope after #977, ahead of larger assembly API work. It introduces no new bounds/GPU API and does not claim UI-04 multi-highlight selection.

The [author-frozen contract](https://github.com/barocss/barocss/issues/987#issuecomment-6079692112) owns only the body-list example and README. Row membership stores copied qualified ref/body binding/document revision/host epoch and starts empty. Fit membership is independent of pick filters and primary selection. A visible Surface may remain in the fit set under Curves pick mode. Membership changes resolve the host pose draft/gesture with a readable notice, while accepted source/poses/camera/visibility/selection remain. Hiding removes the member; showing does not re-add it. Successful Reload/replacement clears members by epoch, failed load retains them. Clear/context loss/dispose clears and disables controls; stale detached row actions refuse.

`Fit set` enables only for 2..4 unique current visible members. It refuses unresolved numeric draft text and revalidates every original token before calling exactly `fitNativeDocumentBodies({refs,documentRevision})` in inventory order. Success changes camera/pixels only; invalid count/duplicate/foreign/hidden/stale/Viewer refusal retains the accepted boundary. Whole-scene and per-body Fits keep their separate meanings.

**Acceptance:** Node22 affected Viewer build and actual HTTP/WebGL2 on the authentic four-body document. Actual checkboxes form a Curve+Surface set; primary selection and all source/pose data stay. Independently project all16 original hull-box corners under current display poses into the new camera. Verify the set still includes a Surface under Curve pick mode, draft refusal, 0/1 disabled capacity, hidden removal, Clear/Reload, stale callbacks/revision refusal, one context/GL0/resources0/browser warnings-errors0. Current stage: **exact specification ready before code; queued after #977 Integration**.

## Delivery 3: original native assembly instances in Viewer

**User result:** open an actual authored assembly, explicitly choose a bounded set of instances, see their hierarchy/world placement in one viewport, select the correct instance and inspect its original part reference. This advances ASM-01/02 and UI-05; it does not complete mates, native editing or full assembly capacity.

**Available providers:** CAD #863 native assembly and #876 member transactions; neutral Loader [#875](https://github.com/barocss/barocss/issues/875#issuecomment-6066629466) exports `parseBaroCadAssembly`/`loadBaroCadAssembly`; GPU [#874](https://github.com/barocss/barocss/issues/874#issuecomment-6079202709) is closed and integrated at `5e79457b37817d2a855940ab9b15b1c351e5be4d` with actual four-selected-instance source/world-matrix/upload/pixel/refusal proof. Authentic 4,207-byte revision0/1 files and hashes exist. This is a real provider change, not an assumed Viewer API.

**Current Viewer gap:** `ViewerGeometryRef` and source loading still own Surface/Curve primitives. Viewer has no public assembly load/state/binding API. GPU #874 is an example adapter; package code cannot depend on its private test functions. Before creating the implementation child, choose the minimum legitimate Viewer composition path and freeze it in Issue/Wiki. A host-only example can use public calls only if its source/frame replacement and refusal guarantees are honest; an atomic Viewer facade must stage a complete native-qualified candidate through the existing GPU transaction, rather than claim atomicity for two fallible public calls.

**Source audit:** existing public `loadModelSet`/`loadDocument` commits unposed geometry before a separate fallible `applyGeometryMotionFrame`. Two calls do not preserve the old assembly/source/frame if the pose call refuses. GPU v2 has a one-call native/pose transaction, but bypassing Viewer would not deliver a Viewer consumer. The minimum new seam is a complete original-instance candidate with its initial derived pose, accepted through one Viewer presentation transaction. Reuse document-native projection by exact body reference; do not fabricate a shortened native result.

**Contract questions to resolve from source:** explicit 1..4 selected instance IDs versus all native members; qualified display alias and original complete part reference; proper authored XYZ/mm basis and one unit conversion; original world matrix versus derived unit quaternion; repeated/shared part identity; parent/revision invalidation; local-native measurement versus assembly-space point query; source authority and copied state; visibility/selection/fit; pose reset/overlay policy; replacement/clear/dispose and original API compatibility. Never equate native32 capacity with four displayed instances or drop unselected members silently.

**Acceptance:** reuse the two authentic upstream files without repeating producer campaigns. Actual compiled Viewer/HTTP/WebGL2 shows four selected instances from six, one context, correct hierarchy edit, qualified hits and original parts/ref retention. Independent native world-matrix witnesses must agree with displayed positions. Wrong/duplicate/>4 selection, forged/stale source and one actual render refusal retain the promised accepted stage. Normal Dispose releases resources. Only then record the bounded consumer as delivered.

## Delivery 4: filled native Shell viewing and shared depth

**User result:** see real filled Shell leaves, holes, separate components and their true boundary paths with original identity in one depth scene. This is a distinct data family from untrimmed Surface packets.

GPU [#908](https://github.com/barocss/barocss/issues/908#issuecomment-6079171142) is closed and integrated at `38ff3bcc1bfa16aa979e80f050cf8a36ed152892`. Its public `mountBooleanShell`/`BooleanShellRenderer` accepts one complete #896 native mesh, explicit camera and its own context. Five actual cases cover hole/component/empty/distance-edit results, true sampled edges, refusal/context loss/resources. The current Viewer does not consume that backend.

Existing [GPU #941 native receipt](https://github.com/barocss/barocss/issues/941#issuecomment-6079499385) now records author `abe3b5076dbf7d99049604b7c780618a8e8a5fed` from parent `2c7c00dce40390e834ec40b85f3490ba9797e550`, an affected GPU build and actual shared-depth file/native/WebGL2 flow. The native branch exports `mountBooleanShellScene`/`BooleanShellSceneRenderer`, schema/version0 and 0..4 complete entries qualified by `graphId`, `graphRevision`, `featureId`, `outputSlotId`, with explicit color/edges and one scene camera/conversion. Aggregate profile is 1536 vertices/1152 triangles/768 paths/320 faces/32 Shells. The depth control is independent of draw order at separated depth; equal-depth ties stay order-dependent. GPU checks tuple uniqueness and native mesh validity, while the caller owns association to the actual CAD graph. GPU #941 is now CLOSED and locally integrated at `5009d18b871d1178e5655be39fcaddaddcd86061` with the native author as direct second parent. The [separate merged-head receipt](https://github.com/barocss/barocss/issues/941#issuecomment-6079601746) records affected GPU build and actual nine-case/six-refusal WebGL2 flow, including near/far overlap in both draw orders, faces-before-edges, atomic retention, context loss and resources0. The actual scene exports exist in local develop. A Viewer Shell API/consumer remains a separate contract and implementation. Reuse this issue/backend; do not synthesize Surface packets or infer native union/picking from it.

**Before Viewer implementation:** inspect #941 native author, actual browser result, local merge and exact public DTO. Freeze source/F64/UV/face/Shell/edge ownership, qualification, raw XYZ/mm conversion, camera/edges, aggregate budgets, empty scene, atomic update/options/resize, context loss and disposal. Admission must retain complete native meshes and refuse unsafe candidates; it must not truncate or weld topology.

**Acceptance:** actual authored file → current native leaves → Viewer → own WebGL2 shared depth. Show overlap depth, genuine holes/two components/empty output and independent leaf edit. Validate original ID/source retention, one atomic malformed/allocation refusal and all owned resources0. CPU buffers or an external renderer image do not substitute for this Viewer proof.

## Delivery 5: caller-owned visual cloth frames — existing #980

**User result:** a caller applies the measured pinned-sheet Physics frame beside an original CAD Surface in the same Viewer/depth scene, while the host owns time and controls. The existing [Viewer #980](https://github.com/barocss/barocss/issues/980) is an interface proposal; reuse it. [Physics #978](https://github.com/barocss/barocss/issues/978) is the CPU-world producer, [GPU #979](https://github.com/barocss/barocss/issues/979) is the derived mesh backend, and [Physics #981](https://github.com/barocss/barocss/issues/981) is the separate actual demonstration. Do not mistake #978 for a delivered Viewer consumer.

**Actual provider stage:** discovery [#825](https://github.com/barocss/barocss/issues/825#issuecomment-6079444225) is closed/integrated at `c87a64b5c576c27ec2693052fb457a83b65e337c`. Its XPBD8×2 experiment proves the bounded numerical profile and real CPU repeat, not a public cloth world or GPU/Viewer API. The genuine source topology is 17×17, 289 vertices/867 metre coordinates, 512 triangles/1536 U16 indices. Physics [#978 native candidate](https://github.com/barocss/barocss/issues/978#issuecomment-6079678124) now delivers `createClothWorld` and copied state on aggregate `f217cd7060a22f44fcfa6612d701e5bf3e432942` → `22601b55f54f6d6de3d3dca83918525c0ddaba48`: compiled public import/source checks, exact0/60/240 position-and-velocity match, copied arrays, numerical/refusal/reset/dispose gates passed. Its actual type has opaque string `sceneRevision`, stable indices and metre arrays; the host supplies Viewer layer/context tags. #978 remains OPEN pending separate local Integration. GPU #979 has a frozen input/frame contract and active implementation; no native functional/Integration receipt is established here. Viewer #980 still waits those adopted public dependencies.

**Interface preparation:** [Viewer requirements in #979](https://github.com/barocss/barocss/issues/979#issuecomment-6079579164) distinguish copied metre authority from derived scene-unit/F32 display data. The Viewer converts `positionsM * 1000 * mmToSceneUnit` once and retains the metre frame independently. Simulation context/revision/step and immutable fixed topology stay separate from native CAD IDs. The same-step frame must be bit-identical; older/changed-same-step data refuses; a different opaque context/revision needs explicit clear/replacement. Null clears the cloth layer/cursor while keeping native state. Successful native replacement/clear/dispose drops cloth; failed candidates retain the accepted boundary.

**Backend gate:** [GPU #979's before-code contract](https://github.com/barocss/barocss/issues/979#issuecomment-6079665999) now freezes `ClothLayerV0` with plain binary64 scene-position arrays, exact canonical1536 indices and separate layer/context/revision/step tags. Viewer converts metre input once. Additive complete `PrimitiveSceneFrameV1`/`updateFrameV1`/`frameV1` carries native scene/options/materials/particles/cloth atomically; `setClothLayer`/copied `clothLayer` are separate layer operations. Exact v0 full replacement clears cloth, while retaining setters/resize and frameV1 carry it. Equal-identity same-step data is bit-identical; identity reset is explicit. GPU refuses nonfinite/zero-area original or F32 triangles and cancelling vertex normals instead of silently repairing them. Appearance is fixed opaque/two-sided; native picking remains unaware of cloth occlusion. These names are a frozen native implementation contract, not delivered exports until author/actual/Integration receipts exist. #980 must use the preserving frame route for its camera/pose/visibility behavior and disclose this selection limitation.

**Acceptance after delivered dependencies:** compiled Viewer and actual WebGL2 step0/60/240 metre conversion, original CAD/shared depth, both sheet faces, copied arrays, invalid/stale/idempotent controls, atomic retention and normal resources0. The host solver/playback and measured sampled triangle/sphere loss belong to #981's separate gate; submission CPU timing is not GPU completion or calibrated fabric quality. Freeze exact Viewer names/paths before code, after #978/#979 public/native/Integration receipts exist. Current stage: **planned existing Issue; consumer interface requirements recorded; implementation blocked on public producers**.

## Further requirements with explicit readiness gates

- **Keyboard cancellation and accessible controls (UI-08):** F/Escape exists for a focused canvas; an active DOM gesture needs a separately specified focus/Escape/cleanup path. Prepare a bounded child after the current pointer controls integrate. Verify actual keys on canvas, handles and text input; avoid clearing unrelated text drafts or changing accepted poses during cancellation.
- **Multi-selection (UI-04):** first agree a public GPU/Viewer highlight-set and qualified selection DTO, limits, ambiguity and visibility behavior. One selected-ref field or host-only array does not prove multiple displayed selections. Combine original fit-set #912 only after selection authority exists.
- **Topology selection (UI-03):** requires actual original face/edge/vertex providers and compatible display lineage; sampled Surface triangles and Curve IDs cannot be renamed native topology. Track the native/backend gates before an executable child.
- **Workplane/grid/snapping (UI-06):** requires a stated authored frame and actual native constraint/snap authority. Prepare only after the user task and backend contract are available; a decorative overlay does not close this requirement.
- **Larger scenes, performance and release:** current four-object and narrow prototype limits remain. Capacity/performance, broad deferred validation and registry publication need their own authorized requirements; no cadence or release change follows from this roadmap.

## Per-issue delivery procedure

1. Inspect current Wiki, existing Issues and fixed local public source. State the actual user gap, eliminate duplicates and check native/Integration/consumer dependencies.
2. Write the exact API/data/units/identity, supported count/profile, accepted versus staged state, refusal, lifecycle and actual acceptance in Issue and Wiki **before code**. Planned dependencies may have roadmap entries; executable Issues need a useful bounded result.
3. Implement one Viewer issue in an independent worktree with easylogic author/committer and GitHub login. Preserve all other module/shared work. Run the affected Node22 build and one short actual source/HTTP/WebGL2 flow; record first failures and repairs.
4. Record immutable author parent/head and concrete consumer evidence. Sole Integration adopts the exact delta once and runs separate merged-head evidence. Keep Issue open until its required integrated acceptance exists.
5. Update this roadmap and contract ledger from the actual result. Immediately select the next ready existing issue; if none exists, create the next useful issue from this roadmap after its dependencies and contract are ready. Inform Planner only of the created issue/link. If no requirement is ready, inspect changed dependencies without creating a nominal convenience API.

## Checkpoint and publication boundaries

Every delivered item must name its exact author/merge/receipt and supported user operation. A build proves compilation; an actual UI flow proves that flow; a local merge proves adoption. Neither implies npm publication, deployment or broad CAD quality. The full requirement backlog and old evidence remain preserved.

---

## Historical planning notes

## Actual Viewer665 integration checkpoint

GPU backend20cf8c2309c4dc0023ea02aac924510ade5768a5 preserves original1..4 packets inonecontext/depth. WholeViewer facade task6deb7875838eef8d36d27e81276b3be08c5e23e2 integrated2e8fd726424b5d5cd5a39ba1859cb6d5d1858769, four affected task/merge build/native-probe exits0 plus shortactualcurrentbrowser52166/52167. Original fullpixel/invalid-retention/disposal/native-source proof preserved, notclaimedreplayed. [Completion](https://github.com/barocss/barocss/issues/665#issuecomment-6052096324). This supersedes pending665status below; no npm/professionalclaim.

## Assigned composition SDK

Owner explicitly assigned [665](https://github.com/barocss/barocss/issues/665) to Execute Viewer. Product @barocss/viewer, independent public compiled SDK, owns onlynewpackage andexamples/viewer-scene. Status: active API/backend proposal andimplementation pending. Reference UI is a consumer; privateexistingcad-preview controller is not a dependency.

Default Viewer actuallyusesourGPU andexistingneutralnative Loader 658. Coremodel/source/qualified IDs/camera/selection/resourceAPI, optional UI widgets. Planned API createViewer/loadNative/setScene/fit/setView/pick/resize/getState/dispose, names frozeninclaim before code. Motionplayback lateractualadapter, not impliedbystaticobjects.

## Actual GPU boundary and ownership

Inspected public GPU mountMesh/MeshRenderer, mountMeshViewport/MeshViewport, prepareMesh/validatePreviewPacket andcameraAPIs. Singlepacketdraw/render-clearing mayrequireminimalpublicmulti-surface/renderpass composition; GPUownsthatcode. Viewerpostsconcretebackend proposal under665beforeprivatecopying orundocumentedpacketmerging. Onecanvas/context; no stacked canvas orfictitiousnativeidentity workaround. HeadlessViewerfacade mayproceedwhilelegitimateGPUdependency develops; finalown GPUbrowserproof waitsactualbackend.

## Data/frame/selection contract

Native source0 Loaderpath supports1..4 Surfaces/grid2..17; original source/model/controlcoefficients/domains/IDs/signedzero retained, Curvesclearlyunrendered. Surface packetright-handed Y-up/mm preservesXYZ; explicitscaleonce, no(x,z,-y)part face mapping appliedtoit. Otherformats/nativefaceDTO/source 1/2/docgraphs/assemblies requireseparatefuturecontract.

DisplayallacceptedSurfaces together, independentqualifiedobjectselection. Originalgeometryunchangedbyfit/orbit/panzoom. Actualdisplay trianglepick/native-sourceassociation isapproximate, notcertifiedNURBS/BRepintersection. CameraFit usesactualdisplay bounds/frustum andexplicitplanar/near-fardegeneracyrules. Invalidload/view/displaycandidate preservesaccepted scene/camera/selection/resource state wherecontextavailable. Disposeonlyownedobjects/listeners/GLresources, notcaller Canvas/DOM/Scene.

## First actual checkpoint and later work

OneaffectedViewerbuild andone compilednativefile→realown GPUbrowserflow: twooriginalweighted/nonunitSurfaces visible together, fit/orbit/panzoom, eachobjectpick, metadata/native/source/UVretained, invalidretention, dispose/recreate. Actualframebuffer/state/sourceevidence plususableURL/screenshot; isolateduserhost. Broadvalidation/hardwareperformance/formats/paritynotclaimed.

LaterMotion/annotations/displaymeasurements/sectionplanes/explodedviews/extraformats/largescene/accessibility are plannedchildren. Canvas2D linking requires explicitlogical pixels/Ydown versus3D unit/frame contract. [Familybacklog](3D-Library-Backlog) · [Specification](3D-Library-Specification).
