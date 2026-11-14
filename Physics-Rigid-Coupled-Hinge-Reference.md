# PHYS-ENGINE-JOINT-02: Qualify a coupled hinge limit and anchor reference

## 정확한 로컬 통합 확인 — 2026-10-11

#1298, #1308, #1309는 정확한 통합 파일과 원래 증거를 확인한 뒤 범위 이슈를 마감했다. 통합 화면·저장·열기·복구는 #674/#1254에서 **merged; integration validation pending**이다. 새 수치 실행이나 브라우저 검증은 하지 않았다. #1179/#660의 전체 엔진 목표는 계속 열려 있다.

| 이슈 | 실제 통합 커밋 | 원래 파일 확인 | 보존한 결과 |
|---|---|---:|---|
| #1298 | `b69ea25d574f7af638b0456f01409fb94014eddd` | 새 파일 57개, mode/blob 일치 | 제한된 선택 면 캡슐 월드 GO |
| #1308 | `d6b552f98f4a509611ffce42a65080db063fdda0` | 새 파일 58개, mode/blob 일치 | 보관된 쌍 진단 GO |
| #1309 | `0836f3e78fcc98021b6204ba3d16cbae3f309213` | 새 파일 59개, mode/blob 일치 | 자세만 보정한 모델의 각운동량 NO-GO |

