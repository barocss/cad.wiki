# Frozen #1319 native scope: exact World XYZ membership of translated Surface strip regions

Selected independent child of #535/#503. Actual clean immutable parent `4c7b0db85ebe43e745b49b6dc5791191d4194225` in `/Users/user/.codex/worktrees/cad2-strip-volume-parallel/barocss`; new branch `codex/cad2-strip-world-points`. Parent #1287 is native qualified and adopted at67d0abb7. #1301 is independently native qualified at51821d21, adoption pending, and not a dependency. All-state duplicate audit found no equivalent. This file freezes the following full contract before any product code. Primary owns barrel/README and FIRST clean commit/build/new flow; cad_strip_volume owns ONLY new runtime leaf; cad_trim_math owns ONLY new demo; cad_next_scope owns independent source-only #1316 planning. All workers share ownership constraints and do not execute or overwrite others.

## Selected scope

This is the frozen before-code contract for one missing child of #535/#503. Native parent and owned checkout are pinned above. All-state Issue and local source audit found no duplicate. #1105 admits occupied integer cells, #1190 a restricted plate-hole Solid, and #1215 dimensionless UV trim points with possible bounded-subdivision uncertainty. None accepts World XYZ points in the exact source-defined translated strip region of #1287.

The sole required geometry parent is the complete qualified #1287 `TranslatedSurfaceStripVolumeResult`. #1301 Body topology is not a dependency. A later caller can pass a qualified Body's unchanged `.volume`. Preserve all 129 requirements and eight stages. This query does not certify native Body topology, BRep boundary identities, Solid, operand Boolean, collision, arbitrary curved geometry, global evaluator error, manufacturing tolerance, exchange, consumer readiness, publication or commercial parity.

Four owned product paths after freeze: new `packages/barocss-cad/src/translated-surface-strip-world-points.ts`; additive `src/index.ts` and `README.md`; new `examples/cad-nurbs/translated-surface-strip-world-points-demo.mjs`. Existing #1287, section, binding, wall, cap, math, compiler, source-edit and rational providers remain unchanged. Primary owns the clean commit and the first affected build plus one actual new flow. Helpers do not execute APIs, syntax checks, builds, demos, commits or remote writes before the primary gate. Workers are not alone and must not revert another worker's edits. No shared root, lock, dependencies, other lane, external kernel, product push, PR, release, new permanent Work, model, schedule or extra-agent changes.

## Public API and request admission

Runtime names:

- `classifyTranslatedSurfaceStripWorldPoints(volume, queries, options)`
- `validateTranslatedSurfaceStripWorldPointClassification(result)`
- `TranslatedSurfaceStripWorldPointError`
- `TranslatedSurfaceStripWorldPointDiagnosticCode`

Exported types: `TranslatedSurfaceStripWorldPointQuery`, `TranslatedSurfaceStripWorldPointOptions`, `TranslatedSurfaceStripWorldPointReport`, `TranslatedSurfaceStripWorldPointResult`. These are the eight public runtime/type names. Internal proof and classification types appear in the result declaration but need no separate barrel exports.

Codes exactly INPUT/IDENTITY/BUDGET/PARENT/SUPPORT/REPRESENTABILITY/BINDING/OWNED. Errors have messages at most 1024 characters and retain actual causes. The unchanged request-local `SectionRationalContext` routes BUDGET and REPRESENTABILITY without approximate fallback.

Each Query has exactly `{queryId, pointMM}`. `pointMM` is a dense three-number tuple of finite represented binary64 XYZ in authored mm. Preserve every original input bit, including negative zero. Options have exactly `{evaluationId, maximumQueries:16}`. Admit 1..16 Queries and the fixed maximumQueries16 before any parent work. ASCII IDs have 1..48 characters and match `[A-Za-z_][A-Za-z0-9_-]*`. Query IDs and evaluation ID are mutually distinct and differ from all complete parent/source/model/child identities, not only visible selected Surface IDs. No result prefix or generated geometric ID is needed.

