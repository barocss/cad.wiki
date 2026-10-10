# Existing #1327 Exact original-Surface band trim — frozen before-code contract

Status: selected and frozen before product code. Native acceptance remains unrun until the primary gate. This does not preempt active #1328; its private adapter stays stopped. Actual exact parent `7b4341ea6cc9d7959121dcd42bff99102141f9f1`; reusable owned checkout `/Users/user/.codex/worktrees/cad2-strip-volume-parallel/barocss`; actual branch `codex/cad2-surface-band-1327`. The full final contract is published before product code. cad_next_scope owns ONLY new runtime leaf; cad_trim_math owns ONLY new demo. Primary owns barrel/README/commit/FIRST affected build+one flow. cad_strip_volume independently finishes1328 demo in another checkout. No extra agents or overlapping writes.

Exactly FOUR product paths: NEW `packages/barocss-cad/src/exact-surface-band-trim.ts`; ADDITIVE `packages/barocss-cad/src/index.ts`; ADDITIVE `packages/barocss-cad/README.md`; NEW `examples/cad-nurbs/exact-surface-band-trim-demo.mjs`. No changes to #1201/#1253/#1261/math/D1/compiler/Source0/profile caps, archive data, root/lock/dependencies/other lane/consumer/publication. Use #1261 patterns, NEW band schema; never cast an old lower-wall or translated Body result.

## Exact public header

Four runtime exports `buildExactSurfaceBandTrim(lowerBinding,upperBinding,options)`, `validateExactSurfaceBandTrim(result)`, `ExactSurfaceBandTrimError`, `ExactSurfaceBandTrimDiagnosticCode`. Four public types `ExactSurfaceBandTrimOptions`, `ExactSurfaceBandTrimEdge`, `ExactSurfaceBandTrimReport`, `ExactSurfaceBandTrimResult`; normal same-name DiagnosticCode type. Nested types may remain private emitted declarations.

```ts
export interface ExactSurfaceBandTrimOptions {
  evaluationId:string;resultIdPrefix:string;orientation:'forward'|'reverse';
  maximumParents:2;maximumObservations:40;
}
type Fraction=SectionFraction;
type Bound={exact:Fraction;upper:number};
type Role='lower'|'right'|'upper'|'left';
type Vertex={id:string;sourceId:string;surfaceId:string;world:Point;uv:Point};
export interface ExactSurfaceBandTrimEdge {
  id:string;role:Role;curve:Curve;vertexIds:[string,string];
  pcurve:{coordinateSystem:'native-surface-uv';lengthUnit:'dimensionless';curve:Curve};
  origin:{kind:'bound-section'|'connector';sourceId:string;surfaceId:string;
    bindingEvaluationId:string|null};
}
type Use={id:string;edgeId:string;vertexIds:[string,string];
  sense:'forward'|'reverse';interval:[number,number];pcurveId:string};
type Loop={id:string;uses:[Use,Use,Use,Use]};
type Face={id:string;sourceId:string;surfaceId:string;outerLoopId:string;
  orientation:'forward'|'reverse'};
type D1<T>={status:'evaluated';value:T}|
  {status:'native-refused';reason:string;nativeErrorName:string};
type Observation={edgeId:string;edgeIndex:number;index:number;parameter:number;
  world:{d0:Point;d1:D1<CurveD1Result>};
  pcurve:{d0:Point;d1:D1<CurveD1Result>};
  surface:{d0:Point;d1:D1<SurfaceD1Result>};chain:Point|null;
  residuals:{pointGapMM:number;worldD0D1PointGapMM:number|null;
    uvD0D1PointGap:number|null;surfaceD0D1PointGapMM:number|null;
    relativeChainGap:number|null}};
export interface ExactSurfaceBandTrimResult {
  lower:SectionExactSurfaceBindingResult;upper:SectionExactSurfaceBindingResult;
  options:ExactSurfaceBandTrimOptions;vertices:Vertex[];edges:ExactSurfaceBandTrimEdge[];
  loop:Loop;face:Face;world:{source:string;sourceVersion:0;model:Model};
  proof:Proof;observations:Observation[];report:ExactSurfaceBandTrimReport;
}
```

