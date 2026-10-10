# Public CPU authored-material color evaluation

## Product need and actual providers

GPU compiles, reconstructs, validates, binds and lowers material programs, but examples and authoring helpers still implement private color evaluators. A public CPU color-inspection API is useful for own editor/material tools under [#1049](https://github.com/barocss/barocss/issues/1049) and independent library use [#660](https://github.com/barocss/barocss/issues/660). All-state material-evaluate/CPU-color searches found no matching leaf. This adds a real library capability without a new renderer or Shader Work.

Existing internal `validateMeshMaterialBinding`, `validateEngineUVMaterialBinding` and `validateEngineUVRepeatingMaterialBinding` reconstruct actual source, canonical IR and resolved uniforms. Reuse them internally. Do not expose those internals, fork the grammar, reinterpret source or accept arbitrary callback/node programs. Original denied graphics/#1095 and renderer #1183/#1184 gates remain separate.

## Planned API and precise semantics

Proposed `evaluateAuthoredMaterial(input:unknown):AuthoredMaterialSample`, error/diagnostic enum and public result types; GPU freezes the actual names/schema before code. Exact input fields `material,uniforms`; `uv` is required only for the UV/repeating profiles and forbidden for legacy mesh material. Dispatch from exact own format/version/profile and run the real binding validator. Only complete admitted existing MeshMaterialIR / EngineUVMaterialIR / EngineUVRepeatingMaterialIR is accepted.

Resolve up to16 declared own finite uniform overrides within declared min/max; missing values use the existing declared default and unknown names refuse. Explicit dimensionless UV is a current-realm dense finite two-number tuple within[-1000,1000]. It is an inspection input; never overwrite original geometry UV or renderer bindings. Freeze UV signed-zero policy and inherited uniform-zero normalization honestly.

Evaluate actual canonical IR: literals/linear-color constants/uniforms/UV, unary+/- and binary+/-/*, sin/cos/clamp/color mix and repeating-only fract=x-floor(x). Existing expanded abs/min/max/radians/pow/smoothstep/scalar mix/literal division use their canonical nodes. Match trusted lowerer's final linearRGB clamping to[0,1]; finite and visit guards apply. Output is binary64 authored color inspection only: no lighting/gamma/alpha/texture/scene sampling, rendered color, bitwise GPU/transcendental or source-native geometry certificate.

Fresh deep-frozen result carries an explicit format/version/binary64 profile, exact original source/canonical material, resolved uniforms, null-or-explicitUV and linearRGB. Retain cause and actual material diagnostic code/start/end; do not invent improved old offsets. Proposed codes INPUT/BUDGET/PROFILE/MATERIAL/UNIFORM/UV/NUMERICAL have bounded messages. Reject malformed/accessor/cyclic/symbol/foreign/nonfinite/forgedIR requests without getter evaluation. Snapshot/reflection precedence must match real inherited guards, not nonexistent pre-enumeration protection.

## Limits, ownership and before-code freeze

Keep compiler/binder source65536bytes/tokens4096/uniforms16/locals16/nodes256/depth16/intermediate1e6 and snapshot8192values/depth24/array256 limits unchanged. One source reconstruction/binding validation and one bounded≤256-node evaluation per call; no hidden clock, global cache, DOM or GPU allocation.

GPU owns new `src/material-evaluation.ts`, additive index/README and one `examples/gpu-scene/material-evaluation-flow.mjs` (proposed four paths). Preserve #1095/#1297 renderer claims; no kernel/backend/root/lock/dependency/editor changes. Before code freeze clean immutable parent, exact APIs/types/profiles/defaults/UV/error/copy/work/path limits and literal first flow. Up to three disjoint helpers; primary composes shared files/builds/runs. Module chooses ready order, Integration alone serially adopts.

## One meaningful native checkpoint

Affected GPU build, syntax check and ONE new public source/API/emitted/file/cold flow. Example existing syntax:
`@shader #inspect { @uniform phase:float(-1,1,0); @let amount:float(fract(uv_u+phase)); @fragment {color:mix(#000000,#FFFFFF,amount);} }`
Compile through actual repeating material provider. AtU=-.25/defaultphase0 expect[.75,.75,.75]; phase.5 gives[.25,.25,.25]; integralU/phase0 gives[0,0,0]. These controls are proposed, not executed here. Include bounded legacy and plainUV controls, actual expanded functions/sin-radians, source edits under unchanged shaderID and independent numeric expectations.

Save full source/IR/request/sample, fresh file reopen/recompile/evaluate; preserve old input/data after wrong source/forgedIR/out-of-range requests. Preserve source comments/diagnostics/signs, using explicit sign encoding when ordinary JSON normalizes-0. Record first failures, immutable head/parent/actual publicJS/types/import and bounds. No old-flow replay, browser/server retry, full unit/reader/archive/packed/parity/workspace/Review campaign.

Native evaluator/adoption/editor use/current #1254/#674 and actual graphics/registry publication remain separate. No product push/PR/npm/deploy/release.

