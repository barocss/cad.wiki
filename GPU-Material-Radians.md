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
