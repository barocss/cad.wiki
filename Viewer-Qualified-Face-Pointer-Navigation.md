# Viewer qualified Face pointer navigation — #1318

BEFORE CODE exactfreeze [6097893348](https://github.com/barocss/barocss/issues/1318#issuecomment-6097893348). Childimmutable1312e49aa736.

# #1318 exact BEFORE CODE contract — qualified Face pointer camera navigation

FROZEN FOR IMPLEMENTATION after1312qualifiedhandoff6097865193. Immutableparent e49aa736fd1a502402f57cc3ac19542b41c9bcb5. Ownchild codex/issue-1318-qualified-face-pointer-navigation at /Users/user/.codex/worktrees/viewer-object-tree-935/barocss. ONLYfourexamplepaths NEW pointer-navigation.js core; additive app.js/index.html host; README.md root. No SDK/provider/root/config/manifests/fixtures/oldqueryhelper edits/new math/API/publication. Existingpublic844attachPointerControls+getState/setView/orbit/pan/zoom/read-onlyhostrender sufficient; Source-default/fullactualpublishConfigdist clients unchanged. Ownerimplementation-first/no integratedUIwait.

## Exact local controller

NEW export createQualifiedFacePointerNavigation(viewer,canvas,{onViewChange,onError}) internalhost composition, suppliedoptions plainown exacttwo callbackfunctions only; no dynamic user JSON/cache/document authority. Return {setEnabled(boolean),sync(),snapshot(),dispose()}; no Viewerdispose/source edits. Explicitboolean only. Snapshot copied {enabled,attached,disposed,status}. Startsdisabled; dispose idempotent, subsequent sync/snapshot safe detached/setEnabled afterDispose refuses. No timer/RAF/globalhandlers/newobserver/private renderer reflection.

Actualadapter attached ONLYenabled && currentstatusready && qualifiedFaceScene present. Public attachPointerControls({onError}) ONLYSDKsupportedoption; no unsupportedonChange. Freeze accepted non-cameraScope as JSON copiedscene withoutcamera (allassets Source/Face/counts/colors/scale/translate/order included), canvasbackingwidth-height + currentCSSrect x/y/width/height. ANYacceptednoncameraScope change endsoldgesture/disposesadapter/rebinds ifstillready; camera-onlychanges preserveadapter/activegesture. Captured latestcamera copiedfrompublicgetState. Sync fromhostrender/sharedCSSobserver/afteracceptedload-view-clear-mode/loss/dispose, and BEFOREpointerdown/move/up/cancel/lostcapture/wheel through localcapture-phase guards detects directobservableSDK changes beforeoldadaptercanmove. Wrongmode/loss-unavailable/noScene detaches. Failedcandidate withidenticalacceptedScene/camera/status keepsbinding/context. No unseenidenticalSDKreload/historygeneration claim.

Use publicadapter's nativeevent math unchanged: primary left pointer/id capture only; drag orbit angularcaps2pi/pi scaledcurrentCSSbounds; Shiftpan 2distance*tan(FOV/2)/CSSheight existing1000caps; wheel0/1/2 deltaMode maps16line/currentheightpage then exp(-pixels*.001) factor.1..10; drag>3CSSpx SDKclickcapture suppression. No quaternion/scale/nativeparameter inference/newnumericalclamp. Controller listenerorder: localguard capture phase; SDKadapterlisteners; local accepted-motion observer bubblephase registeredAFTERadapter. On pointermove/up/wheel compareactualacceptedpubliccamera, assignlatestcopy BEFOREcallback, invoke onViewChange ONLYactualcamera changed. Host callback performs existingread-only render/epoch-invalidations/reprojection/status; no nativequery/sample replay. onError observesactualstate, sync currentbinding, invokeshosterrorrender once; oldCPU retainedready versusunavailabletruthfully. No pixelrollback claim afterfailedrecovery.

Caller touch-action oldvalue+priority saved whenenabled; set none ONLYattached, restoreprior ondetach/OFF/Dispose. DoesnotdisposeViewer. For a canceled active drag (OFF/scope/loss) retain a local ONEfollowingclick suppression if >3CSSmovement occurred; localcaptureclick listener uses preventDefault+stopImmediatePropagation then clears, next freshpointerdown clears canceled flag. This cleanup guard tracks ownpointerstart/id/movementONLY forcancel click suppression; publicadapterownsactualcamera/normaldrag suppression. Do not suppress initialOFF actualclicks. Removelocalguards-observers onDispose, releaseoldpubliccapture viaadapterdispose BEFOREViewerDispose. No screenshot/nativehit/selectionexactness certificate.

## Exact host UI, refresh and hooks

Opt-in #navigate-face-view checkbox Navigate view initiallyOFF; #face-navigation-help nativeprimarydrag orbit/Shiftdragpan/wheelzoom/no multitouch-inertia. CanvasFocusable optional only tabIndex0 if needed; touchaction remains callerowned/restored. Existingcamera-buttons/Frame/clickinspect stillwork.

Createcontrolleronce forcurrentViewer/canvas, onViewChange ()=>render()+currentreadableviewstatus; onError display actualerror thenrender; avoidrefresh recursion withlatestcamera assignedbeforecallback. Sync in existingrender afterscope checks, existingCSSobserver callback, load/loss-status/Clear/mode and DisposecontrollerBEFOREViewerDispose. No secondobserver/poll. Enablecheckboxstate preference canpersist acceptedloads/Clear; disabledwhen!readyFace whileCPUmanual/tree actionsretain. Hook setFaceNavigationEnabled(bool) callscontroller+checkbox/sync (explicitundefined/nullrefuse), syncFaceNavigation(),faceNavigationSnapshot(), copiedstate; controllerexporthook forprivateactual. No privateadapterexposure.

Acceptedmotion clears ephemeralscreenFaceInspect/nativeSample viaexistingobservablecamera-scope checks. Pinnedmanual8/treepoint-length-area-curveSurfacecurvature/treeTangentNormalpairs/picked4 retain onlytheircurrentfullSourceFaceauthority and labelsreproject. CurrenttreeDOMfocus-expandedgroups-filter-params-selection stayconnected oncamera changes. No Source edits/geometrymotion/selectionhighlight/GPUallassetsfilter/capacitybypass. Genuineclickwithnodrag still sharedONEpublicsample/click (FaceInspectmayseparatepick) ifoptinmodes enabled. Drag>3 doesNOTadoptanypicked/sample/Faceinspection. Failedload/camera keepsacceptedstate; canceledoldgesturecannotactonreplacement/Clear/Dispose. Currentloss/unavailable rendersdetachcontrols/labelsGPUhide/CPUquerieskeep, no stickyrestorationnavigationresume.

## FIRST meaningful actual acceptance

FIRSTNode22core-hostsyntax/diff/sourcecompiledclientbundles0/publicnames-originalconfigs/INITIALclients-audits-original9/providersentry-typesfingerprints/no newpackagebuild. Source216/0 andallpublishcompiled0/177 expected actualaudit, notassumption. Buildpublicadapteralreadyavailable baseline notRoot1217/currentRootconsumerproof.

Actual source and compiled original2/6Face contexts. Realmouse primarydragOrbit actualcamera ANDpixelschange; Shiftphysicaldrag eye-target deltas agree/purepan distance unchanged; realwheel zoomactualdistance changes. Independentcheckedpubliccamera comparison atcapturedprestate/deltas, nativeSource-all5Model-frameauthority same. Manual8/treepoint+nonemptyarea-curvature/treeTangentNormalpairs/picked4 nativeJSONretain (initializeknownexistingpublicAPIs solelyforindependence). Labelsreproject, DOMfocusconnected. Nativeapproxscreen ephemeralclears. WithNativeSample/Chord/PointAngle/NormalAngle/FaceInspect optins active, realdrag>3 counts0newpublicsample-andpick/actioncalls; realclickwithoutdrag count1sharedsample (separateFacepick permitted). InitialOFFdrag unchangedcamera; ON enables; OFFmidcapture/repeateddispose cleanup accepted source/CSSresize canceledgesture notreplacement; CSSobserver extraGPUdraw0.

Meaningful refusals explicitnull/undefinedenable, badcontrolleroptionscallback/extra/getter0wherevalidated, wrongmode-Clear/loss/Dispose; actualfailedcamera finitebounds/nativecamera cap preservesCPU-pixels-resources and errorstatus; persistent2blit original+recoveryfault structuredunavailable/oldCPUretain/controllerdetach/noPixelRollback. Source+compiled realLoss callerRestoreCPUretain/allGPUlabels hide/newnavrefusesdisabled/CPUqueriesavailable/Dispose7zero normal1contextGL0actualCLI0/allownbrowsers-serversclosed/firstfailurespreserved-onlyremainingrepairs. Do notreplay all844primitiveadapterprovider numericalcampaign orclaimeverytouch/keyboard/multitouch/inertia/nativeprecision/FPSGPUtime/globalaccuracy/editorSaveOpen-history/release/1080fix. Testsource/nativeprovider claims separatefromactualphysical input.

Root+3boundedtransienthelpers coreNEWfile/hostappHTML/privateactualdrivers; rootREADME-finalbuild-browser-evidence-GH-Wiki-commit. Nativeimmutablequalifiedhandoffoncebefore nextcard. Existinghumanparallelcapacity/cadence/model/sharedownership unchanged.


## Preparation history

# Viewer qualified Face pointer navigation — #1318

[Issue1318](https://github.com/barocss/barocss/issues/1318) PLANNED/contractpreparation; no exactcontroller-input-events-lifetime-pathsfreeze/code/navigationproof yet.

# Viewer qualified Face pointer navigation — next after1312

PLANNED / CONTRACT PREPARATION READY. Selected after immutable1312 handoff6097865193 nativee49aa736fd1a502402f57cc3ac19542b41c9bcb5. Actual529UI02 directcamera interaction gap: currentFacehost Turn/Pan/Framebuttons versus original primitive adapter844. ReusepublicattachPointerControls; no newSDK/provider/math/selection contract. FreshfocusedallstatequalifiedFace-pointer/navigation titles none; provider844 alreadyimplemented, this consumer context differs. Exactcontroller-lifetime/event-order-copies-DOMcontrols-paths-beforecodefreeze still required; no code/navigationproof yet. Independentchildfromimmutablee49aa736; root+3transienthelpers; no currentRootUIwaitgate; authorretainednotpublication.

# Viewer next after #1312 — readiness decision and bounded direct navigation candidate

READ-ONLY PREPARATION, NOT FROZEN. Root selects after qualified #1312 immutable native handoff. No Issue/Wiki/product code/build/browser/numerical or integration claim. Current author files retained; only this private draft written.

## Recommendation

A useful ready gap is DIRECT CANVAS CAMERA NAVIGATION in the qualified Face inspection host: drag orbit, Shift-drag pan and wheel zoom while current qualified inspection/native reports remain coherent. The host presently has only fixed Turn/Pan buttons and Original view/Frame; it never calls existing public attachPointerControls and has no wheel listener. This completes an observable part of CAD #529 UI-02 (orbit/pan/zoom) in the real original Face inspector. It is not another manual-versus-tree calculation wrapper, new solver, selection abstraction or provider API.

Suggested title: `example(viewer): navigate qualified Face inspection with pointer camera controls`.

Prefer reuse of an existing matching owned card if found at creation. Fresh all-state searches `"qualified" "navigation" in:title`, `"Face" "controls" in:title`, `"qualified Face" "pointer" in:title`, `"Face" "navigation" in:title`, `"viewer" "zoom" in:title`, `"qualified" "pointer" in:title`, `"Face" "orbit" in:title`, `"qualified Face" "pointer controls"` returned no exact card. `"viewer" "camera" in:title` returned CLOSED #844 bounded pointer adapter and related #869/#962; #844 is the ALREADY IMPLEMENTED provider/primitive-host contract, not missing math/input API. A new Issue would be only this qualified Face consumer/state-coherence composition, not reimplementation/reopening of #844. Bounded searches do not certify global absence.

## Existing tracked requirements considered first

- #529 is an OPEN backlog EPIC, not an executable blanket assignment. Its UI-02 explicitly requires orbit/pan/zoom/frame and UI-04 requires multi-selection/filter; frame and tree filter subsets are already present.
- OPEN #1020 Escape DOM handle cancellation, #987 document fit-set, #1087 section inspection and older native Face #1080 are pre-existing native/adoption follow-up scopes, not unimplemented tree feature gaps. Reuse their actual handoff/acceptance work through the owning lane rather than authoring duplicate deltas here. Root current verification status remains separate.
- Simulation #1001/#1005/#1041 and real host cards retain their own producer/profile/target gates; this audit did not verify new providers and cannot declare them ready. #1310 documentation and #1048 Render Editor are other ownership/workflow scopes.
- MULTI-SELECTION IS NOT READY as a four-path UI-only claim. Current Wiki `Viewer-Module-Plan` explicitly requires a public GPU/Viewer highlight-set and qualified selection DTO/limits/ambiguity/visibility contract; host-only arrays are not multiple displayed selections. Current Face mode selectGeometry refuses and has no highlight-set API. Do not call a tree checkbox array full UI-04, use native document fit-set as Face display selection, mutate original scenes to hide unselected assets or make nominal additive cards. Tree captures already represent their specific native measurement pairs; do not relabel them global selection.

Local Wiki snapshot `/Users/user/.barocss-ai/v3/evidence-viewer-spec-audit/wiki` HEAD e8fb5b36988cb6dae637ccdb4760ef0c0ca22252. Focused Viewer qualified-Face pointer/navigation page text found no matching consumer. Existing Viewer-v0-Contract pointer #844 section records adopted primitive proof/limitations. Current snapshot/native receipts are not new executed Face navigation proof.

## Current public APIs and source-backed readiness

`packages/barocss-viewer/src/index.ts` and current dist declaration expose `attachPointerControls(options?:ViewerPointerControlOptions):ViewerPointerControls`, exact options `{onError?}`, disposer `{dispose():void}`. It binds only the Viewer's own canvas; it does not own Viewer/canvas/CSS/clock and NEVER calls primitive pick/selection. Primary left drag orbits; Shift mode fixed at down pans; wheel deltaMode normalizes and zooms. One pointer capture; up/cancel/lost capture/disposer ends. Drag>3 CSS pixels suppresses following synthetic canvas click in CAPTURE phase; under-threshold click still reaches host. Existing FaceInspect and native-sample workflows must remain reachable by actual click without drag.

The adapter already calls public orbit/pan/zoom/setView. Face-aware setView prepares a real qualified Face scene and updates the public renderer before adopting camera; it does not edit original source/native Models. Its onError observes refused candidates; no new renderer or numerical transform. Source/public declaration availability is confirmed; no new target run in this preparation. CLOSED #844 actual original primitive proof is inherited provider evidence, not this host's acceptance.

Current qualified Face host camera buttons already cause existing screen-scope invalidation and pinned-report reprojection. Full source tree cache excludes camera/backing/CSS, preserving tree DOM/focus for camera-only refresh. Eight native manual panels, tree point/length/area/Curve+Surface curvature, tree tangent/normal captures and picked four have independent retained native scope; FaceInspect/nativeSample are view-ephemeral. Direct pointer controls need to invoke the SAME host read-only refresh after accepted camera motion so rows/ephemeral screen reports never lag current pixels.

No public onChange option exists. Do NOT invent/pass unsupported callback fields. A new LOCAL example controller can attach the existing adapter, then canvas pointermove/up/wheel listeners ordered AFTER it, compare copied accepted camera/CPU mode to the last accepted snapshot, and call host render/refresh ONLY after a real accepted camera change. Failed input/candidate leaves accepted camera/report context unchanged and displays current onError. No RAF polling/global handlers/private renderer inspection/API monkeypatch in product. Public getState is copied and can observe accepted state; do not claim an unseen transactional callback boundary/history certificate.

## Bounded FOUR owned paths and proposed product contract to freeze

1. NEW `examples/viewer-qualified-face-scene/pointer-navigation.js` local lifecycle/controller wrapper over PUBLIC attachPointerControls only.
2. Additive existing app.js host binding/source-view scope refresh/error/status/Dispose.
3. Additive existing index.html control/instructions/focusable canvas/touch-action ownership only while enabled.
4. Existing README.md exact scope and actual gate ledger.

No SDK/provider/root/config/manifest/fixtures/old native query helper edits. Suggested opt-in `#navigate-face-view` checkbox `Navigate view` initially OFF to preserve current click inspectors. Short Help: primary drag orbit, Shift-drag pan, wheel zoom; click-inspection stays separate, no multitouch/inertia/native source edits. Keep existing view/Frame buttons. Root decides exact IDs/names/default/state/proof hooks before code; no implementation is authorized by this draft.

Controller preference can persist across accepted reload/Clear but actual adapter attaches ONLY current ready Face mode. Lost/unavailable/no Scene/Dispose detaches and releases capture, controls disabled while CPU inspectors remain permitted. Accepted source/fullFace replacement or backing/CSS geometry change ends active old gesture via adapter disposer/rebind; failed source candidate retains old adapter/capture/context. Camera-only accepted updates must NOT detach mid-drag. Root must freeze identity/backing/CSS-versus-camera scope and event ordering exactly before code. Idempotent OFF/disposal removes all local listeners/public adapter, restores prior caller touch-action value, never disposes Viewer. Existing shared observer can notify geometry updates; no second clock/canvas/global handlers.

Post-accepted-motion refresh invalidates ephemeral Face inspection/native screen sample; it keeps native pinned manual/tree/picked captures and reprojects labels through current accepted view. New direct motion does not call native pair queries except existing readonly refresh semantics, change tree filters/parameters/current selection or source/hierarchy/membership. Drag synthetic click MUST NOT capture picked chord/angle/normal or create native sample; actual still click in enabled inspector may do so exactly once under current existing dispatch. Source/count/order changes retain each native report under its current original-content rules, not new global reset.

Error and lifecycle status must be readable. On adapter error, observe actual current state: ready retained candidate vs unavailable/loss. Do not promise pixel rollback after failed recovery. onError callback can read state/render once and stop controls according to status, no renderer repair. Host disposal detaches controller BEFORE Viewer.Dispose to avoid late gesture calls. Node references/native reports/current accepted poses remain unchanged by navigation; no geometry motion or primitive selection API called.

## Action/math/profile boundaries

Reuse #844 formulas unchanged: orbit 2pi*dx/CSSwidth and pi*dy/CSSheight with per-event accepted caps; Shift-pan current distance*FOV/CSSheight scale; normalized wheel zoom existing exp/caps. Root must audit actual implementation constants in freeze, not duplicate formulas in controller. No own quaternion/math/new scale normalization/screen-UV inference. Camera alters scene presentation; native mm/U-V/t and normal/tangent directions remain original. Single primary pointer/left button, supported deltaModes0/1/2; multitouch/inertia/keyboard map excluded. Do not attach #916 Escape selection adapter to Face mode where selection is unsupported.

## First meaningful actual proof criteria — unrun here

- Original2/6 complete source-owned Face scene, source+ALL transitive publishConfig compiled clients/INITIAL hashes/original nine fixtures/unchanged provider fingerprints. Existing public-name exports only; no new provider build merely for an example wrapper.
- Actual physical drag camera+pixels changed with independent public camera comparison; Shift drag changes eye+target consistently; wheel actual distance/clip update. Original source/full Face/all five Models/frame draw qualification unchanged. Native pinned current results/captures retain exact math; labels move, tree DOM focus/expanded groups stay connected. No native pose/material/GPU selection changes.
- Actual drag>3px with FaceInspect/native sample/picked modes enabled DOES NOT dispatch capture; click without drag still performs expected current-screen read query. Count public calls through TEST-only instrumentation; no private renderer reflection/product sampling branch.
- Meaningful retained controls: initial checkboxOFF unchanged camera/clicks, ON permits physical gestures, OFF mid-capture stops subsequent movement, repeated dispose idempotent, primary/nonprimary/second pointer/cancel/lost capture scope. Native public adapter behaviour inherited, test only this new composition/lifecycle risk rather than replay every old #844 numerical campaign.
- Accepted camera motion clears ephemeral screen scope and source-row marks; stored native reports and both captured tree pairs stay valid. Failed actual camera candidate reports error/retains accepted contexts; separate unavailable original+recovery failure detaches controls while CPU inspection is still enabled. No generic pixel rollback claim.
- Accepted source replacement/Clear/mode/CSS resize/Dispose prevents old gesture acting on replacement; failed load preserves accepted frame/reports/navigation state. Resize observer read-only refresh causes no extra GPU draw; currentCSS movement uses adapter current bounds after rebind. Callback cannot query disposed host.
- Source+compiled actual context loss: controls detach, all projection labels hide, CPU data/report retained; public loss-sticky Face navigation is not resumed on same broken Viewer. Caller recreation/reload stage needs explicit supported sequence, no context bypass. Normal1context GL0/sevenresources0/console0, actual first failures preserved, no unchanged broad old campaign replay/FPS/GPUtime/global cert/editor save/history/deploy/release.

## Readiness/stage decision

Direct Face navigation is API-ready and observable, pending ROOT selection/exact before-code freeze. Multi-selection/highlight is NOT API-ready under the current canonical Wiki requirement. If root considers #844 consumer already sufficient and does not want this Face host interaction result, do not create a nominal Issue: record no selected ready candidate and audit a different real ready user flow. No requirement/approval/task reply/remote messages sent by this child; this draft is for root selection only.

Prepared UTC 2026-10-10T13:10:28.267640+00:00
