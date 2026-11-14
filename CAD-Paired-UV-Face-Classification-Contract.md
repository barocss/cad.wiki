# #1522 exact paired original-UV Face membership — frozen before-code contract

Ownerselected2026-10-11 after1519 actualadoptionbf068552e1479198d4e210b80e6c1850ac1d41a9/39fixedchecks/CLOSED. Nativeparent1d4caf5abd117916741444b561ee567fb5f3406f; exactly5ownedpaths/36protectedproviders. Publicschema below is FINAL and takes precedence over any provisional phrasing in proposals. Query4/Options2/Request4/Result4/runtime4/types4/private6args. Caps request8MiB/result16MiB/own4M/noall-fitpromise. SAME q200k/GCD200k8192bits/float0. NaturalV shortcut and outsidepriority preserve null unevaluated witnesses and actualpathcounts. Queries attempted count and everyqcompare counted atactualsite; inheritedparentwork separate. Reverse membership invariant with orientationmetadata retained; fullclassification bytes need not be equal underreverse.

Three disjoint authors publicleaf/privatepredicate/demo; rootindexREADME+FIRST+handoff. No author runtime/build/probe/commit/remote. FIRSTaffectedbuild andONEflow afterALL READY STOP. Preserve any failure before narrowrepair/retry. No broad oldcampaign/BodySolid/materialBoolean/globalnumeric/physicalarea/consumer/release. PublicnewIssue1522 title sentPlanner; native onceGPU+Loader+Integration thenactualverifiedavailabilityseparate.

# Exact paired UV Face membership — source plan

Before-code proposal only. No new Issue, owner freeze, product implementation or native acceptance.

Five additive paths: packages/barocss-cad/src/paired-surface-uv-face-classification.ts; private paired-surface-uv-face-classification-internal.ts; additive src/index.ts; package README; examples/cad-nurbs/paired-surface-uv-face-classification-demo.mjs.

Public runtime names: classifyPairedSurfaceUVFaces(a,b,queries,options), validatePairedSurfaceUVFaceClassification(result), PairedSurfaceUVFaceClassificationError, PairedSurfaceUVFaceClassificationDiagnosticCode. Public types: PairedSurfaceUVFaceQuery/Options/Report/Result. The result stores FULL1511 A and FULL1519 B inputs and0..16 own finite original-UV queries; no detached Curve or A-to-B cast.

Public parent validators are validatePairedSurfaceUVSplitFaces and validatePairedSurfaceBUVSplitFaces. Call each once and retain actual attempted counts. Require bit-identical COMPLETE a.request.section and b.request.section, including raw Sources, original Models, both original UVs, World curve, proof and observations. Resolve actual source-qualified selectors/sharedCut IDs/Model8 refs. Preserve all parent flags, orientation, native domains and siblings.

Use one SectionRationalContext with200k operations/GCD steps,8192bits and zero Float conversions. Private trusted predicates consume already validated full parents. Every query has queryId, assetIndex0|1, u,v in selected original native dimensionless UV, abs<=10000. Convert represented values exactly, preserve their bits in the retained request.

Classify outside the selected U-window/full-original-V-window first. Four exact bound comparisons return chart relation and boundary roles. Outside makes both selected Faces outside with cutRelation not-applicable. Original-support UV inside but selected-window UV outside remains outside these Faces. Natural Vmin implies below; natural Vmax implies above without quartic evaluation because parent strict gaps already hold.

For other in-window queries, A uses UA=query.u. B uses exact UA=(query.u-offset)/scale from its certified positive map. Normalize with the unchanged original-UA cut domain and evaluate the actual five stored V Bernstein coefficients with exact de Casteljau. No numerical root finder, qFloat, tolerance, sampler, fitting, source compiler or new geometry. Retain originalUA/normalizedParameter, exact cutValue and queryV-minus-cutValue sign witness plus actual triangular coefficients.

Below/on/above maps to lower/upper closed disks. On the cut both Faces are boundary. Inside a window U side, the selected below/above Face is boundary. Vmin only lower boundary; Vmax only upper boundary. Interior below/above is inside that Face and outside its complement. Reverse parent Uses change orientation metadata but not membership. Exact equality of +/-0 does not normalize the retained native records.

