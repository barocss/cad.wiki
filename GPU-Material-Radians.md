# Bounded material degree-to-radian authoring

Owner: Execute GPU. Before-code specification. Independent of pending CAD #1147 / GPU #1149. This closes one explicit authoring gap in the existing material language; it does not add a renderer or an editor control.

## Actual gap and existing capability

At clean native parent 774f5c18e6aae37474759f0080706a3ac4f0bdb5, a degree-valued uniform angleDegrees in [-360,360] cannot be written as sin(radians(angleDegrees)): actual public compilation refuses SYNTAX at UTF-16 [99,106). The same complete source with angleDegrees*0.017453292519943295 compiles. Existing sin/cos and multiplication already provide numerical computation. Only the author-facing radians(x) spelling is missing. All-state title searches for radians and material angle found no existing card. Probe sources and results are saved in evidence-material-radians-gpu/before-code.json.

## Frozen contract

Exactly radians(x), one scalar float expression, with conservative argument interval inside [-1000,1000]. Wrong arity/type refuses TYPE; argument interval outside these limits refuses RANGE. Existing intermediate +/-1e6 and source/token/depth/node budgets remain unchanged. Parentheses, signed literals, uniforms and expanded local expressions use the existing parser and accounting. Bare uniform/local radians is still legal; function-call recognition does not reserve that identifier.

The caller explicitly supplies degrees. Output is the scalar angle in radians; no implicit conversion of uniforms, scene rotate-*deg, native geometry, coordinates, units or persisted data. Conversion factor is the JavaScript Number Math.PI/180, exactly 0.017453292519943295. Canonical lowering is existing binary '*' with the original argument on the left and existing float constant on the right. Charge two generated nodes, argument subtree once, no duplicate subtree. Depth is 1+max(argument depth,1). Output interval is the positive factor times the endpoints. Existing zero normalization and full original source are retained.

IR version0 / profile mesh-opaque-fragment-v0, public API/exports/declarations, renderer call whitelist, schema, identity, native source/UV/coefficients and all ownership rules remain unchanged. No new runtime IR call or GLSL intrinsic. Half-open UTF-16 diagnostics for semantic call refusals select the original radians function token. Parsing failures keep actual parser offsets.

## Ownership and acceptance

Only three isolated product paths: packages/barocss-gpu/src/mesh-material.ts, packages/barocss-gpu/README.md and examples/gpu-scene/material-radians-flow.mjs. No root/lock/manifest/static/policy/shared checkout writes. Native parent/head will be immutable and clean; sole Integration adopts later.

One affected GPU build and ONE new ordinary-source / explicit publishConfig emitted-public / cold source-IR-file CPU flow. Compare exact existing arithmetic IR and trusted lowering, independent degree-angle numerical expectations for sin/cos, source bytes, no implicit unit conversion, bare identifiers, local/composed/nested conversion, limits and real cumulative generated-node/depth boundaries. Refuse wrong arity/color/over-range input, forged IR and own-data accessors with getter count0; preserve prior accepted IR and file bytes. Save complete original sources/IR and cold reconstruct. Exact exports/declaration hash must remain unchanged. No GL, browser, UI, pixel, performance or publication claim. Preserve first build/flow failures and repair only concrete same-flow failures.

## Stages

Before-code specification and source probe: complete. Native implementation/build/flow: next. Integrated code adoption, integrated validation, named consumer/editor adoption and publication: separate, not claimed.


## Native implementation COMPLETE — #1152

Clean immutable parent 774f5c18e6aae37474759f0080706a3ac4f0bdb5 -> 92c0907b729acd07201201c599929e26cdbee606. Implementation 23ad73f2abc37557d3fdc7487618b6054cd4ad41; example-only repair 92c0907b. Exactly three owned compiler/README/new material-radians-flow.mjs paths. Both actual author+committer easylogic <cyberuls@gmail.com>; gh easylogic verified. No product push, self merge or publication.

FIRST Node22.22.0 affected GPU build exit0 (704.0KiB) at implementation SHA. FIRST new flow exit1: the balanced numerical node-budget fixture reached the independent parse-nesting16 limit first. This was a harness boundary error, not a compiler repair. Preserved flow.first.log. Repair replaces it with fourteen 17-node local definitions plus one bounded definition and a 9-node fragment: actual cumulative256 nodes accepted /258 refused, independent depth16 accepted /17 refused. Only example changed; compiled package remains exact same implementation, so no repeat build was needed. ONE repaired same source/emitted/cold-file flow exit0:26accepted/22refusals/getters0/54exports. Logs flow.repair-budget.log and flow.repair-budget/actual-result.json.

