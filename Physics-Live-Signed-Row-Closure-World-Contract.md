# Physics live signed-row world: exact contract and retained result

## 실제 월드 NO-GO와 다음 CPU 솔버 — 2026-10-11

**#1384의 실험 구현과 검증 기록을 완료했다. 월드 목표는 NO-GO다.** 기준 `527a4407` → 측정 소스 `13ab386a` → 네이티브 `a7bf69e2d7b6e75b99df7207aa91874ed71e032e`이며, 커밋 9개와 새 파일 98개만 추가했다. [실제 결과](https://github.com/barocss/barocss/issues/1384#issuecomment-6101091737), [Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6101091952). 정확한 통합은 아직 확인하지 않았다. #1179/#660의 엔진 목표는 계속 열린 상태다.

| 장면 | 시도 / 수용 스텝 | 첫 거절 | 필요한 다음 쌍 | 실패 가설 깊이 |
| --- | ---: | --- | --- | ---: |
| ALIGNED | 153 / 152 | 8행 한도 | b6/b7 | 0.028939269254203093 m |
| OFFSET | 177 / 176 | 8행 한도 | b5/b6 | 0.024145229419428982 m |
| YAW | 180 / 179 | 8행 한도 | b5/b6 | 0.03516774816887469 m |

각 실패는 현재 PRE에서 6→7→8행을 계산한 뒤 9번째 행이 필요해진 경우다. 실패 가설은 수용하지 않았다. 이전 몸체·접촉·이벤트·캐시·진단·시간·원시 상태를 모두 유지했다. 소스·반복·실제 컴파일 경로가 같은 최초 실패와 원시/해제 JSON 해시를 재현했다. 총 1530회 시도, 1521회 수용, 4443개 행 문제다. 짧은 제어 입력의 월드 스텝 135회는 별도다. 960/1200스텝은 도달하지 않았으므로 8초 기준·10초 안정성을 통과했다고 표시하지 않는다.

첫 빌드와 엄격한 타입 검사는 통과했다. 첫 소비자는 제어 스크립트 변수 중복으로 로딩 전에 실패했고, 원래 소스와 로그를 보관했다. 변수명과 빌드/소비자 출처 표시만 고쳤으며 물리 모델·입력·행·한도·허용값은 유지했다. 이후 한 번의 물리 검증 흐름은 종료 코드 0으로 완료됐다. 이는 실험 완료이며 물리 GO가 아니다. 전체 690개 소스 해시, 실제 빌드 파일 534개, 검증 자료 67개와 gzip 해제 해시 32개를 Git blob으로 확인했다. 선언·수치·검증·발행을 구분했다.

독립 저장 자료 검사는 18,195개 raw frame, 2,128,815개 Float64 필드, 17,030,520 B에서 불일치가 없었다. 수용된 최종 자세의 최대 raw/normalized 깊이는 `4.909487014736316e-16 m`다. 실패 가설의 2.4~3.5 cm 깊이와 별개다. 단계 운동량 기록의 최대 잔차는 P `1.1226696667094215e-14 kg·m/s`, L `4.1358792165612305e-15 kg·m²/s`다. 소스 그래프는 Physics src39개, 실제 컴파일 그래프는 묶인 Physics dist19개로 구성됐다. 둘의 모듈 수가 같다고 주장하지 않는다. 실제 화면·하중 보정·공개 엔진·성능 동등성·발행 검증은 없다.

실행 뒤 증거 복사 중 디스크 부족이 발생했다. root가 만든 미커밋 부분 복사만 제거하고, 동일 바이트인 중복 파일 12개의 원래 이름을 hard link로 유지했다. 원래 기록·해시와 다른 작업은 유지했다. 논리 증거 크기는 130,156,616 B이며 실제 원본/컴파일 경로를 재실행하지 않았다.

