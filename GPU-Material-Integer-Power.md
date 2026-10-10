# Bounded integer-power material authoring

Status: native COMPLETE #1164; Integration and consumer/publication stages are separate. Before-code contract and prepared history remain below. Owner: Execute GPU. The author chooses ready work independently; this page does not establish a global priority or approval gate.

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

## Before-code freeze — Execute GPU #1164

Clean parent92c0907b729acd07201201c599929e26cdbee606, existing isolated `/Users/user/.barocss-ai/v3/wt/gpu-curve-coordinate-loss`, new branchcodex/gpu-material-integer-power. Exactly compiler/README/new material-integer-power-demo.mjs. Actual public compileMeshMaterial refused the complete intended pow source SYNTAX[78,81), while its explicit left-associated product compiled. Saved before-code.json. Parent radians1152 is now actually integrated and CPU-validated at1d66ae0/receipt6094008752; use its immutable source, not a replay of its native flow.

Freeze `pow(scalarExpression,unsignedNumericLiteral)` with literal parsed finite integer2..8. Existing decimal/exponent spelling accepted (2.0,2e0); parentheses around the BASE remain ordinary expressions. Exponent parentheses, unary signs, locals/uniforms/computed expressions, missing/extra arguments and color bases refuse TYPE at pow UTF16 token. Literal0/1/9/fractional values refuse RANGE at pow; existing out-of-literal-bound1001 refuses RANGE at numeric token. Unknown identifiers keep existing TYPE identifier span; unchanged syntax/parser limits still apply. Bare pow locals/uniforms remain valid.

The literal exponent is parsed and charged once, then discarded as authoring metadata. For a base IR subtree of size s and exponent n, charge n*s+n total nodes for this operation: the original base plus one parsed exponent, n-1 copied base subtrees and n-1 generated multiplies. Result IR has n*s+n-1 nodes. Definition expansion budgets retain their existing cumulative work, including this parsed metadata charge; do not equate work budget with final IR node count. Expand exactly left-associated n base copies. Each multiply uses all four interval endpoint products and the existing intermediate abs<=1e6/depth16 guard. No even-power correlated range optimization. IR0/profile mesh-opaque-fragment-v0/public54exports/declarations/runtime calls remain unchanged; no new intrinsic or units/frame/geometry/API/DTO. Copied frozen complete source/IR and trusted lowerer unchanged.

ONE affected build then ONE new ordinary-source/explicit publishConfig emitted-public/cold-source-IR-file flow with --source <fresh-directory>. Pair n2..8 with explicit products; expression/local/signed/nested bases, numeric spellings and valid bare identifiers; independent numeric color witnesses at0/interior/1, original Unicode/CRLF. Preserve accepted source/IR files across real TYPE/RANGE/BUDGET/IR/INPUT failures and zero getter calls. Actual cumulative work256 accepted/258 refused fixture: fifteen pow(1,8) definitions cost240, fragment clamp(pow(strength,5),0,1) plus two colors and mix costs16; replacing5 with6 costs18. Actual expression depth16/17: unary-local chain12/13 then pow2/clamp/mix, within independent work and parser limits. Frozen final case counts will be reported from execution, no invented pass. No GL/browser/consumer/publication and no native provider/old flow replay.


## Native implementation complete — #1164

