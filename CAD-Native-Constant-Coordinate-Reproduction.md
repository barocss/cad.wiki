# Native constant-coordinate reproduction

Issue [#1217](https://github.com/barocss/barocss/issues/1217).

Status: native complete at `b6af407d8b7b3ec9e073f7c1ff7100c23eeff4c4` for #1217. FIRST affected build and FIRST genuine source/file/public-emitted flow passed. The qualified native delta was adopted once at local merge `673ac26f95fe9f36088f741eaf365d3c400893ac`; integration validation pending. Current-root/consumer validation and publication remain separate. Original before-code history and first failure below are retained.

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


## CAD2 author freeze before code

## CAD2 frozen implementation contract for #1217

This is the existing concrete defect Issue. #1215 is native complete at `662e8486154667fe98bb796839bb8bb331c990ea` and locally merged at `e77d4142d315942647ff65f922dd36e6a447976b`; integration validation remains pending. CAD2 chooses #1217 next without that wait. Exact immutable native parent is `662e8486154667fe98bb796839bb8bb331c990ea` in the existing owned managed checkout `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`.

### Owned paths and unchanged contracts

Exactly four paths: `packages/barocss-cad/src/math.ts`, `packages/barocss-cad/src/derivatives.ts`, `packages/barocss-cad/README.md`, and new `examples/cad-nurbs/native-constant-coordinate-demo.mjs`. No public export/API name, DTO field, schema version, source compiler, knots, weight/coordinate/domain admission, model/object identity, root/lock/policy, other provider or historical receipt changes. Primary owns math/D1/README and the final build/flow. One helper owns only the new demo; a second is read-only static math review. No new Work or supervisor.

### Exact invariant and evaluation order

Only a GLOBAL full-original authored coordinate invariant is admitted: every Curve pole on an axis, or every Surface pole in the entire grid on an axis, must equal the first original coordinate by `Object.is`. No tolerance, nearby-coordinate grouping, numeric `===` zero folding or local-active-span extension. Uniform `+0` and uniform `-0` retain their distinct original point bits. Mixed signed zeros, local-only constants and any unequal coordinate retain the previous floating computation on that axis.

D0 changes belong in private `curvePoint` and `surfacePoint`, which are used by public evaluation and samplers. FIRST complete the existing validation, basis, weight accumulation, coordinate accumulation and `project(sum,weight)` including every existing positive finite denominator/output check. THEN inspect all original poles and replace only a proven globally constant point axis by its exact original coordinate. All nonconstant axes retain the exact old values and arithmetic order. No early return or corrected value may bypass an old refusal.

D1 Curve FIRST completes the old validation, `basisD1`, every finite accumulation, legacy point projection, and quotient derivative using that LEGACY point. Surface D1 likewise completes projection, then BOTH quotient `du` and quotient `dv` in their existing order. ONLY AFTER all of these succeed, apply the same global Object.is invariant: point axis becomes the original bit value; each constant derivative/du/dv axis becomes exact generated `+0`. Nonconstant derivative axes remain exactly the legacy results. Original C0, invalid caller parameters, degenerate/underflowed denominator, weight/coordinate admission and finite derivative errors retain their current causes before any override.

Use small private in-file loops; no new public helper or import cycle. A Curve scan uses at most 3×64 comparisons; a Surface scan at most 3×256, after existing native work. Existing reports continue counting actual API calls; no new report schema or fabricated arithmetic count is added. No performance/global-error qualification follows.

`evaluateCurveD2` and `evaluateSurfaceD2` already reuse D1 point/first partial data, so those output bits and dependent second-derivative numeric results can change. Their implementation is not edited. This child does NOT claim exact constant second derivatives, unchanged D2 numerics, global floating accuracy, curvature or regularity certification. The narrow guarantee is D0 and D1 constant-axis reproduction after unchanged admissions.

### Saved artifacts and compatibility

Original #1212 V6 first failure, source, domains, knots, poles, weights, IDs and files are immutable. The exact original support remains U[-3,9]/V[-2,6]; the disclosed positive V[-2,2] case is not substituted for it. Pin original failed section request, recorded V6 witness/coordinates and one prior accepted nonuniform trim by SHA256 in `/Users/user/.barocss-ai/v3/evidence-native-constant-coordinate-cad2/source-pins.json`.

Before any new build, preserve all 342 emitted JS/declaration files from exact parent `662e8486`, verifying their previous closure hashes, under `parent-emitted` with an evidence-only ESM package marker. No product manifest or package install changes. This actual old own-engine runtime is used only for bounded old/new bit comparisons inside the one new flow; no old producer demo or reader campaign runs.

Constant-axis point/derivative bits intentionally change where old accumulation rounded or lost signed/subnormal zero. Exact owned native observation/report snapshots generated by an older runtime may therefore refuse whole-result comparison under the repaired runtime even when their source is valid. Test one preserved original accepted nonuniform trim and report its actual new-head validation outcome. Do not rewrite its file, silently mutate old observations, imply every old validator is bit-identical, or bypass any validator. If rebuilding current data is needed, reopen unchanged original source/requests and create a separately saved new result; both histories remain. Concrete compatibility evidence and necessary source-regeneration guidance stay in this existing Issue before handoff.

### Pinned primary acceptance commands

After a clean committed repaired HEAD, with bundled Node24.19.0 at `/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin` and `REPO_DEPS_ROOT=/Users/user/.barocss-ai/v3/integration`:
```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/native-constant-coordinate-demo.mjs --output /Users/user/.barocss-ai/v3/evidence-native-constant-coordinate-cad2/demo-output
```
Exact HEAD, command arrays, stdout/stderr/exits and emitted closure are recorded before/after execution. Preserve the first failure/output/runtime before any concrete repair; same bounded flow may retry only at a new clean commit and distinct output directory.

ONE genuine source/API/file/cold/public-emitted flow must load the pinned original failed V6 request/source, reproduce old [7,6.000000000000001,0] at t=-1 with the preserved parent runtime, and obtain exact V6 with repaired source and emitted APIs at all recorded representative parameters. Rebuild actual #1201 section and #1212 trim on the UNCHANGED original V[-2,6] source/domain; retain any other actual refusal instead of relabeling it success. Preserve all original source/model/coefficient/domain/ID bits and save the full new section/trim/request/UV/report separately. Newly rebuilt owned validation must pass if the original family is admitted; the dedicated flow exposes any remaining actual blocker.

Independently known coefficients are the constant oracle. Include unequal positive weights, positive/negative constants, uniform signed zeros, representable subnormal constants, a neighboring nonconstant coordinate, mixed-zero/local-only cases that retain old results, Curve and Surface D0/D1 consistency and direct sampler inheritance. Verify exact `Object.is` reproduction and generated +0 first derivatives, with nonconstant components equal to the old runtime. Caller Support V=6.000000000000001 must still genuinely refuse; exact C0 D1 and invalid weights/domain cases must still refuse. No clamping, expanded domain or expected values learned from a new observed result.

Cold compile complete original and newly authored test sources; signed-zero-preserving JSON, per-file 1048576 UTF16/UTF8 cap, immutable prior bytes and caller data. Source-only bundle and actual publishConfig compiled entry must run the same bounded cases; existing public declaration names remain available. Parent/new bit evidence, one old-owned replay outcome, current source reconstruction and typed refusals are saved. No broad unit/readers/packed/archive/Node-matrix/fullrepo/gallery/performance/Review/verify-local campaign.

Native fix, exact local merge, current-root/consumer validation and publication remain separate. Sole Integration adopts one qualified immutable delta once. Planner receives the actual API/numeric/ownership/compatibility limits and supplies GPU/Loader notices. General B-Rep/intersection/trim/cap/material Boolean, embedding, manufacturing, STEP and commercial parity remain under #503/#535 and are not completed by this repair. No model, schedule, product push/PR/npm/deploy/release action.


## Native repair completed: original V6 retained

Exact native range `662e8486154667fe98bb796839bb8bb331c990ea` → `b6af407d8b7b3ec9e073f7c1ff7100c23eeff4c4`. One local commit, four frozen owned paths, 198 additions and 7 removals. Clean checkout `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`, branch `codex/cad2-native-constant-1217`. Author and Committer are both `easylogic <cyberuls@gmail.com>`. Existing API names, declarations, DTO/schema versions, source compiler, admission profiles, original sources/IDs/knots/weights and other provider code remain unchanged.

FIRST affected build and FIRST dedicated real source/API/file/cold/public-emitted flow both exited 0 at the clean repaired head. No native first failure occurred for #1217. Exact commands:
```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/native-constant-coordinate-demo.mjs --output /Users/user/.barocss-ai/v3/evidence-native-constant-coordinate-cad2/demo-output
```
Node24.19.0 from the bundled runtime; `REPO_DEPS_ROOT=/Users/user/.barocss-ai/v3/integration`. Exact checkpoint, first stdout/stderr/exits, 342 new emitted JS/declaration hashes, original source pins, hash-verified archived parent runtime and full handoff are under `/Users/user/.barocss-ai/v3/evidence-native-constant-coordinate-cad2`. All historical inputs and 342 parent emitted files remain unchanged. There are 61 new output files; largest is 217237 bytes, within the 1048576-byte/code-unit file cap.

### Actual repaired result

Loaded the original saved failed Source0 request, with U[-3,9] and V[-2,6], unchanged complete original Models, selected Surface/Plane, siblings, sign bits and IDs. At all five recorded representative parameters, original constant V6 is reproduced exactly. At t=-1, old own-engine output `[7,6.000000000000001,0]` becomes `[7,6,0]` in both the source bundle and actual public compiled entry. No Vmax2 substitution, coordinate clamp, tolerance or domain expansion was used.

Actual #1201 section and #1212 trim rebuilt on this ORIGINAL V6 domain. Whole native ownership validation, cold source/request/result/World/UV files and public emitted reconstruction passed. The new original V6 trim has 63 actual observations and the same six logical vertices, seven World edges and two opposite shared-cut uses. Whole coefficient-model edge gap is 2.979098449410837e-15 mm; maximum local observed point gap is 7.105427357601002e-15 mm. Actual D1 evaluated/refused counts remain per provider: World54/9, UV60/3, Support56/7. These local observations are separate from coefficient-model proof and do not certify global floating evaluation or manufacturing.

Six constant families (+6, -6, +0, -0, positive/negative smallest subnormal) passed with unequal positive Curve/Surface weights. Points preserve exact globally authored bits; constant D1 derivatives/partials are generated +0. Curve and Surface samplers inherit the repair. In the observed records, ±6 lost one-bit overshoot, uniform -0 changed from +0 to its authored sign, and some Surface subnormal losses were corrected. Three exclusion families (nearby nonconstant coordinate, mixed signed zero, local-only constant span) and all tested nonconstant axes remain bit-identical to the hash-pinned old runtime.

Sixteen genuine native refusals passed in each source/public runtime, retaining the old causes: C0 D1, invalid weights, invalid/NaN/outside domains, underflowed denominator, unrepresentable D1 distance and finite arithmetic before override. Direct caller V=6.000000000000001 into the original Support STILL refuses. All legacy projection and D1 quotient checks happen before restoration; no constant shortcut masks them.

### Compatibility evidence and unrun consumers

The ONE pinned old accepted #1212 nonuniform V[-2,2] whole owned trim was actually accepted by the repaired runtime. Its bytes and observation data were unchanged; no regeneration was performed. This is one artifact result, not universal old-report compatibility. Constant-axis D0/D1 numerical bits intentionally change in other inputs. Strict older owned observation snapshots can still refuse whole reconstruction; preserve them and reopen original source/requests to create separately saved current results when actually needed.

Loader #1213's 14 immutable #1201 section files and planned #1222 consumer operations remain UNRUN here. New source reconstruction and the one old trim pass do not establish their saved-artifact acceptance. Their files were not stripped, normalized or regenerated. Any observed consumer refusal must retain its real cause and be resolved under its existing scope before claiming adoption.

D2 already consumes D1 outputs. The flow records representative old/new inherited effects, but its second-derivative code is unchanged and no exact/unchanged D2 numerical guarantee is added. No local-span constant extension, broad accuracy/performance campaign, generic B-Rep/Solid/Boolean, embedding/regularity, manufacturing, STEP, renderer/Loader acceptance or commercial parity follows.

Native repair COMPLETE for the frozen full-global D0/D1 invariant. One qualified immutable handoff now goes to sole Integration and Planner. Integration adopts the exact delta once, then reports merged availability; current-root/consumer/UI/file/recovery checks and publication remain separate. Original #1212 first V6 failure logs remain immutable. No root/lock/policy/other lane/old CAD/model/schedule/publication changes.
