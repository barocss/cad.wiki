# Module contracts — specification revision 1

Parent: [Product specification](3D-Library-Specification), [#699](https://github.com/barocss/barocss/issues/699). Source snapshot `19ccd0748e48f461fa6414c28c0c6dbc8b135111`, 2026-10-08. This page states actual current public boundaries and explicitly planned extensions. Exact Issue receipts remain the evidence for each stage.

## GPU

**Scenario:** render admitted native Surface packets with independent display poses; retain original packets while moving the camera and refusing unsafe candidates.

Current entry points include `compileGpu`, `mountScene`, `mountMesh`, `mountMeshViewport` and `mountMeshScene`. The own scene front end parses source to ranged AST, semantic scene data/IR and generated WebGL2 shaders. Its admitted primitive/source profiles are specified in [GPU language](GPU-Manual-Scene-Language) and [compiler pipeline](GPU-Compiler-Pipeline); raw arbitrary GPU programs are not an implied API.

`MeshSceneEntry = {packet,color,transform?}`. Complete pose is `{translationMm,rotationXYZW,scale}`. Common options carry `mmToSceneUnit`, scene-unit `translate`, RGB `background` and optional camera. Absent transform uses the previous complete mesh lowering path. Pose formula:

```text
p_scene = commonTranslate + mmToSceneUnit * (translationMm + R * (scale * p_nativeMm))
n_scene = normalize(R * (n_native / scale))
```

Current pose profile: finite translation ±10000 mm; scale [0.001,100]; quaternion XYZW components [-1,1], unit norm tolerance 1e-9, normalized only for computation. Packet0 allows at most 4096 vertices / 7938 triangles and preserves native UV/IDs/winding. Mesh scenes admit 1..4 distinct packets. Final Float32 positions are within ±1000 scene units. Frame limit is4096 per axis and4194304 pixels.

Valid: an actual original packet with opaque `color:[0.2,0.6,0.9]`, identity quaternion and `scale:[1,2,1]`. Invalid: zero/negative scale, nonunit quaternion, unknown/accessor fields, collapsed Float32 triangles or an unsafe second entry. Validate the complete candidate before adopting it; old entries/options/bounds/pixels remain on refusal. `entries/options/bounds` are owned copies. Dispose only created GPU resources; context loss requires an explicit new mount.

[#679](https://github.com/barocss/barocss/issues/679) defines planned/current-author `mountPrimitiveScene` with discriminated `surface` and genuine native `curve` sample entries, explicit matching basis, one shared depth buffer and width1-device-pixel unlit lines. Its author build is not a completed browser/consumer checkpoint. [#717](https://github.com/barocss/barocss/issues/717) specifies configurable mesh lighting; current ambient/directional lighting is fixed. No configurable shadows/PBR/WebGPU support is inferred.

Acceptance: actual native packet -> public compiled GPU -> uploaded positions/normals/indices and visible frame; independent pose/bounds/depth observation, invalid-candidate retention and zero owned resources after disposal. [#670](https://github.com/barocss/barocss/issues/670), [#665](https://github.com/barocss/barocss/issues/665), [GPU manual](GPU-Manual).

## CAD

**Scenario:** compile own source, inspect/edit native coefficients or run a declared geometry/topology operation, then export or hand the result to a consumer without replacing source authority with a mesh.

`compileCadModel(source,{sourceVersion:0|1|2})` returns the actual success Model/IR or structured ranged diagnostics. Model0 uses mm and contains Curve/Surface records. Curve degree/knots/controlPoints/weights and Surface U/V grid/degrees/knots/weights retain original parameter domains. [Native profiles](CAD-Native-Model-Spec) distinguish broad core admission from narrower operation profiles.

Example actual source0 input:

```css
@model curve_part {
  version:0; length-unit:mm;
  @curve #profile {
    type:nurbs; degree:2; knots:[-2,-2,-2,7,7,7];
    control-points:[[0,0,0],[30,20,5],[60,0,0]];
    weights:[1,1.5,1];
  }
}
```

Native point/tangent queries use original parameters. Pole/weight edits, knot insertion, splits/regions and reversals are separately versioned/familied APIs; their supported limits and refusal rules must not be pooled into one unlimited kernel claim. Invalid: decreasing knots, nonfinite coefficients, nonpositive weights, stale/foreign qualified references or an operation beyond its actual capacity. Successful edits return copied owned native/source data. Rejection leaves caller inputs/prior accepted results intact. CPU data use caller ownership/GC; native data do not own renderer disposal.

The document/reference/migration/export product gaps are [#712](https://github.com/barocss/barocss/issues/712), [#713](https://github.com/barocss/barocss/issues/713), [#714](https://github.com/barocss/barocss/issues/714), [#715](https://github.com/barocss/barocss/issues/715). Wider Curve refinement/reversal does not alter old16-pole adaptive readers; #696 must define the new sampler/consumer version.

Acceptance: actual own source -> native operation -> saved source/native file -> independently reopened compiled API result; compare original IDs/domains/coefficients and requested changes, native derivative/uncertainty refusals and invalid input. General solidity/G1/G2/manufacturing accuracy requires separately defined evidence. [CAD manual](CAD-Manual).

## Loader / native interop

**Scenario:** load an actual native source0 model into neutral results or an explicitly chosen renderer target, preserving exact source/model identity and qualifying derived display buffers.

`parseBaroCadSource(source,{sourceVersion:0,countU,countV,unitsPerMillimeter,curveDisplay?})` returns owned `{source,model,diagnostics,surfaces,curves,unrenderedCurveIds}`. Neutral URL loading uses the actual bounded/abortable transport. Default Curve IDs remain unrendered; `curveDisplay` explicitly enables native16-pole adaptive samples with original parameters. Existing target entries are optional, not transitive requirements of neutral imports.

Valid: source0 with a real admitted Surface, grid 2..17 per axis and `unitsPerMillimeter:0.001`. Invalid: unsupported source version, duplicate/foreign records, unsafe native sample/target setup, explicit abort or a format/version the adapter does not support. Original mm/authored XYZ is scaled once. Native UV is not normalized texture UV; target buffers and GLB are derived. Dispose only objects/materials/resources allocated by the adapter, not caller Engine/Scene/camera.

| ID | API and input → output | Current stage and issue |
|---|---|---|
| LDR-01 | `./native` `parseBaroCadSource(text, options)` and `loadBaroCadSource(url, options, transport?)` → original source, native Model, Surface packets/meshes, Curve previews or unrendered Curve IDs. Source version 0 only. | Prototype integrated [#658](https://github.com/barocss/barocss/issues/658), [#666](https://github.com/barocss/barocss/issues/666), [#675](https://github.com/barocss/barocss/issues/675). |
| LDR-02 | `./three` `BaroCADLoader.parse/load/loadAsync/loadAbortable` → actual Three Group/Mesh and optional Line objects alongside LDR-01 data. | Prototype integrated [#658](https://github.com/barocss/barocss/issues/658), [#666](https://github.com/barocss/barocss/issues/666), [#671](https://github.com/barocss/barocss/issues/671). |
| LDR-03 | `./babylon` `BaroCADBabylonLoader.parse/loadAsync/loadAbortable` → actual Babylon meshes and optional Curve lines alongside LDR-01 data. Caller configures a right-handed Scene. | Prototype integrated [#663](https://github.com/barocss/barocss/issues/663), [#666](https://github.com/barocss/barocss/issues/666), [#671](https://github.com/barocss/barocss/issues/671). |
| LDR-04 | `baroCadSourceToGLB` and display encoders → bounded display GLB with Surface triangles and opt-in Curve line strips. A Three `GLTFLoader` may read this display asset; it does not read native `@model` text or restore editable NURBS. | Prototype integrated [#656](https://github.com/barocss/barocss/issues/656), [#685](https://github.com/barocss/barocss/issues/685); [integration receipt](https://github.com/barocss/barocss/issues/685#issuecomment-6054800267). |
| LDR-05 | Qualified Curve hit association retains original Curve context separate from display segment IDs. | Prototype integrated [#682](https://github.com/barocss/barocss/issues/682); [integration receipt](https://github.com/barocss/barocss/issues/682#issuecomment-6054768012). |
| LDR-06 | `./pixi3d` native source0 Surface adapter, pinned to Pixi3D 2.5.0/PixiJS 7.2.4. It returns original Model/IDs, an owned `Container3D` root, `{surfaceId, mesh}` bindings and idempotent disposal. Curves remain unrendered; `curveDisplay` refuses. | Prototype integrated at `d57ba971d322fb55ab0422f8710427a24face915`, [#690 Integration browser/build receipt](https://github.com/barocss/barocss/issues/690#issuecomment-6055871836). No PixiJS v8 or npm publication claim. |
| LDR-07 | `./model-set` `loadBaroCadModelSet` reads 1–4 separate source0 HTTP(S) assets into qualified `{aliasId, url, result}` entries without renaming native Models or creating renderer objects. Version 0 manifest has explicit URL and parse options per entry, bounded byte progress, cancellation and atomic refusal. | Prototype integrated at `9cc96b1da9f8eedc42599a40df9000e8cfa53611`, [#693 Integration HTTP/browser receipt](https://github.com/barocss/barocss/issues/693#issuecomment-6055919608). No renderer projection or assembly placement/constraint claim. |
| LDR-08 | `./model-set` `prepareBaroCadModelSetDisplay(set)` copies up to four total Surface PreviewPackets into unique alias-qualified display IDs with exact alias/model/Surface/URL bindings. Caller-owned placement does not change native source. | Prototype integrated at `b80d33eee5a01dd7ac48daed69bc1bd22e6fbaaa`, [#722 Integration WebGL2 receipt](https://github.com/barocss/barocss/issues/722#issuecomment-6056026637). No Viewer native-measurement or assembly claim. |
| LDR-09 | Existing `./three` loader consumes separate source0 Models generated by public CAD Surface region and U-axis reversal operations, retaining their original IDs/domains/source and caller-owned display placement. | Native/example `bb82be37`, [#694 local Loader Integration `c9727015`](https://github.com/barocss/barocss/issues/694#issuecomment-6057395164); [#680 GPU consumer](https://github.com/barocss/barocss/issues/680#issuecomment-6057367836) separately integrated. |
| LDR-10 | Explicit wide Curve display option `curveDisplay.version:1` in neutral and Three loaders consumes #696 sample DTO v1; legacy v0 remains 16-pole. Three Line parameters and display scale are derived from original source0. | Prototype integrated at `9f610f47ffefc3d34b59c0f9ccf41c38b90d3908`, [#728 Integration compiled receipt](https://github.com/barocss/barocss/issues/728#issuecomment-6056546163). Babylon target is LDR-11; GPU #725 is separate. |
| LDR-11 | Babylon `LinesMesh` consumer of LDR-10's same explicit v1 neutral sample, with source0/Curve ID/parameter metadata, right-handed caller Scene, one-time mm scale, approximate hit and owned disposal. | Locally integrated at `26dece0c`, [#733 merged-head receipt](https://github.com/barocss/barocss/issues/733#issuecomment-6056808282), with separate [headed WebGL2 native proof](https://github.com/barocss/barocss/issues/733#issuecomment-6056633499). GPU/Pixi remain separate. |
| LDR-12 | Explicit v1 Curve display GLB `LINE_STRIP` export with original ID/parameter/interval metadata and optional untrusted exact source text; old v0 GLB remains byte-identical. Standard Three `GLTFLoader` reads derived display data. | Locally integrated at `224cddaa`, [#735 merged-head receipt](https://github.com/barocss/barocss/issues/735#issuecomment-6056947827), with separate [native headed WebGL2 proof](https://github.com/barocss/barocss/issues/735#issuecomment-6056864436). No editable NURBS recovery. |
| LDR-13 | Optional `./document` neutral parser/URL reader for CAD #712 direct-geometry document1. It returns copied authored document, exact embedded source0 assets, compiled native Models and asset-qualified body bindings. Separate 2 MiB file transport; no renderer projection. | Native `217e1fd2`, [#740 compiled file/HTTP receipt](https://github.com/barocss/barocss/issues/740#issuecomment-6057255406); [local Integration](https://github.com/barocss/barocss/issues/740#issuecomment-6057416656) complete. Source0 Loader remains a separate API. |
| LDR-14 | Additive `./model-set` primitive display projection: qualified binding IDs for copied Surface packets and unchanged full native Curve v0/v1 samples across 1–4 total objects. Original IDs/records stay authoritative. | Native `a2207027`, [#743 source/HTTP/Three receipt](https://github.com/barocss/barocss/issues/743#issuecomment-6057784625); [local Integration `1eba3805`](https://github.com/barocss/barocss/issues/743#issuecomment-6057856173) complete. [GPU #746 qualified scene v2](https://github.com/barocss/barocss/issues/746#issuecomment-6057673245) is separately integrated. The #722 Surface projection remains. |
| LDR-15 | Neutral native-ID projection for GPU #746 v2: copied Surface packet or full Curve sample, original geometry ID, injectively GPU-safe caller alias as model ref (`-` → `.`), #743 provenance, no GPU dependency or chosen appearance. | Native `3a377010`, [#755 source/HTTP/own-GPU receipt](https://github.com/barocss/barocss/issues/755#issuecomment-6058104524); [local Integration `46c4817a`](https://github.com/barocss/barocss/issues/755#issuecomment-6058240420) complete. #743's display-renamed Surface packet is not direct GPU v2 input. |
| LDR-16 | Neutral document1 selected-body projection for GPU v2: validated #740 result, 1–4 original-ID Curve/Surface entries, document/asset/body/revision/frame bindings and distinct asset-derived display refs. The host asserts the matching right-handed Y-up basis; document authored XYZ alone is not a Y-up certificate. | Native `ef94adad`, [#761 actual file/HTTP/WebGL2 receipt](https://github.com/barocss/barocss/issues/761#issuecomment-6058503593); [local Integration `d6d91477`](https://github.com/barocss/barocss/issues/761#issuecomment-6058648445) complete. No CAD assembly or npm publication claim. |
| LDR-17 | Optional Three document display: compose LDR-16 selected body bindings with existing source0 Three Mesh/Line results, 1–4 visible bodies, original asset/body/native IDs, caller basis/scale/pose and adapter-owned disposal. | Native `2bdc426e`, [#778 file/HTTP/Three WebGL2 receipt](https://github.com/barocss/barocss/issues/778#issuecomment-6058774975); [local Integration `c11f15f8`](https://github.com/barocss/barocss/issues/778#issuecomment-6058861884) complete. |
| LDR-18 | Optional Babylon document display: LDR-16 selected body bindings plus existing source0 Babylon Mesh/LinesMesh results, 1–4 enabled bodies, caller right-handed Scene/basis/scale/pose and owned disposal. | Native `0695bf00`, [#784 native proof](https://github.com/barocss/barocss/issues/784#issuecomment-6059015292), [local Integration `1a5e39ba` proof](https://github.com/barocss/barocss/issues/784#issuecomment-6059080374) complete. No npm publication claim. |
| LDR-19 | Optional selected-document display GLB: source-backed LDR-16 refs, 1–4 derived Surface TRIANGLES/Curve LINE_STRIP nodes, owned bytes and explicit source-to-node/loss report under 1 MiB. No embedded native source or implied exact NURBS recovery. | Native `ff2ab2eb`, [#786 file/HTTP/GLTFLoader/WebGL2 proof](https://github.com/barocss/barocss/issues/786), bounded by [CAD #715 CAN-07](https://github.com/barocss/barocss/issues/715). Local Integration `e56a9354` complete; [#786 merged-head receipt](https://github.com/barocss/barocss/issues/786#issuecomment-6060535410). |
| LDR-20 | Optional Pixi3D document Surface consumer: LDR-16 selected original-ID Surface refs plus pinned #690 Mesh3D source0 results, per-asset display nodes and owned disposal. Selected Curves and curveDisplay refuse. | Native `a427c7e3`, [#788 file/HTTP/Pixi WebGL2 proof](https://github.com/barocss/barocss/issues/788). Local Integration `29fc06f1` complete after #786; [#788 merged-head receipt](https://github.com/barocss/barocss/issues/788#issuecomment-6060557738); no PixiJS v8/Curve claim. |
| LDR-21 | Public CAD Curve reversal, interval extraction and wide refinement results pass through existing neutral source0/sample-v1 and Three Line display paths. Native reports and source IDs stay authoritative; display vertices are sampled copies. | Native `69316097`, [#792 actual saved-file/API/Three WebGL2 receipt](https://github.com/barocss/barocss/issues/792#issuecomment-6060591923). Local Integration pending; no other target or npm claim. |
| LDR-22 | Existing Babylon v1 `LinesMesh` loader reads the three actual #792 operation output sources in one caller right-handed Scene, with original operation source/results and sampled display data kept distinct. | Native `b959ef74`, [#795 actual NullEngine/HTTP/Babylon WebGL2 receipt](https://github.com/barocss/barocss/issues/795#issuecomment-6060777410). Local Integration pending; #733 generic proof is separate. |
| LDR-23 | Pinned Pixi3D/PixiJS native source0 adapter gains explicit sample-v1 Curve `LINE_STRIP` meshes and qualified native parameter bindings; existing Surface-only and document behavior remain separately scoped. | Native `be7e6f7b`, [#796 actual HTTP/Pixi WebGL2 receipt](https://github.com/barocss/barocss/issues/796#issuecomment-6060954424). Local Integration pending. |
| Entry/API | Input and actual output | Evidence/status |
|---|---|---|
| copyCadPreviewPacket / prepareCadPreviewMesh / encodeCadPreviewGlb | SharedPreviewPacket v0→owneddisplay buffers/GLB | 656 adopted via public 657, actualCAD/GPU/Three consumption |
| prepareOwnNativeFaceMesh / encodeOwnNativeFaceMeshGlb | Nativeface-displayDTO→owneddisplay buffers/GLB withqualifiedmetadata | Nativeface conversion actual656 consumer; generaltrim/solid preservation not implied |
| ./native parseBaroCadSource | OriginalsourceVersion 0 @modeltext→native Model/preview/meshes/unrenderedCurveIds | Prototype-integrated 65889d043fd |
| ./three BaroCADLoader.parse/load/loadAsync | Same native text→actualThreeBufferGeometry/Mesh group plusoriginal data | Task/merge build andactual file/HTTPload4exits0 |
| ./babylon BaroCADBabylonLoader | Same native text→actualBabylonSceneMesh/VertexData plusoriginal data/owneddispose | Native663 completion reported, integration pending |
| ./pixi3d native Surface adapter | Source0 → owned Pixi3D 2.5.0 / PixiJS 7.2.4 Surface meshes; Curves remain unrendered and `curveDisplay` refuses. | [#690 local Integration and actual browser proof](https://github.com/barocss/barocss/issues/690#issuecomment-6055871836). No PixiJS v8 or Curve claim. |

Source embedding in GLB is untrusted reference text, not proof that imported geometry/history/constraints match. A wide native Curve cannot be silently accepted by an older display profile. [Loader manual](Loader-Manual), [author's #699 contribution](https://github.com/barocss/barocss/issues/699#issuecomment-6055338485).

Acceptance: real native source/file/URL -> neutral/target objects or encoded/decoded asset; original IDs/domain/unit/frame, visible/read-back target result, abort/invalid retention and owned cleanup. Pin and record the actual SDK target version. No general STEP reader or target replacement kernel is implied.

## Motion

**Scenario:** sample or play exact target TRS from caller-provided time, return owned poses/events and let the host explicitly adapt them to display geometry.

`createMotionClip`, `sampleMotionClip`, `createMotionPlayer`, clip/marker-file codecs, marker timelines, `sampleMotionBlend`, cubic timing and absolute-time range timeline APIs are present at the source snapshot. Existing clip0 bounds:64 targets,192 tracks,256 keys/track,4096 total keys, duration≤3600 seconds, translation±10000 mm, scale[0.001,100], unit XYZW norm tolerance 1e-9. Rotation supports declared STEP/shortest SLERP; authored endpoints retain their values.

Valid: target `part-a` translation keys at0 and2 seconds with values `[0,0,0]` and `[20,0,0]`; declared LINEAR sampling at1 second gives `[10,0,0]`. Invalid: out-of-range time/values, malformed keys, duplicate/foreign targets or incompatible blend context/tracks. Declare whether refusal preserves player state/events. The caller owns its clock; Motion owns copied clip/pose/event data and no CAD or renderer resources. The published [MOT-01..11 matrix](Motion-Manual) is the current Motion evidence ledger.

Clip file0 and marker-file0 are distinct envelopes with context/version checks. Native authored part XYZ/mm must be explicitly mapped to renderer coordinates. Motion is neither a CAD edit nor a scene hierarchy. Transition #692 has an Integration receipt at `cbc9c61ab7aec8a21491b4f5b71f1bea9c7dfa65`; Viewer transition #719 has its own actual integrated browser receipt; format-adapter adoption remains separate. Motion adapter #718 has a native implementation at `27b0871bef7a69665f4a34876cc7b0b2cade3d69` on #692 parent `0b3358819cb09ff469d4a3a5d6f9609096e4e116`, with affected build, real AnimatedTriangle file and headed rotation/refusal proof ([receipt](https://github.com/barocss/barocss/issues/718#issuecomment-6055760660)). It accepts parsed glTF JSON plus caller-owned buffers; it is an own data adapter, not a Three.js clip converter or full scene loader. The #718/#721 import and #724 finite cubic bake have separate Integration receipts in the manual. #719 proves actual transition consumption; it does not prove Viewer format-adapter adoption. [#701](https://github.com/barocss/barocss/issues/701) owns detailed current API/default/event/file reconciliation; use it with [Motion manual](Motion-Manual), without duplicating that decision.

Acceptance: actual compiled clip/file -> known pose/time/event result and a named consumer where claimed; preserve first failures and report source/integration/consumer/publication stages separately.

## Canvas2D

**Scenario:** edit/display an owned logical-pixel scene with explicit node kinds and assets, hit it in the same accepted transform/clip space, and refuse unsupported layouts.

Current source exports Scene versions 0..4 with `unit:'logical-px'`, contextId and owned nodes. X is right, Y is down. Scene0 has group/frame/rect/line; Scene1 adds M/L/Q/C/Z strokes; Scene2 distinguishes even-odd fill/stroke paths; Scene3 adds image nodes with caller-owned RGBA assets; Scene4 adds semantic glyph runs from supplied atlases. These versions must not be relabelled into one incompatible scene schema.

Valid: a version3 image node references a previously admitted owned RGBA asset with explicit sampling/source rectangle; a version4 glyph run uses declared atlas rectangles and text ranges. Invalid: missing assets, unsafe dimensions/rectangles, incompatible scene versions, invalid paths/clip transforms or a disposed/lost renderer. Transform, layer, nested frame clip, view pan/zoom and hit policies must match actual display; alpha/color/asset ownership are declared. Asset/node serialization and disposal are separate from a complete document/editor model.

Supplied glyph quads do not establish shaping, font layout or editable text. SVG import, nonzero fills, exports, asset bundles, Boolean paths, host command/history/selection/text editing and measured scale work have separate #702–#710 cards. [Canvas2D product specification](Canvas2D-Product-Specification) owns their exact formats/limits; preserve its current author's edits.

Acceptance: actual versioned scene/asset -> WebGL buffers/pixels/hit result, invalid scene/asset retention and resource lifecycle. Image/text browser decoding and general SVG support are not inferred from owned RGBA/atlas data.

## Viewer

**Scenario:** load real native models, fit/move the camera, inspect qualified approximate visible geometry, measure original native parameter points and apply externally sampled display poses.

Current APIs include `createViewer/loadNative/setPackets/fit/setView/orbit/pan/zoom/pick/resize/getState/dispose`, `applyMotionFrame/resetMotion` and native Surface/Curve/mixed point measurement specializations in the source snapshot. Current Surface load profile uses source0, grid 2..17 and1..4 Surface objects; mixed display/pick is #688 and depends on actual #679 readiness.

Valid: Surface reference `{modelId,surfaceId}` plus original U/V inside that Surface's domain, or Curve reference `{modelId,curveId}` plus original t for native queries. Screen `pick` returns approximate triangle/native-UV association and ambiguity; it does not solve an exact NURBS ray intersection. Invalid: missing/foreign/stale refs, unsupported source/basis, unsafe display poses or unmatched Motion context/targets. Candidate refusal preserves the relevant native/display/camera/selection/measurement state. Successful load resets state as documented. Dispose only Viewer-created resources; do not own the caller's Motion clock/clip/canvas.

Native point distance is Euclidean separation in original authored XYZ/mm. It is not display/assembly distance, Curve length or a certified drawing dimension. [#697](https://github.com/barocss/barocss/issues/697) and [#700](https://github.com/barocss/barocss/issues/700) specify one typed native-point measurement entry while retaining explicit compatibility with existing methods. Do not silently remove already integrated specializations. The common `measureNativePoints` API is now locally integrated at `73e94266789ffe940946f8827d67455c87104ccb`, with an affected build and actual tagged-distance/refusal browser flow ([receipt](https://github.com/barocss/barocss/issues/700#issuecomment-6055749526)); it still measures original native points, not display or assembly space.

Curve `parameterApprox` from accepted displayed segments is distinct from a native point evaluated at that parameter. Native Curve IDs are not automatically B-Rep edge IDs. Selection occlusion/clipping/tie policy and limits belong in #688 before implementation. [Current Viewer v0 contract](Viewer-v0-Contract).

Acceptance: actual native source -> our own GPU canvas -> camera/selection/native-query/Motion behavior with visible/read-back evidence, invalid candidate retention and owned cleanup. No substituted renderer, exact topology certificate or hidden playback is implied.