**다음 #1399를 계획 상태로 만들었다.** [전체 쌍 CPU 위치 솔버 계약](Physics-Full-Pair-CPU-Position-Solver-Plan)은 원래 9개 몸체의 최대 36개 현재 PRE 제약을 한 문제에 유지하고 한 번에 보정하는 방향이다. 전체 Gram은 PSD이며 원래 동적 8개 몸체의 랭크 상한은 24다. 활성 기저만 변경하고 모든 제약의 primal/KKT를 확인한다. 한도를 8→9→12로 계속 바꾸는 계획을 선택하지 않았다. 새 알고리즘·오류·계수·작업 한도·참조와 실제 #1384 통합을 고정하기 전에는 구현하지 않는다. Planner에는 새 번호와 제목만 전달했다.

기존 #1179의 힌지 준비는 통합된 #1349를 사용하며 별도로 진행한다. 모터 입력의 수용 보고 각도와 실제 raw 각도, B 몸체의 알고리즘 임펄스, 일·반력 상한 계약을 소스로 정리했다. 새로운 모터·월드 계산은 아직 없다. 물리 KKT 승수를 모터 임펄스로 바꾸거나 화면 검증을 기다리는 것으로 대체하지 않는다.


## 실행 당시 고정 계약

# PHYS-ENGINE-CONTACT-15 — selected before-code contract

2026-10-11. SOURCE-ONLY until the complete actual source/reference/input freeze is committed. No new model, reference, control, type or World execution yet. Issue #1384, base527a4407207e32a801365f1b59c071469948aa19. Only NEW examples/physics-rigid-signed-closure-world/**. Integration alone changes develop. No product push, PR, deployment, npm or release. Root owns selection, complete freezes, execution and receipts; three helpers author disjoint files. Existing public engine goal #1179/#660 stays OPEN.

## 1. Available parents and exact scope

#1344 native2ef09ad2 -> actual one-parent adoption1a4278a8, 90 NEW exact modes/blobs and64 artifacts/15 decoded gzip hashes verified. #1349 native0e296d1e -> adoption527a4407,71 NEW exact modes/blobs and47 artifacts/7 decoded hashes verified. Original #1264/#1279/#1309 physical NO-GO and first compiler/pure-guard failures retained. Parents scoped CLOSED, merged; integration validation pending in674/1254. No numerical campaign replay. Hinge preparation remains separate under1179; no new hinge or discovery Issue.

Adopted signed kernel: <=9 bodies/8 rows/256 masks, boundM[-10,10]m, inverseMass0 or[1e-6,1e6], unit normals1e-12, original EPS1e-12/PIVOT1e-14/objectiveTie1e-24. Use unchanged solveSignedPositionReference and whole validators; no pseudoinverse, regularization, dropped rows, mask warm seed or threshold change. Fresh signed SAT keeps original15-axis order/raw q/length<1e-12 cutoff/strict first minimum; no normalized candidate q or retie. Never import retrospective row-builder/ADDED_PAIRS/old failed POST into live code.

New owned application wrapper admits original world1..9 bodies. Parent applySignedTranslationsOnce remains exactly9-only and unchanged. Own wrapper preserves its same dynamic PRE.position+u addition, static position copy WITHOUT zero addition, q/v/omega and metadata exact. This explicit adapter change does not expand the signed solver's existing1..9 profile.

## 2. Consumers, phases and owned paths

Original fixture ALIGNED -> OFFSET -> YAW, eight1kg cubes half[.25,.25,.25]m plus static floor half[2,.1,2]at[0,-.1,0], material static1/dynamic.7,restitution0, Y-up gravity[0,-9.81,0], dt1/120,1200steps/10s,baseline960. Fixture source bytes are pinned; do not recompute initial input from candidate output or choose a future archived pair. No preliminary historical PRE/World trial. Separate original small controls are explicitly counted, never included as long-world success.

