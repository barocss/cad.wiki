# Native Shell CPU buffer preparation

Status: **prototype-integrated CPU API**, [#904 merged receipt](https://github.com/barocss/barocss/issues/904#issuecomment-6071591049), local `60734bb81999163918078e9461e6345a15344fef`. Exact immutable native `9c63319ac9cb6aba6c59f3126cf9391a31da3d9d` → `e2404fb9e087460f3196e0eed9e975f58d88817a` was adopted once. Separate first Node 22 affected build and authentic saved-file API flow passed. This prepares CPU data; existing renderer mount/viewport does not consume this profile.

## Usage

```js
import { prepareBooleanShellBuffers } from '@barocss/gpu';

// shellMesh is a complete admitted #896 result from CAD or its saved owned file.
const prepared = prepareBooleanShellBuffers(shellMesh, {
  mmToSceneUnit: 0.001,
  translate: [0, 0, 0],
});

// Raw native XYZ/mm remains frozen and independent of these display arrays.
console.log(prepared.native.faceRanges, prepared.native.edgePaths);
console.log(prepared.positions, prepared.edgePositions);
```

Public type `PreparedBooleanShellBuffers` uses existing `CoplanarBooleanBufferOptions`. The whole-owned CAD validator runs before typed-array allocation; no copied native evaluator or forged single Surface/PreviewPacket is accepted. The input is the dedicated multi-face #896 DTO, not the planar #887 profile or an arbitrary triangle mesh.

## Ownership, frame and limits

Schema `barocss-gpu-boolean-shell-buffers`, version0, coordinateSystem `right-handed-authored-xyz`. Complete copied `native` and `options` are frozen. Original binary64 geometry/source/signed zeros, native face/edge/Shell IDs, per-face dimensionless UV and original Curve parameters remain authoritative. Five independent caller-owned mutable arrays are `positions`, `normals`, `indices`, `edgePositions`, `edgeIndices`; mutating a display array cannot edit native geometry or another preparation.

Positive finite `mmToSceneUnit` and finite per-axis translation within ±1000 apply once: position × scale + translation. Actual converted scene coordinates stay within ±1000. Positive scale leaves hard normals unchanged; there is no axis retagging. Face capacity is 384 vertices/288 triangles, true paths192. Each path retains three actual native Curve D1 sample points and two derived line segments. Original paired adjacent face endpoints stay in `native.edgePaths`; neither welding nor display-triangle inference supplies them. Mesh bridges, cap diagonals and wall diagonals are excluded. Mesh/path bounds are actual componentwise Float32 extrema, or null for genuine empty. Empty has five empty arrays.

Descriptor-safe bounded data copies reject getters, hidden/symbol fields, sparse/foreign/cyclic data. Invalid options/native profile/capacity or unsafe Float32 overflow/underflow/collapse/orientation refuses before returning a result. Native causes remain attached to RangeError where applicable. This is stateless CPU data with GC ownership; no GL resources, native inverse/picking, Solid or manufacturing certificate.

## Actual evidence

Merged evidence `/Users/user/.barocss-ai/v3/evidence-904-gpu/integration/summary.json` records `browserRun:false`, `glRun:false`, `rendererSupport:false`. Five actual #896 inputs preserve original file hashes and 1,554 authored negative-zero occurrences: union, containment hole, disconnected strips, empty and genuine distance2→3 edit. Totals192 face vertices,112 triangles,96 true paths/192 edge segments,42 face ranges and5 Shell ranges. Independent Float32 mapping, hard normals, Curve sample order/both adjacent face bindings and bounds matched. Distance edit changes top/side display data while native region/bottom/prior input stays unchanged. Seventeen refusals passed with zero getter calls. One authentic old #891 planar file retains eight vertices/six triangles/eight boundaries after minimal helper extraction. Native bundle503.4KiB and separate merged bundle501.9KiB are distinct observations.

```
pnpm --filter @barocss/gpu build:library
node examples/gpu-scene/shell-buffers-flow.mjs --meshes <actual-896-saved-directory> --planar <actual-887-cross-union-file> --output <evidence-directory>
```

Planner read the receipt, public implementation and merged summary; it did not rerun product checks. Broader quality/reader/packed/archive/performance/device parity remains deferred.

## Renderer continuation

[GPU #908](https://github.com/barocss/barocss/issues/908) is a planned dedicated own filled Shell/true Curve renderer. It keeps full producer capacities, native authority and candidate-frame atomicity. GPU chooses/freezes its own exact API and implementation. Existing #874 actual browser-policy denial remains in force: no alternative browser/tool/URL/host/port/Integration proxy bypass. Permitted source/build progress is provisional; CPU/build/Three evidence cannot prove GPU pixels, depth, shaders or resource cleanup. The renderer card stays incomplete until a permitted actual target run proves those facts. Loader's separate [#905 Three adapter](https://github.com/barocss/barocss/issues/905) has its own target evidence requirement.


### Provisional renderer source checkpoint — #908

Clean native parent `60734bb81999163918078e9461e6345a15344fef` → `1c3a8a2cc99fb4beb6876b9e6a40092695385782` contains the frozen `mountBooleanShell` source and affected/generated browser-module builds. This is **provisional source/built**, not native functional completion or integrated renderer support. Actual server/context/GL/shader/draw/depth/pixel/refusal/resource behavior remains UNRUN under #874's administrative browser access denial. The source receipt is not an accepted integration handoff; #908 stays OPEN. Preserve the exact built source while other own native and external-consumer work proceeds. No alternate browser/tool/URL/proxy or mock GL proof is authorized.
