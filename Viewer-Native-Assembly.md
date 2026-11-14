# Viewer #997 — atomic selected native assembly contract

Status: **native implementation and actual author verification complete; separate Integration pending**. Parent049a1c399d2b07a259c622f0f856a14b5c8d8be7 → author9d3eda0953ab6f414805ce03a973e1758f171eed. [Native receipt](https://github.com/barocss/barocss/issues/997#issuecomment-6083190136) records seven owned paths, first five-package build plus source-found admission repair/rebuild, first actual compiled original-file flow, independent world/query/upload proofs,22main refusals/prior980cloth retention/reset, oneinitialposed presentation, actual posed-only valid-native bounds and URL races, normal onecontext/GL0/resources0/console0, separate source startup/loss/CPUinspection. Compiled0ownsrc/160owndist and source194ownsrc/0owndist remain distinct. First extra instrument/API error-name assumptions are preserved, not product failures. #997 remains OPEN; Integration must adopt980 before997. No assemblyeditor/mates/32display/physicalprecision/publication claim.

The specification below was frozen before code in6082584629 and Wiki e8e1e27. Start independent `codex/issue-997-viewer-assembly` from clean author049a1c399d2b07a259c622f0f856a14b5c8d8be7; that parent includes the native980 cloth bridge.987/1020/980 separate Integration remains pending. CAD863/876, Loader875 and GPU874 providers are adopted ancestors. No upstream backend, Planner approval or new Issue is required.

## User result and public shape

Load one complete validated native assembly and explicitly choose1..4 existing instances. Show original local Surface/Curve previews at authored hierarchy world placement on one Viewer canvas. A list maps each qualified hit to current instance/parent/ancestors/full original reference. A revision-pinned read-only query reports original-local versus assembly-space mm points. Replacing a parent placement revision is one complete atomic scene admission.

```ts
export interface ViewerAssemblyLoadOptions {
  native: NativeLoadOptions | ViewerNativeCurveLoadOptions | ViewerNativeCurveLoadOptionsV1;
  basis: 'authored-xyz-matches-rhyup';
  instanceIds: string[];
}
export interface ViewerAssemblyInstanceBinding {
  ref: ViewerGeometryRef;
  assemblyId: string;
  assemblyRevision: number;
  instanceId: string;
  parentId: string | null;
  ancestors: string[];
  reference: CadGeometryReferenceV0;
  localMatrix: CadAssemblyMatrix;
  worldMatrix: CadAssemblyMatrix;
  displayPose: ViewerGeometryDisplayPose;
}
export type ViewerAssemblyPointQuery = CadAssemblyInstancePointQuery;
export type ViewerAssemblyPoint = CadAssemblyInstancePointResult;
// Viewer methods
loadAssembly(input: CadAssemblyResult, options: ViewerAssemblyLoadOptions): void;
queryAssemblyInstancePoint(query: ViewerAssemblyPointQuery): ViewerAssemblyPoint;
// Additive copied state
assembly: CadAssemblyResult | null;
assemblyInstances: ViewerAssemblyInstanceBinding[];
```

The load options are exactly3own enumerable data fields on Object.prototype, no accessors/symbols/extras. Native options use existing Viewer exact field/budget/version admission: sourceVersion0/countU,V2..17, optional v0/v1Curve sampling; unitsPerMillimeter is not an input field and is fixed1 when delegating to Loader. IDs are dense own unique existing ASCII authored IDs,1..4, in caller order; no sparse/extra/accessor entries. Native assembly admission delegates public validateCadAssemblyResult followed by structuredClone, preserving original source/signed-zero data and rejecting forged report/reference/matrix snapshots. Native32instances/fourparts/depth16 remains distinct from display1..4. Full embedded documents and sources remain authoritative; the result does not claim original Assembly JSON wire text or content-history certification.

## Original projection, namespace and candidate pose

For each selected instance, resolve its current embedded document and full native reference with public resolveCadGeometryReference. Call public prepareBaroCadDocumentPrimitiveNativeRefsV2 with that original document, one reference.bodyId, fixed1unit native options and the explicit basis. Verify returned document/asset revisions/body/geometry/frame provenance against the full reference and original model/source before accepting its one preview. No truncated native Model, rewritten source/IDs/UVs/domains, fake packets, baked world coordinates or geometry caches as authority.

Display modelId is `assembly.` followed by two lowercase hexadecimal digits for each original instanceId ASCII character. This is injective, order-independent and≤105characters for48authored bytes. Original geometryId stays the Surface/Curve ID. Namespace is current-scene display identity; exact native inspection separately pins assembly ID/revision/full reference. Repeated original parts therefore have distinct refs. Selected list order is caller order; renderer retains existing Surface-first/Curve-next draw grouping.

Derive one normalized XYZW quaternion from validated world row-major rotation (trace/largest-diagonal algorithm), translation=[m3,m7,m11], scale=[1,1,1]. Require finite nonzero quaternion norm and reconstructed rotation within1e-9 of the native rotation block. Do not add Euler angles, axis-convert, silently rebase or repair unsupported transforms. Actual GPU display translation limit is±10000mm even though native world capacity is larger; refuse outside it. Transformed display vertices must be finite within±1000scene units, with mmToSceneUnit applied once after rotation/translation. Preserve complete native matrices unchanged.

Represent these authored derived display poses in getState.geometryMotion, with basis part-xyz-matches-rhyup, contextId viewer_assembly, timeSeconds0, targetId equal the display namespace, one complete entry per admitted instance. `motion` is null. These copied poses are observations of authored placement and cannot be overridden by Motion methods in this mode. Each assembly binding includes its copied displayPose.

Candidate Surface validation must use the initial candidate transform, avoiding an intermediate unposed bounds admission. Validate original packets, Curve sample versions/counts, aggregate existing Viewer/GPU budgets and posed points before fitting. Initial `fittedCamera` uses the posed selected display geometry; it is a display fit, not a new certified native assembly hull/bounds API. Prepare all data/camera then call one qualified `present` with candidate geometryMotion, no selection, no hidden refs, particles:null/materials:[]/cloth:null. GPU handles remaining preparation/F32/resource limits. Commit source, refs/bindings, camera/poses/selection/derived reset only on GPU success. A failed candidate retains every old field/pixel/resource, including active980 cloth and its native/material/particle scene.

## State, compatibility and lifecycle

Successful load stores the complete owned assembly and selected bindings; native/modelSet/document=null, documentBodies=[], legacy measurement fields=null, motion=null, authored geometryMotion populated; visibility starts all admitted refs and primary selection null. Material/fluid/cloth metadata clears only after successful presentation. Increment sceneRequest only on success so successful synchronous assembly load supersedes pending native/document/model-set URL generations. Failure does not invalidate an otherwise pending URL request. Existing successful generic/native/model-set/document loads and clear reset assembly/instances only after their GPU success. There is no new Viewer assembly URL wrapper; caller can use public Loader875 then this synchronous command.

Camera/orbit/pan/zoom/fit/fitGeometry, visibility, approximate current Surface/Curve picks and primary selection carry authored poses through qualifiedV2. Hidden refs stay in the copied instance inventory; existing hidden-selection refusal and blank-all behavior stay. Pick-kind filters/opaque occlusion remain. Display-motion applyMotionFrame/applyGeometryMotionFrame and resetMotion explicitly refuse while assembly is loaded, even a nominal reset. No native member editor,32display/mates/scale/exploded view/multi-highlight/Shell renderer is implied.

Non-null fluid/cloth frames refuse in assembly mode. Null layer clears are usual live no-ops because assembly generation has cleared them. All setSurfaceMaterial calls (including null) refuse in this first assembly profile; no unsupported coexistence claim. Legacy measureNativeSurfacePoints/measureNativeCurvePoints/measureNativeSurfaceCurvePoints/measureNativePoints/projectNativePoint refuse with guidance to the revision-pinned command. Document original-bound methods remain document-only. Existing nonassembly behavior remains unchanged. Internal original-model lookup for Curve picking resolves selected instance’s full reference and original compiled asset, not a sampled or posed model.

`queryAssemblyInstancePoint` calls live(), requires accepted assembly, exact own five native query fields and an admitted instanceId (whether currently visible or primary-selected does not affect read-only source inspection). Delegate public CAD query for exact assemblyId/revision/reference, domain/parameter/budgets and copied local/world result. Unadmitted instances refuse even if present in full native assembly. Caller query/result mutation cannot alter accepted state. Return native public certification/report unchanged; no Viewer screen precision or physical certification. Query changes no state/pixels/camera/selection. Source-only inspection remains available after context loss while CPU assembly metadata remains; disposal rejects queries and clears assembly/instance/derived pose metadata. Context loss refuses GPU presentation/picks/read but retains CPU source/bindings until disposal. Dispose remains idempotent and releases existing resources, preserving caller canvas/network/Loader ownership.

Viewer option/candidate/unsupported-mode failures use RangeError; CAD/Loader/GPU provider errors retain original type/code. No new error-code subsystem. Getter/symbol/sparse/unknown/duplicate/empty/over-count/stale/foreign/native-report/matrix/unsupported geometry/sampling/budget/translation/scene-bound or allocation/presentation refusal must be atomic.

## Exact ownership and actual acceptance

Own packages/barocss-viewer/src/assembly.ts (pure copy/projection/quaternion/bindings), thin src/index.ts and packageREADME, and new examples/viewer-assembly-scene/{app.js,index.html,server.mjs,README.md}. No manifest/config/root/lock/GPU/CAD/Loader/Physics changes. Helper and example agents have disjoint paths; main owns final connection/build/browser evidence. No new dependency or public subpath is needed.

Node22 affected Viewer build plus one actual compiled HTTP/ChromiumWebGL2 flow. Public Loader reads the original4207-byte GPU874 revision0/1 fixture files. Default selected child/surface_grandchild/shared_root/asset_b_instance from6native instances; genuine shared original Curve and distinct asset identity. Public-name ordinary source mode and test-only transitive publishConfig compiled mode stay distinct, each with input audit. Check original source/UV/domain/signedzero, four qualified screen hits/readable bindings, copied original local/world matrices, independently computed local/native and world query points and actual uploads matching native matrices*mmScale once. Parent revision edit changes only descendants' placements/pixels; unchanged roots/native parts remain.

Exercise exact options/getter0/count/IDs/ref/report/matrix/unsupported/sampling/translation/scene bound and controlled late GPU failure retention. Specifically attempt failed assembly replacement from active genuine980 cloth, then successful assembly reset; verify old API mode refusals/null layers, visibility/selection/filter/camera/fit, stale revision/foreign/unadmitted query, query read-only copies, pending source-URL success supersession and failed-load retention, successful later native generation/clear. Normal onecontext/GL0/sevenresourceclasses0/consolewarnings-errors0; separate actual contextloss copiedsource/query/refusal/dispose. Preserve first failures and narrow repairs, immutable author/parent and separate serial Integration receipt before Issue closure. No producer replay, broader numerical/packed/parity suite, product push/PR/pack/publish/release.

## #997 atomic assembly code available — 2026-10-10

Exact049a1c39→9d3eda09/one commit/seven matching bases and child blobs merged once at **4fe222481207afac1a2c2725f3b329e041498602**. Actual980 is an ancestor. loadAssembly/copied assemblyInstances/revision-pinned queryAssemblyInstancePoint validate complete original bindings and present one posed camera/scene before committing state. Current GPU bounds/Float32 guards remain. Immediate Viewer/Planner notices were tool-accepted. Current Node22 Viewer tsc passed first0,4.352s. [Root receipt](https://github.com/barocss/barocss/issues/997#issuecomment-6093995397), [pending current source/compiled/GL/matrix/context/lifecycle](https://github.com/barocss/barocss/issues/674#issuecomment-6093995333).

Native compiled source0/dist160 and separate source194/dist0 startup/context proof remain distinct. Native posed-only extent1250.1→target800.05/32894 pixels,22 atomic refusals, original matrix witnesses and normal disposal passed within the frozen selected1..4 display scope. Source-review pose correction preceded browser execution; additional observer carrier/AbortError.name assertion repairs are retained. Visibility-assisted individual hits do not prove simultaneous visibility or exact picking. Current Root browser/context/file checks were not run. Existing #998 now has its actual direct parent code; later provider alignment is audited separately without repeated GPU adoption. Active Viewer work was preserved.