Root direct counts: two actual parent validations, actual completed query count, B affine inversions only when quartic work occurs, actual quartic evaluations and actual sign-comparison calls. Zero direct Curve/Surface D0/D1/source compilation/Float conversions. Existing parent validators perform their own real work, retained under inheritedCounts rather than claimed absent.

Request8MiB/result16MiB, own4M/depth64/array8192/record64/string262144, fixedpoint8, full signed-zero JSON+newline measured in UTF16 and UTF8. Guard full prefix before and after query work; these are refusal envelopes and do not promise any two separately accepted parents fit. Getter/cycle/sparse refusal is descriptor-based without invoking getters. Owned validator cold rebuilds once from the full request, bit-compares all fields and returns an independent Report.

One future primary flow: genuine curved1499->independent A/B Faces on UA[-1,.5]->16 mixed queries including both native parameter frames, exact cut, interior, corners/sides/outside/signedzero->real1147 A edit and fresh parents->changed bounded queries->save/cold/owned/one compiled MAIN replay. Valid old-A/new-B mismatch is a genuine parent binding refusal. Reverse is membership-invariance evidence, not a second geometry campaign.

This adds exact Face-region selection for later adjacency/occupied-material work. No 3D inside/outside, sewn topology, Body/Solid, physical Surface area or Boolean. Existing1301/1328 material contracts remain unchanged and cannot consume these trimmed parents as Bodies. Four crossing shared cut Uses are not a two-Use manifold. READY; external writes stopped after schema save.

# Exact paired UV Face membership — schema proposal

Proposal only. No Issue/freeze/product execution. Exactly five paths and eight public names.

