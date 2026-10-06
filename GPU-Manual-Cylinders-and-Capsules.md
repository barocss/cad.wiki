# GPU cylinders and capsules

[GPU manual](GPU-Manual) · [Scene language](GPU-Manual-Scene-Language) · [Compiler pipeline](GPU-Compiler-Pipeline)

## Availability

Capped cylinder is prototype-integrated in #573 at local merge `532d4c9aaddf6983883375e01fe66ebd96d8292d`. Affected GPU build and one short actual browser run passed. Capsule #574 is ready and assigned; it is not available yet. Both remain private experimental. Broader validation is deferred.

## Cylinder usage

```css
@scene posts { version: 1; cylinder #post; }
cylinder { radius: 0.6; height: 2; color: #e08040; }
#post { rotate-x: 20deg; rotate-z: -15deg; translate: -1.4 0 0; }
```

```js
import {compileGpu} from './packages/barocss-gpu/dist/index.js';
const source=`@scene posts {version:1;cylinder #post;}
cylinder{radius:.6;height:2;}#post{rotate-x:20deg;rotate-z:-15deg;}`;
const result=compileGpu({kind:'scene',source,sourceVersion:1});
if(!result.ok) throw new Error(result.diagnostics[0].message);
console.log(result.ir.schemaVersion,result.execution.scene.objects[0]);
// Browser dedicated canvas, camera stays third:
// mountScene(canvas,source,camera,{sourceVersion:1});
```

Expected Scene1/IR2 cylinder radius0.6, full height2 and rotation[20,0,-15]. The local axis is Y; full height spans[-height/2,+height/2], radius lies in XZ. Caps are flat, side is circular. Radius/height defaults are1/2. Rigid X then Y then Z rotation and translation apply as documented in the scene manual. These are dimensionless GPU scene units, not CAD mm. Actual **GPU · Cylinder** at `/#cylinder` shows cap/side with box and sphere; mouse orbit changes only the view.

## Inputs and errors

Radius and full height must be finite, positive and<=1000; Float32 radius and half-height stay positive. Height applies only to cylinder, radius to sphere/cylinder and size only to box. Opaque color, finite translation and per-axis explicit degree literals use existing source1 cascade/bounds. Structured Scene1/IR2 cylinder records require height; sphere/box records have no height field. Missing/extra/accessor height rejects without invoking a getter. Invalid source updates retain accepted scene/frame.

Default source0/Scene0/IR1 reject cylinder. Use explicit sourceVersion1/header1; mesh stays IR1. This is an additive private source1/IR2 kind; older implementations reject it. No automatic migration. Source64KiB,32objects,128rules,512declarations remain unchanged. Tiny accepted dimensions can remain below ray-hit epsilon and need not visibly render. No native CAD cylinder, solid/topology, groups/CSG/scale/material/animation/picking claim.

## Actual evidence

[#573 exact local integration receipt](https://github.com/barocss/barocss/issues/573#issuecomment-6019477932): task `7f5b1fe69533bc31670ff420ba4193b0a645a73a`, base `917da5ad30799551865a3c8a7805ef75f5afd4e8`, merge `532d4c9aaddf6983883375e01fe66ebd96d8292d`. Affected build+actual smoke passed pre6.2s/post7.4s, exit0. Actual generated GLSL capped-cylinder distances match center/cap/radial/corner controls with RGBA8 tolerance2/255; CPU controls use1e-12. Radius/full-height/rotation/color/translation edits changed pixels; orbit retained authored data; invalid updates retained frame. Old source0 and rotation-only source1 shader bytes and actual frames were preserved. Actual IAB cap/side view was observed.

```sh
pnpm --filter @barocss/gpu build:library
node examples/gpu-scene/cylinder-smoke.mjs
```

Local `prototype-573-post/index.json`/PNGs retain exact source/AST/IR/execution/camera/head/backend. WebGL2 SwiftShader proves functional pixels, not physical GPU performance. Broader numerical/resource/performance/unit/full/package/packed/reader/workspace/gallery validation remains deferred.

## Planned capsule increment

[#574](https://github.com/barocss/barocss/issues/574) is assigned explicit source1 capsule with local start/end vectors and radius, current rigid rotation and original projected-segment SDF. Planned defaults start[0,-1,0],end[0,1,0],radius1; endpoints must retain usable nonzero Float32 separation. Start/end are capsule-only; height remains cylinder-only. One real **GPU · Capsule** and short smoke are pending. Do not use this as accepted syntax until its actual committed integration result is recorded.
