# Rendered source1 object identity query

Status: PREPARED executable GPU provider candidate. No picking API or runtime support is claimed. Commercial Render Editor needs a canvas location associated with the current authored source object; current row selection is not canvas picking.

## Existing code and gap

Fixed observed Integration `bbfd8b6d6823f824a23a69d9285ec8e7197ae4e4`:

- Public SceneRenderer has scene/shaders/camera getters and update/setCamera/resize/readPixels/dispose, but no screen-to-object query.
- compiler.ts currently retains the nearest object's color, using strict `d < nearest`; same-color objects cannot be distinguished from framebuffer RGB.
- Renderer uses WebGL2 with antialias:false, one accepted synchronous frame, no clock. Current canvas limits are4096 per side and4194304 pixels.
- Render Editor's inventory row selects through setActiveObject; its presenter has no source-object canvas pick.
- GPU #1019 is Shell ownership/picking preparation and Viewer pickGeometry is primitive/native inspection. #1059 mixed, #1072 Faces and #1082 section do not supply this source1 query. Current open/closed searches found no matching execution leaf.

## Owner and proposed public contract

Owner: Execute GPU, existing package and one new focused gpu-scene flow. No editor/Viewer/root/lock/native CAD edits. Parent #660/#1029/Render Editor roadmap. Existing accepted source1 compiler/renderer/camera APIs are available; no native assets, mixed scene, Face, Physics or unrun integration UI dependency.

Proposed `SceneRenderer<1>.pickObject({xCss,yCss})`. The author freezes exact signature/result/errors/path set/clean parent before code. Follow current UpdateResult-style refusal handling or explicitly document the chosen synchronous error contract.

Success is a copied current-frame result or null: sceneName,sourceVersion:1,objectId and approximate:true; a private/current generation may be exposed if actually frozen. Source0, native CAD picking, highlighting and drag/gizmo are excluded. Consumers discard results when their presented state changes.

The query must leave current accepted source/camera, selection, visible pixels and resources intact on ordinary refusal. Context loss/disposal truthfully refuses; no old-pixel survival claim.

## Actual rendered association

Reuse the same trusted distance lowering, transforms, ray construction,128steps,travel100,epsilon0.001,radial clipping and strict less-than tie order. Do not copy a second SDF kernel, use host AABBs or accept caller GLSL.

A private identity pass maps exact accepted object order to codes1..32, zero miss. It depends on the original compiled identity, not lighting or color. Reuse the common generated pass; do not change existing visible shader/source/IR contracts or retag mixed/native modes.

Freeze CSS coordinates→backing pixel, floor/center/Y-flip/boundary/DPR rules and CSS-zero-size response. Bind code IDs to copied private accepted metadata, independent of caller mutation of public getters/results. Freeze lazy/eager target allocation, shader/pixel/handle budgets, accepted+candidate peak, device limit refusals, cached generation and GL state restoration.

Successful source/camera/resize invalidates cached identity. Failed updates retain the previous accepted identity mapping. Repeated unchanged queries may reuse the target. No second canvas, timer or scene mutation. Allocation/link/framebuffer/readback failure retains the visible accepted frame and records a real cause. Capacity arithmetic is not physical memory or performance certification.

## One observable checkpoint

Affected GPU build and one short source/API/file/actual browser flow:

- Same-color overlapping objects plus a torus from original source1. Physical clicks identify the front object, exposed back object,torus body,hole/background through actual ID query.
- An independent projected known interior point supplies expected original IDs; RGB guessing is not evidence.
- Camera movement and source reorder/replacement query the current accepted frame. Old hits are not persistent topology or cross-revision IDs.
- Invalid/unsupported coordinates, wrong version, real failed update and late identity-target allocation preserve accepted source/camera/pixels.
- Save actual original source and cold-open, preserving names/IDs; dispose twice with live GL/console/owned resources evidence.
- Ordinary source and actual compiled JS/declarations remain separately labelled; broader suites/readers/packed/gallery/Review remain deferred.