Copy original #1264 world and island source; preserve world admission1..9 persistent dynamic/static boxes/no joints/sensors/CCD/filter/AABB/large/kinematic/zero restitution; original parsing/errors/queries/dispose and actual64 velocity sweeps unchanged. Keep face-compatible warm starts/cold edges and original point normal/tangent/angular arithmetic. Replace ONLY ONE position phase. No old8 sequential position or32 relaxation, extra contact pass, motor or velocity update for a newly added position row.

Actual order: ensureActive -> exact dt/step limit -> parse THIS STEP commands -> copied working bodies -> angular command update -> original motor loop(empty in admitted profile) -> q/linear free integration -> velocity assembly -> warm ->64 sweeps -> ONE bounded closure -> velocity-phase contact/cache result -> original events/outer total movement/result limits -> single accepted-state commit. Commands are per-step input; there is NO persistent command queue. Final queries read accepted final poses. Contacts/point/cache/events describe velocity-assembly geometry and final accumulated impulses, not corrected depth/calibrated force.

Helper A owns reference-world.ts,global-island.ts,world-types.ts. Helper B owns closure-types.ts,rows.ts,apply.ts,live-phase.ts. Helper C owns reference.py,reference-controls.mjs. Root owns entry.mjs,policy-controls.mjs,world-controls.mjs,consumer.mjs,runner.mjs,bundle.mjs,archive.mjs,freeze.mjs,tsconfig.json,README.md,input-contract.json,contracts/pins/evidence. No overlapping writes or helper commits/execution before root full freeze.

## 3. Private API and copied schemas

createCandidateWorld(config,privateOptions={solve?,observeAttempt?}) keeps original public World methods plus original copied warm/global getters. New copied ensureActive getters: getLiveSignedClosureStats(),getLiveSignedClosureAttempt(),getStepLedger(); zero stats/null attempt/null ledger initially. No old getCoupledPositionStats/Attempt or relaxation getter in new adapter. Default physical path uses actual adopted solver/query only. Private solve/observer hooks are not config fields; no query/geometry injection.

runLiveSignedClosurePhase(workingBodies,sortedPairs,options={}) -> {stats,attempt}. Export buildLiveInitialProblem,applyLiveTranslationsOnce,chooseAddedPair,zeroLiveSignedClosureStats, LIVE_ERRORS for explicit pure controls. Mutate only final successful working dynamic positions once, after observer returns. World retains full previous accepted state on any phase/outer error.

CompactSelection={normal:3,boundM,candidateIndex,pointM:3,rawAxisLength,label,feature}; parent full query executes unchanged, compact reporting omits its15 diagnostics only. Independent observer recomputes all axes; no selected answer seeds the reference.

PairObservation={pairKey,aIndex,bIndex,selection:CompactSelection}. RowSource={pairKey,aIndex,bIndex,kind:'initial'|'added',selection:CompactSelection}. Pair keys aId+'\u0000'+bId, original eligible lex order, indices refer to immutable same PRE body order.

Choice={index,problem,rowSources,solution:null|SignedResult,hypBodies:null|Body[],rounding:null|Rounding[],hypSelections:PairObservation[],failurePair:null|string}. Attempt={preBodies,pairs,initialDetections,initialRows,choices,finalBodies:null|Body[],rounding:null|Rounding[],workingApplicationCount:0|1,error:null|ErrorRecord}. initialDetections stores every eligible PRE original detect hit null|{normal,penetration,pointM} with pair key/indices. Every result/attempt/observer/getter is copied. Choice.final/hyp is tentative, not accepted state.

Stats fields: tests,hits,initialRows,rows,choices,hypothesisPairTests,signedPreQueries,enumeratedMasks,singularMasks,infeasibleMasks,activeMask,maxTranslationM,primalViolationM,negativeMultiplierKgM,complementarityKgM2,stationarityKgM,workingApplicationCount. Counts zero initially,activeMask null. tests counts initial detect pairs;hits=initialRows includes touch;rows is final retained set;choices reached solves;hypothesisPairTests all hypothesis scans;signedPreQueries initial hits+added rows; masks/singular/infeasible summed over choices. Last solved mask/translation/certificate fields are separate from summed work. Global positionSweeps1/positionTests=tests/positionHits=hits (INITIAL hits, not added rows). Original velocity pairStats remain36 in9-body scenes.

