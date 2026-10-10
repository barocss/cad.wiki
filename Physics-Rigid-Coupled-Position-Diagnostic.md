# PHYS-ENGINE-CONTACT-13: Diagnose new overlaps after coupled position correction

## 정확한 로컬 통합 확인 — 2026-10-11

#1298, #1308, #1309는 정확한 통합 파일과 원래 증거를 확인한 뒤 범위 이슈를 마감했다. 통합 화면·저장·열기·복구는 #674/#1254에서 **merged; integration validation pending**이다. 새 수치 실행이나 브라우저 검증은 하지 않았다. #1179/#660의 전체 엔진 목표는 계속 열려 있다.

| 이슈 | 실제 통합 커밋 | 원래 파일 확인 | 보존한 결과 |
|---|---|---:|---|
| #1298 | `b69ea25d574f7af638b0456f01409fb94014eddd` | 새 파일 57개, mode/blob 일치 | 제한된 선택 면 캡슐 월드 GO |
| #1308 | `d6b552f98f4a509611ffce42a65080db063fdda0` | 새 파일 58개, mode/blob 일치 | 보관된 쌍 진단 GO |
| #1309 | `0836f3e78fcc98021b6204ba3d16cbae3f309213` | 새 파일 59개, mode/blob 일치 | 자세만 보정한 모델의 각운동량 NO-GO |

