## #826 독립 soft-block 결과 — 강체 엔진 GO와 구분

[계산량 실험](Physics-Soft-Block-Budget-Native-Result)의8×16은480단계/4초를 완료했지만 최대 edge신장32.890%가25% 기준을 넘었다. 기존8×8의30.226%보다 큰 결과다. localvolume오차와CPU비용이 통과해도 해당 모델은NO_GO다. 이 독립 자료는 재사용 가능한 강체 엔진, 접촉·관절 조합 또는Box3D 수준 품질을 증명하지 않는다. 다음법칙/프로파일의 선택 전에는 공개soft-body를 구현하지 않는다.

# 현재 목표와 상태 — 2026-10-11

목표는 **렌더러와 독립된, 재사용 가능한 3D 강체 월드**다. 한 공개 World에서 접촉·관절·빠른 물체를 함께 구성하고, 실패하면 마지막 승인 상태를 유지해야 한다. Box3D는 기능과 품질의 비교 기준이다. 현재 동등한 엔진이나 성능을 입증한 상태는 아니다.

| 항목 | 현재 확인된 결과 | 남은 조건 |
| --- | --- | --- |
| 지정된 두 힌지 쌍 | private World 소스·반복·실제 컴파일 경로에서 각각1,200단계/10초 통과. native f40123da. | 정확한 코드 채택. 공개 World는 원래4물체/2관절 구성을 아직 거절한다. |
| 기록 재생 화면 | source·compiled Viewer의 실제 자세·픽셀·재생·복구·자원 해제 통과. 실행9330df8f, 증거ba4f0683. | 현재 Integration 화면·저장·열기·복구는 별도#674/#1254. |
| 스택 접촉 안정성 | #1399 원래 장면의 이동·기울기·유한 바닥 실패를 보존. 물리 품질 NO-GO. | 지지·회전·접촉 간격·lever-arm의 원인을 구분하고, 새 모델 계약과 독립 참조 GO 후 구현. |
| 재사용 가능한 공개 엔진 | #1179/#660 OPEN. 제한된 프로파일의 결과만 있다. | 접촉/관절 조합, 충돌 형상 범위, CCD, 재현성,16→256→1,024물체 비용 기준을 순서대로 검증. |