StepLedger={beforeBodies,freeBodies,velocityBodies,finalBodies,fixedStepSeconds,gravityMps2,actions:Array<[id,parsedAction]>,points:PointLedger[]}. PointLedger={aId,bId,aIndex,bIndex,pairKey,pointId,family,pointM,normal,aPositionM,bPositionM,warm:{normalNs,tangentNs},final:{normalNs,tangentNs}}. Poses are frozen velocity-assembly positions. Warm is actual copied compatible prior or exact zero cold; FINAL accumulators determine net step J=n*final.normalNs+final.tangentNs. Warm+all deltas equals this net; do NOT subtract warm from final as net or infer torque from contacts' meanPointM. No update microhistory/per-update work claim. Ledger commits only with accepted World; unknown observer exceptions abort before application/commit.

## 4. Frozen live law and refusal priority

Validate admitted body bounds and complete ordered eligible pairs first; PRE bodies copied once. Scan each pair with original detect; keep ALL non-null rows including clamped touch. Query fresh signed PRE selection for each hit; native numeric normal equality (===, signed-zero differences reported) and Math.max(0,boundM)===original penetration required. Initial row uses original normal/depth bits with renamed boundM; added uses UNCLAMPED fresh PRE signed selection. Capture all null/hit detections. Initial>8 refuses BEFORE solver, never truncate.

Each choice uses same immutable PRE and current append-only rows, calls whole signed validators/one actual bounded solve. Preserve actual SOLVED or INFEASIBLE result. Validate result before apply. INFEASIBLE refuses. Apply once to fresh PRE copy; inspect ALL eligible hypothetical pairs using fresh signed SAT. Candidate closure boundM<=1e-12m, equality passes. Native selected fields and independent raw/normalized geometry separately checked. Do not cumulatively apply to old hypothesis.

chooseAddedPair inspects the complete hypothesis list: ANY failing protected pair has priority over every unprotected pair -> PROTECTED refusal. Otherwise first lex unprotected failure; if none, phase success. If retained row count8 and another pair is required -> ROW_CAP before another solve/query. Added pair must have fresh PRE boundM<0 and original PRE detect null; contradiction refuses. Existing coefficients/rows never change. Append exactly ONE row; another solve requires that addition. At most9 choices; each<=256 masks. No same-row retry, row removal, new normal, slop or threshold adjustment after failure.

Working receives final chosen dynamic positions once after copied observer. Hold all q/v/omega/material/static bits; report nominal u versus rounded final position versus actual delta. Static zero result does not add zero to static position. Outer accepted-to-working total movement<=10m and original validateResult remain mandatory and can still refuse after successful closure.

## 5. Exact errors and transaction

New closures use PhysicsError code NUMERIC_LIMIT with exact LIVE_ERRORS messages:
INPUT='private live signed closure input is invalid'
PROFILE='private live signed closure profile is unsupported'
ROW_CAP='private live signed closure exceeds eight rows'
GEOMETRY='private live signed closure requires fresh matching box geometry'
INFEASIBLE='private live signed closure constraints are infeasible'
RESULT='private live signed closure result is invalid'
PROTECTED='private live signed closure left a protected pair unresolved'
CONTRADICTION='private live signed closure added pair is not separated at PRE'
CHOICES='private live signed closure exceeds nine choices'

