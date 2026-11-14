# Own engine caller-time translation clips — #1221

## READY own-engine E5: caller-time translation clips

Owner Execute GPU / family660 / GPU-Engine-Roadmap E5. The direct owner Three.js-level own-engine target needs authored dynamic scene inputs. This bounded source service samples explicit local-translation tracks at one caller-owned second; no timer/player, new Motion package, solver, external animation kernel or renderer is introduced. Existing full scene0 provides local/world transforms and unchanged geometry/material/camera references. Actual clean687273f3 control manually changed parent X1->3: unchanged original child worldX3, candidate child worldX5; public sampleEngineTranslationClip is absent. Manual composition works but has no admitted versioned clip/keys/time/reference/copy contract. The unique gap is that original authored clip source, not an animation framework. All-state animation/pose-clip/translation-track searches find retired Motion659/718/721/724/726 and Viewer670/749 qualified native pose owners, Canvas2D838, engine1182/1187; none provides general scene0 local-translation clip sampling. Existing parent transforms and scene validator are retained. Retired750 remains retired.

## Providers, clean baseline and exact ownership

READY actual E1 scene44fc758b/adoption3a9627b and original camera/query CPU providers; clean native own687273f308960f1c98f74ef5009fa6d003886309. No dependency on unrelated CAD/Viewer/Physics or unrun1183/1184 graphics. Native1216 integration is separate. Branch codex/gpu-engine-translation-clip. Own ONLY NEW packages/barocss-gpu/src/engine-translation-clip.ts and examples/gpu-scene/engine-translation-clip-flow.mjs, additive src/index.ts/README.md. Root owns core/exports/manual/final evidence; helper may own only new example. No scene/raycast/camera/renderer/shared/root/lock/manifest/native source edits. PRIORITY80.

## Frozen API, schema, units and identity

sampleEngineTranslationClip(sceneInput:unknown,clipInput:unknown,requestInput:unknown):SampledEngineTranslationClip.
Runtime also EngineTranslationClipError and EngineTranslationClipDiagnosticCode; types EngineTranslationClipV0, EngineTranslationTrackV0, EngineTranslationKeyV0, EngineTranslationClipRequestV0, SampledEngineTranslationClip. Error codes INPUT,VERSION,BUDGET,REFERENCE,RANGE,SCENE,FRAME. SCENE retains actual original prepareEngineScene EngineSceneError as cause; FRAME retains actual sampled-scene provider error. No existing export/schema/IR/profile/version removal.

Clip exact9 own plain enumerable data fields: format:'barocss-gpu-engine-translation-clip',version:0,id,sceneId,coordinateSystem:'right-handed-y-up',positionUnit:'scene',timeUnit:'seconds',interpolation:'linear',tracks. Identifiers use existing ASCII1..64 pattern; sceneId must equal the admitted original scene.id. Track exact2 {nodeId,keys}; each uniquely names a current group or mesh node, including hidden nodes. Keys exact2 {timeSeconds,translation}; original local translation3 Numbers within[-1000,1000]. Original key time Numbers finite0..3600, strictly ascending with each separation>=1e-6 seconds. Original signed zeros retained. Track count0..32, key count1..32 pertrack, aggregate<=512. Empty tracks and genuine empty scenes admitted.

Request exact3 {format:'barocss-gpu-engine-translation-clip-request',version:0,timeSeconds}; finite Number0..3600. All records/arrays require exact dense own enumerable data, no accessors/hidden/symbols/sparse/foreign prototypes/typed triples/coercion; null-prototype plain records allowed like ownRecord. Reflection failures INPUT with real cause. Array lengths and aggregate caps checked before key copies. Unsupportedmetadata VERSION; numeric/range/timeorder RANGE; counts BUDGET; duplicates/missing node/wrongscene REFERENCE.

Frozen result exact4 {originalScene,clip,request,scene}. Both complete source scene0 records are independently owned recursively frozen copies from actual prepareEngineScene providers, not exposed mutable execution plans. clip and request are independently owned recursively frozen original source copies. scene is DERIVED pose scene0 with unchanged original IDs/catalog/camera/background/hierarchy/rotations/scales/visibility. Only tracked localtranslations are derived; untracked translations unchanged. No simulated/native coefficients or topology edits. Reusing same scene ID is deliberate: caller retains originalScene+clip+request provenance; no fabricated revision/asset IDs.

## Sampling, work, errors and compatibility

