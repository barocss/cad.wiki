# Public 3D package entry map

## Current Loader exports

Planner documentation under #660/#711, observed at exact local integration `f2cf40de802346813afbfcea6f63fb1e82fd970d` on 2026-10-09. This page lists manifest declarations and local artifact paths. No product build/import/browser or package-install campaign was run for this page. Existing actual consumer receipts remain in [Loader Manual](Loader-Manual) and [consumer adoption ledger](CAD-Consumer-Adoption-Ledger).

`@barocss/cad-interop` version `0.0.0-experimental` declares `private:false` and `publishConfig.access:public`. Its native CAD dependency is `workspace:*`. This is a local public configuration, not an npm publication or external packed-install result; #801 remains the separate deferred packed consumer task. File presence does not prove current artifact freshness or broad runtime compatibility.

Normal imports resolve the compiled JS and type declaration below. Source-development examples are explicitly separate; no deep source path is proposed as a normal package entry.

### Neutral data and derived display export

| Public import suffix | Declared JavaScript | Declared types | Local paths |
|---|---|---|---|
| root | `./dist/index.js` | `./dist/index.d.ts` | Both present |
| `./native` | `./dist/native.js` | `./dist/native.d.ts` | Both present |
| `./document` | `./dist/document.js` | `./dist/document.d.ts` | Both present |
| `./boolean-extrusion-feature-graph` | `./dist/boolean-extrusion-feature-graph.js` | `./dist/boolean-extrusion-feature-graph.d.ts` | Both present |
| `./boolean-extrusion-feature-mesh` | `./dist/boolean-extrusion-feature-mesh.js` | `./dist/boolean-extrusion-feature-mesh.d.ts` | Both present |
| `./boolean-extrusion-feature-properties` | `./dist/boolean-extrusion-feature-properties.js` | `./dist/boolean-extrusion-feature-properties.d.ts` | Both present |
| `./assembly` | `./dist/assembly.js` | `./dist/assembly.d.ts` | Both present |
| `./document-glb` | `./dist/document-glb.js` | `./dist/document-glb.d.ts` | Both present |
| `./boolean-mesh-glb` | `./dist/boolean-mesh-glb.js` | `./dist/boolean-mesh-glb.d.ts` | Both present |
| `./boolean-extrusion-glb` | `./dist/boolean-extrusion-glb.js` | `./dist/boolean-extrusion-glb.d.ts` | Both present |
| `./model-set` | `./dist/model-set.js` | `./dist/model-set.d.ts` | Both present |

### Three.js adapters

| Public import suffix | Declared JavaScript | Declared types | Local paths |
|---|---|---|---|
| `./three-document` | `./dist/three-document.js` | `./dist/three-document.d.ts` | Both present |
| `./three-assembly` | `./dist/three-assembly.js` | `./dist/three-assembly.d.ts` | Both present |
| `./three-boolean-contours` | `./dist/three-boolean-contours.js` | `./dist/three-boolean-contours.d.ts` | Both present |
| `./three-boolean-mesh` | `./dist/three-boolean-mesh.js` | `./dist/three-boolean-mesh.d.ts` | Both present |
| `./three-boolean-extrusion-mesh` | `./dist/three-boolean-extrusion-mesh.js` | `./dist/three-boolean-extrusion-mesh.d.ts` | Both present |
| `./three` | `./dist/three.js` | `./dist/three.d.ts` | Both present |

### Babylon.js adapters

| Public import suffix | Declared JavaScript | Declared types | Local paths |
|---|---|---|---|
| `./babylon` | `./dist/babylon.js` | `./dist/babylon.d.ts` | Both present |
| `./babylon-document` | `./dist/babylon-document.js` | `./dist/babylon-document.d.ts` | Both present |
| `./babylon-assembly` | `./dist/babylon-assembly.js` | `./dist/babylon-assembly.d.ts` | Both present |
| `./babylon-boolean-mesh` | `./dist/babylon-boolean-mesh.js` | `./dist/babylon-boolean-mesh.d.ts` | Both present |
| `./babylon-boolean-extrusion-mesh` | `./dist/babylon-boolean-extrusion-mesh.js` | `./dist/babylon-boolean-extrusion-mesh.d.ts` | Both present |