Known SignedPositionReferenceError maps ONLY recognized instance+code+EXACT adopted message: PROFILE_LIMIT/MESSAGES.limit ->PROFILE; INVALID_INPUT with an actual MESSAGES input/empty/ids/mass/endpoints/normal/bound ->INPUT; NUMERIC_LIMIT/MESSAGES.result ->RESULT. Validated INFEASIBLE ->INFEASIBLE. Fresh signed PhysicsError maps only actual exact FEATURE_INPUT_MESSAGE/AXIS_MESSAGE ->GEOMETRY; other exceptions retain exact thrown identity, including Error/object/null. Result validation/copy errors are not silently reclassified. Original config/step/command/query/dispose/phase/witness messages remain verbatim. Pure error record reflection is guarded and cannot replace primary thrown value. An explicitly throwing observer propagates its own exact identity and aborts, including observer called on a failed attempt.

Priority: original ensureActive/dt/limit/command/free bounds -> island assembly/witness/phase -> closure input/pair validation -> complete initial detect/row correspondence -> initial row cap -> whole problem/solver/result/infeasible -> fresh apply/whole hypothesis -> protected failure -> required growth cap -> fresh PRE contradiction -> next choice bound -> observer -> working application -> outer total movement/result -> accepted commit. Known solver malformed result refuses before any translation; no fabricated partial success.

Any failure retains accepted bodies/contacts/events/joints/CCD/pairStats/global/warm/closure stats/attempt/ledger/cache/activePairs/sleepFrames/stepIndex/time. Per-step commands are discarded on failure, not queued; explicit later caller input has original semantics. External failed-attempt copies record reached hypotheses without becoming accepted getter data.

## 6. Independent proof and gates (targets, not measurements)

Reference protocol and literal tables in selected preparation appendices are part of this contract; root-selected schemas here supersede conflicting draft names. op:'choice' verifies actual input problem/row sources against independent PRE geometry, Fraction bounded optimum/certificates, one fresh PRE+u rounding, all raw/normalized hypothesis pairs, protected priority/lex addition. Exact Fraction certificate0 remains distinct from Float64 residuals. Translation/objective/margin/certificate agreement1e-12 with units from parent; SAME AXIS normal/projection/selection agreement1e-12 and Decimal80/120<=1e-25. No unique active-mask or cross-Python strict winner-bit claim. Exact graph pair selections/masks/raw streams must match; no tolerance added for graph parity.

op:'step-ledger' independently checks source decoded phase data/raw13 and actual point endpoints. Fixed physical origin O=[0,0,0]. P and L accounting residual<=1e-7 per phase, unit-specific kg*m/s and kg*m^2/s. Independently predict free linear v and angular omega updates (absolute1e-10), and declared position integration (1e-12m), rather than defining unexplained ΔL as its own correction. Angular transport uses independent orientation-only transport at fixed BEFORE omega plus predicted command transport; free integration orbital artifact uses actual δp cross m*vFREE, separately from position closure δp cross m*vPRE. Cube local physical I is parsed binary1/24; generic copied guard boxes use parsed diagonal inertia and declared raw/normalized orientation tensors, not claimed calibrated loads.

Velocity contact budget sums actual point FINAL accumulators, -J to A/+J to B, including floor as external. Static floor does not become a dynamic mass. Internal dynamic pairs conserve P/L to gate; independent velocity endpoint predictions can expose errors. Position phase holds v/omega/P bits, reports orbital artifact separately. This is force/momentum accounting, not isolated total-L conservation or force calibration.

Energy finite/nonnegative K; report K/U=-sum m*g·p and geometric gravity work sum m*g·δp in J at phases. Contact ΔK is aggregate. Separate friction/normal update work is UNMEASURED without microhistory; no automatic conservation/dissipation guarantee. Position potential/orbital artifacts reported, never hidden by velocity compensation.

Original World observer/gates unchanged: penetration/floor2mm, unit q1e-9, finite/no escape, final2s vertical drift5mm/horizontal1cm/speeds.02/tilt1degree; raw/normalized qualification additional to native1e-12 closure. Old geometry reference precision gate remains its declared original; NEW closure Decimal precision1e-25 separately. Any mismatch/unresolved reference/typed physical refusal stops at first prefix. Native exit0 can record NO-GO, not World GO.

