# GPU cylinders and capsules

[GPU manual](GPU-Manual) · [Scene language](GPU-Manual-Scene-Language) · [Compiler pipeline](GPU-Compiler-Pipeline)

## Availability

Capped cylinder is prototype-integrated in #573 at local merge `532d4c9aaddf6983883375e01fe66ebd96d8292d`. Affected GPU build and one short actual browser run passed. Capsule #574 is now prototype-integrated at `bd7489609c0805e08134b596b378abac8616c66e`, with affected build and actual browser smoke passed. Both remain private experimental. Broader validation is deferred.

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

## Capsule usage — prototype integrated

```css
@scene struts { version: 1; capsule #strut; }
capsule { start: 0 -1 0; end: 0 1 0; radius: 0.4; color: #80d0a0; }
#strut { rotate-x: 20deg; rotate-z: -20deg; translate: -1.3 0 0; }
```

Use the same explicit sourceVersion1 compilation/mount API as cylinder. Capsule has two local XYZ segment endpoints and a radius, with defaults start[0,-1,0],end[0,1,0],radius1. Its total extent includes the rounded hemispherical ends; no height-to-segment conversion. Endpoints are finite unitless coordinates within +/-1000; radius is positive<=1000 and stays positive in Float32. Rigid rotation/translation/color and per-property cascade apply. Start/end are capsule-only, height remains cylinder-only and size box-only. Other shapes gain no endpoint fields; capsules gain no height field.

Converted Float32 endpoints must remain noncoincident, with finite positive Float32 dot(delta,delta). Coincident/collapsed/underflow segments reject before lowering. Owned structured Scene1/IR2 capsule vectors reject missing/extra/sparse/accessor data without invoking getters. Old source0/Scene0/IR1 reject capsule. Source1/IR2 is an additive experimental kind extension; older consumers reject it. The original inverse-rotated query projects to the clamped segment and subtracts radius. It has no CSG, arbitrary geometry/B-Rep or manufacturing validity meaning.

Select **GPU · Capsule** at local `/#capsule`: actual oblique view shows rounded ends and side with cylinder/box. Endpoint/radius/rotation/color/translation edits change actual pixels; orbit preserves source. Coincident endpoints, endpoint-on-box and wrong-version input retain the accepted scene/frame. Existing source0/rotation/cylinder shader bytes and actual controls remain unchanged; capsule helper code is emitted only when used.

```sh
pnpm --filter @barocss/gpu build:library
node examples/gpu-scene/capsule-smoke.mjs
```

[#574 exact local receipt](https://github.com/barocss/barocss/issues/574#issuecomment-6019704687): task `aa74256483a230af62379fefc19ef6fb851b9e7d`, base `532d4c9aaddf6983883375e01fe66ebd96d8292d`, merge `bd7489609c0805e08134b596b378abac8616c66e`. Affected build and actual Chrome WebGL2/SwiftShader smoke passed pre7.1s/post7.7s, exit0. Actual generated-helper axis/oblique projection/both-end samples use explicit RGBA8 tolerance2/255, independent CPU intent controls1e-12. Actual IAB Example rendering was observed. Local `prototype-574-post/index.json`/PNGs retain source/AST/IR/execution/camera/backend/head lineage.

Broader numerical/resource/performance/unit/package/full/packed/reader/workspace/gallery validation remains deferred. Software rendering does not establish physical GPU speed. Packages are private experimental; native CAD capsule/solid/B-Rep and commercial parity are not claimed.

## Next checkpoint

GPU resumes existing native #566 -> #567 -> #569 -> #571 -> #572 serial integration from completed574. Each exact child delta is reconciled once with affected native build/demo and necessary static import smoke. CAD575 actual native one-hole face packet/Curve paths are complete and queued after572; CAD576 is assigned the original through-hole shell. Original-shell edge/selection and a visible cutout face need those native inputs. Rounded-box language remains a named later bounded feature, not a new active claim.
