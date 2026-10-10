# Detached hinge pose and velocity momentum reference — planned #1349

## #1349 실제 자세·속도 참조 GO — 2026-10-11

**#1349의 지정된 분리 모델 검증이 통과했다.** 기준 `d6b552f9` → 초기 소스 `7b45fda4` → 타입 수정 `5110f376` → 측정 `49cd64c2` → 네이티브 `0e296d1e75c837e767329634f6a2ac6f5832e54f`다. 커밋 5개와 새 파일 71개만 추가했고, 원래 파일 11,359개의 mode/blob를 유지했다. [실제 결과](https://github.com/barocss/barocss/issues/1349#issuecomment-6099767505)와 [통합 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6099767718)에 증거와 범위를 남겼다. 정확한 통합은 아직 확인하지 않았다.

- 세 경로에서 각각 31개, 총 **93개 출력**이 통과했다. 기존 실패 입력을 먼저 실행했고, 원래 보관 입력 24개와 고정 리터럴 입력을 비교했다. 소스·반복·실제 컴파일 경로의 결과와 원시 비트가 일치한다.
- 기존 실패 입력은 자세만 보정한 중간 단계에서 여전히 Lz `0.18421219880057702`를 보인다. 새 속도 보정 뒤 총 Lz는 **`0.2 → 0.2 kg·m²/s`**다. 두 몸체의 Y 속도는 `±0.7378207384588817 m/s`, Z 각속도는 모두 `8.010552430977992 rad/s`다. 속도 변경을 숨기지 않았다.
- 해당 입력의 앵커 상대 속도는 실제 Float64에서 `[0,-2.220446049250313e-16,0] m/s`다. 독립 관찰의 원시·정규화 잔차도 기준을 충족한다. 목표 각도 `0.7999999999999999`는 한계 제동 자격이 없는 내부 값이며, 별도 상·하한 입력이 제동을 검증했다.
- 총 42개 속도 identity 출력은 모든 v/omega 비트를 보존했다. 정지 행 활성 출력은 18개다. 보정 출력의 변경 비트는 모두 기록했다. 각 경로의 전후 자료는 각각 6448 B이며 음의 0도 유지했다.
- 선속도 참조 오차 최대 `5.031404768029638e-18 m/s`, 각속도 오차 `2.6645352591003757e-15 rad/s`다. 실제 인증 잔차와 독립 Fraction의 정확한 인증 값 0을 구분했다. Decimal 80/120 차이는 `6.272967966034932e-80`이다.
- 운동 에너지는 첫 입력에서 `1 → 0.8010552430977992 J`, 속도 변화 목적함수는 `0.3254137661800358 J`다. 목적함수는 에너지 손실량이 아니며, 일반 에너지 보존이나 반력 보정 검증을 뜻하지 않는다.

첫 빌드는 통과했다. 첫 타입 검사 TS2345와 첫 참조 제어의 내부 Decimal 처리 오류는 소스·로그와 함께 보관했다. 타입 표기와 내부 직렬화 한 곳만 수정했으며 계산식·입력·허용값을 바꾸지 않았다. 첫 제어 오류 당시 실제 사례 호출은 0회였다. 수정 뒤 한 번의 실제 93개 사례 흐름이 통과했다. 최초 시도가 모두 통과했다고 표시하지 않는다.

독립 검토는 486개 현재 소스 해시, 실제 빌드 파일 524개, 모든 보관 프레임과 증거를 확인했다. 원래 #1279 외부 기록 의존성은 계속 명시한다. 증거 파일 47개와 압축 해시를 Git에 보관했다. 무시 규칙에 걸린 로그 11개도 정확히 포함했으며 원래 빌드 로그의 EOF 빈 줄만 좁은 예외로 보존했다. manifest SHA256은 `7023a98bc7833b536e37e9dbcb20e1c3f2cd6901ede275bb6f54f2e46bbc39bf`다.

