# Bounded integer-power material authoring

Status: prepared functional candidate; no implementation or executed pow support is claimed. Owner: Execute GPU. The author chooses ready work independently; this page does not establish a global priority or approval gate.

## User task and existing gap

A material author wants a cubic intensity or fade curve without repeating `strength*strength*strength`. Example intended syntax:

```css
@uniform strength:float(0,1,0.5);
@fragment {
  color:mix(#000000,#FFFFFF,pow(strength,3));
}
```

At inspected shared `75d6469a7b950283a9a424491c6a664867b77697`, the material parser has no pow call branch. Existing float multiplication IR and trusted lowering can express this operation. A bounded read-only helper identified this real grammar gap; no producer/demo/browser replay was run. All-state pow/integer-power/material-exponent Issue searches found no matching leaf; #1119 is an unrelated renderer resource description. Smoothstep and radians native implementations are preserved, not repeated.

## Functional scope and ownership

Only `packages/barocss-gpu/src/mesh-material.ts`, additive GPU README and one new `examples/gpu-scene/material-integer-power-demo.mjs` are owned candidates. GPU freezes the exact clean author parent and paths before code, preserving native1152/radians and other compiler changes. No shared/root/lock/manifest/provider/editor or new shader engine.

- Intended public authoring form: `pow(floatExpression, numberLiteral)`, whose parsed value is an integer2..8 under the existing numeric token grammar. No computed, uniform, negative, fractional, zero or one exponent support in this slice; exact refusals must be frozen before code.
- Base uses existing admitted scalar expression rules. Vector/color/boolean bases refuse explicitly. Do not reserve a formerly valid bare variable/local named pow; only the function-call position gains this interpretation.
- Expand to the exact existing left-associated product of n copies: `((base*base)*base)...`. Do not introduce a pow IR node, schema/version/export/profile change, caller GLSL or a copied external implementation.
- Charge each duplicated base subtree and every one of n-1 generated multiply nodes. Preserve existing depth16/work256 and conservative intermediate rangeabs<=1e6 admission. No correlated-bound/even-power optimization, silent clamp, relaxed bound or budget.
- Preserve complete authored source, current diagnostics/UTF16 spans, data ownership and existing trusted lowerer. Accepted IR must equal the explicit repeated-product control, including finite range refusals.

This is bounded integer authoring convenience, not general GLSL/WGSL pow, fractional gamma, dynamic exponent, whole shading-language parity or rendered acceptance. Wider scalar math remains separately tracked in the GPU language roadmap.

## Observable prototype completion

After exact before-code freeze, run one affected build and one new ordinary-public source/emitted-public/cold-file flow:

```sh
pnpm --filter @barocss/gpu build:library
node examples/gpu-scene/material-integer-power-demo.mjs --source OUTPUT_DIRECTORY
```

The new flow must actually compare original pow sources and explicit products for2..8, an admitted expression base, independent0/interior/1 witnesses, and existing original source/copies/cold IR/lowering. Exercise real wrong-type/literal/range/work/depth refusals and unchanged bare-name compatibility. Fix exact commands, public maps and expected diagnostics at the author freeze; no invented successful run or numeric count is recorded here.

Native completion records exact immutable SHA/parent, actual limits and first outcomes. Use `actualGL:false` for CPU preparation; do not bypass current genuine browser-policy denial or substitute another target's GL result. Sole Integration adopts once and immediately announces code availability; later consumer/editor checks and broader numerical/release validation remain separate. No product push/PR/npm/deploy, broad suites/readers/packed parity, Review or extra Work/schedule.


## Tracked candidate

[Issue #1164](https://github.com/barocss/barocss/issues/1164) was created after Wiki preparation d0446ba/published2dfb136 and the duplicate checks above, assigned to easylogic. The GPU author owns the exact before-code parent/diagnostic/public API/one-flow freeze and selects its own ready order. Radians #1152 is now code available at local1d66ae0a; current validation remains separately pending. Native92c0907b and its first failure are retained. No pow implementation or executed acceptance is inferred from Issue creation.