### Pinned Pixi3D adapters

| Public import suffix | Declared JavaScript | Declared types | Local paths |
|---|---|---|---|
| `./pixi3d` | `./dist/pixi3d.js` | `./dist/pixi3d.d.ts` | Both present |
| `./pixi3d-document` | `./dist/pixi3d-document.js` | `./dist/pixi3d-document.d.ts` | Both present |
| `./pixi3d-assembly` | `./dist/pixi3d-assembly.js` | `./dist/pixi3d-assembly.d.ts` | Both present |
| `./pixi3d-boolean-mesh` | `./dist/pixi3d-boolean-mesh.js` | `./dist/pixi3d-boolean-mesh.d.ts` | Both present |
| `./pixi3d-boolean-extrusion-mesh` | `./dist/pixi3d-boolean-extrusion-mesh.js` | `./dist/pixi3d-boolean-extrusion-mesh.d.ts` | Both present |

## Choosing the correct data authority

The root exports the preview packet/mesh/GLB helpers listed in `src/index.ts`; it is not a wildcard for every native reader or renderer adapter. Use the named subpath for the needed operation.

- `./native` reads native source0; `./document` reads the declared native document contract. Original text/model/identities and display results have separate roles.
- `./boolean-extrusion-feature-graph` reads authored native graph intent. `./boolean-extrusion-feature-mesh` derives one qualified display mesh. `./boolean-extrusion-feature-properties` measures one qualified native construction result through CAD #931; it does not measure the mesh.
- Select graph outputs by all four fields: `graphId`, `revision`, `featureId`, `outputSlotId`. The shared private selector validates the complete graph, requires the current revision and a real evaluated normal-extrusion slot. No implicit first-sibling alias exists.
- `./assembly` and each target assembly adapter retain original part/instance identity and explicit transforms. They are distinct from rewriting native control coefficients.
- GLB subpaths produce derived display assets. A sampled mesh/Line/GLB is not an editable native Curve/Surface, B-Rep boundary or certified Solid.
- Target adapters require their appropriate caller-owned target resources and explicit frame/unit mapping. Disposing owned target objects does not authorize disposal of the caller Scene/engine/canvas. Native XYZ and native UV parameters are retained separately from target Float32 buffers.

### Qualified native property import

```js
import { deriveBaroCadBooleanExtrusionFeatureProperties } from '@barocss/cad-interop/boolean-extrusion-feature-properties';
import { deriveBaroCadBooleanExtrusionFeatureMesh } from '@barocss/cad-interop/boolean-extrusion-feature-mesh';
```

These import spellings come from current manifest/source declarations; this documentation did not execute the snippet. The property call signature is `(graph, selection, options)` and returns `{binding, nativeProperties}`. CAD construction area/volume/geometric centroid are in mm²/mm³/mm and preserve #931 limits. They do not establish density, mass, inertia, spatial sibling union or general Solid. Actual compiled direct/HTTP proof is [#937 receipt](https://github.com/barocss/barocss/issues/937#issuecomment-6075541929).

## Declared peers and actually run targets

All four peers are marked optional in the manifest. Import only the adapter for the target used by the caller; optional peer declarations do not establish a missing peer environment.

| Target peer | Declared range/version | Actual selected target evidence |
|---|---|---|
| `three` | `^0.186.1` | #950/#951/#956 actual Three0.186.1 WebGL2; the semver range is not all-version acceptance |
| `@babylonjs/core` | `9.29.0` | #953/#954 actual Babylon9.29.0 WebGL2/NullEngine |
| `pixi.js` | `7.2.4` | #945 actual paired PixiJS7.2.4/Pixi3D2.5.0 WebGL2 |
| `pixi3d` | `2.5.0` | Same pinned #945 flow; no PixiJS8 claim |

Affected implementations run their own build and short real API/file/target flow. Broader validation, packed/npm/publication and whole-family compatibility remain separately tracked; this index does not imply those gates passed.