Read descriptors before values. Own snapshots admit finite numbers, null, booleans, bounded strings, dense arrays and plain own records only. Limits: 1048576 copied value occurrences; depth64; arrays8192; record fields64; key characters128; each source/string262144. Refuse getters, sparse arrays, cycles, hidden fields, symbols and foreign prototypes without invoking getters. Copy each repeated occurrence independently.

Complete request and result native JSON, including its final newline and negative-zero spelling, must each fit 1048576 UTF16 units AND 1048576 UTF8 bytes. This new query does not inherit #1301's 2 MiB limit. Measure both complete files. Retain the entire volume parent and all nested original sources, models, unrelated siblings, World Curves, old/new UV Curves, proofs, observations, counters and false Body flags. Do not strip or rename parent data to pass a file limit.

Validate the complete volume once through the actual #1287 owned validator. Require its unchanged source-defined region certificate and actual projected Surface family. Root work makes no new native D0, D1, Curve, Surface, compiler, source-edit, root-refinement or floating conversion calls. Parent internal work is retained and excluded from root direct counts.

## Exact source-defined membership

The classified set is the exact geometry definition retained by #1287:

`B(u,v,w)=S_lower(u,v)+[0,h*w,0]`,

where original native U covers the complete original domain, native V lies from Vmin through the actual stored new UV roof `Vcut(u)`, and w lies in [0,1]. Globally uniform positive Surface weights cancel. X depends only on U and has strictly positive derivative Bernstein coefficients per original span. Z depends only on V and has a positive exact affine derivative. Every upper original Cartesian pole is exactly lower+[0,h,0], with h>0. Y can be warped arbitrarily within this admitted degree1..2 family. This is region membership, not a fabricated Body flag or native topology cast.

Recompute the required predicates from actual stored source coefficients and compare them with inherited exact authority. Recompute original X endpoint ranges, per-span X coefficients and positive normalized/local-native derivatives, global z0/z1/Zv, uniform weights, native domains, positive h and original translation residuals. Recompute the common original affine Plane origin/directions/raw normal/d from its actual stored corners and verify complete inherited Plane context, rawNY=0 and rawNZ>0. The current parent has this exact plane orientation.

For each original span, independently prove

`NX*X(t)+NZ*(z0+Zv*(Vcut(t)-Vmin))+d=0`

as an exact Bernstein coefficient identity after degree elevation to at most2. Retain zero residuals and actual original/stored roof pole indices. Thus the exact raw Plane signed function tests the actual stored roof, not a replacement ideal roof.

For a represented point Q=[qx,qy,qz], evaluate all three preliminary constraints exactly:

- global minimum X <= qx <= global maximum X;
- qz >= z0;
- `PlaneF=NX*qx+NZ*qz+d <= 0`.

If any fails, return outside with the failed constraints and no guessed U root or Y comparison. An equality in another preliminary constraint does not override an outside result. Otherwise, compute `beta=(qz-z0)/(z1-z0)` and `nativeV=Vmin+beta*(Vmax-Vmin)` as exact fractions. No binary64 conversion or native evaluator input is created. The plane-roof proof and parent strict roof admission imply the complete native V range.

Select the original span by exact physical X endpoint order. At an internal physical X join, select the lower-index span. Continuity and exact original shared endpoint bits must agree. An internal U join is not an occupied-region boundary. Only the complete original U minimum and maximum are U boundary roles.

Let t be the selected span's normalized parameter in [0,1]. From actual Cartesian coefficients, form exact power polynomials `X(t)=A*t*t+B*t+C` and `Y(t,beta)=a*t*t+b*t+c`. A degree1 polynomial has its quadratic coefficient exactly zero; a degree2 Surface may also have linear X. The native parameter relation is `u=spanUmin+t*spanLength`. This relation is provenance only unless the exact t is rational. No rounded U is returned.