```ts
import type {PairedSurfaceUVSplitFacesResult} from './paired-surface-uv-split-faces.js';
import type {PairedSurfaceBUVSplitFacesResult} from './paired-surface-b-uv-split-faces.js';
import type {SectionFraction,SectionRationalContext} from './section-rational-internal.js';
type F=SectionFraction;
type Asset=0|1;
type Side='lower'|'upper';
type Region='below-cut'|'above-cut';
type Sense='forward'|'reverse';
type Material='inside'|'outside'|'boundary';
type Relation='below'|'on'|'above'|'not-applicable';
type Boundary='u-min'|'u-max'|'v-min'|'v-max';
type Size={utf16:number;utf8:number};
export interface PairedSurfaceUVFaceQuery {queryId:string;assetIndex:Asset;u:number;v:number}
export interface PairedSurfaceUVFaceOptions {evaluationId:string;maximumQueries:16}
type Request={a:PairedSurfaceUVSplitFacesResult;b:PairedSurfaceBUVSplitFacesResult;
  queries:PairedSurfaceUVFaceQuery[];options:PairedSurfaceUVFaceOptions};
type FaceClassification={sourceId:string;surfaceId:string;faceId:string;
  region:Region;orientation:Sense;classification:Material};
type Classification={queryId:string;assetIndex:Asset;
  window:'outside'|'interior'|'boundary';windowBoundaries:Boundary[];cutRelation:Relation;
  faces:[FaceClassification,FaceClassification]};
type SourceRef={assetIndex:Asset;sourceId:string;surfaceId:string;modelName:string;objectIndex:number;
  sourceField:'request.a.request.section.request.assets[0].source'|'request.b.request.section.request.assets[1].source';
  modelField:'request.a.request.section.originalModels[0]'|'request.b.request.section.originalModels[1]'};
type Support={reference:SourceRef;parentEvaluationId:string;
  window:{u:[number,number];v:[number,number]};faceIds:[string,string];orientations:[Sense,Sense];
  sharedCutEdgeId:string;worldCurveId:string;pcurveId:string;
  originalUAInterval:[number,number];uMap:{offset:F;scale:F};vCoefficients:F[]};
type QueryProof={queryId:string;assetIndex:Asset;queryUV:[F,F];
  method:'outside-window'|'natural-v-boundary'|'exact-affine-quartic';
  boundSigns:{uMinimum:-1|0|1;uMaximum:-1|0|1;vMinimum:-1|0|1;vMaximum:-1|0|1};
  originalUA:F|null;normalizedParameter:F|null;deCasteljau:F[][];
  cutValue:F|null;vMinusCut:F|null;cutSign:-1|0|1|null;classification:Classification};
type Proof={schema:'barocss-paired-surface-uv-face-classification-proof';version:0;
  supports:[Support,Support];sameCompletePairedParent:true;unchangedSharedWorldCurve:true;
  preservedOriginalParameterFrames:true;queries:QueryProof[];
  authority:'exact-stored-affine-u-quartic-v-on-certified-original-uv-face-windows'};
type DirectCounts={parentValidationCount:number;queryCount:number;
  affineInversionCount:number;quarticEvaluationCount:number;signComparisonCount:number;
  curveD0Count:0;curveD1Count:0;surfaceD0Count:0;surfaceD1Count:0;
  sourceCompilationCount:0;rationalFloatConversionCount:0};
export interface PairedSurfaceUVFaceResult {
  request:Request;classifications:Classification[];proof:Proof;report:PairedSurfaceUVFaceReport;
}
export interface PairedSurfaceUVFaceReport {
  schema:'barocss-paired-surface-uv-face-classification';version:0;evaluationId:string;
  parentEvaluationIds:[string,string];pairedEvaluationId:string;queryCount:number;
  assetQueryCounts:[number,number];windowCounts:{outside:number;interior:number;boundary:number};
  relationCounts:{below:number;on:number;above:number;'not-applicable':number};
  faceCounts:{assetIndex:Asset;faceId:string;inside:number;outside:number;boundary:number}[];
  lengthUnit:'dimensionless';parameterFrame:'original-a-u-v-and-original-b-u-v';
  authority:'exact-stored-affine-u-quartic-v-on-certified-original-uv-face-windows';
  directCounts:DirectCounts;
  inheritedCounts:{a:PairedSurfaceUVSplitFacesResult['report']['directCounts'];
    b:PairedSurfaceBUVSplitFacesResult['report']['directCounts']};
  rationalCounts:ReturnType<SectionRationalContext['counts']>;
  numericPolicy:{input:'exact-represented-original-native-uv';outsidePriority:true;
    boundary:'exact-window-or-shared-cut-equality';uInversion:'exact-positive-affine-original-ua-map';
    cutEvaluation:'exact-stored-degree4-bernstein-de-casteljau';toleranceUsed:false;
    nativeD0EqualityAuthority:false;rootFindingUsed:false;pointProjectionPerformed:false;
    sourceIdentityRenaming:false;rootFloatConversion:false;snapPerformed:false};
  quality:{exactUVFaceMembershipCertified:true;fullParentsRetained:true;parentFlagsUnchanged:true;
    originalBitsPreserved:true;orientationIndependentMembership:true;
    worldPointMembershipCertified:false;occupied3DMaterialCertified:false;sewnManifold:false;
    wholeBodyTopologyCertified:false;solid:false;booleanCertified:false;
    worldSurfaceAreaComputed:false;globalBinary64EvaluationErrorCertified:false;
    manufacturingToleranceCertified:false;publication:false;ownership:'independent-copied-cpu-data-gc'};
  fileSizes:{request:Size;result:Size};ownValues:number;
  limits:{maximumParents:2;maximumQueries:16;queryCoordinateAbs:10000;maximumCutDegree:4;
    maximumFaces:4;requestBytes:8388608;resultBytes:16777216;ownValues:4194304;
    ownDepth:64;arrayElements:8192;recordFields:64;keyCharacters:128;stringCharacters:262144;
    identityCharacters:48;rationalOperations:200000;gcdSteps:200000;
    rationalIntegerBits:8192;fractionIntegerCharacters:5000;maximumRationalFloatConversions:0;
    maximumSettlePasses:8};
  workScope:'two-complete-parent-validations-and-new-exact-uv-predicates-with-inherited-work-separated';
  budgetFailure:'atomic-no-partial-paired-face-classification';
}
export const PairedSurfaceUVFaceClassificationDiagnosticCode={INPUT:'INPUT',IDENTITY:'IDENTITY',
  PARENT:'PARENT',BINDING:'BINDING',DOMAIN:'DOMAIN',BUDGET:'BUDGET',FILE:'FILE',OWNED:'OWNED'} as const;
type Code=typeof PairedSurfaceUVFaceClassificationDiagnosticCode[keyof typeof PairedSurfaceUVFaceClassificationDiagnosticCode];
type ErrorContext={phase:'input'|'parent'|'binding'|'query'|'file'|'owned';
  assetIndex:Asset|null;queryIndex:number|null;
  directCounts:{[K in keyof DirectCounts]:number}};
export class PairedSurfaceUVFaceClassificationError extends Error {
  readonly code:Code;readonly context:ErrorContext;
  constructor(code:Code,detail:string,context:ErrorContext,cause?:unknown);
}
export function classifyPairedSurfaceUVFaces(a:PairedSurfaceUVSplitFacesResult,
  b:PairedSurfaceBUVSplitFacesResult,queries:PairedSurfaceUVFaceQuery[],
  options:PairedSurfaceUVFaceOptions):PairedSurfaceUVFaceResult;
export function validatePairedSurfaceUVFaceClassification(input:PairedSurfaceUVFaceResult):PairedSurfaceUVFaceReport;
```

