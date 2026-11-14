# #1519 original B XZ complementary Faces — frozen before-code contract

Owner selected 2026-10-11. Native parent67f8a943bcc2e2eeb3361ca9752eb4ef97aa427c; actual parent adoption34638bba16745caa719dde702c8f7379aee04080. Exactly five additive owned paths; 34 inherited provider hashes frozen externally. Public eight names, private nine arguments, schema/caps below are final. FIRST affected build and ONE B lifecycle only, root executes after all authors STOP. Preserve failed outputs and actual causes; no code acceptance is claimed here.

First profile positive originalUB scale; actual natural UB and unchanged shared UA domains coexist. Original B XZ projection is authority, no XYZ permutation or A certificate cast. Actual Model8, strict gaps and all seven entire edge bindings; dimensionless rational UV areas. No Body/Solid/sewn topology/material Boolean/outside-window/general trim/physical area/publication. Negative physical slopes remain admitted within this profile.

The flow constructs MAIN, one actual1147 A edit, and reverse B results. Retain inherited A receipts separately without a duplicate A acceptance campaign. Root publishes native once to GPU/Loader/Integration, actual local adoption separately after fixed Git verification. Product remote push/PR/release remain excluded.

# B-only complementary Face source plan

Proposal for #1519. This note is not implementation or native acceptance. Preserve #1511 unchanged.

Use five additive paths: `packages/barocss-cad/src/paired-surface-b-uv-split-faces.ts`, `packages/barocss-cad/src/paired-surface-b-uv-split-faces-proof-internal.ts`, package `src/index.ts`, package `README.md`, and `examples/cad-nurbs/paired-surface-b-uv-split-faces-demo.mjs`.

The input is the FULL #1499 exact paired result. Select `request.assets[1]`, `originalModels[1]` and `report.selections[1]`. Preserve the complete A and B sources, Models, World Curve, both original UV Curves and proofs. Do not consume or cast an A-side Face result.

The first profile requires exact positive `proof.originalUB.scale`. B.X is affine in original UB and B.Z is affine in original VB. Their nonzero derivative product gives an injective XZ projection. Native normal Y is the negative of that product. B.Y remains its actual polynomial. Negative physical slopes remain valid if the UB map scale is positive; no axis permutation or extra orientation flip.

The B window endpoints are copied from the ACTUAL B UV Curve endpoint U coordinates and checked exactly against offset + scale * original UA endpoints. Natural boundary Curves keep original UB parameters. The shared World and B UV Curves keep original UA parameters and all knots, weights, IDs and coefficient bits. Never retag their domains. MAIN has UB window [2,3.5] and shared UA [-1,.5].

Reuse `extractSurfaceIsoCurve` from `surface-isocurve.ts`, with fixedAxis v at original B Vmin/Vmax. Both results use increasing original UB and retain full Source0/Model1/provenance. Feed each real source to `extractSourceCurveInterval` from `source-curve-interval-extraction.ts`, preserving its CurveID and using the actual B window and maximumObservations256. Its inclusive endpoint/proper-subrange admission supports [2,3.5] inside original [2,4]. Retain BOTH complete interval receipts. The one new right cut has dyadic alpha3/4. Arbitrary midwindows may round and must pass the new exact whole composition proof or refuse; no kernel repair.

Create four native degree1 side World Lines and six native UV Lines from copied actual endpoint records. Validate those DTOs with unchanged `validateCurve`. Adopt ONE Model8 containing original B and seven World Curves via `adopt` exported by `own-plane-cylinder-intersection-internal.ts` (actual signature Model -> {source,model}). UV DTOs stay dimensionless JSON outside World Source. Source refs bind actual Model.name and object indices, not prefix guesses. Original source-qualified Model labels may repeat.

Use six global vertices, seven global edges, two loops/Faces and eight Uses. Edge order bottom/rightLow/rightHigh/top/leftLow/leftHigh/sharedCut. Lower senses F/F/R/R; upper F/F/R/R beginning at sharedCut. Shared cut Uses are opposite. Apply requested reverse to BOTH complete Use arrays and senses once; preserve every Curve geometry and native domain.

The private nine-argument proof receives the actual Model8 bundle. It proves all actual World/UV/original-B compositions with zero residual, strict positive cut-to-Vmin/Vmax Bernstein4 gaps, positive affine UB map, exact source binding, loop/vertex agreement, and the XZ embedding. Normalize to Bernstein4 in PROOF only. UV areas include dUB/dUA=scale; return Fractions only, never physical Surface area. MAIN areas3/4+3/2=9/4. Actual A edit changes B UV areas to4083/5120+7437/5120=9/4 while original B remains unchanged.