[1298 작성자 확인](https://github.com/barocss/barocss/issues/1298#issuecomment-6099168927), [1308 작성자 확인](https://github.com/barocss/barocss/issues/1308#issuecomment-6099169311), [1309 작성자 확인](https://github.com/barocss/barocss/issues/1309#issuecomment-6099168589). 각 원래 작업 공간은 같은 네이티브 HEAD이며 깨끗하다. 증거 manifest와 포함된 33/38/40개 파일 해시도 일치한다. 코드 통합은 물리 실패를 통과로 바꾸지 않는다. 외부 #1279 기록은 여전히 명시된 의존성이다.

다음 #1344·#1349의 부모 코드는 준비됐다. 현재 화면 검증을 기다릴 필요는 없다. 새 API·오류·모델·입력·독립 참조·수치 기준을 고정한 뒤 구현한다. #1349는 격리된 작업 공간 `codex/physics-hinge-velocity-1349`, 기준 `d6b552f9`에서 준비 중이다. 보조 에이전트 3개가 모델·독립 참조·검증 흐름을 나눠 설계한다. 아직 새 후보나 수치 실행은 없다.

## 분리 간격 진단 완료와 다음 계약 — 2026-10-11

**#1308 진단 검증을 통과했다.** 기준 `63d20195` → 측정 `3f66079c` → 네이티브 `5f9444606dac11dc8087c3073c42cfb574a831a5`다. 로컬 커밋 2개와 새 파일 58개다. [실제 결과](https://github.com/barocss/barocss/issues/1308#issuecomment-6098751069)와 [Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6098751497)에 증거와 정확한 범위를 기록했다. 정확한 통합은 아직 확인하지 않았다.

972개 쌍 관찰, 324개 전후 관계와 9개 Fraction 참조가 세 실행 경로에서 일치했다. ALIGNED의 `b4/b5`, OFFSET·YAW의 `b1/b2`는 보정 전 독립 기하 계산에서 분리돼 있었고 현재 솔버 행에 없었다. 기록된 이동 후 깊이는 각각 `0.0034315556403973985`, `0.0021964824677117244`, `0.0021317300099907652 m`다. 이 쌍들은 이전 단계 행에는 있었다. OFFSET의 선택 축은 같지만 동률 축 집합은 줄었다. 전체 축·쌍·반올림 관계를 기록했다. 진단 GO가 월드 통과를 뜻하지 않는다.

**다음 #1344를 계획 상태로 만들었다.** [음의 분리 간격 참조 계약](Physics-Rigid-Signed-Separation-Reference)은 현재 접촉 행에 보정 후 겹친 누락 쌍을 더한다. 2 mm 미만 쌍도 포함하므로 행 수는 `6+2`, `6+2`, `7+1`이다. 원래 8행 한도를 유지한다. 선택은 이미 기록된 실패 결과를 이용하는 사후 선택이다. 실제 월드의 미래 접촉 예측으로 표시하지 않는다.

원래 비음수 깊이 솔버는 유지한다. 새 `boundM` 서명과 새 분리 쌍 SAT 조회를 별도 소스에서 정의한다. 새 조회는 현재 자세에서 축·간격을 계산한다. 이전 접촉 법선이나 참조 계산기의 답을 후보 입력으로 사용하지 않는다. 세 입력의 가상 결과에서 전체 36쌍의 침투가 `1e-12 m` 이하인지 검사하는 목표를 고정했다. 아직 측정하지 않았다.

#1344는 정확한 #1308 통합과 새 API·소스·입력·오류·참조 고정 뒤 시작한다. Viewer·비용·공개 솔버·실제 월드와 발행은 별도다. Planner에는 #1344 번호와 제목만 알렸다. #1309는 별도 소스와 참조를 고정했으며, 타입 설정·타입 좁히기의 원래 실패를 보관하고 실제 수치 실행 전 검사를 진행 중이다.

## 병행 구현: 캡슐 월드와 접촉 진단 — 2026-10-10

- **#1298 캡슐 월드:** 캡슐 입력 처리, CCD 연결, 월드 상태 커밋과 독립 비교기 소스를 작성했다. 소스 비교에서 원래 8회 접촉 처리, 이벤트와 쿼리가 유지됨을 확인했다. 실행 도구를 완성한 뒤 전체 소스를 고정하고 빌드와 실제 수치 흐름을 실행한다. 아직 실행 결과는 없다.
- **#1308 접촉 진단:** 별도 작업 공간 `physics-coupled-diagnostic-1308`에서 구현을 시작했다. 기준 커밋은 `63d20195a9d980a31930c682ed56e8be87d5a11f`다. [구현 전 계약](https://github.com/barocss/barocss/issues/1308#issuecomment-6098086649)에 파일 소유권과 검증 조건을 고정했다. 원래 실패 상태 9개를 복원하고, 각 상태의 36개 쌍을 비교한다. 월드나 솔버를 다시 실행하지 않는다.
- **#1308 입력 증거:** 원래 #1264 파일 86개가 통합 커밋과 일치한다. 증거 파일 63개의 바이트·해시와 압축 해제 해시, 당시 소스 해시 356개를 확인했다. 현재 CAD 진입 파일에 새 export가 추가된 차이는 기록했다. 기존 해시를 바꾸지 않았다.
- **에이전트 소유권:** 한 에이전트는 #1298 실행 도구를 완성한다. 다른 두 에이전트는 #1308 상태 복원·비교 흐름과 독립 수치 참조를 나눠 작성한다. 주 에이전트는 전체 소스 고정, 실제 빌드·실행, 증거와 위키를 맡는다. 서로의 파일을 수정하지 않는다.

#1264의 2 mm 침투 실패와 #1294의 진단 전용 GO는 유지한다. 각 후속 이슈의 전체 소스·입력·오류·참조를 고정하기 전에는 수치 검증을 실행하지 않는다. 통합 화면·저장·복구 검증은 #674/#1254에서 별도로 추적한다. 현재 상태는 **merged; integration validation pending**이며 발행 결과가 아니다.

## Scoped dependency delivery checkpoint — 2026-10-10

#1280 is CLOSED after exactlocaladoptionb8d4fb1f74e977fe25fa3a7093fa807943f207e6. Root independentlyverified46/46native modes/blobs and28artifacthashes plus276historicalsourcepins. [Canonicalclosure6097962677](https://github.com/barocss/barocss/issues/1280#issuecomment-6097962677) preserves selectedfaceGO and firstcompilerrepair; #1298 isimplementingunder[6097948886](https://github.com/barocss/barocss/issues/1298#issuecomment-6097948886).

#1264 is CLOSED after exactlocaladoption41d3bf353078cdad5cb1c0cdbd99b972e0eb79cc, parent239c64ee. Root independentlycompared86/86native modes/blobs from20168168→d2e6f59a; current18a30a46 retainsadoption. [Canonicalclosure6097974561](https://github.com/barocss/barocss/issues/1264#issuecomment-6097974561) retains physicalNUMERICAL_NO_GO atALIGNED5/OFFSET3/YAW4 andalloriginal2mmgates. #1308 archiveddiagnostic canstartafterits ownfullsource/input/errorfreeze; itdoesnotneedanotherparentworldcampaign. This closureiscompletedboundedexperimentdelivery, notsolverrepair/worldGO.

Both scopedadoptions are **merged; integration validation pending**674/1254. No currentproducerreplay, integratedscreen/file/recovery, force/cost/refinement/publicengine or releaseclaim. Existing1308/1309/1298contracts remainseparate; noduplicateIssue ornewPlannerapprovalgate.

Status: PLANNED. Measured1264nativeNO-GO supplies archive inputs. Exact1264adoption and full diagnostic source/input/error freeze are start conditions. No new solver law or world trial is authorized.

## Measured gap

#1264 native d2e6f59aaa30164db4eb8ae971c1d03b5c2c86be, measured source ecc4dccc7a50a5753c236647be3b491a4fafd3fa, base201681689d398f8b2a9e3472579076c8f4fa43af. Manifest327ab9e319b9d7e2e3d63309fef682216751fe8d88cc7208bb730e25606d473f. Original CAD/Physics build, strict types and one consumer exited0; all graphs/raw/counters/controls/references agree. Real physical2mmNO-GO: ALIGNED5/.0034315556403973985m, OFFSET3/.0021964824677117244m, YAW4/.0021317300099907652m. No refinement/cost/Chrome/tuning followed.

All12reached coupled solves pergraph agree with the independent Fraction certificates. The coupled phase preserved orientation, linear/angular velocity, original mass/material and static floor. Thus a passing frozen linear row certificate did not establish accepted-world pair quality.

Read-only existing archive observations at the first failure:
- ALIGNED5: all36pairs tested,6rows (activeMask63). b4/b5 and b6/b7 were present in the previous8-row phase but absent from this phase problem. Recorded Y translations: b4 +.0034431533800781938m; b5 -.000019967280445796445m. The relative Y closing caused by these recorded translations is 0.00346312066052399m.
- OFFSET3: all36pairs tested,6rows (activeMask63). b1/b2 and b6/b7 were present in the previous8-row phase but absent from this phase problem. Recorded Y translations: b1 +.001191774997754245m; b2 -.0010057491562320505m. Relative Y closing is 0.0021975241539862952m.
- YAW4: all36pairs tested,7rows (activeMask127). b1/b2 was present in the previous8-row phase but absent here. Recorded Y translations: b1 +.000738932956072499m; b2 -.0014091792808358448m. Relative Y closing is 0.002148112236908344m.

These are archive fields and arithmetic, not newly executed SAT measurements. The recorded independent observer reports aggregate maximum penetration and overlapWithoutContactCount2/2/1, but does not identify the maximum pair. Hypothesis: a simultaneous correction of present contact rows consumes the separation of absent rows and creates new overlap. Exact failing pair, signed gap and selected axis still need independent archived-pose diagnosis. Do not label an absent row a bug: the frozen1264profile deliberately included only non-null detects.

## Smallest next question

On the three first failed archived states, which of the36pairs changed from non-contact before the coupled phase to post-phase overlap? Does each failed post-pair already belong to the solved rows or was it absent? Can the exact recorded translations and fixed orientations explain its signed SAT gap change without any hidden velocity/cache/world replay?

This is a diagnostic first. Do not increase the8-row cap, add a position sweep, retain stale contacts, inflate geometry or clamp motion before the archived relationship is measured.

## Existing cards and ownership

Duplicate search coupled+diagnostic and position+coverage found no separate current row-coverage diagnosis. CLOSED1252 diagnoses the old1234accepted-state failure archive, not this1264pre-phase/problem/final-state archive. CLOSED1263 qualifies detached linear solves; current1264is world qualification. Reuse their original helpers and proof within scope, do not repeat their campaigns. Root should repeat the duplicate check when adopting this draft.

Proposed ONLY NEW `examples/physics-rigid-coupled-position-diagnostic/**`, in a fresh isolated Physics checkout after exact1264native adoption/blobs are verified. Keep original1264/source/archive, parent packages/examples/root/lock and Integration untouched. Root owns Issue/Wiki/serial handoff. Source-only contract preparation may start from immutable native interfaces after root adopts the draft; numerical archived-pose comparison requires full source/input/error/import freeze. Deferred current674/UI acceptance is not an extra code wait.

## Inputs, units and archive contract

Read only committed1264manifest/provenance, threegraphs/three scene reports and accepted/working13Float64LE archives. Verify every compressed and decompressed hash, exact file set, measured source/base/graph/scene IDs/layout and lengths before restoring bodies. Preserve signed zeros. Validate stable IDs and all original shape/mass/material/static-floor fields against frozen fixtures; do not infer inverse mass or poses from rounded prose.

For eachscene restore exactly three frames around first failure: previous accepted state at step4/2/3, pre-coupled working state of attempted5/3/4 and final accepted first-failed state5/3/4. Three scenes×3frames=9frames,36pairs perframe=324observations pergraph. Compare all three original graphs; no new world/step, no replay of hidden cache/velocity phases or contact-force calibration. Retain copied original row problem, translations/multipliers/certificates and cursor. Orientation/velocity/material/static data must match across the pre/final coupled boundary exactly.

Use SI metres/kg/s, original Y-up scene, original finitefloor/cubes. Pair order follows stable original IDs. Position multipliers kg*m, not N or Ns.

## Independent and original read-only observations

Reuse actual original collision.detect on detached restored original bodies as a named source/compiled helper control. Independently decode raw binary64 inputs with Decimal80/120 and compute all OBB SAT axes (six face axes and every nonzero edge cross-axis) with containment/escape depth, finitefloor geometry and fixed actual quaternions. No radius inflation, infinite-floor plane, unique-axis assumption or almost-parallel axis deletion. Record tied minimum axes explicitly. Do not use original detector depth as the independent answer.

For eachpair/frame record independent signed SAT margin and nonnegative depth, original detect presence/normal/depth and tolerance comparison. For eachsolved row record its copied normal/depth, n·(u_b-u_a)-d, multipliers and original Fraction certificate. For every omitted pair record pre/final sign and signed-gap/depth change. A post-overlap candidate must be independently attributed by pair, not guessed from aggregate maxima.

Where the same fixed axis is admissible, compare directional gap change with n·(u_b-u_a); record any minimizing-axis change and witness/tie ambiguity separately. No active-set reconstruction, alternate solve or hypothetical changed row set is needed in this diagnostic.

## Gates and receipts to freeze

Preserve original parent archive/hash/body/copy/error checks. Decimal80/120 gap/depth difference<=1e-25m; original detector versus independent normalized/raw comparison<=1e-12m for both conventions, following parent1252/1263policies. Expected physical postpenetration>2mm is retained as evidence, not rejected as diagnostic failure. Fraction recorded solution/certificate checks remain original1e-12 gates and exact reference certificate0. Reject corrupt/missing/extra archive files, ID/order/layout/nonfinite/raw mismatch, changed source hash, malformed copied row/certificate; preserve source and prior results. Unknown harness errors propagate separately.

Diagnostic GO means the archive is authentic and per-pair/pre-post/linear relationships resolve and agree. It does not mean worldGO, a correct new solver or calibrated forces. If exact geometry/reference cannot resolve, retain INCONCLUSIVE/EXECUTION_FAILURE with the exact gap.

After full freeze: original affected CAD/Physics build and strict adapter type check; one archived source/source-repeat/genuine compiled-original-helper comparison, all bytes/fields/results/error/copy receipts. Independent references remain separate. Save literal per-pair rows, extrema/ties, original/reference disagreements and exact archive provenance. No PhysicsWorld creation/step, browser, timing, coefficient/cap/tolerance tuning, new solver or public API. No product push, PR, deploy or release.

## Decision rule

If failures are absent-row overlaps caused by the recorded simultaneous translations, the next model contract must account for separation constraints and possible active-set/row-cap changes. The current8-rowGO does not justify quietly adding all36rows. If failures occur in solved rows despite certified residuals, diagnose normal/geometry/decode/reference correspondence first. Do not choose either repair before this archived diagnosis resolves. Keep1264physicalNO-GO,1263detachedGO and1179/660OPEN limits distinct.


Issue [#1308](https://github.com/barocss/barocss/issues/1308). Exact parent adoption remainspending; source-only implementation split planning is allowed. No archived numeric trial hasrun for this successor.

## Parallel implementation ownership

[Detailed split plan](Physics-Coupled-Diagnostic-Parallel-Plan) pins reusable unchanged adapters/references, newmanifest/framevalidator boundaries,324observationspergraph and independentworkerprotocol. Lead ownsarchive/frame/coverage/bundle/consumer modules; separateworkerowns coverage-reference.py/reference-controls.mjs. Root ownsfreeze/evidence/Issue/Wiki; a separate reviewer checksoriginal/reference/copy rules. This is source-only planning, no newtrial.

## Pair transition attribution frozen before implementation

Retain the same9frame/324pair-pergraph scope. For EVERY pair, distinguish independently overlapping beforephase from detectorabsence; an omitted row does not prove separation or newlycreatedoverlap. Record allfailedpairs and allminimizing/tiedSATaxes, detectorbranch/axis changes and unresolvedattribution. Decode actualbinaryprePosition, nominaltranslation and postPosition separately; compare the roundedprePosition+u with the actual accepted displacement before explaining a signedgap change. No newworldreplay, largerrowcap or solverchange. [Read-only contract audit](https://github.com/barocss/barocss/issues/1308#issuecomment-6097643878).

Adoptedavailability is verified by exactreceipt/topology/ownedmodes-and-blobs at the chosenbase. A nativeancestor is not the only possible adoption relation: soleIntegration may apply a one-parentpatch. Neither closedIssue nor nativeworktree availability alone proves adoptedAPI.