If A=0, strict X monotonicity gives B>0. Compute the exact rational root `t=(qx-C)/B`, require t in [0,1], and evaluate Y with exact arithmetic. This branch must handle quadratic Y even when X is linear.

If A!=0, X is strictly increasing only on [0,1]; A can be negative. Retain the unique-root selector `F(t)=A*t*t+B*t+C-qx=0`, its closed unit interval, exact endpoint X values and positive derivative evidence. No square root, isolating subdivision, approximate root, native U conversion or uncertainty result is needed.

For lower comparison G(t)=Y(t,beta)-qy, set `lambda=a/A`, `L=b-lambda*B`, and `K=c-qy-lambda*(C-qx)`. Retain the exact identity `G=lambda*F+(L*t+K)` with zero coefficient residuals. At the selected root, G=L*t+K. The upper comparison is G+h, with the same lambda/L and K+h. Both comparisons are required.

- If L=0, use the exact sign of K (or K+h). A constant zero remainder is an exact boundary even if t is irrational.
- If L!=0, set r=-K/L. For r<0, t-r>0. For r>1, t-r<0. Use endpoint ordering directly in these cases; do not evaluate X(r) outside the interval where monotonicity is proved.
- For r in [0,1], `sign(t-r)=sign(qx-X(r))`. This is the opposite sign of X(r)-qx. Multiply by sign(L) to get the sign of G. Exact equality at r=0 or1 remains valid. This rule does not depend on sign(A).

Inside the closed region requires all preliminary constraints and `G<=0` and `G+h>=0`. If either Y inequality fails, return outside. Otherwise, return boundary if at least one material constraint is equal, and inside if all are strict. Boundary roles exactly `u-min`, `u-max`, `v-min`, `roof`, `lower`, `upper`. Outside classifications have an empty boundary-role list. Internal span joins alone remain inside. Do not fabricate absent base/end Face IDs or Body IDs; the complete region parent retains available source and partial-Face identities separately.

## Complete result and proof schemas

Result has exactly six fields: `volume/queries/options/classifications/proof/report`.

Each classification has exactly `{queryId,status,boundaryRoles,outsideConstraints}`. status is inside/outside/boundary; boundaryRoles uses the six named region sides; outsideConstraints uses x-below/x-above/z-below/roof-above/lower-y/upper-y. Preserve deterministic role/constraint order as listed. There is no uncertain status.

Proof has exactly `{source,queries}`. `source` binds all actual original lower/upper/Plane source IDs, Surface IDs, volume evaluation ID, stored roof IDs, unchanged region certificate, native domains, exact global X endpoints/z0/z1/Zv/h/weight, recomputed translation differences/residuals and per-span roof-Plane zero identities. Recompute from actual stored values; do not trust a report scalar alone.

Each query proof has exactly these fields:

- queryId and pointExact (three reduced fractions);
- preliminary: exact global X bounds, z0, raw PlaneF and the three exact relations;
- spanSelection or null: index/domain/originalPoleIndices/newUVPoleIndices/position and internalJoin boolean;
- beta and nativeV, each a fraction or null;
- coefficients or null: actual X Bernstein coefficients, actual lower/upper V-row Y Bernstein coefficients, fixed-V Y Bernstein coefficients, positive X derivatives, and power records `{a,b,c}` for X/Y;
- root or null: method linear-rational/quadratic-unique-monotone, F power record, tExact fraction or null, nativeUExact fraction or null, unit interval and source span relation. Exact endpoint t may be retained when known without root approximation;
- lower and upper sign witnesses or null;
- classification, matching the public classification exactly.

