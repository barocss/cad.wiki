## 2026-10-11: #1399 네이티브 검증 완료 — 월드 안정성 NO-GO

SOURCE·별도 반복·실제 컴파일 경로의 필수 검증을 끝냈다. 마지막 소비자는 exit0/751.4979686249862s, stderr0으로 종료했다. 세 경로의9행 시작 검증은 통과했고, 실제 전체 JSON·raw와 최초 실패가 일치한다. **원래 월드 안정성은 NO-GO다.** ALIGNED960의 이동·기울기 실패, OFFSET315/YAW243의 유한 바닥 footprint 실패를 그대로 보존했다. 1200단계나 공개 엔진 통과가 아니다.

전체 main4554승인 단계와 별도 short controls147단계(75수용/72거절)를 구분한다. 원래 중단의 기록된851단계는 별도 역사다. 미확보 원래 consumer 종료 코드를 복원했다고 주장하지 않는다. 완료한 SOURCE/control/9행과 repeat controls는 재실행하지 않았다. 저장 표현만 수정했으며 물리 계산·입력·법칙·허용 오차·상한은 그대로다.

정확한 로컬 범위는 `1614fdf964806f2ab76f018145b33323bfdaf73c` → **`b774fbe255aaa66a857e3c1dffe18a7b542058ed`**, 새 소유 경로191개뿐이다. 기존 추적 파일은 유지했다. 실제 원래 빌드·타입과542개 산출물,732개 실행 전 소스 핀, 초기 타입·저장·표현 오류를 보존했다. Root는 세 manifest24/41/62자료와 Git blob·해제 해시를 확인했다. 최종 manifest SHA256 `b9f3a446022d8bedf65070f5ea43694fedcc7208b7de408c5067a6ce608cd42d`, final logical276,982,844B/native unique93,585,905B다. 독립 데이터·출처 감사도 통과했으며 감사에서 물리를 다시 실행하지 않았다.