Direct work: one FULL1499 validation; two iso extractions; two FULL source interval extractions; four side World validations; six UV validations; one Model8 adoption. Observe each global edge at five endpoint/quarter/midpoint slots:35 slots,70 CurveD0,70 CurveD1 attempts,35 SurfaceD0 and35 SurfaceD1 attempts. Preserve actual native C0 refusal states, nullable chains, and physical versus UV gap units. Count inherited provider work separately.

Proposed refusal envelopes4MiB request/16MiB result, own4M/depth64/array8192/record64/string262144, source262144, Model16, q operations/GCD200k/8192bits/float0. Full prefixes and final fixed-point sizing are mandatory, not a fit promise. Shared38 fresh role inventory follows1511 under a distinct prefix. No whole outside-window split, A split, sewn manifold, Body, Solid, generic Boolean or global binary64 evaluation certificate.

One primary flow: rebuild genuine curved1499 on UA[-1,.5], create B Faces, apply the real1147 A pole edit and rebuild, then whole-loop reverse. Save complete raw/request/World/UV/full-parent records, cold recompile Model8, and validate owned reconstruction/public compiled APIs. Keep A1511 acceptance separately. A negative UB map is a genuine profile refusal; general-window exact coefficient refusal retains its actual upstream cause. Native execution remains primary-owned and unrun for this new family.

# #1519 exact B-side schema proposal

Before-code proposal. Owner publication controls the final contract. Existing #1511 and all providers remain unchanged.