## 7. Literals, freezing, execution and evidence

Pure policy literals use eight chain pair keys over nine bodies, complete sorted hypothesis list and gap values0,1e-12,2e-12,-.1. Test no failure/exact boundary, lex first unprotected, protected before earlier unprotected, cap8 needs ninth, duplicate/order/invalid input, no coefficient replacement/retry. These are POLICY guards, not physical scenes.

Genuine initial cap: nine parsed .25-half boxes at identical [0,0,0], eight dynamic1kg and one static, zero v/w/unit q. Complete36 non-null detects ->ROW_CAP before any solve. Generalized application pure cases1/2/9 bodies,static negative-zero position,0 rows, translations bounded/copies/metadata; parent signed literals0/1/8/9row/nonunit/mass/bounds/infeasible/result tamper/unknown identity remain guards. New World controls retain original constructor/config/step/command/query/copy/dispose/face warm/cold edge cases. STACK2 accepted step enables nonzero counters/cache then mapped solver/input/profile/infeasible/result and observer/Error/object/null refusals, complete snapshots preserved. Separate original combined-final-movement config dt1/30/dynamic[0,0,0]v[300,0,0]/wall[9.75,0,0],.25halves,gravity0: successful closure followed by original >10m accepted-to-final refusal, prior retained. Fault paths labelled guards, default physical worlds never injected.

Before first build/type/control/reference/World: complete actual source/input/error/reference graph and measured Git commit, all provider/native hashes verified; publish frozen source metadata. One original affected CAD/Physics build, strict private TS (MJS allowJs/checkJsfalse transparent), actual OWN emitted files/command/source hashes frozen BEFORE consumer. Three graphs source/source-repeat/genuine original compiled helpers; new private source remains source, no public compiled-engine claim. First compile/protocol/comparator failure retained; only proven non-math repairs allowed with new freeze, no physical tuning or successful campaign replay.

ONE ordered consumer ALIGNED/OFFSET/YAW up to1200steps each; source records first reached failure prefix per scene, repeat/compiled run only same prefix. Only all3 scenes1200 and refs/controls/parity yields privateLiveSignedClosureWorldBaseGO. No optional refinement/Chrome/new scenario or widening follows. A valid physical refusal or quality discrepancy is native NO-GO; unknown/harness/reference unresolved is EXECUTION_FAILURE. Retain exact attempted and accepted raw bytes plus error and prior state.

Stream each reached step record (attempt choices/compact selections/problem/solution/all phase bodies/cache/stats/independent responses) into gzip JSONL; store full raw13 phase/hyp frames, failures and controls. Never store all15 diagnostics for every36pair every1200step; independent recomputes them. Bound proof<300MB, no loss of first prefix/all reached rows/phase fields. Raw13=position3,velocity3,q4,omega3 binary64LE104B/body,936B nine-body frame; JSON zero loss is restored/checked against raw. Signed-zero counts/masks/copies/static/parity explicit. Do not claim disk budget itself is measured performance.

## 8. Root-selected exact protocol and final control clarifications

Only this section and main root table determine executable schemas; preparation files are source-backed references. op:'choice' request exact keys: op,scene,stepIndex,choiceIndex,config,preBodies,preRawHex,problem,rowSelections,hypBodies,hypRawHex,result,previousChoiceRows. rowSelections is Choice.rowSources (kind plus indices/pairKey/compactselection), not a second rowSourceKind field. previousChoiceRows is empty at0, otherwise exact priorproblem.rows; comparison verifies unchanged prefix+oneappend. INFEASIBLE hyp fields null. Reference derives fresh PRE allpairs without outputseeding; input rawhex104*bodycount, JSON/restorednumeric equality with Object.is from decodedbytes for q/v/w/static. Reply keys ok,resolved,executionFailure,status,metrics,reference,violations; reference exactLinear/prePairs/hypPairs/rowChecks/growthCheck; metrics explicit units/precision/rounding/heldbits. Exact internal protocol errors: code REFERENCE_INPUT/message 'live signed world reference request is invalid'; invalid JSON code REFERENCE_JSON/message 'live signed world reference line must be valid JSON'. Unrecognized operation and malformed field/raw/pair/ledger are REFERENCE_INPUT, never numeric null substitution.