[실제 네이티브 결과](https://github.com/barocss/barocss/issues/1399#issuecomment-6103873262), [정확한 Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6103875039). **Native complete; exact adoption pending. #1399는 OPEN이다.** 실제 채택을 확인한 후 지정 실험을 마감한다. 그때도 #1179/#660 엔진 목표는 OPEN이다. 현재 Integration 화면·저장·열기·복구는 #674/#1254의 별도 항목이며 발행·하중 보정·성능·Box3D 동등성을 주장하지 않는다.

다음은 [실제 스택 안정성 질문](Physics-Rigid-Stack-Stability-Gap)과 기존 #1179의 [독립 힌지 모터·보고 계약](Physics-Hinge-World-Integration-Preparation)이다. Contact 지지·회전 응답/작은 gap과 위치 지지/lever-arm 일관성을 새 법칙 전에 명시한다. 이미 채택된 #1349의 모터·보고 소비자 준비는 #1399 화면 대기를 시작 조건으로 삼지 않는다.

## 2026-10-11: #1399 세 원본 월드의 실제 품질 실패 확인

전체 쌍 위치 솔버를 적용한 원래 장면에서 첫 품질 실패를 확인했다. ALIGNED는 960단계에서 수평 이동1.2024224930149647m와 기울기1.5714045640760788rad가 기존 기준0.01m·1도를 넘었다. OFFSET315와 YAW243은 물체 footprint가 유한 바닥 밖으로 나갔다. 세 장면의 총1518단계는 실제 승인됐다. 위치 요청·독립 Fraction·점 임펄스 ledger 검증은 그 기록에서 통과했다. **접촉 관통 제약의 통과가 장면 안정성 통과를 뜻하지 않는다. 1200단계 목표는 NO-GO다.**

독립 저장 데이터 검사는 JSON1521기록과 raw15183프레임/14,211,288B를 확인했다. 이전 ALIGNED initial+851단계의 JSON·raw852개는 정확히 같다. 새 물리 계산을 감사 과정에서 다시 실행하지 않았다. 첫 실패와 전체 원본 자료는 로컬 `b7c95308`에 보존했다. Manifest41개/92,803,065B SHA256 `8a1681d5581de8876c7dd3e2446e1410a99d72164f0edf4672ba44d0182c5129`.

이후 source-repeat control은 실제 계산돼 저장됐지만, JSON에 저장된 +0와 메모리의 -0를 직접 비교한 assertion에서 하네스가 중단됐다. SOURCE/repeat control의 압축·해제 바이트는 같으며, 기록된 차이는190개의 -0/+0뿐이다. Consumer exit1/385.08475595898926s와 최초 stderr를 보존했다. JSON만으로 지워진 부호 비트를 복원했다고 주장하지 않는다. 월드의 raw 바이트 비교는 그대로 필수다.

같은 #1399에서 **누락된 repeat9행/월드와 compiled controls/9행/월드만** 이어가기 위한 저장 표현 비교 계약을 코드 전에 고정했다. 완료한 SOURCE 월드·control·9행과 repeat control은 재실행하지 않는다. 물리 입력·계산법·허용 오차·상한은 바꾸지 않는다. [실제 실패와 후속 계약](https://github.com/barocss/barocss/issues/1399#issuecomment-6103671285). #1399는 전체 필수 증거와 정확한 통합이 확인되기 전까지 OPEN이다. 공개 엔진·Viewer·발행 검증은 완료하지 않았다.

# Physics full-pair CPU position solver plan

## 2026-10-11: #1399 시작 검증 통과, 월드 검증은 저장 오류로 미완료

첫 네이티브 CAD/Physics 빌드는 통과했다. 최초 private TypeScript 검증의 TS2345를 원본 소스·로그와 함께 보존하고, 런타임에 남지 않는 readonly string[] 타입 표기만 수정했다. 타입 재검증은 통과했다. 수치 규칙·입력·오류 메시지·계산 한도는 바꾸지 않았다. 실제 산출물 542개와 소스 핀 726개를 첫 계산 전에 확인했다. [산출물 영수증](https://github.com/barocss/barocss/issues/1399#issuecomment-6101637940).

**9행 시작 검증은 통과했다.** 원본 ALIGNED153 PRE raw936B에서 새 b6/b7 행을 계산했다. Native basis8/DOF24/10iterations, 독립 cold LP7/QP7 및 512개 mask 교차 검사에서 해와 objective가 일치했다. 최대 u 차이2.7755575615628914e-17m, objective 차이2.904997802690733e-18kg*m², 독립 exact KKT0. Source controls는 policy51/World39/reference81이며, 짧은 World49step(25accepted/24refused)은 main과 구분한다. 일부 거부 후 보존·객체 identity 증거는 실행된 assertion 결과이며, 독립 재계산 가능한 두 raw snapshot은 아니다.

**월드 전체는 아직 통과하지 않았다.** Source ALIGNED의 완전한 gzip 기록은 initial+851step까지 있다. 그 기록에는 수치 실패가 없다. 소비자 wrapper가 ENOSPC로 exit receipt를 저장하지 못했다. Consumer 자체의 exitcode와 종료 원인은 완전히 확보되지 않았다. 마지막 완전한 기록을 전체1200step 성공이나 수치 NO-GO로 확대 해석하지 않는다. Offset/Yaw와 repeat/compiled main은 실행하지 못했다. [미완료 결과와 저장 오류](https://github.com/barocss/barocss/issues/1399#issuecomment-6103348424).

전체 최초 로그·542산출물 ledger·source9행/control·raw851prefix·감사 자료를 로컬 **533ac85faaf5b09c3ae0a394a6e9a8a10cc3cdbf**에 보존했다. Partial manifest SHA256 `876fb6450fa913681eba45a79512340b8991a2e3af6bbc833ae9dcf7102493fd`, 자료24개/50,260,269B. 원본 출력은 하드링크로 보존됐으므로 다시 쓰거나 같은 경로에서 실행하지 않는다. #1399는 OPEN이며 Native handoff/전체World/Viewer/publicengine/release 검증을 주장하지 않는다.

사용자의 미사용 워크트리 정리 요청을 원래 Integration userMessage `01a12824-ca5d-7c51-9837-b52cffd75e08`에서 확인했다. 채택 완료·깨끗함·현재 미사용을 확인한 #1344/#1298/#1349 managed checkout을 복구 가능한 archive로 보관 처리했다. 원래 branch ref와 필요했던 ignored 산출물 524/514/524개 및 외부 영수증을 하드링크+byte/SHA 검사로 보존했다. 현재1399 재사용 경로, 필요한 원본1279 입력, 기존 preview, dirty 및 다른 소유자 경로는 보존한다. 다른 작성자의 동시 정리도 진행됐으므로 전체 디스크 여유 증가를 Physics 삭제 결과로 단독 계산하지 않는다.

다음은 같은 #1399의 미완료 월드 검증이다. 통과한 sourcecontrols/9행 검증은 보존한다. 새 출력 경로와 충분한 저장 공간, 동일한 물리 소스·입력·규칙·수치 한도·검증 기준, 누락 없는 증거/정확한 커밋 관계를 고정한 뒤 환경 오류로 끝나지 못한 흐름을 이어간다. 저장 문제를 해결하기 위해 물리 허용 오차나 계산 한도를 바꾸지 않는다.


## 2026-10-11: #1399 구현 소스 고정, 첫 검증 시작

에이전트 3개가 계산 커널, 월드/위치 단계, 독립 참조 코드를 나눠 작성했다. Root는 실제 소스와 연결 계약을 검토하고 하네스를 작성했다. [확정된 구현 계약](Physics-Full-Pair-CPU-Position-Solver-Contract)은 코드 작성 전 `3537a684`에서 고정했다. 실제 소스 `3d7aca44` → 전체 소스 고정 `dea22d31`이며, 기준 `1614fdf9`에서 새 경로 34개만 추가했다. 소스·입력·오류·참조 핀 725개, SHA256 `06cb587957ce6fb8d6dd232b3d800ce5236c3eacb143e516d3f5e4a29d07222a`. [실제 소스 영수증](https://github.com/barocss/barocss/issues/1399#issuecomment-6101587443).

첫 네이티브 CAD/Physics 빌드와 엄격한 private TypeScript 검증을 시작했다. 이 기록은 통과 결과를 주장하지 않는다. 실제 빌드 산출물의 해시를 고정한 후 계산 커널과 원래 월드 흐름을 검증한다. 아직 새 솔버·독립 참조·월드의 수치 결과는 없다. #1384의 실패와 통합 증거는 보존했고 #1399/#1179/#660은 열린 상태다. 현재 Integration 화면·파일 검증은 #674/#1254의 별도 후속 항목이다.


## 2026-10-11: #1384 정확한 통합 확인, 다음 #1399 진행

#1384는 완료된 실험으로 마감됐다. 원본 기준 `527a4407207e32a801365f1b59c071469948aa19` → 네이티브 `a7bf69e2d7b6e75b99df7207aa91874ed71e032e`의 새 경로 98개가 통합 `4ae895123bd37238599f1ad4f6b7db2a2b8e76ba`에 한 번 반영됐다. 통합 부모는 `d71c50f46b45c12d023df870228e7bf55b14df85`다. 원본과 통합의 경로·모드·blob, 실제 통합 커밋의 증거 해시 67개와 압축 해제 후 해시 32개를 Physics가 독립 확인했다. [작성자 확인 영수증](https://github.com/barocss/barocss/issues/1384#issuecomment-6101194403). 재빌드나 수치 실험 재실행은 하지 않았다.

상태는 **merged; integration validation pending**이다. #674/#1254에서 현재 Integration 화면·저장·열기·복구 검증을 추적한다. 실제 월드 결과는 기존 **ROW_CAP NO-GO**이며 1200스텝 목표를 통과하지 못했다. #1179/#660의 엔진 목표는 열린 상태다. 원래 실패 기록과 모든 증거를 보존한다.



[계획 이슈 #1399](https://github.com/barocss/barocss/issues/1399). 부모 #1384의 실제 NO-GO는 보존한다. 아직 새 계산·코드·월드를 실행하지 않았다.

# PHYS-ENGINE-SOLVE-00: Qualify a bounded full-pair CPU position solver

**PLANNED. No new solver or World run.** Parent #1384 actual single campaign is NUMERICAL_NO_GO_ROW_CAP, all source/repeat/genuine-compiled paths identical. ALIGNED153/152accepted, OFFSET177/176, YAW180/179. All start6 rows, reach8 in3choices, then require a ninth pair: b6/b7, b5/b6, b5/b6. Hypothetical depths .028939269254203093/.024145229419428982/.03516774816887469m; previous accepted state retained. This is a real simultaneous-constraint gap, not a missing Viewer or current Root screen gate. Original #1264/#1344/#1384 scopes and failures remain immutable; #1179/#660 remain OPEN.

## Selected consumer and ownership

Root chooses ONE bounded CPU solver+originalWorld successor, not repeated8→9→12 cap patches. Only NEW `examples/physics-rigid-full-pair-position-world/**` in isolated Physics lane. Public packages/root/lock/Viewer/Integration remain with owners. Kernel/API helper functions and classes must be separate modules. Existing public Physics persistent cap4 and Viewer motion cap4 are not silently changed by this private task.

First input is the actual #1384 ALIGNED153 immutable PRE with current fresh original8rows plus current independently-confirmed ninth PRE signed row. No old failed POST becomes input axis/RHS/optimum. Native scope/full raw/hash/archive and exact #1384 adoption are code-start gates; current #674/#1254 screen/files/recovery are separate. Before code freeze complete deterministic API/algorithm/admission/rank/error/work/copy/reference/literal rules. Before any build/trial seal actual complete source/input/error/reference and measured Git SHA; then actual OWN emitted ledger before one consumer.

## Whole-row law, not whole-Gram inversion

Kernel profile initially1..9 bodies,0..36 signed rows, original inverseMass0 or[1e-6,1e6], normalunit1e-12,boundM[-10,+10]m, strict copies/staticu0/correction<=10m. Preserve old8row kernel. Minimize .5Σdynamic|u|²/inverseMass subject to ALL retained n·(uB-uA)>=boundM; only active working basis changes. Full inequalities/coefs are never removed/truncated or silently clamped. No candidate-provided preferred basis, geometry normalization, pseudoinverse or regularization.

Full Gram is PSD; rank at most24 for original8dynamic+staticfloor, not36. Use a cold bounded deterministic non-enumerating active-set/primal-dual method on independent active basis. Fully select pivot/conditioning/dependence handling, blocker/enter/leaving tie order, anti-cycle and work bound BEFORE code. Dependent consistent rows remain full constraints; inconsistent rows need an independently checked certificate. Do not invert36×36 as fullrank or reuse hinge11/12 rank assumptions.

New result/status distinguishes SOLVED, certified INFEASIBLE, NUMERIC_UNSAFE and WORK_LIMIT. No work exhaustion or singular pivot is called infeasible without proof. Freeze exact class/code/message/priority and safe-output conventions. Report actual iterations, active changes, rank checks, linear solves and constraint tests; do not invent enumeratedMasks for a non-enumerating method. Primal optimum is unique on dynamic DOF; multipliers/basis can be nonunique. Full primal/stationarity/complementarity/negative-multiplier checks retain unit-specific1e-12 and exact rational certificates separately.

## One all-pair World position phase

World profile/fixtures/commands/freeintegration/facewarm/coldedges/actual64 velocity sweeps/assembly contacts-cache-events/outerbounds/atomic copied state and point FINAL net ledger remain original. Replace ONE position phase: fresh PRE signed SAT for EVERY eligible pair (36 main), including negative gaps and touching. ONE whole problem, ONE solve, ONE freshPRE translation apply, then all36 raw+normalized nonpenetration1e-12. No growing-row retry, future failed-pair list, cumulative apply, extra velocity work or reused positional row/mask seed.

Keep native raw15axis order/cutoff/strictmin and fixed q/v/omega. Initial touch clamp versus all-pair UNCLAMPED signed gap semantics must be explicitly selected before code; do not silently change current #1384 initial clamps. Fixed-axis halfspaces are conservative translation-only constraints: physical nonoverlap may exist even when selected halfspaces are infeasible. Distant pairs can exceed old bound10m; freeze profile refusal/range policy, never clamp. Rotating poses/angle corrections/scalable broadphase beyond9body question are separate.

## Reference, numerical and actual flow

Own explicitly512-mask EXACT reference only for actual9-row start, preserving old256-mask source unchanged. For full36 use a separate cold independent Fraction algorithm and sufficient full-row KKT/rank/infeasibility proof. No2^36 enumeration or candidate workingRows/u seed for expected optimum. Expected Fraction cert0 versus actual native exact-coefficient residuals remain separate; u/objective agreement1e-12. Numerical inability is a recorded refusal, not zero output or null-as-number success.

Independent Decimal80/120 raw+normalized fresh all-pair geometry/same-axis gates1e-12/precision1e-25; finalized closure1e-12; originalWorld2mm/finite/noescape/q limits/final2s5mm/1cm/.02speeds/1deg unchanged. Hold q/v/omega/static raw bits; report rounded position/actualΔp. Per-step commands have no queue. Phase P/L1e-7 accounting includes gravity/commands/actual point endpoint net impulses and position orbital artifact; aggregate contactΔK, no individual friction work/calibrated force/isolated conservation claim.

Literal guards include9th genuine case,0/8/9/36 rows, coherent redundant/inconsistent/static/rank/conditioning/work refusal, finite/genuine singular distinction, coefficient/permutation/rowcopy/mass/error/getter/observer/output mutation, nonunique multipliers/unique u, all accepted state/cache/counters/ledger/cursor retention and late wholemovement refusal. Exact cases and solver budget are root before-code decisions, not current measurements.

After kernel start GO, SAME child consumes original ALIGNED/OFFSET/YAW1200steps/10s, same fixedSI inputs, source/distinct-repeat/genuinecompiled helper parity and firstfailure prefix. Do not create another indefinite detached discovery series or substitute synthetic guards for fullWorld1200. One affectedbuild/types/fullsources+actualemitted proof. No repair/tolerance/axis/material/basis tuning after first physical failure. Native exit0 can record NO-GO; publicWorld/Viewer/performance/release not asserted.

## Delivery sequence and future consumers

A: concrete source-backed algorithm/API/error/rank/counter/reference freeze. B: one kernel start and full-row independent proof. C: same originalWorldflow and exact native handoff/adoption. Only actualGO supports later public package adoption and existing #1310 sample contract; inspect existing assembly route before any Viewer admission Issue. Full9body bindings/SI metre→mm×1000/right-handedXYZYup/XYZW/bodyID/copies/reset semantics need an actual authorized Viewer owner contract; no dropping/batching bodies to claim9body qualification. Full engine goal stays OPEN.

Duplicate ALL-state searches: PHYS-ENGINE+solver24,active-set+physics2,position+solver96 (below100), closest1263/1264/1344/1384/1179/1310 retain their own scopes. No existing card owns this full-pair non-enumerating CPU successor. Root owns Issue/Wiki; Planner receives only newly created number/title. No productpush/PR/deploy/npm/release.

## 이번 단계에서 선택한 경계 — 새 계산은 아직 실행하지 않음

- 커널은 몸체 1~9개를 유지한다. 일반 동적 자유도는 `3 * dynamicCount`, 최대 27이다. 원래 월드의 동적 8개와 정적 바닥은 최대 24다. 이 값은 36개 제약 행의 랭크가 36이라는 뜻이 아니다.
- 월드의 모든 eligible PRE 쌍에 새 signed SAT를 한 번 적용한다. 접촉으로 검출된 쌍과 닿은 쌍도 `boundM`을 0으로 clamp하지 않는다. 기존 #1384의 초기 clamp와 다른 계약이며 그 원본은 보존한다.
- 모든 PRE 쌍을 기록한 다음, 첫 lex 순서의 `boundM`이 [-10,+10]m를 벗어나면 RANGE로 거부한다. 이 경우 솔버 호출은 0회다. 먼 쌍을 생략하거나 간격을 clamp하지 않는다.
- 명령/자유 적분/원래 속도 계산 64회/현재 점 FINAL 임펄스/캐시·이벤트/전체 이동량·원자적 커밋은 유지한다. 위치 단계만 문제 1개·솔버 1회·가상 적용 1회·전체 쌍 검사 1회·성공 시 working 적용 1회로 바꾼다.
- SOLVED, 정확한 인증서가 있는 INFEASIBLE, NUMERIC_UNSAFE, WORK_LIMIT를 구분한다. 단순히 작은 pivot이나 작업 한도 초과가 생겼다고 INFEASIBLE로 쓰지 않는다. 행·계수는 유지하고 활성 기저만 바꾼다. 일반화된 mask 카운터를 만들지 않는다.
- 첫 9행 입력은 원본 ALIGNED153의 `attempt.preBodies` raw 936B다. decoded stream offset 1,680,120B, SHA256 `5d30caf70efc657b94a7ccca9e98441d76baf3163f3723f731d773e52daabd3a`. 기존 8행과 PRE의 b6/b7 새 native query로 구성한다. 다음 query는 전체 소스 고정 뒤 첫 실행에서 계산한다. 독립 참조가 보고한 축을 candidate 입력에 쓰지 않는다.
- 데이터만 추출한 입력 recipe SHA256은 `68fe22cd23a68117c35602456c3d0e7acd9dfa2d7d799486a6b7222abbf03d8e`다. JSON의 13필드와 해당 raw 936B의 일치를 확인했다. 새 SAT·솔버·참조·월드는 실행하지 않았다.

계산법은 cold dual 활성 기저 방식으로 구체화한다. [기존 QP 구현 문서](https://search.r-project.org/CRAN/refmans/quadprog/help/solve.QP.html)는 이 계열의 참고 자료다. 그 구현을 가져오거나 같은 안정성을 입증한 상태는 아니다. 독립 참조는 입력만으로 시작하는 정확한 Phase I LP와 primal feasible-start QP를 검토한다. 최종 알고리즘·rank/dependence 인증·카운터 증가 위치·오류 우선순위·리터럴·참조 ABI는 아직 계약 고정 전이다. 이 선택을 측정된 솔버 GO로 표시하지 않는다.

## 병렬 설계 기록

[상세 source-only 설계와 남은 계약](Physics-Full-Pair-CPU-Position-Solver-Design)에 세 에이전트의 계산법, 독립 검증법, World/ABI 및 15개 core 입력군을 남겼다. Root 선택과 초안의 차이도 명시했다. 아직 새 구현이나 계산 결과는 없다.