```ts
import type {Curve, Model, Point} from './types.js';
import type {CurveD1Result, SurfaceD1Result} from './derivatives.js';
import type {ExactPairedVLinearSurfaceIntersectionResult} from './exact-paired-vlinear-surface-intersection.js';
import type {SurfaceIsoCurveResult} from './surface-isocurve.js';
import type {SourceCurveIntervalExtractionResult} from './source-curve-interval-extraction.js';
import type {SectionFraction, SectionRationalContext} from './section-rational-internal.js';
type F=SectionFraction;
type Sense='forward'|'reverse';
type Role='bottom'|'rightLow'|'rightHigh'|'top'|'leftLow'|'leftHigh'|'sharedCut';
type VRole='bottomLeft'|'bottomRight'|'topRight'|'topLeft'|'cutLeft'|'cutRight';
type Size={utf16:number;utf8:number};
type SourceRef={sourceField:'world.source';modelField:'world.model';modelName:string;objectIndex:number;curveId:string};
type SupportRef={sourceId:string;surfaceId:string;
  sourceField:'request.section.request.assets[1].source';modelField:'request.section.originalModels[1]';
  modelName:string;objectIndex:number};
export interface PairedSurfaceBUVSplitFacesOptions {
  evaluationId:string;resultIdPrefix:string;orientation:Sense;
  maximumIsoCurves:2;maximumIntervals:2;maximumObservations:35;
}
export interface PairedSurfaceBUVSplitFacesRequest {
  section:ExactPairedVLinearSurfaceIntersectionResult;options:PairedSurfaceBUVSplitFacesOptions;
}
type Vertex={id:string;role:VRole;sourceId:string;surfaceId:string;world:Point;uv:Point};
type Edge={id:string;role:Role;curve:Curve;vertexIds:[string,string];
  pcurve:{coordinateSystem:'original-native-uv';lengthUnit:'dimensionless';curve:Curve};
  origin:{kind:'restricted-isocurve'|'exact-fixed-u-line'|'paired-section';index:number|null};sourceRef:SourceRef};
type Use={id:string;edgeId:string;vertexIds:[string,string];sense:Sense;interval:[number,number];pcurveId:string};
type Loop={id:string;uses:[Use,Use,Use,Use]};
type Face={id:string;sourceId:string;surfaceId:string;outerLoopId:string;orientation:Sense;region:'below-cut'|'above-cut'};
type World={source:string;sourceVersion:0;model:Model};
type D1<T>={status:'evaluated';value:T}|{status:'native-refused';reason:string;nativeErrorName:string};
type Observation={edgeId:string;edgeIndex:number;index:number;parameter:number;
  world:{d0:Point;d1:D1<CurveD1Result>};pcurve:{d0:Point;d1:D1<CurveD1Result>};
  surface:{d0:Point;d1:D1<SurfaceD1Result>};chain:Point|null;
  residuals:{pointGapMM:number;worldD0D1PointGapMM:number|null;uvD0D1PointGap:number|null;
    surfaceD0D1PointGapMM:number|null;relativeChainGap:number|null}};
type EdgeProof={edgeId:string;role:Role;sourceRef:SourceRef;nativeDegree:number;
  nativeDomain:[number,number];nativeWeights:number[];proofDegree:4;
  worldCartesian:F[][];uvCartesian:F[][];composedSurfaceCartesian:F[][];
  residuals:F[][];wholeGap:{exact:F;upper:0}};
type Restriction={edgeId:string;isoIndex:0|1;intervalIndex:0|1;fixedOriginalV:number;
  originalDomain:[number,number];effectiveDomain:[number,number];isoCurveId:string;
  intervalCurveId:string;worldCurveId:string;wholeIsoSourceBinding:true;
  wholeIntervalSourceBinding:true;identityParameterMap:true;sourceRestrictionResiduals:F[][]};
type Connector={edgeId:string;role:'rightLow'|'rightHigh'|'leftLow'|'leftHigh';
  fixedOriginalU:number;worldEndpoints:Point[];uvEndpoints:Point[];
  expectedSurfaceEndpoints:F[][];endpointResiduals:F[][];wholeAffineResiduals:F[][]};
type Proof={schema:'barocss-paired-surface-b-uv-split-faces-proof';version:0;support:SupportRef;
  window:{u:[number,number];v:[number,number]};
  parameterMap:{originalUAInterval:[number,number];originalUBInterval:[number,number];
    offset:F;scale:F;uBCoefficients:F[];uBDerivative:F[];minimumUBDerivative:F;
    endpointResiduals:F[];positiveScale:true;sharedCutOriginalUAUnchanged:true;
    boundaryOriginalUBUnchanged:true};
  projection:{xIntercept:F;xDerivative:F;zIntercept:F;zDerivative:F;
    xzDeterminant:F;nativeNormalY:F;gramLowerBound:F;nonzero:true;globallyInjectiveOnOriginalB:true};
  cut:{worldCurveId:string;pcurveId:string;parentEvaluationId:string;degree:4;
    uCoefficients:F[];uDerivative:F[];minimumUDerivative:F;vCoefficients:F[];
    lowerGaps:F[];upperGaps:F[];minimumLowerGap:F;minimumUpperGap:F;strictVInterior:true};
  restrictions:[Restriction,Restriction];connectors:Connector[];edges:EdgeProof[];
  uvRegions:{lowerArea:F;upperArea:F;windowArea:F;sumResidual:F;
    areaUnit:'dimensionless-uv2';closedCoverOfWindow:true;disjointInteriors:true;
    sharedBoundaryOnlyCut:true;outsideWindowUnclaimed:true};
  faceCertificates:{faceId:string;loopId:string;sourceId:string;surfaceId:string;
    region:'below-cut'|'above-cut';orientation:Sense;closedDiskCertified:true;
    exactWorldSurfaceAgreement:true;originalXZProjectionAuthority:true;orientedUVSimpleCycle:true}[];
  wholeModelGapZero:true;originalInputsPreserved:true;
  authority:'full-exact-paired-section-actual-restricted-isocurves-and-original-b-xz-projection'};
export interface PairedSurfaceBUVSplitFacesResult {
  request:PairedSurfaceBUVSplitFacesRequest;isoCurves:[SurfaceIsoCurveResult,SurfaceIsoCurveResult];
  intervals:[SourceCurveIntervalExtractionResult,SourceCurveIntervalExtractionResult];world:World;
  vertices:Vertex[];edges:Edge[];loops:[Loop,Loop];faces:[Face,Face];proof:Proof;
  observations:Observation[];report:PairedSurfaceBUVSplitFacesReport;
}
export interface PairedSurfaceBUVSplitFacesReport {
  schema:'barocss-paired-surface-b-uv-split-faces';version:0;evaluationId:string;
  parentEvaluationId:string;support:SupportRef;orientation:Sense;
  window:{u:[number,number];v:[number,number]};originalUAInterval:[number,number];
  originalUBMap:{offset:F;scale:F};lengthUnit:'mm';uvLengthUnit:'dimensionless';
  parameterFrame:'original-b-u-window-and-unchanged-original-a-u-shared-cut';
  vertexCount:6;edgeCount:7;faceCount:2;loopCount:2;useCount:8;worldObjectCount:8;
  sharedCutEdgeId:string;sharedWorldCurveId:string;sharedPcurveId:string;
  worldModelName:string;reservedIds:string[];minimumLowerGap:F;minimumUpperGap:F;xzDeterminant:F;
  wholeEdgeModelGapMM:0;maximumObservedPointGapMM:number;maximumObservedRelativeChainGap:number;
  derivativeCounts:Record<'world'|'pcurve'|'surface',{evaluated:number;refused:number}>;
  directCounts:{parentValidationCount:1;isoCurveExtractionCount:2;sourceIntervalExtractionCount:2;
    sideWorldValidationCount:4;newUVValidationCount:6;worldModelAdoptionCount:1;
    observationCount:35;curveD0Count:70;curveD1AttemptCount:70;surfaceD0Count:35;
    surfaceD1AttemptCount:35;rationalFloatConversionCount:0};
  inheritedCounts:{parent:ExactPairedVLinearSurfaceIntersectionResult['report']['directCounts'];
    iso:[SurfaceIsoCurveResult['report'],SurfaceIsoCurveResult['report']];
    intervals:[SourceCurveIntervalExtractionResult['report']['directCounts'],SourceCurveIntervalExtractionResult['report']['directCounts']]};
  rationalCounts:ReturnType<SectionRationalContext['counts']>;
  quality:{individualFaceEmbedded:true;closedUVDisks:true;complementaryWindowRegions:true;
    exactWorldSurfaceAgreement:true;sharedCutUnchanged:true;oppositeSharedUses:true;
    fullOriginalSourcesAndBothUVRetained:true;parentFlagsUnchanged:true;
    wholeOriginalOutsideWindowSplit:false;aSplitProduced:false;sewnManifold:false;
    wholeBodyTopologyCertified:false;solid:false;occupiedVolumeCertified:false;
    worldSurfaceAreaComputed:false;genericBoolean:false;globalBinary64EvaluationErrorCertified:false;
    manufacturingToleranceCertified:false;publication:false;ownership:'independent-copied-cpu-data-gc'};
  fileSizes:{request:Size;result:Size};ownValues:number;
  limits:{maximumIsoCurves:2;maximumIntervals:2;maximumSideLines:4;maximumVertices:6;
    maximumEdges:7;maximumFaces:2;maximumUses:8;maximumWorldObjects:8;maximumUDegree:2;
    vDegree:1;maximumCutDegree:4;maximumProofDegree:4;maximumObservations:35;
    maximumNativeObservationAttempts:210;sourceCharacters:262144;sourceUTF8Bytes:262144;
    maximumOriginalModelObjects:16;requestBytes:4194304;resultBytes:16777216;
    ownValues:4194304;ownDepth:64;arrayElements:8192;recordFields:64;keyCharacters:128;
    stringCharacters:262144;prefixCharacters:12;identityCharacters:48;rationalOperations:200000;
    gcdSteps:200000;rationalIntegerBits:8192;fractionIntegerCharacters:5000;
    maximumRationalFloatConversions:0;maximumSettlePasses:8};
  workScope:'direct-parent-iso-interval-adoption-and-edge-observations-with-inherited-work-separated';
  budgetFailure:'atomic-no-partial-complementary-faces';
}
export const PairedSurfaceBUVSplitFacesDiagnosticCode={INPUT:'INPUT',IDENTITY:'IDENTITY',PARENT:'PARENT',
  SUPPORT:'SUPPORT',DOMAIN:'DOMAIN',ISO:'ISO',INTERVAL:'INTERVAL',REGION:'REGION',
  REPRESENTABILITY:'REPRESENTABILITY',BINDING:'BINDING',NATIVE:'NATIVE',BUDGET:'BUDGET',FILE:'FILE',OWNED:'OWNED'} as const;
type Code=typeof PairedSurfaceBUVSplitFacesDiagnosticCode[keyof typeof PairedSurfaceBUVSplitFacesDiagnosticCode];
type ErrorContext={phase:'input'|'parent'|'iso'|'interval'|'side'|'uv'|'adoption'|'proof'|'observation'|'file'|'owned';
  edgeIndex:number|null;observationIndex:number|null;
  directCounts:{[K in keyof PairedSurfaceBUVSplitFacesReport['directCounts']]:number}};
export class PairedSurfaceBUVSplitFacesError extends Error {
  readonly code:Code;readonly context:ErrorContext;
  constructor(code:Code,detail:string,context:ErrorContext,cause?:unknown);
}
export function buildPairedSurfaceBUVSplitFaces(section:ExactPairedVLinearSurfaceIntersectionResult,
  options:PairedSurfaceBUVSplitFacesOptions):PairedSurfaceBUVSplitFacesResult;
export function validatePairedSurfaceBUVSplitFaces(result:PairedSurfaceBUVSplitFacesResult):PairedSurfaceBUVSplitFacesReport;
```

