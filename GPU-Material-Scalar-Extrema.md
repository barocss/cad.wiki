# Bounded scalar min/max material authoring

Owner requests continuous GPU grammar implementation. After1124 native completion/handoff, actual public min(fade,ceiling) and max(fade,ceiling) fail SYNTAX at their function token. Existing clamp(fade,-1000,ceiling) and clamp(fade,ceiling,1000) controls pass for declared[0,1] uniforms. This one scalar comparison syntax family reuses existing runtime composition. All-state GPU minimum/min-max title checks found no matching owned card; public source has no min/max support. Existing material capability/authoring remains authoritative; no new runtime kernel or editor claim.

## Before-code freeze and clean ownership

Clean native parent60f8fe43b34a2366fd513df44923b9d623fb7339 (#1124, first build/ONE source-emitted-cold-file flow0) → isolated codex/gpu-material-scalar-extrema in /Users/user/.barocss-ai/v3/wt/gpu-curve-coordinate-loss. Exactly mesh-material.ts, GPU README and new examples/gpu-scene/material-scalar-extrema-flow.mjs. Native1124 adoption is separate; this child preserves that immutable range and adds only its own delta. No Integration/shared/provider/root/lock/manifest/static/policy/renderer changes.

Accept min(float,float) and max(float,float), exactly two arguments; both conservative intervals within[-1000,1000]. Existing arithmetic/literal/uniform/local/abs/trig/scalar-mix composition remains. Bare current uniforms/locals named min/max remain valid; do not add reserved names. No colors/vectors/variadic operators/array/conditions. Whole source retained; scalar canonical zero keeps current policy.

min(a,b) expands EXACTLY to existing clamp(a,-1000,b) IR: float1000 + unary minus + clamp are3 generated nodes. max(a,b) expands EXACTLY to clamp(a,b,1000): float1000 + clamp are2 generated nodes. Each argument occurs once, so do not invent duplicate-subtree work. All generated terms charge existing256 cumulative definition/expanded nodes/depth16/parse nesting16,4096tokens,16uniforms/locals,64KiBsource and existing intermediate bounds/lowering limits. The two fixed caps make ordered clamp bounds valid for every accepted input interval.

Static result interval for min is[min(a.lo,b.lo),min(a.hi,b.hi)], and for max[max(a.lo,b.lo),max(a.hi,b.hi)]. This permits direct color-mix ratios when the entire resulting interval is within[0,1]. Existing conservative arithmetic policy remains; no global floating-point certificate. TYPE for wrong arity/type and RANGE for either argument interval exceeding±1000 use original function-token half-open UTF16 offsets. Budget/depth errors also retain actual original token.

No new public names, exported expression variants, IR0/profile mesh-opaque-fragment-v0, DTO/version/frame/units/identity/ownership/schema or GLSL intrinsic. Existing validator reconstructs complete original source and compares canonical IR; forged min/max runtime calls refuse. Copies/getter0/frozen authority unchanged.

## ONE actual new flow

Affected Node22 GPU build then one new ordinary-source and explicit publishConfig emitted-public compiler/IR/lowering/cold-file flow. No source dist fallback; actual files/provider/declaration hashes captured. Compare exact canonical expression and trusted lowering to accepted old clamp controls. Cases crossed/negative intervals and positive bounds, nested min/max/abs, locals/bare min/max names, source comments and literal division/scalar mix; direct-ratio acceptance checks separately. Independently evaluate accepted original CPU IR at representative values against Math.min/Math.max fixture expectations. Save/reopen original source/IR, reconstructed validation/caller mutation isolation and accepted snapshot retention.

Refuse arity0/1/3, colors, either out-of-bound argument, real generated work/depth overflow and forged runtime IR/getter0. Keep old inline enlarged-range control as documented min/max-specific limit evidence. Record exact first failures/repairs/results/clean parent/head. CPU evidence is not browser/GL/pixels/editor/consumer/publication. No old1124flow/producer/broad campaign replay or browser workaround.

Hand immutable new delta once to sole Integration; actual consumer only if selected. Native/currentmerged/integrated/consumer/publication remain separate. Planner only this new title/number. GPU1095/1119 claim/denial preserved. After completion inspect next actual authoring source need, without speculative cards or repeating unchanged preparation. Canonical Wiki GPU-Material-Scalar-Extrema and GPU-Product-Roadmap.

Issue: https://github.com/barocss/barocss/issues/1127
Status: READY; frozen before product code.
