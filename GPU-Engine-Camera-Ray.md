# Original camera to engine ray0 — #1216

Issue: https://github.com/barocss/barocss/issues/1216

## Goal — READY bounded own-engine camera authoring

Owner Execute GPU / family660 / GPU Engine Roadmap E4. Direct own-engine target requires a consistent public original-camera ray seam for generic engine ray0. Existing1187 handles original triangle queries but requires callers to author the full ray. Existing prepareCamera returns derived Float32 view/projection matrices, not an owned original-camera/pixel ray. A new bounded source converter closes this gap while actual1183/1184 graphics remains independently blocked by policy6094863823. No source1/native raster picking, Viewer/CAD query copy, mock/browser bypass or renderer readiness inference.

Existing-capability control at clean f03f9502/source61d public emitted graph: actual raycastEngineScene with independently authored centre ray selectedfront/distance6; prepareCamera produced Float32 matrices; prepareEngineCameraRay is absent. Existing CPU query and camera validation remain providers. All-state ray title/body search includes1187,1095,1063,1174,1203,1211 and old584; no original general-engine camera-ray conversion card exists. The old Viewer/native screen queries and actual rendered source1 pixel identity are separate operations. No new intersection kernel or grammar function is needed.

## Dependencies and exact isolated ownership

READY CPU providers: actual accepted generic ray27042b72/adopted6625eafc and strict public validateMeshCamera. Start clean isolated accepted CPU1cde4b440fdb54efa6fe6dc98f606ba90bd8e6e6, branch codex/gpu-engine-camera-ray, preserve existing f03f9502 textured renderer/prepared browser branch. Own NEW packages/barocss-gpu/src/engine-camera-ray.ts, additive src/index.ts/README.md and NEW examples/gpu-scene/engine-camera-ray-flow.mjs ONLY. Root owns module/exports/README/final evidence; helper may own only new example. No scene/raycast/camera/legacy/renderer/shared/root/lock/manifest/CAD/Viewer edits. Full1183/1184 remainsOPEN; this card is CPU source/API/file only. PRIORITY80.

## Frozen API / DTO / frame / units / authority

prepareEngineCameraRay(cameraInput:unknown,requestInput:unknown):PreparedEngineCameraRay. Runtime also exports EngineCameraRayError and EngineCameraRayDiagnosticCode; types EngineCameraRayRequestV0 and PreparedEngineCameraRay. Error codes exact INPUT,VERSION,CAMERA,RANGE,NUMERICAL; CAMERA wraps the actual validateMeshCamera RangeError as cause. No DTO/IR/profile/export removal or version rewrite.

Request exact8 own enumerable plain data fields: format:'barocss-gpu-engine-camera-ray-request',version:0,pixelOrigin:'bottom-left',sampling:'pixel-center',viewportWidth,viewportHeight,pixelX,pixelY. Dimensions explicitinteger1..2048; pixelindices explicitintegers0<=x<width/0<=y<height. Original Number sign bits retained, including pixel -0. Plain dense own camera triples and original6field MeshCamera admission use actual validateMeshCamera; no getters, symbols, hidden/extra/sparse/coercion accepted. Same originalcamera eye/target/up/FOV/clip limits remain. No CSS pixel/client coordinates, DPR inference, DOM/canvas getter, timer or defaults.

Return frozen exact3field {camera,request,ray}. camera is actual validator's full frozen original copy, request frozen original independent copy, ray is recursively frozen original EngineRayV0 metadata (barocss-gpu-engine-ray/version0/right-handed-y-up/scene/origin/direction/near/far). ray.origin is separate owned copiedoriginaleye; direction/clip distances are DERIVED Number data, not original source or Float32/GPU pixel evidence. Source/unit/frame unchanged; source request and camera can be saved unchanged and re-derived. Caller original mutation/returned data cannot rewrite accepted copies.

## Frozen math / numeric / budget / diagnostic compatibility

NDC x=2*(pixelX+.5)/width-1, y=2*(pixelY+.5)/height-1. Source camera Number look-at basis: backward=normalize(eye-target); right=normalize(cross(normalize(up),backward)); vertical=cross(backward,right). Normalize by maximum absolute component before hypot to avoid huge finite up overflow. Raw direction=right*NDCx*(width/height)*tan(FOV*pi/360)+vertical*NDCy*tan(FOV*pi/360)-backward; normalize to ray.direction. No use of Float32 matrices as original authority.