Result has EXACT eleven keys above, no caches/extra sources or synthetic Solid. IDs ASCII1..48 `/^[A-Za-z_][A-Za-z0-9_-]*$/`; prefix1..12. Error name `ExactSurfaceBandTrimError`, code union exact INPUT/IDENTITY/BUDGET/PARENT/PAIR/SUPPORT/BAND/EMBEDDING/REPRESENTABILITY/BINDING/NATIVE/OWNED; message<=1024 and actual child cause. Options exact own fields, fixed2/40 checked before parent/native work. No tolerance/default budgets/source replacement/curve reversal/alternate constructor option.

## Same original authority and actual cuts

Descriptor snapshot before reads: plain own finite data, dense arrays, no getters/hidden/symbol/foreign prototype/cycle/sparse; ownValues1048576/depth64/array8192/record64/key128/string262144. Independent copied occurrences and Object.is numeric bits, including -0.

Call `validateSectionExactSurfaceBinding` exactly ONCE for each FULL lower/upper1253 result. Any genuine rebuild/refusal wraps PARENT with actual cause. Require EXACT same `section.surfaceAsset` sourceId/source bytes/selected Surface and `section.originalModels[0]` complete metadata/order/IDs/all siblings/coefficients. Native domains, original Udegree/Vdegree/global weight bits, source spans/original local pole indices, new UV basis/domains/local pole indices must match. A distinct source containing equal selected geometry is not the same full source authority (PAIR). Keep both complete section/binding/plane contexts and all flags unchanged.

Cuts may have separate actual original Plane assets/models. No same-Plane requirement. Those full Plane sources stay inside each parent; do not swap a Plane or manufacture a binding. Borrow lower/upper World Curve AND each actual new1253 SurfaceUV Curve unchanged, including IDs/degrees/knots/control-point/weight bits. Require four borrowed World/UV Curve IDs distinct and no collision with either whole ORIGINAL Source/Model/object context; do not require unique bare derived Model names. Both section World Models legitimately use `profile`; this is source-qualified repeated metadata, never a fresh ID or a reason to rename original data.

UDegree1..2/Vdegree1,1..4 original Bezier spans; original Surface weights globally Object.is-uniform positive. Require X onlyU (both V-column X bits equal), Z onlyV (each V-column common Z bits), strict positive exact per-span Bernstein X derivative and native-V Z derivative. This is source coefficient projection authority, not native sample nonzero checks. Unsupported family SUPPORT, nonpositive/nonmonotone projection EMBEDDING.

Each new UV is degree2/unit weights, original U domain, exact identity U=t coefficients, Z coordinate positive0, matching clamped/multi-span basis. Existing parent owns its exact binary64/native/source admission. Independently inspect actual stored lower/upper V coefficients per original span: lower minus Vmin>=0, Vmax minus upper>=0, upper minus lower STRICTLY positive at every degree2 Bernstein coefficient. Retain all coefficients and exact minima; no degree trimming, adaptive subdivision, tolerance or sampled ordering. BAND refuses touching/reversed/crossing/mixed-sign hull gaps or out-of-chart coefficients. This sufficient whole-hull profile is bounded; do not claim all noncrossing curves are admitted.

Weak closed-chart inequalities do NOT override unchanged1201/1253 strict crossing/admission. A natural Vmin/Vmax equality witness may genuinely refuse in a parent; record that outcome rather than fabricating an owned binding. At least one positive gap is required everywhere; zero-width results are not band Faces.

## Exact four-edge native Face and Source0

Vertices canonical [lowerStart,lowerEnd,upperEnd,upperStart], copied World/UV endpoints from actual stored parent poles. Pairwise distinct geometric World positions. Edges canonical order lower/right/upper/left. Lower and upper World/native UV geometries borrowed forward in their original native U domains. New right World Line lowerEnd→upperEnd; new left World Line lowerStart→upperStart. New right/left UV Lines copy the corresponding actual stored UV endpoints, without changing their bits. Their fixed U values must equal original Umax/Umin as exact fractions; original native-domain bits stay unchanged in the parents and metadata. A published new UV endpoint may use +0 while the original domain starts at -0; this is exact mathematical equality, not a caller normalization. All four new Lines degree1, weights[1,1], knots[0,0,1,1], real Curve DTOs; native validation2World+2UV.