Private exports only: `PairedSurfaceBUVSplitFacesProof`, `PairedSurfaceBUVSplitVertex/Edge/Loop/Face/World` aliases of the exact nested types above; known `PairedSurfaceBUVSplitFacesProofError` has code SUPPORT|DOMAIN|REGION|REPRESENTABILITY|BINDING, edgeIndex:number|null, role:Role|null, bounded message/cause. Never bury q errors.

```ts
export function provePairedSurfaceBUVSplitFacesTrusted(
  section:ExactPairedVLinearSurfaceIntersectionResult,
  isoCurves:[SurfaceIsoCurveResult,SurfaceIsoCurveResult],
  intervals:[SourceCurveIntervalExtractionResult,SourceCurveIntervalExtractionResult],
  world:World,vertices:Vertex[],edges:Edge[],loops:[Loop,Loop],faces:[Face,Face],
  q:SectionRationalContext,
):Proof;
```

Operational bindings: `extractSurfaceIsoCurve(B,{fixedAxis:'v',parameter:Vmin/Vmax,curveId})`; full interval Request5 `{source:iso.source,sourceVersion:0,curveId:iso.curve.id,interval:actualUBWindow,maximumObservations:256}`. Actual result8 fields request/source/originalModel/model/originalCurve/curve/provenance/report; source-qualified donor Model.name stays intact. Actual adoption import is `adopt as adoptSourceModel` from `./own-plane-cylinder-intersection-internal.js`, taking actual Model and returning `{source,model}`; add sourceVersion0. It compiles complete Model8. No UV Source emission.

