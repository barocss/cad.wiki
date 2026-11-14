# Motion planning history — 2026-10-08

This page preserves the previous Motion Manual verbatim. Its status statements describe different historical checkpoints. They are not the current contract or an execution order. Use [Motion Manual](Motion-Manual) for current contracts and Issue receipts.

Archive source: Wiki commit `79a01f49a27a203de50bb654fba8f6e774ccdb46`. Reconciliation: [#701](https://github.com/barocss/barocss/issues/701).

---

# Timing/range native reports and transition candidate

[#681](https://github.com/barocss/barocss/issues/681#issuecomment-6054489090) reports native03aa1df58bf50d1eadffa1d3c4208e2953c6d5a3; [687](https://github.com/barocss/barocss/issues/687#issuecomment-6054673213) reports native3a0e1dfcd5910648d343155291d088bf3ab46291 onthatcleanhead. Build/realfile/shortheaded reference results are native receipts, not automatically currentintegrated or Vieweradopted. The687TS repair/fullrange-clamp correction remains recorded. Timing separates inputclock/sampledtime; range usesoriginalabsolute seconds with declared marker/endpoint rules, no hiddenclock/nativeCADmutation.

[Candidate692transitionplayer](https://github.com/barocss/barocss/issues/692) addressescaller-ownedfadeclocks aroundexisting673blend. Motion selects/refines itsownwork; noPlannerorder or approvalgate. Eventgraph/skinning/multilayer/renderer/nativegeometry support isnot implied by timing/blending.

---

# Blend #673 now locally integrated

Exact merged checkpoint `4fc31194ade76df5d11af678b35adf68a30472f5` ([actual receipt](https://github.com/barocss/barocss/issues/673#issuecomment-6052992333)). Current affected build and two-real-file compiled probe passed. Known midpoint: Part A [-5,25,0], Part B [37.5,15,0] mm. `sampleMotionBlend` now exists in local compiled JS/types. Native browser proof was retained, not rerun on this head; Viewer #670 adoption remains separate. The prior planned wording below is historical.

---

# Latest timeline checkpoint and next blend — #668 / #673

Timeline #668 is locally integrated at `fa5b12eb4b1d96d3ae1852213b9907cda1c1b1ac`, task `3ada3b4bccd61f44dcf2adc6f702d214d5e3f03b`, parent `fbbebda81f7632440aa9af1920876d8080ad8241`. Four actual affected build/compiled-file probe exit files are 0. The current short browser showed ordered midpoint markers, the end marker and clamp stop. Original seam/overflow/zero/getter evidence stays preserved; full parent campaigns were not rerun.

[Blend #673](https://github.com/barocss/barocss/issues/673) is assigned, not implemented. `sampleMotionBlend` is a pure two-clip primitive with independent source/destination times, exact context and target/property compatibility, source target order, exact endpoint values and core-consistent interior quaternion interpolation. It owns its result and has no player/clock/events/renderer/CAD side effects. A host explicitly adapts two-time blend results to its display clock. Viewer #670 consumption remains a separate dependency. Registry publication and professional animation quality are unclaimed.

---

# Motion Manual

## Accepted Motion662 clip codec checkpoint

Reconciled candidateea3a1c60 was applied once (originalc374not duplicated), task578d9d5d1105dbf4215062211d94b0ba7d37ecb3 integratedfbbebda81f7632440aa9af1920876d8080ad8241. Four actual task/merge build and real1111byteproducer→separatecompiledcoldreader exits0; shortcurrentfilebrowserOpen known2spose/wrongcontext retention/onecanvas/console0. Original fullSave/download/target/PlayPause proof preserved, notreplayed asabroadcampaign. Frame/units/IDs/−0/qsign retained. Native668 timeline parent nowready;668ownintegration stillpending. This supersedes pending662status below; no npm/professionalclaim.

## Ready native marker timeline668 (integration pending)

Original30e8df5ce3d1f327613833f71a138b76cd0d1e44 oncodec662c3742ece implements the own additive timelinewrapper. Compiledreal.baromotion probe/build andactualisolated52139 browser passed exactorderedmidpoint/end/repeatseams/two-seamadvance/atomicloop-eventoverflow/getter/zero-marker/zero-duration rules; neutralposes/kernel/nativeCAD unchanged. [Nativecompletion](https://github.com/barocss/barocss/issues/668#issuecomment-6052059833). GPUadoption after662, not yetregistry/professionalproof.

## Product and status

@barocss/motion is an independent public, dependency-free library under [660](https://github.com/barocss/barocss/issues/660). Its own algorithms validate/copy clips, sample owned TRS poses and advance playback from caller-supplied seconds. It does not mutate CAD source or renderer objects.

Original659 native checkpoint: db0b803a70ecbd050d78b71723a465d87fa581e3, actual build/API/isolated3D browser at52119, [completion](https://github.com/barocss/barocss/issues/659#issuecomment-6050954357). Prototype integration is verified at91570332987d2f3926e8618d7244d8ea8299ec95, task7b52f87eae2071a2a23b912e6235745154237332. Four affected task/merge build/API exits0 and actual isolated two-object browser midpoint/clamp/repeat/pause observations passed. [Integrated completion](https://github.com/barocss/barocss/issues/659#issuecomment-6051543495). Native662 codec child c3742ece80ed33cb7019f3ca5d37ce5d69cfeb59 is [implemented with file/browser proof](https://github.com/barocss/barocss/issues/662#issuecomment-6051196820); its own GPU integration remains pending;659 parent is now integrated. Public configuration is not npm publication or professional validation.

## v0 usage

~~~js
import {createMotionClip, sampleMotionClip, createMotionPlayer} from '@barocss/motion';
const clip = createMotionClip({
  version: 0, contextId: 'assembly-1', durationSeconds: 2,
  tracks: [{targetId: 'part-1', property: 'translation', interpolation: 'LINEAR',
    keys: [{timeSeconds: 0, value: [0,0,0]}, {timeSeconds: 2, value: [20,0,0]}]}]
});
sampleMotionClip(clip, 1).poses[0].translation; // [10,0,0] mm
const player = createMotionPlayer(clip, {mode: 'repeat'});
player.play();
player.advance(0.5); // host supplies elapsed seconds
player.pause();
player.seek(2);      // inclusive authored endpoint
player.dispose();
~~~

The original clip/sampler/player namespace is now available in the integrated public workspace at91570332. The new662 codec remains a native child until its own integration. Use actual compiled dist/index.js/declarations; the host explicitly owns mapping to its renderer.

Targets are exact(contextId,targetId), not labels/evaluated property paths. Translation is part XYZ/mm, scale positive/dimensionless, rotation unitXYZW. No implicit CAD up axis, coordinate conversion, native CAD edit, renderer reference or hidden clock. Results own their arrays and data.

## Limits and interpolation

64 targets,192 tracks,256 keys/track,4096total keys,3600sec. Translation±10000mm, scale.001..100, quaternion norm error<=1e-9. IDs1..128ASCII starting alphanumeric, then alphanumeric/._:-. Strict increasing finite key seconds within duration, at leastone key/track andone track/clip. Unknown/duplicate/malformed/getter/sparse/foreign/extra data rejects before state replacement.

Translation/scale STEP or LINEAR; rotation STEP or shortest-path SLERP. Beforefirst/afterlast hold authored value. Exactkey endpoints copy authored components/sign. InteriorSLERP negates the right quaternion when dot<0, uses normalized lerp above1−1e−8, otherwise sine-weight interpolation and normalization. q and−q encode the same orientation; authored endpoint sign remains.

Player starts paused at0. Inclusive seek bothmodes; clamp reachesduration/pauses, playatclampend restarts0; positiveadvance repeat wrapsduration→0; zero durationrepeat stays0. Invalidrequest preservesprevious state, dispose idempotent thenfurthercalls throw. No timescale/blending/skinning/morph/IK/physics/CADregeneration yet.

## Clip asset codec662

Additive serializeMotionClipFile andparseMotionClipFile use a strict envelope:
{format:barocss-motion,version:0,lengthUnit:mm,coordinateSystem:part-xyz,clip:v0}
Both are pure data/string APIs, notnetwork/file-I/O engines. Existingclipadmission remainsauthoritative; encodeafteradoption avoids callergetters/toJSON. Text/output<=1MiB, depth 12/visited values 131072/record fields 16, existingclipbounds. DuplicateJSONmembers includingescapedequivalentnames, unknown unit/frame/version/extra/trailing/nonfinite andunsafe data reject. Native authored numbers/order/IDs/−0/quaternionendpointsign preserved.

Native662 actual compiledproducer→1111byte.baromotion→separatecoldreader passed at0/2/4s. ActualisolatedChrome52129 SaveBlob download was compared equal, supportedactualFileOpen recoveredIDs/−0/midpointframe; wrong context/unknown target hostrefusals preservedtime2, Play/Pause observed, console0. This proves thatreference consumer, notallhost adapters. Prior52119 preserved. Integration/currenthost remainspending.

## Actual proof and roadmap

659first build failed beforecompilation onNode 18.10belowpnpmminimum; same affectedflow withNode 22.22passed. APIprobe passed, actual 2 objects midpoint/endpoints/pause/seek/clampstop/repeatwrap observed; nofinalconsoleerror. Seecommittedexamples/motion-scene/evidence/observation.md.

Priorities under662: 659 is integrated; integrate662 once; thenrealconsumer contracts for marker/event crossing, clipcomposition/blend/transition andglTFkeyframe adapters; professional numerical/version/resource/performancecorpus later. Neutral algorithms andGPU/Loader/CAD adapters remainseparate. Broadunits/readers/packed/archive/parity/check/full guards/whole workspace/Review deferred; no commercial/globalprecision/hardware/otherSDKcompatibilityclaim.
