# Viewer v0 contract and issue map

Status checked 2026-10-08 against local Viewer Integration merge `73e94266789ffe940946f8827d67455c87104ccb` and [spec issue #697](https://github.com/barocss/barocss/issues/697). “Locally integrated” means the code is in the Integration checkout. It does not mean full validation or npm publication.

## User task and supported input

A caller loads one original source0 BaroCAD Model, displays its admitted Surfaces in one canvas, moves the camera, selects an approximate visible Surface hit, requests exact native parameter-point evaluations for a straight distance, and optionally applies a caller-sampled Motion frame to display poses. The caller can still inspect a copied original native Model and source. The example is a public SDK consumer, not the contract.

Current `loadNative(source,{sourceVersion:0,countU,countV})` accepts source text up to 65,536 characters, a 2..17 sampling grid per axis and at most 64 native Model objects. Current display admission is 1..4 Surfaces, at most 4,096 display vertices and 24,576 indices. `setPackets` accepts the same 1..4 Surface display limit but has no native Model for measurement. Original source0 Surface PreviewPacket XYZ is authored right-handed Y-up in mm. `mmToSceneUnit` is explicit and applied once. Native U/V and Curve t are original domain parameters, not normalized display coordinates. No inferred axis rotation, topology, Curve boundary or certified CAD dimension is supplied.

## Current public Viewer API

| Area | Accepted contract |
| --- | --- |
| Scene | `createViewer(canvas,{mmToSceneUnit,background})`, `loadNative`, `setPackets`, `fit`, `setView`, `orbit`, `pan`, `zoom`, `resize`, `readPixels`, `dispose`. Caller owns the canvas. Viewer releases only its GPU resources and listeners. |
| Selection | `pick(xCss,yCss)` returns a qualified `{modelId,surfaceId}`, triangle index, scene hit and `parameterUV`, with `approximate:true` and ambiguity flag. It is display-triangle association, not a native Surface intersection. `select(ref|null)` selects an admitted Surface. |
| Motion | `applyMotionFrame(frame,bindings,{basis:'part-xyz-matches-rhyup'})` accepts a caller-sampled frame and exact `(contextId,targetId)` bindings to qualified Surface refs. `resetMotion()` restores identity display poses. The Viewer has no playback clock; CAD source and original packets are unchanged. Transformed fit/picking use accepted poses. |
| Native distance | `measureNativeSurfacePoints`, `measureNativeCurvePoints`, `measureNativeSurfaceCurvePoints` evaluate original CAD XYZ/mm and return copied point data and finite straight Euclidean distance. Surface/Surface lacks a `metric` field; Curve/Curve uses `straight-chord`; Surface/Curve uses `straight-line`. All report `space:'native-authored'` and `certification:'not-certified'`. They retain three separate last-result state fields for compatibility. |
| Tagged native distance | `measureNativePoints(first,second)` takes tagged Surface or Curve parameter records in either order. It returns copied tagged native points and `metric:'straight-line'`. All three older methods remain compatible and update the latest `nativeMeasurement` field. A generic call changes only that latest field. |
| State | `getState()` returns independent copied status, camera, admitted packets, qualified Surface IDs, selected ref, native result, Motion state and `measurement`, `curveMeasurement`, `surfaceCurveMeasurement`, `nativeMeasurement`. Accepted results are never exposed as mutable internal objects. |

All native distance inputs must be exact plain data with qualified IDs, correct object kind, finite parameters and original inclusive domains in the same accepted Model. They work on native Surfaces/Curves whether or not a Curve is displayed. They are straight point distances: no Curve arc length, Surface geodesic, assembly/display distance or certified measurement.

Before replacing a scene, Viewer validates native input, packets, GPU data and initial camera; successful `loadNative` or `setPackets` clears selection, Motion and all measurement fields. Invalid or stale requests preserve the last accepted source, camera, pose, selection, measurements and pixels where a context exists. Dispose is idempotent; later operations refuse.

## Latest measurement and planned display

[#700](https://github.com/barocss/barocss/issues/700) is locally integrated. It added the tagged `ViewerNativePointInput` Surface-or-Curve union, `measureNativePoints(first,second)`, and copied latest `getState().nativeMeasurement` with `metric:'straight-line'`, `space:'native-authored'`, `certification:'not-certified'`. All three pair-specific methods and fields stay compatible. The caller owns history. Future geometry kinds do not add another pair-specific method or state field. [Exact DTO and refusal contract](https://github.com/barocss/barocss/issues/697#issuecomment-6055297433).

[#688](https://github.com/barocss/barocss/issues/688) contains the frozen Viewer mixed DTO and acceptance flow. It adds an optional `curveDisplay:{chordToleranceMM,maxSegments,maxDepth}` to `loadNative`, preserves the existing three-field call, and adds `pickGeometry({xCss,yCss},{curveTolerancePx?})` with tagged Surface/Curve results. The Curve result separates accepted display segment/approximate parameter from a fresh native point. `getState().curves` lists qualified displayed Curve IDs. GPU #679 has a [local Integration receipt](https://github.com/barocss/barocss/issues/679#issuecomment-6056147980) at `ef8348de98eacf5264f8911cc3e8701d2fd1dc4c`. Viewer #688 now has a [clean native author commit and actual WebGL receipt](https://github.com/barocss/barocss/issues/688#issuecomment-6056421570) at `6226ba0e988cfd2b46fd96cdebdee943132f377c`; local Integration remains pending. Curve line samples, screen hits and Motion poses are derived display data; original source/parameters remain authoritative. See #688 for clipping, depth, ambiguity, rejection and browser acceptance rules.

## Issue and evidence ledger

| Viewer issue | Stage at this checkpoint | Evidence |
| --- | --- | --- |
| [#665](https://github.com/barocss/barocss/issues/665) multi-Surface scene | Closed; author `6deb7875838eef8d36d27e81276b3be08c5e23e2`; locally integrated `2e8fd726424b5d5cd5a39ba1859cb6d5d1858769` | [Completion receipt](https://github.com/barocss/barocss/issues/665#issuecomment-6052096324) |
| [#670](https://github.com/barocss/barocss/issues/670) Motion display poses | Closed; author `eeeadd772b1c0605dcc5e9418eddf659f6c3023f`; locally integrated `504630a645128338a360634aa94eed2516cee1f2` | [Integration receipt](https://github.com/barocss/barocss/issues/670#issuecomment-6055053446) |
| [#683](https://github.com/barocss/barocss/issues/683) Surface points | Closed; author `9e52dd4ac5f266bb165a3b163958f879f8c9256b`; locally integrated `ebaefe952b437d3091e4f6f7ffc0aa1dd85cc272` | [Integration receipt](https://github.com/barocss/barocss/issues/683#issuecomment-6054588327) |
| [#689](https://github.com/barocss/barocss/issues/689) Curve points | Closed; author `51d71637bc56306d6fc12d3dec1a60f7883a34de`; locally integrated `f2a379bd51acdbaefadb532e61a14237e2a87896` | [Integration receipt](https://github.com/barocss/barocss/issues/689#issuecomment-6055249042) |
| [#695](https://github.com/barocss/barocss/issues/695) Surface/Curve points | Closed; author `f53ad6236b719c11be185d009bde379b38f8fb2e`; locally integrated `2bff871e4efc9ce014cc1f248a86fe8d712f26fb` | [Integration receipt](https://github.com/barocss/barocss/issues/695#issuecomment-6055289820) |
| [#688](https://github.com/barocss/barocss/issues/688) mixed Curve display/pick | Open; author `6226ba0e988cfd2b46fd96cdebdee943132f377c` and headed WebGL proof passed; Integration pending | [Author receipt](https://github.com/barocss/barocss/issues/688#issuecomment-6056421570) |
| [#697](https://github.com/barocss/barocss/issues/697) spec reconciliation | Closed; this Wiki contract and linked status updates fulfill its documentation scope | [Closure receipt](https://github.com/barocss/barocss/issues/697#issuecomment-6055470295) |
| [#700](https://github.com/barocss/barocss/issues/700) typed distance | Closed; author `6249c558d95bd02a795ad5d396dd0f543e6c200b`; locally integrated `73e94266789ffe940946f8827d67455c87104ccb` | [Integration receipt](https://github.com/barocss/barocss/issues/700#issuecomment-6055749526) |
| [#719](https://github.com/barocss/barocss/issues/719) Motion transition consumer | Closed; author `29b0eb99c39a9371a2aa408399891458e18e52e9`; locally integrated `ce44dd6bd83dbf3bd18b84f9b16e0a8af5180020` with browser proof | [Integration receipt](https://github.com/barocss/barocss/issues/719#issuecomment-6056084740) |

The six original Viewer feature Issues are five closed and one open (#688). #697, #700 and #719 are closed. Duplicate #698 is closed. Cross-module #659 Motion, #661 CAD sampling, #666/#675 Loader, #692 Motion transition and GPU #679 are closed. Native author evidence, local integration, fully validated consumers and npm publication are distinct stages. No full quality or release claim follows from this ledger.
