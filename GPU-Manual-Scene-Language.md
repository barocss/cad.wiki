# GPU scene language: spheres, boxes and style rules

[Manual index](GPU-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated source0 scene language and independent compiler #552. This language has its own supported syntax and semantics.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Author a scene

```css
@scene demo {
  version:0; background:#101820;
  sphere #ball; box #cube;
}
sphere {radius:1;color:#e08040;}
#ball {translate:-1 0 0;}
#cube {size:1 2 1;translate:1 0 0;color:#4090e0;}
```

Exactly one scene with version0. Shape declarations assign unique IDs; style rules select one type or one ID. ID specificity wins over type; later declarations break ties. `size` is a box's full extent. GPU numbers have no mm/cm units; these are scene units.

```js
import {compileGpu,parseScene,compileScene} from './packages/barocss-gpu/dist/index.js';
const source=`@scene demo {
  version:0; background:#101820;
  sphere #ball; box #cube;
}
sphere {radius:1;color:#e08040;}
#ball {translate:-1 0 0;}
#cube {size:1 2 1;translate:1 0 0;color:#4090e0;}`;
const compiled=compileGpu({kind:'scene',source});
if(!compiled.ok) throw new Error(compiled.diagnostics[0].message);
console.log(compiled.ir.pipeline,compiled.ir.draws.map(d=>d.id));
const scene=parseScene(source);
console.log(compileScene(scene).fragment.length);
```

Expected SDF pipeline with ball then cube. CPU compilation creates shaders but makes no WebGL call. Render using the [renderer lifecycle](GPU-Manual-Rendering-and-Lifecycle) page.

## Fields and defaults

| Field | Applies to | Default |
|---|---|---|
| background | Scene only | #101820 |
| color | Sphere/box; opaque #rgb/#rrggbb | #e08040 |
| radius | Sphere only | 1 |
| size | Box only, XYZ full extents | 2 2 2 |
| translate | Both, XYZ scene coordinates | 0 0 0 |

Vectors have exactly three whitespace-separated numbers. Whitespace/comments are accepted. Unknown IDs/properties, wrong shape properties, duplicate scene metadata and unsupported syntax fail with source ranges.

## Limits and supported scope

Source≤64 KiB UTF-8; objects≤32; rules≤128; style declarations≤512. Coordinates are finite within ±1000; dimensions are positive,≤1000 and remain positive after Float32 conversion. Classes, selector lists/groups/pseudos, URLs, expressions, textures, rotations, CSG and arbitrary shaders are unsupported. Tiny accepted dimensions may be below ray-hit epsilon and not visibly render. Fixed shading uses ambient .35 plus Lambert .65 with world light normalize(-.6,.8,1), gamma2.2 color conversion, and unchanged background color. The mesh path uses supplied world normals, depth LESS and no face culling; the SDF path chooses the smallest distance, with declaration order breaking equal-distance ties.

## Evidence and related work

[#499 scene foundation](https://github.com/barocss/barocss/issues/499) · [#552 own compiler](https://github.com/barocss/barocss/issues/552). Reference: GPU `README.md`, `src/scene-front.ts`, `src/gpu-compiler.ts`.
