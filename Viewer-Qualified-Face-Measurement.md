# Viewer qualified Face native measurement —1120

Issue: https://github.com/barocss/barocss/issues/1120

# Viewer plan — pinned native point measurement across original Face assets

## User task and observed gap

CAD #540 ENG-01/ENG-08 require native measurement with source-geometry identity. Viewer #683/#689/#807 cover bounded primitive-native points and derived labels. New #1080 admits2..6 complete original Face assets whose original model name, face_local, loop_local and c0..c3 IDs repeat. Its correct initial contract refuses legacy unqualified native queries. The host can inspect one copied asset through public CAD, but a caller cannot ask the Viewer for two current source-qualified original points and their mm/display distance through one checked facade.

This child addresses that concrete six-source identity/unit gap. It does not complete angle/radius/engineering drawings, native screen intersection, selection, globalShell/Solid, persistent naming or saved Editor history. Whole original sources/native Face geometry remain authoritative; no aliases/union/fakeprimitive inventory.

## Proposed bounded scope — contract preparation, not final API

- One query-only native two-point measurement, tentatively `measureQualifiedFacePoints(first,second)`. Freeze the exact input/result names before code.
- Each input explicitly identifies the current `sourceId`, expected originalFaceID and exact expected original Source0 string, plus a Surface u/v or Curve t query on one retained original geometry ID. Mandatory current-source pin prevents silently measuring the replacement F source. Source equality is a content pin for the current admitted asset, not a revision/hash/history certificate.
- Resolve only one current copied qualifiedFaceScene asset; compare its original model/Face/geometry association. Evaluate with already public original CAD Surface/Curve math under original parameter domains. Do not sample GPU preview vertices, use packet IDs as native identity, infer model from duplicated name or invoke a new constructor.
- Return copied full source-qualified original refs/parameters, both original native `pointMM`, both derived `pointScene`, straight-point `distanceMM` in this explicitly common authored-XYZ profile, and `distanceScene`. NativeMM→Viewer.mmToSceneUnit followed by scene translation occurs once. The shared translation cancels in distance. This is a straight chord, not Curve arc length, geodesic or native ray hit.
- Whole current assets/native refs/F64/source/UV remain untouched. Query does not write selection, measurements, camera, GPU, request generation or host draft. Counts/colors/resize/view changes with unchanged original sources retain pins. Authentic source edit with previous source pin refuses. Both point outputs and refs are caller-owned copies.
- Plain own bounded data, source65536UTF8 bytes, finite native parameter/domain checks, explicit wrong mode/source namespace/Face ID/geometry kind/foreign object/stale original pin/nonfinite or out-of-domain refusal. Getter calls0. No recursive source model passed by caller.
- CPU queries may continue while qualifiedFaceScene CPU authority is retained after actualcontextloss or presentation-unavailable. GPU promises remain blocked. Clear, mode replacement and Dispose invalidate scope/pins; legacy unqualified methods remain refused.
- Extend existing #1080 example with two explicit current source/Surface-or-Curve parameter rows and read-only local/display point+distance result. Show source IDs and units. A successful source replacement/Clear/Dispose clears stale host output; failed replacement retains accepted output. No click-to-exact-point/highlight/material/picking facade.

## Entry conditions and ownership

Use actual #1080 original admitted mode and unchanged public CAD evaluation APIs. External consumers need real code availability; native parent proof alone is not published SDK adoption. The Viewer author may prepare the child on its retained immutable native chain, preserving separate exact serial Integration deltas. Required external GPU1072 code is already merged711aa374 with native proof6085106477; unrun integrated UI alone is not a code gate under674/6085589830. No Physics or SDF backend dependency, no new GPU math/shader/API.

Freeze exact API/state/refusal/lifecycle and acceptance in Issue/Wiki before implementation. Proposed ownership: a small Viewer native-measurement helper, additive Viewer index/README and additive existingqualifiedFace example app/index/README only. Do not edit providers/root/lock/manifest/config/shared Integration/WIP. Root collects final affectedbuild+actual proof; helpers have disjoint ownership.

## Actual consumer acceptance before native handoff

1. Authentic #1080 six originals retain same local IDs but distinct sourceId. Select two original Surface points and two original boundary Curve points across A/F or B/F. Independently evaluate public CAD D0 and calculate distances from original binary64 coordinates; verify declared native-mm versus scene units and once conversion at.12 and a second legal scale.
2. Authentic F interior source edit changes native Surface point/distance; old Source0 pin refuses and keeps current copied frame/camera/state/pixels/resources. A..E original data remain bit-identical. Camera/color/grid/resize retain original points/pins while scene positions track current complete display translation correctly. No state/GPU write during query; record actual setter/draw/resource counters unchanged.
3. Original full refs/output copies, different sources with repeated model/Curve IDs, same-source pairs, Surface/Curve kinds, signed-zero where authentic source includes it, domain boundaries, getter0/nonfinite/stale/foreign/wrong-mode/clear/disposal refusals. Do not invent a signed-zero fixture claim when the saved source lacks it.
4. Physical current row selection/parameter entry/measure/source replacement/refusal/Clear; read-only source and explicit units, no phantom selection. Normal1context/GL0/sevenresources0/actualconsole0.
5. Ordinary source with0own dist and fully transitive actualpublishConfig compiled with0own src. Actual retainedCPUquery after loss→callerrestore and presentation-unavailable; GPU remains sticky-refused, Dispose invalidates and clears host output. Lost explicitdelete0 not claimed.

