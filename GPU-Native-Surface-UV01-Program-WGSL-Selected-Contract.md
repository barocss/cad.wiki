# Selected #1563: complete native Surface UV01 WGSL program

https://github.com/barocss/barocss/issues/1563

Owner: Execute GPU. Parents: #1049, #1552, #660. READY source-only stage; real dependencies available, exact contract before code.

# Complete original native Surface UV01 WGSL program

## Concrete need and existing capability

Actual1049 receipt6103505767 requires original native coordinate material and separate display interpolation. Source-native1552 is adopted21230c08 / receipt6108979148 and supplies only typed fragment expression/declarations/nativeUV01 metadata. Existing1449 whole GLSL and generic1184 whole WGSL have different input/profile/color/frame authority. New fresh control FIRST0 from qualified1552 native60fc source bundle accepts both native axes, legacyfragment lowerer refuses IR Undeclared material uniform surface_u01, actual generic complete program refuses IR Expected sampler [67,75], and proposed native whole-program export is absent. Exact source/export/error pins retained; no old qualifier/build/device replay. All-state nativeUVprogram title search found no matching card;1449/1479 are other shader-source profiles. This is a bounded needed GPU-owned trusted source generator, not renderer parity.1553 multi-Surface legacy runtime is independent, not a dependency or implicit union.

## Exact public boundary and ownership

New runtime export lowerNativeSurfaceUV01ProgramWGSL(input:unknown):LoweredNativeSurfaceUV01ProgramWGSL; one type-only export. Original NativeSurfaceUV01MaterialIR is the ONLY input. Calls actual lowerNativeSurfaceUV01MaterialWGSL exactly ONCE, preserving original full CSS/IR/Number coefficients/IDs, source errors/spans/raw reflection causes and inherited256visits/depth16/F32/nonzero/64KiB budgets. No caller shader, lowered wrapper, frame, uniforms, texture, source-document/TEN/token/device injection. No new IR/parser/schema/public version or existing export change.

Exact NINE result fields: format barocss-gpu-native-surface-uv01-program-wgsl, version0, profile native-surface-opaque-uv01-program-wgsl-v0, lowered (actual copied/frozen1552 result), code (trusted complete WGSL), entryPoints exact2 {vertex:native_surface_uv01_vertex,fragment:native_surface_uv01_fragment}, vertexLayout exact3 rows {slot,shaderLocation,format,arrayStride,stepMode}, abi exact5 fields specified below, targets exact2 rows {location,format,type}.

Layout rows: slot/location0 float32x3 stride12 position;1 float32x3 stride12 normal;2 float32x2 stride8 nativeUV01. Each stepMode vertex. Target0 rgba8unorm vec4<f32>, target1 r32uint u32. Exact frozen ABI:

```json
{
  "frame": {
    "group": 0,
    "binding": 0,
    "byteLength": 160,
    "fields": {
      "view": {
        "byteOffset": 0,
        "type": "mat4x4<f32>"
      },
      "projection": {
        "byteOffset": 64,
        "type": "mat4x4<f32>"
      },
      "light": {
        "byteOffset": 128,
        "type": "vec4<f32>"
      },
      "style": {
        "byteOffset": 144,
        "type": "vec4<f32>"
      }
    }
  },
  "material": {
    "group": 0,
    "binding": 1,
    "byteLength": 64
  },
  "draw": {
    "group": 0,
    "binding": 2,
    "byteLength": 16,
    "identity": {
      "byteOffset": 0,
      "type": "u32",
      "background": 0,
      "minimum": 1,
      "maximum": 4294967295
    }
  },
  "interpolation": {
    "normal": {
      "location": 0,
      "type": "vec3<f32>",
      "mode": "perspective",
      "sampling": "center",
      "domain": "world-scene-normal"
    },
    "nativeUV01": {
      "location": 1,
      "type": "vec2<f32>",
      "mode": "perspective",
      "sampling": "center",
      "domain": "native-surface-normalized-uv01"
    }
  },
  "conventions": {
    "positions": "once-prepared-world-scene-units",
    "normals": "once-prepared-world-inverse-transpose-normalized",
    "clip": "opengl-to-webgpu-z-once",
    "nativeUV01": "original-surface-uv01-derived-in-matching-native-vertex-order",
    "color": "native-gamma-2.2-lit-opaque"
  }
}
```

Every call returns independent deep-frozen plain data; caller IR not mutated/frozen, no typed execution views. Keep original coefficients versus emittedF32 distinct. Lowered result belongs to this call; no public shared mutable graph. Completecode<=65536 UTF16 ANDUTF8; complete signed finite ordinary result<=2097152 both, streaming counted before final owned copy/freeze, full keys/text/delimiters/-0/repeated source charged. Local budget failures MeshMaterialError BUDGET start/end0/0 no fabricated cause. Direct lowerer errors pass through unchanged, including raw INPUT cause identity. No message coercion. No support for legacy/generic IR by casts.

## Exact trusted module and authority

