# GPU derived cloth layer — #979

## Current status and history

**Native and local GPU Integration COMPLETE; #979 CLOSED.** Exact native delta `5009d18b871d1178e5655be39fcaddaddcd86061` → `d576a7142fefbb59560295de85b4b0520b7ac747`; local adoption `2503bbcb50d4fde992be45a9cf85d4838185bcda`. See [native receipt](https://github.com/barocss/barocss/issues/979#issuecomment-6080001598) and [actual Integration receipt](https://github.com/barocss/barocss/issues/979#issuecomment-6080295609). Same-target WebGL2 passed10captures/17refusals/all handles0. A private generated-consumer observation records30warm full-frame samples, CPU validation/allocation/upload/submission p954.5ms and10008derived bytes. Separate gl.finish completion-wait wall p95 was0ms at browser clock resolution; GPU timestamp/execution time remains unmeasured. This does not imply zero GPU cost or physical performance certification. Public Physics978is separately adopted; actual producer-to-Viewer980/host981and publication remain separate stages.

The contract was frozen before code on 2026-10-09 in [claim6079665999](https://github.com/barocss/barocss/issues/979#issuecomment-6079665999). Wiki commit `7a23ac7d6728ad03a7e48a88676dedc57a56313c` originally published an exact copy; `4d6ae10ed4a64dcf3b0f1e0ca43d1f00cbf8f6bf` retained it. This page reformats that contract without expanding it. Exact historical claim and first-failure records remain authoritative.

Five owned paths comprise the helper, primitive-scene backend, index, README and bounded example. Root owned backend/API/docs; separate agents owned `cloth-layer.ts`, `cloth-layer-flow.mjs` and Wiki documentation. No simultaneous same-file edits. Native CAD/Physics/Viewer and shared root/lock/policy files remain outside GPU ownership; Integration alone adopts the immutable delta.

## 1. Actual provider and native authority

Physics #825 is a CLOSED numerical discovery, integrated at `c87a64b5c576c27ec2693052fb457a83b65e337c` ([receipt6079444225](https://github.com/barocss/barocss/issues/825#issuecomment-6079444225)). It is not a public cloth world.

| Input | Original evidence |
|---|---|
| Adopted `selected-trial.json` | SHA256 `cf7b02ee5d2ca21dceacfea576c2915a0ec00188bdbc098bef47ee745669d9b0`; step0/60/240 each contains867 metre-space coordinates |
| Committed comparison | SHA256 `d44db7edf70dd28d8c8856a1e4bf1ecd80e56955e8047d77ae996b5e60d6b049`; selected eight-substep × two-iteration numerical profile |
| Topology | `examples/physics-cloth-spike/topology.mjs`; 289 vertices, 512 triangles, 1536 indices |

GPU acceptance reused these actual saved arrays; it did not replay the simulation or introduce a clock/solver. Physics CPU world #978, Viewer bridge #980 and Physics host #981 have separate implementation/adoption receipts. This GPU saved-array flow does not establish their public consumers. Viewer requirements6079579164 agreed separate identity, one conversion, complete-frame compatibility and atomic copies before code.

Original CAD source, binary64 geometry/control values, IDs, UV, normals, packet and poses remain independent. Cloth never becomes a native Surface, topology object, preview packet, document revision or certified Physics-world provenance.

## 2. Exact `ClothLayerV0` input

Public export: `ClothLayerV0` type. Exact own plain record:

```ts
{
  version: 0,
  kind: 'simulation-cloth',
  layerId,
  contextId,
  sceneRevision,
  stepIndex,
  coordinateSystem: 'right-handed-y-up-scene-units',
  positions,
  indices
}
```

| Field | Admission and ownership |
|---|---|
| `layerId`, `contextId`, `sceneRevision` | Three opaque ASCII IDs, length1..128, using the existing particle character set; revision strings have no inferred numeric order |
| `stepIndex` | Integer0..240; caller controls time and reset |
| `positions` | Exactly867 dense own finite binary64 JavaScript numbers, each within ±1000 scene units |
| `indices` | Exactly1536 own integers matching the canonical17×17 grid topology; canonical positive zero is required |
| Copies | Plain numeric arrays preserve original Number values, including signed zero, before private Float32 lowering; no exposed mutable caller buffer |

For each cell with `a = z * 17 + x`, indices are exactly:

```text
a, a + 17, a + 1, a + 1, a + 17, a + 18
```

This is a fixed topology profile, not arbitrary indexed-mesh admission.

The caller retains `positionsM` separately and converts once:

```text
scene position = metre position × 1000 × mmToSceneUnit
```

GPU applies no further metre/mm conversion, global native scale or native pose to these already converted scene-unit positions. The actual example uses `1000 × .001 = 1` scene unit per metre. Derived simulation tags do not claim native identity.

## 3. Public scene and frame compatibility

Only `PrimitiveSceneRendererV2` and `PrimitiveViewport` expose:

- Copied `clothLayer: ClothLayerV0 | null`.
- `setClothLayer(layer: ClothLayerV0 | null): UpdateResult`.
- Copied `frameV1` and `updateFrameV1(frame): UpdateResult`.

Nonnull cloth requires current native geometry. Null clears only cloth and its cursor while preserving native geometry, options, materials and particles.

Additive `PrimitiveSceneFrameV1` is exact:

```ts
{
  version: 1,
  scene: PrimitiveSceneInputV2,
  options: PrimitiveSceneOptions,
  particles: ParticleLayerV0 | null,
  materials: PrimitiveSceneMaterial[],
  cloth: ClothLayerV0 | null
}
```

V2 admits1..4 native entries. Viewport may be explicitly empty only with cloth and particles null. FrameV1 requires the cloth field; missing/extraneous fields, hidden properties and getters refuse before mutation. Native sceneV2/schema, particle DTO and exact FrameV0 shapes remain unchanged.

| Operation | Accepted cloth behavior |
|---|---|
| `setClothLayer(null)` | Clears only cloth/cursor |
| Whole accepted FrameV1 | Atomically carries native geometry, appearance, particles and explicit cloth |
| Dedicated retaining setters/material/particle changes and resize | Carry accepted cloth |
| Successful legacy `frame`/`updateFrame` FrameV0 replacement | Explicitly clears cloth, because FrameV0 cannot carry it |
| Successful ordinary native `update` or Viewport clear | Drops cloth as a native-generation replacement |
| Refused replacement | Retains the entire prior accepted frame |

Host camera/pose/visibility/material/particle changes that should retain cloth use FrameV1 or the dedicated retaining setter/resize paths. The legacy `frame`/`updateFrame` shape is exact; adding an unsupported cloth field to FrameV0 refuses.

## 4. Identity, steps and reset

`setClothLayer` requires the same active layer/context/revision and a nondecreasing step. Equal-step resubmission is allowed only when original number/topology data are bit-identical, including `+0` versus `-0`. Identical resubmission is semantically idempotent but may restage GL; no reuse or performance promise follows.

Different layer/context/revision requires an explicit null clear or an accepted whole FrameV1/native-generation replacement. Whole FrameV1 can introduce a new identity; the same identity still rejects a regressing step or changed equal-step data. Opaque revisions do not define a chronological order. The caller controls resets; there is no automatic stepping.

Copied cloth data remains inspectable after context loss until disposal. Existing full-frame/native getters retain their legacy live-context behavior.

## 5. Derived geometry, normals and appearance

A separate `ClothDraw` owns derived Float32 positions/normals, Uint16 indices, VAO and program. It does not enter a native draw entry, native picking or material binding, and never forges a Surface packet.

CPU admission validates original geometry, then Float32 geometry. Every canonical triangle must have finite nonzero area before and after lowering. Area-weighted vertex normals are normalized once; zero, cancelling or nonfinite normals refuse. No implicit repair, tearing topology or collision guarantee is provided.

| Draw property | Frozen behavior |
|---|---|
| Material | One fixed opaque RGB[0.76,0.52,0.22], alpha1 |
| Shader | Trusted current mesh vertex shader plus dedicated fragment; `gl_FrontFacing` flips the normal for the back side |
| Lighting/color | Existing fixed directional/ambient appearance and gamma2.2; independent of native color/material/lighting changes |
| Culling | Disabled; both cloth faces render |
| Camera/target/depth | Same camera, shared RGBA8/DEPTH_COMPONENT24 framebuffer, LESS and depth writes |
| Native authority | No normal reinterpretation of the original Surface; native bounds and picking remain native-only |

Consumers must disclose that visible cloth can occlude native geometry while native picking ignores cloth. No new cloth native-hit or native-bounds claim is made.

## 6. Array and resource budgets

| Resource | Limit |
|---|---|
| Cloth vertices/triangles/indices | 289 / 512 / 1536 |
| Original position coordinates | 867 numbers |
| Derived position bytes | 3468 |
| Derived normal bytes | 3468 |
| Derived index bytes | 3072 |
| Total derived geometry arrays | 10008 bytes |
| Native profiles | Existing1..4 Surface/Curve budgets remain |
| Particle/material capacity | Existing256 particles and4 materials remain |
| Accepted frame plus one candidate | Existing four native profiles plus one cloth and one particle layer per complete frame |
| Maximum live programs/VAOs/buffers | 12 / 12 / 32 |
| FBO/texture/depth sets | 2 |
| Transient shader peak | 2 |
| Frame dimensions/area | 1..4096 each; area at most4194304 |

Prepare all CPU input before GL. Assign cloth draw ownership before allocation can fail. Stage/present → swap → release old resources. Native/cloth/normal/Float32/shader/allocation/draw/presentation refusal retains all accepted native and derived metadata, frame and resources. Double disposal releases once; actual context loss refuses GL work.

Actual handle tracking and array bytes are bounded ownership observations, not driver memory, throughput, GPU-completion timing or exhaustion certification. No extra permanent allocator/schema is introduced.

## 7. Actual acceptance and first failures

Affected Node22 GPU build passed on its first run, exit0, bundle553.8KiB. The first actual GL flow passed with10 captures/17 refusals and no functional failures. However, the tab was closed before the required warning/error lookup; the subsequent log query failed because the tab was no longer in the session. That was a verification-order failure, not a policy denial or functional failure.

The narrow example-only repair added runtime error listeners and a data favicon. The same bounded flow ran once more in `run-2` to finish the existing console gate. It passed with `runtimeErrors:[]`, live-tab browser warnings/errors `[]` and all owned handles0. No product implementation repair, broader campaign or simulation replay followed.

```sh
pnpm --filter @barocss/gpu build:library
node examples/gpu-scene/cloth-layer-flow.mjs --trial /Users/user/.barocss-ai/v3/evidence-825-physics/integration/selected-trial.json --output /Users/user/.barocss-ai/v3/evidence-979-gpu/run-1
node examples/gpu-scene/cloth-layer-flow.mjs --trial /Users/user/.barocss-ai/v3/evidence-825-physics/integration/selected-trial.json --output /Users/user/.barocss-ai/v3/evidence-979-gpu/run-2
```

The same permitted localhost52215 in-app target used actual saved step0/60/240 metre arrays, original compiled CAD Surface source/packet and public GPU submission. Input/provider/topology/native-source/display hashes remain in `inputs.json`; original arrays were not regenerated.

| Actual control | Observed result |
|---|---|
| Original/copy/upload | Binary64 Number versus Float32 positions, unit normals, canonical Uint16 indices and actual `getBufferSubData` matched;10008 derived bytes |
| Independent native center | RGBA[51,204,77,255] from both views |
| Cloth front/back alone | RGB[167,114,48] / [120,82,35], matching independent fixed-light/gamma controls |
| Near-depth controls | Front combined nearest cloth matched[167,114,48]; reverse-side combined nearest native matched[51,204,77] |
| Step0/60/240 | Actual pixel hashes changed while authentic saved inputs remained retained |
| Compatibility/retention | Camera, FrameV1, resize, material and particle paths retained cloth/native; FrameV0 exact shape/clear/native restore and explicit reset passed |
| Context/dispose | CPU cloth retained after loss; GL read/update refused; double disposal all0 |
| Observed handle peaks | Program5/VAO5/Buffer13/FBO2/Texture2/Renderbuffer2/Shader2, within structural caps |

The17 actual refusal controls cover equal-step signed-zero/original-data changes; stale step/context/layer/revision; step above240; noncanonical topology; NaN/accessor; zero area, Float32 collapse and cancelling normals; missing/excess FrameV1 data; an unsupported FrameV0 cloth field; and injected late allocation. Accepted complete frame, metadata, pixels and handles remained retained; accessors were not invoked.

Evidence under `/Users/user/.barocss-ai/v3/evidence-979-gpu/` preserves claim, initial build/flow/console-repair logs, both runs, original/provider hashes, complete actual results, empty warning/error log, authentic accepted-frame image and final PASS screenshot. The final canvas was intentionally lost/disposed; the accepted image precedes that lifecycle step. Servers stopped deliberately after saved results with CtrlC130 and temporary tabs closed. Read-only discovery errors about the fixture filename were corrected before execution and remain separate from runtime results.

## 8. Support limits and next handoff

This completes native GPU saved-array display and supplies an immutable delta to sole Integration and actual consumers once. Separate integrated availability, public Physics-world use, Viewer bridge/host adoption and publication require their own receipts. GPU continues the next ready owned Issue and manages the roadmap; Planner receives newly created Issue notices.

No live solver, numerical collision guarantee, cloth native picking, global quality, commercial editor parity, physical performance, p95 campaign, broader unit/reader campaign, publication or release is proved. Native CAD F64/source/control/UV/IDs, derived display buffers, simulation metre arrays and host frame state remain distinct.