A sign witness has exactly `{method,offsetY,lambda,L,K,reconstructionResiduals,r,rPosition,xAtR,xDifference,rootDifferenceSign,LSign,resultSign,evaluatedY}`. Methods exactly rational-root/constant-remainder/threshold-below/threshold-above/threshold-in-interval. All coefficients and scalar values are reduced fractions or null; the three signs are -1/0/1 or null where not used. reconstructionResiduals contains three exact zeros for quadratic remainder paths. rPosition is below-zero/at-zero/interior/at-one/above-one or null. xAtR and xDifference=qx-X(r) are populated only for the in-interval threshold branch. evaluatedY is exact on the rational-root branch, otherwise null. Avoid synthetic fraction values for fields not evaluated.

Report schema `barocss-translated-surface-strip-world-points`, version0. It retains evaluationId, parentEvaluationId, actual lower/upper/Plane source/Surface IDs, roof IDs, queryCount, spanCount, counts{inside,outside,boundary}, boundaryRoleCounts, per-span query counts, method counts, source frame authored-xyz-no-axis-conversion, lengthUnit mm, exact region authority, rationalCounts and full request/result file sizes. Size metadata must match actual nativeJSON+newline; if the result contains its own size, settle it with a bounded exact fixed point before the final snapshot.

Direct root counts: volumeValidationCount1, preliminaryQueryCount actual query count, spanSelectionCount actual non-preliminary-outside count, lower/upper sign comparison counts for each selected query, and all CurveD0/D1/SurfaceD0/D1/sourceCompilation/nativeRoot/refinement/floatConversion counts0. Counts describe direct root work; full parent internal work remains preserved and excluded.

Numeric policy: exact represented XYZ; exact stored Cartesian coefficients; strict monotone X selector; exact rational polynomial remainder and threshold order; lower span at internal joins; outside priority; boundary only complete region sides; no tolerance, native D0 equality authority, square-root approximation, ray, projection, snap or iterative refinement. Root float conversions must be0 in the unchanged q counters.

Quality exactRegionMembershipCertified/sourceDefinedRegionAuthority/originalBitsPreserved/parentProofUnchanged true. nativeBodyTopologyCertified/BRepBoundaryMappingCertified/solid/generalCurvedSolidCertified/globalBinary64EvaluationErrorCertified/manufacturingToleranceCertified/rendererPickingCertified/booleanCertified false. Ownership independent-copied-cpu-data-gc. All ancestor flags remain unchanged.

Limits: maximumQueries16, originalUDegree2, originalSpans4, rootPolynomialDegree2, YPolynomialDegree2, per-query sign comparisons2, total sign comparisons32; rational operations200000/GCDsteps200000/integerbits8192/fractioncharacters5000; own limits above; fileUTF16/fileUTF8 each1048576; finalFloatConversions0; native calls0 beyond parent. Finite extreme points or divisions by a tiny nonzero quadratic coefficient can exhaust the exact budget. Refuse the whole batch atomically; do not guess, round, clamp or silently omit a query.

The owned validator snapshots all six fields, rebuilds complete parent validation/source proofs/all query predicates/branch witnesses/counts/sizes and compares every field with Object.is, then returns a copied report. Input/result/file preservation is atomic on every refusal. Caller data and accepted files are never mutated.

## One new primary source/API/file/public gate

After primary confirms a clean exact commit, bundled Node24.19.0 and REPO_DEPS_ROOT Integration:

`pnpm --filter @barocss/cad build:library`

`node examples/cad-nurbs/translated-surface-strip-world-points-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-translated-strip-world-points-cad2/demo-output`

Pin parent/head, commands, stdout/stderr/exits, runtime, emitted JS+d.ts hashes, source-api.inputs and source-api.metafile. Preserve the first failure and all partial files. Retry the same flow only after a concrete repair, a new clean commit and a distinct output directory. No old producer replay, broad suites, readers, packed/archive/gallery, Node matrix, full repository, Review, current-root consumer or integrated replay gate.

