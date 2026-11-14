## Product retirement decision — 2026-10-08

The owner confirmed Viewer pose ownership [#749](https://github.com/barocss/barocss/issues/749), followed by independent Motion retirement [#750](https://github.com/barocss/barocss/issues/750), and a separate own Physics package [#751](https://github.com/barocss/barocss/issues/751). [Viewer #749](https://github.com/barocss/barocss/issues/749#issuecomment-6057825790) now has actual integrated build and direct Surface/Curve browser proof at `ec424fbcabd35275f6a64377eb8b96d2fe9b587e`; Viewer owns its pose types/limits with no Motion import. #750 still requires its separately audited deletion/lock/merged consumer receipt. Motion has not been labelled removed. The API ledger below preserves historical working Motion capabilities and is not a continued product feature roadmap. Physics does not reuse clip playback as a dynamics engine. Existing source/evidence remains until the retirement receipt; no deletion or Physics completion is claimed by this manual update.

---

# Motion Manual

Current specification: 2026-10-08, reconciliation [#701](https://github.com/barocss/barocss/issues/701). Historical reports are preserved in [Motion Planning History](Motion-Planning-History-2026-10-08).

## Purpose and support stages

`@barocss/motion` is our own renderer-neutral, dependency-free animation library. A host supplies elapsed seconds, reads owned poses, and explicitly applies them to display objects. The library supports deterministic clip sampling, playback, marker timelines, blending, timing and range playback. It does not change authoritative CAD geometry.

The package is configured for public access with compiled ESM JavaScript and TypeScript declarations. Registry publication is not reported. A native implementation, local Integration adoption, consumer adoption and full validation are separate stages. Module authors select their own Issue order. Integration alone adopts product deltas and changes shared/root/lock files.

### Requirement and Issue map

The current map has eleven feature Issues with separate local Integration receipts. Viewer #719 additionally proves actual consumption of the #692 transition API. Format adapters remain bounded profiles; their native browser evidence and integrated file/API evidence are distinct. A closed Issue alone is not completion evidence; the receipt column supplies that evidence. #660 is the family goal, #674 is Integration, #670 is a Viewer consumer, and #701 is this documentation task.

| Requirement | Public capability | Issue | Latest recorded stage | Exact local Integration SHA / receipt |
| --- | --- | --- | --- | --- |
| MOT-01 | Clip validation, sampling and player | [#659](https://github.com/barocss/barocss/issues/659) | Prototype integrated | `91570332987d2f3926e8618d7244d8ea8299ec95` · [receipt](https://github.com/barocss/barocss/issues/659#issuecomment-6051543495) |
| MOT-02 | Clip asset codec | [#662](https://github.com/barocss/barocss/issues/662) | Prototype integrated | `fbbebda81f7632440aa9af1920876d8080ad8241` · [receipt](https://github.com/barocss/barocss/issues/662#issuecomment-6052301166) |
| MOT-03 | Marker timeline | [#668](https://github.com/barocss/barocss/issues/668) | Prototype integrated | `fa5b12eb4b1d96d3ae1852213b9907cda1c1b1ac` · [receipt](https://github.com/barocss/barocss/issues/668#issuecomment-6052392027) |
| MOT-04 | Pure two-clip blend | [#673](https://github.com/barocss/barocss/issues/673) | Prototype integrated | `4fc31194ade76df5d11af678b35adf68a30472f5` · [receipt](https://github.com/barocss/barocss/issues/673#issuecomment-6052992333) |
| MOT-05 | Marker sidecar codec | [#677](https://github.com/barocss/barocss/issues/677) | Prototype integrated | `553b64ec0a80a04047b8e21bfb6ba5e196f67bef` · [receipt](https://github.com/barocss/barocss/issues/677#issuecomment-6053857616) |
| MOT-06 | Cubic timing | [#681](https://github.com/barocss/barocss/issues/681) | Prototype integrated | `7e88a419853778eac68e5958672fdd1f32128f2b` · [receipt](https://github.com/barocss/barocss/issues/681#issuecomment-6054608554) |
| MOT-07 | Selected-range timeline | [#687](https://github.com/barocss/barocss/issues/687) | Prototype integrated | `2ef54895b44e4c3ae297ec10de01b67a9a7391ee` · [receipt](https://github.com/barocss/barocss/issues/687#issuecomment-6054783339) |
| MOT-08 | Caller-driven transition player | [#692](https://github.com/barocss/barocss/issues/692) | Prototype integrated; Viewer #719 adopted | `cbc9c61ab7aec8a21491b4f5b71f1bea9c7dfa65` · [Integration receipt](https://github.com/barocss/barocss/issues/692#issuecomment-6055596260) |
| MOT-09 | Bounded glTF TRS data import | [#718](https://github.com/barocss/barocss/issues/718) | Prototype integrated; Viewer adapter adoption unreported | `d286538db9ecdfc8a0e793aaa3bc5394de6b13d5` · [receipt](https://github.com/barocss/barocss/issues/718#issuecomment-6055936040) |
| MOT-10 | Bounded GLB animation container import | [#721](https://github.com/barocss/barocss/issues/721) | Prototype integrated; Viewer adapter adoption unreported | `617b1bf7035daa41d7da782edde45ee70f20bd06` · [receipt](https://github.com/barocss/barocss/issues/721#issuecomment-6055988053) |
| MOT-11 | Finite glTF CUBICSPLINE bake to clip0 | [#724](https://github.com/barocss/barocss/issues/724) | Prototype integrated; approximate between baked keys | `fbc72f22f4ddb536b8e3fb67c894360acae28227` · [receipt](https://github.com/barocss/barocss/issues/724#issuecomment-6056189158) |

## MOT-01: clip, sampler and player

Public APIs: `createMotionClip`, `sampleMotionClip`, `createMotionPlayer`.

```js
import { createMotionClip, sampleMotionClip, createMotionPlayer } from '@barocss/motion';

const clip = createMotionClip({
  version: 0,
  contextId: 'assembly-1',
  durationSeconds: 2,
  tracks: [{
    targetId: 'part-1', property: 'translation', interpolation: 'LINEAR',
    keys: [
      { timeSeconds: 0, value: [0, 0, 0] },
      { timeSeconds: 2, value: [20, 0, 0] }
    ]
  }]
});
sampleMotionClip(clip, 1).poses[0].translation; // [10, 0, 0] mm
const player = createMotionPlayer(clip, { mode: 'repeat' });
player.play();
player.advance(0.5); // The host supplies elapsed seconds.
player.pause();
player.seek(2); // Authored endpoint is inclusive.
player.dispose();
```

### Schema, identity and ownership

Clip version 0 contains `contextId`, `durationSeconds` and `tracks`. Each track contains `targetId`, `property`, `interpolation` and strictly increasing keys with `timeSeconds` and `value`.

Properties are translation, rotation and scale. Translation is part XYZ in millimetres; scale is positive and unitless; rotation is a unit quaternion in XYZW order. The host maps part XYZ to its CAD/display frame explicitly. A CAD source0 Y-up frame is not an implicit conversion rule in Motion.

Identity is the exact `(contextId, targetId)` pair. Labels and executable property paths are not identities. Clip admission copies data. Sampling and state results own their arrays. Motion does not own renderer objects, native CAD objects, caller timers or another caller's player.

### Admission limits

| Field | Bound |
| --- | --- |
| Targets / tracks | 64 targets; 192 tracks |
| Keys | 256 per track; 4096 total |
| Duration | At most 3600 seconds |
| Translation | Each component within ±10000 mm |
| Scale | Each component from 0.001 to 100 |
| Quaternion | Norm error at most `1e-9` |
| IDs | 1–128 ASCII characters; initial alphanumeric, then alphanumeric or `/._:-` |

Times must be finite and within duration. A clip and each track require data. Unknown fields, duplicate tracks, invalid IDs, getters, sparse arrays and foreign/malformed records are refused. A failed state-changing request retains accepted state.

### Sampling and playback

Translation and scale use STEP or LINEAR. Rotation uses STEP or shortest-path SLERP. Values hold before the first key and after the last key. Exact key endpoints preserve authored components and quaternion signs. Interior SLERP flips the right quaternion when the dot product is negative; near `1 - 1e-8` it uses normalized linear interpolation, otherwise sine weights and normalization. Equal orientations represented by `q` and `-q` retain their authored endpoint signs.

Player methods are `getState`, `play`, `pause`, `seek`, `advance`, `setMode`, `dispose`. It starts paused at zero. Seek admits inclusive endpoints. Clamp stops at duration; play at the clamp endpoint restarts at zero. A positive repeat advance wraps the exact seam to zero. A zero-duration clip stays at zero. Disposal is idempotent; subsequent operations are refused.

## MOT-02 and MOT-05: persistent clip and marker files

The codecs are pure string/data APIs. The host owns file I/O, downloads and asset storage.

| Contract | APIs | Envelope / bounds |
| --- | --- | --- |
| Clip asset | `serializeMotionClipFile`, `parseMotionClipFile` | `format: 'barocss-motion'`, version 0, `lengthUnit: 'mm'`, `coordinateSystem: 'part-xyz'`, clip v0; at most 1 MiB, depth 12, 131072 visited values, 16 fields per record |
| Marker sidecar | `serializeMotionMarkerFile(clip, markers)`, `parseMotionMarkerFile(text, clip)` | `format: 'barocss-motion-markers'`, version 0, `timeUnit: 'seconds'`, exact context/duration and markers; at most 262144 UTF-8 bytes, depth 12, 16384 tokens, 256 markers |

Both reject duplicate JSON members, including escaped equivalent names, unknown format/version/unit/frame/fields and unsafe data. Clip files retain IDs, order, signed zero and quaternion endpoint signs. Marker files retain marker order and signed zero. A sidecar must match the validated clip's context, duration and target admission; numeric positive and negative zero durations compare equal. Playback state and renderer resources are not serialized.

The marker codec reports `MotionMarkerFileError`: `INVALID_INPUT`, `FILE_LIMIT`, `INVALID_JSON`, `UNSUPPORTED_FORMAT`, `INCOMPATIBLE_CLIP`, `INVALID_MARKER`. Clip codec errors use `MotionFileError`; its Issue contract remains the reference for the exact code/path schema. A host must refuse an unsupported version rather than assume migration support.

## MOT-03 and MOT-07: markers and selected ranges

`createMotionTimeline(clip, { version: 0, markers, mode })` returns an owned caller-driven timeline. A marker has `contextId`, unique `id`, `timeSeconds`, optional `label` and optional `targetId`. It must belong to the clip's context and target set. At most 256 markers are admitted; a label has 1–256 UTF-8 bytes under the declared control-character policy. Equal-time markers retain input order.

The timeline exposes state and crossing events through its methods; it starts paused and uses caller seconds. Seek emits no events. Positive advance reports crossed markers with iteration and original marker index. At a repeat seam, end events precede the next iteration's start events. A single advance admits at most 16 wraps and 256 events; overflow is refused before clocks or events change. See [#668](https://github.com/barocss/barocss/issues/668) for start-marker and zero-duration admission details.

`createMotionRangeTimeline(clip, { range: [start, end], markers, mode })` uses original absolute clip seconds. A nonzero-duration range requires `start < end`; a zero-duration clip admits only `[0, 0]`. Outside-range markers stay in source data but do not emit. Clamp stops at range end and play restarts at range start. Repeat orders end before start. Full-range behavior matches the original timeline. Neither API changes clip/marker files or adds a timer.

Timeline errors include `INVALID_INPUT`, `DUPLICATE_MARKER`, `UNKNOWN_TARGET`, `LIMIT_EXCEEDED`, `DISPOSED`. Range-specific admission and errors are defined by [#687](https://github.com/barocss/barocss/issues/687).

## MOT-04: blending

`sampleMotionBlend(fromClip, fromTimeSeconds, toClip, toTimeSeconds, weight)` samples two clips at independent times. Both must have the same context and exact target/property set. Destination track order may differ; the result uses source target order.

Weight is finite within `[0, 1]`. Endpoints equal the exact source/destination samples; interior translation and scale interpolate componentwise, and rotation uses the core SLERP. Weight negative zero becomes positive zero; input time negative zero is preserved. Output contains context, both times, weight and copied poses. No playback clock, marker event or CAD mutation occurs. `MotionBlendError` codes are `INVALID_INPUT`, `INCOMPATIBLE_CLIPS`, `UNSAFE_RESULT`.

## MOT-06: cubic timing

`evaluateMotionTiming(progress, { kind: 'cubic-bezier', x1, y1, x2, y2 })` admits finite progress and controls within `[0, 1]`. Own monotone-X bisection uses at most 64 steps and reports the computed residual and iterations. Residual above `1e-9` is refused; this bound is not a global numerical certification.

`sampleMotionClipWithTiming(clip, inputTimeSeconds, timing)` distinguishes the input clock/progress from the sampled clock/progress and returns owned poses. Endpoints remain exact; zero duration stays zero. It does not warp player marker events, change files, provide per-track curves or admit overshoot. Refusal uses `INVALID_INPUT` or `UNSAFE_RESULT` under the timing contract.

## MOT-08: transition prototype

Native commit `0b3358819cb09ff469d4a3a5d6f9609096e4e116` on immutable parent `3a0e1dfcd5910648d343155291d088bf3ab46291` was adopted at Integration merge `cbc9c61ab7aec8a21491b4f5b71f1bea9c7dfa65`. Do not assume consumer adoption from that receipt. [Frozen public contract](https://github.com/barocss/barocss/issues/692#issuecomment-6054942239).

```js
// Requires a checkout with the #692 API.
const transition = createMotionTransitionPlayer(clipA, { mode: 'clamp' });
transition.transitionTo(clipB, {
  destinationTimeSeconds: 0,
  fadeDurationSeconds: 2
});
transition.play();
transition.advance(1); // Source/destination clocks and fade progress are explicit.
transition.dispose();
```

Both clips use the existing version 0 admission and exact context/target/property compatibility. Destination time is required and in range. Fade duration is 0–3600 seconds. Optional cubic timing eases only unitless fade progress. Zero duration adopts immediately. One fade may be active; another transition or seek during a fade is refused with `TRANSITION_ACTIVE` and retains both clocks and poses.

State separates `phase` (`idle`, `fading`, `adopted`), playing/mode/context, source and destination times, fade elapsed/duration/progress, eased weight and owned poses. While playing, advance moves both clip clocks and fade elapsed by caller delta. Clamp endpoints hold without stopping a pending fade. Repeat wraps nonzero clip durations. Paused or zero-delta calls hold state. On completion, destination becomes source, destination time becomes null and progress/weight are exactly one. Clamp stops if the adopted clip is at its end.

`MotionTransitionError` codes: `INVALID_INPUT`, `INCOMPATIBLE_CLIPS`, `TRANSITION_ACTIVE`, `UNSAFE_RESULT`, `DISPOSED`. Compute and validate before state replacement. Disposal is idempotent. The API does not blend marker events, create an animation graph or own a caller player.

## Actual verification and consumer boundaries

These are reported Issue receipts. This documentation task did not rerun product builds or browser campaigns.

- #659: affected build/API probes and a two-object browser flow passed. Initial Node 18 build failure and Node 22 recovery remain recorded.
- #662: affected builds and an actual 1111-byte producer/cold compiled file flow passed. Current Open/wrong-context retention was observed. Earlier full download proof was preserved.
- #668: affected builds/file probes and a short current browser marker/end flow passed. Native seam/overflow/getter evidence was preserved.
- #673, #677, #681 and #687: current affected build and compiled real-file flows passed at the recorded Integration SHAs. Their browser evidence is native evidence; current Integration browser flows were not rerun. Earlier build/UI assumption failures and corrections remain in their receipts.
- #692: native build and compiled two-real-file transition probe passed. A short headed browser showed midpoint clocks/weight `[2, 1, 0.5]`, adoption at 2 seconds, and incompatible-context refusal retaining the frame. Integration build and the same compiled real-file flow passed at `cbc9c61ab7aec8a21491b4f5b71f1bea9c7dfa65` ([receipt](https://github.com/barocss/barocss/issues/692#issuecomment-6055596260)); ten expected refusals retained state. That integrated flow did not repeat the native browser run. Actual Viewer transition consumption is separately recorded under #719.

Viewer consumer [#670](https://github.com/barocss/barocss/issues/670#issuecomment-6055053446) is separately integrated at `504630a645128338a360634aa94eed2516cee1f2` with GPU backend `37c37a1c3df3ea813d491522f254d2c15f38316f`. Its affected build and actual headed 0/2/4-second pose flow passed. Invalid quaternion input retained state/pixels. Native measurements remained based on authored geometry while display poses changed. This establishes that bounded Viewer flow, not adoption of every Motion API or assembly/physics measurement.

## MOT-09 and MOT-10: format adapters

- [#718: bounded glTF TRS animation import](https://github.com/barocss/barocss/issues/718#issuecomment-6055760660) is native implemented at `27b0871bef7a69665f4a34876cc7b0b2cade3d69` on immutable #692 parent `0b3358819cb09ff469d4a3a5d6f9609096e4e116`. Its public `importMotionGltfAnimation(gltf, buffers, options)` reads parsed glTF 2.0 plus caller-owned buffers into an owned clip. Explicit node-to-target IDs and frame policy are required; translation converts metres to millimetres once. STEP/LINEAR TRS is the bounded profile; rotation uses the existing sampler's SLERP and a declared adapter normalization policy. CUBICSPLINE, skinning, morph weights, sparse/strided accessors, broad scene loading and implicit hierarchy composition are unsupported by this import profile. The affected build passed after a recorded TS18046 repair. The actual AnimatedTriangle compiled file flow and headed 0.5-second rotation/CUBICSPLINE refusal passed with unchanged accepted pose and zero console errors/warnings. The integrated affected build and compiled real-file flow also passed at `d286538db9ecdfc8a0e793aaa3bc5394de6b13d5` ([receipt](https://github.com/barocss/barocss/issues/718#issuecomment-6055936040)); that Integration flow did not repeat the native browser. Viewer adapter adoption is unreported. Its Issue owns the full admission/error/verification contract.
- [#721: bounded GLB animation import](https://github.com/barocss/barocss/issues/721#issuecomment-6055929457) adds `importMotionGlbAnimation(bytes, options)` on native `7572948f8fabfa4c171c56c1ad1dcba9882ab885`, exact #718 parent. A caller supplies `Uint8Array` bytes and the same `MotionGltfOptions`: selected `animationIndex`, exact `contextId`, `nodeTargets` mapping each selected node once to a target, and `frame: 'gltf-y-up-as-part-xyz'`. It admits GLB v2 with one aligned JSON chunk first, one BIN chunk second, one embedded buffer without URI and 0–3 zero BIN padding bytes. Well-formed unknown later chunks are ignored. JSON is limited to 64 KiB, BIN payload to 1 MiB and the whole file to 1114144 bytes. Strict UTF-8 decoding and normal `JSON.parse` are used; duplicate JSON member detection and full glTF schema validation are not claimed. The selected-animation profile and `MotionGltfError` codes come from #718. It returns an owned clip without fetch, file I/O or caller-byte mutation.

  Native affected build passed on the first attempt. The real BoxAnimated compiled flow and headed browser observed different rotation/translation end times, endpoint hold and unchanged bytes. A bad header was refused while the accepted end pose stayed visible; console errors/warnings were zero. This establishes animation-data/container import, not mesh/image/skin/scene loading, a GLB writer, streaming or Viewer adoption. The integrated affected build and actual GLB file flow passed at `617b1bf7035daa41d7da782edde45ee70f20bd06` ([receipt](https://github.com/barocss/barocss/issues/721#issuecomment-6055988053)); the native browser was not repeated by Integration.

## MOT-11: finite cubic-channel conversion

`bakeMotionGltfAnimation(gltf, buffers, options)` accepts the #718 selected-animation data profile plus node-local translation/rotation/scale CUBICSPLINE. `MotionGltfBakeOptions` adds required integer `subdivisionsPerInterval` from 1 to 16 to the existing selected animation/context/node-target/frame fields. Original import APIs retain their CUBICSPLINE refusal.

Each cubic channel requires 2–256 increasing finite timestamps and exactly three float32 VEC3/VEC4 output records per timestamp, in in-tangent/value/out-tangent order. The own cubic polynomial scales tangents by interval seconds. Translation converts metres to mm once after evaluation; interpolated quaternions normalize, with unsafe/zero/nonfinite norm refused. Original key times are retained; generated times must remain representable and strictly increasing. Baked translation/scale use v0 LINEAR, rotation v0 SLERP. Source buffers remain owned by the caller.

At most 256 output keys per track and 4096 overall are admitted, with existing clip0/value/duration and #718 binary/channel limits. Overflow refuses rather than truncating. Existing `MotionGltfError` codes report malformed accessors, unsupported profile, limits, unsafe values and options. Uniform error or exact cubic motion between generated keys is not guaranteed; the caller chooses sample density. This is not a native tangent-bearing clip, GLB cubic convenience API, skin/hierarchy/scene import or Viewer adapter adoption.

Native `7e99761232cbd177a6caf7ab02146d927f187f1e` on exact #721 parent was integrated at `fbc72f22f4ddb536b8e3fb67c894360acae28227`. The affected build and real InterpolationTest file flow passed: five original keys became 17 SLERP keys; old import refused, source bytes stayed, and a two-channel witness observed 750 mm translation/1.625 scale at 0.5 seconds. Native headed rotation/refusal evidence is preserved; the integrated flow was a Node file/API check ([receipt](https://github.com/barocss/barocss/issues/724#issuecomment-6056189158)).

## Actual Viewer transition consumer

[Viewer #719](https://github.com/barocss/barocss/issues/719#issuecomment-6056084740) is integrated at `ce44dd6bd83dbf3bd18b84f9b16e0a8af5180020`. Its affected Viewer build and actual own-GPU Chromium flow passed: source/destination clocks 2/1 seconds and midpoint weight 0.5, destination adoption at weight 1, active-fade and incompatible-context refusals, unchanged native source and native Surface distance `70.009127` mm, and zero console errors/warnings. The host owns the player and explicit clock; Viewer consumes poses through existing APIs. This proves the transition example, not adoption of all format adapters or a new Viewer timer/interpolation engine. #688 Curve picking remains separate.

## Remaining scope and acceptance policy

Current prototypes do not establish skinning, morph animation, IK, multilayer graphs, physical simulation, general glTF animation support, native CAD regeneration or certified assembly motion. These are roadmap capabilities under [#660](https://github.com/barocss/barocss/issues/660). A concrete implementation or validation task needs an Issue with owner, API limits, actual dependencies and an observable flow before code. Reuse a matching Issue before creating another.

#692 has the named #719 consumer checkpoint; format-adapter and future consumer support still require their own evidence. Professional numerical, resource, hardware and performance validation remains deferred. Affected build plus a short actual consumer flow is the prototype checkpoint; broad unit/readers/packed/archive/parity/check/workspace/Review campaigns are not implied. No npm, product push, deployment or release authorization follows from this manual.