[Receipt6094039762](https://github.com/barocss/barocss/issues/1164#issuecomment-6094039762): clean parent92c0907b729acd07201201c599929e26cdbee606 -> a8a47ac09f217a5b8ff3377808e9e835c2b630ed, one commit/three exact owned compiler/README/newdemo paths. Actual author and committer easylogic <cyberuls@gmail.com>. FIRST Node22 GPUbuild0/705.5KiB and FIRST ONE new ordinary-source/emitted-public/cold-file flow0:44accepted44refusals/getters0/54exports/actualGL:false. No product build/flow failure, repair or replay. Candidate tracking and author freeze encountered a concurrent Wiki merge conflict; both were preserved by normal merge before code.

Nineteen primary paired sources per provider cover powers2..8, expression/signed/sin/local/nested bases, numeric spellings, bare pow identifiers and literal0/1. Exact canonical IR/trusted lowering equal explicit left-associated products; independent numeric color witnesses, Unicode/CRLF and saved cold source/IR reconstruction pass. Three additional controls per provider accept work256/depth16/intermediate1e6. Twenty compiler plus two owned refusals per provider preserve accepted source/IR files: realtype/literal/intermediate/conservative-range/work258/depth17/forgedIR/accessor cases. The original metadata charge and duplicated-subtree bounds remain frozen, not inferred from final IR size.

Compiler SHA256280a82930343a9279a478653539439a1597ac74f556119596c67af1ed2290dfe; unchanged declaration5026bytes/SHA2561a053e26308500aada122107823add113842a9ab0e4ba28ada51c65bf1012944. Ordinaryff12090cb37acc3578f4173319137327946da399eec716d3eb571a659ab0b188 and emittedec43f13b3632dc54d4130c6a31c7272d4830f9a7656754fd6fd0c204a067d632 are separate artifacts. Evidence evidence-material-integer-power-gpu/flow.first/actual-result.json and first logs.

One immutable handoff to sole Integration was delivered. Native compiler/source/CPU/file completion does not establish Integration validation, GL/pixels/editor/material-consumer, general GLSL/WGSL pow, global numerical error, performance or publication. No actual dependent material consumer is newly identified by this authoring slice, so no unsolicited broadcast.

Immediate next availability check at Root656bb5873b853c851c1fb4a2a063c0e71d7f842f confirms nativeCAD1147 and1148 are not ancestors. Prepared1149 and1159 remain PLANNED until those exact provider deltas are available. Denied1095/1119 and unavailable999/dynamic1003 claims remain intact. The independent source gap1164 was implemented during those waits; completed radians/smoothstep and old producer/browser flows were not repeated. No further bounded ready source gap or new preparation was established by this completion, so no timer backlog is created.


## Exact local code adoption — integration validation pending

Integration's immediate notice was independently checked at `30f1a55a838564e8389008e994f99d6939228203`, parents `06106f028b08fdb8141c10a96b729d58f311b3e2` and native `a8a47ac09f217a5b8ff3377808e9e835c2b630ed`. Native92c0907b→a8a47ac0 changes exactly three owned paths. Adopted compiler blob19faaefb624334bcef1273f5c9232e9890db11ff, README9b51a50ba4abc62bd1e69bdd6edaba7b4283c5df and newflowdeefe23bfffe212960716d3fadfb31f14a753f23 all equal native child blobs. Native1152 parent is available and has its separate bounded integrated CPU receipt.

Stage **merged; integration validation pending**. Integration announced code before its current affected build/ONE frozen CPU/compiler/file flow. GPU did not replay its completed native44accepted44refusals proof or claim those current checks passed. Source/work/depth/interval/type/copies/IR/export semantics remain unchanged. No GL/UI/pixels/editor/general pow/performance/publication claim follows. Shared inherited render/kiosk WIP stays under Integration ownership.


## Integrated CPU/compiler/file acceptance complete

[Integration receipt6094087438](https://github.com/barocss/barocss/issues/1164#issuecomment-6094087438) closes1164 at exact30f1a55a838564e8389008e994f99d6939228203 for its frozen bounded CPU/compiler/file scope. FIRST current Node22 GPUbuild0/706.6KiB and ONE current ordinary-source/emitted/cold flow0:44accepted44refusals/getters0/54exports/actualGL:false. Unchanged declaration hash and actual source-only graph checked. No current failure/repair/rerun.

This supersedes the earlier integration-validation-pending stage for this gate. Native firstbuild0/705.5KiB and firstflow0 are retained separately; current706.6KiB reflects current transitive source. Code, public syntax/IR/work/depth/range/ownership and cold files are integrated-validated. GL/UI/editor/general pow/global floating-point error/performance/publication remain outside this acceptance. GPU did not replay either native or integrated flows.
