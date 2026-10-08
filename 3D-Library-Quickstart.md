# Own 3D libraries: start with a compiled consumer

Revision: 2026-10-08. [Documentation task #730](https://github.com/barocss/barocss/issues/730) · [current contracts](3D-Library-Specification) · [module contracts](3D-Library-Module-Contracts).

## Product transition to track

Motion is scheduled for retirement after Viewer owns its independent pose input under #749 and the actual integrated migration passes; #750 then removes the independent package/examples. Viewer #749 has integrated independent pose support; the Motion recipe below preserves a historical working API, not a new product recommendation. The own Physics library #751 now has an actual local Integration receipt at `30e0aeab7a366105a68274833c90c12d15c07ef2`: affected build, compiled probe and Chromium proxy-host flow passed. [Physics Manual](Physics-Manual) states its SI/fixed-step/contact contract; own-GPU/Viewer Physics adoption is separate. Use the actual new library receipt before claiming availability. Other library routes remain governed by their own current profiles.

## Before starting

These are local public-configured prototypes. Normal consumer entries provide compiled ESM JavaScript and TypeScript declarations. Registry publication is not reported; this guide does not assert that an npm install retrieves these checkpoints. Use the configured local workspace and the exact module receipt/checkout you intend to consume. Source-first development hosts and normal compiled package entries are separate routes.

The recorded builds use Node 22.22.0 and the workspace's pnpm. Run the following from the product repository root. Build only the selected module and its actual local dependencies. A new dependency version or missing generated export is a concrete build problem; an old dist directory is not evidence for the new API.

## Choose a library

| Library / package | First useful route | Host and ownership | Current contract and example |
| --- | --- | --- | --- |
| GPU — `@barocss/gpu` | `prepareMesh` for CPU display buffers; `mountMesh`/`mountMeshScene` for a real Surface packet canvas | Browser WebGL2 for rendering; caller supplies canvas, exact packet and explicit scene scale. Renderer owns only its resources. | [Mesh packets](GPU-Manual-Mesh-Packets), [GPU manual](GPU-Manual); local `examples/gpu-scene/`. Native Curve primitives #679 and explicit wide scene #725 have their own support stages. |
| CAD — `@barocss/cad` | `compileCadModel` for declared source versions; original `curveDomain/evaluateCurve` and `surfaceDomain/evaluateSurface`; owned native operations | CPU geometry/data; original coefficients, source, IDs and parameter domains remain authoritative. Each operation has a narrower admitted profile. | [Native core/source](CAD-Native-Model-Spec), [CAD manual](CAD-Manual); local `examples/cad-nurbs/`. #696 and #723 have actual compiled source/file receipts. |
| Loader — `@barocss/cad-interop` | `/native` `parseBaroCadSource` or bounded `loadBaroCadSource`; choose `/three`, `/babylon` or `/pixi3d` only for a supported target | Neutral results own copied CPU data. Target adapters own created resources, while caller Scene/Engine/stage stays caller-owned. | [Loader LDR-01..10](Loader-Manual). Package-owned `examples/pixi3d-native.html`, `model-set-native.html`, `model-set-gpu.html` have actual linked receipts. |
| Motion — `@barocss/motion` | `createMotionClip`, `sampleMotionClip`, caller-driven player; format adapters are explicit separate APIs | CPU owned clips/poses. The caller owns time and display application. Motion does not edit native CAD or own the renderer. | [Motion MOT ledger](Motion-Manual); local `examples/motion-scene/`. [Viewer transition #719](https://github.com/barocss/barocss/issues/719#issuecomment-6056084740) is a named own-GPU consumer. |
| Canvas2D — `@barocss/canvas2d` | `createCanvas2D` and atomic `updateScene` with the admitted Scene version and registered assets | Browser WebGL2; logical pixels, X-right/Y-down. Host editing/history and caller image/glyph assets are separate contracts. | [Canvas2D product specification](Canvas2D-Product-Specification); local `examples/canvas2d-scene/`. Use its current version/asset rules; glyph display is not a shaping engine. |
| Viewer — `@barocss/viewer` | `createViewer`, `loadNative`, camera/inspection and `measureNativePoints`; externally supplied Motion frames | Browser own-GPU composition. Native measurements use original geometry, while pose/pick/pixels are display data. Caller owns canvas/source/clip/clock. | [Viewer v0 contract](Viewer-v0-Contract); local `examples/viewer-scene/` and `examples/viewer-motion-transition/`. Mixed Curve display/picking #688 has a separate acceptance gate. |

An independent library may have declared dependencies on other own libraries. Independence means a public reusable contract rather than an editor-only implementation; it does not imply every module is dependency-free.

## Build the selected compiled route

```sh
# Native geometry first when the selected consumer uses it.
pnpm --filter @barocss/cad build:library

# Choose the dependent modules needed by the consumer.
pnpm --filter @barocss/gpu build:library
pnpm --filter @barocss/cad-interop build:library
pnpm --filter @barocss/motion build:library

# Viewer composes actual own dependencies; build those before Viewer.
pnpm --filter @barocss/viewer build:library

# Canvas2D has its own renderer contract.
pnpm --filter @barocss/canvas2d build:library
```

This is a menu and dependency sequence, not a requirement to build all six for every operation. These are affected build commands from module work; this documentation task did not run a new build or claim a fresh global pass.

Normal imports use the package's compiled public entry and declarations. An explicitly documented source-development entry is not proof of the same compiled consumer route. Reference apps may use a bundler/HTTP host; use the exact command in their current README or Issue claim. A historical localhost URL is not evidence that its server is still running.

## Small Motion consumer

This example follows the implemented clip0 contract. In the configured workspace, save it as `motion-start.mjs` at the product repository root after the Motion build. This uses the actual local compiled entry:

```js
import { createMotionClip, sampleMotionClip } from './packages/barocss-motion/dist/index.js';

const clip = createMotionClip({
  version: 0,
  contextId: 'demo',
  durationSeconds: 2,
  tracks: [{
    targetId: 'part-a', property: 'translation', interpolation: 'LINEAR',
    keys: [
      { timeSeconds: 0, value: [0, 0, 0] },
      { timeSeconds: 2, value: [20, 0, 0] }
    ]
  }]
});
console.log(sampleMotionClip(clip, 1).poses[0].translation); // [10, 0, 0] mm
```

A consumer with Motion as a declared workspace/package dependency can use the normal `@barocss/motion` entry. The local script can run with `node motion-start.mjs`. Target identity is exact `(contextId, targetId)`. Part XYZ/mm is not automatically the CAD source0/display frame; a rendering consumer supplies its declared mapping. A player starts paused and advances only by caller seconds. [Motion limits/errors](Motion-Manual) define refusal and ownership. This guide reuses the recorded public contract; it is not a newly executed runtime receipt.

## Run one recorded native data flow

For a CAD caller that needs a real wide Curve rather than display-only geometry:

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/curve-wide-adaptive-sampling-demo.mjs --source ./local-cad-sample-output
```

The recorded #696 flow generated original source0 and an explicit sampled-display DTO version1, checked actual compiled JS/declarations and preserved original Curve coefficients/parameters. [Integration receipt](https://github.com/barocss/barocss/issues/696#issuecomment-6056049771), merge `89e13019d0428359af7ef22835be5ac34440bd27`.

For native geometry spans without display tolerance/segment settings, #723 supplies `extractCurveBezierSpans` and its owned validator. [Integration receipt](https://github.com/barocss/barocss/issues/723#issuecomment-6056411307), merge `72b56b0fac819786ae8c75b0672bc1a1666c4843`. Native Bezier spans are not sewn wires, solid topology or a manufacturing certificate.

## Pick a compatible consumer profile

- CAD source grammar version, Model version, operation-result version, Curve sample version and saved-document version are separate. Source0 native64-pole geometry does not automatically pass an old sample0/display16 reader.
- GPU #725 and Loader #728 define explicit wide sample1 consumers. Their own clean native/Integration/target receipts establish support; the CAD producer's flow alone does not. Loader #728 selects neutral/Three first and explicitly excludes other unadopted target routes.
- Source0 Surface packets retain authored Y-up/mm intent and original U/V. The separate native face-mesh part-XYZ bridge uses a distinct axis mapping. Motion part XYZ and Canvas logical pixels are separate spaces.
- Native IDs and derived display IDs remain distinct. Loader #693 preserves alias-qualified native models; #722 creates separately qualified display packet IDs. Display placement does not become an assembly constraint or native feature edit.
- Native text/files are editable source within their admitted profile. GLB meshes/lines are display exchange; Motion GLB animation import is another bounded data adapter, not native CAD recovery or full GLB scene loading.
- Dispose only resources created by the library/result. Invalid version/ref/asset/geometry must follow the module's atomic refusal policy; never silently drop unsupported objects to make an example appear successful.

## What counts as a usable checkpoint

Choose one valid and one invalid consumer flow from the module Issue. Use actual compiled entries, observe output/IDs/units/frame and preserve first failures. Record native parent/child, local Integration and actual consumer support separately. Broad correctness/performance/resource/interoperability validation is a later scoped phase; no benchmark, universal browser/SDK compatibility, commercial CAD parity or registry publication is inferred from this guide.

The full product remains [#660](https://github.com/barocss/barocss/issues/660), with general CAD intersections/trims/Boolean/features/constraints/documents/assemblies/exchange under [#503](https://github.com/barocss/barocss/issues/503). [The capability map](3D-Capability-Issue-Map) and [expansion requirements](3D-Library-Expansion-Requirements) retain that scope. GitHub and commit identity are [easylogic](GitHub-Identity-Policy).
