# Native constant-coordinate reproduction

Issue [#1217](https://github.com/barocss/barocss/issues/1217).

Status: planned concrete defect repair; final native parent and D1/ownership/compatibility contract must be frozen by Execute CAD2 before implementation. Parent product requirements #503/#535. This does not reorder active #1215 multi-span stored-UV classification.

## Actual failure and scope

[#1212 first-failure receipt](https://github.com/barocss/barocss/issues/1212#issuecomment-6095775036) at native8da2d687 records a valid degree1 Curve with knots[-3,-3,9,9], poles[[9,6,0],[-3,6,0]], weights[1,1]. At parameter-1 the unchanged rational evaluator returned [7,6.000000000000001,0]. Its second stored coordinate is identically6; an unchanged original Support with V[-2,6] then genuinely refuses that output. Saved original data/first logs remain in evidence-multispan-vlinear-trim-cad2, including nonuniform_v6_guard.actual-uv-domain-refusal.json. Current trim positive fixture uses a disclosed different domain V[-2,2]; it does not repair this numerical limitation.

Read-only source audit finds factor-times-coordinate accumulation followed by independently accumulated denominator division in packages/barocss-cad/src/math.ts. No matching constant-coordinate evaluator repair Issue was found in targeted all-state searches. #1212 retains the limitation and #1215 explicitly leaves evaluators unchanged. A constant-coordinate coefficient invariant is a concrete native reliability requirement, independent of broad accuracy/performance campaigns.

## Bounded functional contract

Owner Execute CAD2. Candidate owned paths: packages/barocss-cad/src/math.ts; derivatives.ts ONLY if needed by the author-frozen D1 consistency contract; README; one new examples/cad-nurbs/native-constant-coordinate-demo.mjs. No shared/root/lock/manifests, unrelated renderer/Loader/editor/provider or historical evidence edits. Sole Integration adopts one exact immutable native range. Existing source-first development and compiled public JS/types remain.

For an admitted Curve or Surface whose entire relevant authored control coordinates on an axis are identical by Object.is, native point evaluation must reproduce that coordinate exactly at valid original parameters. Preserve uniform signed zero explicitly. Do not classify a nearby nonconstant axis as constant by tolerance. Freeze global-pole versus local-active-span detection before code; the minimum required full-original constant case is explicit, and additional local-span support must be separately specified. Preserve actual denominator/weight/domain/admission validation before returning any result. Invalid original caller coordinates still refuse; no clamp, tolerance-expanded domains, edited knots/coefficients or replaced source is authorized.

D0 and public D1 point behavior must be consistent. Freeze which shared math and derivative functions are affected, exact zero derivative semantics and signed-zero behavior, native C0 derivative refusals and work/error accounting. A bounded constant-axis path is a design candidate, not an implemented or proven fix. The author chooses the implementation after source inspection.

Preserve API names, original source bytes/models/IDs/domains/control data and admitted schema versions. Document intentional changed new-head evaluation bits and their effect on exact owned reports or previously saved artifacts. Old receipts/files stay immutable; do not claim every old owned validator remains bit-identical or regenerate earlier originals silently. Portable Arc/section/trim validators keep their actual authority rules. If a concrete consumer compatibility change appears, link its actual follow-up before a handoff; no blanket all-entry campaign.

## One actual acceptance flow before qualified handoff

After choosing a clean immutable parent and committing only owned paths, run affected CAD build and one dedicated real source/API/file/public-emitted flow:

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/native-constant-coordinate-demo.mjs --output <new-owned-evidence-directory>
```

Freeze actual supported Node runtime, path, source pins, public entry and commands before execution. Load unchanged saved V6 original source and domain, check exact V6 at the already recorded parameters, and rebuild its actual section/trim to demonstrate that this particular domain failure is removed. Any other remaining refusal retains its actual cause and is not relabeled success. Preserve source/control/knots/weights/IDs/sign bits and cold files.

Include unequal positive rational weights, both coordinate signs, uniform signed zero, a nearby nonconstant axis and equivalent Surface point/D1 consistency cases. Independently known constant coefficients are the oracle; no expected values learned from observed output. Direct caller V=6.000000000000001 into the unchanged Support must still refuse. Genuine C0 derivative refusal remains unchanged. Record old/new numeric bits and file/report differences as new-head evidence. Preserve first failure and repair only a concrete failure before repeating the same short flow.

Native implementation/build/actual flow, local adoption, current integration/consumer acceptance and publication remain separate. Broader unit/reader/packed/archive/full-repository/gallery/performance campaigns remain deferred. No Solid/Boolean/global floating/manufacturing/complete CAD qualification follows from this repair; no npm/product push/PR/deploy/release authority is added.