Plan/preparation, native implementation/own actual proof, exact local merge/code availability, later integrated checks and release are separate. Current stage is PLANNED / CONTRACT PREPARATION. No implementation or native measurement delivery is claimed by creating this card.


## Frozen author contract before implementation

#1120 frozen before-code contract

## Public API
`Viewer.measureQualifiedFacePoints(first: ViewerQualifiedFacePointInput, second: ViewerQualifiedFacePointInput): ViewerQualifiedFacePointDistance` is a CPU-only read query.

`ViewerQualifiedFacePointInput` is an exact plain own enumerable data union:
- Surface: `{kind:'surface',sourceId,expectedSource,faceId,modelId,geometryId,u,v}` (eight fields).
- Curve: `{kind:'curve',sourceId,expectedSource,faceId,modelId,geometryId,t}` (seven fields).
Strings: sourceId1..48 characters; faceId/modelId/geometryId1..128 characters; expectedSource1..65536 UTF8 bytes. No coercion, extra keys, symbols, inherited fields or accessor fields. Descriptor inspection reads no accessor. Proxy reflection traps are not certified getter-free; proxies are not supported plain data.

Resolve the current `qualifiedFaceScene` asset by exact sourceId. Require expectedSource exact equality, original Face topology ID and original Model name equality. Surface geometryId must equal the current Face surfaceId; Curve geometryId must reference an original Curve in that retained complete Model. Evaluate public CAD original Surface/Curve under inclusive original domains. Parameters must be finite binary64 numbers. No source recompilation, triangle sampling or new provider API. Failure is RangeError; disposed/wrong mode follows existing Viewer RangeError checks.

`ViewerQualifiedFacePoint` is the corresponding input plus fresh `pointMM:[number,number,number]` and `pointScene:[number,number,number]`. `ViewerQualifiedFacePointDistance` has `{first,second,distanceMM,distanceScene,metric:'straight-chord',basis:'authored-xyz-matches-rhyup',certification:'not-certified'}`. All references and arrays are caller-owned. Output retains the exact expectedSource pin and original IDs/parameters. Native original authored XYZ coordinates share the explicit Face-mode basis. Compute pointScene = pointMM * current scene.mmToSceneUnit + current scene.translate exactly once. Compute distanceMM with Math.hypot of original binary64 differences; distanceScene = distanceMM * scene.mmToSceneUnit, avoiding translated-coordinate cancellation. Reject nonfinite evaluated/conversion/distance values. Same-source and identical point pairs are admitted. No arc length, geodesic, global native intersection, screen precision or history certification.

The query calls live() but not gpuLive(), changes no Viewer state/measurement/camera/GPU/request generation and takes no cache. Both inputs are validated before evaluation. Current source pins survive camera/grid/color/resize; accepted source replacement invalidates old content pins. Retained Face CPU authority remains queryable after actual context loss or presentation-unavailable; GPU stays refused. Clear, other successful mode replacement and Dispose invalidate scope. Legacy unqualified native methods still refuse Face mode.

## Owned paths and implementation
New src/qualified-face-measurement.ts plus additive src/index.ts, package README; existing Face example app.js/index.html/README only. No provider/config/manifest/root/shared Integration edits. Preserve immutable1080d63 parent; separate child delta. Core owns helper/index; host owns three example files; root README/build/actual.

Host adds two current source/geometry/parameter controls and Measure native points action. Each action pins current accepted source/Face/Model. Output shows source IDs, original parameters, pointMM/pointScene and distances with explicit mm/scene units. No new selection/measurement overlay. Successful asset replacement/Clear/Dispose clears stale output; failed replacement preserves output. CPU action remains usable with retained sources after loss/unavailable. Existing source inspection remains separate. Physical controls, wrong refs/stale pins and programmatic negatives are distinguished.

## Actual acceptance
Use byte-original1080 six sources and authentic F interior edit. Independently evaluate original A/F Surface and repeated c0 Curve points and chord distance; same-source/domain endpoints, copies, readonly state/draw/resources, camera/color/grid/resize, changed scene translation, .12 and second legal scale. Old source pin after F edit refuses and retains frame. Reject missing/extra/accessor/nonfinite/out-of-domain/foreign namespace/Face/model/geometry/kind/wrong mode/clear/dispose. No signed-zero source claim unless present. Normal actual Chromium WebGL2 onecontext/GL0/seven resources0/actualconsole0. Source209+ changed modules and explicit all-transitive compiled0ownsrc consumers each execute real entry. Actual retained CPU query after loss→restore and unavailable; GPU refusal/Dispose scope. Lost explicit delete0 not claimed. Native math acceptance does not resolve1080 first unconfirmed Mixed→Face combined retention anomaly; exact Integration component follow-up stays pending.

