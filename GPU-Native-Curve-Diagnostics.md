# Native Curve curvature-center reference — #1009

## Current status and frozen history

**Native analytical reference COMPLETE**, exact delta `fb9f919365787ec0ed0fa4b06eea5d890440686e` → `71d895fa735bd64f4ea004b70de602dce044d6c9`. See [receipt6080833857](https://github.com/barocss/barocss/issues/1009#issuecomment-6080833857). Local Integration accepted the exact delta at `9a16d872cf56c70fddc6c7f0ee45c334805afd5d` in [Integration receipt6081299511](https://github.com/barocss/barocss/issues/1009#issuecomment-6081299511). First syntax/generated-client build and actual nine-capture/three-refusal UI flow passed, with live console/runtime/GL0 and all owned resources0. Viewer/commercial editor adoption and publication remain separate.

The before-code contract is [claim6080596057](https://github.com/barocss/barocss/issues/1009#issuecomment-6080596057), published in Wiki commit `8807f055a69e05b1f2d25a8e0d338e95d256a512` (published head `0caa44959bc8f340f4c64b7a708f5f1ba3ccba32`). This readable edition retains that contract and its limits; it adds the actual native outcome.

GPU selected clean integrated parent `fb9f919365787ec0ed0fa4b06eea5d890440686e`, isolated `codex/gpu-curve-curvature` at `/Users/user/.barocss-ai/v3/wt/gpu-curve-curvature`. One worker owned exactly four new files:

- `examples/gpu-scene/curve-curvature-flow.mjs`.
- `fixtures/curvature-circle.source0.css`.
- `fixtures/curvature-ellipse.source0.css`.
- `fixtures/curvature-line.source0.css`.

Root owned verification/receipts; Wiki work had separate ownership. No GPU/CAD kernel, package, other module, shared root/lock/static/policy or public API/profile/version/DTO changed.

## 1. Actual public providers

CAD [#984](https://github.com/barocss/barocss/issues/984#issuecomment-6079673002) is integrated at `4c777c38d0c21e01c326a6f57891e4da24f529ac`. The reference uses actual public:

- `compileCadModel(source, {sourceVersion: 0})`.
- `evaluateCurveCurvature(curve, parameter)`.
- `sampleCurveAdaptive` / `validateAdaptiveCurveSamples`.
- GPU qualified scene2, FrameV0, ParticleLayerV0 and `prepareCamera`.

The actual public index has no curvature-result validator. Saved query records are observations, not trusted imports. Reconstruct each query from the real source/API at its original parameter; do not invent a validator or substitute a display-sample parameter.

## 2. Original Source0 fixtures and query identity

| Model / original Curve ID | Degree / knots | Poles / weights | Explicit original parameters |
|---|---|---|---|
| `curvature_circle` / `original_circle` | 2 / [2,2,2,6,6,6] | [[2,-0,0],[2,2,0],[0,2,0]] / [1,0.7071067811865476,1] | [2,3,4,5,6] |
| `curvature_ellipse` / `original_ellipse` | 2 / [2,2,2,6,6,6] | [[4,-0,0],[4,2,0],[0,2,0]] / [1,0.7071067811865476,1] | [2,3,4,5,6] |
| `curvature_line` / `original_line` | 1 / [-3,-3,7,7] | [[0,-0,0],[4,-0,0]] / [1,1] | [-3,-0.5,2,4.5,7] |

Maximum five queries per model. Retain exact source/original coefficients, signed zero, nonunit domains and native IDs. Original parameter and query identity remain in the table even when several displayed centers coincide.

## 3. Native metrics and derived centers

Retain the complete actual `CurveCurvatureResult`: point, D1, D2, speed, unit tangent, curvature vector/magnitude in1/mm and radius inmm. These are local native observations.

For nonzero curvature:

```text
centerMM = derivatives.point
         + radiusMM * (curvatureVectorPerMM / curvaturePerMM)
```

This avoids an unnecessary squared-curvature range. Check finite direction/center and finite final scene coordinates within ±1000 before submission. Refuse unsafe values; never clamp.

Exact zero curvature means `radius:null`, `centerMM:null` and no marker. It does not become Infinity or a synthetic origin.

| Independent native control | Required value |
|---|---|
| Radius2mm rational circle | Curvature0.5/mm, radius2mm, centers near origin within1e-10mm display-consumer tolerance |
| 4×2mm ellipse endpoints | Radii1mm and8mm; varying intermediate centers/radii |
| Regular straight line | Curvature0, null radius/center and no marker |

These controls do not certify global regularity, G2, a curvature comb/field, inverse geometry or engineering quality.

## 4. Original Curve display and frame

| Setting | Exact contract |
|---|---|
| Sampling | Original Curve; sourceVersion0/sampleVersion0; chordToleranceMM0.001, maxSegments64, maxDepth8, resultIdPrefix `curvature_display` |
| Qualified ref | `{modelId: actual model.name, geometryId: actual Curve.id}` |
| Native entry | Curve/sampleVersion0; basis `authored-xyz-matches-rhyup`; color[0.85,0.55,0.25] |
| Conversion/background | mmToSceneUnit0.1, translate0, background[0.05,0.07,0.1] |
| Camera | eye[0.2,-0.2,2], target[0.2,-0.2,0], Y-up, fov45, near0.01, far10 |
| Frame | Existing complete FrameV0 `{version,scene,options,particles,materials:[]}` |

Raw native XYZ explicitly matches RH-Y-up. There is no axis rewrite, fitted camera or geometry baking.

Centers are copied derived `Number[]` positions. Convert once with the same0.1 mm scale/translation before private Float32 lowering. Reuse existing ParticleLayerV0 fixed cyan6px display:

```text
contextId: native_curvature_centers_<model>
sceneRevision: source0
stepIndex: 0
```

These tags express display ownership, not a Physics world, native Vertex or measurement identity. Multiple circle query centers may overlap; original query rows remain distinct. Zero centers use `particles:null`. No new marker DTO or changed particle semantics is introduced.

The host commits source/query/table metadata only after successful complete GPU-frame acceptance. Native D2 metrics and derived marker appearance remain separate; refusal retains both accepted states atomically.

## 5. Runnable reference and acceptance contract

The page shows the original Curve, explicit query table, marker toggle and Run. One real source/API/file/GL flow:

1. Reads/hashes original sources and manifest-resolved compiled CAD/GPU providers.
2. Reconstructs native queries at original parameters and serializes signed-zero-preserving native/derived records.
3. Displays circle, ellipse and line; compares actual Curve/marker uploads, pixels and projected cyan controls.
4. Checks independent native metric controls and the genuine no-marker line.
5. Toggles markers and changes camera/viewport while preserving native source/query authority.
6. Refuses one outside-domain native query, malformed derived position and injected program allocation failure while retaining the complete accepted source/query/table/Curve/marker/frame/resources.
7. Captures an authentic accepted live frame, reads GL/runtime/browser warning/error logs before tab closure, then disposes twice.

Affected example Node22 syntax/generated-module build is sufficient; no unchanged library build is required.

```sh
node --check examples/gpu-scene/curve-curvature-flow.mjs
node examples/gpu-scene/curve-curvature-flow.mjs --output /Users/user/.barocss-ai/v3/evidence-1009-gpu/run-1
```

The frozen browser target remains localhost52215 on the permitted in-app surface. A retained PNG must be labelled a captured frame, not recreated output.

## 6. Actual native outcome and first failures

Node22 syntax and generated client/provider module build passed. The first server command exited1 before browser execution: EADDRINUSE52215 after a preflight check had been clear. This was a real inter-session port race with Integration's #989 acceptance, not a source/API/GL failure or policy denial. `run-1` and initial log were preserved.

The author contacted Integration, stopped no other lane's process and used no alternate target/port/surface/proxy. Integration released the target; a fresh listener check was clear. The same command then started `run-2` successfully. The first actual UI/GL invocation passed: `actualGL:true`, nine captures, three retained refusals, no functional failures, runtime/browser warning/error lists empty, GL0 and all owned handles0. No implementation/runtime repair occurred.

| Actual witness | Result |
|---|---|
| Circle | Curvature0.5/mm, radius2mm, all centers near origin within1e-10mm |
| Ellipse | Endpoint radii1mm/8mm; varying intermediate centers/radii |
| Line | Curvature0, null radius, no-center/no-marker layer |
| Native Curve color pixels | Circle82, ellipse130, line116 |
| Cyan marker pixels | Circle32, ellipse147, line0 |
| Upload/identity | Actual `getBufferSubData` matched original samples and independently derived centers; source/IDs/domains/coefficients/parameters/signed-zero bits preserved |
| Toggle/camera/resize | Marker off/on restored exact prior pixels; original native source/query authority remained |
| Refusals | Outside-domain query, malformed center and injected createProgram-null retained the entire accepted table/frame/resources |
| Disposal | All tracked buffers/programs/VAOs/FBOs/textures/renderbuffers/shaders0 |
| Observed peaks |4/4/4/2/2/2/2 for those resource classes; no physical memory/performance claim |

Read-only filename guesses were corrected to actual `local-curvature.ts` / `second-derivatives.ts`; no code repair resulted. Evidence under `/Users/user/.barocss-ai/v3/evidence-1009-gpu/` preserves claim, build/initial/port-retry logs, both runs, provider/source/query/derived hashes, signed-zero JSON, actual result, empty browser log and authentic accepted-frame/PASS images. The run-2 server stopped deliberately after saved PASS (CtrlC130), the temporary tab closed and52215 was released.

## 7. Handoff and support limits

The immutable native delta was handed to sole Integration and actual Viewer consumer once. Sole Integration has recorded its adopted-head acceptance at `9a16d872cf56c70fddc6c7f0ee45c334805afd5d` in [Integration receipt6081299511](https://github.com/barocss/barocss/issues/1009#issuecomment-6081299511). Viewer/commercial editor adoption and publication still require their own receipts.

No new kernel/API, Physics world, native Vertex/picking identity, arbitrary marker DTO, curvature-result importer, curvature comb/field, global regularity/G2, inversion, manufacturing/hardware/performance certification or publication is provided. Original native engines/profiles and limits are reused. Preserve paused629 and old user hosts; no producer/simulation replay or broad unit/reader/archive/packed/parity/gallery/workspace/performance/Review campaign belongs to this flow.

GPU maintains roadmap/cards directly and continues the next ready owned Issue. Planner receives notices only for newly created Issues.