GO는 **지정된 두 구·+Z 힌지의 분리된 자세·속도·운동량 참조**다. 실제 World·모터·반력 단위와 상한·관절 네트워크·10초 안정성·Viewer·비용·공개 엔진·발행은 별도다. #1349는 정확한 통합 후 범위 이슈를 마감하며, #1179/#660은 계속 열린 상태다. 다음 World는 새 계약과 정확한 코드 통합이 필요하다. 독립적인 #1344는 별도 작업 공간에서 전체 소스 고정과 검증을 준비한다.

## #1349 계약 고정 및 병렬 작성 — 2026-10-11

부모 코드와 증거가 준비됐고 [구현 전 계약](https://github.com/barocss/barocss/issues/1349#issuecomment-6099277636)을 고정했다. 기준은 `d6b552f98f4a509611ffce42a65080db063fdda0`, 격리 브랜치는 `codex/physics-hinge-velocity-1349`다. **소스 작성 중이며 새 수치 결과는 아직 없다.** 세 보조 에이전트는 모델 6개 파일, 검증 흐름 9개 파일, 독립 참조 2개 파일을 나눠 작성한다. 원래 패키지와 예제는 유지한다.

### 실제 질문과 함수 경계

기존 `projectCoupledHingeCandidate`를 한 번 호출해 자세를 보정한다. 원래 함수는 각운동량 손실을 데이터로 반환하며 수치 판정은 검증 흐름에서 한다. 따라서 실패를 예외 처리로 숨길 필요가 없다. 새 `projectHingePoseVelocityReference(config,state,dt)`는 그 자세를 유지한 뒤 속도 12개를 보정한다. 결과는 복사된 몸체·자세 보고·진단이다. 위치·자세만 보정한 중간 결과와 속도 보정 후 결과를 구분한다. 입력과 모든 원시 비트는 유지한다.

### 고정된 방정식과 수치 기준

- 변수 순서: A 선속도 3개, A 각속도 3개, B 선속도 3개, B 각속도 3개다.
- 11개 등식은 이전 선운동량 3개, 이전 총 각운동량 3개, 최종 앵커 상대 속도 3개, 힌지의 횡방향 각속도 2개를 보존한다. 조건이 충족되면 정지율 행 1개를 추가한다.
- 각운동량 방정식의 원점은 고정된 보정 전 COM이다. 목표는 원래 원점의 이전 L에서 `(COM-원래 원점)×이전 P`를 뺀 값이다. 실제 P/L 판정은 원래 원점에서 한다. 큰 공통 위치로 생기는 불필요한 행 계수를 줄이는 명시된 행 변환이다.
- 가중치에는 원래 구 관성 연산 `0.4*massKg*radiusM**2`의 실제 값이 들어간다. 각속도 변수 스케일 10과 L 행 스케일 0.1을 Hessian에도 적용한다. 명목값 0.004로 대체하지 않는다.
- 정지 행은 보정 전 각도의 clamp 목표가 한계값과 **정확히 같을 때**만 자격을 갖는다. 기존 실제 실패 입력의 목표는 `0.7999999999999999`이므로 내부 입력이다. 이 입력은 운동량 보정의 첫 시험이며, 별도 초과 입력이 상·하한 제동을 검증한다. 각도 slop은 없다.
- 11행 해를 먼저 구한다. 자격이 있는 외향 정지율이 정확히 양수면 12행 해를 한 번 구한다. 0과 음수는 비활성이다. 추가 반복·정규화·행 제거·의사 역행렬은 없다.
- Gaussian 부분 피벗의 동률은 먼저 나온 행을 선택한다. 피벗이 `1e-12*max(1,Gram 무한 노름)` 이하이거나 계산한 조건수가 `1e12`를 넘으면 거절한다. 이 조건은 정확도 보장이 아니다.
- 실제 Float64 선형·역행렬·primal·stationarity·승수·complementarity 잔차 기준은 무차원 `1e-10`이다. 독립 Fraction 참조의 정확한 인증 값 0과 구분한다.
- 원래 P/L 변화 기준 `1e-7`, 자세 기준 `1e-9`, COM 변화 `1e-12 m`를 유지한다. 새 앵커 상대 속도는 `1e-9 m/s`, 횡방향·외향 각속도는 `1e-9 rad/s` 이하가 목표다. 참조 속도 오차 `1e-10 m/s`, 각속도 오차 `1e-9 rad/s`, 목적함수 절대 오차 `1e-10 J`를 고정했다. 첫 실패 뒤 기준을 완화하지 않는다.

### 첫 검증 흐름과 오류

각 소스·반복·실제 컴파일 경로는 기존 유효 실패 입력을 먼저 처리한다. 이어 해당 경로의 보관 입력 8개와 고정 리터럴 입력 22개를 처리한다. 모두 통과하면 경로마다 31개, 총 93개 출력과 원래 보관 입력 24개를 얻는다. 첫 물리 실패나 유효 입력의 수치 거절이 나오면 그 지점에서 멈추고 다른 두 경로에서 같은 구간만 비교한다. 순수 행렬·오류·비교기 제어는 실제 물리 출력 수에 넣지 않는다.

API는 dt 오류를 먼저 검사하고 원래 구조·몸체 경계 오류를 유지한다. 정확히 알려진 부모의 private 오류만 새 메시지로 연결한다. 새 선형 입력 오류, 안전하지 않은 행 시스템, 인증 오류, 최종 결과 오류는 각각 구분한다. 알 수 없는 예외의 동일성은 유지한다. 입력이 실패해도 부분 출력이나 상태를 공개하지 않는다.

독립 참조는 원래 입력에서 자세·행·관성을 직접 계산한다. 후보 행을 참조 답의 초기값으로 사용하지 않는다. Fraction은 독립적으로 작성한 이진 행 모델의 랭크·최적값을 인증한다. Decimal 80/120은 원시·정규화 기하와 P/L·앵커 속도를 각각 관찰한다. 실제 후보 프레임 인증은 별도 결과이며 예상 자세 참조를 대신하지 않는다.

전체 실제 소스·입력·오류·참조 고정과 측정 커밋이 첫 빌드보다 앞서야 한다. 실제 빌드 파일의 해시를 공개한 뒤 한 번의 소비자 흐름을 실행한다. 현재 통합 화면·저장·복구는 #674/#1254에서 계속 추적한다. 이번 범위는 분리된 자세·속도·운동량 참조이며 실제 World·모터·반력·10초 안정성·Viewer·공개 엔진·발행 검증은 별도다.

## 시작 조건 갱신 — 2026-10-11

부모 #1309의 실제 통합과 원래 증거를 확인했고 범위 이슈는 CLOSED다. 기존 #1349는 OPEN이다. 화면·저장·복구 검증과 코드 준비 상태를 구분한다. 새 모델·API·수치·오류·입력·참조 계약 고정은 계속 필수이며, 아직 새 구현이나 실행 결과는 없다.

## 힌지 자세 보정의 실제 한계와 다음 계약 — 2026-10-11

**#1309는 수치 기준 NO-GO다.** 기준 `63d20195` → 초기 `3e59cb9c` → 타입 선언 수정 `f4ea88a6` → 측정 `830a911d` → 네이티브 `1381164c5752671c7f1197f27d8a8894537b01d9`다. 새 파일 59개와 커밋 4개만 추가했다. 원래 파일 11,023개는 유지했다. [실제 결과](https://github.com/barocss/barocss/issues/1309#issuecomment-6098964295)와 [Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6098964743)에 증거·원시 비트·범위를 남겼다. 정확한 통합은 아직 확인하지 않았다.

- 세 경로에서 72개 후보 출력을 측정했다. 경로마다 양성 입력 15개와 원래 보관 입력 8개는 통과했고, 마지막 유효 입력에서 각운동량 기준을 넘었다. 원래 보관 기록 24개는 모두 비교했다.
- 실패 입력의 앵커 간격은 `0.015787801199422996 m`에서 0이 됐다. COM·선운동량과 속도·각속도 비트는 유지됐다. 하지만 총 각운동량은 `0.2`에서 `0.18421219880057702 kg·m²/s`가 됐다. 변화량 `0.015787801199422996`은 고정 허용값 `1e-7`보다 크다. 원시·정규화 관찰 모두 같은 실패다.
- 이 입력은 실제 허용 입력이다. 앵커가 일치하는 입력만 새로 허용하거나, 실패 입력을 참조 계산에만 두거나, 속도를 몰래 바꿔 GO로 처리하지 않았다. 첫 실패 후 동일한 실행 구간만 다른 두 경로에서 비교했다.
- 첫 타입 검사의 TS2304와 다음 TS2345를 원래 소스·해시·로그와 함께 보관했다. 표준 복사 함수의 타입 선언과 이미 검증한 설정의 타입 좁히기만 수정했다. 실제 알고리즘·속도·허용값은 바꾸지 않았다. 수정 타입 검사와 한 번의 수치 실행은 종료 코드 0이며, 실행 종료 코드가 물리 GO를 뜻하지 않는다.
- 소스·외부 기록 해시 417개, 실제 빌드 파일 514개를 확인했다. 원래 #1279 기록 275개 소스 해시와 26개 증거, #1294의 286개 소스 해시와 27개 증거도 유지했다. 각 경로의 전후 4992 B 원시 자료가 일치하고, 모든 속도·각속도 비트와 음의 0을 보존했다.

**다음 #1349는 계획 상태다.** [힌지 자세·속도·운동량 계약](Physics-Rigid-Hinge-Pose-Velocity-Reference)은 같은 실제 실패 입력을 첫 소비자로 사용한다. 자세를 한 번 보정한 뒤 12개 속도 변수를 가중 투영해 이전 P/L, 최종 앵커 속도와 힌지 한계 조건을 함께 검사하는 제안이다. 아직 실행하지 않았다. 랭크·스케일·수치·오류·참조와 정확한 #1309 통합을 확인하기 전에는 구현하지 않는다.

이 결과는 실제 월드·모터·반력·공개 엔진·Viewer·비용·발행 검증을 대신하지 않는다. #1179/#660의 3D 엔진 목표와 원래 #1279 실패는 계속 열린 상태다. Planner에는 #1349 번호와 제목만 알렸다. #1344는 별도의 분리 간격 모델 계획이며, 각 부모 코드의 정확한 통합과 새 계약 고정 뒤 시작한다.


## Complete contract

# PHYS-ENGINE-JOINT-03: Qualify detached hinge pose and velocity momentum coupling

**Status: PLANNED.** Actual #1309 momentum NO-GO is retained. Exact #1309 adoption and complete new API/model/numeric/rank/error/source/reference freeze are required before code or trials. This is not an immediate patch or a world/motor repair.

## Actual reason and selected scope

Parent1309native **1381164c5752671c7f1197f27d8a8894537b01d9**, measured830a911d, manifestSHA **b7f8ed96b71c2a14e976ff37423e01dee18027b94485e2fabeee74a3d977cbe0**, [actual result6098964295](https://github.com/barocss/barocss/issues/1309#issuecomment-6098964295). The admitted counterexample is actually measured: anchor gap .015787801199422996m→0 but totalLz **.2→.18421219880057702kg*m²/s**, change **.015787801199422996 >1e-7**, in all3graphs. No velocity/spin bit changed; COM/P unchanged. This is model failure, not unresolved reference. All24 original archive cases preceded it and matched; no coherence input restriction was added.

Root selects the proposed detached one-pose/one-bounded-velocity-projection question. Keep originalequal1kg/.1spheres,+Z hinge,±.1anchors/±.8limits/restmetadata/dt1/120. Reuse exact1309pose algebra ONCE; then minimize physical H-weighted velocity change over12DOF using BEFORE P and totalorbital+spinL targets, finalanchorvelocity3/transversehingerate2 equalities and an explicitlyeligibleupper/loweroutward-rate stop inequality. No motor/World/oldprojection/reaction/forcecalibration. All changed v/omega components and pose changes are reported, never hiddenasunchangedmetadata.

Gates selectedbeforeimplementation: retain pose/COM/P/L/raw/normalized/Decimal gates from1309; add anchorrelativevelocity <=1e-9m/s, transversehingerate <=1e-9rad/s, eligiblestopoutwardrate <=1e-9rad/s. Firstphysicalfailure retained, sameprefixparity; no generalenergyconservationclaim. Identityfeasiblebranch preserves signed-zero bits; correctedcases intentionallychange velocities.

Exactactive-stopeligibility,dimensionlessrowbasis/scaling,rank/pivot/conditioning/admission/refusal messages,finite dense output/KKT/certificate/unknown-error precedence mustbe frozen BEFOREcode. Currentdraft proposes exactclampedtargets only/noangleslop orfutureprediction; anyunderdetermined/inconsistent/unsafe solve refuses. No pseudoinverse/regularization/droppedrows/adaptiveretry/tuning isauthorized. If modelcannotmeettheseinterfaces, refinecontractexplicitly BEFOREtrial rather than silentlyweaken gates.

Firstactualconsumerorder: SAMEgenuineorbital-loss input first, thenoriginal24archive196/197 private/canonicalrecords andfrozenpositive/negativeP/L/anchor/limitopening-closing/sign/Z controls. Candidateoutputisnotoracleinitial. ExactindependentFractionbinarylinearcoefficients andseparateDecimal80/120geometry/objective/kinematics, scalartranscendental limits declared. Purelinear rank/inertia guards arelabelledguards, notnewphysicalscenes. One originalaffectedbuild/stricttypes, source/error/control/referencefreeze androotpublishedactualemittedledger beforeONEsource/repeat/genuinecompiledflow.

OnlyNEW examples/physics-rigid-hinge-velocity-reference/** in isolatedPhysicslane; splitmodel/rows/solver/observer/controls/harness. Parents/publicpackages/root/lock/Integration untouched. Current674/1254UI/file/recovery isseparatecodeavailabilitydebt. Exact1309nativeNO-GO+adoption+1294/1279archive/helperproof required. GOonlydetachedPoseVelocityMomentumGO; actualWorld/motor/reactions/networks/10s/Viewer/cost/publicengine/release needsseparatecontract. No productpush/PR/deploy/npm/release.

Duplicateall-statehelperchecks hinge11/joint34/coupled12/momentum11/velocity39 andfreshspecific searchesfoundnocompetingdetached12DOFimplementationcard;1179/660areparentgoals,939/823/832/1073oldscopes preserved. RootownsIssue/Wiki; Planner receivesonlynewnumber/title.

## Complete model proposal (unmeasured)

# Proposed PHYS-ENGINE-JOINT-03: detached hinge pose and velocity momentum coupling

Status: SOURCE-ONLY PLAN. No new candidate, solver, oracle, control or trial has run.
Root reviews this draft after the actual #1309 outcome. It is not implementation permission.

## Duplicate search and dependency

ALL-state GitHub title/body searches: hinge11, joint34, coupled12, momentum11, velocity39 results; none reached the1000-result limit.
Closest Issues: #1309 pose-only law; #1294 archived measurement; #1279 two-pair world; closed #939 original offset hinge and #823 dynamic joints; #1073 centred-hinge Viewer stop; #832 robotics discovery; #1179 rigid engine target.
No existing Issue owns this detached12DOF velocity projection. Reuse these parents; do not duplicate their world, motor or Viewer tasks.
Before code: require #1309 actual retained NO-GO, sealed native evidence, exact sole adoption and unchanged complete original archive/helper proof.
Then freeze the new API, model, row basis/scaling, numeric/rank rules, independent reference, literals, errors, source graph and first consumer. Root owns Issue/Wiki/freeze/adoption.
Only NEW examples/physics-rigid-hinge-velocity-reference/** in a new isolated lane. No package/root/lock/old example/Integration edits.

## Smallest gap — prediction is not measurement

The genuine admitted #1309 counterexample starts at centres[-.1,0,0]/[.1,0,0], relative twist+.8, velocities[0,-1,0]/[0,1,0] and zero spin.
Its BEFORE total Lz is.2kg*m²/s. The pose-only anchor closure predicts Lz=.2*cos(.4)=.18421219880057702kg*m²/s with unchanged velocities.
This is a source-derived algebraic prediction before the #1309 trial. Replace or supplement it with the actual retained numbers after that trial; do not call it new measured evidence.
The admitted inconsistent anchors must remain a real candidate input. No new coherence admission, tolerance change or silent velocity reset can avoid its gate.
Question: can a single detached pose correction plus a stated velocity projection satisfy final hinge kinematics and preserve BEFORE P and total orbital+spin L?

## Proposed bounded law — unmeasured

Keep the same original two1kg/.1m spheres, rest metadata, +Z axis,±.1anchors,±.8limits, motor metadata and dt1/120. No motor is called.
Use the frozen #1309 pose algebra once, preserving mass COM and holding its corrected quaternions. Freeze an API composition that can read that pose result before applying its rejected fixed-velocity momentum gate; never suppress unknown errors or rerun the old projection.
Let x=(vA,omegaA,vB,omegaB) contain12scalar DOF. Let x0 be the exact BEFORE velocities, not velocities fabricated from pose displacements/dt.
Let H=diag(mA*I3,IA*I3,mB*I3,IB*I3); original solid-sphere IA=IB=0.4*1*.1**2kg*m² (approximately.004), retaining the original binary operation order. These are spherical physical inertias, not inverse masses alone.
Choose x* minimizing .5*(x-x0)^T*H*(x-x0) subject to the following final-pose linear constraints:
1. mA*vA+mB*vB = original BEFORE P, three rows in kg*m/s.
2. sum((p_i_prime-origin) cross m_i*v_i + I_i*omega_i) = original BEFORE total L, three rows in kg*m²/s. Use the unchanged original pair origin consistently.
3. vA+omegaA cross rA_prime = vB+omegaB cross rB_prime, three anchor-velocity rows in m/s.
4. (omegaB-omegaA).x=(omegaB-omegaA).y=0, two hinge transverse rows in rad/s. This retains the stated +Z hinge rather than allowing other internal rotational DOF.
At the exact clamped upper target, also require (omegaB-omegaA).z<=0; at the exact lower target require its negative<=0. Interior targets have no stop row.
This is active-limit braking with zero restitution, not a motor or target-position controller. Do not use an angle slop or predicted future step to select the row.
Solve the11-row equality minimum first. If the eligible stop inequality is violated, solve once with its zero-rate equality; check the active multiplier sign and all constraints. There is at most one stop row and two declared active choices, not a convergence loop.
For a selected full-rank row matrix A and target b: x*=x0+H^-1*A^T*lambda, (A*H^-1*A^T)*lambda=b-A*x0. For the upper row D*x=omegaBz-omegaAz<=0 (lower row has the opposite sign), the formula above uses an active equality multiplier lambdaD=-mu<=0, with conventional inequality multiplier mu>=0. Freeze this sign and complementarity explicitly.
Nondimensionalize before native rank/numeric checks: m0=1kg,r0=.1m,v0=1m/s,omega0=v0/r0=10rad/s; P0=1kg*m/s,L0=.1kg*m²/s; scale anchor and angular rows by v0 and omega0. The physical objective remains in joules.
Full-rank exact11/12-row matrices, numerical conditioning, pivot order and feasibility tolerances are DESIGN GATES before code, not tested facts. No regularization, dropped rows, pseudoinverse fallback or retuning is authorized.
Exact dependence with an inconsistent target must refuse. A finite but numerically unsafe solve must refuse with a frozen NUMERIC_LIMIT receipt; never publish partial output or a reset state.
Positive masses/inertias, finite dense data and original bounds are admission requirements. Unknown exceptions retain identity. Freeze new profile/raw/rank/result errors and their precedence before code.

## API and proof to freeze

Proposed projectHingePoseVelocityReference(config,state,dt) returns detached copied bodies, poseReport and diagnostics. Original rest parsing then exact raw13 restoration remain.
Output diagnostics separate pose deltas(m/rad), velocity deltas(m/s/rad/s), BEFORE/AFTER P/L, final anchor velocity, relative hinge rates, active row/rank/residual, objective and energy change(J).
Do not call KKT multipliers calibrated reactions or motor impulses. World reaction caps, motor work and transactions are not supplied by this detached projection.
When all constraints already hold and no stop closes, define a literal identity branch retaining v/omega signed-zero bits; corrected cases intentionally change those fields and report every changed raw component.
Require final pose gates from #1309, COM change<=1e-12m, P change<=1e-7kg*m/s and total orbital+spin L change<=1e-7kg*m²/s.
Proposed new residual gates: anchor relative speed<=1e-9m/s, transverse hinge rate<=1e-9rad/s, eligible outward stop rate<=1e-9rad/s. Root must freeze these units and literal controls before implementation.
Require all output values finite and within original body bounds; energy finite/nonnegative. Record energy difference and the projection objective. No general energy-conservation or dynamic consistency claim.
Independent Python computes poses, rows and objective from original input only. Use exact Fraction checks on independently authored binary linear coefficients and separate Decimal80/120 geometry/algebra; declare scalar transcendental limits. Candidate output never becomes oracle initial input.

## One first detached consumer

Freeze order: genuine admitted orbital-loss counterexample first; same24 #1294 archived196/197 private/canonical records; then declared literal P/L, coherent/inconsistent anchors, common velocity, opposite spin, orbital+spin, sign/Z and upper/lower opening/closing/interior cases.
Controls must prove nonzero BEFORE targets, final anchor velocity, active/inactive KKT choice, zero-rate boundary, identity signed zeros, input/output isolation, IDs/dense/null/nonfinite/cursor errors, original bounds, zero/unsafe inertia, and rank/inconsistent linear-system refusals.
Do not admit arbitrary masses/axes or add worlds merely to exercise pure linear rank controls. Such controls are labelled algebra guards, not physical scene evidence.
Freeze immutable #1309/#1294/#1279 metadata and raw hashes plus current complete sources. Build original CAD/Physics and strict types; post actual emitted hashes before ONE source/distinct-repeat/genuine-compiled consumer.
Require live and raw-byte source parity under frozen changed-field rules; independent pose/velocity/constraint/objective agreement and exact certificate checks. Preserve first physical failure and stop; repeat only that same prefix. Unknown/archive/reference/harness failures are execution failures.
No tolerance, row, coefficient, inertia, retry, velocity cap or additional pose pass changes after the first trial.

## Later work remains separate

A detached GO plus exact adoption may support a separately created world contract. It does not authorize world integration, old motor/reaction composition,10s replay, arbitrary joint networks or a public engine claim.
A later world law must explicitly freeze velocity integration, active-limit braking, motor work, reaction units/caps, command routing and transactional state before any world call. Preserve #1279 physical NO-GO and #1294 diagnostic scope.
No Viewer/cost/refinement/product push/PR/deploy/npm/release. #1179/#660 remain open.