Stage: CONTRACT FROZEN BEFORE CODE. Required public CAD math and external GPU1072 code already available. Own immutable1080 parent chain is author work, not external SDK publication or integrated UI proof.


## Native implementation / own actual evidence

[Native receipt](https://github.com/barocss/barocss/issues/1120#issuecomment-6092174680)

# Viewer1120 native implementation and own actual evidence

Native author `44f48ff5fd00040d2f0c0112d7ac21b731c86f3a`, direct immutable parent1080 `d63c8f96951d20ea45db323e2d4f370007fe4dfd`, clean branch `codex/issue-1120-qualified-face-measurement` in own Viewer checkout. Author/committer easylogic/cyberuls@gmail.com. Six owned Viewer helper/index/README and existing Face example paths234insertions/7deletions. No provider/manifest/config/root/shared changes. Before-code exact contract6092110579 and Wiki9d3cdc0 preceded code.

Delivered `measureQualifiedFacePoints` and exported input/point/distance types. Exact sourceId/content/Face/Model/geometry pins, strict descriptor/plain-data/UTF8 budgets, inclusive original domains and public original CAD evaluation. Both inputs validated before evaluation. Native pointMM, once-scaled/translated pointScene, native straight chord distanceMM and distanceScene=distanceMM*scale. No state/measurement/cache/GPU mutation. Retained CPU authority is queryable after actual loss or unavailable; clear/mode/Dispose scope refuses. Example has current two source/geometry/parameter rows with explicit mm/scene units and copied report; no selection/overlay.

Affected Node22 first Viewer build failed because a new tuple `as` assertion started on the next line. This was repaired on that line; affected repair build passed with original configs. First failed log is preserved. Host/server syntax passed. Provider code was unchanged and own public dev/publish declarations/entries are fingerprinted; no new GPU guard campaign. Ordinary source210ownsrc/0owndist and ALLtransitive actualpublishConfig compiled0ownsrc/171owndist actually executed.

First actual HTTP Chromium WebGL2 main flow passed: original A/F Surface and repeated c0 Curve points, five recorded cases, native distances7.433034373659252mm and14.142135623730951mm, mixed/same point pairs, independent public CAD D0 and binary64 chord, .12 then .03 legal scale, exact original IDs/whole sources/copies, query state/draw/upload/resource/pixel retention, 17 invalid requests/getters0, camera/resize/grid/scene translation and authentic F interior edit with stale source pin refusal. Actual remaining gates passed first: Surface domain endpoints[0,10,0]/[10,0,10], color pin retention, second-input getter0 and Proxy refusal. No signed-zero fixture or arc-length/global topology certification.

First physical controls passed: A/F Surface u/v entry, authentic F replacement clears old report, invalid source/parameter retains old report/frame, c0 endpoints under different namespaces, explicit units, Clear/Dispose. Screenshot visually inspected. Final host review added narrow render-time invalidation for external accepted scope loss and explicit supplied-null parameter forwarding; these host-only changes received a fresh final compiled client physical Measure/null refusal/external SDK Clear/render/Dispose flow with exact final client SHA and0ownsrc. No full campaign replay. All actual bounded flows passed without browser product repair.

Actual ordinary-source and fully compiled loss→callerrestore retained CPU measurement exactly; GPU read stayed refused, CPU host Measure enabled, Dispose invalidated. Persistent texture candidate+old Face restoration failure separately produced truthful `unavailable` without actual context loss; old native measurement retained, GPU blocked, normal disposal resources0. These do NOT resolve1080 first unconfirmed Mixed→Face combined retention anomaly. That exact separate Integration component follow-up remains pending.

Normal disposal: one context, GL0, all seven resource classes0; all three actual browser session console messages/errors/warnings0. Lost explicit deletion zero NOT claimed. No FPS/GPUtime/native screen intersection/release/publication/editorSaveOpen claim. All three own browser sessions and three server executions CLOSED. Evidence `/Users/user/.barocss-ai/v3/evidence-1120-viewer/native/` includes first failed/passed builds, main-first-passed, physical-first-result, remaining-first-passed, source/compiled loss, unavailable, final-host-first-passed, final client/fingerprints/audits/scripts/actualconsole/screenshot.

Issue remains OPEN for separate serial Integration of ONLY d63→44f48ff5 six paths after parent1080 code. Native implementation/own actual evidence, exact code availability, later integrated validation and publication are separate. No author replay when unchanged.
