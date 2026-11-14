# Original camera scene AABB frustum — #1223

## READY own-engine E4: original camera/AABB frustum candidates

Owner Execute GPU / family660 / GPU-Engine-Roadmap E4. After1216 and1221 native completion, continue a concrete scene-service seam: explicit original-camera viewport classification of current admitted mesh bounds. Actual cleanb1085b34 control admits a mesh entirely atworldX20..21/Z0 while cameraeye[0,0,6]/FOV90/squareviewport: prepareEngineScene still returns1draw and bounds{min:[20,0,0],max:[21,1,0]}; public prepareEngineSceneFrustum is absent. Independent known right plane atdepth6 excludes that AABB. Existing public bounds/camera allow manual composition; the missing service is strict versioned source/request/identity/classification/copy/band semantics, not a new bounding/intersection/rendering kernel. All-state frustum search finds Viewerfit/project987/906/807/688 and other native/interop/editor targets, no matching general scene0 frustum card. Reuse actual scene/camera providers; no Viewer native picking clone, renderer mutation or claim of draw reduction.

## Dependencies and exact ownership

READY generic scene1182/camera providers at clean nativeb1085b34ed0de9a0c901e29c33917d242e1a469b. Camera1216 actually adopted d7f36e43; translation1221 handed toIntegration independently. No dependency on unrelated consumer/current-root validation or blocked1183/1184 actual graphics. Branch codex/gpu-engine-frustum. Own ONLY NEW packages/barocss-gpu/src/engine-scene-frustum.ts and examples/gpu-scene/engine-scene-frustum-flow.mjs, additive src/index.ts/README.md. Root owns core/exports/manual/final evidence; helper only newexample. No scene/camera/raycast/renderer/manifest/shared/root/lock/CAD/Viewer changes. PRIORITY80.

## Frozen public API/schema/frame/copies/identity

prepareEngineSceneFrustum(sceneInput:unknown,requestInput:unknown):PreparedEngineSceneFrustum. Runtime also EngineSceneFrustumError and EngineSceneFrustumDiagnosticCode; types EngineSceneFrustumRequestV0, EngineSceneFrustumEntryV0, PreparedEngineSceneFrustum. Codes INPUT,VERSION,RANGE,SCENE,NUMERICAL. SCENE retains actual complete prepareEngineScene EngineSceneError as cause. No existing DTO/IR/profile/version/export rewrite or removal.

Request exact4 own plain enumerable data fields {format:'barocss-gpu-engine-scene-frustum-request',version:0,viewportWidth,viewportHeight}. Dimensions explicit integers1..2048 backing viewport; no CSS/DPR/canvas inference/defaults. OwnRecord rules admit plain/null-prototype records, refuse getters/extra/hidden/symbol/foreignprototype/coercion, genuine throwingreflection INPUT/cause. Metadata VERSION, numeric type/range RANGE. Complete original scene0/camera admission uses actual provider unchanged, including hidden resources/Float32 readiness/work caps.

Result recursively frozen exact4 {scene,request,entries,candidateNodeIds}. scene is actual independent full original scene0 sourcecopy from provider; request independently copied original. entries follow original mesh-node order, groups excluded; exact5 {nodeId,geometryId,materialId,classification,outsidePlane}. classification:'inside'|'intersecting'|'outside'|'hidden'. Hiddeneffective-ancestry mesh is hidden/null without plane classification. Visibleoutside uses first separating plane in fixed near,far,left,right,bottom,top order; other statuses outsidePlane:null. candidateNodeIds is original-order IDs of inside/intersecting entries only. IDs/current visibility remain source authority; derived statuses are CPU Number AABB observations. No source/geometry/pose/UV edits, renderer scene replacement or persisted native identity.

## Frozen math, boundary policy, work and compatibility

Original Number look-at basis: backward=normalize(eye-target),forward=-backward,right=normalize(cross(normalize(up),backward)),vertical=cross(backward,right). Normalization scales by maxabs beforehypot for hugefiniteup. tanY=tan(FOV*pi/360);tanX=tanY*width/height. Six inward unitnormals with signed offsets relative to originaleye: near(forward,-near),far(-forward,far),left(normalize(forward*tanX+right),0),right(normalize(forward*tanX-right),0),bottom(normalize(forward*tanY+vertical),0),top(normalize(forward*tanY-vertical),0).

For each original admitted Number worldAABB, center=(min+max)/2,radiusBox=(max-min)/2. Perplane distance=dot(normal,center-eye)+offset,radius=sum(abs(normal_i)*radiusBox_i); minimum=distance-radius,maximum=distance+radius; band=1e-9*(1+abs(distance)+radius). Entirely outside if maximum < -band; otherwise entire boxinside thatplane only when minimum > band. Any other plane relation makes intersecting/candidate; everyplane inside ->inside. Exact touching/declared near-boundaryband remain candidates. Allbasis/tan/interval/band arithmetic requires finite values; unsafe math NUMERICAL refuses without partial result. This is declared Number conservative-band policy, not exact floating certificate or Float32 raster agreement. AABBfalsepositives are expected; inside/intersecting does not prove triangle/pixel/native hit. No automatic WebGL drawculling/occlusion/backface reduction.