Private exported aliases only: PairedUVFaceQueryProof/Support/Proof/Classification/DirectCounts.

```ts
type Callbacks={
  beginQuery(assetIndex:Asset,queryIndex:number):void;
  retainQuery(classification:Classification,proof:QueryProof):void;
  fail(code:'BINDING'|'DOMAIN',detail:string,cause?:unknown):never;
};
export function classifyPairedSurfaceUVQueriesTrusted(
  a:PairedSurfaceUVSplitFacesResult,b:PairedSurfaceBUVSplitFacesResult,
  queries:PairedSurfaceUVFaceQuery[],q:SectionRationalContext,
  counts:DirectCounts,callbacks:Callbacks,
):{supports:[Support,Support];classifications:Classification[];queries:QueryProof[]};
```

Public validates own Request4/Query4/Options2,0..16 queries, IDs1..48/queryIds unique, finite u/v abs<=10000; maximumQueries literal16. Query IDs need not be globally distinct from native source IDs: they identify query records, not geometry. Both parents validated once, incrementing attempts before delegation; same complete1499 binding is bit-exact including +/-0. New leaf never renames original identities or casts Face families. Private receives trusted full parents and one shared q/count object; no parent/native/source calls or q conversions.

Counts are actual execution receipts. `beginQuery` sets actual asset/query context. `queryCount` increments before query processing. Each root sign check uses ONE wrapper increment before q.compare; four chart comparisons per query, plus one v-versus-cut comparison only on quartic path. Support admission compares map/frame/source authority too and counts those actual comparisons through the same wrapper. This prevents a derived counter fiction. AffineInversionCount increments only for B quartic path. QuarticEvaluationCount increments before actual five-control evaluation. Private calls retainQuery only after a complete query; public retains the exact prefix and checks full own/file budgets before next work. Failed results are never public partial successes; Error.context preserves the attempted prefix.

Window-bound signs compare query-minus-lower and query-minus-upper, so interior signs are(+,-,+,-). Outside priority precedes cut work. Vmin is below, Vmax above, using strict parent gaps; their QueryProof cut fields are null and deCasteljau empty. Quartic path stores rows of lengths5,4,3,2,1 from ACTUAL chosen support's stored cut UV V controls, exact normalized original-UA t and sign(query.v-cutValue). Both lower/upper classify boundary on cut; otherwise below/above selects lower/upper. A window-side query makes its selected region boundary; outside selects neither. No uncertain state is needed for this affine-U profile, but arithmetic exhaustion refuses atomically.

