# Original-size capsule selected-face world transactions

## 정확한 로컬 통합 확인 — 2026-10-11

#1298, #1308, #1309는 정확한 통합 파일과 원래 증거를 확인한 뒤 범위 이슈를 마감했다. 통합 화면·저장·열기·복구는 #674/#1254에서 **merged; integration validation pending**이다. 새 수치 실행이나 브라우저 검증은 하지 않았다. #1179/#660의 전체 엔진 목표는 계속 열려 있다.

| 이슈 | 실제 통합 커밋 | 원래 파일 확인 | 보존한 결과 |
|---|---|---:|---|
| #1298 | `b69ea25d574f7af638b0456f01409fb94014eddd` | 새 파일 57개, mode/blob 일치 | 제한된 선택 면 캡슐 월드 GO |
| #1308 | `d6b552f98f4a509611ffce42a65080db063fdda0` | 새 파일 58개, mode/blob 일치 | 보관된 쌍 진단 GO |
| #1309 | `0836f3e78fcc98021b6204ba3d16cbae3f309213` | 새 파일 59개, mode/blob 일치 | 자세만 보정한 모델의 각운동량 NO-GO |

[1298 작성자 확인](https://github.com/barocss/barocss/issues/1298#issuecomment-6099168927), [1308 작성자 확인](https://github.com/barocss/barocss/issues/1308#issuecomment-6099169311), [1309 작성자 확인](https://github.com/barocss/barocss/issues/1309#issuecomment-6099168589). 각 원래 작업 공간은 같은 네이티브 HEAD이며 깨끗하다. 증거 manifest와 포함된 33/38/40개 파일 해시도 일치한다. 코드 통합은 물리 실패를 통과로 바꾸지 않는다. 외부 #1279 기록은 여전히 명시된 의존성이다.

다음 #1344·#1349의 부모 코드는 준비됐다. 현재 화면 검증을 기다릴 필요는 없다. 새 API·오류·모델·입력·독립 참조·수치 기준을 고정한 뒤 구현한다. #1349는 격리된 작업 공간 `codex/physics-hinge-velocity-1349`, 기준 `d6b552f9`에서 준비 중이다. 보조 에이전트 3개가 모델·독립 참조·검증 흐름을 나눠 설계한다. 아직 새 후보나 수치 실행은 없다.

## 최신 결과: 캡슐 월드 검증 완료 — 2026-10-10

**#1298은 제한된 선택 면 월드 검증을 통과했다.** 기준 `b8d4fb1f` → 측정 소스 `eb3cc5c1` → 네이티브 `2d0c4a2f612e8582865ff1a74a0ee03f2eeced38`이다. 로컬 커밋 3개와 새 파일 57개만 추가했다. 원래 추적 파일 10,875개는 유지했다. [네이티브 결과](https://github.com/barocss/barocss/issues/1298#issuecomment-6098426266)와 [Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6098426685)에 정확한 커밋과 범위를 남겼다. 실제 통합은 아직 확인하지 않았다.

- CAD·Physics 빌드, 엄격한 타입 검사와 한 번의 실제 검증 실행이 모두 종료 코드 0을 반환했다.
- 소스·반복·컴파일 경로마다 11개 단계가 수용됐다. 총 33개다. 24개 독립 기하 제어와 11개 비교기 제어도 통과했다. 비교기용 합성 기록은 월드 증거로 계산하지 않았다.
- 원래 캡슐의 접촉 시간은 `0.0029900000000000005 s`다. 선택 면 응답 위치 `-0.10099999999999998 m`는 기존 8회 접촉 처리 뒤 `-0.101 m`가 됐다. 실제 기록된 접촉 깊이는 `2.7755575615628914e-17 m`이며 임펄스는 0이다. 이 차이를 숨기거나 보정 경로를 건너뛰지 않았다.
- 전체 스텝과 두 반 스텝의 최종 몸체·시간·최초 접촉 시간이 일치했다. 각 스텝의 이벤트와 접촉 비율은 구분했다. 자세는 단위 자세, 각속도는 정확히 0을 유지했다. 최대 위치 오차는 `2.7755575615628914e-17 m`, 속도 오차는 `1.4601662185926434e-14 m/s`다.
- 오류·복사·폐기와 이전 수용 상태 보존을 확인했다. 생성 뒤 호출자 입력을 바꾸는 추가 복사 제어도 기존 세 경로에서 통과했다. 이 제어는 월드 스텝을 실행하지 않았다.
- 소스 해시 334개, 실제 빌드 파일 514개, 원래 증거 28개와 당시 소스 해시 276개를 확인했다. 세 경로의 4576 B 자세 자료와 10976 B 전체 수치 자료가 일치한다. 전체 수치 자료의 음의 0도 38개 보존됐다.

이번 GO는 **privateSelectedCapsuleFaceWorldGO**다. 일반 CCD, 임의 크기·회전 캡슐, 각·마찰 반응의 정확성, 공개 월드 API, 긴 시간 안정성, Viewer·비용·발행 검증은 별도다. #1298은 정확한 통합을 확인한 뒤 범위 이슈를 마감한다. 통합 화면·저장·복구는 #674/#1254에서 추적한다.

**다음 작업도 병행한다.** #1308은 소스 해시 409개를 고정했고 실제 빌드·타입 검사를 통과했다. 저장된 실패 상태 9개, 접촉 쌍 관찰 972개와 전후 관계 324개를 비교한다. 월드나 새 솔버를 실행하지 않는다. #1309의 자세 기준 코드는 작성됐다. 유효 입력에서 각운동량이 줄어들 수 있다는 해석적 예측을 발견했다. 해당 입력을 실제 후보 실행에 포함한다. 아직 #1309 측정 결과는 없다. 허용값을 바꾸거나 입력을 제외해 GO를 만들지 않는다.

## Execution started after exact CCD-00 adoption — 2026-10-10

Actual local adoption #1280 is **b8d4fb1f74e977fe25fa3a7093fa807943f207e6**, parentded1ef68. Root compared all46native/adopted modes and blobs from native6bd3376d→43ea7abc:exact46/46. Native selectednegative-Xface GO and manifestaa80b2a2 remain; original firstTS18048/guardrepair retained. This does not establish fullWorldCCD/angular/friction/publicengineGO. Current composed checks stay **merged; integration validation pending**674/1254. Historical wholeCADindex freeze is not silently rewritten or replayed.

**#1298 is implementing** in managed physics-capsule-world-1298 atb8d4fb1. [Before-code contract6097948886](https://github.com/barocss/barocss/issues/1298#issuecomment-6097948886) selects complete difference ledger and exacterrors. Three helper owners separate candidateparser/CCD/stagedworld, consumer/buildgraph/controls and independentreference. Onlynew examples/physics-rigid-capsule-face-world-reference/**; publicPhysics/root/lock/originalexamples untouched. Fullsourcefreeze/measurementcommit, affectedbuild/stricttypes, actualemittedfreeze precede ONE source/repeat/compiled-helper consumer. No numerictrial run yet.

Exactliteralbox[0,0,0]/half[.001,1,1], identity orYyaw.2; halfdt1/240 admitted besideoriginal1/120; empty/absentjoints equivalent. Preserveoriginal eightdiscretepasses afterCCD. Any actualnonzerospin/orientationchange is immediate physicalNO-GO, no reset/clamp. Full/half compare finalbody/time/firstabsoluteepisodehit withowncursors1/2, notwholelaststate. Diagnosticsnullclear andzero-timehit remain distinct. Unknownexceptions propagate; copiedobserver failures preserveacceptedstate. Nextcontact/hinge cards1308/1309 still followtheir own actualdependency availability.

Issue [#1298](https://github.com/barocss/barocss/issues/1298). Parent [#1280](Physics-Rigid-Capsule-CCD-Reference), engine#1179/family#660.

# PHYS-ENGINE-CCD-01: Qualify original-size capsule face world transactions

Status: PLANNED. #1280 selected-face native GO is retained; exact adopted source/proof and the full private world/error/difference ledger freeze are required before implementation. No world quality has been measured.

## Current facts and duplicate check

Read-only Integration snapshot on 2026-10-10: develop `201681689d398f8b2a9e3472579076c8f4fa43af`. The branch moved during the audit from `98010f830a06b61e7758d2f11ecbdee20974ac0b`. Native #1280 `43ea7abcb83475b3beee1ceafbb40e45c94c2551` is NOT an ancestor at the latter checked snapshot; exact adoption remains pending. Inherited render package.json and kiosk recordings are dirty and untouched. Repeat the ancestor/owned-blob check when choosing the new base.

Current #1280 is OPEN with native selected-face GO; #1179 and #674 remain OPEN. The #674 parallel native handoff is comment6097250045. Published Wiki checkout `/tmp/barocss-physics-wiki-814` at `32bb1022f69904ebe47987d3cee2bd8cd3c37966` records native selected-face GO and pending adoption. Earlier headings/tables still say results unmeasured; the appended executed-result section is the current evidence.

Duplicate searches: capsule and CCD in titles; configurable+sweep; capsule+world across all Issue states. Only #1280 is a current capsule CCD card. Existing CLOSED #824 covers named fast-sphere/sphere and aligned box profiles, CLOSED #1062 is the fixed 0.15/0.35 upright query, and CLOSED #1064/#1065 are controller/Viewer scopes. No separate configurable capsule sweep or capsule world-admission successor was found. Keep their accepted evidence. Do not reopen or repeat them as a new sweep campaign.

Native #1280 proves original-size face TOI and a detached fixed-orientation remaining-time response. It does NOT prove an accepted PhysicsWorld step. Public `createUprightCapsuleQuery` admits only profile `upright-capsule-box-v1`, radius0.15m/halfLength0.35m and displacement queries. It has no configurable dimensions or capsule orientation. Current `PhysicsBodyConfig` permits capsule shapes and ccd:true at the TypeScript level, but `parseBody` at validation.ts94-96 refuses capsule CCD with INVALID_CONFIG / ccd is supported for dynamic spheres or boxes only and must be true. Later `admitCcd` in ccd.ts requires a dynamic sphere for static boxes. The observed first refusal remains the validation message.

Current `createPhysicsWorld(config)` returns copied `getState()`, `step(configuredDt,commands?)`, overlap/raycast and dispose. `PhysicsState` contains stepIndex,timeSeconds,bodies,contacts,events,joints,ccdHits,pairStats. `PhysicsCcdHit` contains bodyId,fixtureId,toiFraction,normalFixtureToBody. world.ts stages copied bodies and commits them after validateResult. Its current CCD branches sweep spheres or aligned boxes before the ordinary contact solver. The current static-sphere sweep has an explicit1e-9m offset; do not import that offset into the new qualified capsule law.

## Recommended next question

Can the unchanged CAPSULE_THIN_CCD fixture be admitted and advance through the REAL staged private copy of the original world transaction, using the qualified selected negative-X face law, while preserving accepted world state on refusal?

This is the smallest next CCD composition gap. General configurable dimensions are not needed to run the original fixture. Public API expansion and arbitrary capsule sweep remain later contracts. Do not publish a public capsule CCD profile on the strength of #1280.

## Ownership and proposed private API

Physics owns ONLY NEW `examples/physics-rigid-capsule-face-world-reference/**` in a new isolated checkout. No original package, old example, root, lock, public profile or Integration edit. Suggested separate modules: profile/admission, candidate-validation, candidate-ccd, candidate-world, accepted-state observer, literal controls, source/compiled bundle, consumer and evidence/docs.

Proposed private `createCapsuleFaceCandidateWorld(config)` has the actual existing PhysicsWorld interface. The unchanged original fixture is passed without deleting ccd, resizing shapes or substituting a sphere. Original staged world/validation/CCD source can be copied into owned candidate modules with exact provenance and a reviewed minimal difference ledger. Original helpers remain imports. Candidate parser adds only the frozen capsule-CCD admission; candidate CCD adds only the qualified selected-face branch; candidate world invokes its response inside the original staging/validation/commit sequence. Do not build an unrelated simulator that merely returns PhysicsState-shaped records.

Scope: exactly one dynamic original-size capsule and one static finite box, zero gravity, no joints/sensors/large/persistent profile, identity capsule orientation, zero angular velocity, restitution0, unchanged original mass/material metadata; selected negative local X face, identity box or literal Y-yaw0.2rad. Original dimension/pose/finite-face rules apply. Only empty command arrays are admitted in this first candidate profile; proposed exact nonempty-command refusal is original PhysicsError INVALID_COMMAND / private capsule face world commands are unsupported. Freeze precise error precedence before code. All unsupported config/geometry, tangent/angular/moving-box/edge-corner/opposite-side cases refuse before commit; no contact-feature fallback.

The ordinary original discrete contact path remains visible and unmodified after the candidate CCD branch. Freeze the treatment and reporting of any tiny contact penetration/impulses. Do not silently disable response/friction or clamp position to make the world match the detached reference. If actual solver processing breaks fixed orientation or the frozen face gates, record the first physical NO-GO. Angular/contact-friction correctness is a separate qualification even if original material metadata is preserved.

## First consumer and unchanged units

Read exact `fixtures().find(f=>f.id==='CAPSULE_THIN_CCD').input` from adopted examples/physics-rigid-engine-reference/fixtures.mjs. SI metres/kg/s, right-handed XYZ/Y-up. dt=1/120s, gravity[0,0,0]. Dynamic b0 capsule radius0.1m, halfLength0.2m, centre[-0.4,0,0]m, velocity[100,0,0]m/s, mass1kg, restitution0, friction static1/dynamic0.7, ccd:true. Static floor centre[0,0,0]m, boxhalf[0.001,1,1]m, identity quaternion, original restitution/friction. No commands/randomness.

First actual consumer: construct candidate world; inspect copied state0; one genuine configured step; inspect accepted stepIndex1/time1/120, original shape/ccd bits and finite body/contact/CCD records. Target original tHit0.00299s/fraction0.3588/centre[-0.101,0,0]m/v[0,0,0]m/s/remaining0.005343333333333333s. Use actual binary inputs and independent Decimal80/120 oracle, not these rounded target literals as copied output. A private diagnostic may expose copied tHit/remaining records; those are not new public PhysicsState fields.

One full1/120 step versus two configured1/240 steps uses separate candidate worlds, then compares final accepted state and total contact time. Include at most one additional stationary step after contact to check accepted contact/rest state and clock advancement; this is a literal transaction control, not a10s stability campaign.

## Start prerequisites

1. This Issue freezes the proposed consumer and ownership. Pin the exact private API/source-difference ledger/error precedence before implementation and full source/controls before trial.
2. Actual #1280 native43ea7abc is adopted once into Integration; chosen new base contains exact selected-face source/input/error/oracle blobs and native proof. Check ancestry AND all owned path modes/blobs; do not use CLOSED status as an API gate.
3. Native #1280 selected-face GO plus manifest aa80b2a2c3dee24f9af44d6c9ac6baf364786f09a98914a4cb6c03098d1b6302 is retained. No contact-world #1264 dependency is implied.
4. Before execution, pin all candidate and reused source/build/emitted/import/error/input hashes plus Node22.22.0. Distinguish proposed API from current public API.

Source-only isolated planning can start now, using immutable native source for signatures and difference design. Candidate world implementation/numerical trial is not READY at the audited Integration snapshot. Current UI/Save/Open/recovery debt under #674 is separate and is not an extra wait after exact code adoption.

## Frozen candidate controls and error receipts

Reuse original #1280 literal original-head-on, yaw-derived head-on, initial touch/resting touch, overlap, beyond-step, zero/departing, departing-at-touch and full/two-half-step cases. Observe candidate accepted body/state and internal time diagnostics independently. Keep the unchanged public0.15/0.35query only as an own-profile/API control with nominal fraction0.2988 and private-profile refusal. Preserve original public capsule-world refusal from #1179; no redundant original world campaign is needed.

Candidate failure controls: invalid time step1/100 => original INVALID_STEP / step must equal configured fixedStepSeconds; malformed/unsupported command and angular/tangent attempt; nonfinite config/state; initial overlap; invalid/unsupported profile; copied input/state/CCD/contact arrays; disposed getState/step and idempotent disposal. For each step refusal, exact state0/previous accepted stepIndex,time,body/CCD/contact/events/rawbits remain unchanged. Expected original PhysicsError receipts and unexpected harness errors remain distinct. Initial overlap below-1e-12m uses original INITIAL_OVERLAP / Initial capsule overlaps a box. Qualified numeric failure uses NUMERIC_LIMIT / private capsule face world result is invalid. Pin new config/command messages before code; no guessed message passes as measured evidence.

Numerical gates remain #1280: Decimal80/120<=1e-25; TOI time/fraction/centre/witness/normal/membership<=1e-12; contact gap[-1e-12,+1e-12]m; post-step penetration<=1e-12m; hit-response closing residual<=1e-12m/s; tHit+remaining agrees withdt<=1e-12s, nonnegative intervals; exact fixed orientation/staticbox; full/half final centre/velocity/time<=1e-12. Preserve original mass/friction/restitution values; report all actual contact/impulse fields without asserting calibrated friction or angular laws. Exact identical-runtime source/repeat/genuine compiled-original-helper fields/errors/rawFloat64, with explicit private-source graph distinction.

## One actual native build and flow

After complete pretrial freeze: Node22.22.0; unchanged original CAD/Physics build-local helper and actual emitted declarations via owned ignored dependency lease; strict private candidate TS types. Commit measured source before the ONE source/source-repeat/genuine compiled-original-helper consumer. Use the independent #1280 scalar oracle, not the advancement result or original ternary routine as a reference. Record actual copied world accepted states/CCD/contact/clock/transaction receipts, literal half-step comparison and raw graphs. Stop at first physical gate failure; do not tune coefficients/tolerances or broaden fixtures. Compiler/harness failures retain exact first logs separately from numerical NO-GO.

## Result boundary

GO means only privateSelectedCapsuleFaceWorldGO for this original two-body fixed-orientation face profile and its transaction/time contract. `fullWorldCCDGO=false`, `configurableCapsuleSweepGO=false`, `rigidAngularResponseMeasured=false`, `contactFrictionMeasured=false`. General shapes, rotating capsule, moving fixtures, tangential/edge/corner CCD, broad body counts,10s scene stability, browser/Viewer/cost and public world admission remain later gates. Keep #1179/#660 and contact/hinge NO-GOs open. Sole Integration handles exact adoption. No product push, PR, deploy or release.

## Current decision and explicit planned errors

Root accepts this bounded successor plan. Current Integration snapshotad392f47 retains contact code availability; #1280 exact adoption must be rechecked at the chosen base, never inferred from status. This card is independent of#1264contactworld and#1294hingediagnostic.

Before code freeze constructor error precedence: original structural/type parsing errors retain existing PhysicsError code/message; otherwise unsupported private scene/profile uses INVALID_CONFIG / `private capsule face world profile is unsupported`. An admitted initial overlap uses original PhysicsError INITIAL_OVERLAP / `Initial capsule overlaps a box`. Invalid configured step retains original INVALID_STEP / `step must equal configured fixedStepSeconds`; nonempty/malformed private commands use INVALID_COMMAND / `private capsule face world commands are unsupported`. An expected unsupported current staged face/movement profile uses NUMERIC_LIMIT / `private capsule face world step is unsupported`; nonfinite unsafe law/result uses NUMERIC_LIMIT / `private capsule face world result is invalid`. Preserve original parser/query/disposal errors otherwise. Unexpected exceptions propagate. These exact planned mappings must be recorded in the copied adapter ledger and exercised with prior accepted-state retention. There is no sweep exception swallowing or sphere fallback.

The new world must expose actual accepted body/CCD/contact/event fields through the existing copied interface. Any private tHit/remaining diagnostic is copied, finite, peracceptedstep and transactionally retained onrefusal; it never extends the public PhysicsState contract. Treat source-only design as planning and native/postmerge/display/release results separately. Exact sole Integration adoption supports scoped closure with current674/1254validation pending.

## Source-only staged world design

[Full difference and transaction ledger](Physics-Capsule-Face-World-Difference-Ledger) records exactcopiedparseBody/admitCcd/stagedworld boundaries, CCDdynamic/fixtureIDmapping, unchangeddiscretecontacts, field-specificfull/halfcomparison, strictzerospinNO-GO and accepteddiagnosticretention. This resolves plannedcursor/fractioncomparison ambiguity before code. No implementation/trial yet; exact1280adoption remains required.