Canonical edge vertexIds [0,1]/[1,2]/[3,2]/[0,3]. Forward stored uses lowerF/rightF/upperR/leftR, directions 0→1→2→3→0. Reverse Face reverses the WHOLE forward Use order AND every sense/endpoints/interval ONCE: leftF/upperF/rightR/lowerR. Preserve canonical Edge order and every Curve/UV coefficient/knots/weights; never geometrically reverse degree4 borrowed curves. Face orientation participates once, no second flip during observation or reporting. Interval of forward use is actual Curve domain, reverse domain swapped. PcurveId binds its actual edge sidecar.

Fresh identities: reserve evaluationId and prefix+'_right/_left/_right_uv/_left_uv/_v0..3/_e0..3/_use0..3/_loop/_face' against ALL complete parent/source/model/sibling/old child contexts. World Model.name is intentional evaluationId alias reserved ONCE. Fixed parent section World Model.name `profile` repeats, not a generated name. Common original Surface/source IDs and four borrowed Curve IDs remain unchanged. No separate UV Source/Model; UV remains JSON/dimensionless.

World source is actual compiled Source0/mm Model5 `{name:options.evaluationId,version:0,lengthUnit:'mm',objects:[originalSurface,lowerWorld,rightWorld,upperWorld,leftWorld]}`. Emit existing decimal grammar preserving every binary64 bit, source<=262144 UTF16/UTF8; `compileCadModel` once; compare complete adopted Model/Surface/all four Curves/order/IDs/knots/poles/weights with Object.is. No new Surface, natural boundary extraction, caps/Body/sewn topology or original source rewrite. Full original mixed sources/siblings survive inside parents, not falsely merged into this new construction source.

At each side, fixed-U original Surface restriction is affine in native V after global constant-weight cancellation. Map the actual two UV endpoints by exact P0+beta(P1−P0), beta=(V−Vmin)/(Vmax−Vmin). Compare allXYZ against actual World endpoint coefficients, every residual EXACT0. Since both actual side curves and this fixed-U map are degree1, endpoint coefficient equality certifies their ENTIRE model. No computed translated poles or rounded midpoint inserted. Borrowed cut whole gap0 is inherited ONLY from fully reconstructed1253 coefficient certificate; retain actual parent span proof/certificate authority separately, not sample gap<=1e-7 as proof.

## Proof exact schemas

`Proof` exact keys {projection,band,cutBindings,connectors,edgeBounds,faceEmbedding}.

Projection exact {spans,z0,z1,zDerivative,minimumXDerivative,normalYAbsoluteLowerBound,gramDeterminantLowerBound}. Each span exact {index,domain,originalPoleIndices,xCoefficients,xDerivativeDegree,xDerivativeCoefficients,minimumXDerivative}. Fraction scalars/arrays, actual original native domain number bits; derivative includes division by native U span. Normal absolute lower bound=minXu*Zv; Gram lower bound=square. Native normal Y sign forward−1/reverse+1, no outward-Body certificate.

Band exact {spans,minimumLowerChartGap,minimumUpperChartGap,minimumBandGap}. Span exact {index,domain,originalPoleIndices,lowerPcurvePoleIndices,upperPcurvePoleIndices,uCoefficients,lowerV,upperV,lowerChartGaps,upperChartGaps,gapCoefficients,minimumLowerChartGap,minimumUpperChartGap,minimumBandGap}. All arrays exact Fraction coefficients (U/V degree2), minima exact lower bounds; chart minima may0, band min>0. Compare every stored coefficient to parent proof; no global floating enclosure claim.

CutBinding exact {edgeId,role:'lower'|'upper',bindingEvaluationId,worldCurveId,pcurveId,sourceId,surfaceId,certificate,spans,wholeGap}. certificate/spans are full copied actual1253 `proof.certificate/proof.spans`; wholeGap canonical0 bound. cutBindings order lower,upper. This names delegated full coefficient reconstruction authority honestly and retains inherited old section gap data in full parents without upgrading their flags.

