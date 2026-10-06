# CAD → GPU transfer: native geometry to an actual mesh

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated actual source→native surface→packet→GPU path, plus separate six-face box preview. Both engine inputs remain independent.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Procedure and example

1. Evaluate/tessellate the original accepted CAD Surface.
2. Keep positions in mm, original UV, CCW indices/normals/bounds and source identity/revision.
3. Select explicit mm-to-scene scale/translation/display/camera.
4. Validate/compile the real packet in GPU, then mount/update a dedicated mesh renderer.
5. Retain source/native/packet/options/actual frame identity. Export from original native geometry.

```js
import {tessellateSurface} from './packages/barocss-cad/dist/index.js';
import {compileGpu} from './packages/barocss-gpu/dist/index.js';
const surface = {
  kind: 'surface', id: 'patch', degreeU: 1, degreeV: 1,
  knotsU: [0,0,1,1], knotsV: [0,0,1,1],
  controlPoints: [[[0,0,0],[0,5,0]],[[10,0,0],[10,5,0]]],
  weights: [[1,1],[1,1]],
};
const {packet,report}=tessellateSurface(surface,{countU:3,countV:3,revision:1});
const options={mmToSceneUnit:.1,translate:[-.5,-.25,0],
  color:[.9,.4,.1],background:[.06,.12,.19]};
const result=compileGpu({kind:'mesh',packet,options});
if(!result.ok) throw new Error(result.diagnostics[0].message);
console.log(packet.surfaceId,packet.positions.length/3,result.execution.kind,report.certified);
```

Expected patch,9 vertices,indexed-mesh,certified false. This CPU example verifies transfer preparation; actual rendered pixels require the browser renderer. Actual #504/#526 browser lineage separately proves the supported integrated consumers.

## Coordinate and topology contract

No hidden axis rotation: native XYZ are kept under right-handed-y-up packet convention. A tool may author a shape along Z; that does not infer a different up axis. Uniform positive scale and translation are explicit GPU options. Camera changes view only. Positions/normals use flat XYZ arrays; parameters use UV pairs; index(i,j)=i*countV+j. Cell triangles are `(a,b,c),(b,d,c)` for increasing U/V. Normals are averaged triangle preview normals; sampled bounds differ from control-point or certified surface bounds.

The six-face native box uses actual source/FaceBundle/shell/solid provenance and24 vertices/12 triangles with recorded per-face ranges. It does not weld into a generic topological GPU solid. Packet composite identity must not be mistaken for a native Surface ID when saving a project.

## Errors and lifetime

Tessellation rejects collapsed triangles or cancelling/incompatible normals; GPU rejects malformed/bad-winding or Float32-collapsed packets. Host adoption is atomic across source/native/packet/report/GPU state. Invalid candidates retain accepted data/frame if context remains usable. Dispose the old renderer/context on successful example replacement; context loss requires remounting.

IGES comes from original NURBS geometry. Triangles, PNGs and sampled deviation are not editable CAD intent or closed-solid proof. Independent analytic fixtures can test individual packages but cannot stand in for real CAD-output-to-GPU interoperability evidence.

## Evidence and related work

[#504 actual transfer](https://github.com/barocss/barocss/issues/504) · [#526 actual six-face box](https://github.com/barocss/barocss/issues/526) · [CAD preview](CAD-Manual-Preview-and-Workspace) · [GPU packet](GPU-Manual-Mesh-Packets).