Nine paired primary complete sources match existing explicit multiplication IR and trusted lowering exactly. Independent sin degree expectations, actual cos90 conversion, literal/signed/parenthesized/local/scalar-mix/nested input, +/-1000 bounds, bare radians identifiers, no implicit conversion, original Unicode/CRLF source, frozen IR, cold source/IR reconstruction and independent mutable saved data passed. TYPE/RANGE/BUDGET/forgedIR/accessor refusals preserve accepted IR and file bytes. Runtime calls remain sin/cos/mix/clamp; radians becomes existing float/multiply only, two generated nodes, no duplicate input. IR0/profile/exports/declarations unchanged. Source SHA256 ad26adbb8529ae7221def874e86bbcef0368958d062ed3e82a83bb36e308fd71; declarations 1a053e26308500aada122107823add113842a9ab0e4ba28ada51c65bf1012944 (matches1146). Ordinary-source SHA256 5d41deaa9b82580b9fda90bc92fe3ded486f7bd02cd8963e46ea0bc1af51e756; explicit emitted-public SHA256 652d3fc23e6e14316cac57fca44013655e103805d6c8d29947f912974c3f853a.

CPU source/compiler/lowering/file evidence only. actualGL:false. No browser/pixels, integrated validation, editor/material-consumer adoption, implicit unit conversion, native geometry change, floating-point accuracy certificate or publication. This grammar accepts an explicit degree scalar in [-1000,1000]; it does not add dynamic division or new angle types.

Next owned #1149 remains PLANNED. CAD #1147 now has a before-code frozen claim6093519732, but no native build/flow or shared adoption receipt yet. Reconcile its exact request/report/copy/limits in prepared1149; do not use the frozen claim as producer availability. Native1152 handoff goes directly to sole Integration once, with required native1146 parent included.

Native receipt: https://github.com/barocss/barocss/issues/1152#issuecomment-6093542448 . Sole Integration delivery tool accepted the one immutable handoff; recipient read/adoption is not inferred.


## Exact local code adoption — integration validation pending

Integration's immediate notice is confirmed at `1d66ae0adc64f65cda94367515f6b1b1dbc8a10b`, parents `4fe222481207afac1a2c2725f3b329e041498602` and native `92c0907b729acd07201201c599929e26cdbee606`. Native1152 range774f5c18→92c0907b contains exactly the compiler/README/new flow; all three adopted blobs equal the native child. Parent1146 is an ancestor. Stage **merged; integration validation pending**. No native build/flow replay, completed current-head checks, GL/UI/material-consumer or publication is inferred. Existing native first fixture nesting failure and example-only repair remain separate evidence.

## #1152 bounded current compiler/file scope verified — 2026-10-10

Exact774f5c18→92c0907b/two commits/three matching bases and native child blobs merged once at **1d66ae0adc64f65cda94367515f6b1b1dbc8a10b**. Current Node22 GPU build first0,4.689s/705.1KiB and ONE ordinary-source/explicit emitted-public/cold file flow first0,.421s:26 accepted/22 refusals/getters0/54 exports/actualGL:false. Existing5026-byte root declaration hash is unchanged. [Verified Root receipt](https://github.com/barocss/barocss/issues/1152#issuecomment-6094008752), [checked scope in674](https://github.com/barocss/barocss/issues/674#issuecomment-6094008762). #1152 is CLOSED for its frozen CPU/compiler/file acceptance.

radians(x) charges two old-IR nodes for x*0.017453292519943295, argument once, with scalar±1000/node256/depth16/parser16/intermediate±1e6 guards. Nine source/control pairs per provider, independent sin/cos/explicit-degree controls, bare/local/nested composition, complete Unicode/CRLF source and saved IR/cold reconstruction passed. Nodes256 accepted/258 refused and depth16 accepted/17 refused are separate boundaries. Native first build0/704.0KiB and first parser-nesting fixture failure/example-only repair remain separate. Current bundle size reflects the current source graph. No new intrinsic/schema/renderer/geometry conversion or GL/UI/pixel/editor/performance/publication result follows.

## Integrated CPU/compiler/file acceptance complete

[Integration6094008752](https://github.com/barocss/barocss/issues/1152#issuecomment-6094008752) closes1152 at1d66ae0: FIRST current Node22 GPUbuild0/705.1KiB and ONE current ordinary-source/emitted/cold flow0,26accepted22refusals/getters0/54exports/actualGL:false. Exact native compiler and unchanged5026-byte declarations checked. Native first parser-nesting fixture failure/example-only repair remain historical. This bounded acceptance does not certify GL/UI/editor/pixels/performance/release. Next independent1164 authoring freezes its own parent and flow.