At/before first or at/after last key, copy that exact translation (including signbits); one-key tracks hold. At an exact internal key time copy that exact key before arithmetic. Inside a strict segment, alpha=(time-leftTime)/(rightTime-leftTime); each component left+(right-left)*alpha, with finite bounded alpha/result checks. No accumulation, implicit duration/loop, extrapolation, easing, slerp, scale/visibility/material/camera channels, blending, events, playback clock or renderer mutation. Number rounding is declared; no exact evaluator/global interval validity certificate. Validate the complete derived scene through actual prepareEngineScene; local valid keys can still fail nested world/Float32/geometry admission at the selected time. FRAME refuses without partial result or source mutation. Only the sampled frame is validated; unsampled intervals are not certified.

Error order: request own data/version/range -> clip own metadata/caps/keys -> complete original scene SCENE/cause -> scene/node reference agreement -> bounded interpolation -> complete sampled scene FRAME/cause -> frozen result. Use exactly TWO existing bounded scene preparations, each unchanged16geometries/64nodes/32meshes/depth16/aggregate262144vertices+262144triangles/2883584source slots/524288vertexwork/11534336geometrybufferbytes; sequential total vertexwork<=1048576 and temporary sumgeometrybuffers<=23068672 logicalbytes, plus each provider's existing bounded matrices/source copies. No unbounded callback, geometry batch beyond these providers, cache, timer, URL/DOM/browser or backend handles. Clip keys<=512*3coordinates plus bounded metadata/time slots. GC/physical peak/performance claims are excluded.

## ONE actual flow and stages

FIRST affectedGPUbuild then ONE Node22 ordinary-source/emitted/public API/file/cold flow: independent held/exact/linear/nonsuniform key intervals and endpoint signbits; translated parent/child tracks and unchanged untracked shared-resource meshes, independently known Number world bounds and actual ray hit/UV before/after selected motion; hidden target and empty scene; retained original complete source/key/request files and cold re-derive. Verify copies/frozen originals/caller mutation; exact own-data/range/count/keytime/reference refusals/getters0/reflectioncause; actual original SCENE and sampled FRAME provider causes, including nested worldlimit and validoriginal derivedrepresentation refusal; prior accepted result/files remain. Public graph/emitted JS/types are real. No timer, renderer/browser, producer replay, broad units/parity/performance/Review or publication.

Record exact clean parent/head/results/FIRST failures/repairs/support in Issue and GPU Wiki. Hand native qualified immutable CPU delta once to sole Integration, then immediately continue next owned work. Native, integration code adoption/current-root checks/consumer UI/rendering/publication remain separate. #1183/#1184 original-target policy denial6094863823 remains evidence with no bypass.

```sh
pnpm_config_verify_deps_before_run=false pnpm --filter @barocss/gpu build:library
node examples/gpu-scene/engine-translation-clip-flow.mjs --output <fresh-owned-directory>
```


## Existing-capability execution record

Actual initial control invocation failed before source import because an external evidence directory could not resolve esbuild (ERR_MODULE_NOT_FOUND). The evidence-only control uses createRequire anchored at the actual own repo package.json; repaired control exit0, manual parent1->3/childworld3->5/originalretained/publicsamplerabsent. This is a prerequisite tool-location repair, not a product failure or completed producer replay. The native gate has not yet run.


## Native CPU completion — #1221

[Receipt6096066376](https://github.com/barocss/barocss/issues/1221#issuecomment-6096066376): clean687273f308960f1c98f74ef5009fa6d003886309 ->b1085b34ed0de9a0c901e29c33917d242e1a469b, ONEcommit/FOURclaimedpaths. FIRSTGPUbuild0/764.3KiB; static reference-order refinement before interpolation then affected rebuild0/764.4KiB; FIRSTsyntax0 and FIRSTONEsource/emitted/API/query/file/cold flow0:32accepted90refusals/getters0/2proxyreflections/72exports/actualGL:false. No executed native failure. Prerequisite external esbuild resolution firstfailure/repaired actual control retained separately. Independent held/exact/nonuniformposes/signedzero/worldbounds/sharedresources/actualqueryUV/cold fullsource copies, exact512key cap, real SCENE/FRAME providers and retained originals/files are proved for selected CPU frames. No clock, rotation/blend/global interval, rendering or native coefficients claim.

Qualified immutable delta delivered once to sole Integration; tool acceptance is not recipient read/adoption. Native complete, merged/current-root/consumer/publication separate. GPU immediately assesses E4 original-camera/AABB frustum authoring need, retaining1119/1183/1184 graphics evidence and current denial.


## Exact local code adoption — integration validation pending

Sole Integration delivered merge `193ea203c054565c2d1b243dfd3b0eefdef81c3f` for exactnative687273f3 ->b1085b34. GPU independently checked native ancestry and all FOUR final committed module/index/manual/example blobs: equal. No provider/build/flow receipt replay. Stage **merged; integration validation pending** under674. This supplies current1223 provider code without waiting for current-root/rendered motion/consumer/publication.