38 fresh IDs: evaluationId; prefix_bottom/top (iso/interval aliases count once); prefix_right_low/right_high/left_low/left_high; prefix_uv0..5; prefix_v0..5; prefix_e0..6; prefix_l0..1; prefix_f0..1; prefix_use0..7. Reserve against complete parent identities without inventing global uniqueness for fixed qualified Model labels. Borrow original B Surface and unchanged World/B UV cut IDs. Adopted Model order B,bottom,rightLow,rightHigh,top,leftLow,leftHigh,sharedCut; Edge.sourceRef indices1..7, Surface support index0 in World plus its complete original selected context.

Vertices order BL/BR/TR/TL/CL/CR. Canonical edges endpoint pairs[0,1],[1,5],[5,2],[3,2],[0,4],[4,3],[4,5]. Side origin.index0..3 corresponds edges1/2/4/5; bottom/top origin.index0/1; sharedCut index null. Lower Uses edges0F/1F/6R/4R; upper6F/2F/3R/5R. Whole reverse reverses arrays and senses once. Use.interval always its actual Curve domain, including UA for cut and UB for natural boundaries. No Curve reversal/domain retag.

All proof vectors are degree4 Bernstein on EACH actual edge parameter after exact affine normalization. Original source tensor uses actual original UV powers. Cut uDerivative/minimumUDerivative are dUB/dUA=positive scale; originalUA interval stays explicit. Boundary restrictions use identity originalUB. UV areas integrate with the UB map Jacobian. Actual parameterMap endpoint residuals are two zero Fractions. Projection nativeNormalY=-xzDeterminant; Gram bound determinant². Strict V gaps mandatory. Copied native endpoint ±0 records may differ from domain metadata; compare fixed-coordinate equality with exact Fractions and retain all bits. Derivative chain uses actual UV derivatives, including scale on shared cut.

