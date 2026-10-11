# Issue1454 selected contract

https://github.com/barocss/barocss/issues/1454

# Bounded authored pure float functions — before-code contract

Owner Execute GPU. READY native compiler work. Accepted parent515aabfe4b848f9eb6e9e45ba94b1e21724bfce7. Isolated codex/gpu-material-pure-float-functions. No new permanent Work, kernel, renderer, public export or IR node.

## Need and existing capability

Direct human requested reusable pure functions, alongside a wider future language. Actual public emitted control in evidence-native-surface-uv01-shader-source-gpu/material-function-control-probe.json admits duplicated U/V typed locals and mix. Proposed @fn source refuses SYNTAX Expected fragment at UTF16[28,30]. Manual composition works; naming one parameterized formula for U and V is the bounded missing authoring feature. All-state title searches pure/material function/function find existing manual1305 but no authored function card. Existing builtins, locals, scalar/color mix/smoothstep/pow/division remain controls and are reused.

## Exact syntax, scope and types

```
@shader #reuse {
 @uniform amount:float(0,1,.25);
 @fn fade(t:float(0,1)):float(t*.5+.25);
 @let u:float(fade(surface_u01));
 @fragment { color:mix(mix(#000,#fff,u),#F00,fade(surface_v01)); }
}
```

Uniform declarations, then zero to eight function declarations, then existing locals, then fragment. Exact function declaration @fn NAME(PARAM:float(MIN,MAX)):float(EXPR);. One float parameter, one float result, one expression body. Names ASCII1..32. Signed finite bounds within±1000, MIN<=MAX. Zero-width interval allowed. No default/named argument, multiple parameter, color/vector/bool/unit return, block statement, overload/import/mutation/recursion. Functions cannot call authored functions, including earlier ones; builtins retain their existing profile support and limits. Function bodies resolve only their one parameter and permitted builtins/literals. No ambient uniform/local/coordinate/function capture. All definitions, including unused ones, are parsed/type/range/budget checked before fragment. Names cannot collide with uniforms, functions, active coordinate names or builtin/type names (rgb,pow,sin,cos,mix,clamp,abs,min,max,smoothstep,radians,fract,float,color). Parameter cannot shadow any such name, declared uniform/function or its own function. Local cannot collide with authored function; old no-function local rules retained. Duplicate function declarations refused.

Calls are NAME(EXPR), available only after all function declarations, in locals/fragment/call arguments. Argument float and its conservative inferred interval wholly inside declared bounds; no implicit clamp/widen. No function as value. Nested call arguments allowed under existing depth/work caps; definition bodies cannot call authored functions. Unknown calls retain existing SYNTAX. Declaration order exact; @fn after local or uniform after @fn refuses. Plain identifier parameter only resolves in its private body scope.

## IR, authority, units, copies and compatibility

Source sugar in all four existing material compiler profiles; no public API/type/export/IR/profile/version/layout changes. Complete original source/spelling/comments/UTF16 ranges retained. Expansion preserves exact existing arithmetic operation order, color decode, builtin expansion and lowered shader strings for equivalent expression. No runtime function call/parameter uniform/GLSL function emitted. Private definition parameter representation cannot escape canonical IR, source reconstruction, DTS, lowerer or evaluator. Reparse original bounded body with caller Term substitution; definitions checked at declared interval and actual calls rechecked at actual argument interval. Canonical numeric zero remains+0; authored -0 spelling retained. All material floats/UV remain dimensionless; no physical CAD unit/frame/geometry/identity changes. Existing compile/validate/lower/bind/evaluate APIs reconstruct authored source using this parser; evaluator only its actual supported profiles, no new native evaluator claim. Existing ordinary owned frozen IR/results and reflection rules stay unchanged.

## Work and diagnostics

Existing source64KiB, tokens4096, uniform16, local16, total expression work256, expression depth16, parse nesting16, literals±1000 and intermediates±1e6 unchanged. Eight functions maximum. Definition validation counts existing expanded expression work, including each placeholder reference once. Actual argument parsing counts its full work once even if unused; each body parameter reference additionally charges its FULL argument subtree, plus all ordinary body/builtin expanded work. Conservative work includes unused declarations, revalidation and duplicate substitutions; no hidden uncharged expansion or raised limits. Nested argument calls consume original parse depth; replayed body uses caller nesting+1 and actual substituted Term depth. Charge before copying oversized references. No runtime evaluator/kernel budget change. Errors existing SYNTAX/TYPE/RANGE/BUDGET bounded; declaration/body errors use original definition token spans, call arity/argument range/type uses call-name span; replayed body errors use original body span. No fabricated generated source offsets. Wrong arity TYPE; forbidden capture TYPE; authored call in body SYNTAX; invalid bounds RANGE; collisions TYPE. Prior source/IR/request/files retained by acceptance flow; compiler alone owns no accepted renderer state.

## Ownership / ONE acceptance / stages

Exactly THREE paths: packages/barocss-gpu/src/mesh-material.ts, packages/barocss-gpu/README.md, NEW examples/gpu-scene/material-pure-float-function-flow.mjs. Root owns README/final evidence. Parser worker only mesh-material.ts; flow worker only new example; auditor private evidence only. No simultaneous file writes; preserve others. No index/other shaders/native providers/evaluator/package/root/lock/static/policy/CAD/Interop changes.

Affected GPU build, syntax, ONE meaningful actual source/public API/emitted/file/cold flow: same ramp over native U/V compared with independently authored manual expressions, all four profiles, exact canonical expression/lowerings/source retention/default/update/bind/evaluator where supported; complete files then genuine fresh source and emitted reopening. Refuse wrong arity/type/range/capture/recursion/ordering/collision/depth/work/forged IR while preserving prior files. Inspect public DTS/export compatibility with fixed parent, and bounded getter/reflection controls. No old campaign replay. First actual failure and narrow repair preserved, exact clean parent/head/blobs/result hash recorded, immutable handoff once soleIntegration and actual Material consumers. Source native completion, code adoption, actual linked shader/frame/pixels/consumer/publication are separate. Native shader1449 code adoptedff21085e; no new native evaluator or browser access inferred. Original52215 denial and host, #1443 interaction, #1445 authored lights, paused629/render-kiosk/Release0.12.2 preserved. Immediately assess next owned bounded implementation after handoff.
