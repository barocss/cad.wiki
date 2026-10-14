# Own GPU engine roadmap — Three.js capability horizon

Execute Tester screen checkpoint (2026-10-13): [actual WebGL2/WebGPU results and open gates](GPU-Screen-QA-2026-10-13). Generic EngineScene WebGPU remains a separate issue/PR path.

## Latest owner priority — 2026-10-11

WebGPU-first implementation with explicit WebGL2 fallback is now the highest priority. [Implementation plan](GPU-WebGPU-First-Implementation-Plan) supersedes the older later-planned WebGPU placement below. Current WebGL2/source/IR/native evidence remains preserved. GPU selects the first bounded actual rendering vertical scope immediately; sole Integration retains shared ownership. Source-only WGSL compilation is not backend completion.

## Current WebGPU execution order — owner confirmation, 2026-10-11

WebGPU is the first backend for new substantive GPU engine work. Existing WebGL2 compatibility remains preserved; a fallback is supported only for an actually implemented compatible profile. Generic EngineUV texture fallback is currently UNSUPPORTED. Source/WGSL text completion does not imply device, graphics, consumer or release acceptance.

| Order | Existing owned Issue | Current bounded deliverable and actual gate |
|---|---|---|
| 1 | [#1512](https://github.com/barocss/barocss/issues/1512) | First WebGPU native Surface runtime with explicit compatible WebGL2 fallback. Native3d71662e/adopted0b22889b. Human initial ready/visible dual render/physical select/background clear observed6107700919. Pixel/control/invalid-frame retention receipt pending6107737014; automatic Root access remains denied. |
| 2 | [#1184](https://github.com/barocss/barocss/issues/1184) | Generic authored UV texture path for WebGPU. CPUjoin adopted d24e465a and typed WGSL adopted1616443f. Complete authored UNLIT trusted program source/position+UV/frame128/material64/draw80/uint identity/standard output encoding frozen6107848179; native00fce559 source implementation and FIRST build/ONE new source-file-cold gate0 complete6107947012; immutable handoff once and actual program adoption87b2ad3f qualified6107997442. Generic runtime nativec576e045 (two preserved commits) is actually adoptedb8036403/receipt6108385138 after source-custody repair1 qualification6108291826. The six-path code dependency is available; actual module/device/pixels/lifetime remain UNRUN. |
| 3 | Same #1184 continuation | Actual complete-program adoption87b2ad3f releases the exact original-source runtime contract6108069699: atomic originals/resources/updates, source-qualified uint identity, thirteen actual device limits, error/terminal-loss/disposal rules and a planned ONE generic device/UV-quarter flow. The source-native gate cannot qualify device execution. No invented generic WebGL2 fallback or provider availability. Existing #1183 isolated WebGL2 work remains evidence, not the primary new backend. |

Concrete new deliverables get owned Issues after duplicate/existing-capability/dependency checks and before implementation. Existing1512/1184 stage work reuses those Issues. Planner receives newly created numbers/titles; assignment and execution order remain GPU-owned. All code remains isolated; sole Integration adopts immutable deltas once. No default/publication/release change follows from this priority.

## Scene and material language stages — current source audit

[Own language expansion roadmap](Own-3D-Language-Expansion-Roadmap) keeps scene units/rotation fields, hierarchy/visibility and existing material expressions as current facts. Typed vectors/functions, bounded declarative layer/selectors and condition/count generation are proposed separate domains. Freeze actual scene/profile/IDs/order/quotas/refusal/source maps before source language children. Native pattern964 is not scene loop grammar. Preserve1449→actualframe/link/pixels,1443 native gestures and1445 light objects; do not replace engine capability with an easier syntax-only completion.

## Actual light entity requirement — #1445

[Authored light objects](Render-Editor-Authored-Light-Objects-Plan) links the genuine consumer requirement under #1029/#1049. Current MeshLighting and #1243 global binding are not a stable light catalog. GPU/Viewer prerequisite subtasks need typed IDs/references/frames/units/caps, real frame/uniform/program association, accepted metadata and resource/recovery semantics. First rendered profile includes two directional entities; point/spot and later shadows remain named engine stages. Public provider names/paths/arithmetic must be frozen before code, with actual graphics eligibility. No duplicate backend or borrowed permitted-app proof replaces original denial. Existing #1441 repair and other author-selected work continue.

Owner: Execute GPU. Direct owner correction, 2026-10-10: the own GPU engine must grow to Three.js level. This is the product target. Current delivery is a bounded CAD/native preview renderer with an authored material compiler; it is not yet a general engine of that scope. New priority is substantive engine capability: Scene, Geometry, Material, renderer, resources and executable applications. Small grammar conveniences such as pi() are secondary unless they block a real engine flow.

Existing own CAD/GPU/Physics kernels remain the foundation. Three.js documentation supplies a capability reference; no external renderer replaces the own backend. Editor applications consume the public library. Native/source/F64/control/UV/IDs remain separate from generic authored mesh data and derived Float32/buffers/poses. User hosts, paused629, denied1095/1119 and Release0.12.2 remain preserved. GPU owns isolated GPU paths; sole Integration adopts and owns shared manifests/root/policy. No publishing authority is implied.


## Current delivery — 2026-10-10

| Core | Native implementation and ONE actual flow | Sole Integration code availability | Remaining evidence |
|---|---|---|---|
| Generic triangle geometry #1181 | 233b0e39; first build0;10 accepted/62 refused/getters0 | 405997eb, exact four blobs/current ancestry checked | Integrated functional/renderer/editor/publication separate |
| Hierarchical shared-resource scene #1182 | 44fc758b; build0; final same flow12/86/getters0; both actual failures and repairs retained | 3a9627b, exact four blobs/current ancestry checked | Actual GL, integrated functional/consumer/publication separate |
| Original-world ray selection #1187 | 27042b72; first build0;28/46/getters0; no executed failure | 6625eafc, exact four blobs/current ancestry checked | CPU source-space selection; integrated/consumer/pixel/publication separate |
| General own WebGL2 renderer #1183 | Isolated code e8bdb209; first build0; ONE source/emitted import/admission check0, refusals10/getters0; future actual browser fixture9f08b4e6 prepared, native completion pending | Not adopted; no qualified handoff | Actual GL/pixel/resource/lifecycle flow BLOCKED by SAME original browser3/iab/127.0.0.1:52215 administrator-policy refusal6094863823 |
| UV material texture #1184 | CPU1cde4b44 complete; shared renderer source61d68692, first build0, ONE import/admission/file flow0/28refusals/getters0 | CPU adoptedb09ed33b; renderer isolated | Actual shader/sample-pixel/GLresource/lifecycle UNRUN; new mixed fixturef03f9502 PREPARED, independent9frame/676pixel-centre arithmetic passed |

Current core receipts are CPU/source/API/file proof. A coherent rendered general engine and Three.js-level feature/quality acceptance remain product targets. No publication/release is implied.

## Capability map and concrete missing seams

| Engine area | Official reference capability | Actual local own GPU foundation | Next deliverable and acceptance |
|---|---|---|---|
| Geometry | [BufferGeometry](https://threejs.org/docs/pages/BufferGeometry.html): vertex/index/normal/UV attributes | Native Surface PreviewPacket0 plus generic geometry0 #1181: original Number/UV arrays, F32 execution and Uint16/Uint32 indices; native CPU flow10/62 | Independent authored indexed triangle geometry, F64 source plus F32 attributes, Uint16/Uint32, own copies/bounds/errors. CPU/API/file proof first. |
| Scene graph | [Object3D](https://threejs.org/docs/pages/Object3D.html): hierarchy and local/world transforms | Flat native scenes plus general scene0 #1182: bounded hierarchy, shared geometry/unlit materials, local/world/normal matrices and hidden ancestry; native CPU flow12/86 | Versioned general node/geometry/material references, parent-cycle checks, effective visibility, original local poses/world matrices, genuine empty and atomic CPU frame plan. |
| Renderer | [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html): scene/camera render and resource lifetime | Own WebGL2 SDF/indexed/native common depth, camera, loss/disposal and accepted-frame staging | General scene render with shared geometry resources, 16/32 index types, material binding, common depth, camera/resize, late failure/context loss and cleanup. Actual authorized browser flow required. |
| Materials | [Material](https://threejs.org/docs/pages/Material.html): appearance, side/depth/blend controls | Legacy opaque RGB/lighting/authored shader plus identified general scene0 opaque unlit linear RGB catalogs; generic lit/alpha/texture profiles still planned | Identified materials and meshes; preserve current opaque compatibility. Later separate transparency/sorting/alpha-test and physically based lighting contracts. |
| Textures | [Texture](https://threejs.org/docs/pages/Texture.html): sampled images/UV configuration | Public CPU texture companion0 adopted; isolated shared textured renderer61d68692 implemented; actual sampling acceptance pending | Caller-owned image/data bytes, explicit UV origin/color semantics/samplers, budgets/cache/dispose; checkerboard source/API/pixel proof. |
| Picking/culling | [Raycaster](https://threejs.org/docs/pages/Raycaster.html) and scene visibility | Source1 pixel query1095 blocked by actual policy; general authored-world ray0 #1187 native flow28/46 with IDs/barycentrics/UV/normal; Viewer owns its native queries | General scene object ray/triangle/barycentric/UV result and frustum admission, identity/visibility and accuracy limits. Existing Viewer query is not reimplemented. |
| Assets | [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html): general asset loading | Native CAD/Loader adapters and declared exchange subsets | Loader/interop owns actual glTF/GLB inputs; GPU owns admitted mesh/material/texture resources. Preserve original asset identities and declared unsupported extensions. |
| Animation | [AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html): clips and time evaluation | Explicit material time and derived simulation layers; independent Motion retired750 | GPU scene pose tracks with explicit caller seconds; later skin/morph buffers. Original native/source assets never become simulated/animated coefficients. No new Motion package. |
| Scale/quality | Draw/resource behavior across general scenes | Bounded functional fixtures; no general-engine performance certificate | Instancing/LOD/streaming/postprocess/WebGPU are later measured stages. Functional/source/resource gates precede any fixed-hardware performance campaign. |

References were checked from official current documentation. This table is a product design map, not a statement of current parity, API equivalence, external code reuse, hardware quality or publication.

## Ordered engine delivery phases

### E0 — generic geometry authority and buffers: native verified; code adopted #1181

Actual public before-code probe has no prepareTriangleGeometry and rejects an independently authored three-vertex mesh through prepareMesh with RangeError 'Packet has missing or unsupported fields'. Existing Surface packet also caps4096vertices and always emitsUint16. Fake surfaceId/native UV/source wrappers cannot establish general mesh authority. [Exact geometry specification](GPU-Triangle-Geometry) defines one additive owned public preparation leaf, source/unit/frame/copy/representation budgets and ONE actual triangle/quad/32bit/file flow. No CAD provider or browser is needed for this CPU foundation.

### E1 — scene hierarchy and resource references: native verified; code adopted #1182

Depends on exact E0 geometry public code and source receipt. Proposed general scene0 contains identified group/mesh nodes, explicit parent IDs and local translation/quaternion/positive scale, geometry/material catalogs and camera. Root/child identity and references are unique, parents acyclic, nesting/work/draw/aggregate buffer limits finite. Preserve original local geometry/pose and derive world matrices/bounds/visibility; no native source edits. Start with opaque materials and genuine empty scenes. One CPU/source/file flow uses two nested groups and two meshes sharing one geometry, independently expected world points/normals/bounds, bad parent/cycle/reference/scale refusal and accepted-state retention. Freeze exact DTO/API/units/copies/caps/errors before code; this is not current runtime support.

### E2 — general own WebGL2 scene renderer: code/build/import stage; actual browser gate #1183

Depends on E0 and E1, actual camera/material source contracts and valid same-target browser access. Reuse own camera/shader/resource machinery; add a distinct generic mesh path with world/normal matrices and real UNSIGNED_SHORT/UNSIGNED_INT dispatch. Share geometry buffers by exact resource identity/version; do not upload each identical instance as an unrelated native Surface. Keep old APIs/packets/source profiles intact. Exact steady/candidate peak handles/bytes, program/cache ownership, material/geometry invalidation, draw order, context loss and caller/owned canvas lifetime are frozen before code. ONE actual source/API/browser flow must draw triangle and uint32 mesh with two instances, camera/resize/update/refusal/pixels and zero owned handles after disposal. Current old browser denial is preserved; no alternative tool/browser/origin/port is a bypass. CPU code availability alone is not rendered acceptance.

### E3 — UV texture-backed material: CPU adopted; isolated renderer implemented #1184

Depends on E0 UV data and E2 exact material/resource seam. Caller supplies bounded decoded image/data bytes, no hidden transport. Declare row origin, flip, color space/legacy gamma boundary, sampler/filter/mipmap behavior, texture IDs/versions and source-versus-derived data. One checkerboard pixel/UV/update/late failure/dispose flow; original geometry/UV/IDs retained. Internal framebuffer color attachments are not this capability. Transparency/alpha sorting is a separate subsequent card.

The [texture contract](GPU-Engine-Textures) has actual CPU native1cde4b44/adoptionb09ed33b and isolated shared renderer61d68692. Its first affected build and ONE source/emitted import, admission and file flow passed (28 refusals/getters0). Actual shader, sampled pixels, GL resources, rollback and lifetime acceptance remain UNRUN behind the preserved original browser3/IAB/127.0.0.1:52215 administrator-policy denial. The checkerboard browser flow is preparation only. No qualified graphics handoff, consumer rendering or publication is claimed; scene0 remains unchanged.

### E4 — scene service maturity

After E2: distinct material side/depth/alpha modes, transparent queue order and ties, frustum culling, generic scene raycasting and material lighting expansion. Exact object/ray/barycentric/UV identity and numerical ambiguity rules precede code. Shadows/environment/PBR require original unit/color/light contracts and real pixel evidence. Reuse existing camera/query/math seams; no copied Viewer ownership.

### E5 — assets and dynamic scenes

After geometry/scene/material references: real Loader/interop glTF/GLB subset into admitted own engine, instancing, explicit-time pose clips, then skeleton/morph and large resource updates. Derivation and original document/source/native identity remain distinct. Each unsupported feature is declared, not silently flattened. GPU does not claim Loader or editor adoption from its own leaf.

### E6 — measured engine acceptance

A coherent independently runnable own-engine scene application must exercise public scene/geometry/material/camera/resource contracts, texture and selection, save/reload, late failure/recovery and clean disposal. Current examples/library builds are not this completed product. Performance targets require pinned scenes, hardware/driver and measured draw/memory/frame results after the functional gates; broad campaigns are currently deferred. WebGPU/backend portability and postprocessing receive their own actual contracts. Publication/release remains specific owner authority.

## Stage ledger and autonomous work rules

Every card records PLANNED/READY, exact immutable native parent/head, native build/ONE actual flow/first failures/repairs/support limits, sole Integration code adoption, current integrated target evidence, named consumer adoption and publication separately. Choose ready owned work without Planner order approval; create bounded missing cards after actual capability/duplicate checks. Planner receives new numbers/titles only. Dependency waits advance detailed next-phase preparation, while independent core implementation continues. No timer backlog or repeat of completed fixtures.


## Prepared real dependency cards

- [#1181](https://github.com/barocss/barocss/issues/1181): generictriangle source/buffers, currentREADYparent9e76/fourownedpaths/oneCPUflow.
- [#1182](https://github.com/barocss/barocss/issues/1182): hierarchy/sharedgeometry-material CPUframe, requiresactual1181publicreceipt; exactDTO/math/work/copylimitsfreeze byauthor beforecode.
- [#1183](https://github.com/barocss/barocss/issues/1183): own generalWebGL2 frame renderer, requires1181/1182 and actualauthorizedsame-targetbrowser gate; fullresource/candidate/cache/losscontract beforecode.
- [#1184](https://github.com/barocss/barocss/issues/1184): caller-ownedUVtexture material, requires1181UV and1183material-resource seam; exactcolour/origin/sampler/bytes/lifecyclecontract beforecode.

These cards were created after actualcapability/duplicate checks, not on a timer. No successorimplementation/adoption/renderparity is claimed from preparation. Planner received onlynewnumbers/titles.

## Planner source-backed contract refinements

[Resource authority and replacement under #1182](https://github.com/barocss/barocss/issues/1182#issuecomment-6094749179): define stable resource identity/version and replacement when source changes under the same ID. #1181's mutable derived arrays do not become original geometry authority. Freeze reconstruction/validation before upload, shared-instance updates and failure retention in the existing E1/E2 contracts.

[Material-to-texture seam under #1184](https://github.com/barocss/barocss/issues/1184#issuecomment-6094749388): current material binding holds IR and numeric uniforms. Freeze an explicit texture reference/material profile and UV/shader binding while preserving the existing opaque profile. Internal FBO attachments are not public material texture support.

These refinements keep #1181 independent and add no duplicate Issue or execution gate. The audit was read-only; no runtime support or parity is proved by this section.

## Native geometry completed — 2026-10-10

#1181 clean parent 9e76d317b3eaaf18014c4503c8603bbb3c40334a -> native 233b0e39cf340e7b14f1bbe8442678b1bdaec564. First Node22 GPU library build exit0 (716.3KiB). ONE first actual source/emitted/cold/file flow exit0: 10 accepted, 62 refused, getters0, public namespace57. Actual 65535/65536 referenced index boundary, original signed zero/copies, all-position bounds and failure retention passed. No executed first failure or repair. [Native receipt](https://github.com/barocss/barocss/issues/1181#issuecomment-6094736512). Immutable delta handed once to sole Integration; code adoption/current integrated checks, consumers and publication remain separate. CPU geometry is complete; full engine/GL/Three.js parity is unclaimed. GPU immediately selects #1182 from this real immutable public geometry dependency.

## E1 selected and frozen

#1182 is READY from actual native #1181; exact [engine scene0 contract](GPU-Engine-Scene) freezes hierarchical shared-resource preparation and ONE CPU/file flow before implementation. E2/GL requires its actual browser gate.

## Independent selection seam — prepared after real capability check

A CPU raycast over authored general scene triangles is useful to future engine/editor selection and can proceed after E1 source acceptance without the E2 browser gate. Existing Viewer native picking and blocked GPU source-pixel query #1095 retain their owners and contracts; neither admits general scene0 geometry/node/resource identities and barycentric UV data. Actual GPU public exports/source contain no general raycast API. All-state title searches for raycast, ray triangle and GPU picking found no matching card.

Prepare ONE separate owned CPU query leaf over validated scene0 source: explicit scene-unit origin/unit direction and bounded near/far; effective visibility; front CCW triangle intersection in authored Number world coordinates; deterministic nearest-hit ordering; node/geometry/material IDs, triangle ordinal, point/distance/barycentrics/UV/normal. Original source and geometry remain unchanged. No screen projection, WebGL framebuffer, native CAD topology or pixel-accuracy claim. Reuse E1 matrices/geometry/admission; do not trust mutable execution buffers or implement a Viewer query. Freeze exact API/schema/error/parallel-edge ambiguity/tie policy/triangle work/source copy budgets before implementation. One actual public source/emitted/file flow uses independently known inclined/nested triangles, a shared resource with distinct object hits, transformed UV interpolation, hidden/empty/miss/front-back cases and old accepted state after refusal. Exact required E1 native code/build/flow and later consumer adoption are separate receipts. This is PLANNED until E1 acceptance; no producer availability is fabricated.

## First actual failure and precise representation contract repair

At native3c7be6b089d2676be8cac3514462e83031d0d6ba, the FIRST affected Node22 GPU build passed (735.3KiB). The ONE FIRST scene flow failed REPRESENTATION on the accepted nested quarter-turn scene, before any acceptance receipt. Actual failure is preserved at evidence-engine-scene-gpu/flow.first.log. Standard 90-degree rotation plus translation produced an original Number residual near nominal zero, while the independently rounded F32 multiply-add result was exactly zero. The old final original-nonzero -> execution-zero check treated ordinary cancellation as encoding underflow. This is a real admission bug, not a caller workaround.

Before repair code, refine the frozen representation rule: direct nonzero original transformed coordinate/normal component becoming zero when encoded with Math.fround is underflow and refuses; direct matrix/base attribute encoding retains its original strict guards. Separately rounded execution arithmetic may cancel to zero even when the original Number result has a small nonzero residual. Such cancellation is allowed only with finite/bounded execution coordinates, finite nonzero normalized normals and complete original AND F32 triangle area/winding validation. No source bits/tolerances/budget/schema/API/unit/ownership change, no triangle collapse acceptance. The actual translated2^-25 thin triangle remains a required REPRESENTATION refusal. Preserve first failure, rerun only the same focused flow after the affected repair build, record exact repair SHA/results.

#1181 code adoption separately observed at Integration405997eb6ac55644139646af26ffd0e0c32ad8da; all four exact final native blobs match and current shared ancestry checked. Current Integration build/flow/runtime/consumer/publication still UNRUN here. New general CPU selection card [#1187](https://github.com/barocss/barocss/issues/1187) is prepared, not yet implementation; Planner received only new number/title.

## Native scene completed — #1182

Clean233b0e39cf340e7b14f1bbe8442678b1bdaec564 -> native44fc758bfa89b7a60794fb809abac01198085e00 (three exact commits/four paths). First affected GPU build0; first actual flow failed valid quarter-turn admission, preserved and product repaired after contract clarification. Next same-flow example key-order assertion failed, preserved and repaired only the example. Final same focused source/emitted/cold/file flow0:12 accepted/86 refused/getters0/dynamic60 exports. Original/F32 triangles, inverse-transpose normals, shared geometry/material refs, hidden ancestry, empty scenes and failure retention passed; actual F32 thin-triangle collapse still refuses. [Native receipt](https://github.com/barocss/barocss/issues/1182#issuecomment-6094832731). Immutable aggregate handed once to sole Integration; current integration/consumer/GL/publication remain separate. Select independent #1187 CPU source-coordinate nearest ray selection; #1183 still requires its actual same-target browser gate.

## Latest exact engine-scene adoption — 2026-10-10

#1182 exact233b0e39→44fc758b/three commits/four matching current bases and final native blobs adopted ONCE at **3a9627b8833e95e8d36654885b2adba46991076f**, from405997eb. Scene0 groups/shared geometry/material references, original local data versus world/normal/F32 matrices and hidden/work guards are code available.1187 has the actual dependency. Immediate GPU/Planner notices were tool-accepted. [Root receipt](https://github.com/barocss/barocss/issues/1182#issuecomment-6094860954), [pending scope](https://github.com/barocss/barocss/issues/674#issuecomment-6094860973).

Native first build0/quarter-turn false refusal, before-repair contract6094820564, engine-scene-only cancellation repair and later example key-order repair remain. Direct encoding underflow stays refused; only legitimate rounded cancellation is admitted under finite/normal/area/winding checks. Thin translated2^-25 Float32 triangle collapse still refuses. Native final12accepted/86refusals/getters0/dynamic60/GLfalse is not current Root execution. Genuine1183 rendering remains separate. Current build/flow/GL was not run; no size/54-or57-export historical record is relabelled. Root/lock/inherited render-kiosk and active1187 author tree remain.

Latest bounded readiness snapshot:1174 Viewer,1173 CAD Editor and1180 Render have implementation commits but no completed handoff;1184 UV texture is preparation. Preserve all author work. No Root broad verification, old repair replay, product push/PR/npm/deploy/release or new Issue.

## Native source-coordinate selection completed — #1187

Clean44fc758bfa89b7a60794fb809abac01198085e00 -> native27042b72ece1a85182a1e5df0e99f96d88e0f16e, one commit/four paths. FIRST affected Node22 GPU build0/744.4KiB; ONE FIRST source/emitted/cold original-source/ray/file flow0:28 accepted/46 refused/getters0/dynamic63 exports. Independently expected nested inclined world point/distance/barycentrics/UV/unit normal, nearest shared-resource instance, both exact tie orders, clipping/front-back/parallel/hidden/empty and9*30000triangle work refusal passed. No executed first failure or repair. [Native receipt](https://github.com/barocss/barocss/issues/1187#issuecomment-6094893758). Immutable delta handed once to sole Integration. Current integration/consumer/rendered pixel/publication remain distinct. #1182 code adoption separately3a9627b8833e95e8d36654885b2adba46991076f; four final native blobs/current shared ancestry checked, current target checks unrun here.

Next selected #1183 general renderer specification is detailed in [GPU Engine Renderer](GPU-Engine-Renderer). Actual original browserID3 is again present, but ONE same original iab/127.0.0.1:52215 creation action again refused administrator-policy verification before access. Own server listened normally; no EADDRINUSE. Stopped only own server with Ctrl-C/exit130, no listener remains. [Current denial](https://github.com/barocss/barocss/issues/1095#issuecomment-6094863823). No tab handle/console/GL/pixels or alternate browser/tool/origin/port/CLI/CDP/proxy. Actual graphics verification requires restoration; source geometry/scene/ray receipts do not satisfy it. #1184 texture still depends on the real #1183 material/resource seam. No unchanged-provider replay or speculative timer backlog.

## Selected renderer implementation-first stage — #1183

Owned renderer/shader source is now concrete at clean e8bdb209 (parent27042b72), before final browser access restoration. First affected build and ONE actual source/emitted public-module import/admission/file flow passed; [receipt](https://github.com/barocss/barocss/issues/1183#issuecomment-6095124612). This proves code/build/exports and pre-canvas admission only. Native renderer completion, GL pixels/resources/rollback/loss/cleanup, qualified Integration handoff, consumer adoption and publication remain pending. Current real same-target denial is retained. No mock/alternate access, no filler Issue or other lane code. #1184 preparation remains available while its actual graphics/provider gate is unresolved.


## Owner no-wait continuation — actual texture source stage

The direct own-engine target now advances #1184 CPU source preparation independently of blocked renderer graphics. [Native texture source receipt](https://github.com/barocss/barocss/issues/1184#issuecomment-6095597662) and [next shared runtime/resource implementation](GPU-Engine-Textures#next-owned-implementation-shared-renderer-core-and-texture-resources) record real code/results and the next substantive texture-rendering seam. CPU1cde4b44 is qualified and handed once; whole texture/ordinary graphics remains unrun. Continue owned backend code from actual immutable source inputs without treating another lane's validation queue as an implementation gate. Preserve the actual denied-target evidence; no rendered parity or publication is inferred.


## Immediate local adoption update — 2026-10-10

- [#1184](https://github.com/barocss/barocss/issues/1184#issuecomment-6095638396): `b09ed33bc43b20f38dea59809e52b0fc92c2d2bb`, exact `63aeed09c67ffdbc481756bd727d687007993c2a` → `1cde4b440fdb54efa6fe6dc98f606ba90bd8e6e6`, 2 commits/4 owned paths. Independent CPU texture companion0 only; full renderer acceptance OPEN. All scoped bases/final native blobs match;1193 README alone preserves current text plus exact native suffix. **Merged; integration validation pending.** Immediate author/Planner notice accepted; current Root execution unrun.

Native first logs/qualifications and scope limits remain unchanged. Current Root checks stay in [#674](https://github.com/barocss/barocss/issues/674#issuecomment-6095747198); authors continue without waiting. Protected WIP and staged-empty state remain.


## READY original-camera ray authoring — #1216

The existing ray1187 works with manually authored rays; actual centre control selected front/distance6. Public prepareCamera returns derived Float32 matrices, with no owned original-camera/backing-pixel-centre converter. [#1216](https://github.com/barocss/barocss/issues/1216) and [exact CPU contract](GPU-Engine-Camera-Ray) add only this bounded source seam into unchanged ray0, preserving source camera/request/copies, explicit bottom-left pixel centres and clip-plane distance mapping. All-state ray duplication checks distinguish native Viewer queries and1095 actual source1 raster identity. CPU stage is READY from accepted1cde and real camera/ray providers, independent of blocked1183/1184 graphics. Off-axis far10000 may exceed ray0far cap and must refuse, never clamp/widen. FIRST affected build/ONE source-emitted-query-file/cold flow follows. No graphics/consumer/publication claim or imported renderer.


## Native CPU completion — original camera ray

[Native receipt](https://github.com/barocss/barocss/issues/1216#issuecomment-6095962220): clean `1cde4b440fdb54efa6fe6dc98f606ba90bd8e6e6` -> `687273f308960f1c98f74ef5009fa6d003886309`, ONE commit / FOUR exact claimed paths. FIRST GPU build0/756.7KiB, FIRST syntax0, FIRST ONE Node22 ordinary-source/emitted/public API/file/cold flow0:32accepted,68typed refusals,getters0,4proxy reflections,69matching exports,actualGL:false. No executed failure or repair. Independent centre/corner/nonsquare/translated/rolled/huge-finite-up vectors and perpendicular clip checks compose actual original-scene hit/null/identity/barycentrics/UV/normal. Saved complete original camera/request/scene re-derives after cold open; original sign bits/copies and accepted results/files survive genuine refusals. Off-axis far10000 refuses the inherited ray distance cap without clamping. Result SHA25686934d1a4e383f94867caab7ea46eb1430f8c0fcabf5bbaf3e74015d8a34cfc3.

Immutable CPU delta delivered once to sole Integration; tool accepted delivery, recipient read/ack and adoption are not inferred. This is native CPU source/API/file completion. Current-root consumer acceptance, Float32/raster/GL/native CAD picking and publication remain separate. Preserved1183/1184 renderer branches and original-target policy denial stay unchanged. GPU immediately assesses the next substantive owned engine deliverable.


## Immediate READY explicit-time dynamic scene source — #1221

[#1221](https://github.com/barocss/barocss/issues/1221), [frozen translation clip contract](GPU-Engine-Translation-Clips), advances E5 from actual generic scene0 without an unrun graphics dependency. Existing manual full-scene parent translation yields expected childworld3->5, but there is no general scene0 admitted authored clip/time/keys/reference sampler. Retired Motion and Viewer qualified native poses remain distinct. CPU source-only localtranslations at callerseconds, original scene/keys/requests and derived complete independently validated scene, exact32tracks/32keys-pertrack/512aggregate caps and real provider causes are frozen before implementation. Root owns core; scoped helper only new flow. No timer, renderer/native edit, new Motion, browser bypass or publication. Start clean687273f3 and proceed immediately after1216 native handoff.


## Exact local code adoption — integration validation pending

Sole Integration delivered merge `d7f36e43620467c06005bb56db1d12b5902cb074` for exact native1cde4b44 ->687273f3. GPU independently inspected native ancestry and all FOUR final committed blobs at that merge: equal, including module/index/manual/example. No source/current-root flow was replayed. Native receipt6095962220 remains immutable. Stage **merged; integration validation pending** under674. This supplies1216 code availability to the currently active1221 source task; renderer/pixels/native CAD picking/consumer/publication remain separate.


## Native CPU completion — #1221

[Receipt6096066376](https://github.com/barocss/barocss/issues/1221#issuecomment-6096066376): clean687273f308960f1c98f74ef5009fa6d003886309 ->b1085b34ed0de9a0c901e29c33917d242e1a469b, ONEcommit/FOURclaimedpaths. FIRSTGPUbuild0/764.3KiB; static reference-order refinement before interpolation then affected rebuild0/764.4KiB; FIRSTsyntax0 and FIRSTONEsource/emitted/API/query/file/cold flow0:32accepted90refusals/getters0/2proxyreflections/72exports/actualGL:false. No executed native failure. Prerequisite external esbuild resolution firstfailure/repaired actual control retained separately. Independent held/exact/nonuniformposes/signedzero/worldbounds/sharedresources/actualqueryUV/cold fullsource copies, exact512key cap, real SCENE/FRAME providers and retained originals/files are proved for selected CPU frames. No clock, rotation/blend/global interval, rendering or native coefficients claim.

Qualified immutable delta delivered once to sole Integration; tool acceptance is not recipient read/adoption. Native complete, merged/current-root/consumer/publication separate. GPU immediately assesses E4 original-camera/AABB frustum authoring need, retaining1119/1183/1184 graphics evidence and current denial.


## Immediate READY scene-service maturity — #1223

[#1223](https://github.com/barocss/barocss/issues/1223), [exact original-camera/AABB contract](GPU-Engine-Scene-Frustum), follows1221 nativeCPU completion. Actual admitted outside meshworldX20..21 still appears in1draw; existing bounds/manual known plane can compose but no public versioned frustum source/query service exists. Six originalcamera Number planes and declared1e-9scaled boundaryband classify originalworldAABBs only, preserve full scene/IDs/sourceorder/visibility, and return explicit inside/intersecting/outside/hidden plus candidateIDs. This does not mutate renderer draws or prove raster/native hit. READY fromcleanb1085b34, exactlyONEsceneprovider/192planeintervals, FOURownedpaths/ONEfutureCPUsource-emitted-query-fileflow. Root proceeds immediately; unrelated graphics/access/current-root queues remain separate.


## Exact local code adoption — integration validation pending

Sole Integration delivered merge `193ea203c054565c2d1b243dfd3b0eefdef81c3f` for exactnative687273f3 ->b1085b34. GPU independently checked native ancestry and all FOUR final committed module/index/manual/example blobs: equal. No provider/build/flow receipt replay. Stage **merged; integration validation pending** under674. This supplies current1223 provider code without waiting for current-root/rendered motion/consumer/publication.


## Frustum native completion and next E5 implementation — 2026-10-10

#1223 native cleanb1085b34 ->6f242adf, exactfourpaths/onecommit; FIRST build0/770.2KiB/syntax0/ONE actual source-public-file flow0:32accepted/40refused/getters0/proxyreflections2/75exports. [Exact receipt6096176405](https://github.com/barocss/barocss/issues/1223#issuecomment-6096176405); [full contract](GPU-Engine-Scene-Frustum). Originalcamera/NumberworldAABB/effectivehidden/order/band/refusal/copy/coldfile controls pass; no automaticdrawculling/raster/exactcertificate/GL claim. Sole Integration handoff delivered once; adoption/currentRoot/consumer/publication separate.

Next independent E5 assessment: original caller-time quaternion rotation tracks. Actual clean6f242adf source probe confirms literal parent quarter-turn rotates child[2,0,0] toY1.9999999999999996 while originalsource remains; sampleEngineRotationClip absent. Valid source parent[900,0,0]/child[-800,0,0] hasworldX100; actual literal parent half-turn refusesTRANSFORM/worldX1700. Existing complete-source replacement works; minimum authoring seam is versioned bounded exact-time local rotation keys, originals retained plus actual candidateframe refusal. All-state990card check retained:1221 is translationonly; Viewer749/retiredMotion750 and oldMotionassetcards remain distinct, no active genericengine rotation card. Exact proposed contract and ONE future flow must freeze before code. No pending unrelated Viewer/Shell dependency gates this owned implementation.

## Immediate shared code availability — 2026-10-10

- [#1216](https://github.com/barocss/barocss/issues/1216#issuecomment-6096070433): `d7f36e43620467c06005bb56db1d12b5902cb074`, exact `1cde4b440fdb54efa6fe6dc98f606ba90bd8e6e6` → `687273f308960f1c98f74ef5009fa6d003886309`, 1 commits/4 owned paths. CPU original camera/pixel-centre ray; native GLfalse. **Merged; integration validation pending.** Exact author/Planner notice accepted immediately; current Root scoped execution unrun.
- [#1221](https://github.com/barocss/barocss/issues/1221#issuecomment-6096114330): `193ea203c054565c2d1b243dfd3b0eefdef81c3f`, exact `687273f308960f1c98f74ef5009fa6d003886309` → `b1085b34ed0de9a0c901e29c33917d242e1a469b`, 1 commits/4 owned paths. CPU local translation clip frame sampler; native GLfalse. **Merged; integration validation pending.** Exact author/Planner notice accepted immediately; current Root scoped execution unrun.

[Pending scoped checks](https://github.com/barocss/barocss/issues/674#issuecomment-6096114613). Native first logs/qualifications/runtime/limits remain distinct; protected WIP/staged-empty state retained. Authors continue without integrated-validation waits.


## READY E5 local quaternion authoring — #1227

[Issue1227](https://github.com/barocss/barocss/issues/1227), [exact source grammar/API/numerical/work/diagnostic/acceptance contract](GPU-Engine-Rotation-Clips). Actual clean6f242adf literal source rotation works and selected halfturnworld1700 is refused; public bounded sampler absent. All-state990 duplicate/current Viewer source checks preserve translation1221 and retiredMotion/nativeViewer/CAD-editor ownership. Exact source0 has10fields/XYZW order, shortest-path-nlerp, caller0..3600seconds,32tracks/32keys/512aggregate and literalendpointsignbits; original/candidate actualscene providers remain. FOURownedpaths, source/API/file flow, no GL/currentRoot/unrelatedconsumer wait. Root core+final evidence/helpernewexampleonly. Planner informed only new1227 number/title once. Implementation READY now; no code/runtime availability claimed from this contract.


## Exact local code adoption — integration validation pending

Sole Integration delivered merge5964c276c90c8537df246def5d6346ce55006c05 for exactnativeb1085b34->6f242adf. GPU independently checked native ancestry and all FOUR final module/index/manual/example blobs equal. Stage **merged; integration validation pending** under674. No native receipt replay; actual currentRoot/consumer/GL/publication remain UNRUN. Rotation1227 proceeds from its own fixed clean parent.


## Immediate local adoption — 2026-10-10

- [#1223](https://github.com/barocss/barocss/issues/1223#issuecomment-6096229589): `5964c276c90c8537df246def5d6346ce55006c05`, exact `b1085b34ed0de9a0c901e29c33917d242e1a469b` → `6f242adf1df2a4bc259e8da02b23a17a042e53b2`, 1 commits/4 owned paths. CPU original worldAABB frustum classification; no automatic culling/GL. **Merged; integration validation pending.** Exact author/Planner notice immediately accepted; current Root scoped execution unrun.

Native first records/limits remain separate from current Root/consumer checks. Authors continue without integrated-validation waits.


## Quaternion rotation native complete; positive local scale next — 2026-10-10

#1227 clean6f242adf->3a056c0f, ONEcommit/FOURownedpaths; FIRST build0/778.8KiB/syntax0/ONE source-public-fileflow0,44accepted/94refused/getters0/proxyreflections2/78exports/GLfalse. [Exact native receipt6096259985](https://github.com/barocss/barocss/issues/1227#issuecomment-6096259985), [contract](GPU-Engine-Rotation-Clips). Original coefficients/keys/-0/nearunit vs derived nlerp/signpolicy/worldbounds/actualrayUV/coldfiles and explicit translation composition provenance pass; validoriginal900/-800 selectedhalfturn FRAMErealTRANSFORMworld1700 retained. Unsampledworldinvalid key notcertified/pre-rejected. Sole Integration handoff delivered once; merged/currentRoot/consumer/GL/publication separate.

Immediate next E5 authoring need: positive local-scale keys. Actual clean3a056c0f manualnonuniformparent[2,3,4] yieldschildX4 fromoriginalX2, originalsource retained/publicsamplerabsent. ValidchildX11 ->parentscale100 actuallyrefusesTRANSFORMworldX1100. All-state995card check:1107nativeacceptedposeunderflow repair appliesoldnative0.001mm displaypath,957Vieweruniform nativebodypose/643nativeeditor/917signedCanvas2D/retiredMotion distinct. Engine scene0 has0.01..100 positive dimensionless locals, no key sampler. Prepare bounded own clip0 plus unchanged complete-scene matrix/normal/Float32 guards, one nonuniformnormal/rayUV/coldfile flow; source geometry never baked/scaled. No unrelatedconsumer/GLwait.


## READY E5 positive scale source implementation — #1231

[Owned Issue1231](https://github.com/barocss/barocss/issues/1231), [exact scale grammar/API/ranges/work/diagnostics/ONE flow](GPU-Engine-Scale-Clips). Clean3a056c0f actual source control confirms existing nonuniform scene transforms, originalretention/missing sampler and actual selectedworld1100 refusal. All-state995/1107actualnativeadoption checks keep oldnative mm display/Viewer/CADeditor/signedCanvas2D/Motion ownership separate. Local dimensionless positive0.01..100 linear scale keys, unchanged scene0/world/normal/Float32 validators, TWO bounded providers and original+derived+cold provenance. FOUR isolated paths; rootcore/final receipts/helpernewexampleonly. Planner informed only new1231 number/title once. Root continues implementation immediately; runtime/native completion not yet claimed.


## Exact local code adoption — integration validation pending

Sole Integration delivered merge048a025b59d5826dd97569a4bf0159f0447df4a4 for exactnative6f242adf->3a056c0f. GPU independently checked native ancestry and all FOUR final module/index/manual/example blobs equal. Stage **merged; integration validation pending** under674. No native receipt replay, no uncommitted following scale WIP adopted. Actual currentRoot/consumer/GL/publication remain UNRUN. Positive scale1231 proceeds from its own fixed clean parent.


## Positive scale native complete; E4 transparency next preparation — 2026-10-10

#1231 clean3a056c0f->c9ce1e30, ONEcommit/FOURownedpaths, FIRST build0/786.2KiB/syntax0/ONE source-public-fileflow0,34accepted/96refused/getters0/proxyreflections2/81exports/GLfalse. [Exact native receipt6096328730](https://github.com/barocss/barocss/issues/1231#issuecomment-6096328730), [full contract](GPU-Engine-Scale-Clips). Originalslopedquad independent worldnormal/ray/bary/UV/sharedbounds, allTHREE explicit translation/rotation/scale source-service provenance/coldrecords, originals/frozen/callermutation and selectedrealFRAMEworld1100 refusals pass. Source geometry/native mm pose1107 unchanged. Sole Integration handoff delivered once; adoption/currentRoot/consumer/GL/publication separate.

Next concrete E4 roadmap preparation: material transparency, currently opaque-only engine. Actual shader/pixel/resource/lifetime native1183/1184 gates remainunrun, exact policy refusal6094863823 preserved. Prepare bounded opacity/source/blend/order/ownership/resource contract and one future browserflow with actual missing dependencies; do not call graphics READY or fake GLsupport. Readonly generic box factory assessment found no publicfactory, but no concrete mesh-authoring caller: actual1210 consumer remains working SDFSource1 primitives; no speculative duplicate box card. Completed TRS services already compose correctly, and scalar mix/division/abs/minmax/smoothstep/radians/power current existing grammar receipts stay preserved without replay.


## Prepared next E4 opacity delivery — #1237

[Owned Issue1237](https://github.com/barocss/barocss/issues/1237), [detailed source/API/copy/blend/depth/order/resource/error/ONE future flow](GPU-Engine-Opacity). Actual cleanc9ce1e30 opaque source control passed: material.opacity.5 INPUT, texturealpha128 TEXTURE, public opacityservice absent; fixedf03sharedruntime BLENDdisabled/alpha:false/depthLESS source read only. All-state1001 duplicate check preserved Canvas2D/nativeShell/legacyopaque/CSS/Motion owners. This is untextured material opacity, stable far-to-near original camera-depth/tie-sourceorder, opaque-first/depth-tested transparent/depthwritefalse/display-encoded blending with explicit limits. Existing scene0/geometry0/texture0/currentopaque semantics and originalquery authority preserved.

**PLANNED, not READY implementation**: own1183/1184 sharednative shader/pixel/resource/lifetime receipts UNRUN; originalbrowser3/IAB/127.0.0.1:52215 policydenial6094863823 not cleared; actualacceptedparent/options/resourcecontract/exact projected windows need reconciliation once beforecode. SourceCPU controls are not raster support. Eight proposedownedpaths and actual futureoneflow fixed in spec; no rendererhandoff/currentRoot/consumer/publication implied. Planner informed only new1237 number/title once. GPU source/compiler work remains eligible when a concrete readygap exists; no repetition of completed material/TRS receipts or missing-export-only speculativeboxcard.


## Exact scale code adoption — 2026-10-10

Sole Integration adopted #1231 at `d75cecdd2e382d531fc4f8aa5c9b1090b4a9139b`. Native range `3a056c0f344297299e161151a1411fb7f4b9cd79` to `c9ce1e302867d160b5cc36160ee90e5ba443327f` remains immutable. GPU independently checked parent ancestry and all FOUR final module/index/manual/example blobs at that merge: equal. [Canonical adoption receipt](https://github.com/barocss/barocss/issues/1231#issuecomment-6096382591). Native build and ONE source/API/file flow were not replayed. **Merged; integration validation pending** under #674. Actual renderer/GL, consumer acceptance and publication remain separate.


## Integration adoption checkpoint — 2026-10-10

[#1227](https://github.com/barocss/barocss/issues/1227) adopted once at `048a025b59d5826dd97569a4bf0159f0447df4a4`, native `6f242adf1df2a4bc259e8da02b23a17a042e53b2` → `3a056c0f344297299e161151a1411fb7f4b9cd79`. CPU local quaternion rotation clip; original scene/provenance retained; native GL false. [Adoption receipt](https://github.com/barocss/barocss/issues/1227#issuecomment-6096314351). **Merged; integration validation pending.** Native first results retain their own scope; no current composed Root acceptance or publication claim. Exact author/Planner notices were accepted immediately after adoption; read acknowledgment is separate. Continue owned next work without waiting for integrated validation.

[#1231](https://github.com/barocss/barocss/issues/1231) adopted once at `d75cecdd2e382d531fc4f8aa5c9b1090b4a9139b`, native `3a056c0f344297299e161151a1411fb7f4b9cd79` → `c9ce1e302867d160b5cc36160ee90e5ba443327f`. CPU positive local scale clip 0.01..100; three-stage provenance; native GL false. [Adoption receipt](https://github.com/barocss/barocss/issues/1231#issuecomment-6096382591). **Merged; integration validation pending.** Native first results retain their own scope; no current composed Root acceptance or publication claim. Exact author/Planner notices were accepted immediately after adoption; read acknowledgment is separate. Continue owned next work without waiting for integrated validation.


## Independent READY opacity source stage — #1237

The [exact before-code CPU contract](GPU-Engine-Opacity) separates source admission/order from the still gated graphics implementation. Actual clean c9ce1e30 already supplies full scene/camera/world AABB providers; existing opacity input refusal and missing companion are recorded. GPU implements original opacity companion0 and stable original-camera transparent ID order in FOUR isolated paths with ONE source/emitted/API/file/cold flow. No renderer/shader change, no browser access or native graphics availability is inferred. The earlier full graphics gate remains applicable to that later stage, not a blanket reason to defer this independently useful source capability. Render Editor #1236 remains a PLANNED consumer with distinct document/version and opacity selection/persistence decisions.


## Independent CPU native completion — 2026-10-10

Clean c9ce1e302867d160b5cc36160ee90e5ba443327f ->46f66a1722bba8a5912dd981f74f11b8b162ccc3, ONEcommit/FOURownedpaths. FIRST affected Node22 build0/792.7KiB; FIRST syntax0; FIRST ONE ordinary-source/emitted public API/full-original-file/cold flow0:22accepted/70refused/getters0/proxyReflections2/oversizeArrayEnumerations0/84exports/actualGLfalse. No executed native failure or repair. [Exact native receipt6096483056](https://github.com/barocss/barocss/issues/1237#issuecomment-6096483056). Result SHA2566cf20ad3bce369078f1b3d88315797553f428420516e9ea491426cfd367319c2. Actual independent nonaxis/hierarchy/32-reversed/ties/camera/Number-vs-F32/default/zero/hidden/empty controls pass; zero-opacity retains real ray/frustum authority and originaldrawcount. Original signedzero fullfiles reopen through explicit sidecars, caller/typedbuffer mutation remains separate from frozen source/order, actual SCENE/reflection causes preserved. Exact native deltas delivered once to sole Integration and planned actual Render Editor1236 consumer; delivery accepted, recipient read/adoption separate. No renderer consumes this source companion yet, no graphics/resource/consumer/publication claim.

Immediate next owned E4 need after qualified handoff: [#1243 general ambient/directional lighting](GPU-Engine-Lighting). Actual existing native717 MeshLighting and fixed own generic normal-buffer seam can supply source semantics; generic Lambert input still refuses VERSION and rootlighting INPUT. A bounded future contract reuses existing math, preserves native gamma2.2 versus generic linearRGB/sRGB, and declares actual graphics/provider/access gates. No additional lighting kernel or fake ready renderer.


## Integration qualified #1237 CPU adoption — 2026-10-10

CPU opacity companion/source ordering adopted once at `4f464d1aaf7b43348a369c850df3ad3568bd30f0`, exact `c9ce1e30` → `46f66a17`, one commit/four paths. [Receipt](https://github.com/barocss/barocss/issues/1237#issuecomment-6096495381). Native first build/flow0,22accepted/70refused/getters0/84exports/actualGLfalse retains its source/emitted/file/cold scope. Stable original Number world-AABB-centre camera depth order and original opacity literals are code available. **Merged; integration validation pending.** Existing renderer does not consume companion; full graphics stage PLANNED/open, original #1183/#1184 gates preserved. Immediate GPU/Planner notices accepted; Render #1236 received explicit dependency limits. Continue E4 preparation independently.

GPU independently checked original native parent ancestry and all FOUR final committed blobs at4f464d1a; equal. No affected build/native flow replay. Actual composed integration/consumer/GL acceptance remains pending.


## READY independent light-source admission — #1243

The [before-code source stage](GPU-Engine-Lighting) now fixes the independently useful lighting companion, actual existing717 validation, original direction versus robust normalized Number uniforms and complete-source material references. It proceeds from actual46f66a17/source/normals/ray providers without waiting for unrelated consumers or unrun graphics. FOUR isolated paths/ONE source-emitted-ray-file-coldflow preserve oldnativegamma/sceneunlit/defaults andrealLIGHTING/SCENEcauses. Full Lambert shader/pixel/resource/lifetime stage remains PLANNED under actual1183/1184/originalpolicygates; source completion is separate.

## Integration qualified #1243 CPU adoption — 2026-10-10

Original lighting companion and normalized direction adopted once at `bcb03ee9b77d2283d52b3838cb35c620671f9f45`, exact `46f66a17` → `2fdf5d2b`, one commit / four paths. [Receipt](https://github.com/barocss/barocss/issues/1243#issuecomment-6096577313). Unchanged actual MeshLighting717/EngineScene providers; 32 unique material references and separate Number unit direction, original source/cause/native gamma retained. Native first build/flow0,26 accepted/114 refused/getters0/87 exports/actualGL false stays CPU scope. **Merged; integration validation pending.** Existing renderer does not consume companion; graphics PLANNED/open, original #1183/#1184 gates retained. Immediate GPU/Planner notices accepted; Render #1236 received explicit dependency limits. Continue owned authored-material seam assessment without waiting.

## Independent light-source native completion — 2026-10-10

Clean46f66a1722bba8a5912dd981f74f11b8b162ccc3 ->2fdf5d2b3646dbcf0a11b64e73d5af56dc5183aa, one commit/four claimed paths. FIRST Node22 affected build0/798.7KiB, syntax0, ONE ordinary-source/emitted API/ray/full-original-file/cold flow0:26 accepted/114 refusals/getters0/proxy reflections2/binding and direction oversize enumerations0/87 exports/GLfalse. No executed native failure or repair. [Native receipt6096568400](https://github.com/barocss/barocss/issues/1243#issuecomment-6096568400). Actual unchanged717 lighting validator causes, robust subnormal unit direction, original signed coefficients,32 refs/source order, true nonuniform world-normal/ray/UV and explicit CPU Lambert factor, cold originals/sign files and independent typed buffer ownership passed. Source companion is qualified; existing renderers do not consume it, actual graphics remains PLANNED/open. Exact source-only delta delivered once to Integration and actual planned1236 consumer; tool acceptance is not read/adoption. Native gamma2.2 and generic source0/unlit profile remain unchanged.

Immediate next owned E4/compiler seam is [#1246](GPU-Engine-Authored-Materials). Actual current compiler/IR/source/lowering work, generic scene rejects authored binding/type, and its internal binder is not public. Preserve the first control TypeError and repaired public-only control. A bounded future companion connects original authored source/IR/supplied uniforms and actual resolved/lowered data to generic material IDs, preserving current grammar and native material owners. Separate source/graphics stages and real provider/access gates prevent any false renderer or caller availability.


## Exact qualified light-source code adoption — 2026-10-10

Sole Integration adopted the native46f66a17 ->2fdf5d2b delta once at `bcb03ee9b77d2283d52b3838cb35c620671f9f45`. [Canonical receipt](https://github.com/barocss/barocss/issues/1243#issuecomment-6096577313). Actual adoption has one parent `4885bd13c1117afa4cc209c164293cdd5ec1d67b` and applies the scoped delta; native46f66a17 history is not an ancestor. GPU's first native-parent ancestry assertion returned1 and is retained as an inspection failure. Corrected reconciliation independently checks all FOUR exact native-parent/current-base blobs (new files absent in both), all FOUR final blobs, unchanged EngineScene/MeshLighting/own-data provider blobs and ancestry of prior opacity adoption4f464d1a: equal/valid. No native build or flow was replayed. **Merged code; integration validation pending** under #674. This is code availability, not a claim that the native branch history was merged. Existing renderer still does not consume the companion; actual shader/pixel/gamma/lifetime/consumer/publication acceptance stays separate. Compiler-to-general-engine preparation #1246 continues independently.


## READY source-only #1246 — 2026-10-10

Independent compiler-to-material-ID admission is selected at clean2fdf5d2b. Exact before-code contract in [GPU-Engine-Authored-Materials](GPU-Engine-Authored-Materials): original supplied uniforms/IR/signs versus actual default-filled resolved bindings and trusted lowering, all aggregate source/count/snapshot guards before providers, <=16 real reconstructions and ONE source/emitted/file/cold flow. Existing compiler and scene kernels unchanged; graphics stays PLANNED behind actual1183/1184/access gates. FOUR claimed source/example paths; sole Integration adoption and Render1236 consumer separate.

## Integration qualified #1246 SOURCE adoption — 2026-10-10

Authored material source binding adopted once at `02bf0206a5850649cdba6f58d7523f48ea3738ff`, exact `2fdf5d2b` → `147efbc6`, one commit/four paths. [Receipt](https://github.com/barocss/barocss/issues/1246#issuecomment-6096708140). Existing actual compiler/binder/lowerer/scene/own providers unchanged. Full original source/IR/uniforms/signs remain separate from resolved/default/zero-normalized bindings and trusted lowering; no same-ID cache assumption. Native first build0/preflow static refinement build0/first syntax-flow0,26 accepted/118 refused/getters0/90 exports/actualGL false remain source/emitted/file/cold proof. **Merged; integration validation pending.** Existing renderer does not consume companion; graphics OPEN/PLANNED, original #1183/#1184/policy gates retained. Exact GPU/Planner notices accepted immediately; Render #1236 received explicit limits. Continue next source/grammar work without waits.

## Authored material source native complete/adopted; UV grammar next — 2026-10-10

[#1246 native6096694052](https://github.com/barocss/barocss/issues/1246#issuecomment-6096694052): clean2fdf5d2b ->147efbc6, one commit/four source-example paths. FIRST build0/807.5KiB, static preflow finite-uniform/record-budget refinement build0/807.7KiB, FIRST syntax0/ONE source+emitted/API/full-original-file/cold flow0:26accepted118refused/getters0/proxy2/oversizearrays0/90exports/GLfalse. No executed product gate failure/repair. Original source/IR/supplied values/signs versus actual independent default-filled bindings/trusted lowering, eight/16/128/64KiB/own-work bounds and real causes/cold originals/copies qualify. Existing compiler/scene kernels unchanged. Handoff once to sole Integration and actual planned Render1236; tool delivery/read/adoption stages distinct.

Source adopted02bf0206a5850649cdba6f58d7523f48ea3738ff at actualbase61b7af36 by scoped patch, not native branch ancestry. ALL FOUR parent/base/final blobs equal; actual providers unchanged and previousbcb03ee9 adoption ancestor. [Adoption6096708140](https://github.com/barocss/barocss/issues/1246#issuecomment-6096708140). CurrentRoot/consumer/GL/pixels/resources/lifetime/publication remain pending674/1254; fullgraphics1246 remains OPEN/PLANNED.

Immediate next own source/compiler need is [#1256 UV material grammar](GPU-Engine-UV-Material-Grammar). Original dimensionless TriangleGeometry UV is available, while current compiler refuses bare uv_u/v TYPE and new APIs are absent. FIRST new control expected SYNTAX and failed1; assertion-only repair records real TYPE/offsets and passes0, separate from1246 product gates. Distinct UV source/IR profile reuses own parser/ranges/reconstruction/lowering and preserves legacy779/837/1246. CPU implementation is independently eligible after exact before-code freeze; general binding schema, shader/UV pixels/runtime/consumer stages remain PLANNED with actual1183/1184/policy gates. No fabricated provider, imported engine, broad campaign or parity claim. NewIssue1256 number/title sent Planner once.


## READY UV source compiler #1256 — 2026-10-10

Selected clean147efbc6 with exact before-code [UV grammar contract](GPU-Engine-UV-Material-Grammar): two dimensionless [-1000,1000] scalar input leaves in distinct engine-opaque-uv-fragment-v0; shared own parser/type/range/snapshot/reconstruction/trusted lowering, old MeshMaterialExpression/profile not widened. Four GPU compiler/public/manual/newflow paths; ONE source/emitted/API/IR/file/cold flow,93exports. Independent CPU source stage READY; generic UV binding/document/actual graphics1183/1184/policy/consumer stages PLANNED. No input availability inferred from unrun renderer.


## UV compiler native complete — 2026-10-10

[#1256 immutable native6096819888](https://github.com/barocss/barocss/issues/1256#issuecomment-6096819888): clean147efbc6fefd6b2090ec481c23adcd33b67e9524 ->f74dda394d83efc5c94a485e9e492a36cd94fe33, ONE commit/four frozen GPU compiler/public/manual/newflow paths. Before-code6096757216/Wiki ec790b6ef2f80f866e22c657a580346150e9311c. FIRST Node22 build0/810.4KiB,syntax0,ONE ordinary-source+emitted/IR/API/fulloriginalsource+sign/file/cold flow0:20accepted82refused/getters0/proxy2/93exports/GLfalse. No executed native gate failure/repair; initial capability assertion TYPE-vs-SYNTAX repair remains separate. Result SHA25670c8ca6ed5447aae09dc299198d82de51fc9a5e7ed7a752f83153ef5b692bdd3.

Distinct engine-opaque-uv-fragment-v0 original dimensionless UV[-1000,1000] inputs use shared own parser/ranges/reconstruction/trusted lowering. Actual256expandednodes/64KiBASCII+UTF8 limits, independent gradient/wave/local text and canonical/reflection/offset guards passed. Fullsource/IR/cold originalsigns versus canonicalzero/copiedlayouts/F32 UV remain separate; actual nonuniform original rayUV[1.2,.8] is source data. Positions use original UTF16 string indices while source size is UTF8bytes. Legacy public expression type, declaredUVname uniforms/mutablethreefieldlower/new-old profile refusals passed. Current1246 companion0 rejects actualUVIR MATERIAL/IR.

Native source complete; sole Integration adoption pending until exact receipt, planned Render1236 source notice separate. CurrentRoot674/1254/consumer document choice, shader/UVpixel/resource/lifetime1183/1184 and publication remain pending; original denial6094863823 retained, no browser/server retry. Immediate next concrete owned need is explicit UV-profile material-ID binding, assessed against actual current admission and duplicate cards. No source profile reinterpretation, new kernel/public evaluator or Three.js parity claim.


## READY explicit UV source binding #1262 — 2026-10-10

Current1256 nativef74dda39 FIRST build/ONEflow0 provides actual UVprofile compiler. Current1246 companion actuallyrefuses its UVIR MATERIAL/IR; no rendereravailability inferred. Fresh duplicate titles retained nativeShell/texture/CAD/oldcompiler cards, no newUVcompanion. [#1262 exact before-code fivepath/API/source/IR/units/copies/budgets/errors/compatibility/ONEflow contract](GPU-Engine-UV-Material-Bindings) selects explicit separate UVcompanion0, shared private catalog admission, actual UVbinder/lowerer and ONEscene admission. Runtimeexports93->94; originalsuppliedvalues/signs vsnormalized/defaultfilled/trustedtext/F32copies. Max8entries/64KiBaggregate/16uniformsperentry/128aggregate/16reconstructions and ownsnapshotbounds frozen before code. IndependentCPUimplementationREADY; existing1183/1184/1246graphics/access and Render1236document/consumer stages PLANNED. SoleIntegrationadoption separate, no newkernel/evaluator/browserretry/parity/publication. Planner receives onlynew1262number/title.


## UV material source binding native complete — 2026-10-10

[#1262 native6096871561](https://github.com/barocss/barocss/issues/1262#issuecomment-6096871561): cleanf74dda394d83efc5c94a485e9e492a36cd94fe33 ->afc61996279f0c1836edc8596fd684be482c7070, ONEcommit/fivefrozenpaths. BeforecodeWiki065ddac0a8d1e6a799325e24a4766e787c746898. FIRSTNode22 build0/812.2KiB,syntax0,ONEactualordinary-source/emitted/API/fullsourceIR/companion/scene/file/coldsignflow0:28accepted128refused/getters0/proxy2/oversizebinding9decl17snapshot257enumerations0/94exports/GLfalse. No executednativegatefailure/repair; precodeWikipushconcurrencyresolvedbyordinaryfetchmergebeforecode. Result2229e87c8bc8c4aff309dc53e921c20fa5fce8ccb929da1b4abed1d9ef09598e.

DistinctUVcompanion0 usesactual1256profile, additiveinternalUVbinder, sharedprivatecatalogadmission withunchangedlegacywrapper/binder/UVcompiler/validator/lowerer. Frozenoriginalsource/IR/omissions/values/signs vs actualcanonical/defaultfilled/+0resolved andtrustedfourfieldlowering/layout/inputdecl; originalsceneUV/IDs vsmutableF32 buffers. Empty/hidden/unused/sourceorder/sharedsourcevalues/8bindings16uniforms128aggregate/ASCII+UTF8source64KiB, fullcoldsignfiles/independentcopies/realmaterialsourceoffsetdiagnostic/reflection/scene/reference/ownbudgetrefusals passed. KnownoriginalrayUV[1.2,.8] data is notpixelproof. Max16reconstructions andONEscene are boundedactualcallstructure, notperformancemeasurement.

Qualifiednativehandoffonce soleIntegration andactualplannedRender1236sourceconsumer; adoptionpendingexactreceipt. Existing1183/1184/1246actualshader/pixel/UVinterpolation/resources/lifetime/policy, consumerdocumentchoice, integrated674/1254 andpublication remainseparatepending. This sourceleaf closesafterexactserialadoption; integratedreplays alone do notkeepitopen. No rendererconsumption/mockpixels/evaluator/nativeCADUV/Three.jsparityclaim. Nextactualreadyownedsource/grammarneed is assessed immediately fromcurrentreadycards and existingcomposition; no speculativebacklogfromtimer oroldflowreplay.


## READY repeating UV grammar #1267 — 2026-10-10

Concrete analyticgradient wrapping overnegative/outside0..1 originalUV is missing: actualnewpubliccapabilitycontrol atcleanafc61996 refusesfract(uv_u) SYNTAX/offset56..61, repeatingAPIabsent, firstcontrol0. Freshallstatetitles fract/repeatmaterial/proceduralUVnone. Existingclamp/sin/image profiles do notprovide theexplicitfractsource/IRcontract. [#1267 beforecodefourpathcontract](GPU-Engine-Repeating-UV-Material-Grammar) selects onlyboundedfract in distinctengine-opaque-uv-repeating-fragment-v0/format0, sameprivatecompiler withgenericcalltypeboundary; oldUV0/legacyexpressions/IR/catalogadmission unchanged. Exactscalararg±1000/range[0,1]/onecallnode/sourceownlimits/trustedGLSLtext and ONEsource/emitted/IR/file/coldflow frozen. CPUsourceREADY fromactualnativeproviders; newbinding/renderer/consumer/GL/policy/publicationseparatePLANNED. PrimaryKhronosreference supportsdeclaredsemantics only, noactualGPUprecisionclaim. No newkernel/evaluator/texture/pixelmock/parityorunrelatedpendingwait.


## Repeating UV compiler native complete — 2026-10-10

[#1267 native receipt](https://github.com/barocss/barocss/issues/1267): clean afc61996279f0c1836edc8596fd684be482c7070 -> faf007c71cbf510a071b1ef3dd5401c75a9d2585, one commit/four frozen GPU compiler/public/manual/new-flow paths. Before-code Wiki b54a54e. FIRST Node22 build0/813.9KiB, syntax0 and ONE actual ordinary-source/emitted/source/IR/API/full-source/sign/file/cold flow0:28 accepted,104 refused,getters0,reflection traps2,97 exports,GLfalse. No executed native failure or repair. Result91370d3d3ea7115e646cf3b579564b66bdf267741db950d699a278b1cdced87f.

Distinct repeating profile adds one bounded scalar fract call through the same private parser/ranges/snapshot/reconstruction/lowerer. Legacy/UV0 recursive types, call refusal and IR boundaries stay compatible. Known independent U/V gradient/nested/local/wave IR and trusted text, negative phase, full cold originals/signs and 256/257 expanded-node boundary passed. Actual rayUV[1.2,.8] is original source data. Hardware precision at discontinuities, shader execution/interpolation/pixels/resources/lifetime remain unrun. Current1262 companion actually refuses this distinct repeating IR MATERIAL/IR, establishing the next explicit source-binding gap. No new evaluator, browser retry, mock pixel, kernel, consumer or Three.js parity claim.

Qualified native handoff goes once to sole Integration and planned Render1236 source consumer. Exact code adoption, new binding/document choice, currentRoot674/1254, actual1183/1184/access and publication remain separate. Continue the actual repeating binding gap after duplicate/current-capability assessment and before-code freeze.


## UV compiler source leaf adopted and closed — 2026-10-10

[#1256 adoption reconciliation6096913805](https://github.com/barocss/barocss/issues/1256#issuecomment-6096913805): sole Integration adopted f673a238fa81c7a669b7c4365787f11b67b7915f at actual base65deaed23712cb1ca64a5d213cc899ee6b5225e1. ALL FOUR native-parent/current-base and native-child/adopted-final blobs match. Scene/own/legacy-binding providers unchanged; adopted commit is currentRoot ancestor. No old build/flow replay or inspection failure. Source leaf is CLOSED after native proof and actual adoption; integrated674/1254, renderer/UV pixels/resources/lifetime1183/1184/1246 and Render1236 consumer requirements remain pending. Current1262 is native complete, and1267 continues own grammar implementation from actual providers.


## READY repeating UV source binding #1269 — 2026-10-10

Actual1267 native faf007c7 supplies qualified compiler/IR/trusted text. Its ONE flow shows current1262 companion rejects repeating IR MATERIAL/IR. Fresh duplicate search found no repeating-binding card. [#1269 exact before-code five-path contract](GPU-Engine-Repeating-UV-Material-Bindings) selects explicit repeating companion0, one additive public preparation API (98 exports), shared private catalog guards and profile binder/lowerer. Original source/IR/supplied omissions/signs versus normalized defaults/trusted layouts/typed buffers, eight bindings/64KiB aggregate/16 uniforms/128 counts/16 reconstructions/ONE scene and exact real causes are frozen. Independent CPU source work is READY; currentRoot/consumer/actual shader/pixels/resources/lifetime/access/publication remain separate. Old profiles and companions are preserved. No timer backlog, old flow replay or new kernel/renderer/evaluator.


## Repeating UV source binding native complete — 2026-10-10

[#1269 native receipt6096998809](https://github.com/barocss/barocss/issues/1269#issuecomment-6096998809): clean `faf007c71cbf510a071b1ef3dd5401c75a9d2585` -> `eaad26d2faa9f87e1b64f91cbd93747110d51ade`, one commit / five frozen GPU compiler, catalog, public manual and new-flow paths. Before-code Wiki `6dad184cd45e985ffc42fa77ca9e037dafd06bc6`. FIRST Node22 build 0 / 814.5 KiB, syntax 0, ONE ordinary-source/emitted API/full-source IR/scene/companion/sign/file/cold flow 0: **32 accepted, 130 refused, getters 0, reflection traps 2, oversize key enumerations 0, 98 exports, GL false**. No executed native failure or repair. Result SHA256 `41027355cbefca5cebf295e97474e8b2dba47479ef4d93e21c9d61bb806ca1d0`.

The explicit repeating companion reuses actual source compiler, profile binder, lowerer and shared private catalog guards. Independent U/V wrapping text, local negative phase, defaults/overrides/omissions, original signs versus resolved positive zero, full cold originals, independent layouts/catalog/buffer copies, eight bindings, 16/128 uniform counts, aggregate 64 KiB ASCII/UTF8 and real source/reflection/scene/reference causes passed. Original ray UV [1.2, 0.8] is source data. Legacy and UV0 roots/IR remain separate. Maximum 16 source reconstructions and one scene admission are bounded call structure, not measured performance.

Qualified immutable handoff delivered once to sole Integration and planned Render #1236; tool acceptance is not read/adoption. Actual serial adoption remains pending its receipt. CurrentRoot #674/#1254, consumer document/profile choice, actual shader/interpolation/wrapping precision/pixels/resources/lifetime #1183/#1184/access and publication remain separate. No browser retry/server, new kernel/evaluator or Three.js parity claim. This bounded source leaf closes after exact adoption; graphics gates stay open where actually required.

The owner now explicitly asks concurrent independent implementation. Root completed this leaf and starts disjoint geometry and scene authoring capability assessments immediately. Shared public exports/manual/Wiki/final gates remain root-owned; helpers receive separate new module/flow paths after before-code Issue/Wiki freezes.


## READY parallel geometry authoring — #1272

[Original indexed triangle normal generation](GPU-Triangle-Normal-Generation) freezes one new module and one new flow, separate source profile, original Number area-weighted indexed sums and ONE actual existing geometry provider. Existing admission refuses missing normals; fixed cloth and CAD providers have different authority. Independent geometry worker owns only these two new files in an isolated checkout, root retains public exports/manual/final gates. CPU work is READY; browser/renderer/consumer/publication stages remain separate. New Issue1272 number/title sent Planner once.


## READY parallel atomic scene authoring — #1274

[Atomic complete local TRS sampling](GPU-Engine-Atomic-Transform-Clips) freezes a complete local translation/quaternion/scale key and one caller-time sampler. Actual existing single-channel samples reject both +/-2000 intermediate worlds, while the simultaneous complete selected frame is valid at world0. A separate scene worker owns only a new module and flow in another isolated checkout. Root retains public exports/manual/final evidence; geometry1272 runs independently. Existing sparse clips/source0/kernels remain unchanged; no neutral-source workaround. CPU work is READY; graphics, consumer and publication stages remain separate. Planner receives only new1274 number/title.


## UV source binding adopted and closed — 2026-10-10

[#1262 reconciliation6097034174](https://github.com/barocss/barocss/issues/1262#issuecomment-6097034174): sole Integration scoped adoption `6bd3376d6943a8d84b83ca62b0031a9ec8927bea` has actual single parent `7523e4a30802009b56c686bbe194ae4e2d79bdbe`. GPU independently verified all FIVE native parent/current base and native child/adopted final blobs, unchanged scene/own-data providers and currentRoot ancestry. No inspection failure or native build/flow replay. Native source gates passed; bounded source leaf CLOSED. CurrentRoot #674/#1254, actual shader/UV interpolation/pixels/cache/lifetime #1183/#1184/#1246, consumer document choice and publication stay pending. Parallel geometry #1272 and atomic TRS #1274 continue in separate worktrees.


## Repeating UV compiler adopted and closed — 2026-10-10

[#1267 reconciliation6097044009](https://github.com/barocss/barocss/issues/1267#issuecomment-6097044009): sole Integration scoped adoption `81468b4468a152aa5f31e7959be1583bdf9b5d3d`, actual parent `6bd3376d6943a8d84b83ca62b0031a9ec8927bea`. All FOUR native parent/current base and native child/adopted final blobs match; catalog/scene/own providers unchanged and currentRoot ancestry valid. No inspection failure or native flow replay. Bounded source leaf CLOSED. Actual wrapping precision/shader/interpolation/pixels/resources/lifetime/access, consumer document/profile choice, integrated #674/#1254 and publication remain pending. Independent geometry #1272 and atomic TRS #1274 continue concurrently.


## Repeating UV source binding adopted and closed — 2026-10-10

[#1269 reconciliation6097050623](https://github.com/barocss/barocss/issues/1269#issuecomment-6097050623): sole Integration scoped adoption `e05af8313e0f79cc98a244f67146d3344eddc451`, actual parent `81468b4468a152aa5f31e7959be1583bdf9b5d3d`. All FIVE native parent/current base and native child/adopted final blobs match; scene/own providers unchanged and currentRoot ancestry valid. No inspection failure or native flow replay. Bounded source leaf CLOSED after native and actual adoption gates. CurrentRoot #674/#1254, actual shader/interpolation/wrapping precision/pixels/resources/lifetime/access and consumer/publication stages remain pending. Geometry #1272 and atomic TRS #1274 implement independent core engine features in parallel.


## Parallel native source completion — #1272, 2026-10-10

[Immutable native receipt6097069689](https://github.com/barocss/barocss/issues/1272#issuecomment-6097069689): clean `eaad26d2faa9f87e1b64f91cbd93747110d51ade` -> `ca9dee3cc8564bfab6aa89bb3778e05b70dbf185`, one commit / four frozen paths. Independent geometry and atomic scene workers ran concurrently in separate worktrees, each owning only its new module and flow. Root owned exports/manual/FIRST gates/commits/receipts. FIRST Node22 build 0 / 824.9 KiB, syntax0, ONE ordinary-source/emitted declaration/API/full-original-sign/file/cold flow0: **12 accepted, 88 refused, 99 native exports, getters0, oversized key enumeration0, actualGLfalse**. No executed native failure or repair. Result SHA256 `e9656798c2de2633b2bcf1d233518b3554c49f92a51e9142e74459c3f83590bd`.

Qualified delta delivered once to sole Integration. #1272 remains native complete with adoption pending its actual receipt. Parallel1272/1274 share baseline eaad26d2; new modules/flows are disjoint. Root-owned index/manual additive blocks require serial composition preserving both. Combined namespace102 differs from each native namespace; after composition exact new-file blobs and baseline-plus-both-additions are authoritative, not false whole-file equality. Existing providers are unchanged. Graphics/access/shader/pixels/resources/lifetime, consumer adoption/document choice, currentRoot674/1254 and publication remain separate pending. No browser retry/server, native CAD rewrite, broad campaign or Three.js parity claim.

Independent original Number area weighting, precision before Float32, split index crease identities, actual scene0 admission, full cold original/sign files, distinct generated arrays and mutable buffer ownership, unused/cancelling/incident-winding/Float32 refusal and real reflection causes passed. Explicit-normal geometry0 still allows unused vertices; new generation subset requires every source vertex referenced.


## Parallel native source completion — #1274, 2026-10-10

[Immutable native receipt6097069880](https://github.com/barocss/barocss/issues/1274#issuecomment-6097069880): clean `eaad26d2faa9f87e1b64f91cbd93747110d51ade` -> `df5cab28264f98f63dfa8eb230d87f50cec556b2`, one commit / four frozen paths. Independent geometry and atomic scene workers ran concurrently in separate worktrees, each owning only its new module and flow. Root owned exports/manual/FIRST gates/commits/receipts. FIRST Node22 build 0 / 828.2 KiB, syntax0, ONE ordinary-source/emitted declaration/API/full-original-sign/file/cold flow0: **28 accepted, 114 refused, 101 native exports, getters0, oversized key enumeration0, actualGLfalse**. No executed native failure or repair. Result SHA256 `20e65b50f20dbf86e9f86a91505ec45ed076b6af05ef97237e27cc8e93241b9e`.

Qualified delta delivered once to sole Integration. #1274 remains native complete with adoption pending its actual receipt. Parallel1272/1274 share baseline eaad26d2; new modules/flows are disjoint. Root-owned index/manual additive blocks require serial composition preserving both. Combined namespace102 differs from each native namespace; after composition exact new-file blobs and baseline-plus-both-additions are authoritative, not false whole-file equality. Existing providers are unchanged. Graphics/access/shader/pixels/resources/lifetime, consumer adoption/document choice, currentRoot674/1254 and publication remain separate pending. No browser retry/server, native CAD rewrite, broad campaign or Three.js parity claim.

Actual single-channel +/-2000 intermediate failures and valid atomic world0 endpoint passed. Independent interior point/ray distance/barycentrics/UV/normal, held/exact/antipodal/min-gap/hidden/empty/no-track,32 tracks512 keys and cold original/copy/real-cause guards passed. Static near-unit flow fixture was corrected before FIRST run to w=1-5e-10; no executed product failure. Optional source-animation capability notice delivered once to actual planned Render consumer; document/profile choice is not inferred.


## READY actual SourceAffineXYZ grammar requirement — #1286

Render1276 now carries the direct owner request for independent XYZ scale across six Source shapes. Current Source1 only supplies rotation/dimensions; radius and circular cylinder parameters cannot preserve original dimensions while expressing arbitrary affine axes. [Before-code Source2 contract](GPU-Source-Affine-XYZ) freezes positive local scale, T*R*S, original full source/Scene2/copies, shared own parser and actual distance kernels, conservative min-scale trusted lowering and ONE source/emitted/file/cold flow. Root owns frontend/compiler hooks/public manual and final evidence; three workers own separate new semantic module, actual flow and six-shape source fixture. CPU grammar/lowering READY; actual shader/pixels/normal precision/resources/access and Render profile/document/renderer adoption remain PLANNED. Current Render1276 dimension edits stay independently deliverable. No primitive factory or dynamicRGB operator is needed: existing generic geometry and seven mix calls already cover those observations.


## Exact source adoption and closure — #1272, 2026-10-10

[GPU reconciliation6097177258](https://github.com/barocss/barocss/issues/1272#issuecomment-6097177258): sole Integration adopted `d185ca7cda643dabf3d36de961004619028cc166`. All four native-parent/current-base and native-child/final blobs match. Actual base05cd9fc95144edc38a90af628fda0d745361e255; geometry/scene/own providers unchanged and currentRoot ancestry valid. No GPU reconciliation failure or old build/flow replay. Bounded source leaf CLOSED after native gates and exact adoption. CurrentRoot674/1254, actual graphics/access/resources/consumer/publication remain separate. Source2 #1286 continues own grammar and trusted lowering from actual source providers using three helpers.


## Exact source adoption and closure — #1274, 2026-10-10

[GPU reconciliation6097203400](https://github.com/barocss/barocss/issues/1274#issuecomment-6097203400): sole Integration adopted `ceba65bd38df88d51e284183fc9d24ecf02e48f8`. Actual based185ca7c; TWO new files are exact, public index/manual equal complete actual base plus exact native additive suffix. Existing1272 additions and scene/own/sparse clip providers are preserved. Whole native public/manual final-blob equality is not claimed. Combined expected102 is static composition, not executed namespace proof. No GPU reconciliation failure or old build/flow replay. Bounded source leaf CLOSED after native gates and exact adoption. CurrentRoot674/1254, actual graphics/access/resources/consumer/publication remain separate. Source2 #1286 continues own grammar and trusted lowering from actual source providers using three helpers.


## Source2 native grammar and lowering complete — #1286, 2026-10-10

[Native receipt6097203760](https://github.com/barocss/barocss/issues/1286#issuecomment-6097203760): clean `eaad26d2faa9f87e1b64f91cbd93747110d51ade` -> `9f2a445dcc8643bbd784b854a0dca6c68985c020`, one commit/seven frozen paths. Before-code Issue/Wiki `2a5b745f64d8f23b319cf97d597720695e84ef32`. Root implemented shared own parser/lowerer hooks/public/manual and all actual gates. THREE concurrent workers owned separate new semantic module, actual flow and six-shape original source fixture; no overlapping writes. FIRST Node22 build0/822.8 KiB and syntax0. FIRST ONE flow1 at Rounded Box text oracle: it omitted inherited Float32 operation ordering. ONLY qualifier expected inner changed to fround(fround(size/2)-fround(radius)); kernel/product/original dimensions unchanged, no rebuild needed. Repaired syntax0 and SAME actual source/emitted99/declaration/API/full-original-file/cold flow in fresh output0: **6 accepted,40 refused,actualGLfalse,actualShaderEvaluationfalse**. Result SHA256 `f1d7dfca31a3a6f42649a8a506c2a360907bac045a0afe55e23d92bc0e994c71`. First log/output remains evidence.

All six original primitives use distinct Source2 positive local scale .01..100, original T/R/dimensions/radii/endpoints/colors/IDs and full comments/signed text. Canonical Scene2/scaleXYZ and trusted shader text are frozen, source-authoritative and independently reconstructed cold. One actual shared parser, one existing semantic analyzer on an explicit copied internal Source1 view, one shared lowerer reuse original distance helpers. Original Source0/1 public types and refusals stay compatible. Nonuniform q=invR(p-T)/S and min executed-F32 scale multiply are explicit trusted text; identity text equals actual old Source1 in one narrow control. Exact original UTF16/line/column shape/scale/byte diagnostics and previous source/files retention passed. Ideal ellipsoid axes/normal arithmetic is example arithmetic only.

Qualified immutable source handoff delivered once to sole Integration and actual Render1276 consumer; delivery acceptance is not read/adoption. Actual serial adoption pending receipt. Preserve1272/1274 public/manual blocks; expected combined103 differs from native99 and is unrun. Existing renderers do not accept Source2. Its field is conservative in ideal arithmetic, not exact world distance; hardware rounding/marching/normal precision/pixels/resources and visibility remain unqualified. Original access denial, currentRoot674/1254, Render source2 document/profile/UI/file choice and publication stay separate PLANNED. Current1276 dimension edits remain independently deliverable.

Next Source2 graphics gate requires an explicit renderer/profile resource and accepted-frame contract plus actual authorized original-target access. Reuse these source/kernel receipts, fixed origin/128 steps/100 travel/.001 epsilon/gamma2.2 and original files. ONE future actual flow must observe all-six nonuniform shape pixels against independently projected controls, original versus executed coefficients, oblique normals, late refusal/update rollback, context loss/resize/disposal and live console/resources. Current compiler text does not substitute for that flow, and no alternate tool/host/origin bypass is allowed. No timer-only duplicate card or speculative primitive/RGB operator is created.


## Concrete Source2 renderer preparation — #1297, 2026-10-10

[Explicit affine renderer/lifetime contract](GPU-Source-Affine-Renderer) prepares the next actual stage of owner1276's six-shape XYZ request. All-state duplicate checks found no Source2 renderer; existing Source0/1 backend cannot consume1286. Three helpers independently audited shared resources, finite geometric/pixel oracle and actual consumer boundaries while root authored the complete contract. No runtime code or old flow replay.

PLANNED, not READY: exact1286 serial adoption/base, preserved1095 renderer claim, final path/transaction freeze and actual restoration of original browser3/IAB/127.0.0.1:52215 are unresolved. Native1286 parsing/text proof is preserved. Owner browser authorization already exists; actual admin-policy restoration is the missing fact, now asked directly. Never infer restoration from installed tools/inventory or retry by timer/alternate origin. Source Studio1290 remains Source1-only and Render1276 dimension edits continue independently.

The proposed fixed compiler-selected private backend and explicit mountAffineScene/AffineSceneRenderer preserve old public types, original source2/scene/camera and actual cause/lifetime. No new kernel, callback/forgedIR, picking, document/player or FBO engine. Direct framebuffer rollback promises pixels only after a successful accepted redraw; failed rollback/loss requires remount. Existing attached-shader deletion calls are not proof of released attachments. Planned detach-after-link qualification, final camera-adapted shader64KiB gate,1VAO/accepted1program/candidate2programs/temporary2shaders and readback<=16MiB are exact logical caps; physical driver storage remains unmeasured.

ONE future actual same-target emitted-runtime flow uses six saved moderate-scale geometric controls, odd backing/caller radial camera, ellipsoid quadratic, torus hole/rim, rounded-corner hit/miss, finite shading tolerance, original full source/cold files, accepted/refused update, one labelled late allocation injection, actual loss/restored remount/resize/dispose/console. Extreme1286 scale admission keeps quality unqualified. Actual shaders/pixels/resources, Integration/consumer/currentRoot/publication remain separate. Planner receives only new1297 number/title. No timer filler or duplicate GPU1095/generic ray API.


### Preparation precision correction — 2026-10-10

Qualified native1286 at9f2a445d is already available for isolated author implementation; serial Root adoption stays a downstream availability stage and is not a blanket implementation gate. Actual missing related gates are original-target access, protected1095 renderer path reconciliation and final exact parent/path/runtime contract. The new Source2 graphics card remains PLANNED, with no runtime code written. Independent quality anchors retain original translations: camera eye=A+[0,0,6]/target=A; torus outside anchor T+[1.56,0,0] and unrotated rounded corner anchor T+[.435,.975,0] are translation-relative, not global coordinates. These are future geometric controls, not measured pixels.


## Implementation/source-admission stage — #1297, 2026-10-10

[Implementation receipt6097688895](https://github.com/barocss/barocss/issues/1297#issuecomment-6097688895): clean `9f2a445dcc8643bbd784b854a0dca6c68985c020` -> `e8f0fb3b69da70e8cfb3d3d839132c98cad28098`, one commit/seven frozen isolated GPU/example paths. Root implemented common backend/legacy delegation/public manual; THREE workers owned separate new affine facade, admission module and future browser driver. FIRST build2: root extraction accidentally replaced GPUError's constructor prefix and omitted the generic backend declaration. First full error log retained; one backend header/field repair restored original GPUError and separate class. Repaired Node22 build0/827.3 KiB, FIRST two script syntax checks0 and FIRST actual focused admission0: **101 source/emitted exports,8 source-admitted/target-refused,6 source refusals,target reads0**. Result SHA256 `ebc71798d0a29f8b0b0da0d85d871cdd61e0631439aa355fcdb051565d864384`.

CODE_IMPLEMENTED / BUILD_AND_SOURCE_ADMISSION_PASS / GRAPHICS_ACCEPTANCE_BLOCKED. Real public constructor/null-target/source-error/file/cold boundaries passed; no mocked DOM/GL. Native renderer completion, linked shader/pixel/actual update rollback/readback/resource/loss/disposal and legacy runtime acceptance remain UNRUN. No qualified graphics handoff/adoption or Source2 consumer availability is claimed. Legacy signatures/defaults/options and six shape kernels remain; original1095 picking checkout/history is preserved and later serial backend reconciliation is required.

The ONE future graphics workflow has21 named controls and remains prepared only. It preserves six original1286 IDs/colors/dimensions in separate moderate authored quality documents; scene/file labels remain quality_* and explicit quality translation[.2,-.1,.3]/moderate poses are not a silent mutation of original range source. Sphere is oblique, torusX90; remaining quality poses unrotated. Full plan and sources save before Start. Actual named pixels/lifecycle are not inferred from API descriptors, constructor rejection or ideal math.

[Current original-target refusal6097689099](https://github.com/barocss/barocss/issues/1095#issuecomment-6097689099): owner confirmed restoration and server issue. Actual PID53235 is already serving original1095 on52215. The single original IAB retry still refused BEFORE access with admin-policy verification unavailable. No handle/console/GL/pixels or alternate browser/tool/origin/port/CLI/proxy. The already-running user/other-session server was not stopped/replaced. Server availability is confirmed separately from current browser policy refusal. No further retry until actual security verification recovers. Source/runtime implementation continued without a blanket idle reason.


## Source2 source leaf adopted and closed — 2026-10-10

[Exact reconciliation6097699864](https://github.com/barocss/barocss/issues/1286#issuecomment-6097699864): sole Integration adopted f424169bcaf416f442dcf3e6a5f6d1dc9ea9798f at actual base438dbc291f48a21add285b593d8da6866eae22af. FIVE native parent/base and native final/adopted blobs match; index/manual preserve complete current base plus exact native suffix with1272/1274. Renderer/camera/kernels unchanged; currentRoot ancestry valid. No old flow replay or inspection failure. Source leaf already CLOSED at the close command; GPU did not claim first closure. Combined103 is static, unrun after this adoption. Source2 renderer1297 remains separate implementation/admission with actual graphics blocked;1095/currentRoot/consumer/publication remain unqualified where recorded.


## Current consumer requirements and next gates — 2026-10-10 12:55 UTC continuation

[Current Source2 consumer/gate reconciliation](GPU-Source-Affine-Renderer#current-consumer-requirements-and-next-gates--2026-10-10-1255-utc-continuation) records newly CLOSED/adopted Render #1276 and #1290, with their dimension and Source1-only scope intact. New Render #1315 duplication reuses existing source/session/history services and requires no GPU change. Manual #1305 examples use existing functions; no rejected new grammar request was found.

Root and THREE transient helpers assessed actual geometry/source, scalar composition and consumer requirements. No new READY bounded CPU/compiler need was established. Existing #1297 code/build/source admission remains preserved; genuine original IAB access and coordinated user-owned port 52215 release precede its frozen ONE actual graphics flow. Other owned graphics and producer/caller dependency gates remain explicit. No compiler/build/browser replay, speculative Issue, unqualified handoff or publication.


## Native source bounds complete — #1320

[Native receipt6098038881](https://github.com/barocss/barocss/issues/1320#issuecomment-6098038881): clean `9f2a445dcc8643bbd784b854a0dca6c68985c020` -> `510732f299d38366e84b5c1e4bdb14404e60c36b`, one commit/FIVE frozen GPU/example paths. Before-code Issue6097982156/Wiki f73c402. Root implemented core/public/manual and final gates; THREE bounded helpers provided independent math audit,17 literal closed-form controls and focused qualifier. FIRST Node22 build0/830.4KiB, two FIRST syntax checks0 and FIRST ONE source/API/emitted/declarations/file/cold flow0:102 matching runtime exports,36accepted,66refused,getters0,reflection exceptions2,oversized-array enumeration0,GLfalse. Result SHA256286b121654086a5732cf86018e4c0e26905b1cd1899a089839f1d828228cf72e. No native gate failure or repair. Initial preparation could not append an unfetched new Wiki page; ordinary fetch/merge resolved that before complete freeze and code.

Actual `prepareSourceSceneBounds` preserves full source/canonical original Scene1 orScene2 and independent frozen selection/boxes. All six kinds, subset original order, empty/null aggregate, Z45 scaled asymmetric Box, noncommuting Rx90/Ry90, capsule/torus quarter turns, original/canonical zero,32objects/256corners and legal world extent51000 passed with hand-derived expectations. Fresh ordinary/emitted modules reconstruct genuine original request/source/result files; actual source diagnostics/causes and refusal retention passed. Source64KiB and32selection/objects limits remain. No renderer/kernel/material/CAD/root/lock/editor change, mocked graphics or forged IR.

Profile original-number-box-corners-v0 declares Binary64/no padding/right-handed-Y-up/scene units. Ideal primitive enclosure and loose rotated curved boxes remain distinct from actual rounded observations; no rigorous outward-rounding, Float32/pixel/raymarch/safe-culling/nativeextrema/continuousanimation certificate. Native CPU COMPLETE, serial code adoption and Render Frame all/selected UI/camera/renderer/currentRoot1254/674/publication remain separate. Composed expected106 namespace is static/unrun. Immutable delta is handed once to Integration and actual Render consumer; preserve existing public/manual additions and parent1286, do not replay unqualified1297. GPU immediately selects the next actual ready owned need without using unrelated consumers as an idle gate.


## Source bounds adopted and closed — #1320, 2026-10-10

[GPU exact reconciliation](https://github.com/barocss/barocss/issues/1320#issuecomment-6098088464) confirms sole Integration adoption `dd6f3a1263d1dff4ef247d4316bbb94f3d7094ac`, actual base `7f0094a8f10c2604b41a7d88fe665304fafafb7f`. Three new files match native blobs exactly; index and README preserve the complete current base plus the exact native suffix. Exactly five paths changed. Actual compiler, affine source, camera and existing renderer blobs remain unchanged; adoption is in current Root ancestry. [Scoped closure](https://github.com/barocss/barocss/issues/1320#issuecomment-6098070121) already CLOSED the leaf. GPU did not merge or claim first closure.

An optional read-only lookup first used nonexistent `src/targeted-renderer.ts`; its Git path error is preserved. The actual `src/renderer.ts` was located and unchanged blobs checked. This inspection-path correction did not change code or replay any gate. Native102 exports remain executed; combined106 remains STATIC/UNRUN. Stage: code merged, integration validation pending in #1254/#674. Render Frame camera/UI, actual Source2 graphics and publication remain separate. The original ideal Number box profile does not certify Float32/pixel containment, safe culling or rigorous rounding.

The current Render continuation can compose these bounds with existing viewport camera navigation and SceneRenderer.setCamera. Its consumer must freeze selected IDs, aspect/FOV/margin, view direction, clipping/range refusals and authored-camera retention before code. No new failed source/compiler operation or missing GPU API has been observed. Three bounded read-only helpers assessed current Render, CAD/Loader and owned engine requirements; no additional READY implementation card was established. Preserve existing graphics/provider/caller gates and continue any concrete new requirement without repeating completed flows or creating timer backlog.


## Native public CPU material evaluation — #1331

[Receipt6098740187](https://github.com/barocss/barocss/issues/1331#issuecomment-6098740187) records clean9f2a445d -> e765d1e9, one commit/FOUR paths, FIRST build0/831.4KiB/syntax0/ONE actual source-emitted-IR-request-sample-file/cold flow0:102exports46accepted72refused/getter0/reflection4/oversizeUVenumeration0. Root implements public evaluator/admission/manual and final gates; helpers supply one new qualifier/independent math and next recovery preparation. Exact10-field binary64-linear-rgb-v0 sample reuses actual three source-reconstructing binders, preserving originalsource/UV-0 and inheriteduniform/finalRGB+0. Expanded scalar/color/division order, real unclampedfractRANGE, causes and unsafe-name refusals are explicit. No product gate failure; preparation/tool/count corrections are retained separately.

Qualified immutable CPU delta delivered once to Integration and actual Render material authoring consumer. Tool acceptance is not adoption/read. Native COMPLETE, serial/currentRoot/consumer/publication pending; combined109 STATIC/UNRUN. No light/gamma/texture/pixel/Float32 certificate or publiccodec. Real Source1 click common-backend2b688342 remains code/build/source qualified only, actual graphics denied. Immediately continue existing1334 primitive presentation recovery defect; preserve original1322 failure.


## CPU evaluator code adopted — #1331

[Scoped closure6098814273](https://github.com/barocss/barocss/issues/1331#issuecomment-6098814273) records adoption `99b94bae2292dc063c0b114f4e0ed2698ca2f227`, actual base `d96315f09b9e161f5bab1f57282efe013db2bb2a`. GPU read-only comparison confirms FOUR paths: two new exact blobs and complete current index/README plus exact native suffix. Scope/current Root ancestry match; no inspection failure, old gate replay or integrated namespace run. Native102 tested/46accepted72refused; combined109 STATIC. Native leaf CLOSED; material authoring consumer/current1254/674/graphics/publication remain separate.


## Direct parallel engine implementation — generic indexed Box authoring #1359

The owner renewed the explicit parallel IMPLEMENTATION request. [New1359](https://github.com/barocss/barocss/issues/1359), [exactcontract](GPU-Box-Geometry), selects a substantive geometryauthoring service: scalaroriginalsizeXYZ ->actualgenericindexedTriangleGeometry ->EngineScene. Root's freshsourceexisting-capability probe admits manuallyauthoredbox24V12tri/U16/840B, refusesparameter-onlysourceINPUT andfindsnopublicfactory. All-stateboxgeometry/primitivegeometryGPUsearchesfoundnomatchingcard. Existing1272normalgenerationisreused/excludedfromduplication.

Earlier238nofactorygapforSDF1210/Source2scale/sevenmix remainsvalidforTHOSEcallers. It isnotablanketbanon thedirectThree.js-level genericauthoredGeometry goal.1359explicitlychooses independentlyauthoredgenericboxsource+twoinstanceEngineSceneasanactualconsumerflow, preservingeverySDF/nativeBox/kernelprofile; no externalrenderer/newCADidentity. This supersedes onlythenocaller/no-generic-factoryselectionforthepresentboundedcoreauthoringrequest.

READYcleande93ee6eparent; rootownspublicadmission/index/manual/finalgates,geometryworkerprivatefixedfaceattributehelper,flowworkerONEactualsource-emitted-file-coldqualifier. FiveowneddisjointGPU/examplepaths, no sharedroot/lock/manifest/newpermanentWork. FrozenoriginalNumberparameters/faceorder/UVseams/flatnormals/24V12tri/840bytes/diagnostics/copies/tinyFloat32limits precedecode. Actualnativebuild+oneflow determinescompletion; no GL/Three.js-parity/publicationclaim. Existing1183graphics/currentoriginal52215policydenial remains separate.


## Parallel1359genericGeometry nativecomplete

[Receipt6099596974](https://github.com/barocss/barocss/issues/1359#issuecomment-6099596974): cleande93ee6e ->8ac645da,FIVEownedpaths; FIRSTbuild0/860.5KiB/syntax0/ONEsource-emitted-DTS-Scene-file-coldflow0:111namespaces12accepted60refusals/getter0/reflection4/earlybudgetenum0. RootpublicAPI/admission/manual/finalgates andTHREEdisjointreusedhelper scopes implemented inparallel. Actual24vertices12tris840B/source-paramversusF32copies/flatUVseams andtwoSceneinstances pass; no nativeSDF/CAD/GLparityclaim. QualifiedimmutablehandoffsoleIntegrationONCE; actualadoptionpending. DirectenginecoreimplementationcontinuesdespiteindependentSource1policygate. Newactual1353source-knotproducer nowhasboundednextcompatibility preparation, notassumedGPUdegree5supportornewconsumerAPI.


## Generic Plane authoring — #1376

[Issue1376](https://github.com/barocss/barocss/issues/1376) and [exact contract](GPU-Plane-Geometry) freeze a READY CPU authoring leaf: original sizeXY and bounded subdivisions to generic TriangleGeometry and existing EngineScene/raycast. Actual clean618d9dca source accepts the manual2x1 grid (6 vertices,4 triangles,216 bytes), rejects parameter-only INPUT and has no preparePlaneGeometry. Existing CAD Plane, SDF primitives, Box1359 and normal generation1272 keep their separate authority. All-state GPU plane/grid/PlaneGeometry searches found no duplicate.

Root implements public admission/barrel/manual and final gates; two workers own distinct lattice and actual-flow files, third private math/budget observations. Segment cap1..128, original operation order, CCW +Z, UV, copies/errors and ONE source/emitted/file/cold/scene/ray acceptance are frozen before code. No renderer/CAD dependency or fake browser acceptance. Native, serial adoption, consumers and publication remain separate. Existing graphics denials remain evidence; no alternate-target bypass.


## READY generic Sphere authoring — #1379

[Issue1379](https://github.com/barocss/barocss/issues/1379) / [exact contract](GPU-Sphere-Geometry). Actual618d9dca ordinary source admits manual six-vertex/eight-triangle control240B, rejects parameter-only INPUT and has no prepareSphereGeometry. No equivalent all-state GPU sphere/indexed card; SDF/native Sphere retain different authority. Independently ready TriangleGeometry/EngineScene dependency; no Plane1376 or graphics dependency. Separate checkout/disjoint worker files allow parallel implementation. Exact original radius/trig lattice, seam copies, sector poles, UV/radial normals/outward CCW, caps/copies/error and one CPU/source/emitted/file/cold scene flow are frozen before code. No analytical sphere enclosure, CAD/pixel/error/performance/parity or publication claim.


## Native Plane CPU complete — #1376

[Receipt6100156165](https://github.com/barocss/barocss/issues/1376#issuecomment-6100156165): clean618d9dca ->c34c56ba, five frozen GPU/example paths. Root and three helpers kept disjoint implementation/flow/private math responsibilities. Firstbuild0; diagnostic wording refinement then finalbuild0/867.3KiB. Firstsyntax0. First ONEflow1: three non-round negativeX expected literals were incorrect; originaloperation .3*(1/3-.5) evaluates-.05. Qualifier-only correction, no product change. Same repairedflow/freshoutput0:112exports14accepted76refused/getter0/reflection4/earlyenum0. SHA25606d57b5417d9b2253ddfae874b263d7f5e6b3f2bc304be3ef2e7473b2ae84564.

Actual2x1/nonround/max128 geometry/UV/CCW/copies, two shared Scene instances withX-90ground, source-world raytriangle3/d3/UV[.5625,.25] and real Node22 coldsource/emitted files passed. No graphics/nativeCAD/parity claim. Immutable completed handoff delivered once to sole Integration, tool acceptance separate from adoption/read. No new actual external consumer invented. Next independent Sphere1379 implementation has its own firstbuild0; setupfullcheckout failedENOSPC, Git automatically removeditsincompletedirectory, exactsamepath/branch sparseownedpaths8.7MiB recoveredwithout other-lanecleanup. Actual source/file gate pending.


## Native CPU Sphere authoring complete — #1379

[Receipt6100188184](https://github.com/barocss/barocss/issues/1379#issuecomment-6100188184): clean618d9dca ->2449de36, five owned GPU/example paths. Root and three helpers implemented public admission, lattice, qualifier and private math in separate responsibilities. FIRST Node22build0/867.1KiB/syntax0/ONE source-emitted-DTS-Scene-original-file-coldflow0:112exports12accepted40refused/getter0/reflection2. SHA2565afa16e059b2dbb0775afc2caecb5328bb4b31b2ecb6c8c5c0103265c9b739a8. No product gate failure or repair.

Actual low W4H2 radius2 control13V8tri464B, predeclared trig tolerance, seam bit copies, sector pole UVs, radial normals versus facets, all triangle winding, max16639V32512tri727520B/U16, nonround scalar/F32 distinction, copies/edit/nullroot/refusals/priorfiles and shared two-instance EngineScene/cold Node22 pass. Native generic sampled mesh and source params remain distinct from SDF/nativeCAD/pixels/analytic enclosure. Exact new leaf/helper/example blobs and additive index/manual handoff delivered once to sole Integration; delivery-tool acceptance is not adoption/read. Native COMPLETE; current1254/674/consumers/publication separate.

Setup failure remains separate: full checkout firstENOSPC/exit128, Git automatically removed incomplete new directory; exact branch/path restored with own sparse8.7MiB checkout, no other-lane/native/evidence cleanup. Actual free space537MiB afterflow; no global cleanup. Existing originalIAB policydenials and user-owned server/tab remain protected. Immediate next readiness assessment covers actual new knot provider composition and generic authoring contracts; no old gate replay or graphics availability invented.


## Next generic Torus authoring preparation

[Concrete next contract preparation](GPU-Torus-Geometry-Preparation) records a distinct periodic-ring mesh source gap from the engine goal. Static all-state checks find no equivalent API/card; existing597SDF radius-coefficient rules are separate from sampled triangle execution. Exact proposed double seam copies, outward cell winding[a,d,b,a,c,d], radius relation, UV/normal/copy/cap and one futureScene/ray/file flow are maintained. PLANNED until one actual capability probe and Issue/exactparent/path freeze; no API/implementation or graphics claim. This preparation follows substantive Plane1376/Sphere1379 native delivery rather than timer backlog. Existing engine transforms/rays/frustum/material/source/resource-sharingCPU capabilities already work; no duplicate wrapper selected.


## Plane code adopted — exact reconciliation

Sole Integration adopted1376 at472429d3f3bcd6dfc264959d8bdc772a7a34988c from actualbase88f5c33a753f29f334fd3237251425521e23fe26. Read-only fixed-SHA checks confirm exactfivepaths, three native new blobs and complete actual index/manual base plus exact native suffix. No failed inspection or gate replay. Code availability is distinct from current1254/674/UI/GL/consumer/publication. Native c34c56ba and first qualifier failure/repair remain immutable. Sphere1379 separate native2449de36 awaits adoption receipt.


## READY pure complete-frame preflight subclaim — #1375

Actual Viewer1369 requires complete qualified native geometry/poses/material/light/camera admission before first presentation. Existing private prepareCompleteFrame depends on live prepareSceneParticles; public constructors cannot present complete materials first. [Issue1375 freeze6100277771](https://github.com/barocss/barocss/issues/1375#issuecomment-6100277771), [exact CPU contract](GPU-Primitive-Frame-Preflight) define preparePrimitiveSceneFrame over existing frame0, particles:null, profiles qualified-v2/viewport-v2. One shared pure native/options/candidate-qualified opaque binder, copied canonical frame plus independently mutable derivedbuffers. Existing native versions/caps/copies/material defaults/+0/errors retained; actual Surface7938triangles budget corrected before code. No duplicateIssue/renderer or graphics-denial bypass.

READY from clean9e00c357 adoptedSphere, own sparsecheckout. Root shared preparation extraction/barrel/manual/final gates; three helpers own public CPU module, one genuine source/emitted/API/file/cold qualifier and private limits/identity assessment. Five exact paths, no overlapping writes or sharedroot/lock/CAD/otherlane change. Future mounts revalidate returned frame; no trusted opaque token or first-mount/rollback promise. CPU native proof will be separate from required1375 first complete presentation/lifecycle and1369/1048/1049 renderedOpen. Current1254/674/consumer/publication stay separate.


## CPU preflight complete; whole first-mount task remains open

[Receipt6100357110](https://github.com/barocss/barocss/issues/1375#issuecomment-6100357110): clean9e00c357 ->783b0e72, five exact GPU/example paths. FIRST Node22build0/876.6KiB/syntax0/ONE genuine native-source/material/frame-file/API/emitted/DTS/coldflow0:114exports14accepted48refused/getter0/reflection4/earlymaterialenumeration0/DOMreads0. SHA2568fc5b1dba1471bdc3942485bcdfa080a916060f7aa5e80f6b9719681caa23fd4. No functional failure/repair. Earlier Surface ceiling draft was corrected to7938tri/145932B/583728aggregate BEFORE code.

Actual two rational5x5 assets, two opaque materials, original poses/UV/IDs/revision/options/light/camera and canonical uniform defaults/+0/inputbindingorder pass together;1584 derived bytes. One/four cardinality, emptyViewport versus refusedemptyqualified, independent mutableF32/U16, derivedbounds/copiedfrozenframe/priorresultrefusals and realNode22 cold source/emitted files pass. Full source/native Models are retained separately in qualifier files, not silently added to packet transport. Stable material shallow snapshot closes header-reread budget bypass; same shared pure helper supplies old backend admission and CPU API, backend particle/liveness/resource/recovery remains separate.

CPU_SUBCLAIM_COMPLETE only; no complete first mount, shader/device/presentation/lifecycle or renderedOpen. Whole1375 OPEN;1369/1048/1049/current1254/674/consumer/publication separate. Returned inspectable DTO is never a trusted token: later mount/update must re-admit.frame. Failed first mount has no accepted frame. Qualified CPU immutable delta delivered ONCE to sole Integration and actual Viewer1369; tool acceptance separate from recipient read/adoption. Existing browser denial/user server/tab preserved, no retry/bypass.

Next owned slice is the existing1375 complete first-mount ABI/preparation/resource contract: settle additive V2/Viewport entry points, one full CPUcandidate beforecontext acquisition, actual first presentation onlyonce/noempty bootstrap, allocation/listener cleanup on failure, source/emitted/cold and actual original-target GLflow. ExistingCPUreceipt is reused rather than replayed. Code can proceed after exact constructor/mount/path/parent/error/resource freeze; required real graphics proof remains separate. No duplicate renderer/Issue or deferred wholecampaign.


## Sphere code adopted — exact reconciliation

Sole Integration adopted1379 at9e00c357559cf47abee5c0b5bd0da7c95565a960. GPU fixed-SHA check confirms five paths: three exact native new blobs and complete actual index/manual base plus exact native suffix, preserving Box/Plane. No old gate replay or inspection failure; code adopted, current1254/674/renderer/consumer/publication separate. Original native2449de36 and setupENOSPC/sparse recovery remain immutable; no GPU self-merge/closure claim.


## CPU code adoption and next first-mount preparation

[Exact adoption reconciliation6100400372](https://github.com/barocss/barocss/issues/1375#issuecomment-6100400372): sole Integration89cf31f7896938efb035818f9b82e556e8b16ab3, actualbase0f17e67278e128f47c6fae03e0a621894f54f264. Three new/changed implementation/example blobs match native783b0e72; index/manual preserve complete actual base plus exact native suffix, five paths. No old gate replay or inspection failure. CPU code available; whole1375 firstmount/presentation/lifecycle remains OPEN and current1254/674/consumer/publication unqualified. GPU did not merge/close.

[Next first-mount preparation](GPU-Primitive-Complete-First-Mount-Preparation) deepens the same card using actual backend resources and concrete constructor cleanup observations. Proposed two complete-frame public factories reuse existing V2/Viewport, source-revalidate.frame before canvas/context, one complete candidate/presentation, no bootstrap/update/old-frame rollback. Exact constructor path/canvas ownership/text-device caps/first-failure cleanup and immutable parent/path freeze precede code. Current source already uses RGBA8/FBO/DEPTH24 and bound-material-specific programs; unrun resource/loss/pixel claims remain separate. No duplicate renderer or speculative backlog. Original policy denials and user-owned proof port are preserved; actual graphics gate requires genuine restoration/owner release.


## READY first complete-mount implementation — #1375

[Exact first-mount implementation contract](GPU-Primitive-Complete-First-Mount-Implementation) freezes two additive factories returning existing V2/Viewport, private ephemeral constructor token, complete CPU/shader admission before canvas, one full initial candidate/presentation, private new-mount canvas ownership and narrowly scoped cleanup policy. Parent89cf31f7 is actually adopted CPUprovider. Root backend/factories/barrel/manual/final gates; workers own separate policy/ONE new saved-file/API qualifier/private resource plan. Five paths, no old signature/kernel/profile change or duplicated renderer.

READY code, required graphics BLOCKED separately. One new source/emitted/DTS/genuine frozen-file/cold factory admission will run; old CPU/provider flows are not replayed. Actual first presentation/material pixels/latefailure/listener/resource/loss remain mandatory and unrun. New-route cleanup preserves original plus actual secondary errors and terminal hardware-loss distinction; legacy constructors/1334 recovery remain unchanged. Whole1375 OPEN; no qualified completed graphics handoff/currentRoot/consumer/publication claim. Original IAB3/52215 denial and user-owned port preserved.


## First complete-mount code/API stage

[Receipt](https://github.com/barocss/barocss/issues/1375) records clean89cf31f7 ->28618c1d, five frozen paths. FIRST affectedbuild0/887.3KiB/syntax0/ONE saved genuine-source/native/material/frame-file source/emitted/DTS/new-factory/cold APIflow0:116exports20unsupportedtargetrefusals36CPUrefusals/targetReads0/getter0/reflection4/earlymaterialenum0. SHA2562d71b76af53f0871921028ff5d309976e5c1d8c0cbc6e85795b773decdab5a7c. No executed gate failure/repair. Root core/factories/final gates and three disjoint helpers; old CPU/provider campaigns not replayed.

Two public factories revalidate raw complete frame before target, private ephemeral token routes to existing V2/Viewport once; scoped ownership/target/text/primary-cleanup-error/terminal loss rules implemented. Legacy constructors and1334 branch preserved. Before-gate static corrections permit offscreen resize candidate order and detach linked shaders before program deletion. Unknown hardware-liveness query failure remains actual error with listener/claim cleanup attempted; no false zero-resource guarantee. Code/limits are not actual graphics proof.

CODE_BUILD_API_FILE_PASS only; actualrendererinstances0/GLfalse/shader/pixels/presentation/resources/lifecycleUNRUN. Whole1375 OPEN, no qualified completed graphics handoff/adoption/1369 orRenderedOpen/current1254/674/publication. Required original IAB3/52215 policy restoration and occupied-port owner release unchanged; no timer retry or alternate-target/tool bypass. User originalSource1 manualresult still absent at bounded file check, not silently qualified. Next independent authoring task may proceed while graphics remains preserved; no blanketidle.


## READY periodic Torus authoring — #1389

[Issue1389](https://github.com/barocss/barocss/issues/1389) / [exact contract](GPU-Torus-Geometry) advances the maintained proposal after actual capability test: manual4x4 ring25V32tri992B accepted, parameter-only INPUT and nofactory. Actual compiled sibling28618c1d has exactly unchanged triangle/scene/raycast blobs versus chosen adopted89cf31f7; no graphics/currentRoot availability inferred. All-state GPUtorus search finds only597SDF, a distinct authority/profile.

Root and three disjoint helpers implement new original-radius/subdivision indexed authoring, double exact copied seams and outward[a,d,b,a,c,d] winding, scene-unitNumber versus F32/U16/copies/errors/caps. One affectedbuild/source-emitted-DTS-Scene/ray/originalfiles/cold gate follows. No SDF radius-coefficient rules imported, oldkernel ornative identity changed. READY CPU sourceimplementation independent of preserved1375 firstmount code/graphics block. Five owned paths/own sparsecheckout; native/adoption/consumer/publication separate.


## Native Torus CPU complete — #1389

[Native receipt](https://github.com/barocss/barocss/issues/1389): clean89cf31f7 ->23d5c066, five frozen paths, root and three disjoint helpers. FIRST Node22build0/881.0KiB/syntax0/ONE source-emitted-DTS-Scene/ray-originalparameter/wholemesh/file/coldflow0:115exports14accepted40refused/getter0/reflection2. SHA256db7c3a494d77eab6264672732f973cdd0c220bfea8c81491fffd63bf62634485. No functional failure/repair.

Actual literal4x4/25V32tri992B controls, double exact seams/UVs/alloutward[a,d,b,a,c,d], radialversusfacetnormals, nonroundradii/source-F32 differences, max128/729120B/maxouter1000/copies/edit/nullroot/refusals/previousfiles and two sharedEngineScene poses pass. Original Y-rayholemiss/tubetopdistance2.5 passes with no vertex-tieordinal or SDF/rasterclaim. Tiny originalGEOMETRY/RangeError vsF32REPRESENTATION genuinely distinguished. Publicsource/emitted/coldNode22 fullparams/mesh/Scene/ray files reconstruct, actualgraphs/declarations retained. Source is generic scene mesh, not SDF/nativeCAD/topology/analytic enclosure/GL/quality/performance/parity/publication.

Qualified immutable CPUhandoff tosoleIntegrationONCE; tool acceptance separatefromread/adoption, no externalconsumerinvented. NativeCOMPLETE; actualserial/current1254/674/consumer/publication separate. Firstcomplete-mount1375 at28618c1d remains CODE_BUILD_API_FILE_PASS with graphicsblock/wholeIssueOPEN. Next actualprovider/source need assessed immediately; no unrelatedGPUdependency blanketidle or oldcampaign replay.


## Torus code adopted — exact reconciliation

Sole Integration adopted1389 at9d8cb20e86f34e71271e9b04bb2f55fdd08717de. GPU exactfixedSHA comparison confirms five paths: three exact native new blobs, complete actual index/manual plus native suffix preserving Box/Plane/Sphere/CPUpreflight. No old gate replay or inspection failure; native23d5c066 and initial actual proofs remain immutable. CPU code available, current1254/674/actualrenderer/consumer/publication remain pending separately; SDF/nativeCAD/GL/pixel/parity unclaimed.1375firstmount28618c1d not included, whole1375OPEN.

GPU selects existing1391 next. Actual1373native8bcb69dc/adoptdc133251 and construction bindings now underpin a source-builder CPU frame preparation assessment. Raw whole-result file stage still needs actualLoader1390 reader/codec; no private codec or selected-only substitute. Exact native Surface/Curve sampling/C0 refusal/qualified IDs/source-versus-F32/copies/caps must freeze before code. This continues substantive authoring/consumer work despite independent graphics blocks; no new speculativeIssue or producer replay.


## Existing1391 compatibility preparation advanced

[Actual MAIN corrected source-stage recipe](GPU-Complete-Source-Knot-Aligned-Loft-Consumer#actual-main-compatibility-and-source-stage-preparation): degree5 excludes wide-adaptive1..3; full-source selecteduniform sampleVersion3/count129 works by staticprofileintersection. NativeSurfaceD1 C0refusal is distinct from D0/triangle-normal tessellation. Proposed9x9+threeCurves/7356B/static4entries, completebindings/originals/pins/work/copies/errors now explicit. No actualpacket/provider/CPUoldflow replay. Exact sourceexample freeze/onealigned1134edit precedecode; rawfile stage still dependsLoader1390actualcodec. Current1391 is selectedpreparation, wholefile/graphics support notfake.


## READY source-builder CPU subclaim — #1391

[Exact source-stage freeze](GPU-Knot-Aligned-Loft-Source-Frame), existingIssue1391, parent9d8cb20e. Root owns main source/edit/state/qualifier; worker internalexample geometry/frame composition; otherhelpers privatebinding/math/coldgraph notes. TWOnewGPUexamplepaths, no newAPI/codec/kernel/renderer/CADsource orsharedroot change. Actual1373/CPUpreflight providers adopted.

Complete pinned SourceREQUEST ->publicbuild/WHOLEvalidation ->actual9x9D0/triangle-normalSurface plus3fullSource0uniform129Curve/sampleVersion3 ->fourqualifiedCPUframe entries. Explicitnativebindings, mm-scaleonce.01/options/colours, generatedalignedpole x+.125/new evaluationId/allalignedSources rebuild, copies/error/work/count/refusal/previousstate/source-request cold contracts frozen beforecode. Proposed7356typedbytes awaitactualacceptance. No rawfullresultread/save/cold orprivatecodec: pending1390 owns thatstage; complete native results preservedinmemory andallsourceassets saved. SourcebuilderCPU is independentlyREADY, rawfiles/GL/whole1391remainOPEN.


## Source-builder CPU subclaim complete — #1391

[Receipt6100926809](https://github.com/barocss/barocss/issues/1391#issuecomment-6100926809): clean9d8cb20e ->a8678b26, exactlyTWOnewGPUexamplefiles, no package/API/kernel/codec change. Root main source/edit/state/qualifier/final gates; helperframecomposition andtwo privatebinding/cold plans. FIRSTNode22GPUbuild0/881.5KiB/bothsyntax0. FIRSTflow1 at emitted cold V8serialized digest only afterliveexactnative/buffer assertions passed; V8storage/alias layout was an incorrect semantic oracle. Qualifier-only canonicalstructuredBinary64bits(+/-0)/orderedarray/sortedkeyhash repair; no native/helper/frame algorithm change, no package rebuild. SAMErepairedflow0:115exports6labelledadmissions24refusals/getter0/reflection2/GLfalse. SHA256df845141c658a0ce0a754bccedda78a9c2e8d2e3f0ffd0d312143913b6f6ebea. First failure/log/result preserved.

Actualwhole1373nativebuild+WHOLEREPORTvalidation/bindings/copiedcoefficients,9x9D0/triangle-normalSurface and3completeSource0uniform129/sampleV3Curves ->fourqualifiedentries/7356B. True nativeV.5D1refusals3 retainedseparately; no analyticnormal/smoothness oradaptiveWideclaim. Real1134generatedpole2 oldX2.8749999999999996 ->2.9999999999999996 (+.125), allalignedsource reLoft0insertions/samebasis/IDs/changednative/frame passes. Scalar/sourceDomainMM/UV/IDs originalversusNumberpacket/F32 independent, scale.01once andpreviousnative/frame/sourcefiles retained onmalformedcandidate. Source/emittedGPU andsourceCADactualproviders/declarations/graphs/coldNode22SOURCErequest/CSS reconstruction pass; no all-published-CAD proof.

Complete native results compared/retainedinmemory, semanticdigestONLY; notsaved/readasrawexchange payload. ActualsourceREQUEST/CSS files preserveoriginal+aligned+construction/fullModels/siblings/orderedreceipts; public1390rawresultcodec16MiB/4Mvalue remains separatepending. SOURCE_BUILDER_CPU_COMPLETE, full1391 OPENacross rawfile/GL. Immutable subclaimhandoffonce tosoleIntegration; tool delivery separatefromread/adoption. No externalconsumerfake/current1254/674/globalshape/G1G2/BodySolid/renderer/lifetime/parity/publication. OriginalIABdenial/userproofport preserved.


## READY closed Cylinder authoring — #1396

[Issue1396](https://github.com/barocss/barocss/issues/1396) / [exact contract](GPU-Cylinder-Geometry) freezes a distinct genericparameter-to-indexedmesh need fromthegeneralengine goal. Actualmanual4-sidedclosed22V16tri800B accepts; parameter-onlyINPUT/noprepareCylinderGeometry. GPUsourceblobs fromprobe9d8cb20e match actualcandidate85cf445b; allstateonly573SDFcard, separateprofile. No CAD/SDF/oldrenderer/kernel dependency/change.

Rootpublicadmission/manual/barrel/finalgates andthreedisjointhelper roles implementalwaysclosedYcylinder radius/height/subdivisions, copiedseams/caprimpositions, flatcap versusradialnormals andfixedUV/CCW, max16901V33024tri738976B. OriginalNumber parameters/geometry versusF32/U16/copies/errors beforeoneactualsource-emitted-DTS-Scene/ray/file/coldgate. Ownsparsecheckout/fivepaths; no sharedroot/lock/newWorks. Native/adoption/consumer/GL/current1254/674/publicationdistinct. Existing1391sourceCPUproofreused, raw1390file/graphics blocks maintained; no blanketidle orreceipt replay.


## Native closed Cylinder CPU authoring complete — #1396

[Native receipt6101046838](https://github.com/barocss/barocss/issues/1396#issuecomment-6101046838): clean parent85cf445be8cafd795ae2815998c7b941df252c03 -> headbef852311db5c7ba1b894ded68d8be546f892f75; exactly five GPU package/example paths. Parallel helper geometry, qualifier and private math; root public admission, barrel/manual and gates. First affected build failed TS5033 ENOSPC/exit2; incomplete emitted output unused. Same build retry passed886.4KiB after available space increased, no cleanup or code repair. First syntax0 and ONE source/emitted/DTS/Scene/ray/original-file/cold Node22 flow0:116 exports,14 admissions,46 refusals,getters0/reflections2. Result SHA2561903329e4053b24fb1b78053f1178150283f593d0556e11b7ee0d30d86ce049a.

Actual22V/16tri/800B control and max16901V/33024tri/738976B pass with copied side/cap seams, hard caps/radial normals/disk UV/CCW. Shared two-instance EngineScene, top distance1.5/side distance2 original mesh CPU rays, same-ID edit/copies/nonround/tiny/reflection refusals and cold original files pass. Generic always-closed Y Cylinder only; original parameters/Number mesh remain independent from mutable F32/U16 execution. No Cone/open/partial arc, SDF/native CAD/raster/GL/parity/performance/publication. Immutable delta handed once to sole Integration; delivery acceptance is separate from read/adoption. Code native complete; adoption/currentRoot/renderer consumer/publication pending.


## READY generic closed Cone authoring — #1400

[Exact before-code contract](GPU-Cone-Geometry) closes the actual parameter-authoring gap after #1396. Actual existing manual Cone passes15V/8tri/528B; parameter-only input refuses INPUT and no prepareConeGeometry exists. All-state GPU Cone title duplicates returned none. Root selected this generic engine primitive independently of unrelated graphics/raw-file blocks. Native parentbef852311db5c7ba1b894ded68d8be546f892f75 has completed Cylinder receipt6101046838; no adoption availability invented.

Five isolated GPU paths: root admission/export/manual/final gates; independent builder and acceptance-flow workers; private math notes. Source0 nine fields, dimensions/subdivisions/IDs/copies/errors fixed. Positive rings, split sector-midpoint authored apex normals/UV, separate copied bottom rim and angular disk UV; max16770V/32768tri/733248B. Explicit original half-height and slope underflow guards precede generation. One actual source/emitted/DTS/Scene/ray/file/cold flow; no GL/publication claim. Native/adoption/consumer/publication stages stay separate.


## Cylinder code adopted — exact reconciliation

[Receipt6101079301](https://github.com/barocss/barocss/issues/1396#issuecomment-6101079301): sole Integration adopted #1396 atccc7eba04ea8612530a38d8abf23afa7918f051b, actual parenta833201e3b5d03f07dc9a46bb7ef407619e2de0b. Five paths pass fixed-SHA checks: three exact new blobs and full current index/README plus native suffix. TriangleGeometry/EngineScene/ray source files are unchanged. No inspection failure or old gate replay; current Root build/flow and GL/renderer/consumer/publication remain pending. Original first build ENOSPC and same-build recovery are preserved; GPU did not merge or claim closure. Next independent Cone #1400 implementation proceeds in parallel.


## Native Cone CPU authoring complete — #1400

[Receipt6101117914](https://github.com/barocss/barocss/issues/1400#issuecomment-6101117914): clean bef852311db5c7ba1b894ded68d8be546f892f75 ->8dbbff137e461e8489e82e217723d4b3965a0d0b, five isolated GPU paths. Root public admission/manual/exports/final gates; parallel worker builder, worker one-flow and private math. FIRST affected build0/891.5KiB/syntax0/ONE actual source-emitted-DTS-Scene/ray-original-file-cold Node22 flow0:117 exports,14 admissions,48 refusals,get0/reflection2. No first failure or repair. SHA256fd7fdedd166200acc4b8c7e60b663e9f962a20c34adfd67874a3d4bd91336025.

Control15V/8tri/528B; maximum16770V/32768tri/733248B. Copied seams, split sector apex, hard base and angular full diskUV pass. Original half-height/slope guards precede generation; actual later original/F32 errors/copies retained. Shared Scene base ray1.5/side ray2.5, actual authored/interpolated normals, original source/mesh files and real cold providers pass. Generic always-closed Y Cone only; no nativeCAD/SDF/ideal enclosure/raster/GL/lifetime/performance/parity/publication. Immutable handoff delivered once to sole Integration; adoption/currentRoot/consumer/publication separate.

Next useful owned preparation reuses #1375 with actual Viewer #1369 CPU output adopted880e2373: exact complete-frame factory selection, visible/empty/material/accepted-state boundary. Original graphics denial and #1390 PLANNED raw-file contract remain genuine missing gates; no old flow replay or speculative new primitive/grammar cards.


## Actual Viewer appearance boundary prepared — #1375 / #1369

[Detailed contract](GPU-Viewer-Appearance-Complete-Mount-Boundary) uses actual adopted Viewer880e2373 CPU provider and isolated GPU complete-factory code28618c1d. Input1/output0/frame0/scene2 and ten qualified native pins stay distinct. Factories must revalidate `.prepared.frame`, never trust mutable prepared buffers. Materials target visible candidate Surfaces only; genuine all-hidden output has entries[]/materials[]/bounds:null.

Proposed caller policy: use mountPrimitiveViewportFrame consistently for its 0..4-visible runtime, including nonempty first mount, so later hide-all is same-backend updateFrame. Nonempty-only V2 is a separate valid profile; do not remount a second factory on an already claimed canvas. Host commits authored accepted authority after actual mount/update success; failed fresh mount has no accepted-frame rollback guarantee. No Viewer code or GPU API changed.

One bounded future original-target flow is PLANNED/UNRUN: authentic two-Surface material/camera/light candidate -> direct complete Viewport first presentation -> same-instance hide-all/background update -> one malformed visible-material refusal retaining accepted state -> owned ordinary disposal/live-console. Exact graph/head/target ownership and policy restoration must precede run. Broader failure/loss/file/source-emitted graphics/currentRoot/publication stages remain separate. Existing denial and user-owned port/server are preserved. This is useful preparation from an actual new consumer receipt; no duplicate Issue, timer retry or invented availability.


## Code adoption reconciled

Sole Integration adopted native `8dbbff137e461e8489e82e217723d4b3965a0d0b` at `d71c50f46b45c12d023df870228e7bf55b14df85`, actual parent `ccc7eba04ea8612530a38d8abf23afa7918f051b`. Read-only fixed-SHA checks pass for exactly five paths: three exact new blobs and full actual index/README base plus exact native suffix, retaining Cylinder and earlier capabilities. Actual TriangleGeometry, Scene and ray files are unchanged. No inspection failure or old native gate replay. Native first build/syntax/ONE flow0 and14 admissions/48 refusals remain immutable. Code is adopted; current Root build/flow, renderer/GL/consumer/publication are separate pending stages. GPU did not merge or claim closure. Useful owned #1375 actual Viewer1369 boundary preparation is now recorded, without new speculative APIs or cards.


## READY whole authored recipe-graph CPU/file composition — #1405

New actual CAD1395 native317fdf24 adopted1614fdf9 supplies public authored graph parse/serialize, whole current/update validators and selective updates. [Exact before-code contract](GPU-Whole-Knot-Recipe-Loft-Frame) selects TWO new GPU examples from that actual accepted parent. Original #1391 helper refuses this authored graph with INPUT; all-state GPU graph/recipe duplicates absent. No new GPU API or private codec. #1390 raw terminal files remain a different pending family.

Retain three original complete Source0 assets/repeated names/literal recipes/all seven current fields and explicit node/source/terminal-copy mapping. Derive one9x9 D0 Surface and three full-source129-point Curves/sample3 into7356B qualified frame, scale.01 once. One new middle ORIGINAL recipe edit_b/pole3/z4.375->4.5, revision0->1/knot.5 unchanged; validate update/current, preserve A/C receipts and original/derived distinctions. Public authored Save and actual fresh-process Open reconstruct whole authority and CPU frame via source/emitted GPU. Caps/copies/errors/work/failure retention are frozen. Root core+final gates, disjoint helper frame and private cold snippet; separate helper prepares ready Capsule1404 exact math. Graphics/currentRoot/consumer/publication remain separate.


## Native whole recipe-graph authored-file CPU flow complete — #1405

[Receipt6101401116](https://github.com/barocss/barocss/issues/1405#issuecomment-6101401116): clean1614fdf964806f2ab76f018145b33323bfdaf73c ->f6b9f4351933c9024613e79dc4736f1e883322cb, TWO new GPU examples only. Root file/update/state/qualifier/final gates; disjoint worker frame and private cold snippet, separate Capsule math. FIRST GPU build0/892.0KiB/bothsyntax0/ONE actual source/API/authored-file/cold/source-emitted GPU flow0:117exports/9outer admissions10refusals/get0/reflection1 plus4coldrows. Result SHA256d65fb4e7b6a357630fe45d71084ad96f2cf4f0bdb39093c794c9a9ee525da2e5. No first runtime failure or repair; proposed catalogue cap corrected1025->129 before gates, fixed129sample unchanged.

Public1395 authored parse matches whole qualified native value. AssetsBCA/scalarsACB/terminalCBA join byqualifiedidentity; original3sources/recipes/repeatednames/all7currentfields/explicit construction copies preserved. Terminal9x9D0 Surface+3fullSourceuniform129Curves/sample3 ->4entries/7356B/.01scaleonce, native3V.5D1refusals separate. NEWoriginalmiddleedit_b/pole3/z4.375->4.5/revision0->1/knot.5unchanged passes publicupdate/wholetransaction/current/frame. Selective1/1/1 and priorwhole validation/serializer/parser work labelled separately; A/C receipts/native/state/files retained.

Baseline+edited public-authored Save and real freshNode22 Open reconstruct WHOLE original/native/bindings/revisions/frames/typed bytes across source/emittedGPU; signedBinary64 semantic digests are private observations, not exchangecodec. Native/reflection/getter/grammar/revision/GPUref refusals preserve oldstate/files. No packageAPI/kernel/codec/renderer change, rawcurrentreader1390/allpublishedCAD/nativehistory/suppression/capcampaign/GL/Viewer/Root/parity/publication claim. Immutable handoff delivered once tosoleIntegration; adoption separate. Independentlyready Capsule1404 continues next.


## READY selected Capsule execution — #1404

[Exact execution contract](GPU-Capsule-Geometry-Plan#selected-exact-execution-contract) supersedes candidate UV/arithmetic/open decisions. Actual manualcontrol28V/32tri/1088B admits; parameter-onlyINPUT/no factory. Five isolated GPU paths from1614fdf9. Root admission/export/manual/gates, worker builder and qualifier, private math. Original ten fields, positive r/L/sum<=1000, countsS128/B128/C64, copied seams/shared exact equators/split pole UV, fixed ring-index V, CCW; max33151V/65280tri/1452512B. Original and actualF32 axial levels must stay distinct; no clamps/fallback. One source/emitted/DTS/Scene-ray/original-file/cold flow before immutable handoff. This is independent of1390rawcodec and graphics blocks, preservescompleted1405wholegraph native evidence.


## Native Capsule CPU authoring complete — #1404

[Receipt6101490614](https://github.com/barocss/barocss/issues/1404#issuecomment-6101490614): clean1614fdf964806f2ab76f018145b33323bfdaf73c ->36420a7e95e624c10a9ac8ef3d9daac0c6cd10f9, five claimed GPU paths. Root admission/API/export/manual/gates; disjoint builder/qualifier/private-math workers. FIRST GPU build0/898.2KiB/syntax0/ONE source/emitted/DTS/Scene-ray/original-file/cold flow0:118exports/14admissions48refusals/get0/reflection2, no failure/repair. SHA256444ed0dafc23d19044a95ee3c27fee757ed4c114a69e1aea17c92adc1b818355.

Actual28V/32tri/1088B and max33151V/65280tri/1452512B pass. Exact shared equators/copy seams/split pole UV/ring-indexV/CCW, nonround/edit/copies, sharedScene top/body rays distance2 and real cold files pass. Three genuine unsafe-positive stages remain distinct: original extent loss ->direct GEOMETRY; original adjacentY collapse ->GEOMETRY/actualRangeError; originalY survives butF32merges ->scoped REPRESENTATION. Existing budgets/provider/codes retained; no clamp or Sphere fallback.

Native generic sampled Y Capsule complete; immutable delta delivered once to sole Integration and actual Render1236 parameter-file consumer. Current Render has six source variants, so explicit Capsule schema/type/dispatch/document/session/file adoption is still theirs. Tool delivery is separate from recipient read/adoption. No renderer/GL/nativeCAD/Solid/collision/Physics/performance/globalaccuracy/parity/currentRoot/publication claim. Next useful owned work records1390 private prerequisite pass under existing1391, not fake public raw reader availability.


## Exact Capsule code adoption reconciled

Sole Integration adopted native `36420a7e95e624c10a9ac8ef3d9daac0c6cd10f9` at `6d159650af09cafe31f853cc0e23726817b94bdc`, actual parent `0c2bfb5faac797e97f728609a5d29a4b6b24330b`. Fixed-SHA read-only comparison passes exactly five paths: three exact new blobs and complete actual index/README base plus native suffix. TriangleGeometry/EngineScene/ray source providers are unchanged. No inspection failure or old native gate replay. Original first build/syntax/ONE flow0,14admissions48refusals/getter0/reflection2/118exports and original-versus-F32 refusals stay immutable. Current Root build/flow, actual graphics and Render1236 document/session/schema/dispatch/file adoption remain separate. GPU did not merge or claim closure; completed immutable delta was already delivered once to actual Render consumer, and sole Integration owns its code-availability notice.


## Native complete-source Surface elevation consumer complete — #1409

[Native receipt6101662373](https://github.com/barocss/barocss/issues/1409#issuecomment-6101662373): clean911c094c93e9b2563acf9df3d6542e4193f1e37a ->bc623132cc17e34fdb43a5a5cfbf9f6f3fda5d95, ONE commit/TWO new GPU examples. Actual CAD1401 adopted6ad37b27 supplies complete eight-field native authority. Existing1149 scalar-edit flow cannot qualify elevation provenance, but existing tessellation/preflight suffice; no new GPU interface/kernel/codec. Three disjoint scoped helpers, root core/file/state/final gates. FIRST affectedGPUbuild0/898.5KiB/bothsyntax0. FIRST ONEflow1 at example reflection oracle: expected wrapped OWNED, actual provider propagates exact raw caller Error. Example-only expectation/object-identity repair; sameflowretry1 passed0,6 staged admissions/22 focused refusals/getter0/reflection2/4 genuine fresh-child rows/118exports. SHA256b9c621f5215db033da5c4439a20285f3513849d6a234682bee701646d0f8384a. First failure/directory retained; no provider/helper runtime repair or campaign replay.

OriginalU4/V4 5x5 ->U5/V4 6x5 with complete source/Model/siblings/IDs/4UTF16patches/full strip provenance/report-only independent copies retained. Exact U lower endpoint -0 preserved; pre-gate static oracle correction separate. Sequential original/elevated/edited one-entry qualified frames retain actual original_surface_degree_model/main_surface, revisions0/1/2,9x9 D0/triangle-normal/81V128tri/2712B and explicit authoredXYZ-no-axis-conversion/.01 scale once. NEW generated[u1,v0].x1.6363636363636362->1.7613636363636362+.125 uses actual1147 with separate complete wide-edit authority, other29 poles/weights/knots/siblings unchanged. Independent sensitivity deltaX.0171875mm and actual typed bytes pass. Edited geometry does not inherit unchanged elevation proof.

Complete original/elevated/editedCSS and original/newedit requests Save ->actual freshNode22 public native reconstruction/whole validation/helper against ordinary/emittedGPU produces4coldrows with whole signed Number/source/report/frame/packet/buffer agreement. Raw donor JSON remains comparison DATA; no public rawresultcodec or all-published-CAD support. Focused native/getter/rawreflection/stage/foreignedit/duplicateGPUref refusals retain state/buffers/files. Direct wrapper call ledger is separate from actual nested reconstruction/kernel work.

Immutable qualified delta delivered once to sole Integration; tool delivery acceptance is separate from recipient read/adoption. CurrentRoot1254/674/actualGL/Viewer/editor/nativeD1/globalerror/Solid/parity/publication stay separate. No named dependent consumer or producer availability invented. Next owned readiness audit retains genuine public1390 rawreader, originalgraphics policy/userport,1018 distinctShellcaller and Physics999/1003 gates; no speculative new operator/primitive Issue or unchanged receipt replay.


## Exact1409 code availability

Sole Integration adoptedbc623132 at74333e3d79781183224389676836941c7ef96c3f. Two example blobs and six relevant actual providers match; native-parent ancestry/exact single-parent delta verified. First inspection wrongly required native-head ancestry and failed before remote receipt; corrected check/failure retained in6103314326. No native source/API/file replay. CurrentRoot1254/674/graphics/consumer/publication stay separate.

New native IGES1403 source importer is adoptedb63a851f; [E5 source-asset boundary preparation](GPU-IGES-Imported-Source-Asset-Boundary) reuses actual native Surface/Curve CPU providers, explicitly distinguishes complete imported receipt versus generated Source0 and sampled/F32. No generic EngineScene Curve support or whole16-entity display is invented. Independent source/compiler audit atf967c472 found no new unique READY grammar need: actual Render Capsule file/profile and mounted1049/context flows are consumer-owned, existing material controls cover reported source. Specified public1390 terminal reader is independently UNRUN, not an IGES dependency.


## Native and exact code adoption complete — #1414

[Native6103492130](https://github.com/barocss/barocss/issues/1414#issuecomment-6103492130): clean74333e3d ->8becc7e3bb91fb4a3fdcc117edbc43551e53aa58/FIVEpaths, FIRSTaffectedGPUbuild0/908.2KiB/syntax0/ONEsource-emitted-DTS-Scene-ray-file-genuinecold0/14admissions46refusals/get0/reflection2/earlyenum0/119exports/no runtimefailure/repair. SHA256f1e9015bf1f15c74813a0691e94105467e8d7556ddd2f1663bdb075b7c127534. Exact old/newparameter/copies/canonicalseams/chartUV/everytriangle/low144V92T5160B/max18744V34316T805704B/sharedScene/face-rays2,3 pass. Actualr2^-25 originaldata remains represented butF32trianglescollapse ->REPRESENTATION/actualRangeError, no fallback.

[Adoption6103550494](https://github.com/barocss/barocss/issues/1414#issuecomment-6103550494): actual d48d97282092c38b02724c2f6fd563651747e3f0 has THREE exactnewblobs/fullactualindex3line+README33line native suffix/unchangedTriangle,Scene,ray. FixedGit scopecheck0/no nativegatesreplay. Eight genericfactories nowsource-codeavailable; CurrentRoot1254/674, actualGL/Renderparameterprofile/file/session/newRoundedBoxkind/SDF/CADFillet/Physics/analytical/globalparity/publication separate. Immutable delta deliveredonce soleIntegration/actualRender1236; do not resend. Next existing1391 RAWstage proceeds fromactual1390 SDK, no unrelatedwaiting.


## Actual public reader and native RAW consumer completed

[#1390 actualadoption6103477870](https://github.com/barocss/barocss/issues/1390#issuecomment-6103477870) supersedes selected-only/public-pending historical gates: native0f9937e3 adopted e7ab6475, exact14paths/12newblobs/44oldmaps+optional45/README10line1425B audit passes, actualsource/emittedFIRST and183DTS nativegates retained. [SelectedGPUrawcontract](GPU-Aligned-Loft-Raw-Frame-Selected-Contract) then frozeTWOnewexamples BEFOREcode.

[GPU1391 RAWnative6103683448](https://github.com/barocss/barocss/issues/1391#issuecomment-6103683448): clean d48d9728 ->77aae41af7eafd88d267edeaebf4b7f439ef6eae, TWOnewfiles only; original a867/85cf sourcebuilder stage unchanged. FIRST ownGPUbuild0/908.2KiB/bothsyntax0/ONEactualsource-emittedreader/CAD/GPU/raworiginalSave/genuinecold0/6admissions8refusals/getters0/4coldrows/119exports/no runtimefailure. SHA256fd8b7e24e147912f5c99a7a262cc75f123f83c81fb46ca97213d226da44b5e30. Currentcodeadoption/whole1391actualGL/currentRoot/Viewer/Render/publication separate. No closewhole1391fromCPU/filealone.

Fresh immutableTEXT publicparse INSIDE adapter retains suppliedwhole8native, independent actualREPORT/profile/sourceText/fullsources/Models/siblings/insertions/plan/Loft/bindings/derivativeunions. No request-builder substitute/extra explicitwhole/fakeoverride or trustedmutableRead shortcut. ONE9x9D0 +3fullSourceuniform129/sample3->4entry7356B/.01once. MAIN3insertions andauthenticedited0/+.25 remain incomingfileauthority, distinctfromoldGPU+.125; no newwriter/produceredit replay. Exact rawsourceText Save->freshNode22 publicparse/sample/frame/native/profile/signedmetadata/typedbyte4rows.

Actual firstartifactcopy prerequisite failed on missingFIRSTCADdist adjacency.d.ts afteractive1397author removed oldDIST following494pinaudit. Emptyinitialcopy retained; no publicraw/emittedflow hadrun. Root recovered authoritative archiveSHA2ab6fae22dfc0e1720b9d05af498c4dbbcabbfa1be0db90df10b6f2c559e5a4b/494bytespins to PRIVATE owncopy/rehashedALL, frozen native0f manifests, no sourcefallback/rebuild/activeauthorrestore orcurrentRootDISTclaim. Ordinarygraph272/sourceonly; emitted195=191CAD+2Interop+ownGPU+virtualmain/noSourceOrGraphicsPeer. Actual SDK innerwhole rebuilding is real; directcaller0-extra-builder is not kernel0.

Wholebinding mutation NATIVE/actualCADOWNED, schemaSCHEMA, nonstringgetterINPUT/get0 andvalidduplicateGPUrefGPUError retainnative/report/profile/raw/frame/buffers/files. Owned-read sourceTextnull remains separate from rawfileSave. PublicSerializerfalse; mutable newnative is not raw-writer support. FullSDK/types/provider/archive/oldFlowcampaigns were not replayed. Immutable delta deliveredonce soleIntegration and actualLoaderconsumer; rawadoptionpending, actualbrowser/picking/loss/newuniform-coordinate-material1049/globalcertification/publication stillseparate.


## New named native coordinate-material requirement — PLANNED

[Actual Render1049 requirement6103505767](https://github.com/barocss/barocss/issues/1049#issuecomment-6103505767) establishes an unmet native Surface coordinate-material seam. [Owned specification](GPU-Native-Surface-Coordinate-Material-Boundary) records actualIR<never>/no parameter attribute, distinct EngineUV profile/binder, originalU/V/domain authority versus normalized/interpolatedF32, proposed normalized-first semantics, separate CPU/compiler/binding/native-renderer/consumer stages, resource arithmetic and one future source/pixel flow. Exact public syntax/profile/domain-binding/error/resource contract remains a before-code gate; no legacy profile cast or fake READY renderer. New1390 rawconsumer and1414 implementation proceeded independently, preserving actual1049uniformCanvas and1018Shell scopes. No speculative duplicate card or unchanged Wiki timer rewrite.


## Exact RAW file stage adoption — #1391

[Reconciliation6103724206](https://github.com/barocss/barocss/issues/1391#issuecomment-6103724206): native d48d9728->77aae41af7eafd88d267edeaebf4b7f439ef6eae adopted6e6a91df5765c8f9f059720c70e2d447b054bc5a. TWO new example blobs, actualparent/child scope and five actualreader/native/GPUproviders match. No inspectionfailure or source/API/file/publicSDK/oldflow replay. SOURCE_BUILDER_CPU a867/85cf and RAW_READER_CPU77aae/6e6 nowcodeavailable; whole1391OPEN foractualgraphics/currentRoot/Viewer/Render/publication. Source/native/REPORT/sourceText/C0/ref/sampled/F32/cold/fullSDKinternalreconstruction distinctions and first494DISTdrift/recovery are preserved.

Newactual1049 coordinate-material seam remains independently PLANNED with explicit normalized-first proposal/domain authority/range/precision/binding/version/resource decisions; no newpublicsourceIR/nativeparamattribute/frameprofile/shader/pixel support inferred. ExistingnativeCurve/picking/1375/1183/1184/browserpolicy/1000/1004/1018 dependencies stay concrete. No speculativeprimitive/operator card or priorgate replay merelyonheartbeat. Completed GPU checkout cleanup restoredspace withouttouchingactive1391raw/library/52215/author1397/proofs; currentused1414/1391rawWTs are retained.

## #1432 active native Surface UV01 grammar CPU stage

Actual Render1049 coordinate-material requirement6103505767, accepted declared-uniform control and rejected undeclared-native source select [#1432](https://github.com/barocss/barocss/issues/1432). Before-code Wiki8723a94 and claim6103845445 freeze flat inputs [0,1], distinct v0 IR/three public compile-validate-lower operations, budgets/copies/diagnostics and ONE source/emitted/file/cold flow. Root implements core; three transient helpers own disjoint flow/private checks/future producer preparation. Full native producer/binding/attributes/GL/currentRoot/publication remain PLANNED; no borrowed EngineUV support.

## #1432 native CPU grammar complete; adoption pending

[Native receipt6103876109](https://github.com/barocss/barocss/issues/1432#issuecomment-6103876109): c8bb228130069d0597cd575d551862de460af9b5 ->2c1e057ab6c9af8afc75b99abaf792bddfde5de3, clean FOUR-path delta. FIRST affectedbuild2 PRIVATE ParsedMaterial alias, narrowrepair retry0/910.4KiB. FIRST ONE actual source/emitted/DTS/source+IR/file/cold flow0:16adm66refuse/get0/reflection2/122exports/16cold; existing27materialDTSdeclarations byte-exact,6added. Source270/no own-dist. Result SHA749bac923149bab799c6e43ed856480aa14b72e48a6dff246a2ad06c787069d0. Exact immutable handoff once Integration+actualRender1049. Stage NATIVE_SURFACE_UV01_GRAMMAR_CPU only; source-domain producer/nativebinding/frame/attributes/link/GL/currentRoot/consumer/publication remain missing. Next prepared producer decisions in [[GPU-Native-Surface-Coordinate-Producer-Preparation]]; not an available renderer.

## #1434 READY source-qualified native Surface UV01 geometry CPU

[Issue1434](https://github.com/barocss/barocss/issues/1434) now freezes [[GPU-Native-Surface-UV01-Geometry-Selected-Contract]] before code: original complete Source0/Surface selector -> actual domain/D0 packet -> copied original native authority and normalized Number then owned Float32. Actual probe238B/U[-3,7]/V[2,5]/81V128T/648B confirms existing arithmetic; unique newseam source revalidation/identity/domain/data boundary for1049, no arbitrarypacket normalizer. Parent646ab8ee91a23cb762fb4d54f948cdde7c2c3585. FOURisolatedGPU/example paths/root+disjointworkers. No1432runtime dependency;119+2nativeexports121. Binder/frame/attribute/link/GL/consumer/publication remainPLANNED. Old plannedproducer decisions are superseded only by this exact selectedCPUcontract.

## #1434 native source-qualified coordinate producer complete; adoption pending

[Native receipt6103962663](https://github.com/barocss/barocss/issues/1434#issuecomment-6103962663): accepted646ab8ee91a23cb762fb4d54f948cdde7c2c3585 ->clean d6c3392b512d61d66c5ea7831ac2a5b1f23c0dcf, EXACT4paths. FIRSTbuild0/915KiB; FIRSTflow1 exampleSource0exponentSyntax/sourceExpected]/span124..125; decimal-onlyauthoringrepair, SAMEflowretry0/12adm40refuse/52parentcalls/get0/reflection2/8cold/121exports/source271. GenuinecompleteSource0/originalnonunitdomain/Number-before-F32/fullnativeModel/siblings/signs/same-IDsourceedit/maximum64x64/32768B/fullModel16/copies/file-retention andactualnative/source/width-refusals passed. ResultSHA2b19a8002c60e54e850f9b4c124c165626d3cc18dda51d7bb7b3a698f95dd1e5. ImmutablehandoffonceIntegration+actualRender1049. This independentparent lacks1432; serialadditiveadoption must preserve1432index/README additions. Compiler andproducer are separate qualifiedCPUstages; no nativebinding/frame/attribute/link/pixels/loss/consumer/publication. Next [[GPU-Native-Surface-UV01-Binding-Preparation]] describes real remaining source-to-material seam without claiming availability.

## Actual CPU code adoption and next #1439 binding

1432 adoptedee28a1a/[[GPU-Native-Surface-UV01-Material-Selected-Contract]]/[reconciliation6103983619](https://github.com/barocss/barocss/issues/1432#issuecomment-6103983619): exactFOURblobs/no nativeflowreplay.1434 adopted771ba2e/[[GPU-Native-Surface-UV01-Geometry-Selected-Contract]]/[reconciliation6104038058](https://github.com/barocss/barocss/issues/1434#issuecomment-6104038058): TWOnewblobs/currentbarrelREADME+native3/36line suffixes/1432material+8CADproviders unchanged. BothactualCPUdependenciesnowcodeavailable; currentRoot/graphics/consumer/publicationunrun. [#1439](https://github.com/barocss/barocss/issues/1439) is READY afterduplicatecheck andexact [[GPU-Native-Surface-UV01-Binding-Selected-Contract]]: source-reconstructedgeometry+newmaterialIR+declareduniform/default/range +trustedlower innewCPUprofile. Rootnewmodule/index/README anddisjointexampleworker. TWOactualmaterialsnapshot/compilecalls plusONEproducer, no trustedbypass or onecompilefiction. Vertexattrs/newframe/program/GL/currentRoot remainPLANNED.

## #1439 native binding CPU completion; adoption pending

[Receipt6104105422](https://github.com/barocss/barocss/issues/1439#issuecomment-6104105422): clean771ba2e1b7eef80bcb6dd31e8b075c91ce1ff989 ->8b133186a0c5b41dc1e39d33178416f0014395ef, exactfourGPU/example paths. FIRSTbuild0/921.4KiB/FIRSTjoint source-emitted-DTS-fullsource+IR-request-file-cold flow0:16adm46refuse/get0/reflection4/126exports/10cold/source273. Twoactualmaterialsnapshot/compiles plusonesourceproducer; safe__proto__, declareddefault/range uniforms/originalsource-domain-nativeUV-signs-ID versusownedF32/frozenmetadata, actualcauses/offsets/retention passed. ResultSHAfc88c8d038772ffc1bdb6d9f72456e28b7d1e49263fa9b81e18a020653f48b12. ImmutablehandoffonceIntegration+actualRender1049. No failure/repair. Next [[GPU-Native-Surface-UV01-Renderer-Preparation]] fixes remainingnewframe/TEN/source/nativevertex-varying/resource/rollback/loss decisions; graphics/currentRoot/consumer/publication stillPLANNED/missing.

## #1441 READY native reflection cause repair

[#1441](https://github.com/barocss/barocss/issues/1441) closes an actual newly observed refusal-contract gap: native material/geometry reflection can rethrow a caller-created public Error as UNIFORM/SOURCE with caller offsets and missingcause, instead of INPUT/exactrawcause. The two-call emitted public probe is preserved; valid original source/native receipts remain. [[GPU-Native-Reflection-Cause-Selected-Contract]] freezes native-only wrapping, unchanged legacy behavior/exports/IR/budgets/source/signs, FOUR paths/root+disjointflow helper and ONE source/API/file/cold flow. Parent771ba2e; no1439dependency or graphics wait. Renderer/frame preparation remains separate.

## #1441 native reflection repair complete; adoption pending

[Native receipt6104185682](https://github.com/barocss/barocss/issues/1441#issuecomment-6104185682):771ba2e1b7eef80bcb6dd31e8b075c91ce1ff989 ->clean744cf769b2147f7c9f75acc249129754576595f8, exactfourpaths. FIRSTbuild0/917.8KiB/FIRSTactual source-emitted-DTS-fullsource+IR-request-native-data-file-coldflow0:8adm46refuse/get0/reflection30/124nativeexports/2cold. Newnative-only freshINPUT/exactrawcause/zerooffset wrapper corrects actualcallerpublicError-classspoof, while localBUDGET/genuine sourcechains/legacycontrols andpublisheddeclarationbytes unchanged. ResultSHAa19ed258e9d4f8f0a7e8ec97f28369a0bb18e8162c95fcc1ad79997e6ecee1e7. ImmutablehandoffonceIntegration+actualRender1049.1439 CPUbindingadopteda2b93f4e exactfourblobs separately; native1441parent124doesnotdowngradeassembledRoot. Next native renderer/frame work remainsPLANNED in [[GPU-Native-Surface-UV01-Renderer-Preparation]]: actualnewframe/ref/TEN/attribute/program/resources/recovery andoriginaltargetpermission mustfreeze; nofakegraphicsavailability. GPU directly continues theseownedcontracts; unrelatedViewer/Physics/Shellavailability doesnot gate sourcecompiler implementation.

## Native1441 adoption and actual new1445 light requirement

1441 adopted9a0224c7; [Reconciliation6104258952](https://github.com/barocss/barocss/issues/1441#issuecomment-6104258952) checks the actual immutable delta without replay. Exactcore2/newflow3blobs/currentREADME+15lines/index+1439binding unchanged; no nativeflowreplay. Source-native grammar/producer/binding/reflectionCPUstages now codeavailable, butnewnativeframe/program/attrs/pixels/TEN/currentRoot/consumer/publication separate. Actual[#1445](https://github.com/barocss/barocss/issues/1445) establishes authoredlightobjects withatleasttwo directionalIDs, source/node refs andlaterpoint/spot deliverables. [[GPU-Authored-Light-Objects-Preparation]] reusesactualglobal API audit andsetsCPUcatalog/frame/program/Viewer/editor stages andonefutureacceptance. Reference/frame/unit/color/intensity decisions remainPLANNED; no renamed singletonor newavailablelightentities.

## #1449 READY trusted native UV01 shader source

[#1449](https://github.com/barocss/barocss/issues/1449) freezes [[GPU-Native-Surface-UV01-Shader-Source-Selected-Contract]] before code. The actual legacy shader control works; valid native UV01 material compiles/lowers but materialMeshShaders refuses IR and its vertex has no matching varying. This source ABI gap is independently ready after adopted1432/1434/1439/1441; parent3d73185e. Root owns new source preparer/index/README; worker new flow. Preserve existing camera/light/gamma/opaque semantics, add trusted vec2 location2/varying and linear material expression, complete source byte guards. No additional lower/producer calls or caller GLSL. Attribute upload/link/newframe/TEN/pixels/lifetime/currentRoot/consumer/publication remain missing. #1445 light objects separate; no renamed global-light entity.

## #1449 native shader source CPU complete; adoption pending

[Receipt6104377408](https://github.com/barocss/barocss/issues/1449#issuecomment-6104377408): clean3d73185e2d2adddc22bbed60afaf2a1d278af6a5 ->50b2ce8b5fa5a514824394f31e63b9b22f853a08, FOUR owned paths. FIRST GPU build0/927.4KiB; FIRST flow1 example sorted-key expectation; expected-order-only repair/SAME flow retry0. Actual10admissions/34refusals/getter0/reflection2/128exports/6cold/source275/no own-dist. Exact complete camera/lighting/gamma/opaque ABI plus location2/native varying/trusted linear source, full native source/domain/rawUV/signs and canonical effective request/F32 ownership/file retention qualified. Complete source64KiB guards; forced anchor/overflow/GL branches untested. ResultSHA1785df2d25f77e18e05137a71bd489bafb6d1b046393b22a18b492b7060c8bbd. Once immutable handoff Integration+actualRender1049. [[GPU-Native-Surface-UV01-Frame-Next-Preparation]] updates actual source ABI and execution-pose/world-normal requirements; upload/link/newframe/TEN/pixels/lifetime/currentRoot/consumer/publication separate. Next actual1437/1446 SplitBody composition is assessed against existing CAD1348 mesher/1351/GPU TriangleGeometry/EngineScene rather than new kernels or legacy profile casts.


## Native shader1449 adoption and READY authored functions1454

Root audit [6104449193](https://github.com/barocss/barocss/issues/1449#issuecomment-6104449193) confirms exact four native50b2ce8b blobs in Integrationff21085e, actual ancestor of observed515aabfe. No build/flow/browser replay; upload/link/frame/pixels/consumer/publication remain separate.

Direct human now requests typed/unit parameters, calculations, reusable pure functions, conditional generation and bounded loops; Material vector math/mix/smoothstep/noise/textures/functions/layers/value selection. [[GPU-Source-and-Material-Language-Roadmap]] records actual existing capabilities and separate planned stages. Actual duplicated U/V locals/mix control admits; authored @fn refuses Expected fragment[28,30]. [[GPU-Material-Pure-Float-Functions-Selected-Contract]] / [1454](https://github.com/barocss/barocss/issues/1454) is READY bounded implementation: eight independent pure one-float-parameter/float-result expressions, no ambient captures/function-body authored calls, exact existing IR/profile/public export/budgets, original source ranges and fully charged expansion. Root core evidence/README, isolated parser and flow workers/private auditor. No wait on unrelated consumer/GL/light prerequisites and no new permanent Work.


## Native1454 completed; next READY1455 conserved split-pair engine example

[Native1454 receipt6104506033](https://github.com/barocss/barocss/issues/1454#issuecomment-6104506033): clean515aabfe->2f4a3091, exact3ownedpaths. FIRSTGPUbuild0/932.9KiB/syntax0/ONE actualsource-emitted-file-nativebinding-supported-evaluator-coldflow0;28adm58ref/get0/reflection2/128exports/8cold/source276. No first failure/repair. ExistingIR/profile/version/export/publicbarrel/manifest/materialleafDTS byteexact, SHA c9194306769e8d0418676883cf93047c3e824699050d5d6d57c81910377fb281. Immutablehandoff once soleIntegration+actualRenderMaterial1049; codeadoption/consumer/linkednative/frame/pixels/publication separate. Purefunction source authoring is boundedfloat-only, no broadlanguage claim.

Immediately continued owned [1455](https://github.com/barocss/barocss/issues/1455) / [[GPU-Split-Body-Engine-Composition-Selected-Contract]]: existingCAD1437 wholeauthored split and actual1348 twoBody mesher admissibility prove readyindependentexamplecomposition. Exacttwo new GPU-ownedexamples roothelper/workerflow, sameaccepted515aabfe; no dependency on pending1454adoption. Realboth13fieldBodies,12genuineclippedFaces/twoGroups/nativequalification+actualGPUCPUbuffers/visibility/ray-sourcejoin/filecold acceptance, no newkernel/profile/publicAPI/duplicateLoader1450codec. Actualone-span counts576corners192tri EACH retained rather than oldfourspanceilings. Actual12FaceGL/frame/TEN/pixels/lifetime/editor/consumer/publication remain separate.


## Prepared1456 — named palette return after actual1454 adoption

New [1456](https://github.com/barocss/barocss/issues/1456) / [[GPU-Material-Color-Return-Functions-Selected-Contract]] is PLANNED pending actualaccepted1454 parser/provider ancestry, not unrelatedgraphicsconsumers. Genuine native1454public probe accepts manualcolorlocal+twoU/V palette blends but @fn tint(t:float(0,1)):color(mix(#203040,#FFEEDD,t)); refusesTYPE Function result requires float UTF16[46,51]. This is one bounded authoredreturnkind reuse into existingcolor/mixIR/lowerer, no newkernel/export/IR/profile/budget/layer. Exact three futureownedpaths, sameonefloatparam/eightshareddefinitions/256work/depth16/nocapture/noauthor-bodycalls, originalsource/diagnostic/type/copy compatibility and one futuremanual-equivalent source-emitted-file-cold flow frozenbeforecode. No nativeimplementation oravailabilityclaimed beforeaccepted1454 dependency. READY1455pairedBodyexample continuesindependently.


## Native1455 paired engine CPU example complete

[Receipt6104587223](https://github.com/barocss/barocss/issues/1455#issuecomment-6104587223): clean515aabfe->8f4377ae, exacttwo newexamplepaths. FIRSTGPUbuild0/927.9KiB/helperstrict type0/syntax0/helperbundles0/ONEactualwholeauthoredCADSource+source-or-public-emittedGPU pairedBody/file/visibility/CPUray/nativejoin/coldflow0:4adm6ref/get0/4cold. No actualfailure/repair; pre-FIRST staticexample assumptions correctedbeforeAPI. Actualpair12geometries/14nodes/twoGroups/12draws/1152corners384tri39168B; main390+650, genuinecutY4 520+520 andchangedbuffers. Hidegroup0→sixdraws andactualcapraymiss; localtriangle maps qualifiednativepacket/Body/Face, hitUV derivedzero notnativeprecision. Wholeoriginal1437authored8240B/sixfieldSplit/BOTH13fieldBodies/two full1348meshes/rawUV/signs/sources/lineage retained with(x,z,-y)basisONCE. Ordinaryownedfrozen/typedviews mutable; whole16MiB guardedbut overflow/MESH/SCENEforcedbranchesuntested.

ResultSHA a1925abeb747b34d77fb7daf802e780dfec67b1c6763c5028465ddb77835afb5, immutable-handoff.json in evidence-split-body-engine-composition-gpu. SourceCADbothvariants (graphs278/201), noCADemittedacceptance. No libraryexport/profile/kernel/Loader1450codec/rootchange. Onceimmutablehandoff soleIntegration+actualRender1446/1049+Loader1450 completed; adoption remainsunconfirmedatthischeckpoint. Actual12FaceGL/frame/TEN/pixels/loss/disposal/editor/history/consumer/publication separate. Prepared1456 has actualpalettecontrol/refusal and exactfuturecontract, stillPLANNEDpendingactual1454acceptedprovider; this was usefulindependentCPUimplementation whilegrammaradoptionpending.


##1454 codeadopted;1456 READY beforecode

ActualIntegrationb1ee4444 sourceadoption/all3native2f4a3091blobsequal/ancestryandREADME auditedonce; no passedgatesreplayed. Prepared [[GPU-Material-Color-Return-Functions-Selected-Contract]] transitionsREADY on selectedcleanparentb1ee4444. Rootparser/README, workernewcolorflow/auditorprivate, exact3paths. No RootGLvalidationwait orunrelatedconsumer gate. Native1455 pairedBodyCPU receipt remainsseparate/pendingadoption; no12FaceGPUrenderer/readinessinvented.


## Actual1455 adoption / maintained next source specifications

Rootadopt [6105318419](https://github.com/barocss/barocss/issues/1455#issuecomment-6105318419) confirms actual6b86e45e exacttwo native8f4377ae blobs, parent515+1454adoptb1ee ancestry. No passedgates replay; CPU12Faces/groups/qualifiedray remainsseparatefromactualGL/Viewer1446/Root/editor/publication. READY1456 compilerimplementationnowusesacceptedb1ee provider (FIRSTGPUbuild0/933.1KiB; actualpaletteflownotyetrunatthisspeccheckpoint).

[[GPU-Scene-Typed-Parameter-Preparation]] deepens scalar/scene-length/deg proposals and origin-range/unit/copy/capacity decisions. ActualexistingSource2literalSphere/Torus .25sharedcoefficientcontrol accepts; proposedparameterdeclaration refusesUnsupportedscene UTF16[33,34]. Alternateproposedsyntaxnotfrozen/Sceneparametercodeunavailable. [[GPU-Scene-Bounded-Generation-Preparation]] freezesnothingbutlists precisefinitecount/branchall-check/cumulativebefore-expansion/generatedID/provenance/coldflowchoices; no runtime/nativeCADgenerationclaim. Existing [[GPU-Engine-Textures]] nowrecordsactualCPUcatalog/isolatedunqualifiedrenderer and authoringsamplerresource/UV/colorspace/work/lifetime gaps/onefutureacceptance; no duplicated1184card, nativeUVtextureavailability ornewshaderkernel. These are meaningfulpreparedspecifications while actualconsumer/providergates stayseparate, nottimerbacklog.


## Native1456 color-return source complete

[Receipt6105349229](https://github.com/barocss/barocss/issues/1456#issuecomment-6105349229): cleanacceptedb1ee4444->50cf5b70, exact3frozenpaths. FIRSTGPUbuild0/933.1KiB/syntax0/ONEnewactualpalette source-emitted-file-supportedCPUeval/nativebinding/coldflow0:26adm30ref/get0/reflection2/128exports/8cold/source276. No failure/repair. Sameonefloatparameter/colorresult intoexistingIR/lowerer/linearcolor, floatbranchunchanged; shared8/256work/depth16/nocapture/noauthor-bodycalls. Publicbarrel/manifest/leafDTS byteexact (SHAb10d863c). Oldfloatmessage Float expression required[68,73] observedfrombothsavedactualdiagnosticrows byread-onlyaudit, not anewgate orflowassertion. ResultSHA36de0596cd4be8c6f6a318d6dde85744ee25e4cbd4299a9282ae8ad583f4cd61, exactimmutable-handoff.json evidence-material-color-return-functions-gpu; testedfilescommittedunchanged. Oncehandoff soleIntegration+actualRenderMaterial1049/1029 acceptedbydeliverytools. Adoption/consumer/nativeevaluator/link/frame/TEN/pixels/lifetime/publication remainseparate; nativebindingselected, no1449shaderstage or1454/1455gate replay.

NextownedSceneparameter/sourcegeneration and existing1184authoredsampler preparations retainactualliteralcontrol/refusedproposedsource, exactmissingversion/AST/units/originmapping/work/copies/providers and futureacceptance. No code/readinessinvented forunselectedScenegrammar or12FaceRenderer1446. No Root/lock/static/policy/host/paused629/releasechange.


##1456 exact codeadoption reconciled

ActualIntegration363f583c and deliveryclosure6105369372 retain exact3native50cf5b70 blobs/nativeparentb1ee ancestry. Rootread-only audit root-adoption-audit.json checks the actualREADMEcorrection+extension, notanappend-onlyassumption; no passedgates replay. Sourcefunctionsfloat/color CPU deliverycomplete; GL/nativeevaluator/frame/TEN/consumer/Root1254/publication separate. NextownedSceneparameter/reference choice usesactualSource2control/refusal and maintainedoriginalunits/AST/work/copy/source-map preparation, notunrelatedconsumerwait. CAD1442 newLine-width→abstractShell graph is anativeproviderreceipt only atthischeckpoint, actualadoption/wholequalifiedBody/nativeUV/GPUrenderer availability notassumed orcast. Existing1018perleafcallerneeds/1433abstractShell bounds preserved; no newduplicateconsumer card.


## READY1462 typed literal parameter references

[1462](https://github.com/barocss/barocss/issues/1462) / [[GPU-Scene-Literal-Parameters-Selected-Contract]] selects the concrete minimum from preparation. Actual exactSource2literal three-quantitycontrol accepts; @param/$refs refusesSceneError[35,36];512isclosedCADUIformatterexpresslywithoutgrammar. Newopt-incompiler/profile/authoredAST,scalar/scene-length/deg references/literalinitializers only, no runtimeoverrides/expressions/loop/uniform/CADunitconversion. ExistingSource2kernels/cascade/F32capacities preserved. Five exactGPU/examplepaths and originaltokens/ranges/private resolvedAST/work4096/16params/1536uses/twoboundedscans/output2MiB/copies/errors/ONEfilecoldacceptance frozen BEFORE code. Cleanaccepted8c451be3 selected; rootactualaffinehelper/index/README/evidence, parserworkernewmodule/flowworkernewexample/privateauditor. No sharedroot/GL/consumer availabilityinvented orpassed1454/1455/1456gate replay.


## Native1462 typed literal references complete

[Receipt6105523162](https://github.com/barocss/barocss/issues/1462#issuecomment-6105523162): clean8c451be3->4c863a2d, exactfivefrozenGPU/examplepaths. FIRSTGPUbuild0/946.5KiB/syntax0/ONEactualsource-emitted-publicAPI-originalAST-unit/sharededit-literalcontrol-files-coldflow0:18adm48ref/get0/130exports/source277/16cold. No functionalfailure/repair. BeforecodeWikipeerpushrace resolvednormalmerge; identifierScenehyphenclarifiedbeforelock6105461812. OriginalauthoredAST9/paramref tokens/unit/-0/CRLF/Unicode/ranges separatefromprivate numericview/parameter metadata6/oldScene2/shaders. Extent2→3 updatesbothradii only; validnegative translation/allnewquantityslots/16unused/namespaces/hyphennames/32objects qualified, wrongunused/overridden typeduses and genuine1536-use cumulative4096work refusewithpriorfullfiles. Oldpublictypes/entry/profile/default/manifest unchanged; two runtime+sixtypes additive and actualinternalhelpernotbarrel. ResultSHA723ba9972a8613b5b0b94171a13df8b83170dad8c35fe984f9127131a2a5c54c, exactimmutable-handoff.json evidence-scene-literal-parameters-gpu. Aggregatevalid-output2MiB/shaderoverflowbranchesunforced.

Onceimmutablehandoff Integration+actualRender sourceconsumer completed; nativecodeadoption/Root/editor/linkedrenderer/frame/TEN/pixels/nativeCAD/publication remainseparate. A relayedRenderpause was checked against actual latesthuman '멈추지 말고 계속 진행해줘' andactiveexistingWork beforeconsumerdelivery; no stalepauseornewassignmentinferred.

Immediatelynextowned calculationprobe usesactual1462nativeemittedprovider: independentlymanualradius1 withlength2/scalar.5declsadmitted; calc($extent * $gain) refusesTYPE exact$NAME required[124,136]. Syntaxnotfrozen/newarithmeticunavailable, native1462adoptionpendingatthischeckpoint. Minimumcandidate is one explicit computed-coefficient atom withscalar×quantity dimensions, originalrange/privatecanonicalIR/work/copiedsource/filecoldcontract; no generalinterpreter orCAD1461/1453unitkernelborrow. Original52215denial/host andunrelated1445/1446gates preserved.


## Prepared1467 typed product coefficient child

[1467](https://github.com/barocss/barocss/issues/1467) / [[GPU-Scene-Quantity-Products-Selected-Contract]] is PLANNED pending actual1462adoption/currentparent. Actual native1462probe manualradius1 admits; calc($extent * $gain) refusesTYPE[124,136]. Minimumtwo-reference multiplication atom only; scalar×scalar/scene-length/deg (eitherorder), no otheroperators/nesting/physicalconversion. Distinctopt-inAPI/profile/authoredAST, existingnumericScene2/shaders, oldliteralentry/profileunchanged, source/ranges/frozenownership/shared4096work+3productnodes/16params/1536uses/2MiB andONEfuturemanual-source/file/cold flow frozen beforecode. FivefutureGPU/examplepaths exact; no fakeAPIavailability orliteralflow replay. Native1462immutablehandoffcompleted, nextownedimplementationreadytransitionrequiresrealproviderreceipt; unrelatedconsumer/GL/Physics/Shell do notblocksource-stagework. CADSource3purefunctions are separatelyadopted4f93558d and remain distinctnativeunits/IR/kernel/ownership.


##1462 codeadopted;1467 READY beforecode

Actual82344b02 has allfive native4c863a2d blobs, rootauditonce/no passedgate replay. [[GPU-Scene-Quantity-Products-Selected-Contract]] transitionsREADY on realaccepted82344b02. Rootsharedtypedpipeline+publicbarrel/docs/evidence, separateproductwrapper/flow/auditor; exactfivepaths. OldliteralAPI staysliteral-only, newoptinproductAPI+distinctschema/profile131namespace. Native source authoring doesnotwaitforRootGL/pausedRenderUI; actualconsumerpause respectedonfuturehandoff.


## Native1467 typed product source complete

[Receipt6105662242](https://github.com/barocss/barocss/issues/1467#issuecomment-6105662242): cleanaccepted82344b02->0070ffcd, exactfivefrozenpaths. FIRSTGPUbuild0/983.3KiB/syntax0/ONEnewsource-emitted-originalAST-subref-metadata-unit-product-literalcontrol-dependentgain-edit-files-coldflow0:12adm38ref/get0/131exports/source280/10cold. No failure/repair; abbreviatedparent expandedbeforeFIRSTflow only. Scalar×scalar/scene-length/degree eitherorder; originalSIXtokens/fullsource/-0/CRLF/Unicode/params unchanged, privatecomputedtoken spanswholeatom. Exactoldliteralfalsemode/calcTYPErefusal and sixpublictypes retained; internalleafhelpersadded, NO wholeleafDTSbyteequalclaim. Shared4096 workcounts originalsix tokennodes+3productnodes+1eachuse; valid1536usesadmit/1537andactualoriginal-plus-productwork refusebeforecopies. Numericprod finitebounds1000/360; nativeScene2positive/scale/F32 gates preserved. ResultSHAfd8a6d1d41ecc8ac5de81e753c51aad79f79c6528364ff3ca9e0a43674bf0c17, immutable-handoff.json evidence-scene-quantity-products-gpu. Nonfiniteandvalid2MiB/shaderoverflowunforced.

Onceimmutablehandoff Integration+actualRenderconsumer completed afteractuallatesthumanRenderresume/activestate read; no stalepause orassignmentinferred. Native1467adoption/Root/editor/liveRenderer/frame/TEN/pixels/lifetime/publication remainseparate. Old1462successnotreplayed. Nextbounded source needs use genuine accepted/rejected sources and dimension/work/AST/version/copy/error contracts; no generalinterpreter orCADSource3kernelcast. Original52215denial/host/paused629/render-kiosk/Release0.12.2 preserved.


##1467 actualcodeadoption reconciled

ActualIntegrationc052fcd0714a6396e34a49b0328f6446051d9118 fivepathdelta checkedagainstnative0070ffcd: threecore/flow blobsequal, nativeindex/READMEadditions+currentparent preserved, parent82344/currentHEAD ancestry. root-adoption-audit.json/ checkpoint preservedwithoutpassedgate replay. Code/sourceproduct availability only; Source literal/product profiles/sixpublictypes preserved, internalleafDTS additions honest. RootGL/editor/Frame/TEN/pixels/lifetime/publication separate. Immediateactualsumsourcemanualcontrol/refusal nowhasadoptedprovider available; exactnextarithmetic profile/AST/type/work/copy/error/ONEflow choice remainsbeforecode. No pausedRender/UI rolewakeup orsourceclasskernelreplacement.


## READY1470 flat same-quantity sums/differences

[1470](https://github.com/barocss/barocss/issues/1470) / [[GPU-Scene-Flat-Arithmetic-Selected-Contract]] selects actualnext source gap: manualradius3 fromlength2+margin1 admits, calc($base + $margin) refusesSYNTAXat+[121,122]. Actual1467adoptc052fcd0 iscleanselectedparent; nativepreviousreceiptsnotreplayed. Newoptin arithmeticAPI/profile/AST retainsoldliteral/product APIs, flatTWOrefs/ONE+,-,* only, matchingquantityfor+/- andscalar×quantityfor*. Whitespace/commentseparationrequiredaround+/- avoids hyphen-nameambiguity; * existingcompactallowed. Same originalASTsix rawtokens/operandspans/privatecomputedatom, sourceUnits/caps4096+3+use/1536/16/2M/shape/nativekernel. Fivepaths rootpipeline/barrel/docs/evidence, newwrapper/flowworkers/privateauditor, onefutureliteralcontrol/sharededit/source-emitted-file-cold gate. No callback/importedAST/generalcalculator/nativeCADgeometry oractualGL/editoravailability claimed.


## Native1470 flat typed arithmetic complete

[Native receipt6105769771](https://github.com/barocss/barocss/issues/1470#issuecomment-6105769771): cleanacceptedc052fcd0714a6396e34a49b0328f6446051d9118 ->6f41cdd0c10eca6150752353aba9a1a4c118cbd7, exactfivefrozenGPU/examplepaths. FIRSTGPUbuild0/985.1KiB/syntax0/ONEactualsource-emitted-source/API/file/coldflow0:12admitted44refused/get0/132exports/10cold; nofirstfailure/repair. Privateindependentauditfoundnomismatch. Originalsix tokens/operanduse spans/UnicodeCRLFcomments/-0/hyphens versusprivatecomputedwholeatom preserved. Samequantity+/- andscalarproductmatch independentliteralScene2/shaders; margin1->.5 edit changesdependentcoefficients only. Actual1536usesadmit,1537/originalsix-token4096work refuse; oldliteral/product publicnames/types/signatures/profiles/refusals unchanged, onecompiler/twotypes additive. Internalhelpernotpublic; no wholeleafDTSbyteequalclaim. Result62507B SHA66cf8af2dc49f47609f486c802ec5eacdb8407fa17950e83482056637c0ffa77. Exactmanifest evidence-scene-flat-arithmetic-gpu/immutable-handoff.json.

Immutablehandoff delivered onceIntegration+actualRenderconsumer afterlatesthumanresume/activestate read. NativeCPUcomplete; Integrationcodeadoption pending, editor/history/consumerfile/linkedgraphics/frame/TEN/pixels/lifetime/currentRoot/publication separate. No prior1462/1467flow replay. Nonfinite andvalidfinal2MiB/shader64KiBoverflowunforced. No generalexpressions/conditions/repeat/CADconversion/kernel/defaultwidening; original52215denial/userhost, paused629, inheritedrender/kiosk/Release0.12.2 preserved. Nextownedsourcegrammar andactual1445directionallightconsumerrequirements assessed independently bydisjointhelpers; adaptiveCurve1440 existingcapacity/backend sufficientbutnewauthority/profile/mappingcontract remainsunfrozen, no fakeReady/duplicateSampler.


## READY1472 authored directional catalog

Actual1445consumer6105683890 now supplies NativeCanvas1049/source/lightIDs/worldYup/linearRGB/relativeintensity choices. [[GPU-Native-Directional-Lights-Selected-Contract]]/[1472](https://github.com/barocss/barocss/issues/1472) chooses boundedCPUcatalogstage fromaccepted0a7b174a, independent1470nativecodeadoption. Newauthoredsourceauthority/copies+normalizeddirections with0..4disabledincluded, sourceId/revisiontags and4paths; hostjoinsnativeTEN/currentframe separately. ExistingMeshLighting internalcontrolvalid, newlightinventoryactualrefused, no3Drendererretag orpublishedavailability.

Pausecorrection: Integration supplies lateroriginalhumanpause records01a12940-ca9f/caf3 afterolderRendercontinueturn01a1293f. Root1470readturn1hadshownoldresume/activestate; thatisnotsufficienttorevokealaterpause. PreserveRender/Stream/Compiler/Runtimeholduntilneweroriginalhumanresume. Prior1470handoffwasdeliveredonce; nativeCPUproofunchanged. New1472consumerreceiptsstaycanonicalIssues/Wikiwithoutwakingheldlanes; GPU3Dcontinuationindependent.


##1470 actualadoption audit;1472 firstbuild

ActualIntegrationb98440be59489edf354e9d4de76777cd4319833b hasparent0a7b174a and ALL FIVE exactnative6f41cdd0 pathblobs. Rootreadonlyaudit[6105807454](https://github.com/barocss/barocss/issues/1470#issuecomment-6105807454) preservedfirstaudit1: incorrectnativeancestorassertiononserialadoption. Repairedonlyauditusingactualparent/blobs; no product/API/build/flow replay. NativeheadisNOTancestorofadoption, codepreservationnotconflatedwithGitmergetopology. CPUcodeavailable; actualintegratedGL/editor/file/TEN/lifetime/publicationpending. Originalhumanpausecorrection6105797983 preserved.

1472exactcore/barrel/manualbuiltFIRST0/992.4KiB. ONEnewcatalogfile/coldflow andindependentstaticreviewinprogress; not yetnativecompletion/adoption/rendering. Coreworker/flowworker/privateauditor have disjointownedpaths; rootfinalevidence. ActualsourceID/currentTENjoinremainhostresponsibility, no shader/renderer supportinferred.


## Native1472 CPUcatalog complete

[Native6105838020](https://github.com/barocss/barocss/issues/1472#issuecomment-6105838020): accepted0a7b174a ->47a82827b0e50985cd9df7b84a12066a1ccffd7d, clean4frozenGPU/examplepaths. FIRSTGPUbuild0/992.4KiB/syntax0/ONEsource-emitted-fullsignedcatalogfile-coldflow0:18adm44ref/get0/reflection2/count5arrayownKeys0/134nativeexports/16cold. Nativegatesno failure/repair; privateexistingprobe initialesbuildimportfailurebeforeprovider preserved/repairedonlyimport. Exactroot7/light6/result2/execution5/fourDTOs+codealias, stableorderedlightIDs/Unicode/-0/disabledallvalidated, originalNumbervectors/linearRGB/intensity versusindependentunitdirs/colors/catalog/crosscallcopies. Maxabs->hypot subnormaladmission actual; localnocause versusrawmarker actualcause. ExistingoldMeshLighting/shaderbytes/manifest/barrelprefix unchanged. Result57789B SHA89e95eefdb0a2c6bdb2c0d818b9629a81774c3dedfaa7b000276bd099a22b4e1, evidence-native-directional-lights-gpu/immutable-handoff.json. Validfinal16KiBoverflowunforced.

Onceimmutablehandoff Integration+activeactualViewer delivered; heldRendergets canonical1445receipt withoutwake. NativeCPUcomplete; Integrationcodeadoptionpending atreceipt, currentnativefile/TEN/frame/sourceId-revision join/GLSLuniforms/upload/link/newframe/pixels/acceptedstate/recovery/dispose/editorAdd/history/upgrade/fullphysicalfiles/secondSave/Root/publication separate. CPUresponse isNumberreferenceNOTshaderemulation/pixelproof. Fourlighttags areauthoredsourceauthority, notcurrentnativebodyIDs. PointSpot/attachment/shadows remaintracked.1470actualb984adoptionandlaterhumanpausecorrectionpreserved; no oldgate replay orbrowserretry.


##1472 actualcodeadoption;nextrepeatpipeline mapped

ActualIntegration1b58b3885b2f12acdac294215b1c73a3342212d9 preserves FOURnative47a82827 deltas:2exactnewcore/example pluscurrentindex/README retaining1470. Rootreadonlyaudit[6105867134](https://github.com/barocss/barocss/issues/1472#issuecomment-6105867134), root-adoption-audit.json, no auditfailure orpassedgate replay. Prior1470adoptionb984 isactualancestor; nativefeatureheadancestrynotassumed. CPUcatalogcodeavailable; newnativeframes/shaderuniforms/TEN/context/Vieweracceptedmetadata/GL/recovery/lifetime/Renderfiles/history/Root/publicationremainpending, heldfour-rolepause preserved.

Afterhandoffrootcontinuesnextownedsourcegenerationpreparation: actualexistingparsercanparseemptymaskedobjectphase, thentrustedprivategeneratedobject ASTnodescanbeinjected BEFOREactualsemantics/affine/arithmetic cascade, no generated-source reparse/publicASTcallback. Exactfinite-countspelling/prefixsuffix/nesting/order/authoredrepeat/provenance DTO/expandedwork/copy/profile/API remaintofreeze beforeREADYimplementation. OriginalAST/sourceversusderivedgeneratedID/privateASTmust remain explicit; Count0syntaxobservationisnotemptysemantic/shader/graphicsreceipt. Maintainedgenerationpage recordsactualcontrol/refusal andnewpipelinechoices; no speculativeLoop/backendavailability.

## Planner exact adoption audit: CPU Light catalog (2026-10-11)
[#1472](https://github.com/barocss/barocss/issues/1472) is CLOSED for the bounded native delivery: 0a7b174a7ae2e0bb59aedfc550c2bf557c49e829 -> 47a82827b0e50985cd9df7b84a12066a1ccffd7d -> adopted 1b58b3885b2f12acdac294215b1c73a3342212d9. Planner verified the exact four-path scope: two new core/flow modes and blobs match; additive index retains current arithmetic exports and exact Light additions; current README prefix and the 1884-byte native Light suffix are retained. Native result57789 bytes/SHA25689e95eefdb0a2c6bdb2c0d818b9629a81774c3dedfaa7b000276bd099a22b4e1 matches. Author's first affected build and one source/emitted/file/cold flow passed18 admissions/44 refusals/getters0/16 cold reconstructions; no producer replay here. Frozen native134 runtime names differ from the expected additive merged135; no current merged namespace flow is claimed.
Integration accepted notices: GPU exec-2f3c7ea2-9a41-4d2e-ab77-7fee47696814, Render Editor exec-1d4543c7-2e0e-4212-93e6-87647b593251, Planner exec-13d5fe88-356b-4c4d-98ef-6a7ba07b6f57. Status: **merged; integration validation pending**. CPU source tags are not native-file/TEN certificates; real GLSL/uniform/frame, Viewer/context, #1445 editor/history/physical files and integrated acceptance remain separate. Cap0..4 includes disabled lights. Existing MeshLighting and shaders remain unchanged. Four owner-paused non3D roles remain held. No new Issue or duplicate wake is needed.


## Native #1476 finite-repeat compiler complete

[#1476 receipt6105963742](https://github.com/barocss/barocss/issues/1476#issuecomment-6105963742): clean native1b58b3885b2f12acdac294215b1c73a3342212d9 -> e0abc1f70cd57fe67a9feb97a16fe90459a54b02, exactly five frozen GPU/example paths. Root and three helpers used disjoint ownership. FIRST affected GPU build exit0/1001.4KiB, syntax0, ONE source/emitted/complete-original-source/file/signed-result/cold flow0:16 admissions/48 refusals/getters0/136 exports/16 cold reconstructions. Whole result83524B, SHA2562d7a1c8c5b7fe4eadaa191bd62d30833067b2cb9bf7ece5e6682795b147d81cf. Immutable manifest and exact blobs: evidence-scene-finite-repeat-gpu/immutable-handoff.json. Native gates had no failures or repairs; earlier Wiki plain-push/upstream refusal was repaired by explicit HEAD:master normal push before code, separately preserved.

Selected positive count1..32/8 prefixes/32 total expanded objects; stable prefix_index IDs, original nine tokens and authored AST versus separate derived provenance/Scene2. Reused old typed arithmetic/cascade/kernel/units. Manual3/4 equivalents and3->4->3, explicit interleaving, all six shapes, source Unicode/CRLF ranges, work4092 admit/4100 refusal with1536 uses, collisions/stale selectors/phase/source/nontext guards, frozen ownership and complete-file retention qualified. Older literal/product/arithmetic schemas/types/signatures/refusals remain; parent135 names plus one compiler, four new types. Final valid2MiB result/shader64KiB overflow and individual token saturation were not forced.

Native CPU implementation complete; Integration adoption pending at receipt. Consumer dispatch/native-file upgrade/renderer/link/upload/frame/lifetime/pixels/editor/history/physical Save/Open/integrated Root acceptance/publication remain separate. No browser operation or held Render wake. Earlier broader conditions/zero/index-generation proposals stay PLANNED. Root immediately continues owned shader-composition preparation using actual existing material providers; nonnull binding requires two real source compilations and preserves legacy snapshot/zero/profile behavior. Exact future shader ABI/saturation/request/error/copy contracts must be selected before implementation.

## Planner exact serial adoption: finite repeats (2026-10-11)
[#1476](https://github.com/barocss/barocss/issues/1476) is CLOSED after native1b58b3885b2f12acdac294215b1c73a3342212d9 ->e0abc1f70cd57fe67a9feb97a16fe90459a54b02 was adopted at3833ded7e03819f53c6817c79ff1a53c22526388. Planner independently verified ALL FIVE final modes/blobs and exact delta scope, including current index/README; retain the integrator's initial three-exact-plus-preserved description separately. Native6105963742/closure6105987919 preserve first build0 and source/emitted/whole-source/file/cold flow0:16 admissions/48 refusals/getters0/136 runtime exports/16 cold reconstructions. Result83524B/SHA2562d7a1c8c5b7fe4eadaa191bd62d30833067b2cb9bf7ece5e6682795b147d81cf matches. Accepted author/Planner notices exec-271c1c71-8ce6-4176-b7fe-9ba38b919c62 / exec-035b9aa6-320f-4cce-b912-67d3d0787d63. Status: **merged; integration validation pending**. Opt-in canonical counts1..32/max8prefixes/32objects preserve authored tokens/AST separately from derived identifiers/provenance. Old API/profile/units remain. GL/frame/native-file/TEN/consumer/global/publication proof is separate. Valid complete2MiB/shader64KiB overflow and65536-token saturation remain unforced. Four owner-paused roles remain held; no producer replay or duplicate wake occurred.


## Actual1476 code adoption and next ready shader source

Root read-only [1476receipt6106021386](https://github.com/barocss/barocss/issues/1476#issuecomment-6106021386) verifies actual adoption3833ded7e03819f53c6817c79ff1a53c22526388 with parentdf1a0b48 preserves ALL FIVE exact nativee0abc1f7 blobs. No feature-head ancestry assumption, build/flow replay or held-consumer wake. Integration closure6105987919 separately records native CPU completion; graphics/frame/TEN/nativefile/consumer/globalRoot/publication remain pending.

GPU immediately selected [#1479](https://github.com/barocss/barocss/issues/1479) / [[GPU-Native-Directional-Light-Shader-Selected-Contract]] on actual accepted3833. Actual material/single-white-direction control admits; native two-colored-light catalog is refused by old MeshLighting. New CPU shader-source/ABI composition is a bounded owned gap, distinct from717 and general-engine1243. Root and three helpers own disjoint emitter/admission/flow/audit responsibilities. FIRST affected build passes; ONE raw-request/shader-file/cold flow remains pending. No renderer/profile/native-file support is inferred.


## Native1479 trusted directional shader-source complete

[Native6106059685](https://github.com/barocss/barocss/issues/1479#issuecomment-6106059685) / [[GPU-Native-Directional-Light-Shader-Selected-Contract]]: clean3833ded7 ->6c723297a4ce2407a5e5c6d43920d44a1ba99158, exactly five GPU/example paths. Root plus three helpers completed disjoint admission/emitter/flow/audit responsibilities. FIRST build0/1008.4KiB/syntax0/ONE source-emitted-full-raw-request/material-source/shader-file/signed-result-cold0:22 admissions34 refusals/getters0/reflections2/138 native exports/six types/22 cold. No native failure/repair. Actual result110842B SHA256859c38b4f5461d30b1b951d135a87c654c370d2a9c802756f780495173ef70e9. Original catalog/material/shader/renderer/manifest unchanged; local numeric material-uniform invariant handles actual __proto__ resolution edge.

Immutable handoff sent once to sole Integration and actual active Viewer. CPU shader strings/ordered ABI/execution complete; code adoption and GL/link/upload/accepted native frame/TEN/context/lifetime/consumer/UI/files/history/currentRoot/publication remain separate. Next bounded source/compiler needs are assessed immediately using current existing capabilities and actual duplicates; no speculative pi() convenience backlog or broad old campaign. Held Render/Stream/Compiler/Runtime remain paused.


##1479 actual adoption; READY1482 typed conditional Scene objects

Actual1479 adoption f86ed2adaf3df25443549ae35a0123258d47ad93, realparent5fa4a4b5, all FIVE native6c723297 blobs exact includingcurrentindex/README. Root read-only audit[6106102295](https://github.com/barocss/barocss/issues/1479#issuecomment-6106102295), no feature-head-ancestry assumption or native gate replay. Canonical1479 CLOSED. CPU source is codeavailable; GL/link/upload/frame/TEN/context/lifetime/consumer/publication separate.

Immediately selected [1482](https://github.com/barocss/barocss/issues/1482) / [[GPU-Scene-Conditional-Objects-Selected-Contract]] from acceptedf86ed2ad. New actualmanual true/false and empty controls admit, proposedwhen refusesSYNTAX2:102; unchanged accepted1476 leaves verified. Bounded samequantitytwo-reference strict< controls one PREFIX_0 primitive; original authored AST/decision versus selectedScene2, potential false candidates fullyvalidated through actual lowerer before private activefilter/secondlower. Exact8conditions/32potential/shared4096work including active-viewcopy preflight/source64KiB/fullresult2MiB/oldAPIcompatibility/ONEsource-file-coldflow frozen BEFORE code. Four types+one runtimeaddition. Root core/index/manual; helperwrapper/helperflow/privateauditor disjoint. No unrelated held UI/Physics/Shell dependency as idle gate.


## Native1482 typed conditional objects complete

[Native6106164235](https://github.com/barocss/barocss/issues/1482#issuecomment-6106164235): clean acceptedf86ed2adaf3df25443549ae35a0123258d47ad93 ->a0ea09c0c37b6596a808dbc1743b14d6067d063d, exactly5frozenGPU/examplepaths/457additions30deletions. Root+threehelpers disjointcore/wrapper/flow/privateaudit. FIRSTGPUbuild0/1013.9KiB; staticpre-FIRSTflow style@when diagnostic mismatch repairednewmode-onlySYNTAXguard, changedproviderbuild0/1014.1KiB. FIRSTsyntax0/ONEsource-emitted-completeoriginalsource/manual/AST/decisions/wholefile/shader/cold0:24admissions68refusals/getters0/139nativeexports/fourtypes/24cold. No executedgatefailure/flowretry. Actualresult143464B SHA25694d17e3a7dba22203194d4b0eef614521be874f3d4e0da3d344c63052e2766ff; exactblobs/gates immutable-handoff.json in evidence-scene-conditional-object-gpu.

Strict samequantity two-reference< controlsstablePREFIX_0. Original authoredtokens/AST/allrules/decisions separate from selectedScene2; potentialfalseID/count/collision/type/shapeconstraints validated BEFOREprivatefalseobject+ownIDrulesfilter/secondunchangedlowerer. Exactactiveviewworkpreflight provesindependent4084admit4130refuse. Actualallfalse0scene/sixshapes/eightconditions32potential/CRLFUnicode/equalitysignedzero/copiedfrozenownership/sourcefilesretention/coldauthority qualifyCPUonly. Oldliteral/product/arithmetic/repeatpublictypes/signatures/schemas/refusals/barrelprefix/manifest andunchangedkernel/lowerer preserved. Validfinal2MiB/shader64KiBoverflow andindividualtokencapsnotartificiallyforced.

Immutable1482handoff deliveredonce soleIntegration; codeadoptionpendingatnative receipt. CanonicalRenderconsumer requirementreceiptsdo notwakeheldroles. GL/frame/TEN/lifetime/editorhistory/native-file upgrade/physicalOpenSave/currentRoot/publication separate. Immediatelycontinue maintainedboundedgeneration nextstagepreparation: finite-repeat1476andconditional1482 remainseparateoptinprofiles; combinedrepeat/condition/runtimeindexgrammar isNOTavailable. Freeze exactcomposition/version/identity/allpotentialcollision/reachability/work/errorpriority beforeanother implementation; no implicitfeatureunion or duplicatebacklog. Native-light frame/program exactconstraints are maintained independently withactual1479adoptf86, providercallcount/cleanupsemantics/eligiblegraphics route stillselectedfuturegates.

## WebGPU first selected implementation and explicit actual gate (2026-10-11)

Owner-priority [#1512](https://github.com/barocss/barocss/issues/1512), milestone1, is now native code available at clean accepted1ce68ccd ->3d71662edf9f24a62fe4e87cddc18cd2a2dc0b3d. Detailed exact contracts [[GPU-WebGPU-Primitive-Vertical-Contract]] / staged evidence [[GPU-WebGPU-Primitive-Vertical-Native-Receipt]]. Root+threehelpers implemented disjoint WGSL/preparation/device-runtime/barrel/docs/ONEqualifier paths. Original rationalSurface Source0/commonframe0 scene2/legacy material/camera/singlelighting is selected because actual adopted WebGL2 baseline exists; genericEngine/texture/SDF profiles are not implicitly combined.

FIRSTbuild2 exacttype repairs then final0; ONEsource/emitted/fullsource/file/cold FIRST0:10admit34refuse/getters0/153exports9types6cold/505sourceinputs. Source/backend APIs exist, original authority/F64/IDs remain, GPU execution/lifetime/physical picking/pixel equivalence remains UNRUN. Actual same-target52215 IAB admin-policy check denied; no alternate-tool/origin/port bypass and no supported device/browser invented. Private explicitWebGPU+WebGL2 author screen prepared with507sourceinputs/moduleparse0, trustedpointer controls/save/source-rebuild/retention/windows; not navigated and not screenproof. #1512 milestone cannot close on code/build/CPU receipt. No global default/version/release change.

Next delivery stages: soleIntegration exact native adoption/availability -> restored supported current-target real device/limits/WGSL/pipeline/offscreencolor+identity/frame/readback/physicalhitmiss/control/declaredwindow comparison/retention/fallback/cleanup and screen/liveconsole -> genuine freshbrowser saved-source remount -> actual named consumer -> publication only owner-authorized. Terminaldevice-loss and startupfallback stay distinct. #1184 exact authored resource join remains PLANNED and priority-checkpointed at actual1508adopt1ce68/receipt6107144438, with new existing-composition control proving manual composition possible and missing bounded joint service. It is a bounded next CPU candidate while actual browser support is unresolved; no unrelated Viewer/Physics/Shell blanket block, no repeated old producer campaigns or duplicate Issues.

## Authored texture CPU join complete; actual WebGPU adoption and next gate

[#1184 final native6107425742](https://github.com/barocss/barocss/issues/1184#issuecomment-6107425742): clean accepted1ce68ccd -> cf710216c7b3dda9d807fb7c61678b412c98c649, four exact files/two immutable commits/532 additions. Source-pinned affected build0 and ONE actual source/emitted/full original-source/catalog file/cold gate0:12 admissions76 refusals/getters0/reflections12/151 exports/five types/10 cold,297 graph inputs/295 exact parent-provider bytes. First frozen-IR qualifier failure, first successful current-dependency flow and later shared-CAD custody correction remain separately preserved. No source authority or actual GL inferred from default shared-link imports. Native resource join qualifies exact authored companion4/IR8/profile, material-local alias -> actual materialID -> textureID, safe finite own defaults/overrides and independent original/derived copies. Detailed maintained [[GPU-Engine-UV-Texture-Bindings-Preparation]] now has native results and bounded PLANNED authored renderer decisions/ONE future graphics flow. No duplicate Issue or speculative source convenience backlog.

[#1512 actual adoption audit6107398910](https://github.com/barocss/barocss/issues/1512#issuecomment-6107398910): Integration0b22889ba2bebcdacc04e92654c03f2245949512, parent13e5cea7, all six native3d71662e paths preserved (four exact new blobs, native index/README suffix plus actual adoption-parent prefix). Code available; integration validation pending. No Root build/producer flow replay or shared WIP edits. Actual device/pipeline/pixels/physical selection/controls/fallback/lifetime remain UNRUN, Issue and milestone stay OPEN.

Latest supported human relay reports Mac/access settings restored and same original IAB52215 request now net::ERR_CONNECTION_REFUSED; previous policy denial preserved as historical. Actual restoration permits bounded same-target supported-tool retry, not global authorization or alternate origin/browser/port. GPU returns to owned original-server status/restoration and actual native Surface screen qualification. Preserve old hosts/scenes, coordinate any port occupancy; stop only own temporary process. Authored generic texture renderer remains a separate prepared profile, not an implicit widening of1512.

## CPU texture join adopted; next owned typed WGSL implementation

Actual1184 d24e465ad208d300a49a57c8e4d91c51311a9003 / parent0390792e independently audited all4 nativecf710216 paths, receipt6107511867; prior WebGPU/index/README retained. No native flow replay/current integrated acceptance inferred. Continue same card's READY [[GPU-EngineUV-Texture-WGSL-Selected-Contract]], receipt6107546662: actual9-source existing control admits textureIR/GLSL and rejects legacyWGSL; typed sample/input leaf, exact10/12 DTO/64B/group layouts/level0/sRGB/f32/copies/errors/work/text contracts and one source/file/cold flow frozen before code. Root+three disjoint helpers, four owned GPU/example paths. Generic authored renderer/device stage remains PLANNED, no implicit1512 union or fake resource availability.

Current1512 receipt6107511672: Root inventory success after actual restoration, same original getTab again admin-policy verification denied. No handle/device/screen, no alternate path/retry. Human-authorized original temporary server FIRST bind0/PID80141/session87326/listening127.0.0.1:52215, pinned native298 package inputs/staticparse0; owner manual use available. GPU/pick/pixels/fallback/lifetime/screen remainUNRUN, Issue/milestoneOPEN. Native implementation continues independently; do not turn pending device access into a blanket source-authoring idle reason.

## Typed texture WGSL native complete; generic frame remains planned

[#1184 receipt6107636556](https://github.com/barocss/barocss/issues/1184#issuecomment-6107636556) / [[GPU-EngineUV-Texture-WGSL-Native-Receipt]]: clean actuald24e465ad208d300a49a57c8e4d91c51311a9003 -> SINGLE f7c31c3a77009c998f5aa592aec01d343ecdc8c9, exact4frozenpaths/352add0del. Additive one runtime/type, exact10 original-source WGSL result/12sampler layout/64B and typedlevel0/piecewise sRGB unchangedV/literalcoefficients; legacy1512/profile/providers unchanged. FIRST scopedtsc0/aliasedesbuild0/syntax0/ONEsource-emitted-file-cold0,302graph/ALL300unchangedproviderbytepins;14admit22refuse/getters0/reflections4/157exports(oneadded)/oneTYPE/ONEfreshNode22child12coldrows. Result119785B SHA4feee5cde743a2e15d8c66cc22078ab69244e030e72e246d54beaf28a0a086d8. Private existingcontrol cwd first1/repair1 then explicitabsWorkingDir repair2=0 before code; no productgatefailure/repair. Unforcedcombined64KiB/result2MiB/defensive256nodes16depth and valid-sourcef32overflow remain. Shader-module/pipeline/upload/sample/pixel/frame/outputtransfer/consumer/publication remainUNRUN. No implicit1512generictexture union, #1184OPEN.

Immediate useful owned continuation maps actualEngineScene11/originalsceneunits/separate draw-geometry-materialIDs/visiblefiltering and originalworld16/normal9 matrices versusF32views. A future WGSLmat3 cannot silently use rawcontiguous9float normal upload; actualmatrixorder/padding must freeze. Reuse adoptedjoin's oneSceneprovider and originalthreecompanions, originalfirstrowv=0/unchangedV/unormdecode. Atomicframe/getters/save, mixedauthored-unlitprofile/vertexUVindex/camera-depth/outputtransfer, sharing/accepted-plus-candidatecaps/errors/refusal-retention/loss/fallback/disposal and ONEUV-quarter transformedinstance/device/file flow remainPLANNED. Newprivate next-engine-texture-frame-map.md deepens existingrenderer decisions; no speculativecard/duplicate/new Work.

## Typed WGSL adoption and active owned preparation

Actual1184adopt1616443f67e8601069f448d8e49f391316a998f1/parent91e6b7c9 auditedALL4 nativef7c31c3a paths,[6107736885](https://github.com/barocss/barocss/issues/1184#issuecomment-6107736885); no producerreplay/sharedWIPwrites. Merged; integratedvalidationpending. Current detailed [[GPU-Engine-UV-Texture-Bindings-Preparation]] now distinguishes actualmanualcomposition from proposedatomic6fieldenvelope, exactcolumnmatrices/128Bcamera+128Bdraw/normalpadding/3groups/unchangedUV, originalvsderivedcopies, actualcaps and separatelymissing shader/outputtransfer/identity/runtime/lifetime/file decisions. Three helpers work on disjointprivateprep; no redundantwrapperimplementation/newIssue merelyontimer. Isolated61d68692fixedtintfacade is not an adoptedgenericfallback provider.

Actualhuman1512ready/render/physicalhit-backgroundclear [6107700919](https://github.com/barocss/barocss/issues/1512#issuecomment-6107700919) removesONLYthose nativeSurface stages fromUNRUN. CurrentRootautomaticpolicy remainsdenied, generictextures separate. [Predeclared nextmanual6107737014](https://github.com/barocss/barocss/issues/1512#issuecomment-6107737014) requests .75uniform/readback/invalid-frame-retention andownerJSON fromsameexistingtarget; source-derived expected139±2/background13,18,26±2 fixedBEFOREreadback. Fullfile/updates/realstartupfallback/loss/lifetime/freshbrowser/liveconsole/consumer/publication remainunrun. Keepownoriginalserver forhumanflow; no retry/bypass/peerkill.


## Complete authored UNLIT WebGPU program source native completion (2026-10-11)

[Native receipt6107947012](https://github.com/barocss/barocss/issues/1184#issuecomment-6107947012): clean actual adopted1616443f -> SINGLE clean native00fce5591fec7357bad4530668657356235cf496, exact4 frozen GPU/example paths349add0del. FIRST scoped tsc/browser-esm-es2022 esbuild-localCAD/syntax/ONE new source-directemitted-originalfile-cold all0;6adm20ref/getters0/reflections4/158exports retaining157/one newtype/307 package inputs305 unchanged bytepins. ONE freshNode22child81920 with6rows. Full original scene/catalog/CSS/overrides retained; source rebuilt in fresh child and savedIR/code are observations. Result105849B SHA16656fe3523e18afa4a1349092bb78b4d8e3954374b31c6ebfda77aecf29d84b. No productgate failure/repair.

New lowerEngineUVTextureProgramWGSL exact9 frozen result; complete trusted authored UNLIT module, position+UV/no-normal-light-tint, frame128/material64/draw80/THREEgroups, unchangedV/once clipdepth conversion/standard encode/direct u32 identity/rgba8unorm+r32uint. Original authority and prior profiles intact; module64KiB/signed result2MiB caps selected but valid-source saturation unforced. Actual WGSL module/device/pipeline/bindings/uploads/frame/pixels/identity map/generic runtime/lifetime/consumer/publication UNRUN. Native handoff delivered once sole Integration; actual adoption pending, no feature merge. #1184OPEN. WebGPU-first remains highest priority; no duplicate Issue or generic fallback invented.


## WebGPU-first continuation: adopted program and READY generic authored runtime

Complete UNLIT program00fce559 is actually adopted at87b2ad3f, Integration receipt[6107997442](https://github.com/barocss/barocss/issues/1184#issuecomment-6107997442); Root audited four exact blobs against actual88e5d437 adoption parent. Device execution remains UNRUN. Existing1184 owns the next runtime; no duplicate card. Six isolated paths and exact original API/frame128/material64/draw80/three groups/directu32/resource/lifetime contract are frozen before code in[6108069699](https://github.com/barocss/barocss/issues/1184#issuecomment-6108069699) and GPU-Engine-UV-Texture-Bindings-Preparation. Root/three scoped helpers implement disjoint leaves; actual generic graphics is a later explicitly unrun stage. WebGPU REQUIRED, genericfallback UNSUPPORTED. Native1512 manualready/selectclear and pending ownerJSON/server are preserved separately. Publication unchanged.


## #1184 native generic UNLIT WebGPU runtime complete; actual device gate separate

WebGPU-first native [completion6108291826](https://github.com/barocss/barocss/issues/1184#issuecomment-6108291826): clean adopted87b2ad3f9a7bcb40d391a61e3764c39f57c63242 -> finalc576e04594733f529f75d029916aa0e06b525b19, preserving initialecad4733 plus repairc576e045. SIX frozen owned GPU/example paths,932additions0deletions; Root+three disjoint helpers. Before-code6108069699 remains the exact API/source/frame/identity/resource/error/lifecycle contract. Public mount/viewport implements required WebGPU, trusted complete authored programs, original scene/texture/material authority, position+UV, frame128/numeric64/draw80, rgba8unorm plus r32uint, candidate updates, source-qualified pick/select, tight readback and explicit lifecycle. Private CPU helper is not a public prepared-input shortcut; namespace161 preserves158 existing names. Generic fallback is UNSUPPORTED.

First tsc0/esbuild0/syntax0/ONEsource-file-cold0 were followed by custodyaudit1: ONLY viewport leaf differed between build and ordinary source flow. Unknown reverting actor and Root shell continuation committingecad4733 are preserved in [failure6108237212](https://github.com/barocss/barocss/issues/1184#issuecomment-6108237212). No first-source acceptance inference or history rewrite. Repair restores phase-specific post-await dimensions/epochs, STATE-before-BUSY, native canvas wrapping and cleanup-failure causes, addressing source finding6108216754. Final viewport32192B/SHA256f7f82b55c0c145f1935954327acb39eb2f1299b7560044acf8449e0a0531cdc1.

Repair1 tsc0/esbuild0/SAME ONEsource-privateCPU-publicRefusal-originalFile-cold0/custodyaudit0;309 inputpaths match finalbuild/flow and306 fixedproviders match87b2. All6committedbytes match manifest. Fiveadmissions18intentionalrefusals/getters0/reflections2/DOMreads0/161exports; onefreshNode22child in repairattempt PID46434/PPID46112/eightrows. Independent numeric/identity/resource/copy/file/cold checks; no fakeGPU/DOM or oldgate replay. Result106428B/SHA2568c8e77eb405d5cabb309c9234c0f566e2f73e0ad14c2c0b4a9741f5f43af01a8. Exact blobs/twoattempts/gates in private immutable-handoff-runtime.json.

Native runtime implementation and CPU/source/public-refusal/file/cold qualification COMPLETE. Integration adoption PENDING until its own receipt. Actual device13limits/module/pipeline/upload/render/UVpixels/physical generic selection/update/retention/loss/cleanup/screen/console/consumers/publication UNRUN;1184OPEN. Valid32MiB/64MiB/512KiB ceilings unforced; depth4B charge is not physical depth storage measurement. Manual nativeSurface1512 evidence does not qualify this generic renderer.

Immediate owned continuation stays in1184: reconcile final saved originals against independent proposed UV-quarter oracle; freeze exact original fixture hashes/window projections/output tolerance/identity/update/refusal/file/disposal sequence before actual execution. Original52215server/user tab/manualJSON and automatic policy denial remain preserved. No retry/bypass/alternatebrowser/tool/origin/port. Source-generation assessment found no newly justified READY grammar need; broader vector/noise/index/body proposals remainPLANNED pending concrete controls/contracts and actualduplicate checks. Unrelated Viewer/Physics/Shell are not execution gates. No duplicate Issue/Planner wake/permanentWork/model/cadence/productpush/PR/publication.


## #1184 immutable delivery and selected actual acceptance preparation

The exact native87b2ad3f -> c576e045 aggregate was delivered ONCE to sole Integration; [handoff6108309902](https://github.com/barocss/barocss/issues/1184#issuecomment-6108309902) records tool acceptance separately from recipient read/adoption. Current runtime code adoption remains PENDING. No held or invented consumer was awakened.

GPU continued independent preparation immediately. [Selected contract6108348385](https://github.com/barocss/barocss/issues/1184#issuecomment-6108348385) / [[GPU-Engine-UV-Texture-Bindings-Preparation]] pins the final existing original files and source hashes, backing320x240, actual transformed nodes/camera, eight radius1 quarter windows and independent expected colors. ALL72 pixel-center inversions remain in their intended texels. Initial logical charge922124B and readback307200B are not physical memory measurements. Root freezes RGB tolerance3 and alpha255 before any observation. Physical screen sides differ from original left/right node names; token1/2 mappings retain source IDs. The earlier proposed256 fixture remains historical and supplies none of these expectations.

ONE future flow covers actual mount/limits/module diagnostics/windows, trusted physical pick/select/background, same-ID uniform/image/full-source updates, analytical resize/hide selection, original reference/camera refusal retention, complete signed original files/remount and double disposal of actual references. Genuine fresh-browser/loss/late driver failure/physical cleanup and integrated consumer stages remain distinct. Original target policy restoration and server ownership are concrete missing gates. Preserve1512 pending owner JSON/server52215/user tab and automatic denial; no repeated request or retry/bypass. Actual generic device flow is PREPARED/UNRUN,1184OPEN.

Live canonical follow-up confirms1016CLOSED/nativeec814976/adopt397ac1e, and1391already adopted CPU source/file stages at6e6a91df with graphics/currentRoot/consumer pending. No completed source gates were replayed. Independent generation-capability assessment establishes no new bounded READY grammar gap; wider vector/noise/index/body proposals need concrete controls and frozen contracts. No timer backlog or duplicate Issue was created. Unrelated Viewer/Physics/Shell are not blanket source implementation blockers.


## #1184 runtime source adopted; actual generic GPU validation pending

Sole Integration adopted the exact native87b2ad3f -> c576e045 aggregate at **b803640306acf130aeb6274df8ae12d6cda6f8d8**, actual parent eccd0e99a337821df25cb83e3a31113f09fd1624. [Integration6108371991](https://github.com/barocss/barocss/issues/1184#issuecomment-6108371991) and [Root audit6108385138](https://github.com/barocss/barocss/issues/1184#issuecomment-6108385138) distinguish availability from actual validation. All SIX paths match: FOUR exact native frame/viewport/example/platform blobs; current index and README retain their exact current parent plus exact native suffixes. The final viewport remains32192B/SHA256f7f82b55c0c145f1935954327acb39eb2f1299b7560044acf8449e0a0531cdc1. No feature-head ancestry assumption, audit failure, native gate replay or duplicate handoff. Shared render/kiosk WIP and unrelated providers are preserved.

Stage: **merged; integration validation pending**. Native source and final CPU/source/public-refusal/file/cold qualification remain complete. Actual merged build/device/modules/pipelines/uploads/render/pixels/physical generic pick/update/retention/loss/cleanup/screen/console/consumers/publication remain UNRUN. Generic fallback is UNSUPPORTED and1184 stays OPEN. First custody failure/unknown actor/shell continuation/repair are retained in the original receipts.

The exact selected320x240 original files, source hashes, independent eight-window oracle, resource accounting and ordered acceptance sequence remain frozen in6108348385. The code dependency is now available at the actual adopted SHA; original-target browser policy restoration and server ownership remain concrete missing gates. Preserve1512 pending manual JSON/server52215/user tab and automatic denial. No alternate browser/tool/origin/port/HTTP retry, repeated owner question, held consumer wake or publication. No new source contract or consumer requirement justifies another grammar card at this checkpoint; completed preparation remains intact.


## READY #1184 runnable actual acceptance example preparation

Direct owner requests parallel implementation. Actual runtimeb8036403 is adopted; selected original320x240 acceptance6108348385 has no reusable executable generic client/CLI. Existing1184 owns this concrete example gap. FOUR new GPU example paths and exact fixture/client/runner/file/stage contract are frozen in GPU-Engine-UV-Texture-Bindings-Preparation before code. Root owns original fixture/oracle and final evidence, B actual public-API/pointer/file/receipt client, C offline source builder, A bounded independent source readiness/audit. No shared writes. ONE offline source/file preparation gate is distinct from actual browser/device evidence. Original policy/server/manualJSON gates are preserved; no server or browser starts.


## #1184 parallel runnable acceptance example complete, actual GPU still unrun

Clean b8036403 -> b8d4a5c0a8ea1d2e97d1b091434f494f4f608543, ONE commit/FOUR NEW example paths/597 additions. Root fixture/oracle/manual, B actual public-API client and C offline builder were implemented in parallel; A performed bounded independent readiness/boundary checks. Before-code6108430285 and detailed completion in GPU-Engine-UV-Texture-Bindings-Preparation. No package/core/shared changes or new Issue.

First syntax0/builder0 then source-file flow1 preserved: Root's wrong pre-gate newline-removal instruction changed original file bytes. Actual canonical files end in byte10; C restored the original writer. A separately found phase3 Next-button guard mismatch, B repaired only that condition before any actual browser run. SAME scoped flow retry1 passed0/empty stderr:311 fixed provider source pins,4 exact initial original byte pins,9 assets,6 phases396 analytically valid pixel centers; final source-custody0 and clean committed4-path match. Result2008B/SHA2565e4a8f6b2bd66c5818d0ba8756675cc18c3ab50417a8668f549eb99867a52632. No old producer or broad validation campaign.

Runnable preparation COMPLETE; example adoption PENDING; actual client/device/pixels/physical selection/update/retention/file-remount/cleanup/screen/console/consumers/publication UNRUN. Generic fallback unsupported,1184OPEN. Source builder deliberately pins b803 providers; changing the merged source graph requires explicit new qualification. Original1512 pending JSON/server52215/tab/policy denial preserved; no serving/bypass/repeated request. The selected actual target flow is now executable when its concrete access/server gates are restored. No additional ready grammar gap or speculative timer backlog established.


## #1184 runnable example adopted; graphics acceptance pending

Sole Integration adopted native b803640306acf130aeb6274df8ae12d6cda6f8d8 -> b8d4a5c0a8ea1d2e97d1b091434f494f4f608543 at **4d7d4d7b5934d4a60ba1795e39c05ca53eb07582**, actual parent97cd2fc33bea302c3649400a1827c2515c925a75. [Integration6108621700](https://github.com/barocss/barocss/issues/1184#issuecomment-6108621700) and [GPU fixed-SHA audit6108633124](https://github.com/barocss/barocss/issues/1184#issuecomment-6108633124) establish exact FOUR new paths and byte-identical native blobs, absent from the adoption parent; audit failures0. Earlier PENDING example availability is superseded by this receipt. Stage: **merged; integration validation pending**.

Native preparation and first failure/repair remain preserved without replay. The builder deliberately pins311 providers at b803; the current Root graph remains UNQUALIFIED and can be refused. Actual generic device/browser/control/render/pixels/physical selection/update/refusal/file-remount/disposal/live console/consumer/publication remain UNRUN. Generic fallback UNSUPPORTED;1184OPEN. Original52215 automatic denial and1512 pending human JSON/server/tab are unchanged. No server/browser/HTTP retry, repeated owner request or immutable handoff resend.

The current thirteen open GPU cards supply no new provider or concrete source-authoring requirement since the parallel readiness assessment. Existing completed1016/1019 stages are preserved,1018 retains its real Shell caller gate, and useful owned preparation is complete. No additional READY implementation or unfinished meaningful preparation is established; no speculative timer Issue or unchanged preparation rewrite follows. WebGPU remains the first backend and the selected actual flow remains the next gate after supported original-target access/server coordination.


## READY #1184 explicit source-parent proof preparation

Direct owner requests parallel implementation. Existing adopted runnable example refuses explicit current-source selection (control exit1/no output). [Frozen before-code contract6108740933](https://github.com/barocss/barocss/issues/1184#issuecomment-6108740933) admits one explicit exact committed provider pin while retaining b803 default, all source custody and unchanged original/API/profile/schema contracts. Selected clean parentda57c8c0504079d360ba0fa0a2dffc49c33ed6a2 changes only CAD source among bundled providers; GPU source unchanged. THREE disjoint example paths: C runner, B compile-time client anchor, Root guide/final actual source-file flow. Exact details are in GPU-Engine-UV-Texture-Bindings-Preparation. No new Issue or nominal grammar gap. ONE new selected-source bundle/API/original-file gate can qualify only this source graph/preparation; actual device/browser/pixels/consumer/publication remain separateUNRUN. Original denial/pending1512serverJSON/tab preserved; no browser/server/alternate target.


## #1184 parallel explicit source-parent implementation complete

[Native completion6108782471](https://github.com/barocss/barocss/issues/1184#issuecomment-6108782471): clean da57c8c0504079d360ba0fa0a2dffc49c33ed6a2 -> **4956a1086be1b17a3ad14a2b835ddf86f5236085**, ONE commit, THREE existing example paths, 41 additions / 6 deletions. C runner, B compile-time client anchor, Root guide and final evidence; A bounded contract seam read found no mismatch. No package/API/profile/IR/schema/frame/unit/identity change. Explicit local exact ancestor commit selection preserves default b803 and all committed provider byte checks; the generated client and manifest have the same fixed selected parent.

FIRST syntax/source build0; ONE selected-source/file flow1 at Root's wrong expectation that an unreachable old default literal must disappear. Actual emitted anchor is a constant false conditional selecting da57. First script/stderr445B/build/refusals are preserved; only the private assertion changed. SAME flow resumed from retained artifacts and executed its remaining API tail0, empty stderr; no passed builder/refusal prefix replay or product repair. Selected da57 source preparation qualifies313 inputs, four unchanged original byte pins, nine assets, public compile2/join2 draws/trusted programs2 and unchanged signed originals. Final exact committed source custody0; result1389B/SHA256292335b7c90d7d08f91c03ac829797ed5ce6879e7fde2b12dc5ad463a82b5996; manifest SHA256018d147f38f8b567149d6cd1103c6bcc1ba671c7c1338f8ab9404d1328459962.

Native selected-source preparation COMPLETE; immutable delta delivered once to sole Integration (tool accepted; recipient read/adoption not inferred). New delta adoption PENDING. Later moving Root graphs and actual browser/device/control/render/pixel/physical selection/refusal/file-remount/disposal/live console/consumer/publication remain UNRUN. Generic fallback UNSUPPORTED,1184/1512OPEN. Original52215 automatic denial, pending human JSON/server/assets/tab are preserved; no browser/server/HTTP retry or repeated question. Existing Shell and grammar planning retain actual missing provider gates. Live caller/composition/duplicate assessment found no separately justified READY grammar capability. Continue the existing actual selected flow when supported original-target access/server gates resolve; no speculative Issue, old source qualifier replay or timer backlog.


## READY WebGPU native Surface UV01 material lowering #1552

[#1552](https://github.com/barocss/barocss/issues/1552) freezes the actual #1049 native UV01 coordinate-material dependency in [[GPU-Native-Surface-UV01-WGSL-Selected-Contract]]. Fresh actual two-axis native source compiles/GLSL lowers; legacy WGSL refuses with IR. Existing EngineUV sampler cannot retag native domain. Provider code is available; original browser denial does not block this bounded source authoring. Root owns public lowerer/index/README and evidence, B typed WGSL tree/layout emission, C one new source/API/file/cold example. Five isolated paths; existing IR/profile/backends remain unchanged. Native typed WGSL source stage is separate from future whole native UV01 program/frame/device/pixels/consumer/publication. A concurrently specifies actual existing Viewer880 multi-original-Surface WebGPU requirement; no speculative vector/noise grammar. WebGPU remains first backend.


## Native source completion #1552

[Qualified native receipt6108906738](https://github.com/barocss/barocss/issues/1552#issuecomment-6108906738): clean04f7b933c6126c1748e594749100a14885cc7b8c -> **60fc416a38325cc9d5f8cecbe649d6c53630cb5d**, ONE commit/FIVE frozen paths/266 additions0deletions. Root public validation/result-budget/copy boundary + index/README; B typed native WGSL expression/layout; C one executable source/emitted/API/original-file/cold flow.

FIRST build2 missing ignored local CAD package link; link-only environment repair and SAME library build retry1 passed0. FIRST flow1 because generic UV control's unbounded mix ratio failed its existing compiler before the intended native-domain check; only the example control uses clamp now. First script/stderr/successful files retained. SAME scoped flow retry1 passed0/empty stderr:4admissions20refusals/getters0/reflections4/162exports preserving161/315 actual source-input pins/one fresh child4cold rows. Original CSS/IR/WGSL/result files, exact text/domain/layout, independent frozen copies and real reflection causes/F32 underflow qualified. Committed five blobs match executed final bytes; old providers unchanged. Result102455B/SHA2563cdd1125e66909f8053afaacd196bd4c37e84a13d687a35b7ed5bfcd7de97b2d. Extreme valid caps remain unforced.

Native SOURCE/API/FILE/COLD COMPLETE; immutable delta sent once to sole Integration (tool accepted; recipient read/adoption not inferred). Actual dependent1049 received [canonical stage notice6108911274](https://github.com/barocss/barocss/issues/1049#issuecomment-6108911274) without a consumer/paused-role wake. New native shader program/frame/attributes/TEN/upload/device compile/render/pixels/lifetime/consumer/publication remain UNRUN. Original native UV01 is not generic UV/texture authority. First Surface1512 and generic1184 actual graphics gates remain separate and OPEN; original52215 denial/manualJSON/server/tab unchanged. WebGPU remains first backend.


## PLANNED next substantive WebGPU scope #1553

[#1553](https://github.com/barocss/barocss/issues/1553) / [[GPU-Multiple-Original-Surface-WebGPU-Preparation]] retains the actual Viewer880 two-original-Surface/same geometry ID/distinct aliases/materials requirement. Current1512 supports exactly one Surface. Providers/common preflight exist; proposed separate1..4 Surface required-WebGPU profile, full qualified ref identity/shared depth/per-entry legacy material/ownership/resource/update/loss/cleanup contracts are prepared. Native UV01 #1552 is independent, not silently admitted. Five exact before-code selection/control decisions remain named; no invented API or actual GPU availability. GPU continues that owned preparation immediately after native1552 delivery, rather than replaying completed source gates.

Earlier1184 explicit-source-parent example is now actually adopted at d95dd5927da65a9186322e7dee45faa13005897a, parent04f7b933c6126c1748e594749100a14885cc7b8c; [Integration6108826073](https://github.com/barocss/barocss/issues/1184#issuecomment-6108826073). One bounded GPU fixed-SHA audit confirms exact three native blobs and actual parent equals native base on those paths, failures0, without native gate replay. Only selectedda57 source preparation is qualified; later movingRoot/device/pixels/consumer/publication remain separateUNRUN.

## READY multiple original Surface WebGPU #1553

Actual fresh two-native-Surface common admission and single-WebGPU PROFILE refusal resolve the existing-capability gate. [[GPU-Multiple-Original-Surface-WebGPU-Preparation]] selects exact public names/required route/nonempty legacy-only profile, fixedRGBA8 actualconfigure admission/nativegamma/directbackground, internal staging/no trusted input, LE224N packing/fullrefs/shareddepth/resources/attempt-all cleanup and signed2MiB ordinary accounting before code. FIVE isolated owned paths from clean9c1b80b6; Root backend/publicguide/evidence, B staging, C one source/API/original-file/cold flow. WebGPU first; device/browser/pixels/physicalpick/consumer/publication remain separate UNRUN.

## Native implementation receipt (2026-10-11)

[Native1553 receipt6109088498](https://github.com/barocss/barocss/issues/1553#issuecomment-6109088498): clean9c1b80b6977f9a259d0f31f21b67677e9e9b1764 -> **00467c164f4dc73d2a54caceb90e13226e469a9e**, ONE commit/FIVE frozen paths/799 additions0deletions. Root backend/index/README/finalcustody; B internal source staging; C ONE original-file qualifier; A independent next owned source preparation. Three runtime exports preserve all161 earlier names; private preparation is not public input authority.

FIRST affectedbuild0 / firstsyntax0. FIRSTflow1 at realCurve refusal because qualifier used foreignmodelalias curve_asset for source curve_refusal. Actual common guard correctly refusedINPUT. Firstscript/files/stderr preserved; onlyexamplemodelId repaired. SAME scopedflowretry1 passed0, empty stderr:5admit16ref/getters0/2rawreflections/164namespace/316sourceinputs includingoneprivateentry/onechild8coldrows. Independent authentic1..4Surface originalsource/pose/mm/normals/camera/materialLE160+64/order/token/nativecolor/ledger/file/copies/refusals qualified. Result102311B/SHA4558bb5161bc0f955b80b1c2d3e079bf465989cf8336627f87e9de7747c08535. Exactfivecommittedblobs and realexecutedsourceinputs verified clean.

Native SOURCE/BACKEND/API/FILE/COLD COMPLETE; immutablehandoff sent ONCE to soleIntegration, toolaccepted/readnotinferred. AdoptionPENDING. Actualdevice/configuration/limits/WGSLcompilation/pixels/shareddepth/physicalpick/pixelretention/file-remount/loss/recovery/drivercleanup/Viewer/Render/currentRoot/publicationUNRUN. Resourcecaps/2MiB/tree/textceilings/oddindexpadding remain unforced. Hosts own an exclusive canvas for this route; localclaim protects this route's handles, not a new cross-backendregistry. Original52215 denial/pendingmanualJSON/server/usertab unchanged. Additive adoption must retainlater1552/currentpeer index/README suffixes from the moving Integration head.

## Next owned source preparation

Actual1049 nativeUV01 material requirement still lacks trusted complete WGSL entrypoints/UVinterpolation/frame/light/identityABI. Adopted1552 typedfragment source exists; generic1184 and legacy1512/1553 are different profiles. GPU is executing a fresh existing-composition control and duplicate check before selecting a bounded complete nativeUV01 program source child. No invented nativeUV01 runtime/TEN/graphics availability. WebGPU remains firstbackend.

## Actual source adoption

[Integrationreceipt6108979148](https://github.com/barocss/barocss/issues/1552#issuecomment-6108979148): local21230c08b3b2d73881f1d28aa0800d752a4ee2ad / actualparent494f9a959e9da11a21394fe9bdd553f168cc8dc9. Root scopedcustody confirmed THREE newfiles byte/modeexact, exact4lineindex/28lineREADME suffixes and adoptedparentprefix/allunrelatedpaths preserved. No sourcequalifier/build replay. #1552 boundedcompilerleaf CLOSED; actual complete nativeUV01 program/frame/TEN/attributes/device/pixels/lifetime/consumers/currentRoot/publication remain UNRUN. Original firstbuild2/flow1 repairs and native source pins remain evidence.


## READY #1563 complete native Surface UV01 WGSL program

[Issue #1563](https://github.com/barocss/barocss/issues/1563) freezes [[GPU-Native-Surface-UV01-Program-WGSL-Selected-Contract]] before code. WebGPU is the first backend. Actual adopted #1552 leaf at21230c08 supplies native UV01 fragment source; fresh original-source composition control accepts native axes and demonstrates legacy/generic profile refusals and absent whole-program export. Duplicate search found no existing native whole-program card. Four isolated paths: B trusted module, C one original-source/API/file/cold flow, Root additive exports/guide and final evidence. Exact nine-field result, explicit frame160/material64/draw16 ABI, native perspective UV interpolation, original authority, signed budgets and errors are selected. No dependency on pending #1553 adoption or unrelated consumers. Affected build and ONE flow qualify native source only; actual shader device compilation/frame-TEN join/uploads/interpolation/pixels/consumers/publication remain UNRUN. Planner notified once of the new number/title.


## Actual #1553 source adoption

[Integration6109171987](https://github.com/barocss/barocss/issues/1553#issuecomment-6109171987): localf5604d855ec06d258241477354cd0fa1c1415f8d / actualparentd62cde2fec31c73ec70257b908c72a7e4b5779dd. Root one bounded fixed-source audit confirms exact five-path scope, three new byte-identical files and exact native5-line/53-line additive suffixes after the complete current parent index/README, retaining1552/peer additions; failures0. No native build/flow replay. Native implementation and local source availability are complete; actual device/WGSL/pixels/shareddepth/physicalpick/control/recovery/loss/driver/consumer/currentRoot/publication remain UNRUN; #1553OPEN. The native qualifier intentionally pins9c inputs/namespace and can refuse later movingRoot; no silent adaptation. Original52215 denial/manualJSON/server/tab preserved. READY1563 source generator continues independently.


## Native #1563 source completion

[Receipt6109214770](https://github.com/barocss/barocss/issues/1563#issuecomment-6109214770): clean21230c08b3b2d73881f1d28aa0800d752a4ee2ad →05f6d6a6f8ce355c30f2869c7fa3788392fbb149, ONE commit/FOUR claimed paths/367 additions0 deletions. Root exports/guide/final evidence, B trusted program module, C one source/API/original-file/cold flow, A next frame-source preparation. Before-code Wikiacbd921/Issue exact contract. FIRST affected build0/syntax0/ONE flow0, no repair/replay. Four admissions20 refusals/getters0/raw reflections4/163 exports preserving162/316 fixed source inputs/ONE child4 program+2 genuine nonunit original Surface reconstruction rows. Complete original CSS/native sources/IR/code/ABI/layout/interpolation/results/files retained. Result107165B/SHA3be2f89ee3cbc1e959c3b3802f525f82072cb454e97798c88d6fc18d8f9abc56; clean final four blobs match executed source.

Native SOURCE/API/FILE/COLD COMPLETE; immutable delta sent ONCE to sole Integration, tool accepted/read not inferred. Adoption PENDING; actual1049 received [source-program notice6109218886](https://github.com/barocss/barocss/issues/1049#issuecomment-6109218886). Exact nine-field trusted whole nativeUV01 WGSL and160/64/16 ABI exist; source-authoritative frame/TEN/current-display join, uniform packing/uploads/device compilation/interpolation/pixels/identity/runtime/lifetime/consumer/currentRoot/publication remain UNRUN. Valid caps unforced. No silent profile union. Original52215 denial/manualJSON/server/tab unchanged. MovingRoot qualification is separate from the native21230 recipe. WebGPU remains the first backend. GPU immediately continues the existing1049 native source-derived frame preparation with original-source/alias/packing/resource/error decisions; no unrelated dependency blanket idle.


## READY #1569 source-derived native Surface UV01 frame

[Issue1569](https://github.com/barocss/barocss/issues/1569) freezes the existing [[GPU-Native-Surface-UV01-Frame-Next-Preparation]] before code. Fresh existing control FIRST0 confirms manual1439 binding/1563 program/common posed geometry composition works; legacy native-material envelope refuses IR, and the qualified source-derived native frame/LE packing/resource/copy API is absent. No replacement kernel. Qualified05f6d6a6 source providers available; Integration/currentRoot stages separate. WebGPU first; all1..4 entries native UV01 bound with original requests/full aliases, no mixed legacy/empty/Curve/profile union. Exact public9-field result, rawsource/consumerTEN boundary, shared work/aggregate caps,240N LE uniforms/prospective resources/errors and ONE actual file/cold flow selected. Root snapshot/orchestration/barrel/guide/final, B separate pack helper, C source/API/file/cold flow; five exact paths. Planner notified once new number/title. Actual shader device/interpolation/pixels/consumer/runtime/lifetime/publication remain UNRUN; original52215 denial/manualJSON/server/tab preserved.

## Current GPU successor claim — 2026-10-14

The direct owner handoff resumes GPU-owned work from current develop5b420f842687fa06ef4a47b13e4a4f8c80a950ea. Historical local READY/native/adoption rows below earlier dates remain historical. #1939 disposal fix is already merged; exact-head CI38429656777 passed. No duplicate #1905/#1928 replay.

[#1183 before-code claim](https://github.com/barocss/barocss/issues/1183#issuecomment-6159762323) freezes [[GPU-Engine-Canvas-One-Shot-Contract]]: join existing private offscreen rendering, COPY_DST Canvas configuration and awaited presentation in one exclusively leased, disposable one-shot operation. Three GPU-only paths, no public API/profile/schema/default/manifest change. Build and one registered emitted-module structural flow qualify software composition only. Generic public mounted viewport, continuous updates/resize, validation scopes, timeout/loss recovery, driver pixels/picking and consumer acceptance remain separate pending deliverables. #1183 remains OPEN.

The original #1512 IAB lookup on exactly127.0.0.1:52215 returned Tab not found in browser3. No navigation/server/alternate access attempted. Existing policy denial and initial human PARTIAL proof stay intact; remaining original-target physical acceptance is UNRUN. WebGPU remains first backend; #674 sole Integration owns serial adoption/shared writes. A normal non-Draft PR and exact-head protected CI follow native software evidence; GPU does not merge or release.

## #1183 Canvas one-shot software completion — 2026-10-14

[Native receipt](https://github.com/barocss/barocss/issues/1183#issuecomment-6159836651) / [final immutable handoff](https://github.com/barocss/barocss/issues/674#issuecomment-6159888700): clean5b420f842687fa06ef4a47b13e4a4f8c80a950ea →efa6bdc140824cb17f7420886d57420e3d6ed03d, ONE commit/THREE GPU-only paths/199 additions. Existing private rendering/configuration/presentation leaves now compose under an exclusive context lease; original schema/IDs/units/copies/ABI and public namespace stay unchanged. FIRST build/lint0; FIRST structural emitted flow13pass/1fail (test-only submit-failure counter failed to reset for reacquisition), same-flow retry1 after that fixture repair14pass/0fail. First failure and fixture preserved.

Normal non-Draft [PR1963](https://github.com/barocss/barocss/pull/1963), exact-head [CI38503282347](https://github.com/barocss/barocss/actions/runs/38503282347) SUCCESS. GPU and all selected affected consumers/prerequisites/artifacts/required Test and Build passed; full-workspace campaign skipped by existing planner. PR mergeable/CLEAN on current5b420f84 base at final check. Native+software CI complete, sole Integration adoption PENDING; no GPU merge, automation restart, shared writes or release.

Generic mounted public WebGPU viewport remains the next product seam. Its continuous frame/update/resize, error-scope admission before presentation, bounded wait/device-loss recovery, accepted-pixel rollback and own resource accounting need a separate before-code contract based on these actual leaves. Existing one-shot has no timeout and preserves leaf cleanup-swallowing limits; it is not a lifecycle certificate. Device/pixels/picking/consumer acceptance and original1512 physical gates remain UNRUN. #1183/#1512 remain OPEN;1939 already-completed disposal evidence is preserved.

### #1963 CI evidence clarification

Final38503282347 log explicitly records `External runtime test: @barocss/gpu test (not run in CI)`. Current Integration-owned affected-ci-run excludes runtime test scripts from required CI. The prior expectation that importing the suite into the registered package graph would execute it in required CI was incorrect. Required affected lint/types/build/artifacts/Test and Build passed; the fourteen successful runtime assertions are LOCAL one-flow evidence only. Registration makes future package-test/manual-regression runs include the suite without a manifest change; it does not alter CI policy. Original first13/1failure and fixture-only repair remain recorded. No source/SHA/adoption/physical scope change follows from this clarification.

## READY #1183 offscreen error admission — 2026-10-14

[Before-code claim](https://github.com/barocss/barocss/issues/1183#issuecomment-6161416454) freezes [[GPU-Engine-Offscreen-Error-Admission-Contract]]. Actual1963 is adopted as eb14c25bd859800b18f4abdb552a7929fb95a8cf; current clean GPU parentd4a3bb3abdd4065f1ca78021772905f1a057521e. No producer replay or competing GPU PR. Compose existing one-shot leaf under out-of-memory/internal/validation scopes and await offscreen queue/scopes before any Canvas configuration or copy. Four GPU-only paths; no public API/profile/schema/root/manifest change. Ordinary cause identity, partial push/attempt-all pops, candidate disposal and context reacquisition are frozen.

ONE registered local emitted structural Canvas flow plus affected build/lint qualifies software admission. Current required CI covers lint/types/build/artifacts, not runtime tests. Public mounted generic viewport, presentation validation, timeout/loss/late recovery, continuous update/resize/rollback, physical driver pixels and consumers remain separate gaps. Waits remain unbounded in this step. #1183/#1512 stay OPEN; original browser evidence unchanged. Sole Integration serial adoption and protected normal PR flow remain.

## #1183 offscreen error admission complete and adopted — 2026-10-14

[Native receipt](https://github.com/barocss/barocss/issues/1183#issuecomment-6161480255) / [actual adoption](https://github.com/barocss/barocss/issues/1183#issuecomment-6161598870): d4a3bb3abdd4065f1ca78021772905f1a057521e →025c0afe41d210dcfff43f265a877f11736e5083, ONE native commit/FOUR GPU-only paths/191 additions8 deletions. Private checked-offscreen helper owns out-of-memory/internal/validation scope admission and queue completion before any Canvas operation. Source/profile/API/ABI/units/IDs/F64 versus derivedF32 unchanged. Partial pushes/attempt-all pops/original rejection identity includingundefined/candidate cleanup/context release qualified. No borrowed device/backing destruction.

FIRST build/lint0; final documentation-aligned build0; ONE FIRST registered local emitted Canvas graph28pass/0fail, no runtime repair/replay. Fourteen new scope cases plus fourteen directly affected Canvas cases. Structural GPU handles execute actual emitted source/frame/pipeline/upload/render/presentation leaves; not a physical device. Pre-code transient index.lock and later publication-ref race remain separate environmental evidence.

Normal [PR1968](https://github.com/barocss/barocss/pull/1968) MERGED ff06ac5db002f042a3aa56f68e867e667721d112, parents4f4c1cb3fc0bd1b395a6de15de434d8eaeb234a4/025c0afe41d210dcfff43f265a877f11736e5083. [CI38515822081](https://github.com/barocss/barocss/actions/runs/38515822081) SUCCESS for exact native025c0afe: required lint/types/build/prerequisite/artifacts/Test and Build; runtime scripts deliberately excluded. Local28assertions are not CI runtime evidence. Fixed-SHA GPU diff0 confirms adoption without native replay.

Final readiness briefly raced: native CI passed, develop advanced to4f4c1cb3, PR showedBEHIND. The initial written CLEAN/unchanged-base assertion was corrected in Issue1183/674. An isolated author feature-history mergebd011a4a remained unpushed because the remote feature branch was deleted during actual PR adoption; readonly reread established MERGED, no retry/force recreation. Unpublished reconciliation tree568e89b4ba793f47b527d1a1098640ca78e40038 equals adopted tree. No GPU product merge/shared-policy/release.

Native software and exact adoption COMPLETE. Offscreen/queue/scope waits remain unbounded; existing leaf cleanup swallowing stays. Next concrete seams remain presentation error admission, bounded waits/device-loss/late cleanup, then a separately frozen mounted public generic viewport with continuous update/resize/accepted-pixel rollback. Actual device/driver/pixels/picking/lifecycle/consumer/publication UNRUN. #1183/#1512 stay OPEN; original access evidence unchanged. Earlier1963 is adoptedeb14c25b; its producer proof is preserved separately.

## READY #1183 checked presentation — 2026-10-14

[[GPU-Engine-Checked-Presentation-Contract]] freezes the next concrete seam on actual adopted1968/ff06ac5d. Reuse existing Canvas copy and queue completion under the same three error-scope semantics. Extract the adopted mechanism for two actual private users, preserve all offscreen behavior, refuse successful lease on presentation error and release the unsuccessful frame/config/claim. Six GPU-only paths, no public/schema/profile/root/manifest changes. ONE registered emitted local Canvas graph plus affected build/lint; required CI lint/types/build/artifacts only. Pixel rollback cannot be claimed after submitted presentation; timeout/loss/late cleanup/public mounted updates and physical/consumer gates stay separate. User directs immediate continued GPU work after each bounded result; no idle waiting on unrelated consumers. #1183/#1512 OPEN, sole Integration adopts serially.

Before-code presentation path correction: seven owned paths include the checked-offscreen integration test's success assertion. It must verify two three-scope groups while retaining the first offscreen group before Canvas configuration. All other previous28criteria remain; no test predicate is lowered.

## PLANNED #1183 operation deadline while #1970 CI runs

[[GPU-Engine-Wait-Budget-Preparation]] records the actual indefinite compilation/pipeline/queue/scope waits and proposed ONE10s monotonic operation budget with late-result suppression/attempt-all owned scopes/retired timers/candidate and claim cleanup. Native1970 exists/local41pass; CI/adoption still pending, so this is PLANNED preparation, not fake READY implementation. Current source methods/actual pending-pop flow are the existing-capability evidence. Ten proposed GPU-only paths/final parent and acceptance freeze follow actual provider adoption. No caller timeout control/public/profile/default/root changes. One future controlled-clock emitted Canvas graph distinguishes application deadline from GPU cancellation/driver/pixels/loss/consumer proof. Existing cases and late result/rejection cleanup remain the gate. No idle wait or speculative duplicate backlog; continue from actual receipts.