Existing raycast normalizes its admitted unit direction again. Compute facing=dot(normalize(ray.direction),-backward); near=camera.near/facing and far=camera.far/facing, preserving the camera perpendicular clip planes as distances on the actual query direction. No arbitrary far clamp or expansion. Inherited ray0 requires origin<=1000/components<=1/unit normwithin1e-9/0<=near<=far<=10000. A validcamera far10000 with off-axis pixel may therefore RANGErefuse; retain originalcamera/request and declare the support limit. Camera-facing/numeric failures that cannot safely derive a compatible ray NUMERICALrefuse, no partial result. Bound Number rounding only; no exact GPU raster/edge/tie or floating evaluator certificate.

Error precedence: request own reflection INPUT -> metadata VERSION -> numeric types/dimensions/pixel range RANGE -> actual complete camera validator CAMERA/cause -> source-basis/NDC normalization and compatibility NUMERICAL/RANGE -> owned result. Work/space is fixed O(1) percall with exact8/6field/3component providers, no geometry allocation/loop/source scanning or per-pixel batch. No new unbounded callbacks/URLs. Existing ray triangle-work/barycentric/edge/tie/visibility/refusal rules remain when caller separately composes raycastEngineScene with the same complete original scene.

## ONE actual acceptance flow

FIRST affectedGPUbuild then ONE Node22 ordinary-source/emitted/public API/file/cold flow: odd5x5 centre and fourcorners; nonsquare extent and explicit bottom-left sign; translated/rolled axis cameras and huge finite up; camera clips converted to along-ray distances; independent known rays/near/far plane intersections; complete unchangedoriginalengine scene and actual1187 hit identity/UV/barycentric/null; genuine rayfar limit refusal, exact request/version/size/coordinate/accessor/camera/reflection failures/getters0/realprovidercause and preserved prior result/sourcefiles. Save full originalcamera/request plus complete originalscene, re-derive after coldread and compose actualquery; copied originals/signbits/unit/independenttyped source graph/publicdeclarations recorded. No DOM/canvas/render/pixel/GL/performance/broad campaign or producer replay.

Record exact clean parent/head, FIRST failures/repairs/build/flow/support limits in Issue and Wiki. Hand completed immutable CPU delta once to sole Integration; consumer adoption/publication separate. Notify Planner only new number/title. Immediately choose next ready owned work after the bounded stage; do not use unrelated queues as idle gates.

```sh
pnpm_config_verify_deps_before_run=false pnpm --filter @barocss/gpu build:library
node examples/gpu-scene/engine-camera-ray-flow.mjs --output <fresh-owned-directory>
```


## Native CPU completion — original camera ray

[Native receipt](https://github.com/barocss/barocss/issues/1216#issuecomment-6095962220): clean `1cde4b440fdb54efa6fe6dc98f606ba90bd8e6e6` -> `687273f308960f1c98f74ef5009fa6d003886309`, ONE commit / FOUR exact claimed paths. FIRST GPU build0/756.7KiB, FIRST syntax0, FIRST ONE Node22 ordinary-source/emitted/public API/file/cold flow0:32accepted,68typed refusals,getters0,4proxy reflections,69matching exports,actualGL:false. No executed failure or repair. Independent centre/corner/nonsquare/translated/rolled/huge-finite-up vectors and perpendicular clip checks compose actual original-scene hit/null/identity/barycentrics/UV/normal. Saved complete original camera/request/scene re-derives after cold open; original sign bits/copies and accepted results/files survive genuine refusals. Off-axis far10000 refuses the inherited ray distance cap without clamping. Result SHA25686934d1a4e383f94867caab7ea46eb1430f8c0fcabf5bbaf3e74015d8a34cfc3.

Immutable CPU delta delivered once to sole Integration; tool accepted delivery, recipient read/ack and adoption are not inferred. This is native CPU source/API/file completion. Current-root consumer acceptance, Float32/raster/GL/native CAD picking and publication remain separate. Preserved1183/1184 renderer branches and original-target policy denial stay unchanged. GPU immediately assesses the next substantive owned engine deliverable.


## Exact local code adoption — integration validation pending

Sole Integration delivered merge `d7f36e43620467c06005bb56db1d12b5902cb074` for exact native1cde4b44 ->687273f3. GPU independently inspected native ancestry and all FOUR final committed blobs at that merge: equal, including module/index/manual/example. No source/current-root flow was replayed. Native receipt6095962220 remains immutable. Stage **merged; integration validation pending** under674. This supplies1216 code availability to the currently active1221 source task; renderer/pixels/native CAD picking/consumer/publication remain separate.