Build fresh original sources -> sections -> exact bindings -> walls/cap -> volume inside this one new flow. Do not load a saved volume and patch its IDs or reports. Parent body/base/end constructors are unnecessary. Cold compile all original and retained parent World Models and preserve unrelated sibling declarations and negative-zero bits. Save complete request, result and exact proof; all files must meet the1MiB cap. Verify source mode, full owned reconstruction, actual compiled public entry, all eight names, and no public private alternate constructor.

Use independent fraction predicates and polynomial identities, not the implementation's helper, for expected classifications and proof checks. Fixtures include original warped four spans, nonuniform U, native V[-2,6], linear Y, one-span originalUstart negative zero, uniform half weights and real upper-source Y edit h4->5. The 18-pole edit must use the existing wide source-edit API, not the narrow16 edit API. The main source has X=10u, Z=8v and Y=2u²+v*(1+u²), roof Z=2+x/16, h4. Cover each six actual region sides, edges/corners, interior, exterior, exact internal joins, parent source/model bits, strict roof and Y translations. No body boundary tag for an interior U join.

Genuine algebraic fixtures must pass all unchanged parent APIs first. A suitable proposed single quadratic source has X Bernstein controls[0,3,12], Z rows[0,8], native U/V[0,1], Plane z=2+x/16, h4 and unit weights. Thus X(t)=6t²+6t, with normalized derivative controls[6,18]. Its degree4 stored X elevation[0,1.5,4,7.5,12] is binary-exact; roof/PlaneUV controls are dyadic. With both V-row Y controls[0,0,3], Y=3t². At represented qx6, the root is irrational, but represented points[6,1,1] and[6,1.25,1] classify exactly by a negative-L threshold. Alternative Y controls[0,1,2] exercise positive L. Y=X/2 controls[0,1.5,6] exercise constant L0; represented points[6,3,1] and[6,7,1] are exact lower/upper boundaries despite the irrational U root. These sources have exact volume114mm3, since physical X0..12 and h4 integrate roof2+x/16. A concave monotone X control set[0,9,12] gives A=-6/B18 and derivative[18,6], exercising negative A. Avoid naive X[0,2,8], whose degree4 stored middle coefficient8/3 can fail the exact parent binding. Report an actual prior-provider refusal honestly; do not fabricate an accepted DTO. No sqrt value is needed in any runtime oracle.

Within batches of at most16, cover linear X with quadratic Y, A positive and negative, L positive/negative/zero, threshold r below0/at0/inside/at1/above1, exact equality, global endpoint selection, internal joins, zero/subnormal/large represented coordinates as admitted, and source edit changes to membership. Do not claim an extreme budget witness unless a genuine valid parent/query reaches it. Distinct query names are required across a batch.

Atomic negatives: fixed budgets, invalid/duplicate/colliding IDs, malformed full parent, getters0, sparse/cyclic/hidden/symbol/foreign own data, actual source/DTO negative-zero mismatch, full-parent tamper, exact query bits, classification/boundary/outside reason, selected span/polynomial/remainder/threshold/sign/plane residuals, report/counter/file size/false Body claim and accepted-result retention. Every mutation must change the actual value before asserting an owned refusal. Do not use constant replacement1 or4 when the actual value may already equal it. A genuine source-only context change must rebuild real parents, not masquerade as invalid geometry.

Native implementation, serial Integration adoption, current-root/consumer acceptance and publication remain separate. The source-defined exact membership result is independently useful before #1301 Body acceptance. No release or membership-as-Boolean completion claim follows.


## Native completion receipt — #1319

Native completion: clean `4c7b0db85ebe43e745b49b6dc5791191d4194225 → bed16bc6cd124700756a3aee7621218c50aff1e0`, branch `codex/cad2-strip-world-points`, owned checkout `/Users/user/.codex/worktrees/cad2-strip-volume-parallel/barocss`. One commit, exactly four frozen CAD package/example paths. FIRST affected library build and ONE fresh source/API/file/cold/owned/public WorldPoints flow both exit0. No retry/first failure occurred.

