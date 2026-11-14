# Original Multi-Span V-Linear Plane Trim Candidates

Status: [#1212](https://github.com/barocss/barocss/issues/1212) native complete at `75dfdd49fd6ba441a7a08fbe53ba79a6e8e32bc8`. Qualified immutable handoff adopted once at local merge `c17ebf7154bef55247cc75b098b57c9025309b91`; integration validation pending. Current-root/consumer checks and publication are separate. Frozen before-code contract below is retained.

## Original multi-span trim continuation

Parent #535/#503; own Plasticity roadmap BREP-04. #1201 native section is complete at 03d28fbfe580d31fdfd1d32fea9c568b53c19fc4 and handed once to Integration. Integration checks are separate, not a wait gate. Targeted all-state/source audit: #1083 already supplies single-span trim; #1098 single-span classification; #622/#680 rectangular extraction; #648/#650 affine linear trims; #637/#638 circle-wall sections. No original multi-span curved-cut trim provider exists. This child adds two ORIGINAL-support stored-UV trim Face candidates, not Solid Boolean.

## Frozen API and paths before code

Exact parent 03d28fbfe580d31fdfd1d32fea9c568b53c19fc4; CAD2 owned managed checkout /Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss. Four paths ONLY: packages/barocss-cad/src/multispan-vlinear-plane-trim.ts; additive src/index.ts; README.md; examples/cad-nurbs/multispan-vlinear-plane-trim-demo.mjs. Existing section/trim/classifier/arithmetic/boundary/interval/native/compiler unchanged. No shared/root/lock/dependency/renderer/Loader edits.

Runtime buildMultiSpanVLinearSurfacePlaneTrimCandidates(section, options), validateMultiSpanVLinearSurfacePlaneTrimCandidates(result), MultiSpanVLinearSurfacePlaneTrimError, MultiSpanVLinearSurfacePlaneTrimDiagnosticCode. Types MultiSpanVLinearSurfacePlaneTrimOptions/Edge/Report/Result. Diagnostics INPUT, IDENTITY, BUDGET, SECTION, UV, INTERVAL, REPRESENTABILITY, BINDING, NATIVE, OWNED. Error message <=1024, retain actual child cause.

Options EXACT evaluationId/resultIdPrefix/maximumBoundaries/maximumIntervals/maximumObservations: ASCII ID1..48; prefix1..12; exact fixed represented integer budgets4/4/63 before child work. Reserve all generated IDs (boundaries4, intervals4 plus actual child prefixes, vertices6, edges7, UV6, loops2, faces2, uses8) against every whole parent source/model/object/section identity and each other. Whole descriptor snapshot before field reads; no getters/sparse/hidden/symbol/cycles/foreign records. Independent copied occurrences, no caller/result alias. Own caps1048576 values/depth64/array8192/record64/string262144. Result EXACT12 fields section/options/boundaries/intervals/world/vertices/edges/loops/faces/proof/observations/report. Retain complete validated #1201 section including sources/models/proofs/counts; no cast into #1083.

## Exact geometry/proofs

Validate actual complete #1201 section once. Original Udegree1..2/Vdegree1,1..4 U Bezier intervals. For EACH actual stored SurfaceUV span, homogeneous derivative numerator Nu'W-NuW' degree<=5 has all strictly positive exact Bernstein coefficients divided by its actual native span. Strict positive weights, exact original span endpointU and all V control poles strictly within original V. Original endpoint sharing retained. Proof uvMonotonicity stores spans with index/domain/original curve poleIndices/degree/coefficients/minimumCoefficient; allStrictPositive, endpointUExact, allVPolesStrictInterior. This proves a global continuous simple storedUV graph, not physical Support embedding.

Actual extractSurfaceBoundary4. Before assigning zero natural-boundary model gap, compare EACH actual top reflected knot to exact rational Umin+Umax-original reversed knot (including actual endpoints), and left V knots to exact Vmin+Vmax-original reverse. Refuse REPRESENTABILITY for ANY mismatch. Retain naturalBoundaryKnots proof with boundaryIndex/sourceAxis/reversed/originalKnots/actualKnots/expectedKnots fractions; no knot/pole rewrites/healing. Bottom/right exact copy relation also checked. Original degrees/poles/weights and affine chart map remain actual.

Actual extractCurveInterval4 only on Vdegree1 left/right natural edges. Nominal stored cut endpoint V is inverse-mapped to each actual boundary domain, nearest-even; retain requested/rounded/mapped fraction and residual separately. Positive nonempty original intervals required. Four interval homogeneous restrictions compared to ideal boundary endpoints: degree2 cross products E=Ni*Ws-Ns*Wi, axis maxima/(minWi*minWs). Add max actual per-span Surface-V Lipschitz bound × exact nominal-vs-mapped UV endpoint error. Keep inherited child local observations unchanged. Require each complete curve-to-Support coefficient-model bound<=1e-7mm. Cut bound is parent's GLOBAL World-to-Surface model bound, unchanged. Natural bottom/top bounds zero only after exact reflection proof.

Seven edges bottom/rightLow/rightHigh/top/leftLow/leftHigh/sharedCut, six logical original-UV vertices, two 4-use oriented UV loops: below bottomF/rightLowF/cutR/leftLowF; above cutF/rightHighF/topF/leftHighF. SAME unchanged global World/SurfaceUV cut with opposite Use senses, no degree4 reversal/interval operation. Each other edge gets nominal linear degree1 dimensionlessUV with exact logical endpoint bits. Actual Source0 Model8 holds ORIGINAL selected Support plus7 World Curves; full original operand Models remain separately authoritative. source<=262144ASCII units/bytes; model/compiler caps unchanged.

## Actual native observations and work

Long bottom/top/cut edges use actual original or exactly-reflected World knot intervals with five quartile slots per interval, merge exact shared endpoints; each has4n+1 slots. Four vertical intervals each use endpoint/midpoint/end. Actual total3*(4n+1)+12<=63. Native curves world/UV D0 and D1 attempts2m each; Support D0 and D1 attempts m. Record D1 evaluated/native-refused union separately at EACH provider's actual coordinate; ONLY exact native C0 interior-knot refusal is admitted. Unexpected native failures wrap actual causes. Chain and corresponding gaps null if either provider unavailable; no synthetic derivatives. Every available point gap<=1e-7mm, UV point gap<=1e-7 and relative chain<=1e-7. Local native observations are separate from whole model proof.

Report schema barocss-multispan-vlinear-surface-plane-trim-candidates/version0; exact original identities/mm/dimensionlessUV, spanCount, six vertices/seven edges/two loops/two faces/Model8, shared cut, simpleGraph/orientedUVCycles/logicalIncidence/wholeEdgeModelGap true, max model/observed gaps, per-edge bounds, derivativeCounts world/pcurve/support, actual direct counts sectionValidation1/boundaries4/intervals4/worldCompilation1/UVValidation6 plus actual observations, actual root rational counts. Limits above plus maxSpans4/monotonicityDegree5/gapDegree2/root200000operations/GCD8192bits/fraction5000/perConversion64. Parent internal work is separately retained/excluded. Quality geometricValidity:not-certified; topology/Solid/insideOutside/embedding/globalFloat/manufacturing/Support regularity/globalD1 false; no welding, parentProofs unchanged. Full owned validator snapshots exactly named fields, reconstructs actual parent/children/source/proofs/observations and Object.is compares whole result; returns copied report.

## Pinned first execution

Primary runs only one affected build and ONE dedicated genuine source/API/file/cold/owned/public-emitted flow at clean committed HEAD:
```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/multispan-vlinear-plane-trim-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-multispan-vlinear-trim-cad2/demo-output
```
Bundled Node24 /Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin, REPO_DEPS_ROOT=/Users/user/.barocss-ai/v3/integration. Unique initial logs/checkpoint under evidence-multispan-vlinear-trim-cad2; record exact HEAD/commands/exits, preserve first failure and accepted files. If failure, repair concrete cause then same flow at new clean commit; no broad suite/readers/packed/archive/pnpmcheck/fullrepo/gallery/Review.

Main actual warped four-span polynomial S=(10u,2u²+v(1+u²),8v), Plane z=2+x/16, storedgraph corresponding to v=.25+5u/64. Complete sources with siblings/signbits; nonuniform exactly reflected original domains; reversed Plane; multispan linear; single-span compatibility when admitted. Audit independent exact per-span derivative signs, reflection fractions, restrictions, shared cut senses/native C0 states and loops. Actual source pole edit rebuilds section/trim and preserves prior values/files. Cold original source + request/result/Model8/UV JSON reconstruction uses signedzero serializer, each file<=1048576UTF16/UTF8. Public compiled map import and declarations at actual clean HEAD. Genuine reflection-rounding/identity/budget/getter0/sparse/owned endpoint/link/proof/counter tamper/unsupported parent cases; never fabricate unreachable failure.

Completion is bounded native trimmed Face candidates only. General Surface–Surface, arbitrary/holed trim classification, embedded Surface/Solid, material Boolean, ideal Plane side, manufacturing, STEP/parity remain open. Sole Integration adopts immutable native delta once; merged/current-root/UI/file/recovery/publication separate. CAD2 continues next ready native task without validation wait. English Issue/Wiki/inter-Work; Korean concise user updates.


## CAD2 native completion and immutable handoff

Native range `03d28fbfe580d31fdfd1d32fea9c568b53c19fc4` → `75dfdd49fd6ba441a7a08fbe53ba79a6e8e32bc8`; three immutable local commits, exactly FOUR owned paths/571 additions. Checkout `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`, branch `codex/cad2-multispan-trim-1212`; clean status and every Author/Committer `easylogic <cyberuls@gmail.com>` verified. Parent #1201 is separately merged at `0f404ec671d120384200d47eb340af770b35e022`, integration validation pending.

### Actual commands and preserved first failure

FIRST clean-head `8da2d687786aefdaa93e9a11342a6f817269e832`: affected build exit0, actual flow exit1 at original nonuniform U[-3,-1,2,5,9]/V[-2,6]. Actual unchanged UV evaluator produced constant V=6.000000000000001 outside originalVmax6; original Support D0 refused with its real domain cause. First logs,76partial outputfiles and340first-emitted JS/declarationfiles are preserved. [Concrete failure and repair](https://github.com/barocss/barocss/issues/1212#issuecomment-6095775036).

No clamp, healing, native/compiler/parent changes or mathematical proof relaxation. Root diagnostics now report actual edge/parameter/UV. Accepted nonuniform U family uses explicit original V[-2,2]; ORIGINAL V[-2,6] is retained and independently witnessed as genuine `NATIVE` refusal. An actual two-span U[.1,1.1,4.1] rounded top-knot reflection separately refuses `REPRESENTABILITY`.

FINAL same bounded flow at clean HEAD `75dfdd49fd6ba441a7a08fbe53ba79a6e8e32bc8`: build exit0 and flow exit0. Exact commands:
```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/multispan-vlinear-plane-trim-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-multispan-vlinear-trim-cad2/demo-output.retry1
```
Bundled Node24.19.0 via `/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin`; `REPO_DEPS_ROOT=/Users/user/.barocss-ai/v3/integration`. Checkpoint/logs/initialfailure snapshots/runtime closure/native-handoff.json under `/Users/user/.barocss-ai/v3/evidence-multispan-vlinear-trim-cad2`. Retry has a distinct directory and does not overwrite first evidence.

### Executed result

6positive families: warped_four/reversed_plane/nonuniform_u/linear_four/single_compat/edited_source_rebuild;342observation slots,38new typed refusals,2genuine inherited degree4 interval/reversal refusals, getter0. Actual whole original Plane source edit +1/8Z regenerates a changed section and trim while retaining original siblings and prior data/files. Actual old single-span geometry/intervals/world/vertices/edges/loops/faces compatibility passes.

Source169input files; emitted170JS+170declaration files with340SHA256entries. Actual public compiled import +8publicruntime/type names and cold files passed.219outputfiles, largest214682bytes within1048576file cap. Full source/request/result/Model8/UV/signbits/ownership/proof/counters reconstructed and compared by actual source and emitted APIs.

Main four-span output: two original-Support candidate Faces, two opposite shared-cut uses, six logical vertices, seven native World edges, complete Support+7Curve Source0Model8 and dimensionless UV.63actual slots; WorldD1 evaluated54/refused9, UV evaluated60/refused3, Support evaluated54/refused9. Nonuniform Support actually evaluates56/refuses7; provider coordinate states are retained rather than inferred. Chains unavailable at real C0 joins remainnull.

Exact per-span degree<=5 positive U-derivative numerator, actual natural knot reflection fractions, V1 restriction homogeneous cross-products/positiveweight bounds, original affine-map residuals and inherited global cut bound independently audited. Main whole edge model bound5.958196898821674e-15mm; all6maximum7.142434791755175e-15mm. Maximum observed point gap4.189529226675416e-15mm; chainrelative4.4151639420351365e-16. These are coefficient-model bounds and local native observations, not a global binary64/manufacturing certificate. Newroot max70843/200000operations,1081/8192bits; inherited section max188579/200000operations is retained separately, not counted as newroot.

### Availability and limits

Public API: build/validateMultiSpanVLinearSurfacePlaneTrimCandidates, MultiSpanVLinearSurfacePlaneTrimError/DiagnosticCode; Options/Edge/Report/Result types. Maximum4original UBezierintervals/Udegree1..2/Vdegree1, strict interior stored V poles, exact reflected natural basis and exact per-span positive U numerator, actual native comparison/representation budgets. No aliases, coordinate welding, degree4 reversal or hidden derived kernel runtime.

Native COMPLETE only for stored-UV trim Face candidates and bounded position proof. Physical Support embedding/regularity, topology/manifold/Solid, ideal Plane side, generic/holed material classification, general Surface–Surface/Boolean, STEP/manufacturing/Plasticity parity and degree4 GPU/Loader support remain unproved. Sole Integration receives this qualified immutable delta once; merged/current-root/consumer/publication status remains separate. Integrated screen/file/recovery checks are deferred in existing tracking, not a dependency wait. Next useful native foundation is multi-span storedUV material classification followed by actual oriented caps/material Boolean; #535 remains incomplete.


## Next native source gap

[Original multi-span stored-UV classification](CAD-Multispan-VLinear-Plane-Trim-Classification) freezes the next native gap before code. Existing #1098 remains single-span; selection and root proof must use each actual original local span, preserve internal-join meaning and successful uncertainty. #1212 is locally merged at `c17ebf71`; integration validation pending is separate from this new implementation.


## Original V6 repair at a later native checkpoint

The FIRST #1212 V6 domain refusal and its 76 partial output files remain unchanged. [#1217](https://github.com/barocss/barocss/issues/1217#issuecomment-6096146200) now repairs the globally constant native coordinate invariant at `b6af407d`. Its separate genuine source/file/public-emitted flow rebuilt the ORIGINAL U[-3,9]/V[-2,6] section and trim with unchanged source/knots/poles/weights/IDs and no clamp. This later result does not rewrite the original failure or reinterpret #1212's changed-domain positive fixture. Actual C0/provider states and numerical/consumer limits remain explicit.