Connector exact {edgeId,role:'right'|'left',originalUIndex,worldEndpoints,uvEndpoints,surfaceEndpoints,residuals,endpointL1Errors,wholeGap}. Endpoints actual Points; mapped/residual/error exact Fraction arrays; every residual/error0; wholeGap0. Connector order right,left. EdgeBound exact {edgeId,role,bound}; canonical four order; each exact0 and upper positive0, generated without q float conversion.

FaceEmbedding exact {schema:'barocss-exact-projected-vlinear-surface-band-face',version:0,authority:'validated-exact-cut-bindings-original-projection-and-stored-side-coefficients',sourceId,surfaceId,lowerBindingEvaluationId,upperBindingEvaluationId,lowerWorldCurveId,upperWorldCurveId,lowerPcurveId,upperPcurveId,faceId,loopId,worldModelId,edgeIds,orientation,nativeDomains,spanCount,minimumBandGap,normalYAbsoluteLowerBound,gramDeterminantLowerBound,orientedNormalYSign:-1|1,wholeCoefficientModelGap,closedDiskCertified:true,exactWorldSurfaceAgreement:true}. Domains original full Surface chart; actual trimmed region is LOWER(U)<=V<=UPPER(U), not entire original native rectangle. Positive graph gap plus identityU closes a simple UV disk; injective X/Z projection proves this actual embedded Face. No Surface-Surface intersection/general trim/Body/manifold/Solid claim.

Fractions reduced own {numerator,denominator}, positive denominator/canonical0/1. One new root `SectionRationalContext`, operations/GCD<=200000, integerBits8192, fractionChars5000, finalFloatConversions0. Parent exact/native internal work retained/excluded. Do not convert proof lower bounds to binary64; zero bound upper field is literal positive0. No second root context/new exact arithmetic API.

## Actual observations and counters

Root observations edges canonical order lower/right/upper/left. Each boundary reuses that actual binding's4n+1 original-span quartile parameter slots (n=1..4); confirm both original parameter sequences/domains agree. Each side uses original Line parameters[0,.5,1]. Total m=2(4n+1)+6=8n+8<=40; four-span17+3+17+3=40. Observation.index is LOCAL per-edge0..4n or0..2, edgeIndex canonical0..3. Reverse Face does not reverse stored geometry/sample slots.

For every slot, actual `evaluateCurve(world,t)` and `evaluateCurveD1(world,t)`; actual `evaluateCurve(uv,t)`/D1; then `evaluateSurface(originalSurface,uvD0[0],uvD0[1])`/D1 at those ACTUAL coordinates. No ideal-U substitution, rounding/clamping/snap or extra sampler. D0 failure is NATIVE. Match #1261: actual exact-C0 D1 errors are labelled native-refused with real reason/name; other D1 error is NATIVE with actual cause. Distinct providers may have distinct availability. Never fabricate zero derivatives or merge provider states. Chain nullable unless actual UV and Surface D1 evaluated; relative comparison nullable unless World D1 and chain available. Native sampled point/availableD1point/relativechain comparisons<=1e-7, finite arithmetic; these are separate observations, not whole-model0 proof.

Report exact keys {schema:'barocss-exact-surface-band-trim',version:0,evaluationId,surfaceSourceId,surfaceId,lowerBindingEvaluationId,upperBindingEvaluationId,lowerWorldCurveId,upperWorldCurveId,lowerPcurveId,upperPcurveId,faceId,orientation,lengthUnit:'mm',uvLengthUnit:'dimensionless',sourceFrame:'authored-xyz-no-axis-conversion',parameterFrame:'original-boundary-u-and-fixed-u-side-parameters',spanCount,vertexCount:4,edgeCount:4,useCount:4,loopCount:1,faceCount:1,worldObjectCount:5,maximumWholeEdgeModelGapMM:0,minimumBandGap,projection,maximumObservedPointGapMM,maximumObservedRelativeChainGap,derivativeCounts,rationalCounts,directCounts,fileSizes,numericPolicy,quality,limits,workScope,budgetFailure}.