Exactly ONE unchanged prepareEngineScene, then at most32mesh entries×6planes (192intervals), no new vertex scan after its actual bounded original preparation. Inherited16geometry/64nodes/32mesh/depth16/262144vertices+262144triangles/2883584source slots/524288vertexwork/11534336uniquegeometrybufferbytes remain. No geometry-buffer exposure/cache/newGLhandle/timer/callback/URL/DOM. Errororder requestown/version/range ->actualsceneSCENE/cause ->basis/planes/intervalsNUMERICAL ->frozen source/request/entry results. Provider caps and source-versus-derived F64/F32 authority unchanged; empty returns genuineempty entries/candidates.

## ONE actual acceptance flow and stages

FIRST affectedGPUbuild then ONE Node22 ordinary-source/emitted/public API/file/cold flow: independent axis-camera boxes inside/all sixoutsideplanes/near-far-side crossing/touching/bandcandidate/nonsquare/translated/rolled/hugefiniteup controls; nested/sharedgeometry and hiddenancestor/sourceorder, groups excluded/empty; originalfullscene unchanged and actual independentCPU ray hits on retained candidates versus known outside misses; own source/request copies/freeze/mutation; genuine exactrequest/metadata/dim/getter/reflection/actualscene provider refusals retain previousresults/sourcefiles. Save whole originalscene/request/derived statuses, coldreclassify/query, emittedpublic/types/hashes. No parent/provider replay, raster/browser/mock/performance/globalcertificate/broadcampaign. Record exact clean parent/head/FIRSTfailures/repairs/supportlimits in Issue/Wiki; hand immutable CPU delta once tosoleIntegration then immediately select next owned need. Adoption/current-root consumer/rendering/publication remain separate. Preserve original-target policy denial6094863823; no bypass.

```sh
pnpm_config_verify_deps_before_run=false pnpm --filter @barocss/gpu build:library
node examples/gpu-scene/engine-scene-frustum-flow.mjs --output <fresh-owned-directory>
```


## Native complete: original-camera frustum candidates; immutable handoff

Clean parent `b1085b34ed0de9a0c901e29c33917d242e1a469b` -> clean head `6f242adf1df2a4bc259e8da02b23a17a042e53b2`, ONE commit and EXACT FOUR claimed paths:

- `packages/barocss-gpu/src/engine-scene-frustum.ts`
- `packages/barocss-gpu/src/index.ts`
- `packages/barocss-gpu/README.md`
- `examples/gpu-scene/engine-scene-frustum-flow.mjs`

Author/committer both `easylogic <cyberuls@gmail.com>`; current gh login easylogic verified. Before-code frozen Issue/Wiki contract was published; implementation changes no scene0/geometry0/ray0 schema or renderer draws. Runtime namespace75 retains all preceding public exports.

FIRST affected Node22 `pnpm --filter @barocss/gpu build:library`: exit0/770.2KiB. FIRST example syntax: exit0. FIRST ONE actual source/public API/file flow: exit0,32 accepted records,40 refusals,getters0,proxy reflections2. No executed native failure or repair. Evidence logs and actual-result.json remain under `/Users/user/.barocss-ai/v3/evidence-engine-frustum-gpu/`. A later mistaken result filename read failed; actual flow already passed and its real artifact is `flow-first/actual-result.json`, no product or flow repair.

Rerun from the exact clean head with Node22: `node examples/gpu-scene/engine-scene-frustum-flow.mjs --output <fresh-owned-directory>`. It uses ordinary source and actual emitted public graph,16 independent fixtures per provider: six outside planes and first-plane precedence; sloped near/far crossings; side crossing/touch/declared1e-9 band and beyond-band outside; nonsquare viewport; translated/rolled/huge finite original up; nested shared geometry/source mesh order/hidden ancestry; genuine empty/groups-only scenes. Actual source ray hits retain expected original points/UV and belong to candidates; genuine null controls remain null. Source draw count14 stays unchanged. Own/cold files, source/keys/sign bits, frozen copies and prior accepted file retention pass. Actual malformed complete scene/hidden geometry/reference/camera/budget failures preserve SCENE/real EngineSceneError causes. No mocks, timers or GL.

Support: inward unit plane intervals of original Number world AABBs against original camera; band1e-9*(1+abs(distance)+radius); first outside near/far/left/right/bottom/top; boundary intersections remain candidates. False positive AABBs are declared. At most32mesh*6=192 intervals after ONE complete scene preparation; original scene work budgets remain. This is CPU candidate classification, not automatic draw culling, raster visibility, occlusion, an exact floating certificate or native CAD accuracy. Actual GL/browser, integrated current Root/consumers and publication UNRUN/separate. Preserved browser policy denial6094863823 is not retried or bypassed.

Ready for sole Integration's serial adoption of this exact immutable delta. Native completion does not close required integrated validation. Next own E5 implementation assessment proceeds immediately: original caller-time quaternion rotation keys, using working literal source rotation and actual complete-scene FRAME refusal controls; no waiting on unrelated consumers.

Native Issue receipt: [6096176405](https://github.com/barocss/barocss/issues/1223#issuecomment-6096176405). Immutable sole Integration handoff delivered once; delivery acceptance does not mean read/adoption.


## Exact local code adoption — integration validation pending

Sole Integration delivered merge5964c276c90c8537df246def5d6346ce55006c05 for exactnativeb1085b34->6f242adf. GPU independently checked native ancestry and all FOUR final module/index/manual/example blobs equal. Stage **merged; integration validation pending** under674. No native receipt replay; actual currentRoot/consumer/GL/publication remain UNRUN. Rotation1227 proceeds from its own fixed clean parent.