Support map A offset0/scale1; B copies proven originalUB offset/positive scale. OriginalUAInterval is unchanged shared cut native domain. Support.window contains actual native A or B window, not a domain retag. SourceRef path resolves original selected complete source/model; per-support faceIds lower then upper. proof.sameCompletePairedParent is established publicly before predicates. Parent geometry/source/object indices/sharedCurve IDs/pcurve IDs and reference fields remain actual authoritative records. No duplicated World Model in new proof.

Getter-safe descriptor snapshot rejects accessors/symbols/nonplain/cycle/sparse/hidden fields without invoking getters. Bounded source strings and fullSources stay copied; no stripping. JSON preserves -0, uses one final newline, and measures actual UTF16 and UTF8. Check Request8MiB before parents and full Result16MiB prefixes before/after actual calls and each retained query. Final own/file measurements settle in<=8 passes; full4M own cap includes repeated parents/proof. These are new refusal envelopes, not a fit guarantee for separately accepted parent caps. Old limits unchanged. Owned validator performs exactly one full classify rebuild and exact full comparison; successful mismatch context uses expected actual directCounts. Returns independently copied complete Report.

Five paths: public/private leaves above, package src/index.ts, package README, dedicated paired-surface-uv-face-classification-demo.mjs. ONE primary flow as source-plan. No unresolved field choice; owner may freeze or amend this proposal. READY; writes stopped.

# Exact original-UV membership of paired complementary Faces

2026-10-11. Read-only before-code proposal; no new Issue/freeze/product edit/native/API/runtime/build/test/commit/remote work or agents. Parent reports1519 FIRST0/0; adoption is separate and not assumed. Preserve1511/1519/1499 and all source/frame/Face/proof flags unchanged.

## Parent admission and bounded schema proposal

Consume FULL1511 A result and FULL1519 B result. Call each actual owned validator once, disclosing their rebuild work separately. Then require their entire `request.section` records bit-identical, including FULL1499 requests, both original Sources/Models/siblings/UVs, World cut, coefficients/proofs/options/native receipts. Bind A assets0/originalModels0 and B assets1/originalModels1 through their actual source-qualified support refs. Check both actual cut edge/pcurve refs, unchanged World Curve and respective original UV Curve bits, Face regions/IDs, native windows and positive B affine map. Equal geometric samples or same selected IDs alone are insufficient. Parent orientation may be forward or reverse; it does not change membership.

Owner/source schema selects exact Request4 `{a,b,queries,options}`, with0..16 exact Query4 `{queryId,assetIndex:0|1,u,v}` and Options2 `{evaluationId,maximumQueries:16}`. Query IDs distinct within the batch; finite originalUV coordinates have absolute bound10000 and are lifted exactly by q.from. assetIndex0 means A,1 means B. This is rational evaluation of represented binary64 inputs, not arbitrary Fraction DTO admission or a geometry-ID namespace.

Source schema selects Result4 `{request,classifications,proof,report}` with complete request/parents and independent own copies. proof.supports maps each actual parent/support/Face/cut/UV/source context, and proof.queries retains exact decision witnesses. Each Classification has two actual Face classifications (`inside`/`boundary`/`outside`). Report contains actual query/asset/window/relation/per-Face status counts, arithmetic counts, parent validation counts/inherited receipts, rootnative/compiler/qFloat0 and exact full file/own metadata. No WorldXYZ query, viewer packet, raycast, approximate distance or new Face/Solid flag.

## Exact algorithm and decision order

Use SAME existing SectionRationalContext for whole request, max200000 operations/GCD steps,8192 integer bits/5000 DTO characters. No second q, custom Float converter, native/compiler/trace/refinement call. Raw−0 input remains raw−0 in owned query; exact rational equality treats signed zeros equally.