`derivativeCounts` exact world/pcurve/surface each{evaluated,refused}, eachtotal=m; `rationalCounts` actual root counts, floatConversions0. `directCounts` exact {bindingValidationCount:2,newWorldCurveValidationCount:2,newUVValidationCount:2,worldSourceCompilationCount:1,observationCount:m,curvePointEvaluationCount:2m,curveDerivativeEvaluationCount:2m,surfacePointEvaluationCount:m,surfaceDerivativeEvaluationCount:m,boundaryExtractionCount:0}. Compiler/parent internal validations excluded, native counters actual attempted calls. No natural-vmin UV/global-line or extraction count from #1261 copied into this new profile.

`fileSizes` exact {request:{utf16,utf8},result:{utf16,utf8}}. `numericPolicy` exact {authority:'validated-original-surface-cut-bindings-and-stored-band-coefficients',positionAdmission:'all-stored-world-surface-residuals-zero',ordering:'whole-degree2-bernstein-gap-and-chart-hulls',reversal:'whole-use-order-and-senses-only',nativeObservations:'actual-provider-coordinates-c0-unions-no-snap',projectionRegularity:'per-smooth-patch-and-one-sided-endpoints-no-global-c1-claim',pointComparisonMM:1e-7,relativeChainComparison:1e-7}.

`quality` exact {geometricValidity:'exact-projected-surface-band-certified',faceEmbeddingCertified:true,wholeModelGapCertified:true,logicalIncidence:true,storedUVSimpleBand:true,orientedUVCycle:true,parentProofsUnchanged:true,wholeBodyTopologyCertified:false,manifoldCertified:false,solid:false,occupiedVolumeCertified:false,outwardSolidOrientationCertified:false,globalBinary64EvaluationErrorCertified:false,manufacturingToleranceCertified:false,generalSurfaceRegularityCertified:false,weldingPerformed:false,publication:false,ownership:'independent-copied-cpu-data-gc'}.

`limits` exact {maximumParents:2,maximumSpans:4,maximumUDegree:2,maximumUVDegree:2,maximumWorldCutDegree:4,maximumWorldPoles:17,maximumObservations:40,maximumWorldObjects:5,prefixCharacters:12,idCharacters:48,maximumFileUTF16:2097152,maximumFileUTF8:2097152,sourceStringCharacters:262144,ownValues:1048576,ownDepth:64,arrayElements:8192,recordFields:64,keyCharacters:128,rationalOperations:200000,gcdSteps:200000,rationalIntegerBits:8192,fractionIntegerCharacters:5000,maximumFinalFloatConversions:0}; workScope:'direct-root-calls-and-arithmetic-parent-internal-work-retained-and-excluded'; budgetFailure:'atomic-no-partial-band-face'.

## Complete own files and validator

EXPLICIT new BAND family request `{lower,upper,options}` AND full eleven-field Result caps2097152UTF16 code units AND2097152UTF8 bytes. Signed-zero-preserving finite native JSON number spelling (JSON.stringify except literal -0), full arrays/records/source strings, newline included. Preserve BOTH full1253parents, every original source/model/sibling, old/newUV, native states/proofs/flags. No stripping, shortened reference cache, or reuse of #1301/1328 larger envelopes. Existing per-source262144 and Model16 remain unchanged; actual new source Model5. Measure actual full request before work/publication, full result size metadata exact fixed point<=8passes, refusal BUDGET/atomic if expansion exceeds cap. Own values remain1M; no promise every old parent maximum fits a combined band.

Owned validator snapshots exact eleven fields, rebuilds actual two parent validations/projection/band/side Lines/compiled Model5/native observations, and compares EVERYTHING with Object.is semantics. Returns copied report. Any source/options/proof/geometry/UV/Use/Face/quality/count/size/native state tamper or reconstruction failure is OWNED with actual cause. No input/result/file mutation, caller aliases/repeated output occurrence aliases or partial Face publication. Product APIs do no file I/O.

## One meaningful primary gate and genuine fixtures

