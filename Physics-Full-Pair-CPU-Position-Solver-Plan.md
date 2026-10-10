# Physics full-pair CPU position solver plan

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
