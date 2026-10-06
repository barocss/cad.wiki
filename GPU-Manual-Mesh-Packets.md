# Indexed mesh packets, units, buffers and options

[Manual index](GPU-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated packet0 indexed triangle renderer and explicit camera options. CAD is one supported producer; GPU remains independent.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Prepare a mesh without rendering

```js
import {compileGpu,prepareMesh} from './packages/barocss-gpu/dist/index.js';
const packet={version:0,surfaceId:'patch',revision:1,lengthUnit:'mm',
  coordinateSystem:'right-handed-y-up',winding:'ccw',
  positions:[0,0,0, 0,10,0, 10,0,0, 10,10,0],
  normals:[0,0,1, 0,0,1, 0,0,1, 0,0,1],
  indices:[0,2,1, 2,3,1],parameters:[0,0, 0,1, 1,0, 1,1],
  bounds:{min:[0,0,0],max:[10,10,0]}};
const options={mmToSceneUnit:.1,translate:[-.5,-.5,0],
  color:[.9,.4,.1],background:[.06,.12,.19]};
const result=compileGpu({kind:'mesh',packet,options});
if(!result.ok) throw new Error(result.diagnostics[0].message);
const mesh=prepareMesh(packet,options);
console.log(result.ir.pipeline,mesh.positions.constructor.name,mesh.indices.constructor.name);
console.log(Array.from(mesh.positions.slice(0,3)));
```

Expected indexed-mesh, Float32Array, Uint16Array; first converted point `[-.5,-.5,0]` scene units. Use `mountMesh(canvas,packet,options)` for a dedicated WebGL2 canvas.

## Packet and option rules

Packet has exactly version0, surfaceId, revision, lengthUnit mm, coordinateSystem right-handed-y-up, winding ccw, positions/normals/indices/parameters/bounds. Arrays are flat dense plain numeric arrays. UV is source provenance, not texture coordinates interpreted by this renderer.

Options require explicit positive `mmToSceneUnit`, translation in scene units, and opaque color/background RGB values0..1. Optional camera uses the [camera contract](GPU-Manual-Cameras-and-Orbit). Converted positions must remain finite within ±1000; conversion must retain nonzero triangles and winding. No unit inference or automatic fit occurs.

## Limits, errors and output meaning

4..4096 vertices;2..7938 triangles. Positions are within ±1e6 mm; normals are unit length within1e-5. Indices are valid/distinct per triangle; area is nonzero; CCW face direction agrees with supplied normals; bounds exactly match positions. Unknown fields, getters/prototypes/sparse arrays, bad units/IDs/revisions or Float32 collapse reject before adoption.

Revision0..2147483647 is host provenance, not a freshness rule; repeated/decreasing values are allowed. Buffers use Float32 positions/normals and Uint16 indices. Geometry is supplied, not tessellated by GPU. One accepted and one candidate resource set may coexist during updates. SDF and mesh are separate backends, not a composited scene.

## Evidence and related work

[#501 mesh drawing](https://github.com/barocss/barocss/issues/501) · [#506 mesh camera](https://github.com/barocss/barocss/issues/506) · [#552 compiler](https://github.com/barocss/barocss/issues/552). Reference: `src/mesh-packet.ts`, `src/mesh-renderer.ts`.