Native proof, exact serial merge and later integrated screen/file checks are separate under [merge-first workflow](https://github.com/barocss/barocss/wiki/Integration-Merge-First-Workflow). The module chooses its next ready order; this candidate does not reopen completed work.


# Frozen READY implementation — GPU1095

[Issue1095](https://github.com/barocss/barocss/issues/1095). The exact before-code contract below supersedes proposed coordinate/result/error/allocation choices above.

## Concrete need and existing-capability check

Render Editor requires a canvas location associated with an authored Source1 object, including same-color overlapping objects and a torus hole. Its existing inventory selection and GPU RGB readback cannot recover source identity. Canonical prepared Wiki: https://github.com/barocss/barocss/wiki/GPU-Rendered-Source-Object-Picking . Current compiler retains nearest color with strict d<nearest, SceneRenderer has no identity query; no matching existing execution leaf found in all-state searches.1019 is native Shell ownership and Viewer primitive queries do not cover Source1 SDF. Existing trusted kernel/camera/compiler suffice; no separate SDF evaluator or editor work.

## Claim, immutable base and owned paths

Execute GPU claims clean parent bbfd8b6d6823f824a23a69d9285ec8e7197ae4e4, branch codex/gpu-source-picking, isolated /Users/user/.barocss-ai/v3/wt/gpu-source-picking. App-managed creation failed Git ref lookup (current ambient checkout absent); normal git worktree from existing immutable GPU checkout succeeded, preserving handed-off branches.

Only packages/barocss-gpu/src/{compiler.ts,renderer.ts,index.ts}, optionally new source-object-pick.ts for coordinate/types/state helpers; package README and new examples/gpu-scene/source-object-picking-flow.mjs. Root owns compiler/index/README/freeze/build/actual evidence. Existing renderer helper owns renderer.ts and optional new helper; flow helper owns only new example. Helpers must preserve others; no concurrent same-file writes. No native/Viewer/editor/root/lock/shared/policy edits or self-merge.

## Frozen public contract and compatibility

SceneRenderer<1>.pickObject(point:SceneObjectPickPoint):SceneObjectPick|null synchronously throws existing GPUError on refusal. Types exported from public barrel: point exact {xCss:number,yCss:number}; result exact {sceneName:string,sourceVersion:1,objectId:string,approximate:true}. Method this:SceneRenderer<1> rejects Source0 at type level and runtime. No persistent generation/topology/native point/UV/depth/highlight result. Copied independent result, consumers discard after accepted scene/camera/resize changes. Existing Source0/1 parser/IR/export behavior and visible shaders stay byte-identical for identical admitted inputs. No new source grammar/profile or caller GLSL.

Require own enumerable data fields only on Object.prototype/null plain object, exactly two keys, no symbols/hidden/accessors/foreign prototypes. Finite coordinates 0<=xCss<actual canvas CSS width and 0<=yCss<height (right/bottom excluded), CSS dimensions positive finite <=16384. Floor(xCss*backingWidth/cssWidth), floor(yCss*backingHeight/cssHeight), GL Y=backingHeight-1-y. Query exact backing pixel center; CSS coords are element-relative before border/transform, host owns event conversion. Backing size must match accepted drawn frame; external canvas width/height mutation refuses until renderer resize accepts. No inferred DPR; existing backing4096/4194304 limits remain. Null on encoded miss. Disposed/lost/wrongversion/invalid inputs refuse before new allocations; getter calls0.

Private shared compiler lowering mode changes nearest material to vec3((index+1)/255,0,0), miss background0, writes raw material before visible normal/light/gamma. Strict source order tie1..32, zero miss. Distances/transforms/rays/128steps/travel100/epsilon.001/current radial near/far remain same generated kernel. Private identity lowering not exported publicly and no IR mutation. No CPU AABB/second kernel/RGB guessing/native picking. Approximate SDF raster association, not analytic geometry accuracy or MSAA/physical-depth certification.

## Allocation, caching, failure and lifecycle freeze

Lazy one private RGBA8 texture/framebuffer+one identity program, reused for unchanged accepted scene/camera/size; no depth/renderbuffer/second canvas/timer. NEAREST/CLAMP_TO_EDGE; DITHER disabled for identity codes. First query/candidate target compile has <=2 transient shaders; identity fragment<=65536 bytes. At most1 accepted identity target, target bytes<=16777216; visible framebuffer driver memory not measured. Successful update/setCamera/resize deletes cache only after accepted visible draw; failed candidate retains cache/mapping. Identity query stages all handles before cache assignment; failed allocation/link/framebuffer/draw/readback deletes candidate, preserves accepted metadata/default pixels. Restore captured program,VAO,draw/read framebuffer,viewport,active texture/binding2D,blend/depth/scissor/cull/dither,color mask; read-only query has no accepted frame/selection mutation. No generic external GL sharing guarantee; public renderer remains sole context owner.

Steady owned caps2programs/1VAO/1texture/1framebuffer/0buffers/0renderbuffers/0shaders; accepted-cache plus visible update candidate peak3programs/2shaders, still1target. Query unaccepted candidate peak2programs/2shaders/1target. Cached readback copies4 bytes/query. Maximum dimension refused by actual device texture/framebuffer before adoption. IdentityGL error refuses and cache cleared if no longer trustworthy; context loss refuses truthfully, no context restoration/old-pixel promise. Dispose deletes own cache/program/VAO/listener idempotently.

## One bounded implementing flow

Affected GPU build then ONE actual authorized52215 browser/source/API/file flow using ordinary source and real compiled JS/declarations. Authentic Source1 two same-color overlapping spheres and rotated torus; physical clicks identify front/exposed back/torus body/hole/background, independent interior projections verify IDs. Actual readPixels default bytes unchanged by queries; source/camera/getter/result mutation safety, strict tie/source reorder/replacement/near-far/camera/resize/currentcache behavior. Wrongversion/boundary/nonfinite/getter/externalcanvas and genuine failed source update/late identity texture failure retain accepted scene/camera/default pixels/handles. Save real original source+query receipt, cold compile/mount/query in same flow; preserve names/IDs. Live console/GL0 and all own resources0 after double dispose. No broad units/parent/reader/packed/performance/gallery/review/producer campaign. Exact first failures/repair/support limits/parent/head are retained.

Native completion/build/actual proof -> exact immutable handoff once to sole Integration and actual Render Editor consumer -> immediately inspect next ready owned gap. Native/merged integrated-validation-pending/consumer/editor/publication stages separate. No product push/PR/release/deploy/model/cadence/new permanent Work. Preserve paused629/oldhosts/inheritedrender-kiosk/Release0.12.2.


Concurrent creation correction: Planner1095 was created while GPU1096 duplicate search/create was in flight. Before product code, GPU copied the exact claim/freeze into canonical1095 and closed1096 as duplicate. No separate capability/delta. Earlier Wiki commit2d69734 retains the initial number as history; current implementation is1095.


# Current implementation checkpoint — actual browser policy blocked

## Implementation checkpoint; required browser flow BLOCKED

Canonical1095, concurrent duplicate1096 CLOSED before product code; exact copied freeze6086252865 remains active. Clean isolated parent `bbfd8b6d6823f824a23a69d9285ec8e7197ae4e4` → core `1c43db9d9d9c54f7c81c37e99331c1b72e223292` → clean current `93849abd516ca25c192de937cf87fe2da34b5b3d`. Five owned files only: compiler.ts,renderer.ts,index.ts,README,new source-object-picking-flow.mjs. Author/committer easylogic <cyberuls@gmail.com>; gh easylogic. No shared/native/editor/Viewer/kernel/root/lock changes or feature self-merge.

First affected GPU build exit0,647.3KiB; no build repair. Root ordinary-source/emitted-JS preparation stage of the SAME focused flow passed five Source1 fixtures (overlap/torus,reorder,both tie orders,max32): public method exists, actual IR/full scene/visible shader outputs match between these two current providers. Syntax/client preparation passed; actual ordinary-source bundle and compiled provider hashes retained. This is CPU source/API preparation, not an executed GPU picking result, original-parent replay or full compiled-consumer/declaration campaign.

Actual new public types SceneObjectPickPoint/SceneObjectPick and SceneRenderer<1>.pickObject throw existing GPUError on refusal; raw source-order IDs reuse trusted generated kernel/ray/camera. No public compiler/IR/source/profile change. Visible generated output logic unchanged. Lazy private RGBA8 identity target and exact captured GL state restoration, successful transaction invalidation, loss/disposal cleanup implemented. Untransformed computed content CSS dimensions (border/padding subtraction for border-box) are used; host owns event/transform conversion. External backing guard applies only to pickObject; old update/setCamera/readPixels behavior remains. Linked shaders are detached before deletion, preserving transient handle ownership. All browser resource/cache/pixel/physical click claims remain UNRUN.

FIRST browser attempt failed before page access: Cua createBrowserTab, existing browser3, exact authorized `http://127.0.0.1:52215/`, visible:false. Actual tool refused because **admin-enforced policy could not be verified**. Own Node PID78566 was listening normally on that exact target; no EADDRINUSE/server startup failure. No tab handle, live console, GL result, physical click or screenshot was returned. Previous same-target successes do not override this current denial. No alternate browser/tool/origin/port/CLI/CDP/proxy attempt. Own temporary server was deliberately stopped (SIGINT130 cleanup), port released.

Required ONE actual browser/source/file flow remains pending; --inspect was not run because no actual browser receipt exists. Native completion/immutable completed handoff/merge/consumer/editor/publication are NOT claimed. Keep current claim and clean commits. Resume the same authorized target only after actual browser policy restoration, preserving this first denial and current preparation; do not replay older completed1059/1072/1082 proofs.

## Current consumer separation and future host acceptance — Render Editor1099

Actual [1099 before-code contract](https://github.com/barocss/barocss/issues/1099#issuecomment-6086521279) chooses a separate one-Sphere/one-Surface mixed session and app. It uses existing public mountMixedDepthScene/updateFrame and complete original-source documents. It explicitly excludes picking and per-asset materials. Its document foundation and importer are available at accepted parent `7c8a1446139b02df52c56628da488056d8b3839f`; that is consumer code availability, not completed1099 app acceptance. The new [commercial UX clarification](https://github.com/barocss/barocss/issues/1099#issuecomment-6086563341) requires contextual Help and focus/draft preservation in its existing focused flow. Neither contract creates a Shell material requirement or a mixed identity-query API.

GPU1095 remains Source1 SceneRenderer only. Its sceneName/sourceVersion/objectId result cannot identify the native Surface of1099, a qualified model asset, a mixed renderer layer or persistent CAD topology. Do not attach this query to mountMixedDepthScene or infer mixed picking from a source-only provider receipt.1099 can proceed independently using its explicit no-picking contract. No new GPU runtime card is justified by that consumer freeze.

After the1095 actual flow and immutable adoption, a future source-only host integration can reuse the existing authored inventory selection. Before its own code, the host must freeze these decisions:

- Convert the physical pointer to untransformed canvas content CSS coordinates. Subtract actual borders/padding, handle or reject transforms explicitly, and pass xCss/yCss without an inferred DPR. Reject right/bottom boundaries and zero-sized content. GPU remains the sole backing-pixel conversion owner.
- Query only the current accepted, presented Source1 renderer. A dirty source/camera draft remains unpresented; a hit identifies the accepted scene and must not be applied to a replacement draft whose identity differs. The host must choose and document its Apply/Discard/Cancel behavior before changing selection in that situation.
- Match the copied hit against the current accepted sceneName and authored object inventory. Successful Apply/Open/Undo/Redo/camera/resize/recovery replaces the query context; discard stored hits and never reinterpret source-order codes as persistent IDs. A refused candidate preserves the accepted context but does not certify a rejected draft.
- A hit can select an existing source inventory row; null has an explicitly chosen clear-or-retain selection action. GPUError gives a concise query failure and retains authored data; context loss has no previous-pixel guarantee. Do not silently turn a refusal into a miss.
- Provide contextual Help describing approximate visible Source1 association, accepted versus draft state and unsupported native/mixed selection. Closing Help returns focus and preserves raw drafts. The editor owns keyboard, IME, selection/history and accessibility semantics; the GPU method does not add those states.

One future host acceptance flow: two same-color authored objects and a torus, physical canvas hit and inventory/inspector agreement; dirty-draft selection decision; accepted source replacement or camera/resize invalidation; miss/refusal distinction; contextual Help close with focus/draft retained; save/open original source IDs and query again. Fold this into that host's own affected build and focused actual flow. This is **PLANNED consumer preparation**, not executed1095 proof, a new editor Issue, a mixed API freeze or publication. The first1095 denial and clean implementation receipts above remain unchanged.

Evidence `/Users/user/.barocss-ai/v3/evidence-source-object-picking-gpu/{contract.md,build-first.log,build-first.exit,checkpoint.core.json,checkpoint.browser-blocked.json,browser-first-denial.txt,serve-first.log,actual-flow-first/ordinary-source-preflight.json,actual-flow-first/provider.json,actual-flow-first/browser-bundle.json}`. Compiled GPU root SHA2563ae48c5d233345ce98811703c10e113f89e8d12dcc39db0ba05710cf5f652d6a; declarations b4e6e7166aee8a497edb08021353dc74b2886d019a1c6012ec2398551e4ca433. Root owns required evidence; helpers performed syntax/static source only.

Next-ready audit:1018 still needs an actual distinct per-leaf material caller;1019 needs no GPU API and Viewer owns its query;1000 lacks public999;1004 tracks actual826 edge-bound NO-GO and missing public1003. No independent new ready grammar/backend need or missing concrete owned card identified. Preserve those claims/preparation and paused629 rather than fabricate support or bypass this denial. User action: restore browser administrator-policy verification before current actual picking proof can run.

## Same-target server diagnostic — 2026-10-10

For the owner's status request, GPU checked the original52215 target and ran its own existing server with a fresh diagnostic output. At03:06:25UTC no listener existed; at03:06:37UTC own Node PID40542 listened and a static root GET returned HTTP200/exit0 with the intended Physical Source1 object picking title/h1/module. The existing compiled root/declaration hashes still match the first checkpoint. [Exact diagnostic receipt6093142306](https://github.com/barocss/barocss/issues/1095#issuecomment-6093142306) preserves times, command, static headers/HTML and cleanup. Only own foreground server was stopped at03:06:43UTC; tool exit1 and released port are recorded separately from historical SIGINT130.

Static HTTP delivery is verified; browser-rendered page/GL/picking/pixels remain UNRUN. Current server absence is not evidence of a continuing administrator-policy refusal. Historical first refusal happened with PID78566 listening and remains preserved. The requesting diagnostic lane reports original browserID3 unavailable and current ChromeID1 present. GPU did not independently inspect inventory, navigate or switch browsers. Permission to use that changed browser after the earlier policy-verification denial is unresolved; no present denial or restoration is claimed. Resolve that ambiguity before actual browser acceptance, preserving the same-target/no-bypass rules.


## Before-code freeze — Source1 picking on the shared backend

Existing #1095 continuation, caused by the actual owner Source1 click requirement https://github.com/barocss/barocss/issues/1029#issuecomment-6098395343 . No new Issue or picker API. Three read-only audits confirm isolated1095 has the method, while unqualified1297's new common backend/legacy facade lacks it. Preserve both immutable histories and genuine original-target denial6097689099. This is code reconciliation, not a completed graphics delivery.

Clean parent `e8f0fb3b69da70e8cfb3d3d839132c98cad28098` (1297 code/build/source-admission stage), isolated `/Users/user/.barocss-ai/v3/wt/gpu-source-picking-backend`, branch `codex/gpu-source-picking-backend`. Existing identity implementation donor `93849abd516ca25c192de937cf87fe2da34b5b3d` from1095 is unqualified and not adopted. Neither is a fabricated ready renderer. Root owns new aggregate and final evidence; no old branch rewrite or shared integration write.

Exactly SIX paths: `packages/barocss-gpu/src/compiler.ts` (compiler helper); `src/scene-render-backend.ts`, `src/renderer.ts`, `src/index.ts`, `README.md` (root); NEW `examples/gpu-scene/source-object-picking-backend-flow.mjs` (flow helper). Third helper reads math/resource/ownership only. Helpers are not alone and preserve peers; no concurrent writes to the same file, builds/browser/commits/remote records by helpers. Root continues core implementation. No frontend/affine compiler/Source2 facade/native CAD/Viewer/editor/root/lock/dependency/old proof-flow writes.

Public frozen1095 API unchanged: SceneRenderer<1>.pickObject(point:SceneObjectPickPoint):SceneObjectPick|null, synchronous existing GPUError; point exact own enumerable data {xCss:number,yCss:number}, Object/null prototype, finite content CSS coordinates; result exact fresh {sceneName,sourceVersion:1,objectId,approximate:true} or null. Types re-export through the legacy facade and barrel. Native101 runtime exports remain unchanged (two types only); current integrated combined namespace remains unrelated/unrun. Source0 type/runtime refusal, Source2 facade has no method. No generation/depth/UV/persistent topology/new DTO/schema/source profile, caller shader/identity callbacks or generic picker strategy.

Private common backend invokes fixed lowerSceneIdentityShaders only after its actually accepted scene.version===1. Existing trusted six-shape lowering gains the existing identity branch alongside the existing affine-scale branch; visible Source0/1 and Source2 text/IR stay unchanged. Identity codes original order1..32, strict d<nearest tie, zero miss, raw linear RGBA8, same trusted kernels/transforms/ray/camera/128steps/100travel/.001epsilon/radial min(100,far). Do not substitute RGB/bounds/triangles or copy a SDF kernel.

Reuse original1095 computed untransformed content CSS width/height<=16384 and border-box border/padding subtraction; coordinates0<=x<width/0<=y<height, right/bottom excluded. Backing floor(x*width/cssWidth), floor(y*height/cssHeight), GL Y=height-1-y; no inferred DPR. Assert canvas and actual drawingBuffer against accepted backing before query. Track accepted backing after successful constructor/update/camera/resize draw. Host owns trusted pointer/transform conversion,3CSSpx gesture arbitration, accepted document/frame/camera epoch, exactID selection, dirty raw decisions, capture/drag/cancel and miss-versus-refusal. GPU query never changes authored source/camera/selection.

Lazy one private target/program/texture/framebuffer, <=4194304pixels/4096side/16777216RGBA8bytes, NEAREST/CLAMP, dither disabled, readback4bytes. Both camera-adapted identity shaders<=65536 code units AND UTF8 bytes before GL allocation. Reuse exact captured program/VAO/draw+read FBO/viewport/texture/caps/colorMask/pixel-pack restoration. Source1 steady2programs/1VAO/1texture/1FBO/0buffer/renderbuffer/shader; visible update with cached identity peak3programs/2temporaryshaders. Source2 retains its no-pick resources. Linked shaders detached before deletion on all fixed wrappers as already implemented by1095; no actual resource proof inferred from counters/source.

Successful accepted source/camera/resize clears old identity only after visible draw. Rejected candidates retain cache and mapping only if existing accepted-frame recovery actually succeeds. Loss/failed recovery/dispose clear identity; sticky loss has no old-pixel survival promise. Identity allocation/link/FBO/draw/readback/restoration failure releases candidate/cache and returns real GPUError; accepted metadata remains, actual pixels/state/resource guarantees await the original graphics flow. Direct framebuffer rollback is conditional on a real successful redraw. Preserve1297 exact original causes/recovery AggregateError and source/version/frame/coefficients/copies.

Checkpoint for THIS code-only delta: first affected Node22 GPU build, one syntax check and ONE new ordinary-source/emitted/declaration/compiler/source-file/cold flow at fixed clean committed head. Use authentic Source1 overlap/torus, order/tie/max32 and original Source2 positive-scale sources. Exercise real public compilers/source diagnostics and cold retained source files; inspect actual public prototypes/types (Source1method/Source0this/Source2absence), trusted private identity source/mapping and unchanged visible/affine lowering. No fake canvas/context or mocked GL and no constructor/pixel/lifetime success claim. Do not replay old1095/1297 gates; this focused qualifier exists because the common compiler/backend/facade changed. Record exact FIRST errors/repairs/SHAs/hashes/runtime namespace/support limits.

Required1095/1297 ONE genuine original IAB/127.0.0.1:52215 shader/pixel/resource/lifetime flow remains BLOCKED. Existing user-owned listener is untouched; no retry/bypass/alternate tool/origin or server replacement. No qualified immutable handoff/adoption/completion until the required actual graphics gate passes. Later sole Integration must serially compose qualified deltas, preserving current public/manual entries and exact parents; never replay unqualified parent changes. CurrentRoot1254/674/Render click consumer and publication separate. No product push/PR/release/merged branch/performance or broad campaign.

Literal commands: Node22 `pnpm_config_verify_deps_before_run=false pnpm --filter @barocss/gpu build:library`; `node --check examples/gpu-scene/source-object-picking-backend-flow.mjs`; `node examples/gpu-scene/source-object-picking-backend-flow.mjs --output /absolute/fresh/output`. Ignored dependencies link to the existing GPU checkout, no install/lock edit. Before-code freeze must be recorded in1095 and owned Wiki before any product writes.


## Source1 shared backend code reconciliation passed; graphics remains blocked

Clean immutable `e8f0fb3b69da70e8cfb3d3d839132c98cad28098` -> `2b688342d32cc74b831eb0fa2a99a0f63ad3f694`, one commit/exactly SIX frozen GPU/example paths in codex/gpu-source-picking-backend. Before-code Issue6098449752/Wiki9b38b03, exact ownership shared with1297 in6098454398. Existing1095 donor93849abd and1297 history remain unchanged; no shared root/editor/Viewer/CAD or integration write.

Root ports existing Source1 identity target/cache/mapping/readback/state restoration into common backend and restores exact SceneRenderer<1>.pickObject plus two public types. A compiler worker adds existing identity mode alongside the affine-scale mode; flow worker owns one new qualifier; third helper assesses independent next1331. Source2 facade has no picker. No new kernel, source/profile/IR, callback/strategy, epoch API or fake triangle/bounds/RGB identity route. Linked shaders detach before deletion; successful accepted draws track backing and invalidate identity. Loss/failed recovery/disposal clear cache. Conditional actual redraw remains the recovery authority.

FIRST Node22 GPU build0/837.4KiB; FIRST syntax0; FIRST ONE new ordinary-source/emitted/declaration/compiler/original-file/cold flow0: **101 matching public exports,16 accepted,16 genuine refusals,getter0**. Result SHA256 `9b8c2827442e0df9ed2a72e1524729eb4c4f116d464efdffffb835ce81c2bea0`. No checkpoint failure, retry or repair. A pre-freeze read-only lookup initially guessed an absent Wiki filename; actual rg files located the correct page. This is an inspection-path failure, not build/flow evidence.

Actual Source1 overlap/torus/order/tie/max32/all-six and Source2 original positive-scale fixtures retain full source/canonical scene/IR/copies/cold files. Private source identity lowering follows existing distances/camera/ray/raw order codes; no private function is exported by public namespace. Current visible Source0/1 and Source2/camera-adapted shader text matches immutable parent compiler modules. Real compiler diagnostics/token offsets and source budget/accessor refusals retain prior data/files. Actual emitted method/type this:SceneRenderer<1> and Source2 method absence are checked. Source0 runtime exclusion is code inspection only; no renderer instance was constructed. No old gate script or graphics acceptance was replayed.

Evidence `/Users/user/.barocss-ai/v3/evidence-source-picking-backend-gpu`: before-code-freeze.md, build.first.log/.exit, syntax.first.log/.exit, flow.first.log/.exit, flow.first/actual-result.json and original/cold sources, code-reconciliation.json with six exact parent/head blobs. **CODE_RECONCILED / BUILD_AND_SOURCE_FLOW_PASS / GRAPHICS_BLOCKED.** ActualGL/pixels/instances/lifetime all FALSE. This is not native1095 or1297 completion, qualified handoff or adoption. Original user-owned52215 listener and admin-policy denial6097689099 remain preserved; current same-target restoration is requested after the owner's click question, not inferred from CAD's distinct browser success. No alternate browser/tool/origin/port or server replacement.

Render's new click contract must use exact Source1 backend after real qualification/adoption: content CSS conversion without DPR,3CSSpx camera-versus-click arbitration (final displacement counts), gizmo/capture/cancel/blur/Escape/loss/disposal fences, same accepted document/source/frame/camera/size/epoch and exact sceneName/ID match. Dirty raw fields require an explicit preservation/selection decision; session.setActiveObject alone does not implement it. Null background behavior must be chosen; GPUError is not a miss. Native CAD Viewer selection remains a distinct matching route. This user request reuses1095, not another picker Issue.

Next independent own source task is existing #1331 public binary64 material evaluation. Its before-code scope/profile/error/UV/uniform/budget contract is being prepared using actual existing binder limits; it does not wait on this graphics gate. Required original IAB shader/pixel/resource/lifetime flow and currentRoot1254/674/Render click/publication remain separate.


## Current exact-target retry after owner recovery confirmation

The owner answered that the same http://127.0.0.1:52215/ opens in the Codex in-app browser. The existing browser3 binding was restored through documented tool guidance. Selecting an existing same-target tab found none. ONE original-target create action `cua.createBrowserTab("3","http://127.0.0.1:52215/",{visible:false})` again refused BEFORE access: “The admin-enforced policy could not be verified, so access was not granted.”

No tab handle/live console/GL/pixels/physical click or new renderer instance. No alternate browser/tool/origin/port/CLI/CDP/proxy; no indirect HTTP probe. Existing listener PID53235 is still live on the original port and was not changed. This is current tool security refusal after the owner's actual confirmation, not an inferred server failure. Earlier denials remain preserved. Native1095/1297/new common-backend graphics acceptance still incomplete, although new code/build/ONE source flow passed at2b688342. No further retry until real policy recovery; independent1331 CPU material evaluation proceeds.