1. Lift originalUV=(U,V) and compare exactly against that support's ACTUAL selected U window and full original V domain. If U or V is outside, BOTH classifications are outside; do not evaluate an extended cut then label it boundary.
2. If in-window V equals Vmin/Vmax, strict parent gaps select below/above directly with the proper natural-boundary classification; do not invert or evaluate the quartic. Otherwise for A, UA=U; for B, UA=(U−offset)/scale from the fully bound positive originalUB map. This is an exact rational inverse and may be nonbinary; NEVER convert it to a native number. Verify affine endpoint/window binding from the parent proof, preserving actual native domain records without normalization.
3. Set t=(UA−UAmin)/(UAmax−UAmin) as a rational. Evaluate the respective stored degree4 cut V coefficients using exact de Casteljau: `c_i(next)=(1−t)c_i+t*c_(i+1)`, four levels, ten blends. The proof authority is the actual stored originalUV polynomial and parent's whole binding, not a sampled source Curve.
4. Compare delta=V−cutV exactly. delta0 means BOTH boundary. delta<0 selects lower; delta>0 selects upper. The other Face is outside. For the selected Face, classification is boundary on either originalU window side or its respective originalV natural boundary; otherwise inside.

Consequences: Vmin is lower-boundary only and Vmax upper-boundary only; left/right window sides belong to the selected region boundary; rectangle corners are boundary of their one applicable Face. Cut endpoints on U sides belong to both boundaries. Reverse orientation has no effect. Strict parent V gaps ensure natural boundaries never equal the cut, so these cases are unambiguous. No tolerance band or rounded-root inference is permitted.

## Exact witnesses and private seam

Source schema selects private `classifyPairedSurfaceUVQueriesTrusted(a,b,queries,q,counts,callbacks)` returning `{supports,classifications,queries}` after PUBLIC full parent/binding admission. Callbacks beginQuery sets real asset/query failure context; retainQuery charges a completed accepted prefix before further work; fail preserves BINDING/DOMAIN causes. Private aliases and the exact scalar/receipt fields are source-owner schema authority. No private parent/native/compiler/qFloat calls or alternate public admission path.

Each query witness binds sourceId/surfaceId/actual lower-upper Face IDs, support role and original rawUV. Record exact U/V, ordered rectangle-side comparison signs, outside reason (`u-min/u-max/v-min/v-max` or null), exact UA/t/cutV/delta/sign only when cut evaluation occurred, actual Bernstein coefficients or authoritative bound pcurve reference, original affine offset/scale where B applies, and boundary causes (`cut/u-min/u-max/v-min/v-max`) without guessing native observations. Null unevaluated fields distinguish early rectangle refusal from a completed polynomial decision. Exact fractions are normalized q DTOs; integer strings and all intermediate bits use existing limits. Do not serialize a fabricated native UA or claim derivative evaluation.

Count query attempts and actual affine/quartic work at real sites; every actual support/query sign comparison uses one wrapper increment immediately before q.compare. NaturalV/outside paths perform no quartic/inversion. Four chart comparisons use query-minus-lower/query-minus-upper signs, so an interior point has(+,-,+,-). Store actual deCasteljau row lengths5,4,3,2,1 only when evaluated. Count q primitives via q.counts, not formula fiction. The16 cap is workload admission, not a promise every bounded query batch fits200k arithmetic.

## Atomic ownership, envelopes and errors

Getter-safe own snapshot precedes validators and exact work: reject getters/symbols/cycles/sparse arrays/foreign prototypes/nonfinite/query arity/unknown keys/duplicate IDs. Parent failures retain actual first cause, stage and spent validation phase; pair-binding failures are distinct from query INPUT/DOMAIN-resource failures. Public q callback retains BUDGET/REPRESENTABILITY context with actual queryIndex/support; no generic catch may bury it. No partial accepted batch is returned if any query or final envelope fails. An out-of-rectangle finite point is a valid outside classification, not an error.

Owner preparation selects explicit aggregate request8MiB/result16MiB UTF16 AND UTF8 with signedzeroJSON+newline, own4M/depth64/array8192/record64/key128/string262144. These are new refusal envelopes, not oldcap widening or all-parent-maxima-fit promises. Retain full A+B+1499 repeated occurrences; size/own-count complete staged prefixes before/after parent work and final fixedpoint≤8 plus independent measure. Parent perSource/Model/Face caps remain unchanged. Valid maximal overflow may remain honestly untested.