Actual runtime: `classifyTranslatedSurfaceStripWorldPoints`, `validateTranslatedSurfaceStripWorldPointClassification`, Error/codes and four exported types. Full qualified1287 volume/source/model/sibling/old-new UV/proof/observations/false Body flags are retained. Source-defined region semantics are unchanged; no borrowed1301 Body/BRep flags. Queries are exact represented XYZ in mm, maximum16 per batch. The result reports inside/outside/boundary with six whole-region side roles and outside priority. Internal joins are not boundary.

Thirteen genuine fresh source producers and16 query batches pass141 queries: {'inside': 37, 'outside': 28, 'boundary': 76}. Original seven families include nonuniform U, originalV[-2,6], one span with -0, half weights and actual18-pole Wide SourceY edit h4→5. The actual point[10,6.75,1] changes outside→inside after that edit. Five new quadratic-source profiles pass all unchanged providers first with exact volume114mm3; a genuine two-span join profile gives264mm3. Algebraic X-positive/X-negative/linear-X-quadratic-Y, Lpositive/Lnegative/Lzero, thresholds below/in/above unit interval, endpoints, exact irrational-root boundary, adjacent represented join points, subnormal and -0 are reached. No fabricated accepted parent or prior producer refusal.

An independent exact discriminant/surd sign oracle uses no square root. Recomputed source/Plane-roof identities, all root/remainder/sign witnesses, exact classification/counters/ownership/file sizes and cold Models are checked. Method counts: {'rational-root': 170, 'constant-remainder': 14, 'threshold-below': 18, 'threshold-above': 21, 'threshold-in-interval': 41}. New root native/source/refinement/float calls0; parent validation once with inherited internal work retained/excluded.64 genuine refusals pass, including44 non-noop owned tamper guards; getters0 and atomic accepted-byte retention. Maximum root exact operations22028/bits2160.

Full complete request/result JSON+newline/-0 meet the frozen1MiB UTF16 AND UTF8 limit: largest request690823, result748374. 380 output files, 175 source inputs and352 emitted JS/d.ts hashes are pinned; successful actual runtime/types are preserved in native-emitted.initial. Source API input/metafile and actual compiled eight public names/cold rebuild pass. Full evidence `/Users/user/.barocss-ai/v3/evidence-translated-strip-world-points-cad2` contains contract, checkpoint.initial, logs/exits, native-handoff with four blob IDs and output manifest.

This is exact WorldXYZ membership of the named source-defined translated strip region. Native Body topology/BRep boundary mapping, arbitrary curvedSolid, renderer picking, Boolean/collision/manufacturing/global native evaluator error and publication remain excluded. Integration is the sole serial adopter; adopt exact delta once and notify merge immediately. Current-root screen/file/recovery remain deferred#1254/#674. Planner sends qualified GPU/Loader availability once. Existing1316 source-Loft leaf/demo implementation continues concurrently in a separate checkout; no deferred integrated check gates author work.

Completion: https://github.com/barocss/barocss/issues/1319#issuecomment-6098074374 . Integration and Planner message tools accepted; read/ack and exact merge are separate.


## Exact local adoption — #1319

Integration adopted native `4c7b0db85ebe43e745b49b6dc5791191d4194225 → bed16bc6cd124700756a3aee7621218c50aff1e0` once at local develop `ed8c545b76480aff2c7b37a594856cea576f64a9`. New leaf/demo blobs exactly match native. Current index/README preserve base/end/Body1301 groups and the exact native1319 additions. Status: **merged; integration validation pending**. This receipt checks local Git/source only; the native first build/new source flow is preserved. Current-root Node22/renderer/screen/file/recovery remain pending#1254/#674. Complete1287 parent false Body/BRep flags remain unchanged.

Existing1316 runtime is written and stopped; its dedicated demo is still being completed and first gate remains unrun. Common-map interval Boolean is a source/math proposal only; no Boolean Issue, code or native pass yet.
