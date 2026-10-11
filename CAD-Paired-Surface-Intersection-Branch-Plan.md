# Trace a transverse intersection branch on two original native Surfaces

Tracking: [#1426](https://github.com/barocss/barocss/issues/1426). Status: PLANNED native functional foundation under #535 BREP-03/#503. No implementation, numerical result or run. CAD2 selects its own ready order; preserve active #1417. The final requirement remains general Surface–Surface intersections/trim Curves, all branches/contact/tangency and explicit geometric uncertainty. This step does not redefine that requirement as a fixture engine.

## Actual missing function and dependencies

At inspected Integration e7ab6475, #1201 intersects a Surface with a Plane; #1253 binds that section and #1327 constructs a section band Face. None provides a paired-UV trace for two genuinely curved Supports. ALL-state Surface–Surface/paired-intersection title audits found no matching bounded child. Reuse complete native Source0 compilation plus public evaluateSurface/evaluateSurfaceD1; no external CAD kernel.

## Proposed reusable local branch contract

Caller supplies two complete original Source0 assets, actual selected Surface IDs, one perturbed original-UV seed and an explicit ordered native-UA station schedule. Preserve both full Models/sources/siblings, independent source namespaces and original nonunit U/V domains; mm world coordinates and dimensionless parameters. Freeze proposed API/result/error names and finite input/profile budgets before code; never fabricate identity correspondence from equal object IDs across assets.

At each fixed UA station solve the three world residual equations for (VA,UB,VB) with the actual Jacobian columns [SA_v,-SB_u,-SB_v]. Reuse actual public native point/D1 evaluations. Freeze correction, scaled conditioning/pivot policy, convergence and residual tolerance in mm, iteration/backtracking/native-call and output budgets, admission/copies/getter/error priority and atomic previous-state retention before implementation. Prior station results may seed the next local station only under the declared branch policy; they are not evidence of unvisited branches.

Return owned station observations with both original UV pairs, both evaluated native world points, residual vectors/norms, actual native tangent/derivative/transverse evidence and work counts. Original Sources/Models remain authority. No nearest mesh point, guessed UV, normalized domains or synthetic sampled fixture replaces native evaluation.

Refuse native D1 C0 cases, singular/tangent/overlap geometry, unsafe conditioning, domain escape, stagnation or exhausted work with distinct truthful diagnostics. No clamping, tolerance relaxation or silent station omission. Failure does not prove disjointness; inability to parameterize a branch by UA does not prove no intersection. Freeze whether whole operation refuses atomically on any station failure; no partially accepted branch masquerading as a complete result.

Accepted stations establish measured native residual and local transverse evidence only. Sampling is not an exact native trim Curve, global branch completeness, whole-span error certificate or topology. Curve fitting with whole paired-support bounds, adaptive branch continuation/turning points, seed discovery/all components and tangency/contact/overlap classification remain named required follow-ups in #535.

## One independent native/source/file flow

Use two genuinely curved native rational/NURBS Supports with different original parameter domains. A polynomial witness is SA(u,v)=(u,v,u²), SB(s,t)=(s-3,(s-3)²,t), expected world branch (u,u²,u²), UV-A(u,u²), UV-B(u+3,u²). Represent these through real native Source0, preserve unrelated siblings and start from an actually perturbed seed. Freeze exact admitted degrees/control nets/domains/source/inputs independently before first execution; this is a proposed witness, not an executed API result.

Observe corrected original-UV stations and independent analytic world/UV residuals, actual work counts, complete saved request/result and cold rebuild. Add one unrelated nonanalytic admitted two-Surface case when the owner freezes the functional profile, plus genuine singular/domain/work refusal preserving caller input/accepted state. Do not seed expected values from solver outputs or retag an old Surface–Plane flow. One affected CAD build and short genuine source/API/file flow suffice for prototype; broader numerical/performance quality remains separately required.

## Ownership and completion boundary

New CAD provider module, additive public barrel/README and one CAD example; CAD2 freezes finite exact paths, immutable parent and real commands before code. No GPU/Loader/provider/root/lock/static/policy changes. Sole Integration adopts each exact native aggregate once. Deliver native/adopted source availability to GPU and Loader once each, then record their actual use separately.

No implementation start or broad campaign is dispatched by this plan. Record actual first errors, local bounds and measured uncertainty; never claim native trim/topology/commercial completion. Current1254/674, units/readers/archive/parity/full guards/whole-gallery/Review/performance and publication remain separate/deferred. No product push/PR/npm/deploy/release/permanent Work or schedule change.


# Frozen seeded paired Surface intersection contract — #1426

Owner selects this bounded native leaf after #1433 FIRST build/flow passed at immutable parent `6eff873bbd1a6ae39ab03d26a83353c50b886925`. Serial adoption of #1433 remains separately tracked. Active isolated worktree is `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`; branch will be `codex/cad2-paired-surface-intersection-branch`. Existing Issue1426 and parent535 are reused. No new geometry, source writer, fitting, Plane cast or external kernel is authorized.

This header and the exact schema below supersede provisional and contradictory wording in the preparation notes. Freeze exactly four paths: new `packages/barocss-cad/src/paired-surface-intersection-branch.ts`, new `examples/cad-nurbs/paired-surface-intersection-branch-demo.mjs`, additive CAD `src/index.ts` and `README.md`. Runtime4: tracePairedSurfaceIntersectionBranch, validatePairedSurfaceIntersectionBranch, PairedSurfaceIntersectionBranchError, PairedSurfaceIntersectionBranchDiagnosticCode. Type4: PairedSurfaceIntersectionBranchRequest, Options, Report, Result. Constructor takes one full Request; validator rebuilds once and returns Report.

Exact Request4 is `{assets:[{sourceId,source,surface},{sourceId,source,surface}],seed:{uvA,uvB},uAStations,options}`. Exact Options6 is evaluationId, maximumStations, maximumCorrectionsPerStation, maximumTrialsPerCorrection, maximumSurfacePointEvaluations and maximumSurfaceDerivativeAttempts. Exact Result4 is request, originalModels, observations and report. The supplied selected native Surface DTO must bind every bit to its actual uniquely selected compiled object. Both whole Source0 strings and compiled Models/siblings remain intact. Source IDs differ; selected IDs and Model names may repeat across qualified contexts. Actual schedule has2..17 increasing original-UA stations; station budget0..17 and other declared zero/lower work budgets are legal intents. Exceeding a legal lower budget is WORK, before excess work; invalid shape/range is BUDGET.

Selected supports: degrees1..3,2..8 poles/axis,64 total, coordinates within10000mm, positive weights0.001..1000. Original parameter endpoints are within10000 with finite widths0.001..10000. Siblings retain unchanged native admissibility. Preserve both original UV domains and bits; seed UA is Object.is first station. No domain normalization, clamping, tolerance relaxation, omitted stations or adaptive discovery.

Freeze residual A−B and unknown order(VA,UB,VB). Fixed-UA Jacobian columns are[SA_v,−SB_u,−SB_v]. Reuse actual native D1 at every current pair. Native partials, crosses, products, norms and ratio operands must be finite before normalization/division. Positive regular normal norms and unit-normal cross magnitude≥1e-6 are measured local admission only. Even residual0 must pass these checks and chosen chart admission. Exact native C0 message preserves cause and CONTINUITY; generic native failure is NATIVE. Measured low transverse value is TANGENCY, not an exact contact classifier. Fixed-UA chart loss is CHART, not no-intersection or tangency proof.

A leaf-private bounded3×3 factor/solve is the only new numerical piece. Scale columns by actual positive widths d=(A.v,B.u,B.v), then normalize each scaled column by its finite norm n in[1e-12,1e12]. Partial row pivot ties choose the first current row; actual zero pivot is CHART and nonzero pivot<1e-10 is CONDITION. Retain all actual matrices, swaps, factors, solutions and history. Authoritative recovery is EXACT `d_j * (xi_j / n_j)`, never `(d_j / n_j) * xi_j`. All intermediate arithmetic and represented nonzero-underflow guards apply. These thresholds are numerical refusal heuristics, not certified conditioning bounds.

Factor once per current actual D1 pair and reuse for its ONE Newton or final tangent solve. If unconverged and accepted corrections are at the declared limit, WORK precedes another Newton solve. Trial0 may WORK after a permitted Newton solve but before any trial/D0. Initial damping limits the largest domain-fraction increment to0.25; trial factors halve it, at most8. Outside-domain slots make no native calls. In-domain changed trials require finite residual and fixed Armijo rhoTrial≤(1−0.0001*lambda)*rho. No represented change is STAGNATION; all actual trials outside is DOMAIN; admissible no-decrease exhaustion is STAGNATION. At most12 accepted corrections per station, no partial accepted branch after any failure.

Final admission requires one NEW actual D0 pair even for an exact seed/cached trial: paired point and both D0/D1 gaps≤1e-7mm. The final factor solves J*zPrime=−SA_u once. Retain both original-parameter chain tangents and finite measured relative agreement≤1e-7. Do not fit or emit a Curve. Maximum direct native attempts are D1=442,D0=3298,total3740 for17 stations. Actual factors/solves≤221. Increment each provider attempt before its actual call; check budget before increment/call. Failed A call does not invent a B call. Compilation2/selected validation2/domain2 and compiler descendants stay distinct. Report/error context uses actual attempted work, not maximum formulas.

Nineteen diagnostic keys and all exact private observation/history/public report types are frozen below. Full prefixes before/after compiles and every current native/history append must charge both full Models, request and all completed/current records. Source262144 UTF16/UTF8 and Model16 stay unchanged. New request2MiB/result4MiB in both encodings, signed-zero compact JSON with one newline, final fixedpoint≤8 and own1M/depth64/array8192/record64/key128/string262144. No history/source stripping to fit. These are refusal envelopes, not all-valid-parent-fit or convergence guarantees. Full-owned validation reconstructs once and compares every retained field/bit.

ONE command: `node examples/cad-nurbs/paired-surface-intersection-branch-demo.mjs --source <output-directory>`. Freeze the genuine curved nonunit-domain MAIN pair and seven stations/perturbed seed in the flow plan. Independently expected world(u,u²,u²), UVA(u,u²),UVB(u+3,u²),tangent(1,2u,2u). Execute ONE actual1147 A[1][0].z−1→−0.875 edit; independent new Z is u²+(1−u²)*(1.5−u²)/32, with its stated analytic tangent. Retain the full editor receipt separately. Include the one rational3×3 pair with exact domains/poles/weights/five stations/perturbed seed and independent homogeneous replay/known center. Fixture comparisons≤1e-6 do not relax operator1e-7 guards.

Genuine negative controls: exact-zero identical supports, regular transverse but singular-UA chart, actual native structural C0, original-domain/seed/schedule errors, real declared lower/zero WORK budgets, source/identity/DTO/owned/getter0 and atomic prior-data/file retention. Include one tiny internal-span candidate, retaining whichever genuine earlier SOURCE/SUPPORT/NATIVE/REPRESENTABILITY/CONDITION stage occurs; no forced overflow story. Valid request/result overflow witnesses may remain explicitly untested. Save full inputs/results/history/sources/cold Models. Existing private strict parser reads only the small authored Request through a source-only bridge; full reports are owned replay, not a new codec. ONE current emitted MAIN constructor/owned replay and eight names/types.

Quality remains sampled seeded local evidence only. Exact trim Curve, paired pcurve, all branches, branch identity between stations, turning/adaptive continuation, contact/overlap classification, topology, closed Body/Solid, whole-span/global error, manufacturing and publication are false or unsupported. Parent535 stays open with these forward requirements.

Primary owns barrel/README, commits, FIRST affected build+ONE flow and remotes. Source author owns only the new leaf; demo author only the new example; reviewer external findings. They are not alone and preserve other edits. No execution by authors, old kernel/reader/gallery/full suite/browser/Review availability gate or source dependency. Preserve FIRST failures/logs/partial outputs/full runtime; actual repairs get distinct clean SHA/output and same flow. Integration alone serially adopts the exact native delta. Native, local adoption and later consumer/current-root/UI/SaveOpen/recovery remain separate. No product push/PR/npm/deploy/release, dependency, permanent Work or schedule/model change.


# #1426 exact bounded branch schema proposal

Before-code schema only. Native parent6eff873b; no product/native/API/build/test/remote execution. This sole external file is owned by the source author. Request4/Options6/Result4 and eight names stay unchanged. ROOT selects original increment recovery `d_j * (xi_j / n_j)` in that exact binary64 association; this supersedes `(d_j/n_j)*xi_j` in source-plan.md and earlier notes. Norm/product/quotient finite and nonzero-underflow guards remain mandatory. Final owner contract remains authority before product implementation.

## Public and private TypeScript header

```ts
import type { Surface,Model,Point } from './types.js';
import type { SurfaceD1Result } from './derivatives.js';

type Two<T> = [T,T];
type Three<T> = [T,T,T];
type Size = {utf16:number;utf8:number};
type Domains = {u:[number,number];v:[number,number]};
type Asset = {sourceId:string;source:string;surface:Surface};
type UV = [number,number];
type UnknownCoordinates = [number,number,number]; // VA,UB,VB

export const PairedSurfaceIntersectionBranchDiagnosticCode = Object.freeze({
  INPUT:'INPUT',IDENTITY:'IDENTITY',SOURCE:'SOURCE',REFERENCE:'REFERENCE',SUPPORT:'SUPPORT',
  DOMAIN:'DOMAIN',CONTINUITY:'CONTINUITY',REGULARITY:'REGULARITY',TANGENCY:'TANGENCY',
  CHART:'CHART',CONDITION:'CONDITION',REPRESENTABILITY:'REPRESENTABILITY',NATIVE:'NATIVE',
  STAGNATION:'STAGNATION',WORK:'WORK',BUDGET:'BUDGET',BINDING:'BINDING',FILE:'FILE',OWNED:'OWNED',
} as const); // nineteen exact keys
type DiagnosticCode = typeof PairedSurfaceIntersectionBranchDiagnosticCode[
  keyof typeof PairedSurfaceIntersectionBranchDiagnosticCode];

export interface PairedSurfaceIntersectionBranchOptions { // exact6
  evaluationId:string;
  maximumStations:number; // integer0..17, actual schedule2..17
  maximumCorrectionsPerStation:number; // integer0..12
  maximumTrialsPerCorrection:number; // integer0..8
  maximumSurfacePointEvaluations:number; // integer0..3298
  maximumSurfaceDerivativeAttempts:number; // integer0..442
}
export interface PairedSurfaceIntersectionBranchRequest { // exact4
  assets:Two<Asset>;
  seed:{uvA:UV;uvB:UV};
  uAStations:number[];
  options:PairedSurfaceIntersectionBranchOptions;
}

type DirectCounts = {
  sourceCompilationCount:number; // actual calls, including a failing call
  selectedSurfaceValidationCount:number;
  surfaceDomainCount:number;
  stationStartCount:number;
  stationCompletionCount:number;
  correctionSolveCount:number;
  acceptedCorrectionCount:number;
  trialSlotCount:number;
  domainRejectedTrialCount:number;
  inDomainTrialCount:number; // actual changed in-domain D0-pair trial starts
  rejectedDecreaseTrialCount:number;
  acceptedTrialCount:number;
  surfacePointEvaluationCount:number; // actual attempts, increment before provider
  surfaceDerivativeAttemptCount:number; // actual attempts, increment before provider
  finalPointPairCount:number;
  chartFactorizationCount:number; // actual factor attempts
  linearSolveCount:number; // Newton and final tangent solve attempts
  tangentSolveCount:number;
  curvePointEvaluationCount:0;curveDerivativeAttemptCount:0;secondDerivativeAttemptCount:0;
  rationalOperationCount:0;fittingCallCount:0;sourceWriterCallCount:0;
};
type ErrorContext = {
  phase:'input'|'source'|'reference'|'support'|'seed'|'station'|'d1'|'regularity'|'chart'|
    'newton'|'trial'|'final-d0'|'tangent'|'file'|'owned';
  assetIndex:0|1|null;
  stationIndex:number|null;
  correctionIndex:number|null;
  trialIndex:number|null;
  directCounts:DirectCounts; // copied actual prefix at failure, no partial accepted branch
};
export declare class PairedSurfaceIntersectionBranchError extends Error {
  readonly code:DiagnosticCode;
  readonly context:ErrorContext;
  constructor(code:DiagnosticCode,detail:string,context:ErrorContext,cause?:unknown);
} // real implementation preserves cause and bounds the message to1024 characters

// Matrices below are ROW-major, columns are explicitly VA/UB/VB.
type Pivot = {
  column:0|1|2;selectedCurrentRow:0|1|2;pivotRowOriginalIndex:0|1|2;
  swappedCurrentRows:[number,number]|null;absolutePivot:number;rowOrder:Three<number>;
};
type Elimination = {column:0|1;row:1|2;factor:number};
type Chart = {
  unknownOrder:['vA','uB','vB'];
  jacobian:Three<Point>; // row-major [SA_v,-SB_u,-SB_v]
  domainWidths:Three<number>;
  scaledColumnNorms:Three<number>;
  normalizedMatrix:Three<Point>; // C_ij = finite(J_ij*d_j)/n_j
  rowOrder:Three<number>;
  pivots:Three<Pivot>;
  eliminations:Three<Elimination>; // (0,1),(0,2),(1,2), including zero factors
  lowerTriangularMatrix:Three<Point>;
  upperTriangularMatrix:Three<Point>;
  minimumAbsolutePivot:number;
  method:'domain-width-column-normalization-absolute-partial-row-pivot';
  tiePolicy:'first-current-row-on-equal-absolute-score';
  recoveryAssociation:'domain-width-times-normalized-solution-divided-by-scaled-column-norm';
};
type Solve = {
  role:'newton'|'tangent';
  rhsMM:Point;
  permutedRHS:Point;
  forwardSubstitutionRHS:Point;
  normalizedSolution:Point; // xi
  recoveredOriginalUnknowns:UnknownCoordinates; // d_j*(xi_j/n_j), exact association
};
type Residual = {vectorMM:Point;normMM:number};
type NormalEvidence = {
  rawA:Point;rawB:Point;normA:number;normB:number;
  unitA:Point;unitB:Point;unitCross:Point;transverseMeasure:number;
};
type TrialBase = {
  index:number;damping:number;proposedZ:UnknownCoordinates;uvA:UV;uvB:UV;
};
type Trial = TrialBase & (
  {status:'outside-domain';pointA:null;pointB:null;residual:null;armijoLimitMM:null}
  | {status:'rejected-decrease'|'accepted';pointA:Point;pointB:Point;
      residual:Residual;armijoLimitMM:number}
);
type Correction = { // exact13, all actual current native data retained
  index:number;uvA:UV;uvB:UV;d1A:SurfaceD1Result;d1B:SurfaceD1Result;
  residual:Residual;normalEvidence:NormalEvidence;chart:Chart;solve:Solve;
  undampedDelta:UnknownCoordinates;initialDamping:number;
  trials:Trial[];acceptedTrialIndex:number;
};
type Observation = { // no more than64 fields
  index:number;uA:number;initialSeedZ:UnknownCoordinates;
  uvA:UV;uvB:UV;
  pointA:Point;pointB:Point; // always actual final native D0 pair
  d1A:SurfaceD1Result;d1B:SurfaceD1Result; // final actual pair, no extra evaluation
  residual:Residual;
  d0ToD1PointGapMM:Two<number>;
  normalEvidence:NormalEvidence;
  chart:Chart; // factor of final D1 pair, reused by final tangent solve
  tangentSolve:Solve;
  originalParameterDerivative:UnknownCoordinates;
  tangentA:Point;tangentB:Point;relativeTangentGap:number;
  corrections:Correction[];
  work: {correctionSolveCount:number;acceptedCorrectionCount:number;trialSlotCount:number;
    domainRejectedTrialCount:number;inDomainTrialCount:number;
    surfacePointEvaluationCount:number;surfaceDerivativeAttemptCount:number;
    chartFactorizationCount:number;linearSolveCount:number}; // actual per-station count differences
};

export interface PairedSurfaceIntersectionBranchReport {
  schema:'barocss-seeded-paired-surface-intersection-branch';version:0;
  evaluationId:string;lengthUnit:'mm';parameterUnit:'dimensionless';
  sourceFrame:'authored-xyz-no-axis-conversion';parameterFrame:'original-native-u-v-domains';
  selections:Two<{assetIndex:0|1;sourceId:string;modelName:string;objectIndex:number;surfaceId:string;
    sourceField:'request.assets.source';modelField:'originalModels';sourceVersion:0;
    degrees:[number,number];controlPointGrid:[number,number];domains:Domains}>;
  stationCount:number;
  maximumObservedPointGapMM:number;
  maximumObservedD0ToD1PointGapMM:number;
  maximumObservedRelativeTangentGap:number;
  minimumObservedTransverseMeasure:number;
  minimumObservedAbsolutePivot:number;
  directCounts:DirectCounts;
  sourceSizes:Two<Size>;
  fileSizes:{request:Size;result:Size};
  numericPolicy:{
    corrector:'fixed-original-uA-three-unknown-native-newton';
    unknownOrder:['vA','uB','vB'];
    nextSeed:'previous-converged-original-z-no-predictor';
    firstSeed:'caller-uA-object-is-first-station';
    normAuthority:'finite-native-components-and-finite-norms-before-division';
    pointComparisonMM:1e-7;relativeTangentComparison:1e-7;minimumTransverseMeasure:1e-6;
    scaledColumnNormMinimumMM:1e-12;scaledColumnNormMaximumMM:1e12;minimumAbsolutePivot:1e-10;
    maximumDomainFractionStep:0.25;armijoCoefficient:0.0001;
    damping:'single-initial-domain-fraction-cap-then-half-per-trial';
    domain:'original-domain-test-no-clamping';
    factorReuse:'once-per-current-d1-pair-one-newton-or-final-tangent-solve';
    recoveryAssociation:'domain-width-times-normalized-solution-divided-by-scaled-column-norm';
    finalPointCheck:'always-one-new-native-d0-pair-even-if-trial-or-seed-cached';
    localAuthority:'sampled-native-residual-and-measured-chart-transversality-only';
  };
  preservation:{completeOriginalSources:true;completeOriginalModelsAndSiblings:true;
    selectedSurfaceBits:true;sourceQualifiedOriginalIdentities:true;originalDomainBits:true;
    bothOriginalUVsAndNativePoints:true;nativeAnalyticDerivatives:true;noDomainNormalization:true;
    noFiniteDifferences:true;noClampingOrToleranceRelaxation:true;noSourceOrCurveConstruction:true};
  quality:{sampledSeededLocalBranch:true;geometricValidity:'not-certified';
    exactTrimCurve:false;pairedPcurve:false;allBranches:false;branchIdentityBetweenStations:false;
    wholeSpanErrorCertified:false;globalBinary64ErrorCertified:false;turningSupported:false;
    contactClassifier:false;topologyCertified:false;closed:false;body:false;solid:false;
    manufacturingToleranceCertified:false;publication:false;ownedRebuild:true;
    ownership:'independent-copied-cpu-data-gc'};
  limits:{maximumStations:17;maximumCorrectionsPerStation:12;maximumTrialsPerCorrection:8;
    maximumSurfacePointEvaluations:3298;maximumSurfaceDerivativeAttempts:442;
    maximumNativeEvaluationAttempts:3740;maximumChartFactorizations:221;maximumLinearSolves:221;
    minimumSelectedDegree:1;maximumSelectedDegree:3;maximumSelectedAxisPoles:8;maximumSelectedPoles:64;
    coordinateAbsMM:10000;minimumWeight:0.001;maximumWeight:1000;parameterAbs:10000;
    minimumDomainWidth:0.001;maximumDomainWidth:10000;maximumModelObjects:16;identityCharacters:48;
    sourceUTF16:262144;sourceUTF8:262144;
    maximumRequestUTF16:2097152;maximumRequestUTF8:2097152;
    maximumResultUTF16:4194304;maximumResultUTF8:4194304;
    ownValues:1048576;ownDepth:64;arrayElements:8192;recordFields:64;keyCharacters:128;stringCharacters:262144;
    authoredParserDepth:12;authoredParserValues:65536;authoredParserRecordFields:16;authoredParserStringCharacters:262144};
  workScope:'actual-direct-native-attempts-and-root-factor-solves-compiler-descendants-excluded';
  budgetFailure:'atomic-no-partial-accepted-paired-surface-branch';
}
export interface PairedSurfaceIntersectionBranchResult { // exact4
  request:PairedSurfaceIntersectionBranchRequest;
  originalModels:Two<Model>;
  observations:Observation[];
  report:PairedSurfaceIntersectionBranchReport;
}
// tracePairedSurfaceIntersectionBranch(request):Result
// validatePairedSurfaceIntersectionBranch(owned:unknown):Report
```

## Priority and work semantics

Initial own snapshot/getter0/descriptor/cycle/finite/exact-shape guards precede providers. Invalid IDs, limits or basic intent refuse INPUT/IDENTITY/BUDGET; full request2MiB and both per-source262144 guards precede compilation. Valid lower/zero work budgets are retained, never replaced by hard maxima; actual work that would exceed them refuses WORK before the call/slot. Schedule has2..17 stations and must fit maximumStations before compiler work. Seed/station membership follows actual compiled original domains. Do not normalize signed zero; seedUA Object.is firststation is separate from numeric domain membership.

Compile both complete original sources in A then B order, count each attempt before call; real failed diagnostic/cause is SOURCE. Only after both success select A then B by supplied Surface.id, require actual unique Surface and Object.is-full DTO binding: missing/wrong-kind REFERENCE, coefficient/source mismatch BINDING. Exact-two distinct sourceIds is IDENTITY; same Curve/Surface/Model labels across namespaces remain legal. Selected native validation and original-domain calls counted separately; profile degrees/grid/weights/coordinate/domain guard is SUPPORT. Compiler-inherited native work is excluded from root trace.

At each actual D1 attempt preserve provider failure cause. Exact native message `First derivative is not defined at an exact C0 interior knot` gives CONTINUITY; other native failure gives NATIVE. Both actual D1 successes are needed before any normal/J use. All pure scalar/product/quotient/cross/norm arithmetic must be finite, including all ratio operands; represented nonzero underflow refuses REPRESENTABILITY. Zero regular normal refuses REGULARITY; measured unit-normal cross below1e-6 refuses TANGENCY with no exact tangency/contact theorem. Only after regular/transverse admission factor the chosen-UA matrix: zero pivot CHART; represented nonzero pivot below1e-10 CONDITION. Thus exactzero residual cannot bypass regularity/transversality/chart admission. Fixed-UA chart failure is not nointersection/disjointness/tangency proof.

One factorization per current actual D1 pair. After full D1/normal/transverse/chart admission, an unconverged pair with acceptedCorrections already at the declared maximum refuses WORK BEFORE another Newton solve. Thus correction0 still checks actual rank but performs no Newton solve. Trial0 may refuse WORK after one permitted Newton solve, before any trial/nativeD0. At an unconverged pair with remaining correction budget solve Newton once; at a converged pair solve final tangent once. A corrector record retains full current D1/normal/chart/solve and every actual attempted trial until acceptance. Domain-rejected slots retain proposed UV but null native fields. In-domain rejected/accepted slots retain both actual D0 points/residual/Armijo threshold. No represented change ends STAGNATION immediately; native refusal, stagnation or other failure returns only Error/context/cause, never partial Result. No failed native state is fabricated in an accepted station. Zero trial budget is WORK, not vacuous DOMAIN. Alloutside trials DOMAIN; admissible no-decrease exhaustion STAGNATION; correction limit WORK. Every trial native attempt increments before actual call and counts A failure even if B was never attempted.

The final pair always gets two actual native D0 evaluations; compare paired gap and each D0/D1 point gap≤1e-7, all norm operands finite. Reuse final factor to solve tangent; TA/TB norms/difference/scale finite before relative≤1e-7. Tangent solve and residual checks do not fit any Curve or supply an exact global bound. Local observation work fields are differences of the actual global counters, not predicted totals. Failure context carries current actual counter snapshot and indices only, not a partial accepted branch.

At17 stations: D1≤2*17*13=442; D0≤2*17*(12*8+1)=3298; total≤3740. Actual chart attempts≤221 and solves≤221, accepted corrections≤204, trial slots≤1632, final D0pairs17. Every complete successful report reflects actual lower work, not these maxima. Sourcecompiles2/selectedvalidations2/domains2 are true directcalls in a successful operation; nativecompiler validation descendants do not add to rootcounts.

## Files, ownership and acceptance

Measure complete full prefixes: request+both full Models+completed observations+current complete correction/trial history before/after both compiles and before/after every appended current native/history record. Compact signed-zero JSON plus exactly one newline; UTF16 ANDUTF8 request2MiB/result4MiB; one full result size fixedpoint≤8 and final own1M charge every occurrence. No history/source/DTO stripping. Report.sourceSizes and fileSizes are actual measured values. These are refusal envelopes, not guaranteed all-valid-parents fit.

Old strict parser record16/depth12/values65536/string262144 is unchanged and is used ONLY for the small authored Request (Options6/assets3/Surface8/seed2), not Report/fullResult. Cold source compilation restores geometry only; new constructor restores actual branch observations. Owned validator snapshots exact4 complete result, reconstructs once from request, compares every retained field/bit/count/size/cause-free accepted history, returns Report; no second observation or producer campaign. OWNED wraps real failed reconstruction cause. Error context is copied and bounded under the same own policy; no accessor or mutable partial-result authority escapes.

This proposal preserves source-plan's bounded functional scope and adds exact schemas only. No product implementation or native acceptance follows. Schema is READY and all writes stop.


# #1426 seeded original paired-Surface branch: executable source proposal

Preparation only. Native parent1433 is6eff873b; this author inspected local sources and the cached Wiki CAD-Paired-Surface-Intersection-Branch-Plan plus math-plan.md. No product edit, native/API/build/test execution, commit or remote operation occurred. This note is the sole write. Proposed schema/thresholds remain owner-freeze choices, not current API or acceptance.

## Minimum four paths and eight names

New packages/barocss-cad/src/paired-surface-intersection-branch.ts; additive src/index.ts and README.md; new examples/cad-nurbs/paired-surface-intersection-branch-demo.mjs. No private extra file or old provider change.

Runtime: tracePairedSurfaceIntersectionBranch, validatePairedSurfaceIntersectionBranch, PairedSurfaceIntersectionBranchError, PairedSurfaceIntersectionBranchDiagnosticCode. Types: PairedSurfaceIntersectionBranchRequest, PairedSurfaceIntersectionBranchOptions, PairedSurfaceIntersectionBranchReport, PairedSurfaceIntersectionBranchResult. Constructor takes ONE complete request. Validator takes unknown, snapshots the exact complete result, reconstructs ONCE from request and compares every field/bit; returns Report. Private asset/observation/history types need no extra public exports.

```ts
type Asset = { sourceId:string; source:string; surface:Surface };
interface PairedSurfaceIntersectionBranchOptions { // exact6
  evaluationId:string;
  maximumStations:number; // 2..17
  maximumCorrectionsPerStation:number; // 0..12
  maximumTrialsPerCorrection:number; // 0..8
  maximumSurfacePointEvaluations:number; // 0..3298
  maximumSurfaceDerivativeAttempts:number; // 0..442
}
interface PairedSurfaceIntersectionBranchRequest { // exact4
  assets:[Asset,Asset];
  seed:{uvA:[number,number];uvB:[number,number]};
  uAStations:number[];
  options:PairedSurfaceIntersectionBranchOptions;
}
interface PairedSurfaceIntersectionBranchResult { // exact4
  request:PairedSurfaceIntersectionBranchRequest;
  originalModels:[Model,Model];
  observations:Observation[];
  report:PairedSurfaceIntersectionBranchReport;
}
```

Source0 is fixed explicitly at both actual compiler calls, not a guessed source dialect. Each asset retains complete original source and selected native Surface DTO; each compiled Model retains all siblings and actual order. Bind exact complete selected Surface bits to the uniquely selected compiled object. Two sourceIds must differ; original Surface IDs/Model names MAY repeat across distinct source contexts. Reference authority is (asset index,sourceId,actual Model.name,object index,Surface.id), not global object-name equality. No new Curve/Surface/Source, renaming, AST patch, source writer, decimal emission, fitting or pcurve retagging occurs.

## Specific actual reusable providers and missing piece

- model-compiler.ts: compileCadModel(source,{sourceVersion:0}) returns success ast/ir/full independent Model or real diagnostics. Existing selected-source binding patterns in source-surface-degree-elevation.ts, compile function at250 and selected Model use, suffice; this new operation does NOT need its structural patch/scalar writer.
- math.ts: validateSurface at60, surfaceDomain at104, evaluateSurface at208. Native Surface admits degree1..5,2..16 poles/axis,256 total, positive native weights; new smaller refusal profile below never widens it. surfaceDomain internally validates; report its one direct call per selected support separately from explicit selected validation and compiler descendants.
- derivatives.ts: SurfaceD1Result {point,du,dv}; evaluateSurfaceD1 at110 is original-knot-unit analytic rational evaluation. basisD1 at14 refuses whole D1 at an exact interior C0 in EITHER axis. Preserve the exact error/cause; do not substitute one partial, nearby UV or finite difference.
- curve-interpolation.ts public constructor and curve-interpolation-kernel-internal.ts buildCurveInterpolationKernel at57 combine basis construction, through-point solve, generated Curve/Source and native validation. Its pivot elimination at116..147 is embedded, not a standalone 3x3 solve API. Calling it for J would invent geometry and wrong authority. surface-interpolation.ts likewise performs two axes of that actual constructor; it is not a coupled intersection corrector.
- Existing1201/1253/1327 only handle a Surface and an affine Plane/exact binding/Face; no paired generic Surface solver or source-compatible API was found in the inspected local modules. Reuse their ownership/file/native guard patterns only, not their special polynomial proof or rational context.

The ONLY new numerical piece is a bounded leaf-private3x3 factor-and-solve using native D1 columns. No new general linear algebra kernel/export/dependency. Existing interpolation pivot source is a code-reference for deterministic finite arithmetic, not a provider reused under a false call count.

## Proposed profile and deterministic algorithm

Both selected supports: degree1..3 eachaxis,2..8 poles/axis,≤64 total; |Cartesian|≤10000; weights[1e-3,1e3]. Complete siblings retain unchanged native admissibility rather than inheriting this selected-only profile. Every original domain endpoint |parameter|≤10000; finite represented width[1e-3,10000]. Source unitsmm, original UV dimensionless. Require2..17 finite strictly increasing UA stations inside original A.u; seed.uvA[0] Object.is first station; all seed components inside original domains. Numeric membership does not normalize signed-zero records. Reject seed/chart failures atomically; no accepted partial branch.

At station fixed uA, z=(vA,uB,vB), F=SA−SB, J=[SA_v,−SB_u,−SB_v]. Start first from caller seed; subsequent station starts from the PREVIOUS converged z, with only uA replaced by the actual next station. No extrapolation/adaptive station omission/discovery or hidden predictor.

At correction index0..maximumCorrections inclusive, evaluate BOTH native D1 once, retaining actual original UV, point, du and dv. Before any convergence shortcut, require finite actual normal cross components/norms, nonzero regular normals and unit-normal transverse cross norm≥1e-6. A zero residual still must pass rank/normal checks. Fix J scale widths=[A.v width,B.u width,B.v width]. Multiply each column by its width, require finite components and norm[1e-12,1e12], then divide by that norm. Record both width and scaled norm. Partial ROW pivoting on normalized matrix picks largest absolute current column, first/lower current-row index on ties. A zero pivot means CHART; a nonzero pivot<1e-10 means CONDITION. Record row permutation, actual pivots/factors and finite upper matrix; no QR/SVD/repair. Solve C*y=rhs and recover delta_j=(width_j/scaledNorm_j)*y_j in that exact arithmetic order. Require every intermediate finite, and a nonzero quotient/product must not silently underflow to zero. These thresholds are heuristic numerical admission, not a condition-number certificate.

If native D1 point residual>1e-7mm, solve J*delta=−F once; actual solve counter increments at that call. Maximum correction count exhaustion refuses WORK. Compute lambda0=min(1,0.25/max_j|delta_j/width_j|) with finite positive operands. Try≤8 factors lambda0/2^trial in fixed order. Preserve actual original parameters; never clamp/snap. Each slot records proposed original z and in-domain status. Outside-domain trials consume slots but make ZERO native calls. For in-domain changed parameters, evaluate both D0 and require finite rhoTrial≤(1−1e-4*lambda)*rho. Reject represented no-change as STAGNATION; all trials outside DOMAIN; admissible trials without sufficient decrease STAGNATION. Native failure is retained NATIVE/CONTINUITY, not permission to alter the Surface. Every accepted correction is rechecked by the NEXT actual D1 pair.

At convergence, use that same admitted final D1 pair/factorization and solve J*zPrime=−SA_u once. Independently compute TA=SA_u+SA_v*vA′ and TB=SB_u*uB′+SB_v*vB′. Require all products/sums, both norms, difference norm and scale finite BEFORE relative division. Require tangent-chain relative gap≤1e-7. No arc-length/normalized parameter claim. Always execute one FINAL D0 pair even if an accepted trial or exact seed supplied cached points; retain D0/D1 point gap≤1e-7 and paired D0 gap≤1e-7. No hidden cache count or extra final D1. Factor once per actual current D1 pair, then reuse that factorization for its ONE Newton solve or ONE final tangent solve; no separate convergence chart solve. This defines≤13 D1 pairs and≤97 D0 pairs per station,≤221 factorization/solve invocations globally. Fixed-UA chart invertibility is STRONGER than transverse intersection: UA turning can refuse CHART without proving tangency/disjointness/no intersection.

## Observation and report proposal

Observation retains index,uA,initialSeedZ,final {uvA,uvB}, native D0A/D0B and D1A/D1B, world residual vector/norm, D0-to-D1 gaps, normals/raw+unit+transverse measure, final full chart/factor receipt, zPrime, TA/TB/tangent relative gap, correction/trial history. Each correction records actual current native pair/J/scales/solve/delta; each trial records proposed UVs, domain/no-change state, factor and actual points/residual only if evaluated. Failed operations return an error with station/correction/trial indices and actual native cause; no partial accepted Result. Successful result contains no synthetic exact trim coefficient/proof.

Report includes schema/version0/evaluationId, both source-qualified selections/domains/degrees/grids, station count, observed maximum paired-point/D0-to-D1/tangent gaps, minimum observed transverse/pivot measures, and actual directCounts. Compilation2/explicit selected validation2/domain2 are distinct direct counters. Native D0/D1 attempts increment BEFORE the actual call, including refused attempts in diagnostic context. Counters actual station/correction/trial/in-domain trial/domain-rejected trial/factorization/linearSolve; roots CurveD0/D1/D2/Fraction/fitting/sourceWriter0. Native D1 attempts max442; D0 max3298; total≤3740. Caller budgets may be lower than the fixed maxima; zero correction/trial/native budgets are valid intents and can cause actual WORK refusal. Invalid budget shape/range is BUDGET. Work stops with WORK before a call/solve/trial beyond a declared valid budget; exhausted zero trial slots are WORK, not vacuous DOMAIN. Domain-rejected trials consume trial slots only. No maximum budget is implicitly substituted for a lower caller budget. Do not label maximum formulas as performed work or include compiler-inherited/native validator work twice.

Proposed diagnostics: INPUT,IDENTITY,SOURCE,REFERENCE,SUPPORT,DOMAIN,CONTINUITY,REGULARITY,TANGENCY,CHART,CONDITION,REPRESENTABILITY,NATIVE,STAGNATION,WORK,BUDGET,BINDING,FILE,OWNED. TANGENCY means the actual measured transverse value is below the admission threshold, not an exact tangency/contact theorem. CONTINUITY only for the actual existing exact-C0 native error, preserving cause; generic provider arithmetic failure remains NATIVE. CHART does not prove no intersection. Regularity/condition/transverse values are measured local numerical evidence only. Quality explicitly false: exactTrimCurve,pairedPcurve,allBranches,branchIdentityBetweenStations,wholeSpanError,globalBinary64Error,turningSupported,contactClassifier,topology,closed,Body,Solid,manufacturing,publication. Ownership independently copied CPU data/GC.

Source perasset262144 UTF16 ANDUTF8; Model16 unchanged. Proposed complete request2MiB/result4MiB bothencodings; native signed-zero compact JSON+one newline; own1M/depth64/array8192/record64/key128/string262144. Snapshot getters0/cycle/sparse/prototype guards before provider work. Measure whole staged request/full Models/completed observations/current history before/after compilations and station/iteration appends; final complete fixedpoint≤8 and own-count. Entire trial history must be charged, not discarded to fit. Refusal envelopes, not all-source-fit guarantees. Stable report field/count metadata permits cold full equality. Validator cold reconstructs exactly once; it does not independently validate every observation then repeat the entire trace.

## One new-flow proposal and blockers

Use the exact genuinely curved nonunit-domain polynomial pair in math-plan.md: SA(u,v)=(u,v,u²), SB(s,t)=(s−3,(s−3)²,t), seven original-UA stations and genuinely perturbed seed. Independent branch(u,u²,u²), UVA(u,u²),UVB(u+3,u²), tangent(1,2u,2u), Jdet−1. Preserve full sources/IDs/siblings/comments/CRLF and both selected DTOs. A second unrelated rational2×2 pair from math-plan is a proposed numerical witness only; independently replay native basis/rational point and D1 at returned UV, do not derive expected parameters from the solver. Parent freezes its actual profile before execution.

Save full inputs/results/history/report/sources; cold compile both full Models; strict authored JSON parse only actual under-record-cap request schema (old parser record16/depth12/string262144 unchanged), then full fresh new evaluator. ONE compiled public MAIN/owned replay and exact8 declarations; source-only closure receipt. Genuine controls: zero-residual identical support, transverse but fixed-UA rank loss, native exactC0, outside seed/station, budget0 vs perturbed seed, real source/identity/own/getter0 and non-noop observation/history/counter tampering; preserve any earlier actual native/source refusal. Norm-overflow/stagnation proposals are not executed outcomes. No fitting/Plane cast/old producer campaign.

No local reusable corrector exists; finite3x3 factor/solve and deterministic history are the actual implementation gap. Biggest risks are original-UA turning, chart scaling/finite norms, D1 wholeC0 behavior, native D0/D1 rounded disagreement and result history envelope. These require honest refusal, not a stronger theorem. Four-path scope is sufficient; general adaptive discovery/tangency/contact/fitting/topology remain follow-ups under existing1426/535. This note is READY and all writes stop.


# #1426 seeded paired Surface branch: ONE real flow plan

Read-only preparation, 2026-10-11. Read math-plan.md, source-plan.md and the published [paired Surface Wiki plan](https://github.com/barocss/barocss/wiki/CAD-Paired-Surface-Intersection-Branch-Plan). The Wiki describes a seeded local branch with both original UV maps and truthful refusal; it does not claim general discovery or trims. Current1433 proofs remain immutable. This external note is the only write; no product, native/API, build, syntax/test, commit or remote write occurred. Values/counters/API below remain a before-code proposal until the primary freezes them.

## Exact proposed boundary

Use the source author's four paths/eight names: new paired-surface-intersection-branch.ts, additive index/README, new paired-surface-intersection-branch-demo.mjs. Runtime tracePairedSurfaceIntersectionBranch/validatePairedSurfaceIntersectionBranch/Error/DiagnosticCode; public Request/Options/Report/Result use the PairedSurfaceIntersectionBranch prefix. CLI --source <output-directory>.

Request EXACT4 {assets:[{sourceId,source,surface}x2],seed:{uvA,uvB},uAStations,options}. Surface fields are the actual selected native DTOs compiled from full literal Source0, not IDs guessed from geometry. Result EXACT4 request/originalModels/observations/report, without a generated Curve/source. Options EXACT6 evaluationId and caller budgets maximumStations17, maximumCorrectionsPerStation12, maximumTrialsPerCorrection8, maximumSurfacePointEvaluations3298, maximumSurfaceDerivativeAttempts442. Budgets may be LOWER, including zero correction/trial/native work. They are not silently raised to the maxima.

Both complete sources retain genuine Curve/Surface siblings, comments, Unicode, CRLF, odd literal spellings and signed-zero bits. Source IDs are distinct. Use the SAME original selected Surface ID support and Model name intersection_model in both different source namespaces, and place the selected supports at different original object indices. This tests source qualification without implying parameter correspondence. Cold-compiled complete Models decide all native data; expected branch values are authored independently.

## One genuinely nonplanar MAIN

Support A degree2×1, U[-1,1], V[-0.5,1.5], unit weights. U rows have X[-1,0,1] and Z[1,−1,1]; each row has Y[−0.5,1.5]. Stored knots are U[-1 repeated3,1 repeated3], V[-0.5 repeated2,1.5 repeated2]. This is SA(u,v)=(u,v,u²).

Support B degree2×1, U[2,4], V[-0.25,1.25], unit weights. U rows have X[−1,0,1] and Y[1,−1,1]; each row has Z[−0.25,1.25]. Knots are U[2 repeated3,4 repeated3], V[−0.25 repeated2,1.25 repeated2]. This is SB(s,t)=(s−3,(s−3)²,t). Both Surfaces are curved. Do not transpose their native [u][v] nets or normalize original domains.

Stations are [−0.75,−0.5,−0.25,0,0.25,0.5,0.75]. Seed is UVA(−0.75,0.625), UVB(2.3125,0.5), genuinely displaced from the independently known branch. Expected world at native UA u is (u,u²,u²); UVA(u,u²), UVB(u+3,u²); original-UA tangent(1,2u,2u). J=[A_v,−B_u,−B_v] has determinant−1. This whole ideal algebra is a fixture expectation, not an exact stored trim or global binary64 certificate.

The first correction changes all relevant seed values. Subsequent stations use the previous converged VA/UB/VB unchanged as declared. No hidden predictor, adaptive stations, clamp or branch discovery. Simple polynomial Newton algebra suggests about two accepted corrections per station, but actual finite scaling/rounding/history controls the performed counts. Do NOT freeze this prediction as a successful native count. Absolute maxima remain17×13 D1pairs=442 calls and17×97 D0pairs=3298 calls,3740 total;221 factorizations/solves. The seven-station MAIN is bounded far below a maximal campaign.

## Independent observations and algorithm-policy oracle

Re-evaluate both actual native D0 and D1 at every returned original UV pair. Compare the retained point/du/dv data bitwise to those actual calls, and separately compare to the authored MAIN formulas. Those extra oracle calls are not reported as operator work. Native values remain authority when compared to the ideal polynomial. A fixed independent comparison bound, e.g.1e−6 in UV/tangent units for this well-scaled fixture, must be frozen separately from the operation's unchanged1e−7mm residual/tangent guards. It must not relax operator acceptance or claim an all-branch parameter theorem.

Check every fixed UA bit against the caller station and all final parameters against original domains. Check actual world residual vectors/norms, final D0-versus-D1 gaps, raw/unit normals and transverse measure. Independently form J from the retained actual partials and verify each reported solve residual Jδ+F or JzPrime+A_u with a bounded local numeric check. Verify chain tangents separately as A_u+A_v VA′ and B_u UB′+B_v VB′; original-UA tangent is not an arc-length derivative. Do not clone the root Gaussian solver or infer expected UV from its answers.

Audit reported width scales, normalized columns, deterministic row-pivot ties, finite pivots/factorization/solve data and fixed chart threshold. Factor once per current D1pair and use it for ONE correction or final tangent solve. A residual already below tolerance still requires regularity/transversality/chart admission and one final D0pair. Actual history must show no extra final D1/solve or false cached native-call count. Trial factors obey the frozen0.25 domain-fraction cap and halving schedule; proposed domain-rejected trials consume slots but have no native evaluations. In-domain trials obey actual Armijo decrease. Successful counters are counted from actual histories/calls, not maximum formulas or guessed station iterations.

Root freezes recovery as domainWidth*(xi/scaledNorm) in that exact order, not (domainWidth/scaledNorm)*xi. Independent fixture comparisons use≤1e−6, while the operation's actual point/tangent admission guards remain1e−7. No tolerance relaxation is implied.

## ONE actual literal pole edit and independent changed branch

Use unchanged1147 editSourceSurfaceControlNetWide with {source:A.source,sourceVersion:0,surfaceId:'support',edits:{poleEdits:[{uIndex:1,vIndex:0,zMM:−0.875}]}}. This is one real existing component changing A control[1][0].z from−1 by+1/8. Retain the full editor receipt and its own observations/counts separately; do not claim its native calls are trace calls. Cold compile its complete emitted Source, compare every unselected object and all untouched fields/bits, and bind the new selected native Surface into assetA. AssetB remains exact/unchanged.

Independently, the edit adds (1−u²)(1.5−v)/32 to A.z. The paired branch remains VA=u², UB=u+3, with VB=f(u)=u²+(1−u²)(1.5−u²)/32 and world(u,u²,f(u)). Tangent is(1,2u,2u+(−5u+4u³)/32); fixed-UA determinant remains−1. All seven stations lie inside the same original domains. Use the same authored perturbed seed and stations to rerun against the genuinely edited source/DTO. Require a changed branch and preserved original sources/results/files. Do not author a synthetic alternate Surface instead of executing the one pole edit.

Save both complete trace requests/results/Models/histories/reports, original/edited sources and full edit receipt. Authored request has only four root fields and small nested source/assets/DTO/options records, within the unchanged private strict parser's16-field/depth12 profile. Save literal−0 JSON plus one newline; reopen through an explicit source-only private parser bridge, then rebuild the full operation and compare everything. Full result files remain complete owned replay, not an invented report codec. One current compiled public MAIN trace/owned replay and exact eight runtime/type declarations suffice.

## Separate rational reusable-path case in the SAME flow

Root selects one second independently authored pair, with degree2×2 and3×3 poles per Surface. Let a=i−1,b=j−1 for native indicesi,j0..2, and weightsW=[[1,2,1],[2,3,2],[1,2,1]] independently stored for each Surface. A poles are [a,b,a²/8+b²/4−9/64]; B poles are [a,a²/4+b²/8−9/64,b]. A domainsU[-2,2],V[-1,3]; B domainsU[10,14],V[-3,1]; every quadratic axis has each domain endpoint repeated3. Preserve independent full Source contexts/siblings; do not substitute either MAIN Surface or inferred UVs.

Five A stations are[-0.25,−0.125,0,0.125,0.25]. First perturbed seed is UVA(−0.25,1.03125),UVB(11.875,−0.96875). Independently known center is UVA(0,1),UVB(12,−1),world(0,0,0). At that center the represented homogeneous denominator is2; symmetric weighted E[a²]=E[b²]=3/8 cancels the9/64 constant. Native ideal partials are A_u=(3/8,0,0),A_v=(0,3/8,0), B_u=(3/8,0,0),B_v=(0,0,3/8), so normals are transverse and Jdet=−27/512. No analytic whole-branch formula or between-station branch identity is claimed.

At each actual returned UV, independently evaluate the original homogeneous tensor net using quadratic Bernstein values/derivatives, quotient by its positive weighted denominator and recover derivatives in the ORIGINAL domain widths4. Compare points/partials and coupled tangents with≤1e−6, and separately replay actual native D0/D1 values. This is a small double-arithmetic fixture oracle, not a Fraction/kernel proof campaign or a duplicate Newton solver. Check the known center independently; never read expected UV parameters from the corrector's output. Save its one full accepted trace and original Source/Models/receipt. It has no additional compiled public replay or literal pole edit. The three positive traces in the one flow are MAIN, MAIN after one actual edit, and this rational pair.

## Meaningful real refusal controls

1. Zero-residual identical supports: two complete original contexts with A geometry and an exact common seed. Actual regular normals are parallel; measured transverse admission should refuse. This is not a successful overlap classifier and not proof of disjointness. Keep the actual reached TANGENCY/CHART stage if order differs from the final freeze.
2. Transverse but unavailable fixed-UA chart: transpose A's axes to S(u,v)=(v,u,v²), with U[-0.5,1.5],V[-1,1], while retaining original B. Stations[0,0.125], seed UVA(0,0), UVB(3,0). At the first exact common point, normals(0,0,−1) and(0,−1,0) are regular/transverse. Jcolumns(1,0,0),(−1,0,0),(0,0,−1) are rank2. CHART is truthful even with exactF0. It must not be relabeled tangency/no intersection.
3. Actual structural C0: replace A with a genuine degree2×1 five-row net, Uknots[-1 repeated3,−0 repeated2,1 repeated3], Xrows[−1,−0.5,0,0.5,1], Zrows[1,0,0,0,1], original Ycolumns. The same ideal u² geometry has an exact structural interior C0. Stations[0,0.25] and common seed(0,0)/(3,0) must preserve the actual whole SurfaceD1 refusal; no nearby sample, partial derivative or false CONTINUITY claim from a fabricated result.
4. Actual domain and work: a seed VA outside A's original domain; a UA station outside its original domain; duplicate/nonincreasing station order; seed UA bits not first station. Zero correction or zero trial budget with the actual perturbed MAIN seed is a legal caller work intent and must reach WORK. Invalid over-maximum budgets are BUDGET. Zero native-attempt budget must stop before a provider call, not invent a failed call count.
5. One selected tiny-span refusal attempt: a native p1 Surface3×2 with Uknots[0,0,8e−307,1,1], V[0,0,1,1], unitweights. Row0 poles are[−50,−50,−50] and[−49,−51,−50]; row1 is[50,50,50] and[51,49,50]; row2 is[51,51,51] and[52,50,51]. Whole domains remain[0,1], so their widths meet1e−3. At u=4e−307, du components can each be about1.25e308 while its norm overflows. Pair with a unit degree1×1 Plane SB(s,t)=(s,t−1,0), domains[0,1]×[0,1], seedUVA(4e−307,0.5),UVB(0.5,0.5), stations[4e−307,0.125]. This is a genuine selected-source proposal, not a MAIN norm-overflow claim. Attempt actual source/native admission inside the one final flow and preserve any earlier actual SOURCE/SUPPORT/NATIVE/REPRESENTABILITY/CONDITION refusal; do not require a particular overflow stage. No separate positive family, nudged domain, or extra tiny-span search is allowed.

Use only those bounded negative geometries and the one root-selected rational case above, without another family or root-finder search. Real source mismatch/duplicate source IDs/selected DTO bit mismatch, source-string262145/own/schema/station/work bounds, getter0 and non-noop complete owned mutations cover the remaining authority. Owned mutations must change actual retained Source/Model/UV/point/derivative/history/pivot/counter/size/flag data. Keep structural sparse/cycle/hidden/symbol/foreign refusals and all prior accepted files/data unchanged. Do not fabricate a valid result overflow; label any untested envelope honestly.

## Completion boundary

One build/new flow after contract freeze establishes only a sampled seeded local branch and truthful local numerical failures. Report both original UV maps and both actual native points/partials, complete histories and real work. Fixed-UA invertibility is stronger than transversality; all-branch discovery, turning/adaptation, contact/tangency classification, fitting, exact trim Curves, pcurves, mesh, Face trim/Boolean, Body/Solid, whole-span/global error and manufacturing acceptance remain false or unsupported. Source262144/Model16 are unchanged; new request2MiB/result4MiB/own1M are atomic refusal envelopes whose real complete fit must be measured. All plan writes now stop.


## Before-code refresh after #1433 native gate

2026-10-11. Primary reports #1433 FIRST0/0. This refresh preserves the earlier candidate research and supplies mathematically specific boundaries to the source/demo authors. No repeated provider investigation or execution occurred. The primary must publish the actual API/options/profile before product code; the figures below become authoritative only when selected by that freeze.

### Equation, scale recovery and finite checks

Keep unknown order EXACT `(vA,uB,vB)` and residual direction EXACT A−B. Newton solves `J*delta = −F`, J columns EXACT `[SA_v,−SB_u,−SB_v]`. At final admitted station tangent solves `J*eta = −SA_u`; return original-UV derivative `(1,eta0)` for A and `(eta1,eta2)` for B, and world chains `SA_u+SA_v*eta0` and `SB_u*eta1+SB_v*eta2`. The sign of the B columns and tangent right-hand side are not interchangeable. Finite norms and measured agreement precede any optional normalization; never substitute a cross-normal direction for these actual original-parameter chains.

For the proposed column scaling let d=(A_V_domain_width,B_U_domain_width,B_V_domain_width), C_j=J_j*d_j, n_j=||C_j||, M_j=C_j/n_j. Solve M*xi=−F in mm, then recover `delta_j=d_j*(xi_j/n_j)` in this explicit order. Tangent uses the same scaling but right-hand side−SA_u. Do not accidentally solve against F already divided by domain widths, apply a row scale without recording its RHS scale, or multiply the recovery width twice. Largest normalized domain step is max|delta_j/d_j| and has the proposed0.25 cap. This private numerical scaling does NOT normalize stored input/output UVs or convert their original domains.

Check every original partial norm finite/nonzero as required, every normal cross component and normal norm finite/nonzero, unit-normal cross finite before its norm, scaled-column norm/pivot/elimination/RHS/back-substitution/recovered increment finite, and each final tangent/reference/difference norm finite before division. Native components being finite is insufficient. Do not accept residual0 before native D1, regularity, transverse and chart/pivot admission. The pivot≥1e-10/column-norm[1e-12,1e12]/normal-cross≥1e-6 policies remain sampled numerical refusals, not certified condition/global-transversality bounds.

Partial-pivot ties should select the first remaining row deterministically; row swaps must include RHS. Factorization/solve reuse must be explicit. No squared-norm shortcut may hide overflow before the finite norm guard. Tiny native knot spans can still cause existing D1/derivative arithmetic refusal despite a finite whole domain; preserve the actual native cause. No broader native degree/cap change is needed.

### Counts under the proposed exact schedule

At each station evaluate one initial D1 pair, then at most12 corrections, at most8 D0 trial pairs per correction, and one D1 pair after each accepted correction. Require one final D0 pair even at an initially converged seed. Thus17 stations bound D1 attempts442,D0 attempts3298,total3740. Candidate out-of-domain trials consume line-search slots but make0 native calls. Increment an actual provider counter BEFORE each attempted call; a failing call is still an attempt. A reused sample has0 additional calls. A final extra diagnostic/tangent sample would change these bounds and must not be silently added.

At most204 corrector solves plus17 final tangent solves gives221 solved RHS values if chart admission/factorization is reused. If an implementation performs an additional inverse/condition-estimation solve, its actual count/bound must be frozen separately.4096 can be a new point/partial-attempt cap, but it is not inherited from MAX_SAMPLES: that native constant applies to sampleCurve/sampleSurface arrays, while this provider calls individual D0/D1 evaluators. Selected8×8/degree≤3 surfaces entail at most16 active tensor terms per evaluation; their repeated native validation remains inherited work, not a reported root arithmetic trace. The work is bounded without new kernels, dense meshes, D2 or root rational arithmetic.

The proposed≤64selected-pole/degree1..3 profile remains inside the actual native≤256pole/degree1..5 limits, while full original Models retain their unchanged≤16objects and may contain larger unrelated native siblings. Complete sources/Models and all own/file occurrences stay charged. No legal native input is promised to converge within12steps, pass the pivot policy or fit the whole result envelope.

### Independent fixture and two truthful refusal controls

The prior known nonplanar A/B2×1 nets and seven stations are unchanged. Their domains are A_U[-1,1]/A_V[-0.5,1.5] and B_U[2,4]/B_V[-0.25,1.25]. U-grid rows carry the quadratic x/z or x/y coefficients; V columns carry y or z respectively. Seed A(-0.75,0.625),B(2.3125,0.5) is truly perturbed. Expected UV-A(u,u²),UV-B(u+3,u²),world(u,u²,u²) and tangent(1,2u,2u) are independent authored mathematical values. Do not swap U/V grids, replace nonunit original UVs with normalized values or derive expected output from native root samples. Both complete source assets retain independent source namespaces even if their selected IDs or Model names coincide.

For a genuine CHART witness transpose ONLY A's native grid/bases: Aturn(u,v)=(v,u,v²), with original U[-0.5,1.5]/V[-1,1]. At fixed uA=0 and seed vA=0,uB=3,vB=0, both world points coincide and both supports are regular/transverse. J=[(1,0,0),(−1,0,0),(0,0,−1)] is rank2. Native normals are transverse, but UA has a turning point. Refuse the fixed-UA chart rather than labeling the pair disjoint or tangent. This control is static/unrun and needs real whole Sources before the gate.

For a genuine work control, limit the known MAIN first station to one accepted correction if the public work option permits it. In ideal unscaled arithmetic its first full Newton step changes B_U to2.25, A_V to0.55859375 and B_V to0.5625. Remaining Y residual is−0.00390625, far above1e-7; a second correction is needed. The first correction stays inside all original domains and below0.25 domain step. Native rounded execution and the actual reached work stage remain the gate's authority; do not fabricate an expected iteration history or force an otherwise unacceptable trial. If iterations are a fixed internal budget rather than caller input, use a real declared native-work budget control instead.

For native C0, a real degree2 U split can use knots[-1,-1,-1,0,0,1,1,1], xrows[-1,-0.5,0,0.5,1], zrows[1,0,0,0,1] with the same two original A_V columns and unit weights. It represents the same u² shape but native basisD1 rejects at exact interior U0 because degree−multiplicity=0. Whole D1 refusal is intentional even though this special geometry has matching one-sided derivatives. Do not supply an invented partial, shift the station or treat rejection as evidence of no intersection.

Refresh READY; source/demo authors received the equation, fixtures and budget boundary. All writes stop again. No product implementation or numerical acceptance is claimed.

### Author alignment: recovery association and edited witness

The current source-plan proposal selects recovery `delta_j=(d_j/n_j)*xi_j`, superseding ONLY the earlier suggested binary64 association `d_j*(xi_j/n_j)`. Both have the same mathematical meaning, but their stored rounding can differ. With proposed d in[1e-3,1e4] and n in[1e-12,1e12], d/n lies in[1e-15,1e16], finite and nonzero. Freeze the source-selected order and its finite/nonzero-underflow guards; the demo must not compare it to a different association as if they were bit-identical. The source author confirms one factorization per current D1 pair, with ONE Newton or final tangent RHS, so the221 bound stands. No alternative solver constructor is proposed.

The flow author's real Surface control-net edit changes A pole[1][0].Z from−1 to−0.875, leaving original X/Y and domains unchanged. Its ideal extra Z is `(1−u²)*(1.5−vA)/32`. The branch still has vA=u²/uB=u+3, while vB becomes `u²+(1−u²)*(1.5−u²)/32`; original-UA tangent Z becomes `2u+(-5u+4u³)/32`. The fixed-UA J determinant stays−1. These formulas were checked symbolically without executing native code; use the actual unchanged source-edit provider and preserve its full receipt rather than synthesizing an edited result.

A genuine finite-component/overflowed-norm candidate can use p1 U knots[0,0,8e-307,1,1], three U rows and two V columns/knots[0,0,1,1], unit weights. First V-column rows start(-50,-50,-50),(50,50,50); second V-column adds(1,−1,0), and a bounded third row extends the valid whole domain. At original uA=4e-307/vA=0.5, ideal native du components are about1.25e308, individually finite, while their Euclidean norm exceeds binary64. Whole U width1 remains in the proposed profile; this is a tiny ACTIVE knot span, not a prohibited tiny whole domain. Existing native staging can still refuse earlier; record its actual NATIVE/REP cause. The static candidate is unrun and requires primary selection before inclusion; do not force it into the flow or claim an observed norm refusal. It illustrates why finite component checks alone are insufficient.

Final refresh READY/stopped. No additional approval gate or product work is introduced.


#1426 first checkpoint preserved

Immutable initial head `0f619522d8278ec8a831ed0df43411eeadbafe6d`: FIRST affected CAD library build exits0; ONE source flow exits1. The demo fails at line180 after the MAIN, real one-pole-edited and rational cases, when its chosen-UA singular-chart fixture returns `CONDITION` but the assertion admits only `CHART`.

The frozen algorithm already distinguishes an exact zero pivot (`CHART`) from a represented nonzero pivot below1e-10 (`CONDITION`). The actual error is retained as CONDITION; no zero snap, source change, pivot relaxation or geometry repair is authorized. A demo-only expected-code repair will accept either declared chosen-chart refusal and record the actual context/cause. The same build and flow will run at a distinct clean SHA/output.

All38 partial artifacts, full stderr/stdout/exits, checkpoint, build runtime hashes and complete failed emitted runtime are preserved in `/Users/user/.barocss-ai/v3/evidence-paired-surface-intersection-cad2`. This is a failed overall flow, not native completion. No adoption request has been sent for1426. Previously qualified1433/adoptionfd0def8e remains intact.


#1426 native completion: seeded paired Surface branch

Clean immutable parent `6eff873bbd1a6ae39ab03d26a83353c50b886925` → final `4d3ea53641428cc3e414a4efabf4bae64dbc27ea` on `codex/cad2-paired-surface-intersection-branch`, worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths. Initial `0f619522d8278ec8a831ed0df43411eeadbafe6d` build0/flow1 is preserved with38 partial artifacts, all logs, build hashes and full failed runtime: the demo expected CHART while the actual chosen-UA fixture returned CONDITION. A one-line demo-only assertion repair admits both declared chart refusals and records the actual code/context. Source, API, geometry, pivot policy and tolerances are unchanged. SAME retry1 affected build and ONE flow pass0/0. [First failure](https://github.com/barocss/barocss/issues/1426#issuecomment-6104031465).

Three actual traces retain both complete original sources, Models, siblings and selected Surface DTOs, original UV domains, both native D0/D1 chains, full LU charts/solves/corrections/trials and actual work. The polynomial MAIN has7 stations and independently known world(u,u²,u²); one actual1147 A[1][0].z−1→−0.875 edit gives the independently derived changed branch; a separate weighted3×3 rational pair has5 stations and independent homogeneous replay/known center. Equal selected IDs and Model names remain qualified by distinct source contexts. No Curve fitting or parameter normalization occurs.

MAIN and edited each perform42 D0 attempts,42 D1 attempts,14 accepted corrections and21 factorization/solves. Rational performs30/30,10 corrections and15 factors/solves. Each successful trace separately makes2 complete source compiles,2 selected validations and2 domain calls. Final sampled paired gaps are3.1401849173675503e-16,2.482534153247273e-16 and4.255354768495639e-8mm. These local observations do not certify between-station identity or whole-span/global error. Independent native/analytic/homogeneous oracles, the existing editor receipt and codec/cold/public replays are separately counted, not added to trace reports. Root Curve/D2/exact-Fraction/fitting/source-writer calls0.

Small authored Requests use the unchanged private strict parser through a source-only bridge, then a fresh complete trace. Full Results are retained and whole-owned replayed separately; no report codec is invented. All original sources cold-compile, one current emitted MAIN constructor/owned replay passes, and all eight runtime/type names are present. Main request2287/result69210UTF8; edited result73744 and rational69402.

Actual34 refusals include14 OWNED (12 non-noop changes plus cycle/sparse), with getter0 and prior raw/caller/result/file retention. The regular transverse but unavailable-UA fixture reaches actual CONDITION; this is not a no-intersection or tangency theorem. A real structural C0 reaches CONTINUITY with the exact native cause after one attempted D1 call. Legal zero correction/trial/native budgets reach WORK with actual counters, including zero calls when stopped before a native attempt. The tiny internal-span input compiles and reaches actual REPRESENTABILITY in regularity after both native D1 calls, before factorization; no overflow stage is fabricated.

Source-string262145 and invalid station-budget18 controls reach their guards. New request/result envelopes2/4MiB in UTF16 and UTF8 and own1M remain atomic refusal caps. Valid request/result overflow witnesses are explicitly untested. Fixed maxima17 stations/12 corrections/8 trials/D0=3298/D1=442/total3740/221 factors or solves are limits, not performed work.

50 outputs,195 actual CAD source inputs plus1 virtual bridge (196 total),392 emitted runtime/declaration files and388 unchanged inherited runtime files. Eight source providers remain unchanged. Evidence `/Users/user/.barocss-ai/v3/evidence-paired-surface-intersection-cad2` pins native-handoff.json, both checkpoints, output-manifest.json, all logs, distinct full runtimes and first-failure artifacts. Native notices were delivered once to Integration and Planner. Ready for exact TWO-commit serial adoption; qualified parent1433 is already adoptedfd0def8e.

Native completion only. Integration adoption and later GPU/Loader/Editor/current-root/SaveOpen/recovery/publication stay separate. This is a sampled seeded local fixed-UA branch with degree1..3/8×8 selected supports and finite original domains. Exact trim Curve, paired pcurve, all branches, UA turning/adaptation, contact/overlap classifier, topology/closed Body/Solid, whole-span/global error and manufacturing remain false or unsupported. Parent535 stays open with these forward requirements. No product push, old campaign replay, current-root or review wait gate.

[Native completion](https://github.com/barocss/barocss/issues/1426#issuecomment-6104089348). Actual local adoption remains pending.


#1426 local adoption verified

Integration adopted exact native `6eff873bbd1a6ae39ab03d26a83353c50b886925` → `4d3ea53641428cc3e414a4efabf4bae64dbc27ea` at local develop `e7bd5b937b57fd3d0a7085975248824488ce0a0e`. Actual acknowledgement was received. Both new files match native bytes, exact additive README/index suffixes remain and all eight inherited providers are unchanged. All12 fixed-commit checks pass in `/Users/user/.barocss-ai/v3/evidence-paired-surface-intersection-cad2/adoption.json`. No native flow was repeated for adoption.

Initial0f619522 build0/flow1 and38 partial artifacts/full logs/runtime remain immutable. The one-line demo assertion repair accepts actual CONDITION as well as CHART for the chosen-UA numerical refusal; source/API/algorithm/tolerances/fixture stay unchanged. SAME retry1 build/flow0/0, three actual source-backed cases, genuine1147 edit, authored Request reopen/public8/wholeowned,34 refusals/14 OWNED/getter0/atomic retention remain qualified. Tiny span reaches actual REPRESENTABILITY after both D1 calls, C0 retains native CONTINUITY cause, and legal zero budgets retain actual WORK counters. Valid request/result overflow witnesses remain untested.

This completes only the sampled seeded fixed-original-UA paired Surface leaf. Exact trim Curve/pcurve, all branches, turning/adaptive continuation, contact/overlap, topology/Body/Solid, whole-span/global error and manufacturing remain unsupported. Parent535 remains open with those requirements. Later GPU/Loader/Editor/current-root/UI/SaveOpen/recovery/publication is separate. [Native receipt](https://github.com/barocss/barocss/issues/1426#issuecomment-6104089348).

Existing1437 now has an owner-frozen constant-Y qualified-Body Plane Split contract and actual public canonical codec scope at Wiki4d42c67. It does not cast1433 abstract Shell into a Solid or complete the Editor/general-cut requirements. Independent source/demo implementation proceeds without a current-root wait gate.

[Verified adoption](https://github.com/barocss/barocss/issues/1426#issuecomment-6104142661). Both verification notices were tool-accepted.


# #1499 native exact paired curved Surface curves verified; local adoption pending

Immutable native parent `d5decae7468f24f06d697db8cfc7aa2096e85487` → FIRST `897eab3f8d8b40ccc0ffd1c503807a516fcfb524` → demo-only repair `8d8eda4b391928efc446f8978f3eef83510d268b`, clean branch `codex/cad2-exact-paired-vlinear-intersection`. Exactly five frozen paths: new public leaf/private polynomial/demo, additive CAD index/README. Full contract was published before code at Wiki27d41e6. The physical-mm versus dimensionless-UV observation field meaning was clarified statically before FIRST at930986e, without schema/tolerance/profile changes.

FIRST affected build0/ONEflow1 stopped at an ineffective OWNED oracle: equal-byte comments changed, while the complete data still matched coherent reconstruction from the new request. Full26 partial files/412 observed runtime/logs/hashes remain preserved. One distinct demo-only line now changes retained Source size against its stale report. No product validator restriction, new hash contract, numerical/cap/geometry/provider change. SAMEretry1 affected build0 and ONEsource/API/file flow0. [FIRST receipt](https://github.com/barocss/barocss/issues/1499#issuecomment-6106724829).

Actual two genuine curved Source0 Surfaces A=(u,v,u²),B=(s−3,(s−3)²,t), original domains A.U[-1,1]/V[-.5,1.5],B.U[2,4]/V[-.25,1.25], retain both full Models3 and unrelated siblings. Repeated selected Surface id support and Model name intersection_model stay qualified by distinct sourceIds and actual object indices1/2. An unrelated sibling at X12000 remains preserved; selected bounds are not imposed on unrelated original objects.

On original-UA interval[-.75,.75], World=(u,u²,u²),UVA=(u,u²),UVB=(u+3,u²). All three native Curves share degree4/five poles/ten copied original-UA clamp knots/unit weights. Full stored-source profile reduction, exact physicalX affine map, nonzero coupled determinant, both original UV hull gaps and complete polynomial composition prove actual stored World=SA(UVA)=SB(UVB) over the entire declared interval. This is exact model-coefficient authority, not interpolation of1426 stations or a generic all-branch theorem.

ONE actual1147 edit A[1][0].z−1→−.875 changes WorldZ and UVB.V to f=3/64+59u²/64+u⁴/32. Exact degree4 controls are[4713,303,−951,303,4713]/8192; X[-.75,-.375,0,.375,.75] andY[9/16,0,-3/16,0,9/16] stay unchanged. CenterZ becomes3/64. SourceB and every unrelated original object remain unchanged. Native editor work is separate: original/candidate compiles1/1, selected validation1/domain1,18 point/18 derivative observations, one decimal emission. Editor owned replay remains its separate flow phase.

World has one actual millimetre Source0/Model1 through unchanged compileCurveSource. Both UVs remain complete native Curve DTOs in owned JSON, dimensionless originalUV XY with Z0, bound to their respective original Surface/source/Model. UV source compilation0. They are not emitted into World geometry. Full raw original/edited/World files, UV JSON, hashes, fullrequest fresh-reading/cold reconstruction and once-owned completeReport comparison pass. Runtime4/type4 eight public names and current emitted MAIN constructor/owned replay pass; no new codec/private parser bridge.

Each accepted constructor performs2 original Source compiles,2 selected Surface validations,2 domain queries,3 direct Curve validations and1 World source adoption. Five original-parameter native observations perform15 CurveD0/15 CurveD1/10 SurfaceD0/10 SurfaceD1 attempts=50. Trace/fit/rootSolve/originalSourceEdit calls0 within constructor. Original/compiler/native descendants and additional CLI work remain separate. Maximum observed PHYSICAL point gap is1.5700924586837752e−16mm in both states; relative chain gaps3.14018491736755e−16 and3.1973443004256305e−16. Dimensionless UV D0↔D1 gaps remain separately retained. Whole stored composition residuals are exactly0.

One shared rational context: actual operations54074/64525,gcd6639/10103,floatSearch1575/1827,floatConversions25/29,observedbits1028/1037; limits200000/200000/8192 and<=45 final scalar conversion attempts. All derived coordinates require exactFloat round-trip error0. Zero coefficients can avoid float searches, so measured conversions are not claimed45. The separate small independent polynomial oracle uses120444 operations/1075bits/851 coefficient comparisons, not an old kernel campaign.

38 refusals include16 non-noop OWNED mutations, separate cyclic/sparse/getter owned checks, getter invocations0 and original source/profile/axis/domain/identity/cap controls. Genuine unchanged MAIN interval[-.5,.5] requires nonbinary elevated Y control−1/12 and refuses REPRESENTABILITY after2 real source compiles/2selected validations/2domains, before new Curve/source/native observations. The reused converter's message mentions a derived weight; this executed control concerns a derived coordinate, with unit output weights unchanged.

Genuine valid Source cap witness: two whole original Sources with200000 NUL characters in comments compile to the SAME complete Models first. Their UTF8 sizes200664/200671 remain within262144; escaped full request2402112UTF8/2402104UTF16 exceeds2MiB and actual constructor refuses FILE before any delegate. No fabricated parent or forced result overflow. Accepted prior raw source/curves/proofs/caller values/files remain unchanged after failures.

33 artifacts/205 actual CAD source inputs/no parser bridge/412 emitted JS/declarations/406 inherited runtime files unchanged and24 protected native source files unchanged. MAIN request2096/result24608UTF8; edited2104/25608; both results2221 own values. Root request2MiB/result4MiB/own1M/depth64 and all original Source262144/Model16/native bounds remain refusal limits. Rational-work, own-value,4MiB-result and maximum conversion-boundary witnesses are explicitly untested.

Evidence `/Users/user/.barocss-ai/v3/evidence-exact-paired-vlinear-intersection-cad2` contains native-handoff.json, checkpoint.initial.json/checkpoint.retry1.json, first-failure-manifest.json, output-manifest.json, full native runtime/logs/World and UV files/exact Git blobs. Native availability was delivered once to GPU, Loader and Integration; actual use and actual local adoption are separate. KEEP1499 OPEN until fixed local adoption. Parents #535/#537/#503 retain originalUVtrim→valid splitFace→materialBoolean and all129 requirements/eight stages. TrimFace/topology/Body/Solid, arbitrary Surface pairs, other branches, turning/tangency, global binary64/manufacturing/Editor/Viewer/release remain unclaimed. No old1426 numerical replay or Source/compiler/kernel/dependency/product push/PR/release changes.

[Native receipt](https://github.com/barocss/barocss/issues/1499#issuecomment-6106761280).


# #1499 exact local adoption independently verified

Exact native `d5decae7468f24f06d697db8cfc7aa2096e85487` → FIRST `897eab3f8d8b40ccc0ffd1c503807a516fcfb524` → demo-only repair `8d8eda4b391928efc446f8978f3eef83510d268b` adopted once at local develop `3527c952428d1fb0ed5771a3d496296dab3d06ea`. Actual trusted Integration acknowledgement received. Fixed local Git independently confirms all three new files match native bytes, current CAD index/README remain complete with exact native suffixes, and all24 protected source/provider files remain unchanged. All29 checks pass in adoption.json; no native flow was repeated.

Restricted exact paired axis-graph Surface intersection now has native+merged availability. Whole stored World=SA(UVA)=SB(UVB) coefficient identity, original source-qualified UV/domain/Model/sibling binding and nonzero chart prove the unique complete branch only on the admitted declared interval. Actual genuine MAIN and1147-edited quartic pass full native/source/file/cold/once-owned/current-public8 proof. World has physical Source0/Model1; both dimensionless UV DTOs remain owned JSON and are not emitted into World Source. Fifty direct native observations and measured gaps remain separate from exact coefficient proof and nonzero rational/GCD/Floatsearch/conversion work. [Native receipt](https://github.com/barocss/barocss/issues/1499#issuecomment-6106761280).

FIRST build0/flow1 ineffective equal-byte comment oracle,26 partial artifacts/412 observed runtime/logs and distinct one-line demo repair remain. SAME retry1 build0/ONEflow0,33 artifacts/205 native source inputs/no parser bridge/406 inherited runtime unchanged and all original evidence are retained.38 refusals/16non-noop OWNED/getter0 and genuine−1/12 coordinate REPRESENTABILITY + two valid Source escaped2MiB FILE refusal before delegates remain. MAIN result24608/edited25608UTF8, both2221 own values. Rational-work/own/result4MiB/maximum-conversion cap-edge witnesses remain explicitly UNTESTED.

Bounded1499 native scope is complete after fixed adoption. Original UV trimmed Face consumption, valid split Face and material Boolean still need genuine next providers; no cast into1253/1261/1327 is permitted. Generic Surface/all branches/turning/tangency, topology, Body/Solid, globalbinary64/manufacturing, Editor/Viewer and current Root global acceptance/release remain unclaimed. Parents #535/#537/#503 and #1254/#674 stayOPEN with all129 requirements/eightstages. GPU/Loader/Integration received native availability once; GPU/Loader/Integration/Planner received actual fixed verified merged availability separately, tool-accepted. Their actual consumer execution is separate. Current clean authorcheckout/branches/native proof/firstfailure/otherdirtyWIP/pausednon3D/denials remain. No product push/PR/publication/release.

[Verified adoption receipt](https://github.com/barocss/barocss/issues/1499#issuecomment-6106800501).