One owned validator snapshots full Result, rebuilds ONCE from full request, compares every bit/query/witness/count/binding/file field and returns independent Report. Successful-rebuild OWNED mismatch reports actual reconstruction counts; failed rebuild retains its actual context. No public codec is needed; save authored full source-backed API files using existing bounded flow policy without cloning/widening a parser.

## Small meaningful future flow

Use SAME real1499/1511/1519 MAIN and1147 edited parents. Small nativeUV batches cover each support's strict inside below/above, exact cut values, U sides, naturalV sides, four corners and exterior points, within≤16 per request. B edited cut changes membership while originalB support stays unchanged. Use independent rational polynomial signs, full reference/raw source/cold/public/owned/atomic/getter0 checks; no geometry/native kernel replay. Keep parent native work separate, no additional campaign. Fraction-area or Face orientation can be cross-checked from retained receipts; neither substitutes for query decisions.

Concrete represented query B(U=3,V=1/32) changes MAIN upper-inside to EDIT lower-inside because the cut at originalUA0 changes from0 to3/64. The actual A edit changes Z only, so A originalUV membership stays unchanged. This is a genuine geometric decision witness without a new source family.

READY. Bounded safety/private proposal saved and shared with source author; all writes STOPPED. Exact public schema/caps/paths and native acceptance remain owner decisions.

# Paired original-UV Face membership: one bounded flow

Preparation only; no Issue, freeze, product changes or execution. Existing full native #1499→#1511A/#1519B results are the authority. Coordinate with the source proposal: `classifyPairedSurfaceUVFaces(a,b,queries,options)` and `validatePairedSurfaceUVFaceClassification`, Error/Code, public Query/Options/Report/Result types. Internal request retains FULL a/b/queries/options. Query EXACT4 is `{queryId,assetIndex:0|1,u,v}`; options are evaluationId/maximumQueries16. Table A/B correspond to assetIndex0/1, and UV pairs become separate u/v fields. All names/schema remain proposals until owner freeze, not current export claims.

## Exact membership rule

Validate each complete A/B parent ONCE and require bit-identical COMPLETE #1499 sections, not merely equal World coordinates or labels. Retain both raw Sources/Models, original chart domains/weights, all World/UV/native receipts and all ancestor flags. Resolve actual Face/Loop/shared-edge/source refs for each reported membership.

Compare query coordinates to the selected support's declared native UV rectangle first. A window U[-1,.5],V[-.5,1.5]; B window U[2,3.5],V[-.25,1.25]. A point in the original full Surface chart but outside this window is outside BOTH produced Faces. Outside priority leaves ordinate-comparison fields null. Natural V-min/max fast branches also skip quartic evaluation under the already-certified strict cut gaps; count those shortcuts truthfully.

For an inside-window query, invert the exact inherited affine original-native-U map: A uses originalUA directly; B uses UA=(UB−offset)/scale with proven positive scale. Parent uniform positive weights are already bound and cancel; evaluate the actual stored Bernstein4 cut ordinate by exact de Casteljau at that original-UA parameter. Do not introduce a new weight kernel. No float approximation, native sampler, root finder or tolerance. Keep native Curve/domain bits unchanged. General positive affine maps must use the actual offset/scale, not hardcoded UB−3.

Let delta=queryV−cutV. Lower membership is closed vmin≤queryV≤cutV; upper is closed cutV≤queryV≤vmax. Exact delta0 places the point on BOTH shared boundaries. Natural V boundaries and window U sides/corners retain all simultaneous boundary roles; classify interior/boundary/outside independently for each actual Face. Exact Fraction equality canonicalizes numerical zero only in arithmetic; original query `-0` bits remain in the owned request/result. Loop orientation does not change the occupied UV set.

## Exactly16 primary queries

MAIN uses the same genuine #1499 Sources at originalUA[-1,.5], both independent qualified Face results, and their shared native cut. The table gives original chart coordinates; no normalized/World input is substituted.