Five slots per edge: native endpoints,quarters,midpoint. Counts increment BEFORE each attempt; errors copy the actual prefix and preserve causes. Native wholeD1 C0 refusal only is retained; other failures NATIVE. All finite norms checked before ratios. Physical maximum uses pointGapMM/worldD0D1PointGapMM/surfaceD0D1PointGapMM; UV gap stays dimensionless separately. Validate owned by one full rebuild and bit comparison, returning an independent Report. Prefix/fullfile UTF16 and UTF8+newline caps, getter-safe snapshots, finite fixed-point8 sizing and signed-zero JSON are required. Old provider caps stay unchanged. No codec/runtime probe in this preparation.

No unresolved schema choices. Native acceptance of this new family is unrun. Parent/flow selection is owner-controlled.

# Original-B paired UV complementary Faces: bounded safety proposal

2026-10-11. Read-only next-child preparation after1511. No1511/product edits, native/API/runtime/build/type/syntax/test execution, commits, remote writes or additional agents. Preserve the FULL1499 section, including originalA Source/Model/UV and all parents. No originalXYZ axis permutation, Source replacement or Plane/1511 certificate cast.

## Minimal feasible profile and honest parameter maps

Select originalB only: X=x0+x1*S, Y=polynomial(S) degree≤2, Z=z0+z1*T; constant positive weights checked before cancellation, x1*z1 nonzero. Its XZ projection is globally injective. Signed native `(Bs×Bt).y=-x1*z1`; Gram has lower bound `(x1*z1)^2`. Preserve native orientation and the signed projection determinant; negative physical axis slopes do not independently reverse UV loops.

FULL1499 gives originalUB map S=offset+scale*UA and originalB.V curve T(UA) with common World/PcurveB degree4. Choose `scale>0` for the first B child. Negative or zero scale is an explicit profile refusal; a negative-scale implementation needs additional direction/endpoint maps and must not silently reverse the World curve or source. Require strict whole Bernstein4 gaps T−B.Vmin and B.Vmax−T>0, not only1499 inclusive hulls.

The declared B window is `[PcurveB.first.U,PcurveB.last.U]`, copied from its actual represented endpoint controls, checked against the exact affine map and originalB U domain. It is a proper ordered subwindow for unchanged1378. Retain actual cut Curve parameter UA and its exact actual domain; bottom/top natural Curves and their UVs use ORIGINAL UB. Side Lines/UVs use their real native[0,1] domain. Each Use interval follows its own edge's native domain. There is no single-global-parameter substitution into the stored graph.

Private whole-edge proofs normalize only proof polynomials to local[0,1] for each actual World/pcurve pair, then elevate to Bernstein4. Natural UV is `(S,SfixedV)` with nativeparameterS identity; cut UV is the unchanged1499 PcurveB `(offset+scale*UA,T(UA))`; side UV fixes originalS and is affine in originalT. Actual untouched B tensor composed with these real UV polynomials must equal every stored World edge coefficient exactly. Parent affine map/whole binding is inherited only after complete1499 owned validation; no sample gaps or Curve aliases replace it.

## Actual reusable source/native dependencies

Reuse `extractSurfaceIsoCurve(B,{fixedAxis:'v',parameter:B.Vmin/Vmax,...})` twice, then `extractSourceCurveInterval` twice on their ACTUAL Source0/Model1 with the copied original-UB window. At the primary UB[2,3.5] in originalUB[2,4], only the right cut is fresh, alpha3/4. Actual native interval outputs still require exact whole originalB composition; rounded coefficients refuse without repair. Four copied-endpoint side World Lines and six actual originalUV Lines plus unchanged cut retain the6V/7E/2Loop/2Face/8Use pattern. ONE adopted WorldSource/Model8 binds untouched B at object0, canonical seven Curve roles1..7 with actual model/source-qualified refs; full originalA context stays in the retained1499 parent.

Canonical increasing-originalUB cut is shared once; lower cycle bottomF/rightLowF/cutR/leftLowR and upper cutF/rightHighF/topR/leftHighR. One common requested reverse orientation reverses both complete Use arrays/senses/intervals ONCE. Since scale>0, UA-forward cut is also UB-forward; natural edge native intervals remain UB, not copied from cutUA. Shared effective Uses are opposite. This proves two originalB graph disks covering this B-U window×FULLB-V with disjoint interiors/shared cut, not outside-window coverage or a sewn Body/Solid/material claim.

## Static primary and real1147 edit checks