At NEW clean committed HEAD from pinned actual parent, primary bundled Node24.19.0 + Integration REPO_DEPS_ROOT:

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/exact-surface-band-trim-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-exact-surface-band-trim-cad2/demo-output
```

Only ONE new source/API/file/cold/owned/public flow; no old demos/reader/packed/broad suite/Node matrix/rootconsumer/Review/browser/publish gate. Preserve first build/flow logs/emitted JS+d.ts hashes/partial files. Any concrete repair uses newcleanHEAD/distinct retrydir.

Main genuine SAME whole original Surface S=(10u,2u²+v(1+u²),8v), U0..4/p2/fourspans,V0..1/p1, uniform1 and unrelated original sibling Curve with -0/comments/Unicode/CRLF. Separate actual Plane64 assets z2+x/16 andz5+x/16, each complete source; derive two actual1201sections and1253bindings from THE SAME Surface asset. Lower rho=1/4+5u/64, upper=5/8+5u/64, native gap3/8, upperright15/16. Plane pole physicalx64 gives endpoint z6 for lower/z9 for upper; original Surface Vchart still8Z, cutdomain Uphysicalx<=40. Exact World degree4 coefficient composition is dyadic here; do not substitute an unrepresentable alternate seed.

Forward/reverse main pair, nonuniform native U[-3,-1,2,5,9], wide native V[-2,6], linear4, single U[-0,1], globally uniformweight.5 if genuinely admitted. WideV native gap rescales to3 (not3/8). Real original18-pole Y+1 edit uses actual `editSourceSurfaceControlNetWide(...).surface/source/model`; regenerate BOTH cuts/bindings from the SAME edited full source, preserving all siblings/old data. Record any actual earlier producer refusal separately; never fabricate accepted bindings or reuse the representative267928B pair (its Surfaces differ).

Independent fraction source-projection/UV identity/gap hull/side affine coefficient0/native D1/provider coordinate/loop orientation/sourceModel5/count/file ownership oracles. Do not use whole global multi-span pole arrays as one Bernstein span. Lower/upper parent exact certificates retained, borrowed World/nativeUV bits unchanged, both full original Surface sources cold-compile identically; all distinct original Plane sources remain separate. Cold reopened whole request/result and actual new Source0 Model5, full owned rebuild, real compiled public root runtime/declarations eight names; source-only bundle inputs/metafile, no dist source fallback. Actual2MiB fit remains unrun until gate.

Genuine negative producers: touching separate Plane cuts with same geometric roof but fresh valid parent IDs (gap0 BAND); swapped validlower/upper BAND; crossing upperPlane z5−x/16 with lower z2+x/16 (meetingx24, both original cutsinside) BAND if both genuinely qualify. Its constant5/8 gives dyadic quartic Y degree elevation; alternative nonbinary coeff seed may refuse1253 earlier and cannot be relabelled as BAND. Distinct equal-geometry full Surface source (including legitimate whitespace recompile) PAIR; changed authoritative selected source+0→−0 but retained DTO+0 gives genuine parent OWNED/nestedSOURCE PARENT. Wrong projection true native parent witness EMBEDDING if reachable. Refusals must be actual, not mutated parent-owned geometry passed as accepted.

Descriptors/getter0, budgets2/40, invalid/old identity collisions, out-of-chart/invalid native sources, duplicate used Curve IDs, endpoint/Use interval/sense/order/side UV/projection/gap/cert/source/model/count/quality/size/native-state owned tamper, prior accepted caller/file atomic retention. Every negative mutation must change actual current value (no no-op expected exception). Parent failure versus reached new-root guard reported separately. No individual band Face result upgrades parent Body/Solid/Boolean/manufacturing/global numeric flags.


## Native completion receipt

Native completion: clean `7b4341ea6cc9d7959121dcd42bff99102141f9f1 → 876f38fbb21729453fdb5c440322b16564c88307`, branch `codex/cad2-surface-band-1327`, owned checkout `/Users/user/.codex/worktrees/cad2-strip-volume-parallel/barocss`. One commit, exactly four frozen CAD package/example paths. FIRST affected build and ONE new genuine source/API/file/cold/owned/public band flow both exit0; no retry/first failure.

Actual `buildExactSurfaceBandTrim`, whole validator, Error/codes and Options/Edge/Report/Result construct a NEW embedded band Face on the SAME complete original SurfaceAsset/Model0. Both actual1253 full bindings retain separate genuine original Plane cuts. Lower/upper World and exact newUV Curves are copied unchanged; two real fixed-U World and UV side Lines close the4Vertex/4Edge/4Use loop and real Model5. Whole UV chart hull/separation, exact X/Z projection and side coefficient residual0 establish this individual disk. Parent cut certificate/spans remain full authority; no oldFace/report cast. Reverse applies complete stored Use order/senses once, never reverses degree4 Curve coefficients.

Eight positive Face states pass: main forward/reverse, nonuniform U, originalV[-2,6], linear4, single with original -0, uniform half weights and actual original18Y-pole edit through existing Wide writer. BOTH edited cuts regenerate from THE SAME complete edited source; siblings/comments/π/CRLF/signbits remain intact. Main lowerPlane z2+x/16 and upperPlane z5+x/16 give exact native gap3/8, upperright15/16, normalY bound80/Gram6400. WideV gap is3, not3/8.

296 actual root observation slots pass: World/pcurve/Surface D1 each254evaluated/42native-C0-refused. Actual UV coordinates and separate native availability are retained; no snap/substitute derivatives. Max observed point gap7.105427357601002e-15mm/relative chain3.6698152595122546e-16. Whole model edge/cut/side residuals remain exactly0, distinct from sampled tolerances. Root qmax5686/bits14/float0.57 genuine refusals/getters0/atomic accepted-byte retention pass. Fresh crossingPlane z5−x/16 meets lower atx24 and genuinely reaches BAND; touching/swapped alsoBAND; separately admitted flatX parents reach EMBEDDING; valid source-whitespace rebuilt parent reaches full-context PAIR. Actual out-of-native-chart source fails earlier1201CROSSING and is recorded as a prior refusal, not a new band guard.

Side UV lines preserve actual parent endpoint bits. Exact fixed-U equality allows original domain -0 and published UV+0 without normalizing either caller record. Whole borrowed/source/coefficient/UV/Use/Face/geometry/proof/native/count/size tampering is rejected by full owned reconstruction. Full Save→coldOpen→sourcecompile/model5/rebuild and emitted public eight runtime/types pass. Actual complete request272273/result354347UTF8 (corresponding UTF16 also fit) are below explicitly frozen NEW2MiB band limit; old Source/Model/parent/lowertrim limits unchanged. 198 outputs/181 sourceinputs/364 emitted JS/d.ts hashes plus successful actual runtime/types preserved.

Evidence `/Users/user/.barocss-ai/v3/evidence-exact-surface-band-trim-cad2` includes exact frozen contract, FIRST checkpoint/logs/exits, source API/metafile, native-handofffourblobs and full output manifest. This is an individual embedded original-Surface band Face. BodySplit/caps/sewn Body topology/manifold/Solid/occupied volume/general trim/Boolean/manufacturing/global binary64/publication remain excluded and every inherited flag unchanged. Sole Integration adopts exact native delta once; exact merge-first notice immediate, later1254/674consumer/screen/file checks separate. Planner handles once-only GPU/Loader qualified availability.1328 Boolean first flow continues independently atd0f84deb; no unrun Boolean pass claimed.

Completion: https://github.com/barocss/barocss/issues/1327#issuecomment-6098735141. Message tools accepted delivery; recipient acknowledgement and local adoption remain separate.


## Exact local adoption — #1327

Integration adopted qualified native `876f38fbb21729453fdb5c440322b16564c88307` once at local develop `7e96b959746a3fee957644fd1b5ccaf79c992c6c`. The 2 new product leaf/demo file blobs exactly match native. Current index/README preserve every earlier family and the exact new native additions. Status: **merged; integration validation pending**. This receipt verifies local Git/source only. Native FIRST build/new source/API/file/cold/owned/public flow remains preserved. Current-root Node22, renderer, screen, Save/Open and recovery remain pending#1254/#674; dependent authors may continue from actual merged code.

Next independent author scope is an actual trimmed-sixFace native mesh packet for the qualified Body family and existing Loader1325. Source/domain/math plans are ready; complete before-code API/records/counters/budgets/one-flow freeze is in progress. No new packet API or native acceptance is claimed. No ownership or publication authority changes.
