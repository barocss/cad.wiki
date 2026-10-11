# Native Surface UV01 material WGSL lowering

Owner: Execute GPU. Parents: #1049, #1512, #660. READY native source implementation; renderer/device/consumer/publication remain separate stages.

## Actual need and existing capability

The actual #1049 coordinate-material requirement uses original native Surface normalized UV01, not generic mesh UV or image sampling. Accepted native compile/validator and GLSL #1432/#1434/#1449 exist. New control on qualified da57 source accepted a two-axis native gradient, generated its trusted GLSL, and actual lowerMeshMaterialWGSL refused it with MeshMaterialError IR (Undeclared material uniform surface_u01). No native Surface WGSL lowerer is exported. Existing EngineUV sampler/WGSL and legacy MeshMaterial profiles cannot be retagged as native UV01. All-state native UV/WGSL title searches found no dedicated duplicate. This bounded WebGPU source provider is needed before a native UV01 program/frame; source completion is not rendering.

## Frozen owned delta and providers

Clean implementation parent 04f7b933c6126c1748e594749100a14885cc7b8c. New isolated branch codex/gpu-native-uv01-wgsl. FIVE claimed paths only: packages/barocss-gpu/src/native-surface-uv01-material-wgsl.ts (Root public API/ownership/budget), packages/barocss-gpu/src/native-surface-uv01-wgsl-body.ts (B trusted typed tree/layout emitter), packages/barocss-gpu/src/index.ts and packages/barocss-gpu/README.md (Root additive suffixes), examples/gpu-scene/native-surface-uv01-wgsl-flow.mjs (C one runnable flow). Existing parser, IR types, GLSL, profile providers, backends, shared root/lock/policy unchanged. A independently prepares the separate multi-original-Surface WebGPU contract without code. Helpers preserve other edits; Root owns final build/flow/custody/commits. No public shader-string/prepared-input injection.

## Exact public API and result

Export lowerNativeSurfaceUV01MaterialWGSL(input: unknown): LoweredNativeSurfaceUV01MaterialWGSL and the result type. Call existing validateNativeSurfaceUV01MaterialIR exactly once to reconstruct the complete original CSS source and compare IR, preserving its actual errors/spans/raw reflection causes. Raw request is the existing NativeSurfaceUV01MaterialIR, no new grammar or binding schema.

Result has exactly NINE fields: format='barocss-gpu-native-surface-uv01-material-wgsl', version=0, profile='native-surface-opaque-uv01-fragment-wgsl-v0', material=independent copied original validated IR, expression=trusted WGSL color expression, declarations='struct MaterialParams {\n  slot: array<vec4<f32>, 4>,\n}\n', uniformLayout=array of existing MeshMaterialUniform fields plus index/byteOffset/access, uniformByteLength=64, input={name:'native_surface_uv01',type:'vec2<f32>',domain:'native-surface-normalized-uv01'}.

The program caller must supply native_surface_uv01 from the actual original native Surface normalized parameter interpolation. This lowerer provides no vertex declaration/location, new frame/TEN/document join, texture, sampling, lighting, output encoding, upload, program, picking or rendered acceptance. Native source F64, domain, surface_u01/surface_v01 names and IDs remain authoritative; derived WGSL uses native_surface_uv01.x/y. It is not generic uv_u/uv_v or renormalized model position. Existing native GLSL/legacy and EngineUV APIs stay byte-identical.

Uniforms: maximum16 actual native declarations, source order; index i, byteOffset4*i, access materialParams.slot[floor(i/4)].xyzw[i%4]. Uniform params min/max/default and literals/color coefficients remain original Numbers in material/layout; emitted Float32 coefficients are separate. Execution checks Math.fround finite and nonzero preservation (original zero allowed); underflow/overflow refuses MeshMaterialError RANGE. Canonical original IR sign behavior is inherited from the real native provider, not strengthened. No uniform override/upload in this API. The outer expression clamps linear RGB to0..1; mix calls trusted caller-owned material_mix helper with one ratio clamp and usual color/scalar arithmetic. sin/cos/clamp retain typed native tree semantics.

## Work, errors, copies, compatibility

At most256 expanded tree visits/depth16. Every complete expression and declarations string <=65536 UTF16 units AND UTF8 bytes. Complete signed finite result <=2097152 UTF16 units AND UTF8 bytes, streaming counted before final deep copy. Existing MeshMaterialError retained: native admission INPUT/IR/SYNTAX/TYPE/RANGE/BUDGET/UNIFORM and real spans/causes; new local RANGE/BUDGET/IR uses spans0/0, no fabricated cause. No catches replace valid native causes. Result deeply frozen plain data, no caller alias, no typed buffers/caches/DOM/GL/GPU handles. Two calls own separate graphs. Export namespace adds ONE function; type-only ONE DTO; existing public profiles/versions remain unchanged.

## ONE acceptance flow and stages

Affected GPU TypeScript/library build, then ONE actual ordinary-source/emitted/public API/full-original-file/cold flow. Compile the actual two-axis native gradient and a native constant; lower them through the new public API; independently pin the axis names, typed expression text, Float32 literal representation and64-byte ordered layout; save complete original IR plus WGSL/result; reopen and reconstruct cold without output-derived scoring. Check legacy refusal, generic/wrong native domain, source/IR tampering, own getter refusal without invocation, proxy raw cause, and actual F32 underflow; retained successful files/IR stay unchanged. This is source/API/file qualification, never device shader compilation or pixel proof. Keep first failures/repairs and exact clean parent/head/results/support limits. No completed legacy/native GLSL qualifier or broad unit/reader/archive/parity/gallery/performance campaign.

Native implementation -> affected build -> ONE source/API/file flow -> immutable handoff once to sole Integration and actual dependent consumers. Integration adoption, future native UV01 whole program/frame/runtime, device/pixels/lifetime/Viewer/Editor files/publication remain distinct. #1512 original target52215 automatic denial/manual JSON/server/assets/user tab preserved; no browser/server/HTTP/CDP/alternate target retry or repeated owner question. No product merge/push/PR/release, new permanent Work/model/cadence/schedule or unrelated paused role wake.

Canonical owned Issue: [#1552](https://github.com/barocss/barocss/issues/1552).
