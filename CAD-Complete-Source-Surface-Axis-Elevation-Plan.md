# Complete-source Surface axis degree elevation

Status: PLANNED candidate under commercial CAD #503/#537. This is a bounded new native operation; it is not an interruption or ordering gate for active #1395.

## Need and existing capability

Curve #1385 now elevates a selected complete-source single Bezier or C0 Bezier chain by one degree, including quartic to quintic. Old Surface #628 admits only selected single-span 1→2/2→3 and emits a selected Surface source. It does not preserve a full caller source/Models/siblings or cover the newer axis degree profile. An ALL-state Surface elevation title search found the old628 scope and no equivalent full-source leaf.

SURF-02 matrix: Curve complete-source elevation = native/adopted1385; Surface selected narrow elevation =628; complete-source Surface U/V elevation = this planned gap.

## Owner and proposed scope

Execute CAD2 owns new packages/barocss-cad/src/source-surface-degree-elevation.ts, additive src/index.ts exports, package README suffix and one examples/cad-nurbs source demo. Integration remains sole serial/shared/root/lock/policy writer. The author may narrow or amend the exact four-path contract before code; do not edit existing operators.

Proposed public elevateSourceSurfaceAxisDegree and validateSourceSurfaceAxisDegreeElevation names/schema are not available APIs. Freeze exact request/result/report/error names, owned copy rules, source AST ranges, output envelope and CLI before implementation.

Admit one selected U OR V axis, input degree1..4→exactly p+1 output2..5, single Bezier or existing C0 Bezier chain only. Other axis is retained within existing Surface admission. Complete final net is at most16×16,256 poles. Input dimensional admission must guarantee the generated net fits; do not promise every16-pole input can elevate. General lower-multiplicity splines, degree reduction/removal and automatic two-axis elevation are separate.

Reuse adopted1385 curve-c0-degree-elevation-internal coefficient helper once per real selected-axis strip. Full-net/AST binding follows1363 and1147. Do not duplicate arithmetic or reprove the parent algorithms. Explicit original controlPoints[u][v] indexing, homogeneous strip receipts and consistent selected-axis knot bits are required.

Preserve Surface identity, Model names/order and all unrelated Curve/Surface objects, original source spelling/comments/Unicode/CRLF and every byte outside four sorted exclusive UTF16 patches: selected degree token, selected knot array, complete weights and complete control-point net. Keep nonselected degree/knots/domain bits, original selected knot bits and copied endpoint rows/columns, including negative zero. Generated binary64 coefficients and ideal homogeneous identity remain different claims.

Whole result retains original/candidate source, Models, Surfaces, actual strip receipts, patch provenance and observations. A whole validator rebuilds and compares its exact family and returns a REPORT ONLY. The author freezes this schema and actual getter-free ownership/aggregate budgets before code; do not inherit Curve2MiB or Surface4MiB caps without measuring the new result.

## Observable completion

ONE affected CAD library build plus ONE short source/API/file flow at the final immutable native SHA:

- Weighted nonplanar U and V quartic→quintic cases, one actual C0-chain selected axis and unrelated source siblings.
- Correct strip orientation, copied knots/endpoints/other basis and complete original/candidate Models.
- Save complete source, cold compile, then a genuine generated-pole edit through1147 with changed native output and retained siblings.
- Preserve actual D0/D1 observations and native C0 derivative refusals; a refused derivative is not a failed whole coefficient result or an invented smoothness certificate.
- Meaningful axis/target/basis/generated-capacity/binding/owned/tamper refusals retain accepted input/result/file; getters remain uncalled.

The author records exact clean parent→child, actual command/exit/first-failure repair, API/limits and native result once. Local adoption, GPU/Loader consumption and current674/1254 acceptance remain separate.

General Surface-Surface intersections, capped curved-profile extrude, thicken, shared B-Rep topology, manufacturing/global-error/G1G2 and commercial parity remain under existing parents. No product push/PR/npm/deploy/release, new Work/model/schedule or broad validation campaign.



# Issue1401 frozen implementation contract — 2026-10-11