op:'step-ledger' request exact op,scene,stepIndex,outcome,ledger,raw. outcome='accepted' or 'attempted-final'; complete4frames only. raw={before,free,velocity,final}, eachmatchingfullrawhex. Partial neverreached frames archived as partialattempt, not supplied tocompleteobserver. Reply ok,resolved,executionFailure,metrics,reference,violations. Metrics/physicalbudgets per reference appendix, plus explicit freeVelocityDifferenceMps/freeOmegaDifferenceRadps/freePositionDifferenceM. Raw/normalized I/geometry conventions bothreported, no calibratedphysicaloperatorclaim. Parentgeometry functions/references unchanged; ownprotocolwrap supports1..9 andexactSCALARtranscendentalstatus where used.

Exact additional late-bound-after-accepted literal: dt1/30,gravity0,persistentboxes; dynamic id'a',half[.25,.25,.25],p[0,.25,0],v0,mass1,restitution0; static id'wall',samehalf,p[9.75,.25,0]; static id'z-floor',half[2,.1,2],p[0,-.1,0]. Originalmaterialdefaults. First EMPTY step accepted with floorpointcache entries and nonzero cursor/64sweep counters. Second command {kind:'impulse',bodyId:'a',impulseNs:[300,0,0]} reaches free x10 and positive wall separation correction, then original wholemovement>10m refuses RESULT. Retain all prioracceptedbytes/cache/diagnostics/ledger/cursor. This literal is separate from original state0 combinedbound control; do not alter it after trial. A row/geometry/certificate failure earlier is retained firstfailure and does not count as proving latebound reached.

Independent literal protocol controls are the data-only control list in the reference appendix; malformedrequest has stable REFERENCE_INPUT, knownbudgetspoofs produce resolved violations rather than exceptions. Do not call protocol source imports before fullactualsourcefreeze. ROOT Storage budget300MiB totalreachedserializedproof: explicit EXECUTION_FAILURE 'live signed world evidence budget exceeded' beforeanotherrecord; close streams/save lastprefix+failure/currentaccepted state. It is not physical GO or a numeric-law retry. Scope no elapsedtime/performance threshold or browser/refinement run.

## 9. Source-only evidence bridge correction BEFORE any execution

The copied world source exposes a concrete gap: accepted-only getStepLedger cannot archive free bodies/actual point impulses when closure or outer validation refuses. Root selects ONE extra PRIVATE world option observeStepAttempt, no config/public package or physics law change. This section supersedes the two-world-hook list above; phase options remain solve/observeAttempt only. No model/reference/control/build/type/trial has run; this is a pre-execution ABI completion, not failure tuning.

StepAttempt={stage:'free-ready'|'velocity-ready'|'closure-ready',ledger:PartialStepLedger}. Partial ledger has same8 fields as StepLedger; beforeBodies/freeBodies always actual reached copies; velocityBodies,finalBodies,points nullable only when unreached. 'free-ready' emits after complete free integration before island construction, with velocity/final/points null. 'velocity-ready' emits after warm+64sweeps before closure with actual velocityBodies/pointledger and final null. 'closure-ready' emits after successful closure before outer checks with complete4frames and pointledger. NEVER fabricate a complete ledger from previousaccepted or hypothetical bodies. Root calls complete independent ledger only at closure-ready/accepted; partial failure still archives actual reached phase data.

Callback receives copied arrays/actions/points only. An observer Error/object/null propagates same identity and aborts before internal commit. Default undefined hook performs no extra numerical law; no observation input influences rows/physics. Accepted getStepLedger retains old complete data on every failure. Pure closure Attempt/options schema unchanged.

