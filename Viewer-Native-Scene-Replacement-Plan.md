# Original native scene replacement — existing1061

Current stage: native complete/actually verified at `f19bb2c728e46f58aae82819bf4a190ee9176f54` from1056parent5aabfacb; [receipt6085043693](https://github.com/barocss/barocss/issues/1061#issuecomment-6085043693). Separate serial Integration pending; Issue remains OPEN. Exact before-code contract6084692340/profile6084736175 and historical preparation below remain preserved.

## Historical Viewer owner preparation — existing native replacement card

Reuse this existing card; no duplicate Viewer Issue or runtime API claim. Read actual #1048/#1049 caller need and current Viewer998author81a1414c (and its prepared next uniform1056 contract). The owner records this card in the detailed Viewer roadmap while prepared1056 implementation is next. No Planner assignment/approval gate.

Viewer native/document/model-set loaders already admit complete geometry candidates before metadata commit, but subsequent pose, visibility, camera and material setters are separate transactions. #997 authored assembly stages its initial posed fit atomically; #998 stages current native Shell graph selection/camera atomically. Neither is a public whole native asset composition with caller display settings. Uniform1056 is another explicit source-authority mode, not that composition API. Existing GPU complete primitive frame can carry accepted particles/cloth/materials, but it does not establish original document/reference association or Viewer history/copy/layer mode; a new general transaction manager is unnecessary.

Before code choose the bounded supported native modes for the actual saved-asset caller (original document/source/model-set only unless another actual need is specified), exact selected1..4 current refs/binding/revision and units/basis. Preserve original authority and place/visibility/camera in the INITIAL complete candidate; forbid settings not actually supported. Explicitly choose appearance input later under1049 or exclude it from the first composition, including existing Surface selection-feedback/hidden-bound restrictions. Layers/assembly/Shell/uniform and SDF cannot silently enter a DTO that only promises original document primitives. Freeze copied public outcome/mode, whole-candidate failure and request generation/context-loss/disposal policy, and exact short caller acceptance. If the caller instead uses a limited compensation protocol, mark failure unavailable when restoration fails and do not promise atomic visible acceptance.

Future actual flow must originate from the Render Editor's real saved canonical documents and current asset/reference selection, independently check initial pose/visibility/camera, and consume a late setting/allocation failure retaining old native/current identity/pixels or truthful unavailable status. Provider native/actual/Integration and Render Editor application acceptance remain separate. Current #998 native consumer and #1056 exact single-Curve spec keep their scopes; this is preparation, not a frozen whole-composition API or implemented Editor Save/Open result.

Existing Issue/owner preparation: https://github.com/barocss/barocss/issues/1061#issuecomment-6084248445

---

## Viewer author before-code contract — native/document candidate with initial display settings

This existing card now owns the bounded provider implementation and exact contract. Current clean Viewer author base is1056 `5aabfacbd8d66a3d8a80a06518f3fc2dd5f6ec77`; native/actual1056 receipt6084614551 remains separate serial Integration. Existing public CAD/Loader/GPU providers suffice. No duplicate implementation card, new renderer, general transaction manager or Editor private dispatcher.

### Exact additive public API

```ts
export type ViewerNativeSceneSourceV0 =
  | { kind: 'native'; source: string;
      options: NativeLoadOptions | ViewerNativeCurveLoadOptions | ViewerNativeCurveLoadOptionsV1;
      basis: 'authored-xyz-matches-rhyup' }
  | { kind: 'document'; result: CadDocumentResult;
      options: BaroCadDocumentPrimitiveOptionsV2;
      bindings: BaroCadDocumentPrimitiveBindingV2[] };
export interface ViewerNativeSceneReplacementV0 {
  version: 0;
  source: ViewerNativeSceneSourceV0;
  display: {
    motion: { frame: ViewerPoseFrame; bindings: ViewerGeometryMotionBinding[];
      basis: 'part-xyz-matches-rhyup' } | null;
    visibleGeometry: ViewerGeometryRef[];
    camera: MeshCamera | null;
  };
}
replaceNativeScene(input: ViewerNativeSceneReplacementV0): void;
```

Envelope and each source/display/motion record have exactly the shown own enumerable data fields. Dense ordinary arrays, no symbols/accessors/extra fields. version0 only. Native uses exact original Source0 text (nonempty,≤65536codeunits/UTF8bytes), existing native options/profile limits and explicit authoredXYZ/Y-up basis; public parseBaroCadSource always uses unitsPerMillimeter1. Document uses complete validated/copy-owned original canonical CadDocumentResult and public prepareBaroCadDocumentPrimitiveNativeRefsV2 to REBUILD previews from each original asset source. Its public native parse options require unitsPerMillimeter1; basis must match the explicit public authored-xyz contract. Source-native0/1 adaptive Curve profiles remain explicit. No Uniform DTO0/1, model-set result, assembly, Shell, SDF or foreign packet inputs.

First supported subset is native Source0 and canonical document, including its selected original multiple assets. Existing model-set projection checks identity/owned previews but does not reconstruct every supplied Surface packet from source; this operation does not silently promote that boundary to whole-original-source admission. Future model-set composition needs a separate frozen source-rebuild or explicitly limited contract.

### Authority, exact pins and inventory

Native display refs keep compiled Model name/original Surface or Curve ID. Complete native source/model remains original, including unrendered objects under existing Loader admission; admitted display inventory must contain1..4 objects. Document options select1..4 bodies using current public bodyIds rules; complete document/compiled assets remain copied. Display modelId is assetId with '-' encoded as '.', geometry ID remains original. No source alias/retag/geometry union.

Document source.bindings must contain exactly one expected public binding for every selected projected body, unique bodyId, unordered exact equality with rebuilt current bindings. Each binding has exactly10 own fields: documentId,documentRevision,nativeFrame,bodyId,assetId,assetRevision,sourceFrame,modelId,geometryKind,geometryId. Binding.modelId is ORIGINAL compiled Model name; display ref.modelId is the asset namespace and must not be compared as if they were identical. Wrong/stale document or asset revision, body association, model/kind/ID/frame refuses even if display refs are unchanged. Caller can obtain these expected pins from the already public document projection; no new wrapper/query authority.

Pins preserve declared revisions/association, not content hashes/history. Deliberately changed source coefficients with all declared revisions and binding fields unchanged are a new caller-supplied current snapshot; Viewer cannot certify historical freshness. Source0 has no invented document revision token. Original native CPU queries remain local; display poses do not edit source coefficients.

### Complete initial display candidate

Motion null means identity/no Motion state. Non-null is the existing copied Geometry Motion frame with1..4 targets, time0..3600seconds, translation±10000mm, scale0.001..100 and quaternion norm tolerance1e-9. Exact one-to-one frame/target/ref bindings cover EVERY admitted object, including hidden ones. Validate with existing parsers against candidate inventory, not previous Viewer state. Motion basis is explicitly partXYZ/Y-up.

visibleGeometry is a unique0..4 subset of candidate inventory; unknown/duplicate/foreign refs refuse. Hidden inventory stays admitted and participates in full motion validation/source/native authority. Check every posed Surface vertex and observed Curve point, including hidden ones, against finite abs(component)≤1000scene units. Apply display scale/rotation/translation in native mm then Viewer mmToSceneUnit exactly once. Initial posed candidates are validated in posed space; an unposed sample outside scene bounds may be legal if its admitted pose brings it inside. No premature unposed prepareMesh scene-bound refusal.

Explicit camera is public validateMeshCamera/copy-owned current camera; camera:null fits ONLY visible posed candidate display points. Null camera with all hidden refuses. All-hidden with valid explicit camera is supported: status remains existing inventory-based ready, visibleGeometry empty; fit still refuses. Fit is observed display bounds, not native hull/approximation certification.

### Atomic outcome, refusal and lifecycle

Validate live/sticky context first; parse envelope/source/options; validate/rebuild/copy original authority/pins; validate packet/sample totals (existing Surface4096vertices/24576indices,1..4total objects, one Curve sample0/1 version); validate full candidate motion/posed bounds/visible subset/camera before renderer call. Present ONE complete qualified V2 candidate with hidden refs/initial geometryMotion and explicit null selection/materials/particles/cloth. Reuse public current GPU update/mount and existing present() rollback; no later applyGeometryMotionFrame/setVisibleGeometry/setView sequence.

Commit native OR document/documentBodies, copied camera/geometryMotion/hidden state only AFTER GPU success. Existing getState fields are the complete copied outcome; no duplicate convenience snapshot API. Reset prior uniform/model-set/assembly/Shell, selections/measurements/legacy Motion/materials/fluid/cloth only on success. Increment sceneRequest after success only. A refusal retains prior accepted CPU identity/source/poses/visibility/camera/layers/pixels/resource ownership and pending URL eligibility. Accepted replacement supersedes held native URL; failed synchronous replacement lets it win. No Editor history/save mutation is owned by this provider.

Subsequent existing native/document inspection, select/visibility/geometry Motion/camera/fit/resize operate on accepted original inventory; their existing individual contracts remain. Initial replacement does not admit saved materials/lighting/options mutation/selection/particles/cloth. They are cleared, not silently restored. #1049 appearance remains later conditional work under highlight/hidden-bound rules.

The new generation marks its owned backend for retirement DURING actual context loss and preventsDefault for caller restoration. Retain copied original authority/poses/visibility/camera on CPU; existing pure native measurements can still use original CPU source under their existing state-update semantics. GPU operations/refit/project/pick/replacement refuse after loss/restoration; no automatic remount. A failed old/new generation leaves ownership marker unchanged; another accepted generation/Clear resets it. Dispose idempotently retires owned backend and clears this replacement generation's native/document/bindings/inventory/poses/selection/hidden/measurement state. Existing legacy loaders' unrelated lifecycle is not broadened. Lost GL deletion counters0 are not claimed.

### Paths and actual acceptance

Only packages/barocss-viewer/src/index.ts, packageREADME and NEW examples/viewer-native-scene-replacement/{app.js,index.html,server.mjs,README.md} are owned. Current private helpers may be reused in index without moving others' code. No manifest/config/root/render-editor/GPU/Loader/CAD files changed. Branch codex/issue-1061-viewer-native-replacement from exact clean1056parent. Core/API and new host/example have disjoint ownership; author owns final build/diff/actual receipts.

Affected Node22 builds and actual permitted HTTP/Chromium WebGL2 original native/source+canonical document-gpu-v2 fixture with two original assets/revisions/identical original IDs. Independent initial Surface/Curve poses/visibility/exact saved camera and actual GL uploads/mmScaleonce; native source/UV/domain/-0/current binding pins retained. Null-camera independently fitted visible posed union; hidden inventory retained and all-hidden explicit camera/nullfit refusal. Unknown/duplicate/stale binding revision/ref, wrong motion/quaternion/basis/scene bounds/camera/accessors0, old-mode late allocation retention (including real cloth), accepted mode reset, one presentation with old metadata until return, held HTTP success/failed generation, existing geometry/native queries/camera/Clear, normal onecontext/GL0/sevenresources0/actualconsole0. Separate source0dist and compiled transitive0src actual startup/loss/restore/refusal/Dispose. Preserve first assumptions/failures and narrow repairs.

No real Render Editor package/saved app file exists in this checkout. Provider actual fixtures plus restored display settings prove the provider seam; actual Editor Save/fresh Open/history acceptance remains #1048's independent consumer gate. No complete editor publication, SDF+CAD startup, global native precision, saved materials or whole application transaction claim. Keep1061 OPEN through native and separate serial Integration evidence.

Frozen receipt: https://github.com/barocss/barocss/issues/1061#issuecomment-6084692340


### Before-code document native option subset

Before implementation, freeze the document-native options subset explicitly: this first replacement uses the existing Viewer NativeLoadOptions/Curve0/1 fields plus required unitsPerMillimeter:1. CountU/countV2..17 and existing Viewer adaptive limits apply. Optional Loader nativeCapacity is not admitted by this command; unknown native option fields refuse. The TypeScript document options reuse the public provider type, but runtime support is this smaller named Viewer profile. Default original source object capacity and public canonical document validation still apply. Existing loadDocument remains unchanged; no full16-object native-source composition claim. Authentic canonical1061 fixture has3original objects per asset and selected4current bodies. All other frozen6084692340 fields/order/authority/actual gates remain unchanged.


## Native completion and actual acceptance —2026-10-10

## Native complete — original native scene replacement with initial display settings

Clean parent `5aabfacbd8d66a3d8a80a06518f3fc2dd5f6ec77` → native author `f19bb2c728e46f58aae82819bf4a190ee9176f54`, branch `codex/issue-1061-viewer-native-replacement`, isolated worktree `/Users/user/.codex/worktrees/viewer-object-tree-935/barocss`. Six owned paths only: Viewer index/README and four new `examples/viewer-native-scene-replacement` files;597 insertions/14 deletions. Git author/committer easylogic <cyberuls@gmail.com>, GitHub easylogic and clean worktree verified. Core/API and new example had separate file ownership; root reviewed the complete delta and collected final build/actual evidence.

Exact contract [6084692340](https://github.com/barocss/barocss/issues/1061#issuecomment-6084692340) and document option amendment [6084736175](https://github.com/barocss/barocss/issues/1061#issuecomment-6084736175), with Wiki ad60152/94faf295, preceded code. Native1056 is the direct parent, not an Integration receipt. Sole Integration must preserve separate980→997→998→1056→1061 acceptance and already adopted provider history;987/1020 are separate example handoffs.

### Implemented boundary

`replaceNativeScene(ViewerNativeSceneReplacementV0)` stages one complete original native Source0 or whole canonical document. Document previews are rebuilt by the public Loader from complete original asset sources; each selected body's ten original binding fields must match the caller's exact current pins. One to four admitted original Surface/Curve objects have full initial motion coverage, explicit visible subset and saved camera or visible posed fit. Even hidden objects pass posed GPU scene bounds. One qualified candidate presents before CPU metadata/request generation commits. Successful replacement clears old source modes, layers, selection and measurements; failure preserves them and pending URL eligibility. The ownership marker preserves qualified rendering through later camera/visibility changes, retires owned handles during actual loss and clears this generation's CPU authority on Dispose.

Document-native runtime options remain the frozen existing Viewer count2..17/Curve0-or1 subset, with unitsPerMillimeter1; nativeCapacity is refused. Expected binding order can differ; original model IDs remain distinct from display namespaces. Declared revisions are caller pins, not a content hash or immutable history certificate. No model-set packet authority, Shell/assembly/uniform/SDF input, saved materials or editor Save/Open transaction is added.

### Build and actual browser proof

First Node22 Viewer build passed; original tsconfigs/manifests and unchanged already-built providers were used. Example syntax and diff checks passed. Actual HTTP/Chromium WebGL2 consumer ran against the unchanged3,172-byte canonical revision5 document, two complete original assets and four selected Curve/Surface bodies. Original byte/hash witnesses are retained. The first main flow passed four cases and13 refusals without product or test repair:

- Complete original document/bindings/source IDs and signed zero, explicit initial motion/three-visible saved camera, copied state and native Curve query; independent GPU upload readback proves original points transformed once with mmToSceneUnit0.13.
- Independent visible posed fit target/eye, all-hidden explicit-camera ready state, all-hidden/null fit refusal, stale/foreign/duplicate pins and refs, non-unit quaternion, hidden posed bound, camera and accessor refusal with getter calls0.
- Consumed late texture allocation after native buffer upload retains old state, pixels and resources; native Source0 replacement, old document loading, later selection/visibility/orbit/pan/zoom/fit/resize and Clear preserve their specified mode boundary.

A separate actual extra flow passed five cases and17 refusals: exact envelope/options/basis/hidden-motion/current-binding guards, nested original-source and binding getters0, unordered bindings and caller copy isolation; original geometry whose unposed scene coordinate1196 exceeds1000 is admitted with initial translation when posed maximum936 is valid. Actual previous three-leaf Shell, four-instance assembly, uniform129-Curve and genuine public Physics cloth867 coordinates/1,536 indices each survive consumed late replacement failure, then clear on success. Replacement→Shell failure also retains the accepted frame. Two held HTTP requests prove successful sync replacement supersedes the URL with AbortError while failed replacement lets it win. An actual presentation observer records exactly one presentation while CPU state is still the previous accepted generation, then the new four-visible state.

Physical host actions exercised Saved/Fitted document, native Curve query, visibility checkboxes, Hide/Show All, Fit, saved view, pointer28/14 and focused F/Escape. Controller errors0. Additional actual native adaptive0 replacement and later camera/visibility queries retained original source and sampleVersion0. Consumed Clear texture failure retained the accepted frame. Normal double Dispose: one context, GL errors0, all seven tracked owned resource classes0, actual browser console messages/errors/warnings0; this generation's source/document/bindings/inventory/poses clear and public native query refuses `Viewer is disposed`.

Ordinary source resolves203 own src/0 own dist; explicit compiled resolves0 own src/168 own dist through all transitive publishConfig maps. Both actually started and exercised WebGL context loss→restore, retained copied original CPU source/camera/native query, sticky GPU mutation/read/pick/clear/remount refusal, then Dispose and actual console0. Compiled loss used an all-hidden explicit-camera candidate to test the owned empty PrimitiveViewport carrier; source loss used visible qualified primitives. Lost-context explicit deletion counters0 are not claimed. Bundles, input audits, screenshots and source hashes are preserved.

### First assumptions and limits

No1061 product repair was needed. The extra counterexample initially used auto-fit whose computed camera.eye exceeded the existing public1000 bound; it correctly refused. Only that test selected a valid explicit camera, then passed. A physical driver initially matched two Saved-view buttons; only its locator was tightened to exact:true and execution resumed. Both first scripts/results are retained.

Private actual evidence: `/Users/user/.barocss-ai/v3/evidence-1061-viewer/native/` (`basic-main-passed.json`, `extra-final-result.json`, `controls-dispose-result.json`, `source-loss.json`, `compiled-hidden-loss-result.json`, build/fingerprint/hash/console/first-assumption files). All five final results are PASS. Own three browser sessions and two servers are closed.

This is bounded Viewer provider native completion and actual author verification. Actual Render Editor application persistence/history/fresh Open remains1048/1049 consumer work; no editor original-file receipt, publication, deployment, product push, global native precision or unsupported profile is claimed. Keep1061 OPEN until separate serial Integration and merged-head actual consumer evidence.
