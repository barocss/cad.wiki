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

## Original multi-body feature preview588

**Prototype-integrated**, local merge `79e044b8bef44866bee0e3627e56ba58b95c0542`. [Actual feature editor and transfer receipt](https://github.com/barocss/barocss/issues/588#issuecomment-6023508068) passed exact affected CAD/GPU build and short native-file/editor/pixel pre/post0; no GPU package API/schema change. [Use the editor](CAD-Manual-Feature-Documents#visible-rectangle-feature-workspace588).

Each active actual585/555 body supplies six original Model Surfaces via2x2 native tessellation. The host concatenates original positions/normals/UV with offset indices, exact combined bounds and a display-only surfaceId/revision into existing PreviewPacket0. One body is24vertices/12triangles; maximum4 active bodies96vertices/48triangles. Native feature/body/qualified shell face/local FaceBundle/Surface ranges and source2/IR stay in separate host lineage; they are not inferred from display vertex numbers. Canonical original Curve paths bind the complete composite packet;12 per body, maximum48. No coordinate welding or independent analytic box recreation.

One existing camera/mm transform fits the combined bounds. Accepted edits/Open preserve pose; New resets framing. All-suppressed graph adopts an honest empty background without a fabricated packet or old visible geometry. Actual seeded two-body48vertices/24triangles/24paths had filled pixels on each original body; edge off/on and orbit retained native intent/packet. Software SwiftShader GL0/pageerrors[] is functional evidence only. Separate bodies are not a Boolean union, assembly or combined solid certificate. Broad resource/performance/numerical/gallery validation remains deferred.

## Parameter GUI checkpoint591

Parameter Add/Delete and explicit reference repair are prototype-integrated at74261d012dae27cca111e1be3150a6a9472b274c. Actual589 transaction, retained structural drafts, accepted-only native file download/Open, original588 Surface/composite packet/edge lineage and software pixels passed exact affected pre/post runs. [Procedures and limits](CAD-Manual-Feature-Documents#visible-parameter-authoring591). No CAD/GPU renderer or schema change, union/assembly/commercial or broader-validation claim.