Policy chooseAddedPair can verify dense/order/duplicate and protected-row coverage from its two inputs. Full eligible list is verified by phase against Body pairs; a standalone missing observation guard means a protected row observation is missing. Do not invent an unobservable complete-body check inside the two-argument helper.

Transient hypothesis overlap is a metric and expected growth/refusal signal. opchoice does NOT universally reject an unprotected overlap when more rows will be added. Reference returns growthCheck.expectedAction null|'append'|'protected-refusal'|'row-cap-refusal' and pairKey. Root gates nonpenetration BOTH raw/normalized1e-12 ONLY for final phase-success (attempt.error null); per-choice linear/correspondence/heldbits/rounding/precision checks still apply. Growing choice prefix/actual next row and protected/cap priority match independent expected action. No new request field, future selection or oracle answer enters candidate.

Source-only report clarity: buildLiveInitialProblem(bodies,pairs) returns detached data; its INTERNAL third capture argument accumulates the failed initial detection receipt, so that 3-argument use is not labelled pure. After storage refusal an emergency file, limited to the current step/copies/rawhex/failure (not prior campaign replay), is written outside the normal300MiB record allowance; reserve2MiB for this last-prefix receipt. This storage-only reporting exception does not change physical/input/cap/gates. Independent growth is checked between reached choices against prior reference expectedAction/pairKey and the actual newly appended row, and final protected/cap disposition, not only coefficient-prefix length. Exact actual certificate strings use original Fraction residuals, not Float64 round-trip rationals.

A reached SOLVED result may be followed by application/body-bound refusal before any hypothesis exists. The reference accepts BOTH hypBodies/hypRawHex null with SOLVED as explicit unreached-hypothesis stage, verifies PRE/row correspondence and actual Fraction certificate, and reports stageReached=false/null hyp metrics/no growth/nonpenetration claim. This is distinct from INFEASIBLE and from a phase-success final hypothesis. Every actually reached valid row problem remains independently checked; partial data never becomes a fabricated complete frame.

Before-trial storage split: normal MAIN trace ceiling280MiB; bounded guards/graphs/summary/receipts/freezes/bundles/source-contract metadata reserve20MiB within300MiB normal proof. Gzipped guards/summary writes refuse before fixedJSON exceeds20MiB; root native manifest independently sums all fixed artifacts (including graphs/emitted/logs/bundles) before handoff. Emergency last-prefix reserve2MiB is separate. Report actual main/fixed byte counts and final manifest totals distinctly, not main-only bytes as whole proof. This is storage reporting, not a change to1200step/model/numerical/cap law. Publisher/runner require actual nonempty unique emitted paths for both CAD and Physics, exact file bytes/hash/path coverage, Node/source/currentHEAD and successful build/type receipt hashes. Ledger SHA is retained in final summary; no regenerated fake dist ledger before oracle.

## Preserved first native load failure and compiler-only repair

First native consumer at93a5a9f8 exits1 during module parse: policy-controls local `p` declared twice, SyntaxError, stderr1143B SHAfc47e95974fd336767c0048ad5b4aea0387c281a49145c1bab8eb3975e4051bc; stdout0. No runner body/bundle/reference/control/solver/World call occurred. Initial source/contract/policy/runner/emitted metadata and exact log/receipt remain. Rename only final unknown-getter problem/result local identifiers; no arithmetic/input/row/cap/gate change. Do not claim first attempt passed.

Publisher/runner now label actualBuildHead (original successful build/type head) separately from currentConsumerHead (fresh frozen repaired consumer). Both are exact, never retagged. Public build/types are not rerun for private harness identifier/publisher-schema repair. Actual534 emitted bytes and original build/type receipts remain; current source and emitted metadata are verified/frozen BEFORE continuation. Initial source-before-build order remains in historical freeze; new freeze records previous syntax-only attempted load and physical/model/referenceCalls0 honestly.