[1298 작성자 확인](https://github.com/barocss/barocss/issues/1298#issuecomment-6099168927), [1308 작성자 확인](https://github.com/barocss/barocss/issues/1308#issuecomment-6099169311), [1309 작성자 확인](https://github.com/barocss/barocss/issues/1309#issuecomment-6099168589). 각 원래 작업 공간은 같은 네이티브 HEAD이며 깨끗하다. 증거 manifest와 포함된 33/38/40개 파일 해시도 일치한다. 코드 통합은 물리 실패를 통과로 바꾸지 않는다. 외부 #1279 기록은 여전히 명시된 의존성이다.

다음 #1344·#1349의 부모 코드는 준비됐다. 현재 화면 검증을 기다릴 필요는 없다. 새 API·오류·모델·입력·독립 참조·수치 기준을 고정한 뒤 구현한다. #1349는 격리된 작업 공간 `codex/physics-hinge-velocity-1349`, 기준 `d6b552f9`에서 준비 중이다. 보조 에이전트 3개가 모델·독립 참조·검증 흐름을 나눠 설계한다. 아직 새 후보나 수치 실행은 없다.

## 힌지 자세 보정의 실제 한계와 다음 계약 — 2026-10-11

**#1309는 수치 기준 NO-GO다.** 기준 `63d20195` → 초기 `3e59cb9c` → 타입 선언 수정 `f4ea88a6` → 측정 `830a911d` → 네이티브 `1381164c5752671c7f1197f27d8a8894537b01d9`다. 새 파일 59개와 커밋 4개만 추가했다. 원래 파일 11,023개는 유지했다. [실제 결과](https://github.com/barocss/barocss/issues/1309#issuecomment-6098964295)와 [Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6098964743)에 증거·원시 비트·범위를 남겼다. 정확한 통합은 아직 확인하지 않았다.

- 세 경로에서 72개 후보 출력을 측정했다. 경로마다 양성 입력 15개와 원래 보관 입력 8개는 통과했고, 마지막 유효 입력에서 각운동량 기준을 넘었다. 원래 보관 기록 24개는 모두 비교했다.
- 실패 입력의 앵커 간격은 `0.015787801199422996 m`에서 0이 됐다. COM·선운동량과 속도·각속도 비트는 유지됐다. 하지만 총 각운동량은 `0.2`에서 `0.18421219880057702 kg·m²/s`가 됐다. 변화량 `0.015787801199422996`은 고정 허용값 `1e-7`보다 크다. 원시·정규화 관찰 모두 같은 실패다.
- 이 입력은 실제 허용 입력이다. 앵커가 일치하는 입력만 새로 허용하거나, 실패 입력을 참조 계산에만 두거나, 속도를 몰래 바꿔 GO로 처리하지 않았다. 첫 실패 후 동일한 실행 구간만 다른 두 경로에서 비교했다.
- 첫 타입 검사의 TS2304와 다음 TS2345를 원래 소스·해시·로그와 함께 보관했다. 표준 복사 함수의 타입 선언과 이미 검증한 설정의 타입 좁히기만 수정했다. 실제 알고리즘·속도·허용값은 바꾸지 않았다. 수정 타입 검사와 한 번의 수치 실행은 종료 코드 0이며, 실행 종료 코드가 물리 GO를 뜻하지 않는다.
- 소스·외부 기록 해시 417개, 실제 빌드 파일 514개를 확인했다. 원래 #1279 기록 275개 소스 해시와 26개 증거, #1294의 286개 소스 해시와 27개 증거도 유지했다. 각 경로의 전후 4992 B 원시 자료가 일치하고, 모든 속도·각속도 비트와 음의 0을 보존했다.

**다음 #1349는 계획 상태다.** [힌지 자세·속도·운동량 계약](Physics-Rigid-Hinge-Pose-Velocity-Reference)은 같은 실제 실패 입력을 첫 소비자로 사용한다. 자세를 한 번 보정한 뒤 12개 속도 변수를 가중 투영해 이전 P/L, 최종 앵커 속도와 힌지 한계 조건을 함께 검사하는 제안이다. 아직 실행하지 않았다. 랭크·스케일·수치·오류·참조와 정확한 #1309 통합을 확인하기 전에는 구현하지 않는다.

이 결과는 실제 월드·모터·반력·공개 엔진·Viewer·비용·발행 검증을 대신하지 않는다. #1179/#660의 3D 엔진 목표와 원래 #1279 실패는 계속 열린 상태다. Planner에는 #1349 번호와 제목만 알렸다. #1344는 별도의 분리 간격 모델 계획이며, 각 부모 코드의 정확한 통합과 새 계약 고정 뒤 시작한다.

## All three successor code dependencies available — 2026-10-10

Exactadoptions1280=b8d4fb1f,1264=41d3bf35,1294=63d20195a9d980a31930c682ed56e8be87d5a11f areverifiedbyRoot.1294actualparent18a30a46,44/44nativeownedmodes/blobs from6bd3376d→4e4f3070exactandadoptedHEADancestryretained. Original1279archiveisstillpreservedat /Users/user/.codex/worktrees/physics-multi-hinge/barocss HEAD0de27c51574e2da6b09966c7ef0c28435d9c9592; itisnotcopiedintosharedRoot. The1294historicalrunnerrequiresits originalexternalparentHEAD; nocurrentRootselfcontainedreplayclaimed. OldwholeCADindexpinischangedcurrentindex, notrewritten.

#1298 isIMPLEMENTING withthreehelpers atb8d4fb1. #1308 and#1309 have actualcodedependencyavailable; eachstillrequiresits ownbeforecodecontractselection/fullsource-input-error-referencefreezebeforeexecution. Detailedoriginalconsumer/numeric/copy/errorownershipplansarealreadyinWiki/Issues. Thisisnotanotherparenttrialrequestorintegratedscreenwait. #1264physicalNO-GO/#1279physicalNO-GO/#1294diagnosticGOonly remain. No publicengine/fullCCD/jointrepair/cost/Viewer/releaseGO. Currentcomposedvalidation remains**merged; integration validation pending**674/1254.

Status: PLANNED. Untested pose-only candidate; exact #1294 adoption and full API/error/input/source freeze precede implementation and trials.
Dependencies: #1294 native4e4f307097eb54b9173552edad68a704457a7f76 diagnostic agreement plus exact sole adoption; original6bd3376d APIs; immutable #1279 native0de27c archive. Preserve #1279 physical NO-GO. No historical cause claim follows from copied post-state evaluation.

## Measured reason and smallest question

#1294 reproduces all24 archived196/197 private/public observations. At197 the original one-call helper returns0.8, but final copied relative angle is0.800000011368391; residual1.136839100635001e-8 remains above1e-9. Anchor gap is1.0350802892893858e-17m. This supports testing final angle and anchors together, without more original passes.

Question: Can one explicit closed-form pose correction hold a clamped relative twist, close both anchors and preserve the admitted pair's COM/P/L gates? It is a new discrete constraint law, not an extra call, tolerance increase or mechanically calibrated solver claim. This first candidate changes poses only; orbital momentum behavior is an assumption to measure, not a promised conservation law.

## Owned scope and exact profile

Only NEW examples/physics-rigid-coupled-hinge-reference/** in a new isolated lane. No package/root/lock/Integration/old archive/old helper edits. Use original equal1kg/.1m spheres, +Z planar hinge, anchors±.1, limits±.8, motors.5/.0001/.01, dt1/120, zero gravity. Each body belongs to one disjoint pair. No chain, mixed contact scene, arbitrary masses/axes, CCD or public capability expansion.

## Proposed law: clamp orientation, then hold it while closing anchors

Let theta be the original wrapped raw relative twist. Let theta*=clamp(theta,-.8,.8), e=theta-theta*, and iA/iB be original inverse axis inertias.
1. alphaA=e*iA/(iA+iB), alphaB=-e*iB/(iA+iB). Apply each +Z rotation once with the original quaternion advance/normalization helper. Input raw poses are not normalized or rewritten.
2. HOLD these final orientations fixed. Compute rA=R(qA')*anchorA and rB=R(qB')*anchorB from original math helpers.
3. Let C=(mA*pA+mB*pB)/(mA+mB) using BEFORE-correction positions. Set pA'=C+mB/(mA+mB)*(rB-rA), pB'=C-mA/(mA+mB)*(rB-rA). These positions close the common anchor and preserve COM algebraically for the held orientations.
4. PRESERVE all v/omega fields bit-for-bit in this detached pose-only candidate. Do not synthesize impulses/reactions or apply another angular/anchor velocity correction. Cursor, mass, material and raw inputs remain unchanged.
5. Recompute the actual final relative angle from qA'/qB' for the candidate pose report/limit check. Record pose deltas in metres/radians separately; they are not certified reaction loads.

This is one algebraic evaluation with no convergence loop, warm seed, slop or new motor/material/damping. Translation-only anchor closure after held rotations replaces the original anchor angular feedback. It is not claimed to minimize the full coupled mechanical objective or supply dynamically consistent velocities. Linear momentum/spin/kinetic energy are retained by fixed velocity and spherical-inertia inputs; orbital angular momentum can change when centres move. Measure that change independently; do not silently compensate it or promise general angular-momentum conservation.

## First consumer: detached archived pairs ONLY

After full source/error/literal/emitted freeze and actual CAD/Physics build + strict types, use the same24 original196/197 records and canonical coordinates verified by #1294. Parse original rest metadata/joints, then restore exact raw13 fields. Invoke this NEW law once per copied pair. Never call/step a world or re-run the parent campaign in this first phase.

Independent Python observer remains separate from the candidate and original parser/math. Require final anchor gap<=1e-9m, actual angle/limit/report residual<=1e-9rad, raw quaternion norm error<=1e-9, axis drift<=1degree, COM change<=1e-12m, linear momentum change<=1e-7kg*m/s and total orbital+spin angular momentum change<=1e-7kg*m^2/s. Record finite nonnegative energy in J; no driven energy-conservation gate. Compare raw/normalized conventions within1e-12 and Decimal algebra80/120 within1e-25 per unit.

Freeze analytical cases: resting/inside196, ±limit, slight known above/below,197 archived inputs, quaternion sign, Z1/canonicalZ0 translation, exact coincident anchors, known COM/common velocity, equal/opposite spin, known orbital momentum and orbital+spin combination. Compare BEFORE/AFTER P/L, not only zero totals. Include null/nonfinite/IDs/raw length/hash/source/type/copy refusals and original numeric-bound retention. Negative/inconsistent cases must be recorded explicitly; no silent reset of momentum or velocities.

If ANY frozen pose/momentum gate fails, preserve first NO-GO and stop. Do not tune, add a pass, broaden profile or substitute a different velocity law in that trial. The next question would be the pose/orbital-momentum coupling exposed by that failure. Do not introduce a velocity rule while qualifying this frozen pose-only candidate.

## World consumer is a separate later gate

ONLY detached native GO plus exact adoption permits PREPARATION of a separately frozen world-position consumer. Before inserting this pose-only law into a world, explicitly design/freeze its velocity, active-limit braking, motor/reaction and momentum contract: preserving old v/omega is not a world repair acceptance. A later candidate copies #1279 private world/group scope, retains original integration/motor/8 passes/command routing/bounds/transactions, adds no passes, and runs ONE original HINGE2 1200step/10s source/repeat/genuinecompiled campaign with independent per-step gates and first failure. That world law and its trial are outside the current detached contract.

Do not demand old single-pair byte equality as a quality gate after intentionally changing the law. Preserve old traces as baseline data and name differences. A new physical oracle and unchanged public single-pair API are distinct. Any public API repair, root-package adoption, Viewer/cost/refinement/release requires another explicit scope. #1179/#660 stay open. Root owns Issue/Wiki/commits/sole adoption; no productpush/PR/deploy/npm/release.

## Private API and planned error contract

Private `projectCoupledHingeCandidate(config,state,dt)` returns deep-copied `{bodies,poseReport,diagnostics}`. Original rest-body/joint parsers run before raw13 overwrite on copies. Raw caller/archive bytes remain unchanged. Diagnostics retain before/after actual twist, target, anchor gap, COM/P/L/energy and copied angle/translation changes. poseReport has jointId, finalAngleRad and targetAngleRad; it contains no impulse/reaction fields. No World or motor is invoked. Dense finite vectors and valid IDs are required. Original structural parsing errors retain their code/message; otherwise unsupported pair/profile uses PhysicsError INVALID_CONFIG / `private coupled hinge profile is unsupported`. dt otherthan1/120 uses INVALID_STEP / `private coupled hinge step must equal 1/120`. Invalid raw pose uses NUMERIC_LIMIT / `private coupled hinge archived pose is invalid`. Nonfinite/unsafe candidate output uses NUMERIC_LIMIT / `private coupled hinge result is invalid`; original physical bounds/reactioncap errors otherwise retain identity. Unexpected exceptions propagate. Errorprecedence and finite/copied/null fields are frozen beforecode, then measured ascontrols before theONEcandidatecampaign. No implicitzero/null conversion.

Root accepts only the detached candidate question here. The later world/motor composition described above is a proposed separate successor, not implementation scope in this Issue. DetachedGO, actualcodeadoption and a separatelycreatedworldcontract are required before that consumer. No unpublishedsource or broadercapability is assumed.


Issue [#1309](https://github.com/barocss/barocss/issues/1309). No numerical candidate trial yet.
