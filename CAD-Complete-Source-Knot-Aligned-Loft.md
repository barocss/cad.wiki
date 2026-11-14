# CAD: knot-align complete original sections before a rational Loft

Tracked implementation: [#1373](https://github.com/barocss/barocss/issues/1373). Planned scope and actual implementation receipts remain separate.

## Functional gap and actual dependencies

Construct a Loft from three original sections with unlike knot bases while preserving their complete source assets. Existing #1014 aligns only two degree1..3 native sections. #1139 admits independently weighted sections but requires common exact degree/count/knot/domain and U poles<=16. #1316/#1341 scalar edit graphs do not perform structural refinement. Fresh all-state alignment/Loft searches found no matching complete-source three-section leaf.

Planned child of #537 SURF-04/#534/#503/#660. Actual #1353 insertSourceCurveKnot/whole validation is adopted at d9a4a620; actual #1139 buildPiecewiseRationalLoftSurface is available. This constructor does not wait for #1363 Surface insertion or change its scope. Preserve active CAD claims and owner-selected order.

## Proposed public construction contract

Proposed buildSourceKnotAlignedLoft and whole validator/types/errors. Exact names, fields, parent, paths, limits, input identities, work accounting and one flow are owner-frozen before code.

Three COMPLETE literal Source0 assets, selected positive rational Curves of the same degree1..5 and original domain bits. Keep unrelated Curve/Surface siblings, Model metadata/order/source text/comments and signed values. Native source insertion has its own selectedXYZ±10000mm/initial<=63/final64/knots70/Source262144 profile; Loft has the stricter alignedU<=16. Never infer a larger Loft capacity from the writer or insertion helper.

Compute a deterministic union of original interior knot multiplicities. Refuse incompatible degree/domain, numerical-equal conflicting zero bits, inadmissible native source or an aligned basis exceeding16 BEFORE partial public result. Apply only the missing knots through the actual #1353 constructor in a frozen order. Retain every full insertion receipt and original/refined source; no selected-only serialization, degree elevation, reparameterization, weight normalization or silent cap/ID repair.

Freeze selected original qualified IDs versus generated construction IDs against the actual #1139 requirements. Original sources/IDs cannot be silently renamed. Any necessary new construction-copy IDs must be explicit, collision-checked and mapped to their original qualified sections; otherwise refuse with an honest dependency/profile boundary.

After all three stored refined Curves have the same actual basis, invoke the actual rational Loft constructor with ordered caller V stations. Retain original/refined assets, namespaces, generated construction source, whole Loft receipt, reports and independent copies.

## Numerical and quality boundary

Each insertion's exact IDEAL homogeneous identity is separate from its actual rounded stored coefficients. The Loft interpolates the admitted refined section data under the existing native profile; do not claim exact equality to original floating curves from ideal algebra alone. Record local original/refined point and admitted/refused D1 evidence, coefficient rounding and C0 state truthfully. PiecewiseV1/C0 is not smoothG1G2, topology/Solid, global error or manufacturing quality.

This is a construction/owned-result API. A structural feature graph/editor node, unlike-degree alignment and wider/smooth Loft remain separate follow-ups under537/533. No automatic #1316 transaction or editor support is declared.

## Ownership and bounded work

CAD owns new native leaf/private helper only if necessary, additive index/README and one fresh cad-nurbs demo. Reuse trusted existing compiler/source writer/refinement and Loft providers; no external kernel or parser fork. Primary owns exports/final gates; helpers own disjoint construction, full-source example and bounded independent controls.

Measure/freeze the maximum insertions, direct calls, aggregate UTF8/UTF16/file/own-value/depth/array bounds and complete retained chain size before code. Multiple valid2MiB insertion results do not automatically fit a new wrapper. New aggregate-budget refusal keeps all caller originals unchanged, without dropping source/receipts. Distinguish stored parent work from actual new direct calls; no synthetic telemetry.

## One actual completion flow

Use three differently weighted quintic sections with unlike interior knot multiplicities and genuine unrelated source siblings. Perform missing insertions through public1353, construct the actual Loft, save complete original/refined/construction sources and owned result, cold compile/rebuild/validate. Edit one actual newly refined pole through1134 and regenerate the Loft. Compare source/IDs/metadata and native section interpolation while preserving rounding/D1 limitations.

Refuse over-cap basis, conflicting zero bits, protected/commented patch ranges and genuine representability failure with accepted retention. One affected CAD build and one new source/API/file/cold/public flow with selected emittedJS/types, original failures and clean SHA. No old1353/1139 broad campaign, new runtime package/Work, currentRoot1254/674 acceptance or publication claim.


# Frozen native contract: complete-source three-section knot-aligned Loft (#1373)

Owner freeze 2026-10-11, before product code. Parent `2e8c683447e9aae289008061d1e2b57b4d35c335`; clean own checkout `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`, branch `codex/cad2-source-knot-aligned-loft`. Existing Issue1373 and Wiki CAD-Complete-Source-Knot-Aligned-Loft define the gap. Actual1353 complete-source insertion and1139 piecewise independently weighted rational Loft are reused unchanged. No external kernel, parser fork, new runtime or dependency.

## Ownership and exact four paths

- cad_next_scope: ONLY new `packages/barocss-cad/src/source-knot-aligned-loft.ts`.
- cad_trim_math: ONLY new `examples/cad-nurbs/source-knot-aligned-loft-demo.mjs`.
- primary: additive `packages/barocss-cad/src/index.ts` and `packages/barocss-cad/README.md`, clean commits, FIRST affected build and ONE genuine new flow, receipts and remote handoff.
- cad_strip_volume: bounded read-only source/math review and external evidence only.

All workers are not alone; preserve other edits. Helpers perform no API/runtime/build/syntax/test/commit/remote work and spawn no extra agents. No shared root, lock, existing core/helper, dependency, renderer/loader/editor or other product paths.

## Exact public boundary

Eight names: `buildSourceKnotAlignedLoft`, `validateSourceKnotAlignedLoft`, `SourceKnotAlignedLoftError`, `SourceKnotAlignedLoftDiagnosticCode`, and types `SourceKnotAlignedLoftRequest`, `SourceKnotAlignedLoftOptions`, `SourceKnotAlignedLoftReport`, `SourceKnotAlignedLoftResult`.

Request EXACT three fields `{ assets, parametersV, options }`. Assets EXACT three ordered records `{ sourceId, sourceVersion:0, source, curveId }`. Options EXACT eight fields `{ evaluationId, constructionSourceId, modelName, surfaceId, constructionSectionIds, maximumSections:3, maximumAlignedUPoles:16, maximumInsertionCalls:28 }`. Three explicit ordered finite V stations; exactly three explicit construction Curve IDs. IDs ASCII1..48 under existing syntax. Three sourceIds distinct; constructionSourceId distinct from every original sourceId. Source-qualified original Model names/selected Curve IDs/unrelated sibling IDs may repeat across different original assets. The three construction Curve IDs and output Surface ID must be distinct in the NEW construction context. Evaluation ID is a request identity, not an authored geometry rename.

Result EXACT eight fields `{ request, originalSources, alignedSections, insertions, plan, loft, bindings, report }`. OriginalSources/alignedSections are fixed three records `{ index, sourceId, sourceVersion:0, source, model }`, with actual full Models. Insertions retain ordered records `{ index, sectionIndex, knot, result }`, where result is EVERY complete actual eight-field1353 result. Plan retains degree, exact original domain, entire union knot vector/count and donor multiplicities/per-section missing-knot order. Bindings retain original and aligned qualified references (sourceId + actual Model.name + Curve.id) and explicit NEW construction references/coefficient-bit identity. Report records frozen profile, actual direct/delegated counts, complete file/source sizes, preserved native numeric/refusal/rounding semantics and quality boundaries. Nested plan/report field names may follow the final source note; no omitted original/step/Loft context or implicit rename is permitted. Whole validator snapshots own data, rebuilds exactly once from complete original request, compares every bit/field and returns an independent full report. It does not call each child validator and then redundantly rebuild everything again.

## Construction and native policy

Compile all three complete literal Source0 assets using actual compiler. Require degree1..5, positive rational native admission, selected XYZ±10000mm/native weight bounds, same degree and Object.is-equal original domain bits. Entire finite positive original span and finite strictly ordered V adjacent/full spans are required. Existing Source262144 UTF16/UTF8 and Model16 admission remain unchanged.

Preflight deterministic union of original interior numeric knot classes with maximum donor multiplicity; numeric-equal differing bits (including +/-zero) refuse before insertion. Copy exact common outer endpoint bits. Final U poles<=16/knots<=22; each original/intermediate count fits final count, no degree elevation, reversal, reparameterization, weight normalization or selected-only original serialization. Sections in caller order, union knots in numeric order, one actual public1353 call per missing occurrence, budget128. Use each actual preceding candidate source and rounded Curve for the next call; retain all three AST patches, source/siblings/Models and helper maps. Missing count0 causes no insertion call. Actual final Curves must have exact common knots/degree/count/domain bits.

Always create three explicit ID-only construction Curve copies of actual aligned native coefficients, with original/refined source declarations unchanged. Pass them and ordered V stations to actual1139 `buildPiecewiseRationalLoftSurface` with unchanged fixed options15/16/87/87. Retain the complete returned Loft receipt, its new Source0/Model4, Surface grid, independent weights, native observations and D1 evaluated/refused states. The new construction source does not claim to preserve unseen original siblings; originalSources/alignedSections do preserve those complete files.

## Bounded work and aggregate admission

J=M-p-1, Ji=Ni-p-1; donor coverage sumJi>=J gives insertion I<=2J<=2(15-p), global28, quintic20. Exact delegated step observation sum<=662; insertion D0/D1attempts each<=1324. Child compile/explicit validate/domain totals<=56 each where each step has two; helper calls<=28, patches<=84, scalar emissions<=1711. Three-section1139 exact CurveD0=21, SurfaceD0=15, basis=12, SurfaceD1=15, Curvevalidation3/Surfacevalidation1, CurveDomain1/SurfaceDomain1 and Sourcecompile1. Root direct original compiles3; any actual root native validate/domain calls are separately counted. Child receipts/Loft direct totals are delegated counts, not fictional root calls. Joint emission upper bound2177; delegated totalD0<=1360, D1attempt<=1339. Exact derivation is in math-plan.md; predicted MAIN three insertions/29stations/58D0+58D1, Loft9x3/15D0Surface+21D0Curve/15D1.

NEW aggregate request2MiB and result16MiB, BOTH UTF16 units and UTF8 bytes, compact canonical JSON preserving -0 plus exactly one newline. Own-value4,194,304/depth64/array8192/record64/key128/string262144 limits count every repeated occurrence. These are atomic admission caps, not a promise all individually valid child results fit. Parent1353 source/own/file2MiB caps and1139 caps stay unchanged. Guard the complete retained prefix before children and after EVERY appended full child: original request plus all original/current full contexts plus all accumulated complete insertion receipts. Prefix excludes only not-yet-constructed Loft and is a lower bound; final complete fixed-point size guard is mandatory. No parent/source/Model/receipt truncation. On any refusal, caller originals and any prior accepted result/files remain unchanged; publish no partial result.

## ONE bounded acceptance flow

Source-backed imports with actual closure; differently weighted quintic N8 complete sections with clamps[-3,5]x6, interior A[-1,2], B[.5,2], C[-1,.5], legal Unicode/CRLF/comments/sibling Curve+Surface/metadata and same original Model/Curve names under distinct sourceIds. UnionN9 gives exactly three real1353 requests; V[-2,.5,4]. Save all complete sources/request/result, cold compile/rebuild/whole validate, actual native interpolation and rational-between-station evidence, full source/ID/sibling/metadata/receipt chain checks. Independent demo-only exact ideal homogeneous restriction/refinement identity is separate from actual stored rounded coefficients; actual stored Loft tensor identity refers to actual aligned sections, not unrounded original equality. Record true residuals and actual native D1 refusal states. Demo proof primitive operation/BigInt/DTO bounds are explicit, no Fraction work in root.

Edit an actual generated MAIN aligned pole through actual1134 and regenerate from all three aligned complete sources (zero missing insertions), save/cold validate. ONE compiled public MAIN constructor/whole-owned replay verifies the eight exported JS/types from this head. Rebuild alternate accepted results from source imports only; do not add old demo commands.

Genuine refusals: incompatible degree/domain/+/-zero donor bits, missing/Surface target, invalid fixed budgets/stations/IDs, union>16 before helper, legal selected-array comment when insertion required, actual strict-alpha or other representability failure with preserved cause, full aggregate FILE overflow using many real valid public child insertions and legal large outside-array comments, non-noop owned source/Model/union/receipt/binding/Loft/observation/count/size/quality mutations, getter0/cyclic/sparse/hidden/symbol/prototype controls and previous-result/file atomic retention. Preserve predicted versus observed counters and every first failure; no fabricated overflow or fake native smoothness.

## Completion policy

Primary commits a clean exact four-path head under easylogic identity, then runs affected `pnpm --filter @barocss/cad build:library` and ONE `node examples/cad-nurbs/source-knot-aligned-loft-demo.mjs --source <fresh output>` with Node24 runtime and REPO_DEPS_ROOT integration. Freeze head/env/commands/logs/exits/runtime closure and full outputs. Concrete fixes use distinct clean heads/output/checkpoints while preserving FIRST failures and partial artifacts. Once native passes, prompt receipt and exact-range handoff to Integration and Planner; merge-first notification now, integrated screen/file/recovery later. No Review/UI/full-suite gate or product push/PR/npm/deploy/release/new Work/model/schedule.

Native construction/owned evidence does not certify global binary64 shape/error, smoothG1/G2, topology/Body/Solid, editor/renderer/persistence/manufacturing/publication or current-root1254/674 acceptance. Structural knot-recipe graphs remain separate533; unlike-degree elevation is separate1385/537. Continue the next ready owned task after native handoff.


## Before-FIRST acceptance clarification: reuse the aggregate-refusal geometry unpadded

Bounded static review found that MAIN performs one insertion per section and the real edit continuation performs zero. Add ONE accepted unpadded copy of the SAME p1/disjoint14-interior-knot triple used by the aggregate FILE refusal. This is necessary evidence for repeated actual preceding-source/AST chains and native16-pole/28-insertion capacity; it is not a new unrelated geometry family or broad old-demo campaign.

Retain all28 actual full1353 results, save complete request/result/sources, independently audit every ordered child request.source against the actual preceding candidate, exact union/binding/unchanged sibling/metadata bits and actual C0 evaluated/refused counters. Do not repeat the MAIN288+384 polynomial campaign or current compiled public replay for this case. The sole public replay stays MAIN. Padding the same admitted original geometry with legal outside-array escaped comments then isolates genuine aggregateFILE admission instead of an unqualified geometric failure. Whole-validator/replays remain bounded and reported as additional actual calls if performed.

No public API/schema/provider/profile/path change. Same parent and ONE new demo command, primary-only FIRST checkpoint. No native command has yet run. Preserve all first outcomes; do not label this static pre-FIRST coverage correction a native failure.


## FIRST native completion, 2026-10-11

[Completion receipt](https://github.com/barocss/barocss/issues/1373#issuecomment-6100505739). Clean parent2e8c683447e9aae289008061d1e2b57b4d35c335 to8bcb69dce2764566ae38ecfa33e7fd60b29e2398, exactly four frozen CAD package/example paths. FIRST affected library build and ONE fresh source/API/file/cold/owned/public flow0/0; no native failure or retry. Before-FIRST static enum/header and demo conditional corrections occurred during authorship; they did not change the frozen public schema/provider/caps or produce a native failure. All immutable blobs/commands/logs/exits, full runtime and output hashes are in /Users/user/.barocss-ai/v3/evidence-source-knot-aligned-loft-cad2/native-handoff.json and output-manifest.json.

Three complete independently weighted quintic original sources retain same Model/selected Curve names under distinct sourceIds. Three real public1353 insertions alignN8→9, then actual1139 produces the9×3 degreeU5/V1 native Surface in new Model4 with explicit ID-only construction copies. Every complete source/Model/sibling/metadata/outside text/child receipt and qualified binding is retained. MAIN child29stations/58D0+58D1, Loft21CurveD0+15SurfaceD0/15D1(12evaluated/3actualV-C0refused),12basis/286emissions. Independent ideal section proof288 coefficient residuals0; actual stored residuals82/86/63 are nonzero and separate. Actual stored aligned-section-to-Loft tensor proof384coefficients/eightcells is exact. The measured naive Cartesian-blend difference is2.161677950690158mm; rational denominators differ. Demo3,313,007primitive operations under20M;8192bits is an enforced limit, not an observed maximum.

Actual1134 edits generated aligned pole2; full aligned source continuation re-Lofts with0insertions and a changed actual station point. Reused unpadded p1 capacity admits28fullsteps/common16poles/658childstations/1316D0+1316D1(794evaluated/522C0refused)/2177jointemissions. Every next child uses the actual preceding source/AST. Same admitted geometry with legal escaped259000-character outside-array comments genuinely reaches aggregateFILE after fitting rootrequest; no receipts are stripped and no partial result published. New2MiBrequest/16MiBresult/4Mown admission is independent of individual parent fit; all old caps remain unchanged.

42genuine refusals include17nonnoopOwned/getter0/atomic prior objects+files, union17 preflight, donor +/-zero, comments, IDs/stations/own data and genuine trusted strict-alpha cause. ONE current compiled MAIN constructor/owned replay verifies8runtime/type names; cap/edit avoid repeated full MAIN proof/public campaigns.109output artifacts/187CADsourceinputs/376emittedJS+d.ts hashes. Largest complete saved request1,552,370/result537,399UTF8bytes. Native construction is qualified; Integration and Planner handoff tools accepted once, recipient read/adoption/consumer notice are separate. Serial adoption is ready now, integrated screen/file/recovery1254/674 later. No global shape/error, smoothG1/G2, topology/Body/Solid, editor/renderer/persistence/manufacturing/publication acceptance.

Next existing owned candidate #1385 complete-source p1..4→2..5 Curve degree elevation is under three bounded source/flow/math plans. Its broader arbitrary lower-multiplicity basis and unlike-degree Loft/structural graph remain separate; no degree-elevation code/pass is claimed yet.


## Verified local adoption, 2026-10-11

[Adoption receipt](https://github.com/barocss/barocss/issues/1373#issuecomment-6100535234). Integration develop `dc133251f835bd4e432586cc580971b440331afd` contains the one-commit/four-path native range `2e8c6834` to `8bcb69dc`. Local Git confirms exact leaf/demo blobs and complete native index/README additions in the current composition. Native FIRST success and all ideal-versus-rounded distinctions are retained. One nonsemantic whitespace diagnostic remains with the exact native source; no silent rewrite.

Status: merged; integration validation pending. Current Root build/flow and screen/file/recovery1254/674 are unrun. Validated adoption notices were accepted once by both thread tools. Recipient read and Planner consumer availability are separate. CAD2 continues #1385 under its existing scope; no new Work, publication or wider degree-elevation acceptance follows from this Loft adoption.
