# Physics cloth Viewer host — actual native delivery

## Current exact adoption — 2026-10-10

[Scoped completion981](https://github.com/barocss/barocss/issues/981#issuecomment-6094719198): original native20626afe actually merged at **ba443963406774afd447f45cc2bf6019cc0d16a4**. ALL3293native owned modes/blobs and current ancestry match. Original own native proof remains; Issue981CLOSED. Status **merged; integration validation pending**; OPEN674 tracks current integrated host/sourcecompiled/screen/file/context/lifetime/cost. No new runtime run or full-engine/publication claim. Earlier native/planned entries below remain historical.

Updated2026-10-10. [Existing #981 native receipt](https://github.com/barocss/barocss/issues/981#issuecomment-6094230974). Stage: **native real3Dhost GO; exact Integration adoption pending**. Source/compiled numerical/browser/playback/lifecycle qualify. No currentRoot screen/file/recovery or publication claim.

## Pre-code actual cloth host contract — public dependencies available

Existing981 starts from actual adopted **ec20329ce0184530b1e955dc9d0296c890e0fc5e** (parents24577d90/92c1f77f), isolated branch codex/physics-cloth-viewer-981 in reused clean Physics checkout. Viewer980 native049a is ancestor viaf97db3d8; publicPhysics978/GPU979 already available. Current980/1064 integration screen/file/recovery follow-ups stay separate under674. They do not block this actual code consumer. Gas829's separate62ac NO-GO and planned1155/1156 are preserved, not cloth dependencies.

### Ownership and exact public input

Only NEW examples/physics-cloth-viewer/**, private ordinary workspace consumer. Split frame/config, host transaction, clock, projection guide, native source, browser UI/styles, Node numeric/independent metrics, server/compiled resolver and browser driver/evidence. No olddemo/package/root/lock/gallery/GPU/Viewer/solver modifications or new API. No sourcealias/customcondition or published-map fallback. Use actual root/public names.

Actual createClothWorld scene: format barocss-cloth-scene/version1/revision clothRev981/basis right-handed-xyz-metres/fixedStepSeconds EXACT1/120/profile pinned-sheet-sphere-v1. Existing17×17/side1m/height.55m/density.2kg/m², pins[0,16], XPBD8substeps×2iterations, gravity[0,−9.81,0], decay1/s, stretch compliance.001m/N/bend.1m/N, spherecentre[0,.1,0]m/radius.3m/offset.002m. No tunable physics.

Actual Viewer API is **ViewerClothFrameV0**, not a new cloth version1. Exactly9own fields: version0/layerId cloth_sheet_981/contextId cloth_host_gen_N/sceneRevision from actual state/stepIndex/vertexCount289/triangleCount512/positionsM copiedFloat64Array867/triangles copiedUint16Array1536. Submit METRES; Viewer does1000×mmToSceneUnit once. Viewer option mmToSceneUnit=.001 => scene metres. Internal complete rendererFrameV1 is distinct from this public DTO. Stable context during one run; explicit clear before reset/newcontext; frames never pre-scaled/reordered/changed at equal cursor.

### Original native source, real scene and guide

One actual authored native model-set alias cloth_reference, model cloth_reference_981, Surface reference_panel, mm sourceversion0/countU3/countV3. Degree1/unitweights/knotsU[-0,-0,5,5]/knotsV[10,10,20,20], four corners x±700mm/z±700mm/Y−550mm. Save exact source bytes/SHA/parsed signedzero/original model/surface/packets. Native reference is not a collision plane; cloth collides only with its declared static sphere proxy. No curves/secondnative object because actual setClothFrame permits ONE visible qualified nativeSurface/noCurves. No fake native sphereID or Viewer capacity extension.

Sphere proxy uses64samples on each of3world great-circle rings, projected by the actual accepted camera into an SVG overlay. Guide radius.3m, centre[0,.1,0]m; solver contact envelope.302m. Explicit product label: projected sphere guide, no depth occlusion; native picking excludes cloth/guide. Overlay is not a WebGL sphere mesh/contact proof. Triangle centroid+edge-midpoint penetration is measured against physical.3m sphere, distinct from vertex envelope.302m.

Canvas backing900×660 with responsive CSS and matching SVG viewBox. Fixed front camera eye[1.6,1.3,1.8], target[0,.2,0], up[0,1,0], fov45°, near.01/far10; underside eye[1.6,−.15,−1.8] same target/up/fov. Separate test-only shared-depth front/back controls eye[0,2.6,0]/[0,−2.6,0], target[0,.2,0], up[0,0,−1]/[0,0,1]. No live fitting/refit. Native-only versus cloth-only controls temporarily clearcloth or move original native Surface via existing complete geometry pose, then restore exact frame/camera/source; changes are derived display only. Actual screenshot/readback gates will decide visibility/depth; no assumed pixel count.

Existing native material via compileMeshMaterial opaque fragment color#253445 and actual Viewer.setSurfaceMaterial, no newshaderAPI. Background[.025,.04,.06], lighting ambient.4/directional.6/direction[.3,1,.4]. Cloth uses existing nativeClothLayer colors/normals/two-sided shader. Preserve native material/source under cloth updates. Changes to camera/targets require first failure record and pre-edit addendum, not silent visibility retune.

Frontend design thesis: dark restrained lab with the real cloth canvas as visual anchor. Content: small BaroCSS/Cloth heading, primary viewport, one compact control row, plain aligned numerical readouts, short source/proxy/depth explanation; no dashboardcard grid/marketing hero. Interaction thesis: actual physical drape is the motion, Play/Pause/Step/Reset are primary actions, front/underside changes are immediate and deterministic; no decorative animation or artificial cloth playback.

### Host transaction and late failure

Use TWO genuine public worlds synchronized at accepted stepk. Normal one-step:
1. Step shadow to k+1, copy genuine output/frame.
2. Submit to actual Viewer.setClothFrame. On failure Viewer retains prior frame (actual bridge transaction); active world/hostaccepted snapshot staysk. Pause and requireReset. Shadow's private attemptedk+1 is uncommitted to host; do not claim all privateworld state rolled back. Record failed solver/submit work separately, no hidden replay.
3. On success promote shadow to accepted activeworld/framek+1; then step formeractive to synchronize spare. Count BOTH normal CPU steps/copies in solver cost. If spare step fails/disagrees after successful display, acceptedCPU/framek+1 remains truth; pause with explicit spare-unsynchronized and requireReset. This genuine branch may remain source-only if no actual control triggers it.

Regular Reset prepares two fresh worlds first. ClearViewercloth(null), then submit newcontextN+1/step0, restore fixedfrontcamera; adopt new worlds/accepted identity only on successful frame. Clear failure retains old boundary. If clear succeeded but new frame fails, display is EMPTY while old acceptedCPU remains; expose separatedisplayStep:null/reset-display-empty status and disablePlay/Step until RetryReset. Never pretend reset is atomic or old pose still visible. Old candidates disposed on failure; previous accepted worlds retained for reporting. Successfulreset disposes oldpair and clearsclock/error, exactinitialstate/frame restored.

### Caller clock and readiness

Play/Pause/OneStep/Reset, hard240cap. Host uses RAF elapsed debt, exact1/120substeps, max12steps/RAF and max.1sdebt. It may do multiple genuine one-step transactions perRAF; neveroneRAF=onephysicsstep. Debt/cap overflow pauses explicitly, never silentlydrops solversteps/time. Pause clearspendingdebt and resume uses fresh wallanchor. Stop at240without an extra solver call. Wall/play ratios use actual play intervals; pauses excluded. Track RAF/debt/step/submission counts. No invisible alternate animation.

Numeric UI shows actual acceptedstep/time/counts/peakstructural strain/envelope vertex loss/pin drift/sampled triangle loss/positions SHA and guide/source scope. Hashes bind acceptedcontext/generation/step; stale async SHA completions discarded. Deterministic window.clothHostReady and snapshot-ready marker identify paused0/60/240, not merely page load. Real browser checks use controls/actual frame data.

Context loss: pause immediately/disable stepping; retain acceptedCPU snapshot for reporting, actualdisplaylost, never automatic resume. Record expected context-loss code separately from ordinaryGL0. After actual contextrestored, explicitReset recreates Viewer/native/material/camera/controller on the SAME caller canvas and starts newcontext0; no unsupported automaticrestore claim. Unsupportedactual restore remains a failure. Ordinary flows/afterrestore/finalcleanup needGL/console0.

### Scoped actual acceptance (targets UNMEASURED)

- Original affected dependency builds as needed for actual public compiled graph; ordinary source Node numeric+browser and complete transitive publishConfig compiled consumer,0ownsrc in compiled/0dist in source. Actual typed/public interfaces, no oldproducer/property/refusal campaign repeated.
- One actual 0..240 public profile run pergraph, exact repeats/source↔compiled/Node↔browser numerical agreement. Independently compute all acceptedstep finite/pins/structural extension≤.1/envelope vertex penetration≤1e−6m, sampled triangle centroid/3edge midpoints against physicalsphere≤.002m. Preserve first failedstep/targets; source of clothgeometry and originalCAD remain unchanged. No continuous triangle contact/fabric certificate.
- Actual ChromiumWebGL2 framebuffer/screenshots at0/60/240, pair sameacceptedCPU/frameSHA/guide/camera/uploadedF32metreconversion/normals/indices. Verify drape changes pixels, bothsheetfaces visible, native andcloth use sharedLESSdepth, separate native/cloth controls explain occlusion; no frustum clipping of frozenbounds. Overlayguide is separately recorded, not counted as GLsphere evidence.
- Pause/OneStep/Reset/cap; stale/reordered/equalchanged/malformed frame refusal preservesCPU/display/pixels; caller/outputcopies. Actual late GPUallocation failure keeps acceptedactive/frame; reset clear-then-new failure exposesEMPTYdisplay/oldCPU truth and retryworks. Repeatedclear/reset/replacement/doubledispose/callerCanvasretained, nativegeometry/material/camera identity preserved.
- After numerical/control/pixel gates: one warm240-step playback, then3actual warm240-step/2ssimulation browser plays pergraph, BOTH-world combinedsolver p95≤8.33ms, simulated/actual playwallratio≥.90. Record Viewer submission separately and totalhostwork; no GPUcompletion/FPS assertion. Hash/reference/readPixels/test bufferreadback outside cost; normal twinwork/copies/instrumentation counters disclosed, no parallelcampaign. Record fullsamples/medians/spread/RAF/debt/submits/clockresolution and firstfailures.
- Buffer/program/VAO/texture/renderbuffer/shader counts+bytes before/after repeatedreset and finaldisposal, actualGL/console0/ownedbrowser+servercleanup. No broadmaterial/fluid/producerretesting beyond this onehost.
- Exact parent→cleanmeasuredsource→nativechild and actual soleIntegration adoption before closure; current integratedscreen/file/recovery stays merged; integrationvalidationpending until executed under674. No productpush/PR/pack/deploy/publish/release. Discoverable gallery registration, if needed, remains a later narrow Issue.


## Executed canonical result and scoped corrections

## Actual 3D cloth playback host — native GO

**Native complete; exact Integration adoption pending; Issue981 remains OPEN.** Public978/979/980 code was actually adopted; no solver/API assumption. [Pre-code6093857136](https://github.com/barocss/barocss/issues/981#issuecomment-6093857136), [camera visibility repair6094025980](https://github.com/barocss/barocss/issues/981#issuecomment-6094025980), [actual context lifecycle repair6094143693](https://github.com/barocss/barocss/issues/981#issuecomment-6094143693).

### Exact local delivery

Actual parent **ec20329ce0184530b1e955dc9d0296c890e0fc5e** → final native **20626afe402b21b255a5d91cbb67430c8b4b30fb**. Clean measured source **a8a4a61ffedd8bf7520cf218f7283738d82df0c7**, branch codex/physics-cloth-viewer-981, reused isolated checkout `/Users/user/.codex/worktrees/physics-demo-959/barocss`, clean.3293 NEW paths ONLY examples/physics-cloth-viewer/**, predominantly lossless raw/evidence for all first and canonical runs. App/controller/clock/frame/metrics/probes/server/driver/source/views exactly match a8; final child adds saved proof/README and independent saved-browser decoder. No package/solver/GPU/Viewer/root/lock/oldexample/gallery edit. Shared render/kiosk WIP and other natives preserved. SoleIntegration adopts exact aggregate once.

### Real product flow and boundaries

Public createClothWorld fixed17×17/289vertices/512triangles/twopins/1m sheet/XPBD8×2/spherecentre[0,.1,0]/R.3/offset.002/1/120/max240. Exact copied nine-field ViewerClothFrameV0, original METRES, Viewer conversion1000×.001. Two genuine synchronized worlds keep prior acceptedCPU/display when a shadow's Viewer submission fails. BOTH normal steps/copies/twincomparison are measured. Clear-then-new reset is non-atomic: after clear success/newframe failure, report EMPTYdisplay and retained oldCPU, pause/RetryReset. No hidden state setter/replay or false CPU/GPU rollback. Spare-after-submit failure guard remains source-only; accepted newCPU/display truth is explicit.

Actual authored qualified CAD reference panel source remains unchanged (mm/sourceversion0/3×3surface/signed-zero knots/model/face/packets/material). The panel is not collision geometry. Sphere is explicitly a projected SVG guide with NO depth; there is no invented native sphere identity, GLsphere mesh or nativecloth picking. ActualViewer source requires one visible qualifiedSurface/noCurves, and the host complies. Fixed front/underside cameras now frame all original geometry; depth inspection uses actual native-only/cloth-only/control cameras.

Play/Pause/OneStep/Reset use actualRAF elapsed debt/exactsubsteps,12/RAF/.1s bound/hard240cap. Hashes bind pausedcontext/generation/step and discard stale completions. Real contextloss pauses, releases oldViewerGPU whilelost and preserves acceptedCPU/source for reporting; after actualrestoration, explicitReset reconstructsViewer+native+CPU on SAME callercanvas. No automatic resume.

### Actual canonical own build/numeric/3D proof

Original required CAD/CAD-interop/GPU/Physics/Viewer build:library commands pass, no changed build rules. Actual Node22.22.0 source9/0dist and completecompiled0src/9dist public numeric runs pass all241states/two exact repeats. Actual Chrome155 browser source216/0dist/fullcompiled0src/176dist, all transitive publicpublishConfig maps, no sourcealias/customcondition/fallback. All Node/source/compiled/browser POSITION AND VELOCITY bits match for all241 host states.

Independent numeric replay:
- max structural extension **0.05174255069177636 ≤.10**
- envelope vertex penetration **1.1102230246251565e−16m ≤1e−6m**
- centroid/threeedge-midpoint physicalsphere penetration **0.0013840839157666096m ≤.002m**
- exactpins/finite/counts/cursor/repeat/reference agreement.

Actual WebGL2 0/60/240screens/pixels and867F32position/867F32normal/1536U16index readbacks qualify; original metre conversion and independent area-weighted normals match. BOTH faces visible; native/cloth controls plus actualLESS/depthwrite verify shareddepth. All16rawRGBAcasebuffers pergraph are source↔compiled byte-exact. Fixed native+allcloth bounds pass both front/underside frusta. Sphereguide projection is separate overlay evidence, not GLcollision proof. Actual front240/underside240/restoredreset0 screens visually inspected after finalstatus fix.

Actual UI Play/Pause/OneStep/cap/reset, stale/equalchanged/badcount/wrongtyped/extra refusal retains CPU/frame/pixels/resources. Caller-owned copiedDTO/world/frame semantics remain. Actual late fifth createBuffer failure retains prior activeCPU/display; second reset submission injection AFTER real clear ack exposes emptydisplay/oldCPU and retryworks. This is harness-triggered real GPU allocation failure, not claimed natural OOM. Repeatedreset counts+bytes stable. Real contextloss/restore and explicitReset draw pass; expectedCONTEXT_LOST code recorded separately. Ordinary/restored/finalGL0, consoleerrors/warnings0.

Final ALLbuffer/program/VAO/framebuffer/texture/renderbuffer/shader counts ANDbytes0, double disposal safe, callerCanvasretained; owned browsers/servers closed. Independent saved Node decoders replay rawLE/count/hash/signs/allmetrics; browser-replay.py imports no producer/GPU/Viewer and recomputes allsaved field/pixel hashes/timing/resource/healthyUI conditions. It does not infer execution from test existence.

### Real playback/cost — no hidden twin work

After all numeric/control/pixel gates: one warm240stepplay then3actual240step/2ssimulation browser plays in EACHgraph.720 samples pergraph,480 actualproducersteps pertrial; all original threshold gates pass.

| Graph | worst combinedBOTH-world solver p95 | worst Viewer submit p95 | minimum simulated/wall ratio |
|---|---:|---:|---:|
| source |2.5ms|5.5ms|0.9888262632284652|
| completecompiled |2.5ms|6.200000002980232ms|0.9894622272809325|

CPU target8.33ms; ratio target.90. Full solver/submit/host samples/RAF/debt/clock/counts saved. Normalresource counters remainon and their overhead is included/disclosed; getBufferSubData/hash/oracle/screenshots/IO outside timing. No GPU completion/FPS attribution.

### First failures and exact remaining work

Original camera floor clipping, verifier initial upload-clear/export/faultplacement/lost-extension lookup failures, real post-restore late-disposal INVALID_OPERATION warnings and first canonical staleasync error status screenshots all preserved. Camera correction and disposal-whilelost/status fix were scoped; no Physics/model/target changes. Final cleana8 run checks healthyrestored0status and no warnings. Earlier9bf canonical successes are kept, not relabelled as finalpassedUI.

Native realhostGO is not currentRoot/editor Save/Open/recovery or publication. Exact soleIntegration merge relation before scopedclosure; later current integrated checks recorded as **merged; integration validation pending** under674. Existing1064 is now scopedCLOSED after exactec adoption/retainednativeGO/currentaffectedbuild; actualcapsulehost1065 is separately ready to freeze/implement. Discovery1155/1156 stayPLANNED after their exact standalone evidence/code availability. Discoverable gallery registration, if required, needs its own narrow lease/Issue. No productpush/PR/pack/deploy/publish/release.

Evidence: examples/physics-cloth-viewer/evidence/canonical/receipt.json, pergraph Node/browser gzipreports/allrawfields/RGBA/screens/decoders/cost/resource/cleanup and retainedfirsts. Runnable source/compiled/server commands in README.