[최근 실제 World 결과](Physics-Hinge-World-Native-Result), [기록 Viewer 결과](Physics-Hinge-World-Recorded-Viewer-Result), [스택 안정성 질문](Physics-Rigid-Stack-Stability-Gap), [엔진 목표 계약](Physics-3D-Engine-Target), [상위 이슈#1179](https://github.com/barocss/barocss/issues/1179).

현재 관찰 Integrationddbd947에는 f401의 정확한 채택이 아직 없다. 화면 검증만을 이유로 코드 시작을 막지 않는다. 모델 GO·필요한 인터페이스·소유 경로와 각 이슈의 시작 조건은 계속 필요하다. 완료한 실험을 반복하거나 기준을 낮춰 통과로 만들지 않는다.

## 다음 공개 엔진 작업: #1489 — 계획

[공개 분리 힌지 계약](Physics-Public-Disjoint-Hinge-Plan)을 새 [#1489](https://github.com/barocss/barocss/issues/1489)로 만들었다. 중복 검색에서 공개 HINGE2 입력·단계 채택 이슈는 찾지 못했다. #1279는 private 참조, #1073은 단일 관절 Viewer이므로 대체하지 않는다.

첫 소비자는 공개 createPhysicsWorld다. 원래4구체/2관절의 물리 값과 상한을 유지한다. 이름과 입력 순서를 바꾼 구성의 지원은 아직 미측정이며, 별도 제한된 모델·매핑 검증을 먼저 요구한다. 제품 솔버에 실험 fixture ID를 하드코딩하지 않는다. 기존 단일 관절·고정/정적 경로는 유지한다. 연결된 관절망·임의 좌표/질량·접촉 혼합·CCD·규모 확대는 다음 모델 계약이다.

실제 f401 채택, public ABI·단계·명령·오류·참조·실행 전 전체 소스/산출물 고정 후에만 구현과 새 실행을 시작한다. 현재는 계약 준비다. 일반 파서 상한32물체/8관절을 지원 실적으로 표시하지 않는다. Planner에는 새 번호와 제목만 전달했다.

## 2026-10-11 공개 World 계약과 후속 화면 준비

[CPU #1489의 선택 준비](Physics-Public-Disjoint-Hinge-Selected-Preparation)에 기하 역할/입력 인덱스, 빈 명령만 허용하는 범위, 새 오류2개와 기존 오류 우선순위, raw/인증 재사용, legacy 비교, copied state/질의/dispose, 내부 cap guard와 실제 public 실패의 차이, 자료424MiB 상한을 기록했다. 세 에이전트가 작성했고 Root가 충돌을 정리했다. 새 수치·공개 구현은 아직0회다.

실제 private World는 두 쌍 사이의 접촉 hit를 거절한다. 기존 numerical GO를 접촉/관절 조합 GO로 올리지 않는다. 현재 관찰 Integration9ee8bfce에는 원래World 경로가0개이고 f401 ancestry도 없다. 화면 대기는 제외하고 정확한 코드/모델 조건을 유지한다.

후속 [실시간 공개 Viewer #1490](Physics-Public-Disjoint-Hinge-Viewer-Plan)을 만들었다. 공개World의 실제 승인 상태를 표시하고, 물리 승인과 화면 확인을 분리한다. #1489 실제 GO/채택 전에는 구현하지 않는다. 기존 기록Viewer와1073 단일관절과는 다른 소비자다. Planner에는 새 번호/제목만 전달했다. GPU는 기존 공개Viewer 경로를 재사용하며 새 GPU Physics를 주장하지 않는다.

## #1489 저장 입력과 독립 참조 준비 완료

[선택한3개 입력 인증](Physics-Public-Disjoint-Hinge-Saved-Input-Authentication)이 통과했다. FIRST의 비대칭 과거 내부 입력과 LIMIT/FINAL의 source cursor·raw·기존 부모 증거 위치를 분리했다. [선택 참조 계약](Physics-Public-Disjoint-Hinge-Saved-Reference-Contract)은 actual보다 먼저 원래 whole independent80/120 예상값을 계산한다. 새 native phase는 POSTCONTACT projection/report만 수행하는 계획이다. 원래 reply는 historical proof이며 새 계산으로 표시하지 않는다. 새 public numeric 메시지와 내부 모듈 경계도 고정했다. 이 완료는 DATA/계약 준비이며 #1489/#1490의 모델·구현 GO가 아니다. 새 World/model/reference/build/browser는0회다.

## 이전 준비와 실행 기록

아래의 미측정·OPEN·채택 대기 표시는 각 기록 당시의 상태다. 현재 결과는 위 표와 연결된 최신 결과를 따른다. 기존 최초 실패와 원래 자료는 유지한다.

## 2026-10-11: 다음 강체 소비자 계약 선택

다음 HINGE2 World의 [상세 준비 선택](Physics-Hinge-Two-Body-Pair-World-Selected-Preparation)을 기존 #1179에 연결했다. 분리 보고14개×3경로의 통과와 실제1,200단계 World 품질은 다르다. 현재 exact native adoption 확인 전이며 World 결과는 미측정이다. 아래 범용 강체 목표·성능·접촉/관절 조합·Viewer·발행 기준은 유지한다.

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

## 실제 월드 NO-GO와 다음 CPU 솔버 — 2026-10-11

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

#1399는 실제 부모 코드를 사용할 수 있다. [전체 쌍 CPU 위치 솔버 계획](Physics-Full-Pair-CPU-Position-Solver-Plan)의 계산법·랭크/거부 처리, 독립 Fraction 검증법, 월드/입출력 계약을 에이전트 3개가 병렬로 구체화한다. 구현 전에 새 알고리즘·오류·리터럴·작업 한도·참조 계약을 고정한다. 구현 후 전체 실제 소스와 실제 빌드 산출물을 첫 소비자 실행 전에 고정한다. 화면 검증 대기로 코드 작업을 막지 않는다. 아직 새 솔버나 월드 결과는 없다. [상세 병렬 설계](Physics-Full-Pair-CPU-Position-Solver-Design)에 계산법·독립 검증법·입력군·남은 계약을 기록했다.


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

## 최신 통합 확인 — 2026-10-11

#1344와 #1349의 지정 범위 이슈를 마감했다. #1344는 `1a4278a8fc4a1e84cbf73591027f55e591678571`에 새 파일 90개가, #1349는 `527a4407207e32a801365f1b59c071469948aa19`에 새 파일 71개가 정확히 반영됐다. 각 통합 커밋의 실제 부모, 전체 변경 경로·모드·blob과 현재 develop의 포함 관계를 확인했다. 검증 자료 64개/47개와 gzip 해제 해시 15개/7개도 일치한다. 수치 실험을 재실행하지 않았다.

[접촉 모델 통합 확인](https://github.com/barocss/barocss/issues/1344#issuecomment-6100493749), [힌지 모델 통합 확인](https://github.com/barocss/barocss/issues/1349#issuecomment-6100494015). 상태는 **merged; integration validation pending**이다. 기존 #1264/#1279/#1309의 물리 실패와 처음 발생한 타입·가드 오류는 보존했다. 현재 Root 화면·저장·열기·복구는 #674/#1254의 별도 검증이다.

다음 #1384는 실제 통합된 접촉 모델을 사용할 수 있다. 격리 브랜치 `codex/physics-signed-closure-world-1384`의 기준은 `527a4407`이다. 에이전트 3개가 정확한 API·단계·트랜잭션, 행 선택·오류·리터럴, 독립 참조·실제 점 임펄스 기록을 나눠 준비한다. 원래 명령은 스텝 입력이며 기존 명령 큐는 없다. 원래 64회 속도 계산과 한 번의 위치 단계를 유지한다. 아직 새 월드 계산을 실행하지 않았다. 모든 계약을 고정한 뒤 소스를 작성하고 전체 실제 소스·참조를 첫 빌드 전에 고정한다.

기존 #1179 힌지 준비도 통합된 #1349를 사용할 수 있다. 원래 외부 #1279 보관 경로와 모터·보고 단위·상한 계약은 계속 필요하다. 이번 통합은 실제 월드·모터·하중·10초·Viewer·공개 엔진·발행 통과를 뜻하지 않는다.

# Physics 3D engine target

## #1344 실제 분리 간격 참조 GO와 다음 월드 — 2026-10-11

**#1344의 지정된 과거 입력 검증이 통과했다.** 기준 `d6b552f9` → 원형 `4db625ff` → 전체 소스 `8a9ec82c` → 제어 검사 수정 `76236492` → 기록 표기 `44262cc2` → 두 몸체 전송 형식 수정·측정 `a67f30a0` → 네이티브 `2ef09ad2ac481bbe5c84ff7850c54115a69fc655`다. 커밋 6개와 새 파일 90개만 추가했고, 원래 추적 파일 11,359개의 mode/blob를 유지했다. [실제 결과](https://github.com/barocss/barocss/issues/1344#issuecomment-6100225725), [통합 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6100225967)에 증거와 범위를 남겼다. 정확한 통합은 아직 확인하지 않았다.

ALIGNED5·OFFSET3·YAW4의 보관된 PRE 위치에서 기존 6·6·7행에 누락 쌍 2·2·1개를 더해 각각 8행으로 풀었다. 새 행의 법선과 음의 간격은 PRE 자세의 새 조회에서 계산했다. 실패 후 쌍 목록은 **사후 선택 자료**이며, 새 결과나 법선으로 쓰지 않았다. 2 mm 미만 누락 두 쌍도 포함했다.

세 실행 경로의 9개 문제, PRE·가상 결과의 전체 쌍 관찰 648개, 선택 행 조회 72개가 통과했다. 최대 원시·정규화 침투 깊이는 다음과 같다.

| 장면 | 원시 최대 깊이(m) | 정규화 최대 깊이(m) |
|---|---:|---:|
| ALIGNED | 3.3202289982045505e-16 | 3.3211003823696395e-16 |
| OFFSET | 2.0781481200616897e-16 | 2.0782161714761664e-16 |
| YAW | 2.495685890466367e-16 | 2.496367524740224e-16 |

모두 구현 전 고정한 `1e-12 m` 이내다. 위치 참조 오차 최대 `8.023096076392733e-18 m`, 목적함수 오차 `3.7269449679189215e-20 kg·m²`다. 정확한 Fraction 인증 값 0과 실제 Float64 잔차를 구분했다. 새 가상 위치는 PRE에 이동을 한 번 더한 값이며, q/v/omega와 정적 몸체 비트는 유지했다. 각 원시 자료는 936 B, 세 경로는 정확히 일치한다.

첫 빌드와 타입 검사는 통과했다. 첫 `-0`·JSON `0` 기대값 비교와 다음 두 몸체 전송 길이 오류는 로그·소스와 함께 보관했다. 수학·입력·허용값은 유지했고 검증기 숫자 비교와 네 곳의 208 B 전송만 수정했다. 당시 실제 장면 문제 수는 모두 0이었다. 수정 뒤 한 번의 실제 9개 문제 흐름이 통과했다. 최초 시도가 모두 통과했다고 표시하지 않는다.

독립 검토는 현재 소스 671개, 실제 빌드 파일 524개, 원래 진단 409개 소스 해시·38개 증거와 원래 월드 356개 소스 해시·63개 증거를 확인했다. 기존 JS·Fraction 계산 순서·피벗·허용값·256개 마스크는 그대로다. 증거 64개와 로그 10개를 Git에 보관했고, manifest SHA256은 `ac4542622ca95781198a01f9ba4da4ba43bf5555f15f0a860188a1b256eda90f`다. 기존 #1264의 실제 월드 실패는 그대로 유지한다.

GO는 **세 과거 입력의 사후 선택된 분리 간격 참조**다. 현재 상태만으로 행을 고르는 실제 월드·36행 일반 솔버·각/마찰 법칙·힘 하중 보정·10초 안정성·Viewer·비용·공개 엔진·발행은 별도다.

**다음 계획 이슈 #1384를 만들었다.** [현재 위치만 쓰는 분리 행 월드 계약](Physics-Live-Signed-Row-Closure-World-Plan)은 실제 #1264의 속도 계산 64회와 위치 단계 1회를 유지한다. PRE·가상 자세만 보고 행을 하나씩 추가하며 최대 8행·9회 선택으로 제한한다. 실패 쌍 목록을 미래 예측에 쓰지 않는다. 정확한 #1344 통합과 새 API·오류·힘 기록·원자적 거부·리터럴·수치·참조 고정이 시작 조건이다. 아직 World는 구현하거나 실행하지 않았다. Planner에는 새 번호와 제목만 알렸다. 기존 #1179의 힌지 월드 준비와 구분한다.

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

## 분리 간격 진단 완료와 다음 계약 — 2026-10-11

**#1308 진단 검증을 통과했다.** 기준 `63d20195` → 측정 `3f66079c` → 네이티브 `5f9444606dac11dc8087c3073c42cfb574a831a5`다. 로컬 커밋 2개와 새 파일 58개다. [실제 결과](https://github.com/barocss/barocss/issues/1308#issuecomment-6098751069)와 [Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6098751497)에 증거와 정확한 범위를 기록했다. 정확한 통합은 아직 확인하지 않았다.

972개 쌍 관찰, 324개 전후 관계와 9개 Fraction 참조가 세 실행 경로에서 일치했다. ALIGNED의 `b4/b5`, OFFSET·YAW의 `b1/b2`는 보정 전 독립 기하 계산에서 분리돼 있었고 현재 솔버 행에 없었다. 기록된 이동 후 깊이는 각각 `0.0034315556403973985`, `0.0021964824677117244`, `0.0021317300099907652 m`다. 이 쌍들은 이전 단계 행에는 있었다. OFFSET의 선택 축은 같지만 동률 축 집합은 줄었다. 전체 축·쌍·반올림 관계를 기록했다. 진단 GO가 월드 통과를 뜻하지 않는다.

**다음 #1344를 계획 상태로 만들었다.** [음의 분리 간격 참조 계약](Physics-Rigid-Signed-Separation-Reference)은 현재 접촉 행에 보정 후 겹친 누락 쌍을 더한다. 2 mm 미만 쌍도 포함하므로 행 수는 `6+2`, `6+2`, `7+1`이다. 원래 8행 한도를 유지한다. 선택은 이미 기록된 실패 결과를 이용하는 사후 선택이다. 실제 월드의 미래 접촉 예측으로 표시하지 않는다.

원래 비음수 깊이 솔버는 유지한다. 새 `boundM` 서명과 새 분리 쌍 SAT 조회를 별도 소스에서 정의한다. 새 조회는 현재 자세에서 축·간격을 계산한다. 이전 접촉 법선이나 참조 계산기의 답을 후보 입력으로 사용하지 않는다. 세 입력의 가상 결과에서 전체 36쌍의 침투가 `1e-12 m` 이하인지 검사하는 목표를 고정했다. 아직 측정하지 않았다.

#1344는 정확한 #1308 통합과 새 API·소스·입력·오류·참조 고정 뒤 시작한다. Viewer·비용·공개 솔버·실제 월드와 발행은 별도다. Planner에는 #1344 번호와 제목만 알렸다. #1309는 별도 소스와 참조를 고정했으며, 타입 설정·타입 좁히기의 원래 실패를 보관하고 실제 수치 실행 전 검사를 진행 중이다.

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

## All three successor code dependencies available — 2026-10-10

Exactadoptions1280=b8d4fb1f,1264=41d3bf35,1294=63d20195a9d980a31930c682ed56e8be87d5a11f areverifiedbyRoot.1294actualparent18a30a46,44/44nativeownedmodes/blobs from6bd3376d→4e4f3070exactandadoptedHEADancestryretained. Original1279archiveisstillpreservedat /Users/user/.codex/worktrees/physics-multi-hinge/barocss HEAD0de27c51574e2da6b09966c7ef0c28435d9c9592; itisnotcopiedintosharedRoot. The1294historicalrunnerrequiresits originalexternalparentHEAD; nocurrentRootselfcontainedreplayclaimed. OldwholeCADindexpinischangedcurrentindex, notrewritten.

#1298 isIMPLEMENTING withthreehelpers atb8d4fb1. #1308 and#1309 have actualcodedependencyavailable; eachstillrequiresits ownbeforecodecontractselection/fullsource-input-error-referencefreezebeforeexecution. Detailedoriginalconsumer/numeric/copy/errorownershipplansarealreadyinWiki/Issues. Thisisnotanotherparenttrialrequestorintegratedscreenwait. #1264physicalNO-GO/#1279physicalNO-GO/#1294diagnosticGOonly remain. No publicengine/fullCCD/jointrepair/cost/Viewer/releaseGO. Currentcomposedvalidation remains**merged; integration validation pending**674/1254.

Updated: 2026-10-10. Owner steering: compare our Physics direction with [Box3D](https://box2d.org/posts/2026/06/announcing-box3d/) and make the goal explicit. Parent [#660](https://github.com/barocss/barocss/issues/660); first core qualification [PHYS-ENGINE-00 #1179](https://github.com/barocss/barocss/issues/1179). This page refines the [canonical roadmap](Physics-Product-Roadmap). It does not declare feature parity, a tested performance result or release acceptance.

## Current core delivery checkpoint

#1234/#1252/#1263 scoped native tasks are CLOSED after exactlocaladoptionsf2c96057/98010f83/20168168. #1264 privatecoupledworld is nativecomplete atd2e6f59a, build/types/oneconsumerexit0, physical2mmNO-GO atsteps5/3/4. [CONTACT-13 #1308](Physics-Rigid-Coupled-Position-Diagnostic) plans archivedpre/finalrowcoverage diagnosis, with [parallel implementation ownership](Physics-Coupled-Diagnostic-Parallel-Plan). #1294 native4e4f3070diagnosticGO authenticates24one-callrecords; freshoriginalprojectionstillmisses1e-9angle gate, so1279physicalNO-GO remains. [#1309](Physics-Rigid-Coupled-Hinge-Reference) plans one explicit detached replacement law before any new worldconsumer. #1280 selected-faceGO isdetachedonly; [#1298](Physics-Rigid-Capsule-Face-World-Reference) has a [stagedworlddifferenceledger](Physics-Capsule-Face-World-Difference-Ledger). Actual1264/1294/1279/1280soleadoptionpending at12a9b264. No broaderworld/10s/cost/browser/publicengineGO. #1179/#660stayOPEN; integratedscreen/Save/Open/recovery are674/1254follow-ups. Nativecompletion,actualadoption,andfullproductqualityremainseparate.


## Product goal

Build our own, independently usable, renderer-neutral **3D rigid-body engine** for interactive scenes and assembly simulation. A developer must be able to configure different admitted scenes through one coherent public world API. Reliable contacts, joints and fast-body handling must work together in the supported combinations. The engine must handle declared limits and failures predictably, without scene-specific hidden rules.

The first consumer is a developer who loads original CAD display parts or derived render meshes, assigns explicit collision geometry, mass and material, and sees accepted poses and contacts in a real Viewer. The same numerical core must run without Viewer. CAD source and authored constraints remain authoritative; collision proxies and simulation joints/poses are derived. SI metres/kg/s, right-handed XYZ/Y-up, explicit display-mm conversion and caller-controlled time remain the boundary contract.

**Box3D is a capability and quality reference.** Its announcement lists mesh/heightfield/compound collision, CCD, substepping, island graph colouring, wide SIMD, threading hooks, double-precision positions, cross-platform determinism and recording/replay. It also describes the release as alpha. This list is not a published benchmark we have matched. Our CPU/backend choice must follow our measured workload; the goal does not require copying C17 or assuming a browser implementation has identical native throughput.

Engineering CFD/FEM accuracy, material calibration and exact NURBS contact require independent validation. They are separate product tracks, not implied by this rigid-engine target.

## Actual starting point — source audit, no new campaign

Observed Physics native `c9083c717d15643e2f2a989146cb54b50c4de465`; local Integration `9e0815ec3caa01af6e8f15dddb2beccdf8903460`. Existing native receipts remain valid only for their stated fixtures. This comparison reads current source; it does not add executed build, numeric, screen or performance evidence.

| Capability | Current source boundary | Core development target |
| --- | --- | --- |
| Rigid bodies | Static/dynamic/kinematic kinds; sphere, oriented box and capsule primitives | Configurable admitted scenes, coherent shape/body lifecycle and stable mass/inertia contracts |
| Contacts | Basic single point; warm-started up-to-four-point box-face manifold in `persistent-box-v1`, at most four bodies | Persistent contact manifolds and stable stacks across declared primitive pairs and orientations |
| Joints | Bounded fixed/hinge and motor profiles; two-dynamic-body cases restricted to a single sphere pair | Multi-body dynamic joint networks with simultaneous contact and declared reaction/energy limits |
| Feature composition | Default 32 bodies; `large-v1` 64, excludes joints, CCD and persistent-box contact | Supported combinations tested in one world; limits based on coherent cost/quality bounds |
| CCD | Selected sphere/static-box, sphere-pair and axis-aligned box/static-box profiles | Fast capsule and rotating/translated primitive coverage; explicit remaining-time, overlap and fallback behavior |
| Collision geometry | Public shape union has no convex hull, compound, triangle mesh or heightfield | Named consumer -> proxy-loss evidence -> selected convex/compound/static mesh/heightfield admission |
| Broad phase / sleep | AABB filter over a prebuilt eligible all-pairs list; island sleep in `large-v1` | Spatial candidate generation, islands, sleep/wake and filtering under representative dense/sparse scenes |
| Runtime | Sequential synchronous CPU; 3,600 accepted steps then refusal; no body add/remove API | Long-lived worlds, explicit body/shape/joint lifecycle, bounded resources and streaming where needed |
| Replay / precision | Selected bounded command replay, 512 steps /4,096 commands; numeric tolerance comparison; admitted positions have bounds | Defined same-runtime replay guarantee first; portable determinism, large-world precision and restore contracts separately qualified |
| Parallelism | No public SIMD/worker scheduler | Profile first; only measured bottlenecks justify SoA, WASM/SIMD, workers or GPU solver development |

Primary local audit paths: `packages/barocss-physics/README.md`, `src/types.ts`, `src/limits.ts`, `src/world.ts`, `src/contact-manifold.ts`, `src/joints.ts`, `src/dynamic-hinge-joint.ts`, `src/ccd.ts`, `src/sleep.ts`, `src/replay-session.ts`, `src/replay-compare.ts`. A numerical reference, a public API, exact integration and an actual consumer are distinct stages.

## Ordered delivery checkpoints

| Order | Outcome | Completion condition | Current status |
| --- | --- | --- | --- |
| ENGINE-00 | Freeze first reusable-world consumer and compatibility matrix | Exact scenes/units/inputs/errors/thresholds/runtime; supported/refused/unmeasured matrix; next smallest measured gap | [#1179](https://github.com/barocss/barocss/issues/1179): actual admission-stage native deebb4e5 adopted at38cab8067; retained native proof available. Five actual input refusals; full numerical/Viewer/cost qualification unrun |
| ENGINE-01 | Reliable primitive rigid world | Different admitted drop/stack/rotation/joint/fast-body scenes use one contract; contact quality, state retention and actual Viewer controls pass | Planned; narrow child Issues follow ENGINE-00, reuse existing #769/#820/#821/#823/#824/#864/#939 evidence |
| ENGINE-02 | Useful collision geometry | Selected convex/compound/static triangle mesh/heightfield inputs, complete pair matrix, bounds/cooking/invalid-input/refusal tests and observed proxy improvement | Planned after concrete consumer and gap; old #822 no-go remains valid for its original case |
| ENGINE-03 | Robust articulated and fast scenes | Declared multi-joint network and simultaneous collision/CCD scenes pass anchor/axis/contact/energy and independent sweep checks | Planned; one bounded hinge is not this milestone |
| ENGINE-04 | Measured scale and long-lived state | Named 256 then 1,024-body dense/sparse fixtures; candidate count, step cost, memory, sleep/wake and long-run lifecycle accepted | Proposed scale targets, UNMEASURED; no claim about arbitrary scene sizes |
| ENGINE-05 | Reusable library quality | Reproducible replay/restore, copied ownership, source/compiled consumers, documented support matrix, disposal, representative external consumer and versioned API | Planned; exact integration and release acceptance separate |
| EXTENSIONS | Water/cloth/granular/soft/gas/vehicle/robotics | Independent model GO, consumer contract and quality/cost/screen gates for each family | Existing proofs retained; not substitutes for ENGINE-01 through ENGINE-05 |

The next new numerical implementation question is the rigid-core gap in ENGINE-00. Keep pending native #981/#1065 integration tracking moving. The proposed soft 8x16 budget experiment #826 remains planned until the core first-consumer decision; do not discard its original failures or existing research. Further extension work needs an explicit consumer priority and model gate.

## First qualification contract to freeze under #1179

First fixtures: 16 primitive drops, aligned and offset/rotated eight-box stacks, two separated dynamic hinge pairs in one world, and a fast capsule/thin oriented obstacle. Each fixture must freeze exact body poses, dimensions, mass/inertia, material, command schedule, duration, solver setting, seed, source identity, camera and independent reference. A rejected feature combination is a gap, not a passing simulation.

Proposed gates below are **UNMEASURED targets**. Record them as frozen before tests; preserve failures and do not weaken a gate after observing a result.

- Duration: ten seconds at 1/120 s, unchanged repeat, matched-time 1/240 s refinement where applicable.
- State: finite accepted values, valid admitted mass/inertia/quaternions, exact step ordering, independent copied state and unchanged prior state on refusal.
- Stack: peak penetration <=2 mm; vertical drift <=5 mm during final two seconds. Orientation and settling-speed criteria still require exact fixture freeze.
- Joint: anchor gap <=2 mm and axis error <=1 degree. Independent free-body momentum/energy and dissipative cases require separate declared references.
- Fast body: no complete obstacle crossing; exact swept/TOI tolerance, initial overlap and remaining-time rules require freeze.
- Replay: identical accepted fields in the declared identical runtime is a proposed gate. Existing replay uses tolerance; cross-platform bitwise determinism remains separate, unproven work.
- CPU: first 16-body p95 <=4 ms on a named device/runtime; host main-thread submission <=16.67 ms measured separately. Freeze warmup/trials/timer boundaries/overhead before timing. These are not actual current measurements, GPU completion or FPS.
- Consumer: affected source and compiled builds plus actual Viewer play/pause/reset, complete ID-to-pose mapping, visible contacts, context recovery and zero leaked owned resources. Screen observation does not replace numerical checks.

Only qualification relevant to the frozen consumer runs. Do not rerun broad campaigns without a concrete remaining risk. Downstream solver changes need measured failure, minimum gap, module ownership and a narrow child contract. Integration owns develop; pending integrated current screen/file/recovery checks stay under #674 and do not erase retained native proof.

## What earns an engine-level claim

A count of closed Issues or passing fixed demonstrations cannot establish this result. Report the tested shape-pair matrix, supported feature combinations, representative scenes, quality limits, exact runtime/hardware and costs. Reproduce the accepted results through public source and compiled APIs. State native, adopted, current-flow validated and published status separately.

“Box3D-equivalent” needs matched workloads and stated coverage, quality and cost comparisons. Until that work is executed, describe our product as an experimental 3D Physics library with the current explicit support matrix, and this page as its development target.


## First actual public compatibility result — 2026-10-10

[Native receipt](https://github.com/barocss/barocss/issues/1179#issuecomment-6094677172): exact9616f178 -> deebb4e5, clean measured e6e9acb9, three commits/12 NEW example-only paths. Node22.22.0 actual source39src/0dist and compiled0src/2dist agree on all nine frozen inputs. Original CAD/Physics builds and actual local setup helper exit0; first missing-workspace-link build failure remains in the evidence. No package/root/lock changes.

Four inputs construct and pass one-step/copy/bad-step-retention/disposal controls:16-box drop, original two-box persistent contact, basic eight-box stack, original single offset hinge. Five actual inputs refuse INVALID_CONFIG: aligned and rotated eight-box persistent stacks (four-body cap), persistent contact in large mode, two separated dynamic hinge pairs, capsule CCD. Admission is not physical quality; full10s/numerical/refinement/cost/Viewer gates remain unrun. This is actual consumer evidence of missing combinations, not inference from feature names.

Decision: NO-GO for current public profiles meeting the reusable-world combination goal. GO only to prepare selected private contact discovery [PHYS-ENGINE-CONTACT-00 #1185](https://github.com/barocss/barocss/issues/1185). That historical start gate is now satisfied at38cab; actual private1185result is NO-GO, as recorded below. First proposed private change4->9 admits caller-defined eight-box stacks; existing manifold/response/materials/order remain fixed. Numerical failure, if any, must drive a separate minimum solver change. No public cap edit or modelGO yet. #1179 remains OPEN; #660 remains OPEN; pending integrated current checks under674 are not reported as passed.


## Current rigid-core result — 2026-10-10

The engine target stays a reusable, renderer-neutral 3D rigid-body library. Current public fixed profiles have not met that target. Parent1179 admission reference was actually adopted at **38cab806709d99568ec2b64e70b39ffbe1900ff6** with retained native proof. Local Integration later advanced to405997eb; inherited render/kiosk changes are preserved. The actual parent merge makes code available. Current integrated screens/file/recovery remain **merged; integration validation pending**, tracked in674.

[1185 native evidence](https://github.com/barocss/barocss/issues/1185#issuecomment-6094863704) now answers the first contact question: private admission cap4->9 alone is **model NO-GO**. Exact base38cab -> native4fdb3f1c, measured source9c4192e7, five commits/38NEW example-only paths. Original Physics build passes. Source, unchanged repeat and compiled-dependency runs agree on raw fields and first failure. The private world stays source in both modes; this is not a compiled public candidate export.

| Original frozen scene | First failing accepted step/time | Independent maximum pair penetration | Frozen ceiling |
| --- | --- | --- | --- |
| ALIGNED | 6 /0.05s | 2.110962872mm | 2mm |
| OFFSET | 6 /0.05s | 2.240780274mm | 2mm |
| YAW | 6 /0.05s | 2.246556736mm | 2mm |

All9trials retain7snapshots each. Independent Decimal80/120 geometry resolves all63raw-decoded states;65analytic controls pass and432reported contacts pass finite/ID/unitnormal/nonnegativeimpulse checks. No below-floor escape or footprint loss at the first failure. Contact force accuracy remains unqualified. Ten-second stability, settling, refinement, CPUcost and Chrome/Viewer gates are UNRUN because base-quality failure stops them. This is a measured failure, not a precision refusal or public solver extension.

Native1185 reference/evidence was adopted at **d2ad0f050c302e1d8082aedc48474064b625353b**. Exact38native modes/blobs and second parent4fdb3f1c verified. [Scoped1185closure6094953517](https://github.com/barocss/barocss/issues/1185#issuecomment-6094953517) preserves the numericalNO-GO; full goal1179 and family660 stayOPEN. [Next1188](https://github.com/barocss/barocss/issues/1188), [solver-phase plan](Physics-Rigid-Contact-Diagnostic), is PLANNED: unchanged six-step phase/pair traces must retain exact original final raw fields before any causal conclusion. The cause is not proven yet. Exact1185adoption and [pre-code trace/source freeze6094968071](https://github.com/barocss/barocss/issues/1188#issuecomment-6094968071) are now satisfied for private1188implementation; no public/GPU/Viewer implementation before a separately qualified physical model and interface.


## Actual phase diagnostic and next physical model

[1188 native phase proof](https://github.com/barocss/barocss/issues/1188#issuecomment-6095072079): exactd2ad -> **a43b0a4a84de2fc8b74009a6fd56ae10b39ac18b**,3commits/50NEWowned examplepaths. Producer866f7edf/analyzer80689a7d; actual CAD/Physics build/private strict types and root campaigns pass. All63accepted snapshots match1185raw bytes; all1,134copied phase frames match source/repeat/compiled-dependency graphs. Source uses20originalsrc/0dist; compiled dependencies0src/20dist. The private instrumented world remains source. Independent all36pairs/frame, raw/temporal/endpoint/continuity/Decimal80/120 checks and65+13analytic controls pass. Native diagnosticvalidity is distinct from physical modelGO, which remainsfalse.

At step6/pass7 eachscene detects b0/b1 with4manifold points and removes its own overlap. Floor correction then reopens b0/b1; b1/b2 correction increases that existing residual to the original first failure:

| Scene | Before own b0/b1 correction | After own correction | After b0/floor correction | After b1/b2 / final |
| --- | --- | --- | --- | --- |
| ALIGNED | 2.202602784mm | 0mm | 1.101301392mm | 2.110962872mm |
| OFFSET | 2.336689209mm | 0mm | 1.168344604mm | 2.240780274mm |
| YAW | 2.342667207mm | 2.593e-14mm, within touching band | 1.171333603mm | 2.246556736mm |

Later pair correction reopening a solved contact is a direct bounded causal observation. Only the36recorded detector decisions in this finalpass have missedDetect0/fallback0; this is not complete detection/manifold validation. Eachscene/pass has8neighbor reopen events and6existing-residual increase events. Eight outer passes reduce overlap but end above2mm. General convergence, velocity/force/material quality and10sstability remain unqualified. No solver change/cost/refinement/browser/publicAPI was implemented by1188.

1188native evidence awaits exact sole Integration adoption, remainsOPEN; current integrated validation then stays **merged; integration validation pending** under674. Next [1191 global position relaxation](https://github.com/barocss/barocss/issues/1191), [detailed plan](Physics-Rigid-Position-Relaxation), is PLANNED: one32fixed-sweep additional position stage after unchanged response, no velocity/orientation mutation, same caller3scenes/materials/8responsepasses and original10s/refinement/cost/Chrome gates. The32sweep budget is proposed, UNMEASURED. Exact1188adoption/retainedproof and pre-code module/hash/error/cost freeze required before code. A physical modelGO is still required before any publicCPU/GPU/Viewer delivery; fullgoal1179/family660remainOPEN.


## Exact phase adoption and next private stage

[Scoped1188closure6095156051](https://github.com/barocss/barocss/issues/1188#issuecomment-6095156051): actual merge **8df9b338c9f18e1bb295ef8bf80e5fa7dfcb787a**, firstparent8edacc93/secondnativea43b0a4a; all50owned modes/blobs and current ancestry verified. Original build/phase/raw/reference proof6095072079 retained. Diagnosticvalid=true, physicalModelGO=false. **Merged; integration validation pending** underOPEN674; current integrated reference/source+compiled/screen/file/recovery not run. No public solver/cap/engineGO or publication.

Existing1191private position stage starts from exact8df9 in isolatedcodex/physics-rigid-position-reference-1191. [Freeze6095156451](https://github.com/barocss/barocss/issues/1191#issuecomment-6095156451) records exact orchestration3ac5de63 and module484abee2 hashes,32fixed sorted-pair sweeps after unchanged response, box-only admission/refusal/copy/stat semantics and original quality/refinement/cost/Chrome gates. Onlynewexamples/physics-rigid-position-reference paths; original21helper hashes unchanged. Private model result is UNMEASURED, notGO; full1179/family660stayOPEN.


## Actual position-stage result and next diagnostic

[1191 native NO-GO6095243303](https://github.com/barocss/barocss/issues/1191#issuecomment-6095243303): exact8df9b338 -> clean **768042e2**,2commits/37NEWownedexamplepaths. Measured26a4966a/frozenworld3ac5de63/module484abee2; actual CAD/Physicsbuilds/private strict types0. ONErootcampaign0:9source/repeat/compiled-helpercases and6,087acceptedstates match raw13LEFloat64/signbits/publicmetadata/projectionstats/independentgeometry/firstfailure. Source39src/0dist; compiled0src/21dist, privateworld/module sourceboth. Original65geometry and6two-boxanalyticcontrols plus actualcopy/refusal/disposal/two-boxownflowsPASS.

| Scene | First failed acceptedstep / time | Largest observed pair depth throughfailure | Decision |
| --- | --- | --- | --- |
| ALIGNED | 913 /7.608333333s | 1.711412096mm | finitefloorfootprintNO-GO |
| OFFSET | 495 /4.125s | .710090310mm | finitefloorfootprintNO-GO |
| YAW | 618 /5.15s | 1.064816062mm | finitefloorfootprintNO-GO |

Positioncorrection meets the observed2mmceiling but does notqualify stable10sstacks. Noexact8sbaseline/last2ssettling/refinement/cost/Chrome/Viewer executed; no tuning. Allraw/fullreports/hashes/graphs/logs/controls/manifest retained atnativeevidence/native-26a4966a. 1191isOPEN/nativecomplete; exactsoleadoptionpending, then **merged; integration validation pending** under674. No publicsolver/cap/API/modelGO or publication.

[Next1197 responsevelocitydiagnostic](https://github.com/barocss/barocss/issues/1197), [detailedplan](Physics-Rigid-Velocity-Diagnostic), isPLANNED from savedOFFSETsteps14/15/16: b3angularspeed.017613/.187241/.002257rad/s with Zsignreversal, b3/b4tangentimpulsenorm.002011/.034402/.000703Ns. Independentacceptedstate maximum pairdepth<=.366mm; producerencounteredcontactdepth~1mm has a differentmeaning. These are descriptive pre8sevents, notsettledfailures or proof ofwarmstartdefect/escapeorigin. Trace onlyunchangedcopied warmstart/pointresponse/positionphases, all36pairs/8passes at3selectedsteps and exactoriginal496acceptedOFFSETsnapshot/rawparity; no solverchange. Exact1191adoption/retainedproof and precisehook/hash/count/refusal/precisionfreeze requiredbeforecode. PublicCPU/GPU/Viewer remainconditional on futurephysicalmodelGO/interfaceadoption. Full1179/family660OPEN. Planner sent only1197number/title.


## Current delivery: position reference adopted, velocity diagnostic running

Physics independently verified [#1191 adoption and scoped closure](https://github.com/barocss/barocss/issues/1191#issuecomment-6095298473) at **63aeed09c67ffdbc481756bd727d687007993c2a**. Its second parent is native768042e2; all37owned file modes/blobs and current ancestry match. The original build, own numerical flow, raw parity and three finite-floor failures remain recorded. The private model is **NO-GO**. No public solver, cap or API was added. Current integrated checks remain **merged; integration validation pending** in#674.

The next existing issue[#1197](https://github.com/barocss/barocss/issues/1197) is now running from actual63aeed code. [Pre-code freeze6095298824](https://github.com/barocss/barocss/issues/1197#issuecomment-6095298824) fixes source hashes733a197c/2f7258d1/484abee2, OFFSET steps14–16, copied cache/phase fields and exact3489frames pergraph. Onlynewownedexamples/physics-rigid-velocity-diagnostic paths are used. Original CAD/Physics builds and strict private types pass. Producer and independent offline analysis are separate; no phase result is claimed yet. Pending integrated screens/files do not stop this work.


## Response phase result and next cache model

[#1197 native proof6095511146](https://github.com/barocss/barocss/issues/1197#issuecomment-6095511146) is adopted at **4f6a8ce1cf51b1cd671b4fb8274db4fca7f827e4**. All33native modes/blobs and current ancestry match. The scoped diagnostic is closed. Original build/private types and one rootproducer pass;1,488accepted states and10,467copied phaseframes retain original raw fields and floor failure495 across source/repeat/compiled helpers. Independent raw/order/continuity/endpoint/position-only/Decimal80–120precision pass,12phase controls pass. Initial validator assumed a nonexistent summary.scene; firstINVALID is retained and onlytheactualgraph-schema reader wasfixed. No producer/model/threshold rerun. PhysicalModelGO remainsfalse; current integrated validation pending674.

At OFFSET step15/pass0,b2/b3 has2manifold points against4cachedpoints. Warmstart changes b3angularspeed **.017612644 ->1.261174263rad/s**; originalpointresponse reduces it to~.114964862. Later b3/b4 andotherpasseslead to original accepted.187241262. Allposition-only stages preservevelocity/angular/orientation; nofallback inonly864traceddecisions. Thislocates a coarse update stage; it doesnotprove a cache bug, correctforces or origin ofeventualescape.

Next existing[#1204 complete-patch cache model](https://github.com/barocss/barocss/issues/1204), [detailed plan](Physics-Rigid-Cache-Reference), is running in a separate managed Physics checkoutfromactual1191source63aeed. Its [pre-code freeze6095539010](https://github.com/barocss/barocss/issues/1204#issuecomment-6095539010) sealsworld53d7a3ce/cachemodule3e17801c/unchangedprojection484abee2. Onechange: newcurrentstepentries reuse previousimpulses only whenfullnonempty point-IDsets match. Existingcurrentstepentries,8responsepasses/8pointiterations/32projection/materials/geometry/errorsstayoriginal. Same3callerinputs andfulloriginal quality/refinement/cost/Chrome gates; resultUNMEASURED. No integratedscreen/filewait orpublicsolver/cap/API/physicalGO. Full1179/family660OPEN. Plannerreceivedonly1204number/title.


## Current result: cache model fails; held-row residuals measured

[#1204 native proof6095663431](https://github.com/barocss/barocss/issues/1204#issuecomment-6095663431) is adopted at **584d742dce9f0d1a173a5960740367ea62fe1bdb**. Physics verified all37current bases/final modes/blobs and ancestry. Scoped1204isclosed with physicalNO-GO retained. Actualoriginalbuild/strict-types/9casecampaign pass as executions;5,730acceptedstates/raw/privatecounters/reference/firstfailure parity agrees across source/repeat/compiledhelpers. ALIGNED leaves finitefloor at799/6.658333333s, OFFSET504/4.2s, YAW604/5.033333333s. All observed pairdepths remain<=2mm, but fullstabilityfails before8s. No settling/refinement/cost/Chrome/Viewer or retune. Currentintegratedchecks remain **merged; integration validation pending** under674.

[#1209 independent residual proof6095951061](https://github.com/barocss/barocss/issues/1209#issuecomment-6095951061) isnativecomplete: exact4f6a8ce1 -> **9e7384de**,2commits/10NEWownedpaths. Measured36723a7b; purePythonarchiveconsumer0/51analyticcontrolsPASS. Existing1197data/raw/phase input isrevalidated; no worldrerun/productbuild. All3archivegraphresults agreeatDecimal80/120<=1e-25. Step15,two selectedpairs/8passes give16visits,52localrows and44matchedfreshrows.2,938closing-held-frameobservations are repeatedrowstates, notuniquereopeningevents.

For b2/b3pointb2:1:1:0, response-endu=+9.255459713e-6m/s. Holdthatrow: neighborb3/b4warmstart makesu=-.3645946871; neighborresponse endsu=-.05222741137. Correspondingtranslated-arm terms are~1e-19, so velocitychange is observedbeforefreshrowgeometry. Localcomplementaritymaximum1.356918815e-5m/s means no exactlocalsolve/forcecertificate. Separately b3/b4point1pass5→6 hasvelocityTerm=-.09192187761 andgeometryTerm=+.07518889276m/s, total=-.01673298485, identityerror4e-121. Bothtermsare measurable underrecorded-IDcorrespondence; equalIDdoesnotcertify aphysicalfeature. Original1197only, no guarded1204causaltransfer. FullphysicalmodelGO remainsfalse.1209exactadoption/scopedclosurepending; laterintegratedchecks stay674.

Next existing[#1219 fixedglobalcontactisland](https://github.com/barocss/barocss/issues/1219), [detailedplan](Physics-Rigid-Global-Contact-Reference), isready. SourceAPI alreadyadopted1204at584d; validated1209nativeproof requiresno runtimeAPI. Ownedisolatedbranchcodex/physics-rigid-global-contact-reference-1219 startsat584d. Source/class drafting proceeds now; exacthash/error/stat freeze remainsbeforetrackedimplementation/trials. No integratedUIorPlannerreply wait. Proposed64fixedglobalpoint sweeps withgeometry heldduringvelocitysolve, followedby8originalposition-onlysweeps+unchanged32projection; originalcallers/materials/fullgates retained. This is UNMEASURED. No publicsolver/cap/API or newforce/engineGO. Full1179/family660OPEN. Plannerreceivedonly1219number/title.


## Global contact model: native NO-GO; next manifold discovery

[#1219 native proof6096160981](https://github.com/barocss/barocss/issues/1219#issuecomment-6096160981): exact base584d742d → **a37f0c173ff44387b27bde19b43d81053619ec6a**, three commits/38 NEW owned example paths. Measured580395fc. Original CAD/Physics build0, strict private types0, one nine-case source/repeat/genuinecompiled-helper consumer0. All72 accepted snapshots/raw signbits/public metadata/all three private counter arrays/independent Decimal geometry/first failures agree. Source39src/0dist versus compiled0src/20dist; private four modules stay source. Actual original two-box/copy/profile/restitution/dt-command-NUMERIC retention/disposal controls pass. Prior65+6 analytical controls retained, not rerun.

All original scenes refuse the first detected contact without a face manifold: ALIGNED attempted5/accepted4, OFFSET16/15, YAW3/2, exact NUMERIC_LIMIT / `private global contact island requires face manifolds`. Maximum accepted pair depth0.112629543/0.117035955/0.095726133mm. Accepted transaction remains exact. **Physical model NO-GO**: these short states do not prove the full horizon. No refinement/cost/Chrome/Viewer/retune. Full archive28files/27 checked hashes. Sole Integration handoff6096161190; exact adoption pending, later integrated checks remain674. Full1179/family660 OPEN.

Next [#1226](https://github.com/barocss/barocss/issues/1226), [first refused manifold discovery](Physics-Rigid-Manifold-Refusal): inspect the original pair and null branch from the validated immutable archive, reconstructed command-free working geometry, original helpers and independent Decimal SAT. No world stepping or candidate rerun. Actual code dependencies already adopted; the archive is caller-supplied input, so this bounded read-only discovery can start while1219 adoption is pending. Public contact-model/API/cap work requires a separate measured design GO. Preserve1219 immutable branch and all failed models. Planner receives only1226 number/title. No integrated screen or Planner response wait.


## Exact global-model adoption and next inspector

1219 is scoped CLOSED after actual merge **83bbaba7e74d2bb0615e87583164116a6abc0312**; first parent673ac26f, second nativea37f0c17. Physics verified all38 absent current-base entries, exact native/merge/current modes/blobs and ancestry. [Closure6096203982](https://github.com/barocss/barocss/issues/1219#issuecomment-6096203982). Native6096160981 and all three early non-face refusals remain physicalNO-GO. **Merged; integration validation pending** under674; full1179/family660 OPEN.

1226 original APIs and now the input archive are actually adopted. Independent archive inspector implementation proceeds in codex/physics-rigid-manifold-refusal-1226, isolated physics-engine-1179 checkout, exactbase673ac26f. Archive validation, command-free working-pose reconstruction and copied read-only clipping observer are split. Actual original CAD/Physics build0 and private observertypes0; archive geometry analysis NOT yet executed. Source freeze and independent Decimal inspector are required before actual canonical consumer. Preserve all prior models, no world rerun or public solver/cap/interface GO.


## First manifold refusal proof and geometry follow-up

[#1226 native proof6096283170](https://github.com/barocss/barocss/issues/1226#issuecomment-6096283170): exact673ac26f → **e35c9d76cf0e77df867c8ce205abdd358c97b520**, three commits/38 NEW owned paths; measuredcadfee1a. Original CAD/Physics build0, private types0,11Python analytical controlsPASS,10Nodecontrols pergraphPASS, one nine-case archiveconsumer0. Original1219's27files/72raw accepted states are revalidated. Source7src/0dist versus genuine compiled0src/7dist; raw reconstructed working poses/actual helper points-null/observer/reference results agree. All66non-null encounters resolve; max deptherror1.581624946e-16m, alignmenterror1.764348519e-16.

| Scene/attempt | Pair | Actual null branch | Final polygon | Candidate separation | Independent minimum |
| --- | --- | --- | --- | --- | --- |
| ALIGNED/5 | b4/b5 | no-clipped-candidate |8vertices|10.623611–12.479365µm|A.edge2×B.edge0|
| OFFSET/16 | b6/b7 | no-clipped-candidate |6vertices|137.928483–249.194877µm|A.edge2×B.edge0|
| YAW/3 | b6/b7 | no-clipped-candidate |6vertices|1.087566590–1.087566591µm|B.face1|

Each chooses A.axis1+ reference/B.axis1− incident; all candidate separations exceed unchanged1e-6m. Independent overlap0.0210876863/0.1122105732/0.00021488645mm remains positive and agrees with original SAT. This is not a missing-face branch. The poses are reconstructed command-free/unaccepted, not recorded failed world states. No world is created or stepped, no contact law/threshold/model repair, no unique physical-feature/force/stability/publicAPI/cap GO. Full27file diagnostic archive/26 checked hashes retained; gzip reports verified byte-exact. Sole adoption pending6096283347; later current integrated checks stay674. Full1179/family660 OPEN.

Next [#1233 SAT feature-aware box geometry](Physics-Rigid-Feature-Geometry) is READY: carry actual selected face/edge metadata, independently validate surface witnesses and reference selection on these contacts and analytical cases, before any new world campaign. Proposed geometry quality is UNMEASURED. [#1234 feature-aware global-world qualification](Physics-Rigid-Feature-Contact-Reference) is pre-created PLANNED, strictly gated on1233 geometry GO and exact adopted interface. It preserves original three scenes/full10s/2mm/finitefloor/settling/refinement/cost/actualChrome gates and64+8+32schedule; no code or world rerun until start gates hold. Planner received only new numbers/titles.


## Exact first-refusal diagnostic adoption

1226 is scoped CLOSED after actual merge **fc949bd2dfec1ed85413683fcb59ec59005e3e45**, first parent5a4d02f6, second nativee35c9d76. Physics verified all38 current-base entries absent, exact native/merge/current modes/blobs and native/merge ancestry atcurrente9d9c017. [Closure6096341903](https://github.com/barocss/barocss/issues/1226#issuecomment-6096341903). Native6096283170/66independent encounters/11Python+10Node-pergraph controls and original1219physicalNO-GO remain. **Merged; integration validation pending** under674; no current composed analyzer/UI/file/recovery or physical engineGO claim.

1233 continues from available original APIs and adopted input archive. Exactbase5a4d02f6 → private contract checkpointe1f5c6cc; isolatedcodex/physics-rigid-feature-geometry-1233. SAT selector source drafting is separate from face/finite-edge witnesses. Complete source/degeneracy freeze, newprivate types/build and independent archive geometry trial remain next. No geometryGO.1234 is PLANNED until parent geometryGO and exact adopted interface. No integratedUI/Plannerresponse wait.


## Latest core contact geometry checkpoint

Native1233 f12c61bb has measuredgeometryGO6096511848:57successfuloldmanifolds+9firstrefusals=66SAT-hitinstances,171qualifiedwitnesses/37controlspergraph/source-repeat-genuinecompiled rawparity; build/types/consumer0. No worldstepped/stability/force/publiccap/fullengineGO. Nativebasis/limits/failures preserved; exactsole adoption remains next. Prepared1234adapter/cachecontract6096521939 uses parentpairedmidpoints/planenormal, keepsSATdepthseparate, facewholekeysetheuristicwithouttemporalphysicalcertificate andcoldedges. Fullworld original64+8+32/three9body10s2mm/finitefloor/settling/refinement/cost/actualChrome gates remain; no implementation until exactparentadoption/sourcefreeze.1179/660stayOPEN; currentintegrated674checks andpublication remainseparate.


## #1233 병합 확인과 #1234 시작

#1233의 실제 병합은 **4885bd13c1117afa4cc209c164293cdd5ec1d67b**다. 첫 부모는65acf4cb3218ae5889f1efa48a08e10e5c0dce49, 둘째 부모는 네이티브f12c61bbbcca09cc071e7015933b15457f8ae4df다. Physics는 신규 파일50개의 모드와 내용, 현재 develop의 포함 관계를 직접 확인했다. [범위 마감6096543400](https://github.com/barocss/barocss/issues/1233#issuecomment-6096543400). 접촉 형상 검사는 통과했지만 월드 안정성은 아직 검증하지 않았다. 현재 통합 화면·저장·열기·복구는 **merged; integration validation pending**으로 OPEN674에서 추적한다.

[월드 이슈 #1234 시작6096543703](https://github.com/barocss/barocss/issues/1234#issuecomment-6096543703). 소스 기준4885bd13, 격리 브랜치codex/physics-rigid-feature-world-1234다. 계약 문서 커밋befdd35227ac3ceef4574288ab78df8bb0d11147을 기록했다. 신규 소유 경로는examples/physics-rigid-feature-contact-reference/**다. 월드, 전역 접촉 클래스, 형상 어댑터, 캐시, 위치 보정과 검사 코드를 분리한다.

면 접촉은 전체 키 집합이 같을 때만 캐시를 재사용한다. 이는 알고리즘 조건이며 실제 특징 대응의 증명이 아니다. 모서리 접촉은 매 단계 새로 시작한다. 속도 계산은 검증된 접촉 평면 법선을 사용한다. 각 점의 간격과 전체 SAT 침투 깊이는 구분한다. 원래64회 접촉 계산,8회 위치 보정과32회 추가 위치 보정을 유지한다. 세 장면의9개 물체·10초·최대 침투2mm·유한 바닥·정착 기준도 유지한다. 전체 소스 해시를 고정한 뒤 실제 빌드와 기본 월드 검사를 실행한다. 기본 검사 실패 시 정밀 시간 간격·비용·Chrome 검사는 실행하지 않는다. 공개 솔버·지원 범위·전체 엔진 GO는 아직 없다.


## #1234 기본 월드 검사: 물리 품질 NO-GO

[네이티브 결과6096659867](https://github.com/barocss/barocss/issues/1234#issuecomment-6096659867). 소스 기준4885bd13 → 측정 소스665aa5aebdb715c4ca54338fae0fa45c67b70e73 → 네이티브55879d8f9ee3c1c6031a00ffe0cbf9e1fecd4ccb. 로컬 커밋3개, 신규 소유 파일52개다. 정확한 병합은 아직 확인하지 않았다. 실제 CAD·Physics빌드, 비공개 타입 검사와 한정된 소비자 실행은 종료코드0이다. 소스·반복 소스·실제 빌드된 의존성의9개 검사와609개 상태가 원시 Float64 비트·통계·독립 기준·첫 실패에서 일치했다.

| 장면 | 첫 실패 단계 | 시간(s) | 최대 물체 간 침투(m) | 저장 상태 수 |
|---|---|---|---|---|
| ALIGNED |81|0.675|0.002316237925098266|82|
| OFFSET |54|0.45|0.002360551105852484|55|
| YAW |65|0.5416666666666666|0.0020692189485691254|66|

새 형상은 이전 초기 접촉점 거부를 넘겼다. 그러나 세 장면 모두2mm 침투 기준을 초과했다. 이 상태들은 내부 월드가 수용한 상태다. 오류로 거부한 단계가 아니다. 첫 실패 시 바닥 이탈은 없고 자세는 유한했다.10초 완료·8초 이후 정착·더 작은 시간 간격·비용·Chrome 품질은 검증하지 않았다. 기준 실패 뒤 반복 횟수·재료·시간 간격·허용 오차를 바꾸지 않았다. 공개 솔버나 전체 엔진 GO도 없다.

원래 입력·복사·단계·명령·오류·해제 검사와 새 모서리 캐시·면 키·통계·작업 자세 오류 검사가 통과했다. 모서리 캐시를 미리 넣어도 계산 결과가 같았다. 월드 거부 시 이전 상태와 세 통계 계열을 유지했다. 세 장면 모두36쌍·64회 접촉 계산·8회 위치 보정288회 검사·32회 추가 위치 보정1152회 검사를 실행했다. 각 점의 간격을 새 속도 bias로 사용하지 않았다.

자료는evidence/native-665aa5ae/**의39개 파일·38개 해시로 고정했다. manifest SHA256는c2f5ae3946aa06e41584f3ed2e89d39f5e5a65bc59a334b64b3bab61780268f6다. 원시 상태, 보고서, 검사, 소스 그래프와 실제 로그를 포함한다. 원래 소스39개와 실제 출력 의존성19개의 해시도 기록했다. [통합 인계6096660027](https://github.com/barocss/barocss/issues/674#issuecomment-6096660027). 현재 통합 화면·저장·열기·복구와 발행 상태는 별도다.

다음 작업은 [#1252: 수용 상태의 침투 실패 분석](Physics-Rigid-Feature-Penetration-Diagnostic)이다. 중복 이슈를 확인하고 새 이슈를 만들었다. 기존 자료에서 마지막 통과 상태와 첫 실패 상태만 분석한다.18개 기록 상태의648개 쌍을 원래 검출기와 독립 Decimal80/120으로 비교한다. 새 월드·추가 위치 보정·솔버 조정 없이 잔여 침투 쌍과 SAT 축을 찾는다. 전체 원시 자료 검증과 새 소스 고정 후 시작한다. 기록된 상태만으로 이전 계산 단계의 원인을 단정하지 않는다. Planner에는 새 번호와 제목만 보냈다.

## #1252 native diagnostic complete; next coupled-position reference

Actual CAD/Physics build, strict adapter types and read-only consumer exited0. Source55879d8f → measured85e23b70767f1fb7beb1e800877414f712081b5c → native86d10516858410906482397450a3b265c1a8b096;3commits/42NEW owned example paths. [Native receipt](https://github.com/barocss/barocss/issues/1252#issuecomment-6096801806). Exact sole adoption is pending; #1252 staysOPEN. Parent#1234 remains physicalNO-GO.

All39parentfiles/38hashes/609acceptedstates validated.18recordedframes/648pair observations/144non-nullhits; source/repeat/genuinecompiled agree. Allthree first failures have only the lowest pair **b0/b1** above2mm. ALIGNED80→81:1.3249359296362802→2.316237925098266mm; OFFSET53→54:1.60683811837536→2.360551105852484mm; YAW64→65:1.371377364786662→2.0692189485691254mm. Floor depth≤3.518957218431458e−17m. Maximum original/rawDecimal difference2.3174821436877657e−16m; precision80/120difference1.010490304113988e−78; raw/normalized difference1.2558265735374634e−18m; parent aggregate difference0.11analytical,4negative-comparison,9archive/source-refusal controls per graph pass. Evidence30files/29hashes, manifest008417caebec6c3e698dfb57a03295ab2f131c2337f875ab8b74d606aa5326ef.

This proves localization and detector agreement on the frozen states. It does not identify the previous failing calculation phase or prove a repair. No World was created/stepped, no extra position sweep ran, and historical warm/phase inputs were not inferred. Current#674/#1254 integrated screens/files/recovery and engine#1179/#660 remain separatelyOPEN.

Next **[#1263 CONTACT-11: coupled positional reference](Physics-Rigid-Coupled-Position-Reference)** is READY for a bounded detached mathematical solve after full source freeze. It reads only9first-failed frames, keeps orientations/velocities/raw archive unchanged and independently certifies minimum-mass translations plus all36pair geometry. **[#1264 CONTACT-12: coupled position world](Physics-Rigid-Coupled-Position-World)** is PLANNED; it requires1263GO and exact adopted interfaces. ReferenceGO is not worldGO. No repeated parent campaign, tuning or publicAPI/cap extension follows. These are proposed gates until actual execution.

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


## Parallel rigid implementation — 2026-10-10

Two independent gaps from the retained #1179 admission fixture have concrete contracts and separate managed workspaces. They can run concurrently with contact reference adoption. This does not waive API/model start gates or claim public support.

| Issue | Owned new path | Exact question and gate | Current status |
| --- | --- | --- | --- |
| [#1279](https://github.com/barocss/barocss/issues/1279) / [detailed contract](Physics-Rigid-Multi-Hinge-Reference) | `examples/physics-rigid-multi-hinge-reference/**` | Original four-body/two-disjoint-hinge fixture, 1200 steps/10 s; independent anchor/axis/momentum metrics, per-joint routing, retained transactions and actual source/compiled original helpers. No shared-body/general network claim. | Implementation authorized; results unmeasured. |
| [#1280](https://github.com/barocss/barocss/issues/1280) / [detailed contract](Physics-Rigid-Capsule-CCD-Reference) | `examples/physics-rigid-capsule-ccd-reference/**` | Original 0.1/0.2 m capsule at 100 m/s against a 0.002 m wall; selected head-on face TOI and remaining-time response, independent segment/OBB distance and error/copy/graph gates. No fullWorldCCD or angular response claim. | Implementation authorized; results unmeasured. |

Both lanes start at actually adopted `6bd3376d6943a8d84b83ca62b0031a9ec8927bea`, own their ignored build/dependency outputs, and freeze complete sources/controls/errors before trials. Physics manages Issue/Wiki and immutable native handoff. Sole Integration owns shared develop. #1263 native detached-reference GO and #1264 actual interface/full-world gates remain as recorded. #1179/#660 stay OPEN. No product push, PR, publication or release is authorized.


## Parallel rigid native results and next question — 2026-10-10

Fouravailableagents wereused: primarydelivery, separatedhingeimplementation, capsulefaceimplementation and independentoracle/static/evidenceverification. Twoisolatedbranches implemented concurrently. Planner received onlynewIssue numbers/titles.

| Issue | Actual native outcome | Exact native / next action |
| --- | --- | --- |
| [#1279](Physics-Rigid-Multi-Hinge-Reference) | CAD/Physicsbuild/types/consumer0; threegraphs accept197/198states, then trueangle.8000000413549193 vsreported.8 exceeds1e-9rad. Publicsingle-pair parity passes. Physical10sNO-GO retained. | 0de27c51574e2da6b09966c7ef0c28435d9c9592; soleadoptionpending; [#1294](Physics-Rigid-Hinge-Limit-Diagnostic) archived196/197angle/anchor diagnosis next, no worldrerun/tuning. |
| [#1280](Physics-Rigid-Capsule-CCD-Reference) | Originalcapsulesize and100m/s selectednegative-XfaceTOI/remainingtimeGO. 24oraclecontrols,10cases/58receipts pergraph;raw4664bytesexact. Initialcompilerfailurepreserved, compiler/guard-only repair beforeONE numericaltrial. | 43ea7abcb83475b3beee1ceafbb40e45c94c2551; soleadoptionpending. FullworldCCD/angular/frictionremainunmeasured. |

[Serialnativehandoff6097250045](https://github.com/barocss/barocss/issues/674#issuecomment-6097250045). At currentactual Integration8a744dadf52cd941303463df405d9da315f24c8c, neither nativeisancestor and all41/46newpaths areabsent. Sharedrender/kiosk WIP remainsuntouched. Scopednativecompletion isnotadoption/fullquality/publication. #1263 detachedpositionGO and #1264 actualinterface/fullworldgatesstayseparate; #1179/#660remainOPEN.

## #1298 planned capsule world transaction consumer

[#1298 contract](Physics-Rigid-Capsule-Face-World-Reference) is the next CCD step after1280selectedfaceGO. It preserves original.1/.2m capsule,100m/s, finite.002mwall, onefullstep/twohalfsteps and acceptedcopy/error/time/CCD/contactfields. Exact1280adoption and source-difference/API/errorfreeze precede implementation. It is independent of contact1264 and hinge1294. General/angular/frictionCCD,10s/Viewer/cost/publicAPI remainseparate gates. No newworldresult is claimed.