| # | Support | UV | MAIN purpose |
|---|---|---|---|
| 1 | A | [-.25,0] | lower interior |
| 2 | A | [-.25,.5] | upper interior |
| 3 | A | [-0,-0] | shared cut; preserve both signed-zero bits |
| 4 | A | [-.25,-.5] | lower natural boundary |
| 5 | A | [-1,-.5] | lower natural/window corner |
| 6 | A | [.5,1.5] | upper natural/window corner |
| 7 | A | [.75,0] | original-chart-valid but outside declared U window |
| 8 | A | [0,-.75] | outside V; both Faces outside |
| 9 | B | [3,1/64] | MAIN upper interior; edited lower interior |
| 10 | B | [3,0] | MAIN shared cut; edited lower interior |
| 11 | B | [2,1] | shared cut/window-left corner on both Faces |
| 12 | B | [3.5,-.25] | lower natural/window-right corner |
| 13 | B | [3,1.25] | upper natural boundary |
| 14 | B | [2.75,-.125] | lower interior |
| 15 | B | [3.75,0] | original-chart-valid but outside declared U window |
| 16 | B | [3,-.5] | outside V; both Faces outside |

The independent oracle uses original fixture formulas for MAIN cutV=u², edited B cutV=f(u)=3/64+59u²/64+u⁴/32, and exact represented query Fractions. It also compares the operator's returned ordinate/delta/parameter Fractions to direct independent evaluation of actual stored cut coefficients. MAIN areas and Face embedding remain inherited facts, not re-proved numerical kernels. No sampler or Fraction-kernel campaign.

## One edit, file and orientation lifecycle

Build original section→A/B→classification, then ONE actual #1147 A[1][0].z edit −1→−.875; retain the complete editor receipt and rebuild section→A/B→classification from edited raw Source. B Source/Model remains identical. At query9, originalUA0 gives MAIN delta1/64>0 and edited delta−1/32<0, a clear B upper→lower change. Query10 moves from shared boundary to lower interior. Every A query remains unchanged because original UVA cut stays v=u²; edited original Surface World geometry still changes.

Save full raw original/edited Sources, editor/section/A/B parents, all16 queries and classification requests/results, exact Fraction receipts, actual World sources/UV JSON and size/hash ledgers. Fresh-read/full-request reconstruction cold-compiles actual Sources and rebuilds parents/classifier; compare complete owned records with signed-zero equality. No new codec or parser bridge. One MAIN emitted public-eight-name replay plus whole-owned classifier validation once is enough.

One bounded reverse control builds both parents with whole-loop reverse only and compares the SAME16 membership statuses, boundary roles and exact query Fractions against MAIN. Classification orientation metadata changes and is checked separately; full Classification records are not asserted equal across reversal. Do not rerun old demos or a broad ancestor ownership/public campaign. An independently valid old-A/new-B pair must refuse before query classification because their complete exact sections differ.

## Work, caps and controls

Proposed same envelopes: full request8MiB/result16MiB UTF16 AND UTF8 negative-zero JSON+newline, own4M; inherited Source/native/Model caps stay unchanged. Actual combined fit must be measured, not inferred from parent success. One shared bounded rational context should cover all16 exact classifications, with existing200k operations/GCD200k/8192-bit/5000-character Fraction guards. Direct root native/compiler/root-solver/float-conversion counts0. Two parent validations and all their real delegated work remain separate from query arithmetic and additional cold/editor/owned/public work.

Controls: 17th query capacity; duplicate query IDs, unsupported support/frame/nonfinite UV, malformed/sparse/query getter0, stale qualified parent/source/UV/Face refs, independently valid mismatched sections, non-noop owned query/status/boundary-role/Fraction/count/file-size mutations, cycle/sparse and atomic accepted-file retention. Boundary expectations use exact equality, never tolerance or snapped query coordinates. Do not fabricate source/result/work overflow; mark untested cap edges explicitly.

Membership concerns the two actual closed Faces per original support inside the declared window. It does not create shared global topology, sewing, Body/material classification, Solid, arbitrary WorldXYZ membership, other intersection branches, Boolean, mesh or Viewer acceptance. READY; external plan saved and all writes stopped.