Existing genuine originals A(u,v)=(u,v,u²), B(s,t)=(s−3,(s−3)²,t), UA[-1,.5] give offset3/scale1 and originalUB[2,3.5]. B.V domain[-1/4,5/4]. MAIN native cutT degree4 controls are `[1,1/4,-1/8,-1/8,1/4]`. Lower hull minimum is1/8 and upper minimum1/4; both strict.

Actual1147 A.controlPoints[1][0].z -1→-.875 gives

`f(u)=3/64+59u²/64+u⁴/32`.

On UA[-1,.5], its Bernstein4 coefficients are `[1,67/256,-31/512,-37/512,143/512]`. They are all exactly represented dyadics. B lower hull minimum is91/512, upper minimum1/4. Its B.V graph remains strictly interior; B support is unchanged but the shared cut, connectors and both regions change. No native run for this B child is claimed.

Fraction-only UV areas, integrated in originalUB:

* MAIN lower3/4, upper3/2, sum9/4;
* EDIT lower4083/5120, upper7437/5120, sum9/4.

The edited cut integral is2163/5120; originalB rectangle area is `(3/2)*(3/2)=9/4`. In general integrate `scale*∫UA T(UA)dUA`; lower/upper add/subtract the actual B.V endpoint constants over exact UB width. Keep all area outputs rational; denominator5 is not a coordinate representability failure. Private qfloat0 requires copied new coordinates and fraction-only diagnostics, not rounded area conversions.

## Refusal/budget/proof boundary

Explicitly refuse unsupported UBscale≤0, nonproper/out-of-original UB windows, nonstrict B gap hulls, changed inherited World/PcurveB, mismatched UA cut versus UB natural native domains, nonuniform actual native weights, nonzero entire originalB edge composition residuals and inconsistent source/Model8/endpoint/Use maps. A legal1499 inclusive-boundary result may fail the stricter Face child; retain its actual cause and unchanged parents. Repeated old1378 two-cut rounding is not cured. Unexpected native failures remain actual stage/cause, no invented tangent or derivative state.

Five proposed paths: new B public leaf, private B proof leaf, one B demo, additive index/README; do not edit1511's accepted A leaf/proof. Actual delegated/native/compile work is separated from full parent/iso/interval work. Use SAME q200k/GCD200k/bits8192/DTO5000 with no secondq/native/compiler/parent calls in private. Full request/result/own/prefix/final envelopes and exact source/ID/observation inventories need explicit before-code freeze and actual measurement; old limits do not guarantee combined fit. Typed owned rebuild, fresh source/cold/public equality and genuine non-noop controls are still necessary. This is a concrete bounded follow-up, not a new general trimming kernel.

READY. Static polynomial/domain/orientation/area plan saved; all writes stopped. Native acceptance and final public/private schemas/caps remain owner decisions.

# Exact paired cut → two original-B XZ strip Faces

Before-code bounded plan only. No product changes or execution. Preserve the existing #1499 exact pair and #1511 original-A split provider. The new result consumes the FULL actual #1499 certificate, not a sampled trace or an A-Face cast. Full original A/B Sources, Models, original UVs, weights, domains and every parent flag remain unchanged.

## One real lifecycle

Reuse the same genuine complete Sources A(u,v)=(u,v,u²), B(s,t)=(s−3,(s−3)²,t), unit weights, A.U[-1,1]/V[-.5,1.5], B.U[2,4]/V[-.25,1.25]. Build #1499 on declared original-UA[-1,.5]. Its positive originalUB.scale=1 and offset3 map the B window to originalUB[2,3.5]. Preserve the independently produced #1511 A-Face result as a separate full receipt; it is not authority for B embedding.

Produce two complementary original-B Faces: −.25≤t≤(s−3)² and (s−3)²≤t≤1.25. Their shared World Curve and original-B UV Curve are borrowed unchanged from #1499. The cut Curves still have native parameter original-UA[-1,.5]; they are never relabelled as original-UB Curves. The B support and natural boundary Curves retain original-UB parameter s.

Perform ONE actual #1147 edit A[1][0].z: −1→−.875, keeping the whole editor receipt and B asset unchanged. Rebuild #1499, the two A-Faces and the two new B-Faces. Original B remains the same surface, but the cut now has t=f(s−3), f(u)=3/64+59u²/64+u⁴/32. Its u=0 World Z moves to3/64. Thus the B partition and side endpoints change without editing B or fabricating two accepted pieces. Retain all full originals/parents/children; no duplicate numerical or kernel campaign.

## Actual native providers and parameter authority

