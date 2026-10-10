# Coupled positional reference

Issue [#1263](https://github.com/barocss/barocss/issues/1263).

## Current status: CLOSED scoped native task — merged; integration validation pending

Parents #1252 (measured accepted-state diagnostic), #1234 (physical NO-GO), #1233 (geometry GO); engine #1179 / family #660 remain OPEN. Duplicate search for coupled position and positional constraints found no existing rigid issue for this archive and question.

### Measured gap and consumer

The owned nine-body stack scenes ALIGNED/OFFSET/YAW first exceed the frozen 2 mm penetration limit at accepted steps 81/54/65. #1252 compared 648 recorded pair observations against independent Decimal80/120; each first failure has only b0/b1 above 2 mm. Maximum original/reference depth difference is 2.3174821436877657e-16 m. This localizes an actual accepted-state constraint residual; it does not identify its historical cause.

Question: Can a simultaneous minimum-mass translation solve satisfy all frozen original contact rows in each of these three failed states, while independent all-36-pair geometry remains separated or touching? This is a detached mathematical reference, not a new world campaign or a historical phase replay. It supplies evidence for choosing the next position phase.

### Ownership, inputs and start conditions

Only NEW `examples/physics-rigid-coupled-position-reference/**` in an isolated Physics branch from immutable #1252 native86d10516858410906482397450a3b265c1a8b096. Split input validation, original-detector adapter, linear solver, independent reference, controls, consumer and evidence. No original package, producer, world, position corrector, cache, archive, root or lock edits. Integration alone writes shared develop.

Validate the entire #1234 archive (39 files /38 hashes, manifest c2f5ae3946aa06e41584f3ed2e89d39f5e5a65bc59a334b64b3bab61780268f6), #1252 evidence (30 files/29 hashes, manifest008417caebec6c3e698dfb57a03295ab2f131c2337f875ab8b74d606aa5326ef), retained source freeze and actual source/emitted dependency hashes before analysis. Consume only each graph's FIRST failed accepted state: 3 scenes × source/repeat/genuine compiled =9 original frames. Actual adopted original helpers and qualified feature selector are available. Immutable evidence can be read before sole adoption; exact parent/child adoption is required for scoped closure. Missing proof blocks execution. Unrun integrated UI alone does not block this detached work.

Use original eight 1 kg cubes, static finite floor, SI metres/kg/seconds, Y-up, exact raw 13 Float64LE fields, IDs and poses. Admit original configs and restore raw quaternion fields without normalization. Never change input orientation, velocity, angular velocity, cursor, mass, material or floor. Outputs are detached hypothetical translations only.

### Frozen mathematical contract

For each actual original non-null overlap/touch row with unit normal n from a to b and nonnegative original SAT depth d, require `(u_b-u_a) dot n >= d`. Static bodies have u=0. Include all eligible rows in original sorted pair order, with at most8 rows for this reference; unexpected count is an explicit PROFILE_LIMIT result, not silently truncated. Objective: minimize `1/2 sum(mass_i * |u_i|^2)`. No slop, inflation, damping, angular correction or warm history. Gram entries sum inverse mass times signed row-normal dot products. Position multipliers have units kg*m; they are not impulses or forces.

Bounded Float64 candidate enumerates all ≤256 active masks and solves each nonsingular active system with deterministic partial-pivot elimination. Independent Python reference uses exact Fraction arithmetic from the same binary input values and independently constructs the signed incidence/Gram system, active enumeration and translations. This exhaustive oracle is for ≤8 frozen rows, not a scalable public solver claim. Freeze exact pivot, selection, feasibility, tie, error and numeric comparison rules before trials. Invalid inputs fail before any solve; infeasible rows and degenerate candidates remain structured results; unexpected errors propagate.

Compare original row assembly bits/source-repeat-compiled equality, candidate vs exact-reference displacement/objective/KKT certificates. Candidate primal violation, negative multiplier and complementarity residual ≤1e-12 in their stated units; displacement error ≤1e-12 m and objective error ≤1e-12 kg*m². Inspect normals, active rows and mass-weighted norm separately. Candidate correction remains finite and ≤original 10 m safety bound. Apply u only to detached copied positions. Independently evaluate ALL36 pairs with the existing high-precision raw/normalized quaternion SAT reference; maximum post-translation penetration ≤1e-9 m, convention/depth error ≤1e-12 m, precision80/120 ≤1e-25 m; floor is unchanged and contained. These thresholds are frozen proposed gates, not measured results.

### Required verification and outputs

Original affected CAD/Physics build, strict adapter types, independent analytical controls: unconstrained/no-overlap, single static support, equal and unequal masses, a multi-row supported chain, orthogonal rows, inactive redundant row, duplicate singular rows, incompatible constraints, nonfinite/invalid masses/normals and over-limit rows. Retain exact original typed admission/copy/source/archive refusals. Freeze literal controls and full consumer/hash/error contract before execution.

One root source/repeat/genuine-compiled consumer over9frames. Record raw frame hash, actual row IDs/normals/depths, candidate and exact active masks/multipliers/translations/objective/KKT, every all-pair post-geometry report, unchanged raw input hashes, graph/source provenance and all refusal controls. A failed gate preserves its result and gives NO-GO; do not retune parameters, add repeated projection/sweeps or re-run the parent world. No refinement, speed, Chrome, Viewer or calibrated-material claim follows.

GO means only this bounded detached reference passes both linear certificates and nonlinear geometry gates. It permits preparation of a separately frozen world-position consumer, not full-world/public API GO. NO-GO determines the next smallest question from retained evidence. #1179/#660 remain OPEN.

### Delivery

Record measured/native source and exact sole adoption separately. Close this scoped reference only after required actual native proof and exact adoption; track current #674/#1254 unrun composed checks as `merged; integration validation pending`. Planner receives only this new number/title. No product push, PR, deploy, package publication or release.

## #1263 네이티브 위치 참조 검증 통과

[실행 결과6096998938](https://github.com/barocss/barocss/issues/1263#issuecomment-6096998938). 기준86d10516 → 측정a59b0967c80fa36a9f9642e30788dc9efd3beb1d → 네이티브e68e7ad8d293113b7a9b9d8034b462b7029f0057. 로컬 커밋3개, 신규 소유 파일53개다. CAD·Physics빌드, 타입 검사, 한 번의 소비자 실행은 모두 종료코드0이다. 정확한 병합은 아직 확인하지 않았다.

원래 자료39파일/609상태와 진단 자료30파일을 검증했다. 기록된 실패 상태9개에서 원래 쌍324개와 위치 이동 후 쌍324개를 검사했다. 각 장면은 접촉 행8개, 활성 마스크255다. 소스·반복 소스·실제 빌드 의존성의 원시 비트와 결과가 일치했다. 원래 속도·회전·재질·바닥은 유지했다. 새 월드는 실행하지 않았다.

| 장면 | 최대 위치 이동(m) | 이동 후 모든36쌍의 최대 침투(m) |
|---|---|---|
|ALIGNED81|0.00537652504602706|1.250378878601384e-16|
|OFFSET54|0.005465161812547457|1.6373873695002593e-16|
|YAW65|0.004789861514866403|1.4192289626294355e-16|

Float64와 정확한 유리수 참조의 최대 위치 차이는1.3877787807814457e-17m다. 제약 위반9.974659986866641e-18m, 음수 승수0, 상보성 오차2.9267470739365505e-19kg*m², 정상 조건 오차0이다. 독립 참조의 정확한 인증값과 Gram 일관성은0이다. 정밀도80/120차이≤3.9349452647928925e-79m다. 승수kg*m는 힘이나 충격량이 아니다. 각그래프에서 선형 사례17개와 기존형상·복사·오류·자료 검사가 통과했다. 증거40파일/39해시, manifest40627f1fa49025ba1c71df02d37c31edb89b1aaeb0edbb8fa96aa83c845a22ce다.

**통과 범위는 기록된 세 상태의 독립 위치 참조다.** #1234월드 품질NO-GO는 유지한다. 10초 안정성·정착·시간 간격·비용·Chrome·Viewer·공개 엔진은 아직 통과하지 않았다. 다음#1264의 수학 참조 조건은 충족했다. 실제 인터페이스 병합과 별도 월드 계약 고정 후 구현한다. 현재#674/#1254의 화면·파일 검증은 따로 추적한다. #1179/#660은OPEN이다.

사용자 지시에 따라 독립 강체 작업을 병렬로 준비한다. 두 분리 동적 힌지 쌍과 빠른 캡슐은#1179에서 실제 입력 거부가 확인된 다른 요구사항이다. 각각 기존 이슈 중복·현재API·독립 검증 기준을 확인하고, 개별 이슈와 소유 경로를 고정한 뒤 별도 작업 공간에서 구현한다. 이 준비는 모델 통과나 구현 완료를 뜻하지 않는다.

## Scoped native completion and exact local adoption confirmed

Native `e68e7ad8d293113b7a9b9d8034b462b7029f0057` is second parent of local merge `201681689d398f8b2a9e3472579076c8f4fa43af`. Both merges/ancestors and all 53 owned final modes/blobs were checked against actual Integration `6825189972fc21c015fe5c1cf2ccf708e2ffbb21`; they match. Base `86d10516858410906482397450a3b265c1a8b096` is the original native delta parent. No product push or PR.

Detached reference GO applies only to the three recorded failed states. All 36 pair geometry and exact certificates passed; multipliers are not forces. No 10 s world quality claim.

Status: **merged; integration validation pending**. Required composed screen, Save/Open and recovery follow-ups remain in #674/#1254. This closes only the stated native experiment/diagnostic scope under the current owner policy. #1179/#660 remain OPEN. Next #1264 now has the adopted code dependencies; it requires its own frozen source and original full world quality gates.