Generate fixed FrameParams(view/projection/light/style), actual lowered MaterialParams, DrawParams {identity:vec4<u32>}; bindings group0/0,0/1,0/2, explicit futurelayout sizes160/64/16. Vertex consumes3 attributes and emits normal location0 / uv01 location1, each explicit @interpolate(perspective,center). Position is already once-prepared world scene units; normal already inverse-transpose normalized world normal. Shader has NO pose/world/mm conversion. Clip=projection*view*vec4(position,1), then GL-to-WebGPU z once via(clip.z+clip.w)*.5.

Fragment local native_surface_uv01=input.uv01 satisfies1552 trusted metadata; no flip/clamp/renormalization or exact native point evaluation. Reuse trustedmaterial_mix clamped ratio and exact lowered linearRGB expression. Light=style.w+light.w*max(dot(normalize(input.normal),light.xyz),0); output pow(base*light,vec3(1/2.2)),alpha1; identity=drawParams.identity.x. style.xyz unused/reserved, no tint/secondcolor decode/standardpiecewisetransfer/textures/newlightentity/paritykernel. Token0 is background; future admitted Surface tokens1..N must be validated by futureframe and map complete(modelId,geometryId). This source API does not validate futurebuffer contents or certify identity/topology.

Caller/futureframe owns native Surface source/model/domain/preview/raw native parameters,1434 matching-order derivedUV01 and once-prepared position/normal/indices. Futureframe must reconstruct original requests and explicitly match model/ref/Surface/revision/vertex order/TEN/current display context,1439 actual uniforms, worldbasis/mm/pose/camera/light; equal-length UV is not authority. GPU program generator owns trusted code/typed ABI only. No native file/codec upgrade, upload/frame/runtime/pixels/viewport expansion. Source-native profiles/units untouched.

## Isolated paths, dependencies and acceptance

Clean available dependency parent21230c08b3b2d73881f1d28aa0800d752a4ee2ad. Exactly FOUR owned paths: NEW packages/barocss-gpu/src/native-surface-uv01-program-wgsl.ts; additive GPUindex.ts/README.md; NEW examples/gpu-scene/native-surface-uv01-program-flow.mjs. Root owns exact DTO/budgets/barrel/docs/final evidence, scoped B trustedprogram module, C ONE source/emitted/API/original-file/cold qualifier. Distinct file ownership; preserve peers. No1552/1512/1184/provider/kernel/root/lock/policy writes.

ONE flow: actual native gradient CSS/IR and original nonunit-domain Surface source, genuine producer APIs, exact completecode/entry/layout/frame-light-material-drawABI/normalUVinterpolation/sourcecoefficients retained. Source and public emitted API/types; legacy/generic/forged/source/getter/reflection/F32 refusals preserve accepted full source/IR/code/result files. Genuine coldchild recompiles complete original native/material sources and regenerates WGSL; no saved lowered-token authority. Affected GPUbuild then ONE scopedflow, preserveFIRSTfailure/repair, exactclean parent/head/pins/results; immutablehandoff onceIntegration and actual1049 dependency stage.

Native implementation/build/source/API/file/cold stages are separate from actual WGSL device compilation/interpolation/pixels/identity/bindinguploads/frameTENjoin/runtime/loss/refusalretention/ViewerEditor/currentRoot/publication. All graphics stages remain UNRUN until genuine receipts. Original52215 denial/pendingmanualJSON/server/usertab preserved; no browser/tool/origin/port bypass. No product merge/push/PR/release/schedule/model change.


## Native #1563 source completion

[Receipt6109214770](https://github.com/barocss/barocss/issues/1563#issuecomment-6109214770): clean21230c08b3b2d73881f1d28aa0800d752a4ee2ad →05f6d6a6f8ce355c30f2869c7fa3788392fbb149, ONE commit/FOUR claimed paths/367 additions0 deletions. Root exports/guide/final evidence, B trusted program module, C one source/API/original-file/cold flow, A next frame-source preparation. Before-code Wikiacbd921/Issue exact contract. FIRST affected build0/syntax0/ONE flow0, no repair/replay. Four admissions20 refusals/getters0/raw reflections4/163 exports preserving162/316 fixed source inputs/ONE child4 program+2 genuine nonunit original Surface reconstruction rows. Complete original CSS/native sources/IR/code/ABI/layout/interpolation/results/files retained. Result107165B/SHA3be2f89ee3cbc1e959c3b3802f525f82072cb454e97798c88d6fc18d8f9abc56; clean final four blobs match executed source.

Native SOURCE/API/FILE/COLD COMPLETE; immutable delta sent ONCE to sole Integration, tool accepted/read not inferred. Adoption PENDING; actual1049 received [source-program notice6109218886](https://github.com/barocss/barocss/issues/1049#issuecomment-6109218886). Exact nine-field trusted whole nativeUV01 WGSL and160/64/16 ABI exist; source-authoritative frame/TEN/current-display join, uniform packing/uploads/device compilation/interpolation/pixels/identity/runtime/lifetime/consumer/currentRoot/publication remain UNRUN. Valid caps unforced. No silent profile union. Original52215 denial/manualJSON/server/tab unchanged. MovingRoot qualification is separate from the native21230 recipe. WebGPU remains the first backend. GPU immediately continues the existing1049 native source-derived frame preparation with original-source/alias/packing/resource/error decisions; no unrelated dependency blanket idle.