Use two genuine `extractSurfaceIsoCurve` calls on selected B, fixedAxis v at actual B.Vmin/maximum. Both native natural Curves initially span B.U[2,4]. Apply actual `extractSourceCurveInterval` to each emitted Source with interval[2,3.5], maximumObservations256. The sole cut has alpha3/4; the original Umin is copied. Keep complete two iso/two interval receipts and require every actual restricted Curve coefficient to compose exactly with B. Their old sampled1e-7 observations are not the whole-model proof.

Create four actual fixed-original-UB side Lines and four dimensionless UV side Lines; natural UVs are global degree1 original-UB identity lines. Sides keep native parameter0..1. Shared cut World/UV remains native original-UA. Match endpoint World/UV bits and use an explicit proven UB=offset+scale×UA map for curve-order and strip proofs. Positive scale is the first profile; negative/zero maps refuse instead of reversing/retagging native domains. Each Use.interval comes from its own actual Curve domain, so cut intervals[-1,.5] coexist with natural intervals[2,3.5].

Emit ONE actual World Model8 containing original B and canonical seven World Curves: bottom/rightLow/rightHigh/top/leftLow/leftHigh/sharedCut. Full graph has6Vertices,7Edges,2Loops,2Faces,8Uses, one shared cut Edge/two opposite effective Uses. Dimensionless pcurves stay JSON. Full geometry-source cold compilation cannot restore topology alone; full request/result reconstruction restores it. Fixed Model aliases remain qualified, fresh local topology/curve IDs are reserved against all parent contexts. No new curve/source/native-cap widening.

## Exact projection, partition and areas

B.X=s−3 and B.Z=t give exact XZ projection determinant1 and globally injective graph B=(X,Y(X),Z). Its natural original Surface normal is proportional(2X,−1,0); do not use A's XY/+Z normal. Canonical forward loops still follow UV(s,t) positive orientation: lower bottomF/rightLowF/cutR/leftLowR; upper cutF/rightHighF/topR/leftHighR. Common reverse flips both whole loops once, without reversing stored cut geometry or applying an additional projection-sign flip.

Normalize only proof polynomials to each actual edge's native parameter. Require full stored World=B(originalUV) coefficient residual0 for all seven edges; affine side restrictions and natural-interval identities are included. Entire graph embedding/strict positive gap certificates concern the declared B window only. MAIN degree4 cut-V coefficients [1,1/4,−1/8,−1/8,1/4] have positive lower/upper gap hulls. Edited cut-V coefficients [1,67/256,−31/512,−37/512,143/512] likewise fit B.V strictly; minimum edited lower gap=91/512, upper gap=1/4.

Independent exact UV integration uses ds=scale×du, not a native-domain substitution by assumption. MAIN integral u²=3/8 gives lower area3/4 and upper3/2. Edited delta integral is243/5120, so lower=4083/5120 and upper=7437/5120. Both sums equal9/4=(3/2)×(3/2). These are dimensionless UV areas; denominator5120 legitimately retains factor5. No physical Surface area, occupied volume or Solid claim is inferred. A's UV areas remain9/8+15/8=3 and are a separate coordinate-chart conservation result.

## One source/API/file acceptance flow

CLI `--source <output-directory>` uses MAIN, the same actual A edit and a separate reverse request. Save raw original/edited Sources, full paired/A/B/editor/iso/interval receipts, Model8 World source, both original parent UVs and the full B UV graph JSON. Save full requests/results with negative-zero JSON+newline and actual size/hash/work ledgers. Fresh-read every raw Source and full request; cold compile actual Models and rebuild exact pair/A/B results. One MAIN emitted B-public-eight-name replay and whole-owned validation suffice. Keep root native observations, delegated iso/interval samplers, parent validation and additional demo/editor/cold work separate.

Controls cover wrong source-qualified B support, stale parent/UV metadata, negative map profile, strict-gap degeneracy, wrong native domain/mapped endpoint, planned local IDs, native/source bounds, source string cap, non-noop owned curve/Use/area/source/count mutations, getter0/cycle/sparse and atomic accepted-file retention. Reuse the old two-cut midwindow only if required as one precision refusal, preserving actual earlier producer cause or exact acceptance. Do not force aggregate/result/work overflow. All cap-fit and positive native admission remain unrun until the sole first gate. No Body, sewn manifold, general split, mesh, Boolean, Viewer or new codec claim.

READY. External plan saved; all writes stopped.