Author: Execute CAD2. Immutable parent: `317fdf24cfd86277ee441f9b17b82d30e1084302`. Branch: `codex/cad2-source-surface-degree-elevation` in `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Parent1395 retry1 qualified and locally adopted at1614fdf9; its first demo expectation failure remains preserved.

Freeze exactly the four paths, Runtime4/Type4 names, EXACT6 request and EXACT8 result, four AST patches, provenance/report/diagnostics, admission, ownership, counters and4MiB envelopes in the source plan below. All references to proposed or TBD in the retained preparation text are superseded by this freeze and exact parent. No new arithmetic provider. Private1385 stays unchanged. Implementation details may narrow admission honestly but must not widen this contract.

ONE acceptance CLI: `node examples/cad-nurbs/source-surface-degree-elevation-demo.mjs --source <output-directory>`. Four fresh families only: U4Bezier, V4Bezier, U4two-spanC0, U2five-span/otherV1N16 capacity. Initial predicted708slots/28helpers/1417scalar emissions; actual receipts are authoritative. Whole ideal tensor campaign336coefficients across the three small families;20M primitive Fraction operations/8192-bit intermediate/5000-character DTO caps. No capacity Fraction campaign. Genuine1147 Wide generated-pole edit after U5, no second degree elevation. Full SurfaceD1 C0 refusal makes BOTH du/dv comparison metrics null. Static899-work maximum and executed256-net capacity are distinct profiles.

Primary runs ONE clean affected CAD build and ONE fresh source/API/file/cold/owned/public flow. Preserve first command outcomes/logs/partial outputs and any concrete repair separately. Root owns barrel/README/commits/gates/remotes; source helper owns only new leaf; flow helper owns only new demo; reviewer writes only external bounded review. Workers are not alone and must preserve others' changes. No product push/PR/release, old operator widening, broad validation or consumer/current-root claim. Integration owns adoption.

# #1401 complete-source Surface axis elevation: source/API plan

Status: source-only proposal, 2026-10-11. The final native parent is TBD after the active #1395 gate. No product file, existing provider, source asset, runtime, build, or test was changed or executed for this plan. Cached issue-body.md is the existing executable candidate. Do not create a duplicate Issue. Its cached ALL-state search distinguishes old #628 from this complete-source profile; primary must retain the actual audit receipt before freezing code.

## Exact minimum API and four paths

Runtime4: `elevateSourceSurfaceAxisDegree`, `validateSourceSurfaceAxisDegreeElevation`, `SourceSurfaceDegreeElevationError`, `SourceSurfaceDegreeElevationDiagnosticCode`. Type4: `SourceSurfaceDegreeElevationRequest`, `SourceSurfaceDegreeElevationPatch`, `SourceSurfaceDegreeElevationReport`, `SourceSurfaceDegreeElevationResult`. These are proposed new names, not existing APIs.

Four paths only: new `packages/barocss-cad/src/source-surface-degree-elevation.ts`, additive `packages/barocss-cad/src/index.ts` and `README.md`, and new `examples/cad-nurbs/source-surface-degree-elevation-demo.mjs`. Import the unchanged PRIVATE `curve-c0-degree-elevation-internal.ts`; do not create another arithmetic helper or expose its symbols in the barrel. Existing #627/#628/#1147/#1353/#1363/#1385 remain unchanged.

Request EXACT6 `{source,sourceVersion:0,surfaceId,axis:'u'|'v',targetDegree:2|3|4|5,maximumObservations:1024}`. Owner refinement keeps explicit one-step intent consistent with #1385 and old #628. Admit targetDegree EXACTLY q=p+1 before homogeneous work. There is no multi-step/two-axis operation, source rewrite outside the selected declaration, or generated Model namespace.

Result EXACT8 `{request,source,originalModel,model,originalSurface,surface,provenance,report}`. `request.source` is the authoritative full original Source0. `source` is the full candidate source. Do not add duplicate originalSource/top-level sourceVersion fields or strip Models/helper receipts. Whole validator reconstructs once from the retained request, compares every field/bit, and returns Report only.

Patch `{field:'degree-u'|'degree-v'|'knots-u'|'knots-v'|'control-points'|'weights',startUTF16,endUTF16,originalText,replacementText}`; a result contains exactly FOUR actual patches: one selected degree token, one selected knot array, the full pole net and full weight net, sorted by exclusive original UTF16 offsets. The opposite degree and knot fields are not patch targets.

Suggested diagnostic set: INPUT/VERSION/IDENTITY/SOURCE/TARGET/BASIS/BUDGET/REPRESENTABILITY/BINDING/NATIVE/OWNED/FILE. Preserve the real compiler/helper/native cause. No unsafe-alpha fixture is appropriate: this helper has fixed i/(p+1) coefficients, not knot-position division.

## Actual source and algorithm reuse

- `model-compiler.ts::compileCadModel(source,{sourceVersion:0})` supplies the authoritative complete original/candidate AST/IR/Model. Require one selected `kind:'surface'` declaration and literal Surface IR node, selected object index, `IR.geometry` equal to the selected Model object, and `IR.span` equal to declaration.range. Source selection is by unchanged actual Surface.id, never a temporary strip ID.
- `source-surface-knot-insertion.ts::selectedArray/applyPatches` provide the actual full-net source-binding pattern. These are local/private functions, not callable exports. Adapt their small binding/patch code in the new leaf; do not alter/import an unexported provider. Arrays bind recursive row/column/XYZ native values via numeric AST leaves and exact literal bits. Selected array text with `/*` is TARGET refusal. Array comments in the untouched opposite knots, siblings, model header and external source spans remain untouched and allowed.
- `source-curve-degree-elevation.ts::degreeScalar/knotBlocks/quartileStations` provide the actual degree-token, uniform represented knot-block and quarter preflight patterns. Adapt degreeScalar to `degree-u` or `degree-v`; bind its numeric AST leaf directly to original native p and original numeric lexeme. Keep odd original spelling in provenance. This is a fourth token patch, not a full declaration replacement.
- `curve-c0-degree-elevation-internal.ts::elevateC0BezierChainCoefficientsTrusted(original:Curve,blocks:C0ElevationKnotBlock[]):C0ElevationCoefficientResult` is the actual arithmetic provider. It returns candidate/liftedOriginalHomogeneous/spans/copiedPoles/knots. It does not compile, validate Curve, evaluate Curve, emit source or create a Model. The caller owns all native Surface/source/dimension/station admission before calling it. Helper arithmetic association is unchanged.
- `source-surface-control-net-wide.ts::editSourceSurfaceControlNetWide` is the actual subsequent generated-pole scalar editor for the one demo. Its old256-pole/16-axis/source/Model/observation limits remain unchanged.
- Old `surface-bezier-axis-degree-elevation.ts::elevateSurfaceBezierAxisDegree` (#628) accepts input selected p1..2 → target2|3, otherdegree≤3, single span and emits a selected Surface. It is neither the full-source wrapper nor the wide coefficient provider; do not call it or widen it.

For U, fixedPoleIndex=v: copy the actual column `controlPoints.map(row=>row[v])`, weights analogously, original degreeU/knotsU. For V, fixedPoleIndex=u: copy the actual row controlPoints[u]/weights[u], degreeV/knotsV. Each is a private uncompiled Curve DTO with a deterministic internal ID such as `surface_elevation_strip_0`; that ID may equal an unrelated caller object ID. Do not reserve temporary IDs globally, add them to caller Models/source, rename originals or call public complete-source Curve elevation on an invented strip source.

Call the trusted helper exactly once per actual strip (other pole count≤16). Shared checks compare candidate degree/selected knots/strip counts, copiedPoles, full knot-copy maps, and span index/domain/original/output pole indices plus alpha/index schedules. Do NOT compare homogeneous values, generated weights or Cartesian coefficients across strips: actual nonseparable tensor weights differ. Reassemble U candidate[u][v] from strips[v].candidate[u], V candidate[u][v] from strips[u].candidate[v]. Preserve the unchanged Surface.id and opposite degree/knots/domain bits.

## Admission before ANY homogeneous helper work

Original native Surface selected p1..4, other degree1..5, weights1e-6..1e6, selected Cartesian XYZ within±10000mm, original/final axes≤16, full final net≤256, axis knots≤22, original/candidate complete Models≤16. Validate original Surface and query original native domains once.

Selected numeric knot blocks must be clamped endpoint multiplicity p+1 and EVERY interior multiplicity p. No arbitrary lower-multiplicity B-spline, disconnected internal p+1 block, repeated degenerate span or unclamped/outside knot block is admitted. Refuse mixed +0/-0 bits inside ANY selected numeric-equal block, including clamps, as BASIS before helper; preserve each old knot slot and add one duplicate with the common represented block bit. Other-axis bits remain unchanged; any actual old native refusal is retained, never healed by this wrapper.

For S selected spans, original selected N=Sp+1, target q=p+1, final N'=Sq+1. BOTH net/axis/knot capacities and strict station preflight happen before any helper. Smax=floor(15/q):

| p→q | Smax | original selected N | final selected N' | final selected K=N'+q+1 |
|---|---:|---:|---:|---:|
|1→2|7|8|15|18|
|2→3|5|11|16|20|
|3→4|3|10|13|18|
|4→5|3|13|16|22|

One more selected span therefore refuses BUDGET before any helper. Highest complete256-pole net is p2/S5 or p4/S3 with other16. Copy each shared selected join once; copied selected pole map j*p→j*q. Global copied net entries map U `(jp,v)→(jq,v)` or V `(u,jp)→(u,jq)`. Retain original endpoint/join point and weight bits, including signed zeros. Generated zeros need not preserve arbitrary old bit signs. Original selected knot mapping retains every old slot bit; added duplicate provenance is explicit.

## Stable nested receipts and actual counters

Provenance proposed `{selectedObjectIndex,axis,degrees:{original,elevated},domain,selectedBlocks,spanCount,parameterMap:{kind:'identity',formula:'u=s;v=t',uD1Factor:1,vD1Factor:1},patches,copiedPoles,knots,strips}`. Each Strip is EXACT `{fixedPoleIndex,originalCurve,calculation:C0ElevationCoefficientResult}`. `copiedPoles` is `{originalUIndex,originalVIndex,elevatedUIndex,elevatedVIndex}[]` in fixed-strip outer / copied selected index inner order. `knots` is the first strip's actual shared C0ElevationKnotReceipt[]. Keep every per-strip lift/generated contribution/projected coefficient; no receipts borrowed from another strip.

Report proposed: schema/version/sourceVersion/lengthUnit/modelName/surfaceId/selectedObjectIndex/objectCount/axis/degrees(original,elevated)/domain/grids(original,elevated)/knotCounts(original,elevated)/spanCount/stripCount/patchCount4/sourceSizes(original,candidate)/fileSizes(request,result)/stations(u,v)/observations/max point and du,dv differences/directCounts/preservation/quality/limits/workScope/budgetFailure. Result reports generated/copy counts derived from actual receipts, not unperformed primitive arithmetic.

Actual direct counts: originalCompileCount1, candidateCompileCount1, coefficientElevationCallCount=other pole count, nativeSurfaceValidationCount2, domainQueryCount2, patchCount4, decimalEmissionCount incremented at EACH actual curveDecimal call, observationCount=m, surfaceD0Count=2m, surfaceD1AttemptCount=2m, evaluated+refused=attempts, CurveD0/D1=0, publicCurveElevationCallCount0, sourceWriterCallCount0, rationalOperationCount0. No helper native validation or primitive-operation fiction. Expose helper-generated/copied record counts only if named receiptCounts or visibly derived. Source/compiler inherited work stays outside direct counts.

Scalar emissions exact `1 + K' + 4*N'*Nother`; max1047 at p4/S3/other16. Max strip count16, max actual original H lifts208 (p4/S3), max generated rows192 (p4/S3), max copied rows128 (p1/S7), max helper span receipts112 (p1/S7). Shared strip schedules are data agreements, not promises the coefficients agree across strips.

## Whole Surface observation schedule and D1 authority

Selected-axis stations: each actual C0 span lower, quarter, midpoint, three-quarter, upper, shared join once: 4S+1≤29. Retain exact represented endpoint/block bits; strict finite full/per-span widths and strictly increasing represented quarters. Other-axis stations: unique original native breaks plus one strict midpoint per nonzero span, at most2*(Nother-otherDegree)+1≤31. No generated knot numeric break is new, so no second changed-axis union schedule is needed. Numeric dedup retains first chosen bits without JS Set zero normalization.

Cartesian native u×v grid in row-major U outer/V inner, m≤29*31=899; fixed caller maximumObservations1024, actual profile≤899. Preflight both arrays and m before helper. SurfaceD0 original+elevated each slot, SurfaceD1 original+elevated each slot: per kind≤1798, total native Surface attempts≤3596. No Curve D0/D1, snap, clamping, C0 bypass or only-selected-partial shortcut.

Observation `{u,v,originalPointMM,elevatedPointMM,pointDifferenceMM,originalD1,elevatedD1,relativeDuDifference,relativeDvDifference}`. D1 union evaluated actual SurfaceD1Result OR refused-c0/name/reason/value:null. Retain only the actual native `exact C0 interior knot` refusal; other failures NATIVE with actual cause. If either WHOLE D1 refuses, BOTH partial comparisons are null; do not invent available other-axis partials. For evaluated pairs require finite difference norm, BOTH provider norms and scale before the existing relative ratio≤1e-7. D0 gap finite≤1e-7mm. These are local native observations; no global error, exact stored binary64 shape identity, G1/G2 or manufacturing claim.

At the maximal p1/S7, otherdegree1/N16 C0 grid, selected joins6 and other joins14 give 391 successful slots per provider, so782 evaluated and1016 refused D1 attempts (if the actual native schedule/guards reach this profile). This is a predicted witness count, not executed evidence; actual state unions prevail.

## Full source ownership and envelope proposal

New request/result4MiB UTF16 AND UTF8 including compact signed-zero JSON plus ONE newline; Source262144 per original/candidate, Model16 and old native caps unchanged. Own1,048,576/depth64/array8192/record64/key128/string262144, getters0/sparse/symbol/hidden/prototype/cycle refusal. Fixed-point result size at most8 passes, final complete own count mandatory. These are new refusal envelopes; do not inherit a Curve2MiB guarantee or claim every valid parent fits. First native flow must measure actual max-net/file profile.

Preserve full source outside four patches, original spelling, Model header metadata/order/object IDs, unrelated Curve/Surface siblings and opposite axis source fields. Compile actual candidate Source0 and compare its whole Model with original Model having ONLY the selected original-index Surface replaced by the actual assembled candidate. Final selected object equals assembled candidate; validate actual accepted Surface and query both original domain endpoint bit tuples. Whole validator redoes full original/candidate compilation, helper strips, patches and observations once; no report-only validation or per-strip public validators.

## ONE proposed native flow and gaps

Main fresh weighted nonplanar U4×V4 single-span5×5 with genuinely nonseparable independent tensor weights; U→5 then a separate fresh original V→5 verify both quartic-to-quintic axes and private strip orientation. One actual selected quartic C0 chain2 spans/original9→11 on U exercises shared join maps and real whole D1 C0 refusal. A bounded capacity p2/S5/other16 final16×16 verifies256 net and direct scalar/work limits if admitted. The proposed four families are U4Bezier, V4Bezier, selectedU4/two-C0-spans and U2/S5/other16 capacity. The p1/S7/otherdegree1/N16 profile establishes the899 schedule upper bound statically; it is NOT an extra required fifth positive family. Do not pretend256-capacity and899-work maxima are the same profile.

For MAIN/C0 only, independent exact Fraction homogeneous Bernstein/tensor coefficient identity uses exact mathematical alpha i/q; separately record actual helper alpha/beta/contributions, stored Cartesian×weight reconstruction and coefficient residuals. No root Fraction/whole exact binary64 identity flag. Independently inspect source patches/outside bytes/whole Models/shared maps. Generated actual MAIN pole edit through1147 changes accepted native output and preserves full sibling context. File/cold original and candidate source, full owned result, public emitted8 names/types/hash/metafile are genuine primary flow artifacts.

Guard witnesses: selected wrong axis/Surface target; selected5→6 unsupported; lower-multiplicity original basis; mixed zero selected block; selected comment array; actual net overflow before any helper; malformed/changed AST/native binding; actual decimal/SurfaceD0/D1 norm refusals if reached; whole owned strip/copy/map/patch/source/Model/observation/count/quality/file tamper must change real values. No private ID collision refusal, invalid alpha scenario, C0-only smoothness inference or broad producer demos.

This plan supplies a viable source adapter and known budgets. Actual new source/native admission, maximum receipt envelope fit, first executed outputs and release/integration/consumer acceptance remain UNRUN.


# Complete-source Surface axis elevation: one acceptance flow

Status: read-only before-code plan. Read cached Issue1401, source-plan.md, actual1385 private C0 coefficient provider and1147 Wide source editor. Parent1395 retry passed at `317fdf24`; first `e312273b` demo failure remains preserved. No product edit, compiler/API/native/runtime call, build, syntax check, test, commit or remote query occurred for this note. The final owner contract overrides predictions below.

## Four fresh source constructions

All Sources are complete literal Models with a real unrelated Curve BEFORE the selected Surface and a real unrelated Surface AFTER it. Keep Model metadata/order/IDs, Unicode, CRLF, comments, odd numeric spellings and signed zeros. Use the same nonplanar bounded pole generator `[2i+j/8,3j+i/4,i²/8+j²/16+ij/32]` and genuinely nonseparable positive weights `1+(i+2j)/8+ij/16`. These authored dyadic values fit the native coordinate/weight profile; generated stored values still require real admission.

| Family | Original selected Surface | Actual target grid | Helpers | Native slots | Paired D1 evaluated/refused | Scalar emissions |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| U MAIN | U4/V4 single-span5×5; U `[-0×5,3×5]`, V `[-2×5,2×5]`; elevate U |6×5, U5/V4 |5 columns |15 |30/0 |133 |
| Fresh V MAIN | Fresh original U4/V4 same5×5; elevate V |5×6, U4/V5 |5 rows |15 |30/0 |133 |
| Nonuniform U C0 | U4 two-span9×2; U `[-2×5,-0×4,3×5]`, V1 `[-1,-1,2,2]` |11×2, U5/V1 |2 columns |27 |48/6 |106 |
| Full net capacity | U2 five-span11×16; U `[-0×3,1×2,…,4×2,5×3]`; V1 `[-0,-0,1,…,14,15,15]` |16×16, U3/V1 |16 columns |651 |578/724 |1045 |

Counts are static until the primary gate. Initial totals:28 helper calls,708 slots,1416 SurfaceD0 and1416 SurfaceD1 attempts,686 evaluated/730 refused D1,1417 scalar emissions. Helpers retain216 generated rows,122 copied net entries,244 original homogeneous lifts and94 actual span receipts across the four constructions. Do not turn derived arithmetic ceilings into performed-operation counters.

Capacity reaches256 output poles but NOT the899 slot maximum. Its selected quarter array has21 stations and its opposite break/midpoint array31, so651. Original and target have four selected U joins and14 V joins. Whole native D1 evaluates only at17×17=289 slots per support; the other362 slots per support refuse. Do not add a fifth p1/S7 case just to reach899. That profile remains a static upper-bound derivation.

## Private strip direction and namespace checks

Use unchanged PRIVATE1385 `elevateC0BezierChainCoefficientsTrusted` once per actual strip. For U, fixedPoleIndex is V and input poles are the full actual column `original.controlPoints.map(row=>row[v])`; for V it is U and input is the actual row. Original strip degree/knots/weights use the selected axis, and reassembly returns `surface[u][v]`, not a transposed or broadcast net.

Retain every full original private Curve and real calculation. Independently check its Cartesian/weight values against the original Surface, actual floating lifts/contribution association/projection and candidate net, plus copied original-global indices. At join j, selected original index j*p maps to output j*(p+1). Flatten copied maps in fixed-strip outer / copied selected-index inner order. Shared knot/index/domain/alpha schedules must agree across strips. Homogeneous/weight/coefficient VALUES must remain strip-specific; nonseparable weights deliberately expose copying one strip into another.

Include a genuine unrelated authored Curve whose ID equals the frozen private strip0 ID, proposed `surface_elevation_strip_0`. Private Curve IDs are source-free/uncompiled contexts, so this is positive. Do not reserve them globally, add private declarations to the Source/Model, rename the unrelated Curve or invoke public Curve elevation/CurveD0/CurveD1 APIs. The complete candidate Model has the same objects/order and only its selected Surface changes.

Put a legal comment INSIDE the UNTOUCHED opposite knot array in each source. U cases preserve the V comment; V MAIN preserves the U comment. Selected knot/net/weight arrays are comment-free. Degree comments adjacent to the selected numeric token stay outside its replacement range. Preserve opposite degree/knot/domain bits, original selected slots, uniform selected−0 blocks and copied endpoint/join rows or columns. Generated sign bits come from actual helper arithmetic; no invented invariant override.

## Four actual source patches

Bind the actual selected declaration/IR/native Surface at its original object index. Bind selected degree literal, selected knots and every recursive net/weight leaf to exact source lexeme/AST/native bits and exclusive UTF16 ranges.

EXACT four replacements: selected degree token, selected knot array, full control-points net and full weights net. Independently reconstruct canonical replacement text/accepted bits, check sorted nonoverlap and descending application, and compare every outside code unit and UTF8 byte. The opposite degree/knot field and its comment are not patch targets. Compile full candidate once and compare to the original complete Model with ONLY the selected actual assembled Surface replaced. Never emit selected-only/per-strip source.

Request EXACT6 source/sourceVersion0/surfaceId/axis/targetDegree/maximumObservations1024. Result EXACT8 request/source/originalModel/model/originalSurface/surface/provenance/report. Proposed eight names from source-plan are the new Surface source API only; old628/Curve APIs stay unchanged and are not runtime fallbacks.

Selected input degree1..4, target exactly p+1 in2..5; selected existing Bezier/C0 chain only. Opposite axis native degree1..5/count<=16 is retained. Selected span maxima7/5/3/3 give target counts15/16/13/16, with final net<=256 and knots<=22. Preflight dimensions and both station arrays BEFORE any strip helper. Parent Source262144 UTF16/UTF8/Model16/native weights1e-6..1e6/selected XYZ±10000 remain unchanged.

## Small independent tensor proof and native state authority

Full demo Fraction campaign ONLY for BOTH U/V MAIN and nonuniform C0. U MAIN uses6×5×4=120 output-degree homogeneous coefficients on one cell; V MAIN uses5×6×4=120; U C0 uses2 cells×6×2×4=96. Total336. Do not repeat the capacity's2400 coefficient campaign or a fourth proof for the scalar edit.

Independently lift original binary64 Cartesian poles/weights exactly, apply ideal alpha=i/(p+1) on actual rows/columns, assemble the ideal tensor and expand whole tensor polynomials over original parameter cells. All ideal residuals must be zero, including highest elevated-degree terms. Expand ACTUAL stored Cartesian×weight output separately, retain exact nonzero residual counts/hashes and actual alpha/lift/contribution/projection witnesses. Ideal shape identity is not actual global binary64 equality. Use20M primitive operations/8192-bit intermediates/DTO integer strings<=5000, including gcd modulus/arithmetic/cross-product comparisons and pre-reduction intermediate checks. Cache original/candidate lifts, sparse axis basis and tensor cells.

For those three small cases, independently compute actual stored rational D0 and quotient-rule du/dv at saved native slots. For all four cases, check real original/target SurfaceD0/D1 states and parent receipt/source/grid/index bits. Capacity uses basic actual native/bit checks without Fraction replay. Root makes no Curve sampler/public Curve elevation calls and no Fraction operations.

Selected stations are original span start/quarter/mid/threequarter/end, shared joins once with original block bits. Other stations are native breaks and strict midpoints. Sample row-major U outer/V inner. All widths/quarters/midpoints must be represented, finite and strict before helper work. No nudge, skipped station, clamp or normalized provider parameter.

SurfaceD1 is WHOLE `{point,du,dv}` evaluated or actual `refused-c0`/name/reason/value:null. If either support refuses, BOTH du and dv comparisons are null. At the U C0 join, the opposite partial may mathematically exist, but no fabricated available native dv is allowed. Record the actual C0 reason and actual evaluated/refused count, not a state inferred from coefficient smoothness. For evaluated pairs require finite difference/original/target norms and max scales before relative ratios. Local comparisons remain1e-7; no G1/G2/global error/regularity/manufacturing proof follows.

## Real1147 generated-pole edit, files and owned replay

Choose a genuinely generated U MAIN pole through a strip receipt, for example fixed V index2 and a generated selected U output index. Use ACTUAL `editSourceSurfaceControlNetWide` with `{source,sourceVersion:0,surfaceId,edits:{poleEdits:[{uIndex,vIndex,zMM:newValue}]}}`. It returns `.surface`, not an old narrow result field. The U5/V4 target6×5 net30 requires the actual Wide profile and fits its degree5/axis16/256-pole/source limits.

Check the edit changes real native output, ID/degrees/knots/weights/other poles/siblings remain exact, and cold compile/save/validate the full edit receipt. Its midpoint sample has positive basis support for the selected generated pole. Do not re-elevate to unsupported degree6, or cast the edited Wide source/surface into a stale elevation receipt. This edit is separate geometry evidence; MAIN's original elevation receipt stays unchanged.

Save full original/candidate Sources/Models/Surfaces, requests/results, all private receipts, maps, patches/native observations and compact independent summaries. Measure compact native JSON+one actual newline/literal−0 and UTF16/UTF8 sizes. Proposed NEW4MiB request/result and own1M/depth64/array8192/record64/key128/string262144 are admission/refusal caps, not guarantees every valid native input fits. Charge all repeated receipt/Model/candidate occurrences; never strip data. The256 capacity result must actually establish its measured file/own fit at the first gate.

Whole-current validation reconstructs the complete request once and compares every field/bit; no per-strip public validators or cached-report acceptance. Use source-only bundle/metafile plus one CURRENT compiled U MAIN constructor/whole-owned replay for eight public names and emitted JS/types/hash closure. Cold compile all four original/candidate complete sources. Keep public/kernel campaigns to that one MAIN replay; editor, codec/owned/oracle replays are extra real work outside the initial report counts.

## Genuine bounded refusals and retention

1. U2 six-span selected original13×16 is native-valid, but predicts19×16/304 poles and23 selected knots. Its25×31=775 slots still fit1024 and the899 profile. Refuse BUDGET before any helper; this isolates generated capacity without an invalid original17-axis input.
2. A native-valid selected quartic with interior multiplicity3 instead of4 is unsupported BASIS. Mixed±0 in a selected repeated block must refuse rather than normalize. Untouched opposite-axis mixed bit slots remain subject to old native admission and must not be silently rewritten.
3. Selected-array comments refuse TARGET; opposite-knot comments/private ID collision are positive. Wrong axis/target/no-op degree5/Surface target/SourceVersion/selector/fixed budget, source syntax and binding cases retain actual causes. No unsafe-alpha fixture: i/(p+1) with2..5 is always safely interior.
4. Native U1/V1 with opposite domain `[0,Number.MIN_VALUE]` can expose an unrepresented strict other midpoint before helper. Original source/compiler admission and actual refusal must be retained; do not call it helper arithmetic overflow.
5. Whole D1 norm witness: U1/V1 unit net with rows `[[-50,-50,-50],[-49,-49,-49]]` and `[[50,50,50],[51,51,51]]`, U `[0,8e-307]`, V `[0,1]`. Du components are mathematically about1.25e308 with infinite norm; dv components are1 and finite. Record actual REPRESENTABILITY finite-partial-norm guard or earlier NATIVE stage honestly, not a fabricated available partial or alpha failure.
6. Meaningful non-noop owned source/Model/axis/degree/strip-original/strip-generated weight/value/cross-strip broadcast/copied-index/knot-bit/four-patch/native whole-C0/null metric/count/size/false-quality controls; getter0/sparse/cycle/hidden/symbol/foreign/nonfinite inputs; previous object/file/source retention on failures.

No old628/provider demo, full suite/reader/packed/browser/performance campaign, Surface intersection/solid/BRep/general lower-multiplicity elevation/two-axis implicit operation, graph/editor/renderer/manufacturing/global error/publication acceptance is included. Primary alone freezes exact schema/parent/four paths and runs one clean affected build plus this one new flow, preserving first outcomes.


#1401 complete-source Surface axis degree elevation: tensor math/budget plan

Status: READY before code/freeze; evidence writes STOPPED. Only this external note is reviewer-owned. No product/API/native/runtime/build/syntax/tests/commit/remote/extra agent. Sole preparation context: cached issue-body.md and source-plan.md, qualified parent317fdf24 supplied by primary. Earlier1395 initial demo expectation failure/partials remain separate receipts; this plan does not reclassify them. Exact final contract remains primary-owned.

## Actual one-axis coefficient transformation

Reuse UNCHANGED private1385 `elevateC0BezierChainCoefficientsTrusted` once per actual control-net strip. For U choose a fixed original V pole index j: private Curve data has degreeU/knotsU and points/weights from every actual row[u][j]. For V choose fixed original U index i: data is original row[i] with degreeV/knotsV. These are OWN coefficient strips, not Surface isoparametric evaluations or new authored Curve objects. Do not call public Curve constructor/compiler/evaluator/domain APIs, create strip Sources/Models, reserve temporary strip IDs globally or expose another wide constructor.

Original native Surface validates both axes/net/weights first. Selected degree p1..4→q=p+1 and C0 blocks: endpoint multiplicity p+1, every interior exactly p. Selected numeric-equal blocks must have uniform Object.is bits, including clamps/zero; opposite-axis source/degree/knot/domain bits remain unchanged. Other degree1..5 and count≤16 may have ordinary legal lower multiplicities; no smoothing/reparameterization/refinement detour is applied. Every strip shares selected basis/block schedule and index maps, but ACTUAL independent nonseparable weights/H/contributions/projected points differ. Cross-strip comparisons must compare ONLY basis/count/copy/knot/span-index/alpha schedules, never assume equal H or generated weights.

Within each selected span, original local indices jp..jp+p and new jq..jq+q are actual global coefficient positions. Copied endpoint/join jp→jq occurs ONCE per strip. Net copy U:(jp,v)→(jq,v), V:(u,jp)→(u,jq), XYZ and weight bit copies. Reassembly partitions the full grid: U output[u][v]=strips[v].candidate[u], V output[u][v]=strips[u].candidate[v]. One new selected knot duplicate per numeric block; every old knot slot copied with full provenance. No implicit constant-axis restoration, generated-zero normalization or normalization of independent weights.

## Exact preflight dimensions and distinct maxima

For S selected spans, N=Sp+1; output N'=S(p+1)+1 and selected K'=N'+q+1. Actual original/final axes≤16, full final net N'*R≤256, both knot lengths≤22, R=other pole count≤16. Check BOTH selected/output axis+net capacities, full/per-span finite widths, selected strict quartile stations and other strict midpoint stations, all source/AST binding BEFORE any helper H work or decimal output. Source/model admission itself remains actual native compiler work.

| p→q | max S | original selected N | output N' | output selected K' |
|---|---:|---:|---:|---:|
|1→2|7|8|15|18|
|2→3|5|11|16|20|
|3→4|3|10|13|18|
|4→5|3|13|16|22|

Next selected span is a genuine pre-helper output-cap refusal. Maximum original selected count13 (not64), selected output16, other16; native original Surface axis16/net256 remains unchanged and may fail this NEW profile rather than widen its output. p2/S5 or p4/S3 can reach final256. p1/S7 reaches selected15×other16=240, so work-max899 is NOT the same as256 capacity.

Across all selected degrees/spans/R: private calls R≤16; actual lifted unique original net points N*R≤208 at p4/S3/R16; generated coefficient rows p*S*R≤192 at the same profile; unique copied endpoint/join net slots(S+1)*R≤128 at p1/S7/R16; span receipt count S*R≤112 at p1/S7/R16. Generated+copied=N'*R exactly for each family. These maxima cannot be claimed simultaneous on a single profile. Derive actual receipt counts from helper arrays; no fictional primitive counters.

The unchanged helper recomputes alpha=i/q, beta=1-alpha and old627 association per generated row. Mathematical ceiling over all strips is3*(N*R)+17*(p*S*R)≤3888 at p4/S3/R16. This is NOT an execution counter. Fixed q2..5 gives alpha/beta≥1/5; unsafe alpha underflow/round-to0 or1 is unreachable. Source XYZ±10000/positive native weight≤1e6 imply original H products≤1e10, so ordinary H overflow is also unreachable. Keep finite/range checks and retain any ACTUAL generated bound/native refusal; do not fabricate witnesses for unreachable arithmetic failure.

## Exact tensor-product ideal proof and stored rounding

Let exact represented original net H_ij=(w_ij*x_ij,w_ij*y_ij,w_ij*z_ij,w_ij). On each selected span and EACH fixed opposite coefficient index j, exact rational Bernstein elevation Q_i,j=(i/q)H_(i-1),j+(1-i/q)H_i,j gives Σ_i B_i^p(t)H_i,j=Σ_i B_i^q(t)Q_i,j. Multiply by UNCHANGED opposite basis N_j(v) and sum j: the entire homogeneous tensor polynomial is identical on EVERY selected×opposite nonzero knot cell, not only at boundary strips. V elevation is the symmetric row transformation. Shared original H endpoints bind continuity across original C0 joins.

Demo-only Fraction proof must lift ORIGINAL Cartesian/weights exactly and use exact i/q, retaining full selected×opposite cell coverage. Separate actual helper lift/products/alpha/beta/sums/projected Cartesian×storedweight relift, actual stored coefficient residuals and native observations. Ideal identity implies exact rational locus identity with positive denominator; it does NOT imply stored binary64 Surface equals original exactly. Copy maps prove endpoint/join coefficient bits, not native point snapping or a physical isoCurve claim.

For selected q and other degree r, full homogeneous residual coefficient count per tensor cell4*(q+1)*(r+1), declared highest output degree INCLUDED. U/V single quartic×quartic Bezier MAIN has120 coefficients each (q5×other4:6*5*4). U quartic TWO selected spans with other linear Bezier gives2*6*2*4=96. Bounded MAIN+V+chain campaign336coefficients if selected by primary. A fullcapacity quadratic selected5cells×otherlinear15cells would need75*4*4*2=2400coefficients; it is unnecessary for capacity/native/source receipt coverage. Do not turn that optional count into a required heavy Fraction campaign.

Primitive Fraction/GCD/crossproduct counts, every intermediate BigInt8192bit and integer DTO string5000 bounds must be explicit before code/demo; root Fraction0. Existing1385/1363 kernel qualifications remain preserved. Tensor proof extends one-axis formula to the whole Surface; no new runtime evaluator is introduced.

## Native Cartesian station grid and whole D1 union

Selected stations4S+1 (quarter/mid/three-quarter each original span plus all breaks once)≤29. Other stations original unique breaks plus one strict midpoint/nonzero span:≤2*(R-r)+1≤31. Preserve effective endpoint/block bits through numeric arrays, not Set. Selected quarter parameters must be finite, strictly increasing inside their span; other widths/mids likewise finite/strict. Full original domain widths finite positive. No skipped/nudged observations. Selected numerical breaks do not change under degree elevation, so no inserted-knot union is needed.

Grid U outer/V inner m≤29*31=899 under fixed maximumObservations1024. Actual original+output SurfaceD0 each slot2m≤1798, SurfaceD1 attempts2m≤1798, combined≤3596. CurveD0/D1/publicCurveelevation/CurveDomain/compiler/Sourcewriter counts0 beyond actual Surface/source wrappers. Original/candidate compile1 each, explicit Surfacevalidation/domain2 each, helpercallsR. Native compiler internal work excluded.

WHOLE SurfaceD1 refuses when EITHER axis has an exact native C0 join. Preserve actual Error name/reason/null for BOTH partial comparisons. If either old/output whole D1 refuses, relativeDuDifference AND relativeDvDifference must BOTH be null; do not claim the opposite derivative is available. If both evaluate, check EACH partial's difference norm, old norm, output norm and scale finite before ratio≤1e-7. Point difference finite≤1e-7mm. Native C0 states remain even if physical geometry is accidentally smoother. Non-C0 native errors refuse honestly.

Work-max witness p1/S7/otherdegree1/R16: selectedm29 with6C0joins→23eligible selected stations; otherm31 with14C0joins→17eligible stations. Successful slots391 per provider, E782/R1016 of1798D1attempts. Capacity p2/S5/other1/R16: selectedm21/C0joins4 and otherm31/C0joins14 give17*17=289successful per provider, E578/R724 of1302attempts. Distinct profiles and unexecuted predictions; no extra fifth positive family is needed merely to reach static899.

## Four source patches, full ownership and file envelope

Actual Source0 compiler binds selected Surface declaration/IR geometry/index/spans to entire original Model. Patch selected degree-u OR degree-v numeric token, selected knots-u OR knots-v array, FULL pole net and FULL weight net: exactly FOUR sorted/disjoint original UTF16 ranges. Every scalar lexeme binds actual AST/native bits; selected arrays' protected comments refuse before H. Opposite degree/knots source fields, sibling geometry/header/order/IDs/Unicode/CRLF/outside bytes are untouched. Candidate whole Model equals original with only selected native Surface replaced, then explicit actual Surfacevalidation/domain and domain bit comparison.

Scalar emissions=1selected degree +K' selected knots +4N'R fullnet coordinates/weights. Max1047 at p4/S3/R16 (1+22+1024). Opposite axis knots/degrees are NOT emitted or counted. Each actual existing curveDecimal call increments count; every literal≤512 and represented bits round-trip. Original/candidate Source≤262144 UTF16/UTF8, Model16 and old caps unchanged.

Request/result EXACT6/8 as source plan; retain BOTH complete Models/Surfaces, full original request Source/candidate Source, all private strip input/calculation H/span/generated/copied/knot receipts,4patches, native observations/states/counts and size metadata. New complete request/result4MiB UTF16 AND UTF8/nativeJSON literal-0+ONEnewline, own1M/depth64/array8192/record64/key128/string262144. These are ATOMIC admission caps, not a simultaneous child-fit theorem. Measure whole fixedpoint≤8passes and finalown occurrencecount; do not strip strips/models/observations. Wholeowned reconstructs once from request, not perstripCurve validation or duplicated constructor. Exact source/helper schemas remain primaryfreeze authority.

## Bounded four-family source flow and honest refusal proposal

Source-helper/flow proposal: independent nonseparable rational U4×V4single5×5 MAIN elevatedU→5 and a SEPARATE fresh original elevatedV→5; selectedU4/TWO-C0spans original9→11 with otherlinear2; capacity selectedU2/S5/otherdegree1/R16 original11×16→16×16. Slots15+15+27+651=708, pairedSurfaceD0/D1each1416. E30+30+48+578=686 and R0+0+6+724=730. Helpercalls5+5+2+16=28. Emissions133+133+106+1045=1417. Whole ideal tensor campaign120+120+96=336; capacity uses all source/strip/native bit receipts without huge tensor proof. These are predictions, not runtime evidence.

An actual generated MAIN net pole edit through unchanged1147 wide API should change native evaluated output and preserve copied sibling/ID/other basis context. MAIN is already selecteddegree5 after elevation, so do NOT attempt forbidden5→6 repeat. Cold/save/wholeowned/public8names/metafile/hash closure retain full current Source authority. A positive unrelated caller object ID equal to a private stripID proves no unnecessary temporary namespace reservation; it is not a refusal.

Proposed genuine finite-component/infinite-norm Surface fixture: originalU1×V1, domains U[0,8e-307],V[0,1], unit weights, actual net rows `[[[-50,-50,-50],[-49,-49,-49]],[[50,50,50],[51,51,51]]]`. ElevateU1→2. Represented Uquarters exist; selected decimal tinyendpoint≈309characters≤512. Actual old/new Du components are approximately1.25e308 each and endpoint basis×pole products stay approximately1.275e308, finite; Du norm≈2.165e308 exceedsMAX while Dv=[1,1,1] staysfinite. Expected wrapperREP finite-norm guard, but preserve actual prior native/compiler stage if it refuses instead. This is NOT unsafe alpha/H overflow. Axis-transposed V variant is unnecessary unless another concrete coverage gap warrants it.

Other real guards: selected5/mismatched target/invalid axis/Curve target, lower selected multiplicity, selectedmixedzero block, selected protectedarraycomment, one-extra selectedspan/net/output capacity pre-H, actual station nonrepresentation/fullspan overflow/native/source/decimal failures, non-noop owned actualstrip/copy/sharedschedule/net/oppositeaxis/patch/Model/source/observation/partialnull/counter/file/falsequality changes andgetter0/sparse/cycle/hidden/symbol/prototype/atomicprior object/files. Ideal/source plans remain distinct from first native acceptance, adoption/currentroot/renderer/editor/manufacturing/Solid/G1G2/publication.


#1401 native completion — complete-source Surface axis degree elevation

Clean immutable parent `317fdf24cfd86277ee441f9b17b82d30e1084302` → `6d60a50894660ea16aa90e9e669219633e370027`, branch `codex/cad2-source-surface-degree-elevation`, owned worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths. First affected CAD library build and ONE fresh source/API/file/cold/owned/public flow both exit0; no native failure or retry. Full command/stdout/stderr/runtime/output pins: `/Users/user/.barocss-ai/v3/evidence-source-surface-degree-elevation-cad2`; native-handoff.json and output-manifest.json are available.

Actual U4/V4 original5×5 →U5/V4 6×5 and independent freshU4/V5 5×6; nonuniform quartic C0 U9×V2→U11×V2; capacityU2five-span11×16→U3 16×16/256. Initial totals28 private coefficient calls/708 native slots/1416SurfaceD0+1416wholeD1 attempts, evaluated686/refused730;1417 actual scalar emissions. Curve sampling/publicCurve elevation calls0. Unchanged private1385 reused once per actual column/row, independent weights and full per-strip receipts. Four source patches preserve original fullModels/siblings/IDs/opposite fields/comments/bits.

Demo ideal whole-tensor336 coefficients across U/V/C0 are zero; actual rounded stored residuals are separately retained. Fraction primitive operations4,254,024;20M/8192bit/5000DTO values are limits, not observed bit maxima. Capacity has no Fraction campaign. Actual1147Wide generated U5 pole edit changes native output, preserves full siblings, then saves/cold compiles/validates. Both du/dv metrics remain null for actual whole C0 refusal. Genuine finite-component/infinite-du-norm fixture reaches REPRESENTABILITY; strict opposite midpoint also reaches its actual guard.

40 genuine refusals,18 non-noop whole-owned controls, getter0 and accepted prior objects/source/files retained. New4MiB request/result and1M owned-value refusal envelopes; actual largest request5139UTF8/result650134UTF8.50 files,191 CAD source inputs,384 emitted runtime/type files. Full eight exported names/types and real currentMAIN public constructor/whole validator replay pass.

Native construction completion only. Local Integration adoption and consumer/currentroot/editor/recovery/publication remain separate. Parent commercial/Surface targets stay open. Integration sole serial writer may reconcile this exact native delta once; no further source/helper/old API change or broad verification follows.

[Native receipt](https://github.com/barocss/barocss/issues/1401#issuecomment-6101507535). Native handoff notices were tool-accepted by Integration and Planner; recipient acknowledgement and local adoption remain pending. Next existing #1403 IGES import plans are read-only; no importer code yet.


#1401 local adoption verified

Integration adopted native `317fdf24cfd86277ee441f9b17b82d30e1084302` → `6d60a50894660ea16aa90e9e669219633e370027` at local develop `6ad37b27526ea7e755120dad3d968851f54c9caf`. I received its actual acknowledgement and inspected the fixed local Git commit. Both new files match native bytes exactly. The README15-line and index4-line native suffixes are preserved alongside earlier additions. The inherited private coefficient provider and actual source-editing providers remain unchanged.

Native FIRST build and ONE source/API/file/cold/owned/public flow passed0/0, with no retry. The40 refusals,18 whole-owned controls, zero getter calls,256-pole case and genuine1147 generated-pole edit remain preserved in `/Users/user/.barocss-ai/v3/evidence-source-surface-degree-elevation-cad2`. This closes only the bounded native importer-independent Surface elevation leaf. Integrated UI/file/recovery, consumer/current-root acceptance, global error/G1G2, Solid, manufacturing and publication remain separate and unrun here. Next existing #1403 stays in before-code planning.

[Local adoption receipt](https://github.com/barocss/barocss/issues/1401#issuecomment-6101537480). Both verified adoption notices were tool-accepted.
