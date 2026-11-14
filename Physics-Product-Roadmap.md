## 2026-10-11 제품 전달 점검 및 다음 완료 기준

실험 완료, 코드 채택, 현재 공개 API 동작, 실제 사용자 화면을 각각 기록한다. 상위 [#1179](https://github.com/barocss/barocss/issues/1179)의 현재 전달 순서를 기준으로 아래 작업을 연결한다.

1. [#1571 공개 기능·샘플 지도](https://github.com/barocss/barocss/issues/1571): 이미 만든 낙하/접촉·관절·물·천·캐릭터 샘플을 중복 제작하지 않고 Manual #1247에서 찾고 실행할 수 있게 연결한다. 공개/비공개, 라이브/기록 재생, 검증한 버전, 지원 범위와 실패 조건을 표시한다. 현재 [Manual 기능·샘플 지도](https://github.com/barocss/barocss/blob/ed937c68e8b520bc307eeac028b6cdf0e5cc9938/apps/library-docs/docs/packages/physics/capabilities.md)가 develop에 반영되었다. 로컬 경로는 `/packages/physics/capabilities`이며 공개 HINGE2 NO_GO와 #1490 차단은 유지한다.
2. [#1489 공개 두 힌지 World](https://github.com/barocss/barocss/issues/1489) → [#1490 실시간 공개 Viewer](https://github.com/barocss/barocss/issues/1490): 정확한 native 채택과 모델/API 조건을 먼저 충족하고, 실제 공개 World가 승인한 상태를 화면에서 재생·정지·초기화·복구한다. 기존 기록 Viewer는 이 완료를 대신하지 않는다.
3. [#1572 안정적인 공개 적층 동작](https://github.com/barocss/barocss/issues/1572): #1399의 이동·기울기·바닥 이탈 실패를 보존하고, 근거 있는 모델 수정과 독립 검증 후 실제 전체 World 기준을 통과해야 한다. 단독 솔버 PASS나 실험 이슈 종료를 공개 엔진 완료로 세지 않는다.
4. #826의 최신 4748a03 체적 단계 진단은 PASS지만 체적 20.312463%/20%와 CPU 비용 NO_GO는 유지한다. #1003–#1006 공개 확장은 이 물리·비용 조건을 충족하기 전까지 계획 상태다.

각 다음 이슈는 새로 가능해지는 사용자 동작, 선행 조건, 한정된 완료 기준과 증거 링크를 명시한다. 기존 소유자·작업 보존·#1512 WebGPU 최우선은 유지한다. 아래 과거 기록은 삭제하지 않으며 새 결과가 이전 상태를 대체하는 범위를 명확히 한다.

---

# 현재 목표와 상태 — 2026-10-11

## #826 체적 단계 진단 완료 — 현재 결과

에이전트3개가 입력/제어, 원래 계산 기록, 독립 파일 분석을 병렬 구현했다. [실제 결과](Physics-Soft-Continuum-Volume-Phase-Native-Result)는 **진단 PASS, 물리 BASE_NO_GO**다. 실제두단계/49,152계산/49,768기록과 원본120/121전체 raw bits가 같다. 첫 보정 뒤 tet92/93/94/95/187/190의 scatter가 tet91체적을 다시 바꿨고, 마지막 sweep 변화는약1e-16m3이다.128회 pin-plane의 tet91체적변화0. 작은localresidual은20%체적통과가 아니다. 기존최대20.312463%/20%실패와비용NO_GO를유지한다.

소스ca9f72→native4748a03, exact3commits/47NEWpaths,13,377기존files보존. FIRSTnative/decoderexit0이며새rest/oldWorld/ref/FD/browser0. 증거복사helper경로오타의원래trace와수정만보존했고계산/decoder재실행0. Integration81f4a57은읽기만확인;exactadoption미확인.#826OPEN/public1003–1006PLANNED/#1489/#1490시작조건유지. 다음은[동일법칙의두lateblock균형해석준비](Physics-Soft-Continuum-Balance-Plan)다. 물성·반복·기준을임의로바꾸지않는다.


목표는 **렌더러와 독립된, 재사용 가능한 3D 강체 월드**다. 한 공개 World에서 접촉·관절·빠른 물체를 함께 구성하고, 실패하면 마지막 승인 상태를 유지해야 한다. Box3D는 기능과 품질의 비교 기준이다. 현재 동등한 엔진이나 성능을 입증한 상태는 아니다.

| 항목 | 현재 확인된 결과 | 남은 조건 |
| --- | --- | --- |
| 지정된 두 힌지 쌍 | private World 소스·반복·실제 컴파일 경로에서 각각1,200단계/10초 통과. native f40123da. | 정확한 코드 채택. 공개 World는 원래4물체/2관절 구성을 아직 거절한다. |
| 기록 재생 화면 | source·compiled Viewer의 실제 자세·픽셀·재생·복구·자원 해제 통과. 실행9330df8f, 증거ba4f0683. | 현재 Integration 화면·저장·열기·복구는 별도#674/#1254. |
| 스택 접촉 안정성 | #1399 원래 장면의 이동·기울기·유한 바닥 실패를 보존. 물리 품질 NO-GO. | 지지·회전·접촉 간격·lever-arm의 원인을 구분하고, 새 모델 계약과 독립 참조 GO 후 구현. |
| 재사용 가능한 공개 엔진 | #1179/#660 OPEN. 제한된 프로파일의 결과만 있다. | 접촉/관절 조합, 충돌 형상 범위, CCD, 재현성,16→256→1,024물체 비용 기준을 순서대로 검증. |

[최근 실제 World 결과](Physics-Hinge-World-Native-Result), [기록 Viewer 결과](Physics-Hinge-World-Recorded-Viewer-Result), [스택 안정성 질문](Physics-Rigid-Stack-Stability-Gap), [엔진 목표 계약](Physics-3D-Engine-Target), [상위 이슈#1179](https://github.com/barocss/barocss/issues/1179).

최근 확인 Integrationda57c8c0에는 f401의 정확한 채택이 아직 없다. 화면 검증만을 이유로 코드 시작을 막지 않는다. 모델 GO·필요한 인터페이스·소유 경로와 각 이슈의 시작 조건은 계속 필요하다. 완료한 실험을 반복하거나 기준을 낮춰 통과로 만들지 않는다.

## #826 비용 후보 최초 실행 완료

[실제 결과](Physics-Soft-Continuum-Compact-Cost-Native-Result)는 **계산 대응 PASS, 비용·체적 NO_GO**다. 세 에이전트의 새 per-step scratch 소스 `e48edb81`에서 원래 네480실행·1,924프레임/제어37raw가 모두 비트 단위로 같다. CPU p95는90.728/88.86125/85.518667ms로8.33ms를 넘었다. 체적20.312463%/20% 실패도 유지한다. 낮아진 과거 대비 측정값을 paired 성능 보장이나 GC 원인 증거로 표시하지 않는다.

처음 native·decoder가 각각exit0이며,85파일/18,982,101B 판독과 새12DTO/384cache검증이 통과했다. 원래 실행·참조/FD 재실행0. 추가 DATA 감사의 n/120식 오류는 원래 traceback과 함께 따로 보존했고 n*(1/120)만 수정했다. 실제 소스·원본 결과는 그대로다.

Native `9eacb14c`의 정확한3커밋/137새 Physics경로와 기존13,240파일 보존을 기록했다. Integration86b1d7ae에는 새 연속체 두 경로0개다. #826 OPEN, 공개1003–1006 PLANNED. 다음 두 체적 단계의 입력·tape·오류·자료 한도를 병렬 준비하며, 원래 법칙과 수치 기준을 유지한다.

## #826 비용 후보 소스 고정 — 최초 실행 전

[선택 계약](Physics-Soft-Continuum-Compact-Cost-Selected-Contract)에 실제 소스 `e48edb815d444b8489647ea23d8e586a91fc5695`와28파일/24구문/13,240기존 파일·14provider보존을 기록했다. 세 에이전트가 core scratch, World/제어, 독립 기록 비교를 맡았다. 처음 오류·값 차이가 나오면 저장하고 중단한다. 네480실행이 원래 기록과 같을 때만 비용을 별도로 판정한다. 체적20.312463% 실패는 그대로다. 새 수치·비용·화면은 아직 미측정이다.

체적 단계 조사 입력/기록 계약도 두 에이전트가 병렬 준비한다. 새 모델을 임의로 바꾸지 않는다. #826 OPEN, 공개1003–1006은 계획 상태다. 최신 Integration1786d8b4에는 새 두 연속체 경로가0개다.

## #826 원래 장면의 연속체 World 최초 실행 완료

[실제 결과와 최초 오류](Physics-Soft-Continuum-World-Native-Result)는 **BASE_NO_GO**다. 원래 장면에서 warmup480+timed480×3을 완료했다. 네 실행의 전체 위치·속도·비시간 기록은 비트 단위로 같다. 새 소스는 `7cd449491a30ce1d655cd485a0c7051155a4221f`다.

| 검증 | 실제 결과 | 기준과 판정 |
| --- | --- | --- |
| cached kernel / rest384 | 새12개 출력이 원본 bank와 비트 일치. 독립 rest384개 통과. | 제한된 사전 검증 통과. 과거 kernel·참조 재실행0. |
| 원래480단계 / 네 실행 | 각480단계 완료. 유한 값·양의 체적·정확한 pin·반복 통과. | 실행 완료는 물리 품질 통과와 다르다. |
| 최대 local 체적 오차 | 20.312463%; 최초 초과120단계. | 20% 기준 실패. |
| 최대 edge 신장 | 7.209259% | 25% 기준 통과. |
| 최종 복구 | 최대 변위1.148051e-6m, 체적 오차2.644031e-6. | 0.005m / 2% 기준 통과. 압축 중 실패는 유지. |
| CPU p95 / 세 trial | 99.058916 / 109.015625 / 111.1295ms | 각8.33ms 기준 실패. 로컬 환경 측정. |
| 파일 판독 | 88파일·19,277,335B·1,924프레임, 제어37raw/34,214숫자/비유한 값2개 확인. | 명령의 추가 인자 오류를 먼저 보존. 명령만 수정한 실제 DATA 판독 통과. 모델·참조 호출0. |

실제 block 시도·반환은47,407,104회, 승인 step1,921회다. 내부 evaluate와 World rest 준비 횟수는 소스 추론으로 구분했다. 외부900초 감시는211.105초/exit0에 완료했고 stderr0이다. 첫 오류·원본 raw·소스 고정·실행 명령과 PID·원래13,104파일 기준을 후보에 보존한다. 제품 라이브러리 빌드나 실제 Viewer 결과로 표시하지 않는다. base 실패로 fine960과 화면은 실행하지 않았다.

다음 [비용 개선 계약](Physics-Soft-Continuum-Compact-Cost-Selected-Contract)을 선택했다. 에이전트3개가 core scratch, World와 제어, 새 결과와 원본 DATA 대응을 분리해 구현한다. 새 원인·성능·수치 결과는 미측정이다. [체적 단계 조사](Physics-Soft-Continuum-Volume-Phase-Plan)는 tet91 자체 block과 후속 scatter/pin-plane을 구분하는 계획이며, 단계별 입력·출력·오류·자료 상한 고정 전에는 구현하지 않는다. 아직 원인이나 개선 성능은 확정하지 않았다. #826은 OPEN이다. 공개soft-body1003–1006은 계획 상태를 유지한다. 최신 Integration `da57c8c0504079d360ba0fa0a2dffc49c33ed6a2`에서 새World경로는0개다. 통합 채택·전체 화면·발행을 각각 구분한다.

## #1489 판정 계약 보완 완료 — 2026-10-11

에이전트3개가 [저장 phase 판정 계약](Physics-Public-Disjoint-Hinge-Saved-Phase-Qualification-Contract)을 교차 검토했고 Root가 선택했다. 기존 frame 오차와 별도로 pair의8개 SI 오차1e-12를 유지한다. 실제 POSTCONTACT→projected 속도 변화에서 두 보정 충격량을 재계산하고 B 보정으로 cap을 판정한다. 독립 예상 모델은 기존 반환값으로 검사하며 solve를 추가하지 않는다. 새 actual certificate/work 관찰과 historical certificate 대응은 분리한다.

현재 확인 Integration `726266ac1aaf18fe7dc7376546ee4f3a14135fb4`에는 f401 World와4dcd soft-budget 경로가 각각0개다. 세 native 후보는 clean이며 원래 증거를 유지한다. 다음은 exact f401 채택 확인 후 새 source/provider/emitted 고정과 선택한 모델/phase 검증이다. #1489/#1490은 PLANNED다. 이번 완료는 계약/소스 읽기이며 새로운 numeric/build/Viewer 결과가 아니다. 기존 성공 실험과 입력 인증은 반복하지 않았다.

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

## #826 연속체 kernel 최초 검증 완료

[실제 native 결과](Physics-Soft-Continuum-Kernel-Native-Result)는 **KERNEL_GO**다. source10d73d03의9affine+3coupled correction,6native/2reference거절이 통과했다. 독립80/120derive24와FD288position evaluations를 완료했다. 최대정지이동3.176e-19m, native/reference위치오차4.538e-18m, FDgradient오차1.890e-10m^-1이다. Decoder가85files/1052333B/1421숫자/46signedzeros를 검증했고 kernel/reference를 다시 실행하지 않았다.

이 결과는 원래tet0의 제한된primitive 검증이다. 기존8×8/8×16의whole480 NO_GO는 유지한다. 아직 새125nodeWorld·whole480·CPU p95·refinement·Chromium·공개soft-body 결과는 없다. 다음은 원래rest/질량/pins/plane을 유지한cached384tet World와480단계 계약이다. 에이전트3개가 이를 준비한다. 공개1003–1006은PLANNED다. Native114경로/3커밋726266ac→bff3e1ed는clean이다. 최신Integrationeccd0e99에는 새후보와f401/soft-budget경로가모두0개다.

## 이전 선택 기록: #826 연속체 kernel 검증

[선택 계약](Physics-Soft-Continuum-Kernel-Selected-Contract)은 원래tet0의 에너지·gradient·결합2×2 XPBD를 먼저 검증한다. 단일 탐색 재질E1000Pa/nu.3이며 이전compliance에서 환산한 값이 아니다. 독립80/120자료,9affine·3correction·6native/2reference거절,정지 drift와성분/단위기준을 코드 전에 고정했다. Native kernel·독립Python·harness를3에이전트로 분리한다. 지금은 미실행이다.

기존8×8/8×16 NO_GO와 원래125/384/604장면의 기준은 유지한다. Kernel이 통과해야 별도whole480계약을 시작한다. 이번 단계는 공개soft-body·480단계·GPU·Viewer·Box3D수준GO가 아니다. 공개1003–1006은PLANNED다. 강체1179/1489/1490과exactf401시작조건은 유지한다.

## #826 다음 준비: 저장된 변형 위치를 고정

[저장 자료 위치 분석](Physics-Soft-Block-Budget-Strain-Localisation)에서 두 profile의 최대 신장이 같은edge263/node59·64(+X측면 중간층)에 있음을 확인했다.8반복은step122,16반복은step121이다. 모든22raw파일 해시·두profile4회stream 일치를 보존했고, 새World/솔버/reference실행은0이다. 원인은확정하지않았다. 다음모델계약은 원래rest부터 whole480steps를 검증하며 이edge/incidenttet의 같은시각 관찰도 필수로한다. 현재#826OPEN/1003–1006계획,1489/1490시작조건을유지한다.

## #826 계산량 실험 완료: 반복 증가만으로 변형 기준을 만족하지 못함

[실제 native 결과](Physics-Soft-Block-Budget-Native-Result), [이슈 영수증](https://github.com/barocss/barocss/issues/826#issuecomment-6107951605). 소스afd0b8d8에서8×8/8×16 각각480단계·warmup1+trial3을 실행했다. 최대 edge 신장은30.226%→32.890%로 증가했고25% 기준을 둘 다 넘었다. 최대 local volume 오차는13.332%→11.125%로 줄었다. 따라서 **NO_GO**다. 기준·재질·법칙을 바꾸거나32반복을 임의로 시험하지 않는다.

CPU p95는8×16 세 trial에서5.912/6.035/8.101ms로 이번 로컬8.33ms 기준을 통과했다. 프로세스 성공·최종 복구·CPU 통과가 압축 중 품질 통과를 뜻하지 않는다. Controls538attempt/490accepted와 전체8flow3840단계, raw22파일/23,100,610B의 독립 판독이 통과했다. refinement·Chromium·공개 soft-body는 실행하지 않았다.

정확한 새87경로/3커밋 범위90d63717→4dcd457c를 보존했다. Integration88e5d437에는 새 경로0개다. 현재코드채택은 미확인이고#826은OPEN, 공개1003–1006은PLANNED다. 다음은 저장된 상태의 신장 위치를 분리하고, 근거 있는 새 모델 질문을 같은826에 고정하는 작업이다. 공개 힌지#1489/f401과1490의 시작 조건은 유지한다.

## 이전 실행 시작 기록: #826 계산량 실험

아래는 계산량 실험 시작 당시 기록이다. 위의 native NO_GO 결과가 현재 상태다. 공개 힌지 #1489의 선행 f401 채택과 별개로, 기존 [#826](https://github.com/barocss/barocss/issues/826)의 [선택 계약](Physics-Soft-Block-Budget-Selected-Contract)을 진행한다. 원래 volume-first8×8 NO-GO를 보존하고 같은 soft-block의 반복 수만16으로 늘린8×16을 비교한다. 질량·컴플라이언스·시간 간격·형상·기준은 유지한다. 공개 soft-body 구현이나 강체 엔진 품질 통과가 아니다.

기준90d63717의 격리 작업 공간에서 World/controls, 실행·측정, 독립 파일 decoder를 병렬로 작성한다. 계약·원래39파일 핀·새 전체 소스 고정 후 Node22의 실제480단계/4초와 비용을 측정한다. 새 결과는 아직 미측정이다. #1489/#1490과#1179의 상태는 그대로 유지한다.

## 이전 준비와 실행 기록

아래의 미측정·OPEN·채택 대기 표시는 각 기록 당시의 상태다. 현재 결과는 위 표와 연결된 최신 결과를 따른다. 기존 최초 실패와 원래 자료는 유지한다.

## 2026-10-11: 새 HINGE2 World 작성·자체 빌드 완료; 초기 참조 오류 복구

실제 반영 기준 `a59eaf87`의 새 Physics 작업 공간에서 구현을 작성했다. 코드 전 계약 `2ef344eb`, 구현 `9f7d32c3`, 전체507개 소스 고정 SHA `906a68f937b454f1c3f1a1ff5e91fc54b032e377527b2c8d5e94973b0945d986`다. 단계/진단, World/store/query/controls, 독립 참조를3에이전트가 분리했다. Physics/CAD/Viewer package와 shared/root/lock은 수정하지 않았다.

자체 CAD build0/3.843180458s, Physics tsc0/3.874825625s, index bundle0/.492494125s, private types0/1.370448250s, 구문16개 모두0이다. 실제554개 산출물 ledger SHA `00d78b5e5cf8d60ae77efb69eb520e9578b436009cd5f3815f3a894a83e9cad7`는 실제 build/types 소스 `9f7d32c3`와 보고 커밋 `039f4852`를 구분한다.

첫 실행은 초기 참조 입력에서 멈췄다. Consumer exit1/1.059732250s, World step0/projection0, 실제 초기 요청1개가 REFERENCE_INPUT을 반환했다. 통과한 public 생성자1/private 거절17개, W0 생성/입력 복사/초기 상태를 보존했다. 원래 raw/stdout/stderr/종료/primary 오류와 이후SIGTERM은 archive `238c45b6`,13자료/295073B, manifest SHA `8a1c5f7fd1b3e16fd311c456a87f5fcc9300fb447a515c75f2c76a1df721420f`에 있다. **물리 World NO-GO가 아닌 참조 admission 오류다.**

원인은 inherited exact-radius admission 호출에 Decimal context가 없던 것이다. 기존 부모는80/120 context 안에서 같은 검사를 실행한다. 한 callsite만 localcontext120으로 감쌌다(`04ffb17a`). 부모 검사·상수·입력·법칙·cap·gate는 유지했다. 새508개 소스 고정 SHA `e55ffb84c930ebccbf49e433be0a356f02d89f899e83ad4fc994a3790d1f6e5f`, 기존554emits는 일치했다. 저장된 실패 초기 입력 한 건만 독립 평가해 exit0/.080301167s/RETURN/violations[]를 확인했다(`855688b5`). 새 native step/projection은0이다.

다음은 아직 실행하지 않은 단계의 SOURCE 이어가기다. 기존20개 native 기록/raw와 완료된 초기 참조를 인증해 재사용한다. 기존18개 admission/copy 검증을 반복하지 않는다. 실제 런타임을 만들 W0 생성1회는 필요한 복구 호출이며 논리 사례 수와 실제 추가 호출 수를 나눠 기록한다. Setter/restore를 추가하지 않는다. 새로운 전체 source/emitted 고정 후 미실행 controls·1,200단계·repeat/actualcompiled를 진행한다. **새 World/Viewer/공개 엔진 GO는 아직 없다.** #1179/#660 OPEN, 현재 integration 화면/파일/복구는 별도674/1254다.

[작성 고정](https://github.com/barocss/barocss/issues/1179#issuecomment-6105687394), [실제 build/emitted](https://github.com/barocss/barocss/issues/1179#issuecomment-6105717949), [첫 실패와 수정 계약](https://github.com/barocss/barocss/issues/1179#issuecomment-6105770710).

## 2026-10-11: #1179 선행 코드 반영 확인; 다음 World 시작

선행 detached motor/report native `c8bb2281→fe89b765`의203개 새 경로를 Integration **a59eaf877cde02b2138c54dc0be03dd4a6b295b7**와 mode/type/blob까지 확인했다. 반영 커밋의 부모는 `49dea5fe096473df269e6065710f332070f521a5`다. Native 자체 ancestry를 직접 merge한 형태는 아니다. 확인 실패0, 인증 자료 SHA `22a04eaa2ff9df4bdc84f83aab3143d68d55639cd2e45639de9bd21c0370298d`다. 원래 missing stderr와 별도 첫 실패를 유지한다.

선행 시작 조건이 충족됐다. 다음 기존 #1179의4 sphere/2 hinge World를 실제 반영 기준의 새 Physics 작업 공간에서 구현한다. 단계/진단, World transaction/controls, 독립 참조를3개 에이전트에 나눠 맡긴다. [선택 계약](Physics-Hinge-Two-Body-Pair-World-Selected-Preparation), [참조 문법](Physics-Hinge-World-Selected-Reference-Grammar), [protocol controls26개](Physics-Hinge-World-Selected-Protocol-Controls)를 코드 전 기준으로 사용한다. 실제 전체 source/input/error/reference freeze와 영향 build/types/emitted 출처를 확인한 뒤에만 새 수치 호출을 한다. 완료된14/93개는 재실행하지 않는다.

아직 새 World 코드 검증·1,200단계·Viewer·공개 엔진 GO는 없다. #1179/#660은 OPEN이다. 화면/SaveOpen/복구는 #674/#1254의 별도 후속이며 코드 시작을 막지 않는다. 다음 아래 문서의 ‘adoption pending’ 문구는 당시 이력이다.

## 2026-10-11: #1399 범위 마감과 다음 준비

[#1399](https://github.com/barocss/barocss/issues/1399#issuecomment-6105305872)의 제한된 실험 자료를 Integration **bfa0573264f0ef7f636c1f81db353cdabd1f5227**에 반영했다. Physics는 native `1614fdf9→b774fbe2`의191개 새 경로가 반영 커밋과 현재 `b1ee4444`에서 mode/type/blob까지 같음을 확인했다. Native ancestry를 직접 병합한 형태는 아니며, 반영 커밋은 현재 develop의 ancestor다. 확인 실패0, 자료 SHA `3d9b3251a662079d6877db212727d0174deaf3a93eaac60801978b9e28c9edb8`다. 이 범위의 이슈는 CLOSED다.

**물리 결과는 NUMERICAL_NO_GO_WORLD다.** ALIGNED960/OFFSET315/YAW243의 첫 실패와 원래 TS/ENOSPC/직렬화 오류를 유지한다. Native 검증과 parity는 완료했지만 안정된 전체 엔진을 증명하지 않는다. 현재 화면·저장·열기·복구는 #674/#1254에서 **merged; integration validation pending**으로 추적한다. #1179/#660은 OPEN이다. 확인을 위해 완료된 build/World/참조 검증을 반복하지 않았다.

다음 #1179 World의 선행 `fe89b765`는 아직 미반영이다. 화면 검증을 코드 시작 조건으로 추가하지 않는다. 의존성과 별개로 [#1035 저장 입력 인증](Physics-Box-Impact-Saved-Input-Authentication)을 진행했다. Before60/after60 자료와 원래 config/lineage를 인증했으며, 실제 새 case config·수치 결과는 없다. 기존 #1035의 채택·상세 계약 시작 조건은 유지한다.

## 2026-10-11: 다음 HINGE2 World의 상세 준비 선택

[선택 준비 계약](Physics-Hinge-Two-Body-Pair-World-Selected-Preparation)에 API·POSTCONTACT 단계·두 관절 순서·전체 rollback·partial progress·독립 참조의 정확한 wire/오류·controls·저장·종료 기준을 정리했다. [API](Physics-Hinge-World-Selected-ABI), [controls](Physics-Hinge-World-Selected-Controls), [참조와 자료](Physics-Hinge-World-Selected-Reference)는 병렬로 준비하고 Root가 충돌을 해결한 문서다. 이전 제안의 getter/schema/budget보다 이 선택이 우선한다.

기존 #1179를 사용한다. 다음 목표는 원래4 sphere/2 hinge, dt1/120,1,200단계/10초다. Native `fe89b765`의 정확한 Integration 채택은 아직 확인되지 않았다. 확인 후 새 Physics 격리 작업 공간에서 파일을 나눠 구현한다. 화면·저장·열기·복구 후속 검증은 코드 시작을 막지 않는다. 현재 문서 선택만 완료했으며 새 World 구현·수치·화면 GO는 없다. 공개 범용 엔진과 Box3D 수준의 품질 목표는 [엔진 목표](Physics-3D-Engine-Target)에 남아 있다. #1399의 실제 World NO-GO와 기존 원본 실패 증거도 유지한다.

## 2026-10-11: #1179 힌지 모터·반력 보고 14개 검증 완료

**지정된 분리 모델의 모터·보고 의미가 통과했다.** SOURCE·반복·실제 컴파일 경로에서 각각 원래14개 사례(반환12·상한 거절2)가 독립 참조와 일치했다. 전체151개 기록과 raw14,680B도 경로 간에 일치했다. 실제 continuation exit0/4.388922083s, stderr0이다. 월드의 accepted step·10초 시뮬레이션·Viewer·공개 엔진·Box3D 수준의 성능을 검증한 결과는 아니다.

보고 소스 `13ee1b35bf764f47bf8d9eb265702ce62eab5f72` → 전체725개 고정/소비자 `95f966179dc1a3f3e6f83c45d8be534f6db90cca`, SHA256 `37d3bc4b29b275b1527f6638e1023b6868ad671a8be0cb58ae5fd55487e40fc4`. 원래 성공한 build/types와 실제548개 산출물은 재사용했다. 원래 측정 소스·새 소비자 소스를 구분한 산출물 ledger SHA256 `dba6d8dc6833c8eba440f7001e45f4e779968293b0ddddc5b73b50a566d40782`. SOURCE/반복은 실제 Physics src11·dist0, 컴파일은 src0·실제 dist11이다.

통과한 SOURCE genuine과 REST의 native 출력은 다시 실행하지 않았다. 과거 native2 + 새 SOURCE12 = 논리14다. 실패한 REST의 독립 평가만 완료하고 그 뒤 case3..14를 진행했다. 원래 실패·별도 진단·실행 전 파일명 충돌도 보존했다. 마지막 충돌은 child 시작 전 native/ref0이며, 별도 로그 이름으로 수정했다. 원래 실패 stderr의 누락은 그대로 명시한다. 새 요청·stdout·stderr·drained 종료 기록은 저장했다.

완료한 자료72개의 manifest SHA256 `28e99bc780d2ce4e2319e637a925631002da8fdc234f8b8bc6306abc9ba2541f`, 보존 커밋 `62188f1a`. 독립 자료 감사 SHA256 `47bbdea3818d599f653b759ba1fc5888607ead71ec2c4e794c0ef973cecf128e`와 출처 감사 `a6bf629a9cc263865747c9f0301ca722fa1b79399f1391ef74e3a4f811ac00f6`는 통과했다. native 범위 `c8bb2281 → fe89b76572a2acc57b114d0488dea247ebf3b25f`는 기존12169개 경로를 보존한 새203개 Physics 경로다. [#1179 완료 증거](https://github.com/barocss/barocss/issues/1179#issuecomment-6104429307), [#674 native 인계](https://github.com/barocss/barocss/issues/674#issuecomment-6104429506)에 기록했다. 정확한 Integration 채택은 아직 없다. #1179는 원래 네 sphere·두 관절의 실제 월드 범위를 위해 OPEN으로 유지한다. 다음 계약은 motor/free를 각각 한 번 실행하고 contacts8 뒤에 pair 보정·보고를 한 번 적용하는 구조다. accepted angle 권위·POSTCONTACT 임펄스 기준·실패 시 전체 상태 보존·독립 입력 참조·1200steps/10s 검증을 코드 전에 고정한다. 기존 [월드 준비 항목](Physics-Hinge-World-Integration-Preparation)을 사용하며 중복 이슈를 만들지 않는다. 화면 검증만을 이유로 다음 코드를 기다리지 않는다.

## 2026-10-11: #1179 genuine 보고 의미 통과, REST 독립 참조 오류 보존

원래 genuine 입력의 실제 첫 검사는 통과했다. 모터는 remembered0.8에서 차단됐고 j0이다. Projected B의 correction report KB=[0,0,0.032042209723911974]N·m·s가 strict0.01 cap을 넘었다. Copied report-ready callback은 한 번이며 cap 전 attempt.error=null이다. 실제 cap 오류와 독립 CAP_REFUSAL 결과가 일치한다. **Accepted output/World GO가 아니라 report 의미 검사1개의 통과다.**

다음 REST는 실제 native output과 다섯 프레임을 반환했지만 독립 Python이 exit1로 끝나 답을 주지 않았다. Consumer exit1/0.6830073749879375s, Source 두 기록·raw2080B·첫548개 산출물 ledger·소스·로그를 `c94dc51a`에 보존했다. 첫60자료/542,716B manifest SHA256 `344532b1167fd89fdefa62a63fc50f5bbb2ebf0b5a1a38ef14d932a064acf25d`. 새 모듈의 첫 build0/7.836108s와 strict private types0/1.079151s,11MJS·1Python syntax는 통과했다. 그 결과를14개 사례 전체 통과로 확대하지 않는다.

원래 Python stderr는 in-process로만 수집돼 파일에 남지 않았다. 원래 오류 세부는 미확보다. 같은 미완료 REST 독립 요청만 한 번 별도 진단했다. 새 진단 exit1/0.106279541s와 stderr1521B를 보존했으며 원래 로그를 복구한 것으로 표시하지 않는다. 실제 KeyError 원인은 RETURN diagnostics에 없는 jointReport 조회다. 이 값은 반환 객체의 top-level에서 이미 검증된다. Cap attempt에만 embedded report가 있어 첫 genuine은 통과했다.

[실제 부분 결과와 코드 전 수정 계약](https://github.com/barocss/barocss/issues/1179#issuecomment-6104249388). 한 곳의 wire adapter만 수정하고 물리 계산·입력·schema·cap·gate를 유지한다. Source genuine과 REST native output은 다시 계산하지 않는다. 완료된 genuine을 보존하고, 저장된 REST 출력의 미완료 독립 평가 후 사례3..14·미실행 controls·repeat/compiled를 이어간다. 새 전체 소스 고정과 원래548개 actual build/types/emitted 관계를 공개한 후 실행한다. 아직 전체14/parity/World/Viewer/public/release GO는 없다.

## 이전 계약/네이티브 체크포인트

아래 내용은 이전 계약과 실행 중 체크포인트다. 당시의 미측정·미완료 표시는 이력으로 유지한다. 현재 분리 보고14개×3경로 검증은 페이지 상단의 완료 기록을 따른다. 실제 World1200단계 목표는 아직 미측정이다.

## Current completion and next behavior — 2026-10-11

[#1399 final native receipt](https://github.com/barocss/barocss/issues/1399#issuecomment-6103873262) supersedes older running/parity-pending entries below. Native `b774fbe255aaa66a857e3c1dffe18a7b542058ed` completes the bounded experiment and actual source/repeat/compiled parity; exact local adoption remains pending. ALIGNED960 fails original drift/tilt limits; OFFSET315/YAW243 leave the finite floor. All three Worlds remain **NUMERICAL_NO_GO_WORLD**. Successful process exit and bookkeeping checks do not establish stable dynamics.

Existing [#1179 selected hinge motor/report contract](https://github.com/barocss/barocss/issues/1179#issuecomment-6103939621) uses already-adopted #1349 independently. New staged semantics remain unmeasured until its actual consumer executes. Preserve completed #1399 stages and original errors; no rerun, law/tolerance tuning or duplicate solver follows. Resting support/rotation/gap/lever-arm consistency remains a named engine requirement in [the stability gap](Physics-Rigid-Stack-Stability-Gap). Full engine and commercial quality remain open.

---

## 2026-10-11: 다음 #1179 관절 소비자 계약 고정 후 병렬 구현 시작

이미 채택된 #1349의 provider71개 경로·mode·blob이 native/adoption/current base와 같음을 확인했다. 새 격리 경로 `physics-hinge-motor-1179/barocss`, 기준 `c8bb228130069d0597cd575d551862de460af9b5`다. 기존 추적 파일12,169개를 유지하는 before-code 계약을 `dfb42d1b`에서 고정했다. Root의 harness helper·저장 한도 계약은 `d7edc76d`에서 별도로 고정했다. [전체 구현 계약](Physics-Hinge-Motor-Report-Contract), [이슈 기록](https://github.com/barocss/barocss/issues/1179#issuecomment-6103939621).

에이전트 3개가 단계/보고/복사 모듈, 고정 입력·소비자·제어 검사, 독립 참조·프로토콜을 나눠 작성한다. Root는 bundle·타입·소스 고정·실제 빌드 산출물·실행·증거를 맡는다. 코드 작성 중에는 import·parser·AST·빌드·참조·물리 계산을 실행하지 않는다. 실제 전체 소스를 다시 고정한 뒤 첫 빌드와 소비자 검증을 실행한다.

원본 genuine 입력을 첫 고정 사례로 유지한다. 실제 provider의 source-before 전체6,448B SHAefce08bd…와 Git blob을 확인했고, 첫208B SHA4ba656b4…를 새 소비자 입력과 물리 호출 전에 비교한다. 원래 after 결과를 새 예상의 초기값으로 쓰지 않는다.14개 사례와 별도 helper/control 호출 수, signed work, strict cap, callback/미도달 상태/오류와 raw208B frame/24B command를 명시했다. 예상 cap 거절은 report 의미 검증이며 accepted World GO가 아니다. 아직 새 수치 결과는 없다. #1399의 정확한 채택 대기와 이 독립 구현을 구분한다.

## 2026-10-11: #1399 네이티브 검증 완료 — 월드 안정성 NO-GO

SOURCE·별도 반복·실제 컴파일 경로의 필수 검증을 끝냈다. 마지막 소비자는 exit0/751.4979686249862s, stderr0으로 종료했다. 세 경로의9행 시작 검증은 통과했고, 실제 전체 JSON·raw와 최초 실패가 일치한다. **원래 월드 안정성은 NO-GO다.** ALIGNED960의 이동·기울기 실패, OFFSET315/YAW243의 유한 바닥 footprint 실패를 그대로 보존했다. 1200단계나 공개 엔진 통과가 아니다.

전체 main4554승인 단계와 별도 short controls147단계(75수용/72거절)를 구분한다. 원래 중단의 기록된851단계는 별도 역사다. 미확보 원래 consumer 종료 코드를 복원했다고 주장하지 않는다. 완료한 SOURCE/control/9행과 repeat controls는 재실행하지 않았다. 저장 표현만 수정했으며 물리 계산·입력·법칙·허용 오차·상한은 그대로다.

정확한 로컬 범위는 `1614fdf964806f2ab76f018145b33323bfdaf73c` → **`b774fbe255aaa66a857e3c1dffe18a7b542058ed`**, 새 소유 경로191개뿐이다. 기존 추적 파일은 유지했다. 실제 원래 빌드·타입과542개 산출물,732개 실행 전 소스 핀, 초기 타입·저장·표현 오류를 보존했다. Root는 세 manifest24/41/62자료와 Git blob·해제 해시를 확인했다. 최종 manifest SHA256 `b9f3a446022d8bedf65070f5ea43694fedcc7208b7de408c5067a6ce608cd42d`, final logical276,982,844B/native unique93,585,905B다. 독립 데이터·출처 감사도 통과했으며 감사에서 물리를 다시 실행하지 않았다.

[실제 네이티브 결과](https://github.com/barocss/barocss/issues/1399#issuecomment-6103873262), [정확한 Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6103875039). **Native complete; exact adoption pending. #1399는 OPEN이다.** 실제 채택을 확인한 후 지정 실험을 마감한다. 그때도 #1179/#660 엔진 목표는 OPEN이다. 현재 Integration 화면·저장·열기·복구는 #674/#1254의 별도 항목이며 발행·하중 보정·성능·Box3D 동등성을 주장하지 않는다.

다음은 [실제 스택 안정성 질문](Physics-Rigid-Stack-Stability-Gap)과 기존 #1179의 [독립 힌지 모터·보고 계약](Physics-Hinge-World-Integration-Preparation)이다. Contact 지지·회전 응답/작은 gap과 위치 지지/lever-arm 일관성을 새 법칙 전에 명시한다. 이미 채택된 #1349의 모터·보고 소비자 준비는 #1399 화면 대기를 시작 조건으로 삼지 않는다.

## 다음 물리 모델의 질문과 독립 힌지 준비

[실제 스택 안정성 간격](Physics-Rigid-Stack-Stability-Gap)을 저장된 SOURCE 데이터로 정리했다. 위치 solve·독립 참조·점 임펄스 ledger가 통과해도 자세 안정성과 유한 바닥 포함 조건은 실패한다. 위치 단계는 q/v/omega를 바꾸지 않았다. OFFSET25와 YAW35에서는 최종 바닥 contact impulse가 없는데 위치 floor 행의 lambda가 양수인 기록이 있다. lambda의 kg·m를 impulse의 N·s로 해석하지 않는다. Contact 지지·회전 응답, discrete gap과 위치 지지의 관계, 위치 이동 후 lever arm 일관성이 다음 기존 #1179의 질문이다. 원인은 아직 확정하지 않았다. 새 법칙·입력·참조 계약 없이 같은 모델을 다시 돌려 진전을 주장하지 않는다.

독립된 [힌지 모터·보고 준비](Physics-Hinge-World-Integration-Preparation)는 채택된 #1349를 사용한다. Root는 이전 accepted report 각도 권위, exact pose target의 다음 report, cap 전에 한 번 호출하는 copied observer, 예상 cap 거절과 accepted World GO의 구분을 선택했다. 독립 검토에 따라 KE/objective만 비음수이며 motor work·command work·free/projection ΔK는 signed finite다. 독립 예상 FREE는 원래 매 scalar 연산의 binary64 반올림을 따르며 후보 frame을 예상 초기값으로 쓰지 않는다. 에이전트 3개가 API key/error/copy 계약, 독립 참조, 고정 입력을 병렬로 상세화한다. 전체 before-code 계약과 실제 소스 고정 전에는 새 계산을 실행하지 않는다.

## 2026-10-11: #1399 누락된 반복·컴파일 검증만 실행

최초 저장 오류와 세 SOURCE 품질 실패, JSON의 -0 비교 오류를 모두 보존했다. 새 코드 `2461f26342f8e48b944d881f10b5430df8c62c0a` → 전체 고정 `a1b9e0a500857abb30708cb7d29b6bf427bfa18c`, 소스732개 SHA256 `1ff2eee714833940b61fdb35571e7e06c68c0f0bee89f05ebdb1609d3cb4c3a0`. 기존730개 소스는 그대로다. 새 코드는 원래 JSON 표현을 바이트로 비교한다. 수치 실패가 나온9행 시작 결과는 하네스 오류로 바꾸지 않고 그대로 보관한다.

실제 원래542개 빌드 산출물의 새 소비자 ledger SHA256 `1d223c226258ccbbeb1045f42688716a82673591b0b1fb2234c2b1584d7b995e`를 실행 전에 공개했다. 성공한 빌드·타입 검증은 재실행하지 않았다. [실행 전 영수증](https://github.com/barocss/barocss/issues/1399#issuecomment-6103704235).

새 출력 `/tmp/physics-1399-parity-completion`에서 source-repeat9행·세 월드와 genuine compiled controls·9행·세 월드만 한 번 실행 중이다. 완료된 SOURCE 월드·controls·9행과 repeat controls는 보존된 실제 결과를 사용한다. 원본 월드 raw/JSON 전체 바이트 비교와 모든 기존 물리 기준은 그대로다. 전체 반복 일치 결과와 정확한 통합은 아직 없다. #1399/#1179/#660은 OPEN이다.

## 이전 9ca19dd4 실행의 종료 기록

아래는 최초 continuation의 종료 기록이다. 위의 새 missing-stage 실행과 구분한다.

# Current #1399 continuation result — physical NO-GO and separate reporting failure

Actual process is terminal. `/tmp/physics-1399-world-continuation/consumer.receipt.json` records Node22 continuation exit1 and385.08475595898926seconds; PIDs59161/controller59149 are absent. The last short chat's running wording is stale. [Exact terminal evidence](https://github.com/barocss/barocss/issues/1399#issuecomment-6103679430). No Planner physics trial or restart occurred.

| Source World | Accepted steps | Actual first quality failure | World GO |
| --- | ---: | --- | --- |
| ALIGNED | 960 | horizontal drift1.2024224930149647m>.01m; tilt1.5714045640760788rad>1degree | false |
| OFFSET | 315 | footprint outside finite floor | false |
| YAW | 243 | footprint outside finite floor | false |

Saved source summaries retain nearzero penetration and resolved independent reference precision. Those observations do not establish upright/contained/stable World dynamics. Original source controls/nine-row GO and original ENOSPC/initial+851prefix evidence remain immutable; source continuation results do not replace them.

A subsequent distinct execution failure stops source-repeat control equality: live negativezero versus persisted positivezero through JSON.parse at continuation runnerline39. Source-repeat controls already executed and were stored; do not rerun them to repair the comparison. Source-repeat nine/main and compiled stages are unrun. Owner was notified once with exact receipt/process/summary evidence. Freeze a narrow reporting/provenance repair for the declared persisted representation while retaining native signed-bit evidence; continue only failed/unrun remainder. Do not restart accepted source World/controls/nine, retag incomplete work as passed or alter physical inputs/law/tolerances/budgets to erase NO-GO.

#1399 stays OPEN until complete truthful source/repeat/emitted outcome/provenance is recorded. A completed bounded NO-GO experiment can be preserved without claiming public/full World GO. #1179 independent hinge-world contract preparation and the full #751/#660 physical-engine roadmap remain required. Future model selection must address measured stability/contact/containment requirements through explicit new scope, not silent gate relaxation. Viewer/force calibration/Box3D parity/global accuracy/performance/release remain separate and unproved.

---

## 2026-10-11: #1399 세 원본 월드의 실제 품질 실패 확인

전체 쌍 위치 솔버를 적용한 원래 장면에서 첫 품질 실패를 확인했다. ALIGNED는 960단계에서 수평 이동1.2024224930149647m와 기울기1.5714045640760788rad가 기존 기준0.01m·1도를 넘었다. OFFSET315와 YAW243은 물체 footprint가 유한 바닥 밖으로 나갔다. 세 장면의 총1518단계는 실제 승인됐다. 위치 요청·독립 Fraction·점 임펄스 ledger 검증은 그 기록에서 통과했다. **접촉 관통 제약의 통과가 장면 안정성 통과를 뜻하지 않는다. 1200단계 목표는 NO-GO다.**

독립 저장 데이터 검사는 JSON1521기록과 raw15183프레임/14,211,288B를 확인했다. 이전 ALIGNED initial+851단계의 JSON·raw852개는 정확히 같다. 새 물리 계산을 감사 과정에서 다시 실행하지 않았다. 첫 실패와 전체 원본 자료는 로컬 `b7c95308`에 보존했다. Manifest41개/92,803,065B SHA256 `8a1681d5581de8876c7dd3e2446e1410a99d72164f0edf4672ba44d0182c5129`.

이후 source-repeat control은 실제 계산돼 저장됐지만, JSON에 저장된 +0와 메모리의 -0를 직접 비교한 assertion에서 하네스가 중단됐다. SOURCE/repeat control의 압축·해제 바이트는 같으며, 기록된 차이는190개의 -0/+0뿐이다. Consumer exit1/385.08475595898926s와 최초 stderr를 보존했다. JSON만으로 지워진 부호 비트를 복원했다고 주장하지 않는다. 월드의 raw 바이트 비교는 그대로 필수다.

같은 #1399에서 **누락된 repeat9행/월드와 compiled controls/9행/월드만** 이어가기 위한 저장 표현 비교 계약을 코드 전에 고정했다. 완료한 SOURCE 월드·control·9행과 repeat control은 재실행하지 않는다. 물리 입력·계산법·허용 오차·상한은 바꾸지 않는다. [실제 실패와 후속 계약](https://github.com/barocss/barocss/issues/1399#issuecomment-6103671285). #1399는 전체 필수 증거와 정확한 통합이 확인되기 전까지 OPEN이다. 공개 엔진·Viewer·발행 검증은 완료하지 않았다.

## 2026-10-11: #1399 저장 증거 수정 후 미완료 검증 재개

원본 중단 기록과 물리 계산은 보존했다. 저장 코드만 수정했다. 전체 기록의 실제 바이트와 raw를 비교하고, 기록 수·길이·해시·EOF가 일치한 후 하드링크를 만든다. 실제 저장량은 device/inode 기준으로 계산한다. 기존 출력 파일에는 추가로 쓰지 않는다. 에이전트 3개가 변경 범위, 원본 증거, 저장 코드를 나눠 검토했다.

새 소스 `6e3eb2f8f28d8ae30a4007df2faa23a9fc6e0d21` → 고정 `9ca19dd43afe88b01f887787fad44745ef7d9f40`, 소스 핀730개 SHA256 `9511165e488301c0e7de87a71c1d53c6842b27e7672ea3e29618cd1126472be8`. 이전726개 중 consumer의 허용된 저장 함수 연결 3곳만 달라졌다. 물리 모듈·독립 참조·입력·허용 오차·계산 한도는 같다. 저장 파일 syntax4개와 데이터만 쓰는 검사8개가 통과했다. 이 검사는 물리 계산을 호출하지 않았다.

실제 기존 산출물542개를 다시 확인했다. 새 소비자 ledger SHA256 `c90531947d23c993c9e802452860ccfd05c374e238625a5171d4d15a900c916d`이며, 원래 빌드·타입 소스와 커밋을 별도로 유지한다. 성공한 빌드·타입·source controls·9행 시작 검증은 재실행하지 않는다. [실행 전 산출물 기록](https://github.com/barocss/barocss/issues/1399#issuecomment-6103567171).

새 출력 `/tmp/physics-1399-world-continuation`에서 한 번의 후속 소비자 검증을 시작했다. 미완료 ALIGNED는 원래 fixture의 step0에서 다시 시작하며, 저장된 initial+851step의 바이트를 모두 비교한다. 이후 실행하지 못한 OFFSET/YAW와 repeat/compiled 흐름을 검사한다. 저장 한도280MiB+고정20MiB+비상2MiB는 그대로다. 원본 출력에는 쓰지 않는다. **진행 중이며 전체 World 결과는 없다. #1399는 OPEN이다.** Native 통합·Viewer·발행 검증도 완료하지 않았다.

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

## 다음 실제 월드 작업 — 2026-10-11

#1384의 [API·오류·참조·검증 계약](Physics-Live-Signed-Row-Closure-World-Contract)을 고정하고 격리된 소스 작성에 들어갔다. 월드/접촉점 기록, 행 선택/한도, 독립 Fraction/Decimal 참조를 세 에이전트가 나눠 작성한다. 아직 새 물리 실행 결과는 없다. 원래 실패와 통합 후 검증 항목을 유지한다.

## 최신 통합 확인 — 2026-10-11

#1344와 #1349의 지정 범위 이슈를 마감했다. #1344는 `1a4278a8fc4a1e84cbf73591027f55e591678571`에 새 파일 90개가, #1349는 `527a4407207e32a801365f1b59c071469948aa19`에 새 파일 71개가 정확히 반영됐다. 각 통합 커밋의 실제 부모, 전체 변경 경로·모드·blob과 현재 develop의 포함 관계를 확인했다. 검증 자료 64개/47개와 gzip 해제 해시 15개/7개도 일치한다. 수치 실험을 재실행하지 않았다.

[접촉 모델 통합 확인](https://github.com/barocss/barocss/issues/1344#issuecomment-6100493749), [힌지 모델 통합 확인](https://github.com/barocss/barocss/issues/1349#issuecomment-6100494015). 상태는 **merged; integration validation pending**이다. 기존 #1264/#1279/#1309의 물리 실패와 처음 발생한 타입·가드 오류는 보존했다. 현재 Root 화면·저장·열기·복구는 #674/#1254의 별도 검증이다.

다음 #1384는 실제 통합된 접촉 모델을 사용할 수 있다. 격리 브랜치 `codex/physics-signed-closure-world-1384`의 기준은 `527a4407`이다. 에이전트 3개가 정확한 API·단계·트랜잭션, 행 선택·오류·리터럴, 독립 참조·실제 점 임펄스 기록을 나눠 준비한다. 원래 명령은 스텝 입력이며 기존 명령 큐는 없다. 원래 64회 속도 계산과 한 번의 위치 단계를 유지한다. 아직 새 월드 계산을 실행하지 않았다. 모든 계약을 고정한 뒤 소스를 작성하고 전체 실제 소스·참조를 첫 빌드 전에 고정한다.

기존 #1179 힌지 준비도 통합된 #1349를 사용할 수 있다. 원래 외부 #1279 보관 경로와 모터·보고 단위·상한 계약은 계속 필요하다. 이번 통합은 실제 월드·모터·하중·10초·Viewer·공개 엔진·발행 통과를 뜻하지 않는다.

# Physics product roadmap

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

## 다음 실제 월드 준비 — 2026-10-11

기존 #1179에서 [힌지 월드 단계·모터·보고 계약](Physics-Hinge-World-Integration-Preparation)을 준비한다. #1349의 분리 모델 GO와 실제 World 검증을 구분하며 중복 이슈를 만들지 않는다. 접촉 월드는 #1344의 실제 결과와 정확한 통합을 시작 조건으로 별도 계약을 준비한다. 실제 #1264 소스의 속도 계산은 64회이며 위치 단계는 한 번이다. 이전 8회/32회 위치 단계를 다시 도입하지 않는다. 현재 자세만으로 행을 늘리는 방법은 아직 실행하지 않았다.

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

## 정확한 로컬 통합 확인 — 2026-10-11

#1298, #1308, #1309는 정확한 통합 파일과 원래 증거를 확인한 뒤 범위 이슈를 마감했다. 통합 화면·저장·열기·복구는 #674/#1254에서 **merged; integration validation pending**이다. 새 수치 실행이나 브라우저 검증은 하지 않았다. #1179/#660의 전체 엔진 목표는 계속 열려 있다.

| 이슈 | 실제 통합 커밋 | 원래 파일 확인 | 보존한 결과 |
|---|---|---:|---|
| #1298 | `b69ea25d574f7af638b0456f01409fb94014eddd` | 새 파일 57개, mode/blob 일치 | 제한된 선택 면 캡슐 월드 GO |
| #1308 | `d6b552f98f4a509611ffce42a65080db063fdda0` | 새 파일 58개, mode/blob 일치 | 보관된 쌍 진단 GO |
| #1309 | `0836f3e78fcc98021b6204ba3d16cbae3f309213` | 새 파일 59개, mode/blob 일치 | 자세만 보정한 모델의 각운동량 NO-GO |

[1298 작성자 확인](https://github.com/barocss/barocss/issues/1298#issuecomment-6099168927), [1308 작성자 확인](https://github.com/barocss/barocss/issues/1308#issuecomment-6099169311), [1309 작성자 확인](https://github.com/barocss/barocss/issues/1309#issuecomment-6099168589). 각 원래 작업 공간은 같은 네이티브 HEAD이며 깨끗하다. 증거 manifest와 포함된 33/38/40개 파일 해시도 일치한다. 코드 통합은 물리 실패를 통과로 바꾸지 않는다. 외부 #1279 기록은 여전히 명시된 의존성이다.

다음 #1344·#1349의 부모 코드는 준비됐다. 현재 화면 검증을 기다릴 필요는 없다. 새 API·오류·모델·입력·독립 참조·수치 기준을 고정한 뒤 구현한다. #1349는 격리된 작업 공간 `codex/physics-hinge-velocity-1349`, 기준 `d6b552f9`에서 준비 중이다. 보조 에이전트 3개가 모델·독립 참조·검증 흐름을 나눠 설계한다. 아직 새 후보나 수치 실행은 없다.

## Current outcome and public scope — 2026-10-11

#1309 has a measured pose-only momentum **NO-GO**, native `1381164c5752671c7f1197f27d8a8894537b01d9`, [actual receipt6098964295](https://github.com/barocss/barocss/issues/1309#issuecomment-6098964295). Total Lz changes from0.2 to0.18421219880057702kg·m²/s; loss0.015787801199422996 exceeds the fixed1e-7 threshold in all three graphs. Anchor closure alone is insufficient. Original TS2304/TS2345 and compiler-only repairs remain. Process exit0 records a completed experiment, not a physically accepted model.

Existing #1349 is a separate, unmeasured detached pose-plus-velocity contract requiring exact parent adoption and its own rank/scaling/error/reference freeze. #1344 is an independent archived signed-separation reference with retrospective pair selection; neither is a public world repair, motor/reaction result or full engine GO. Public Physics remains renderer-neutral metres/kg/seconds, right-handed world poses and copied states; original CAD source, collision proxies and display data retain separate authority.

The earlier pre-execution predictions below remain dated historical evidence. The current measured result above supersedes their status, not their original source/threshold records.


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

## 병행 구현: 캡슐 월드와 접촉 진단 — 2026-10-10

- **#1298 캡슐 월드:** 캡슐 입력 처리, CCD 연결, 월드 상태 커밋과 독립 비교기 소스를 작성했다. 소스 비교에서 원래 8회 접촉 처리, 이벤트와 쿼리가 유지됨을 확인했다. 실행 도구를 완성한 뒤 전체 소스를 고정하고 빌드와 실제 수치 흐름을 실행한다. 아직 실행 결과는 없다.
- **#1308 접촉 진단:** 별도 작업 공간 `physics-coupled-diagnostic-1308`에서 구현을 시작했다. 기준 커밋은 `63d20195a9d980a31930c682ed56e8be87d5a11f`다. [구현 전 계약](https://github.com/barocss/barocss/issues/1308#issuecomment-6098086649)에 파일 소유권과 검증 조건을 고정했다. 원래 실패 상태 9개를 복원하고, 각 상태의 36개 쌍을 비교한다. 월드나 솔버를 다시 실행하지 않는다.
- **#1308 입력 증거:** 원래 #1264 파일 86개가 통합 커밋과 일치한다. 증거 파일 63개의 바이트·해시와 압축 해제 해시, 당시 소스 해시 356개를 확인했다. 현재 CAD 진입 파일에 새 export가 추가된 차이는 기록했다. 기존 해시를 바꾸지 않았다.
- **에이전트 소유권:** 한 에이전트는 #1298 실행 도구를 완성한다. 다른 두 에이전트는 #1308 상태 복원·비교 흐름과 독립 수치 참조를 나눠 작성한다. 주 에이전트는 전체 소스 고정, 실제 빌드·실행, 증거와 위키를 맡는다. 서로의 파일을 수정하지 않는다.

#1264의 2 mm 침투 실패와 #1294의 진단 전용 GO는 유지한다. 각 후속 이슈의 전체 소스·입력·오류·참조를 고정하기 전에는 수치 검증을 실행하지 않는다. 통합 화면·저장·복구 검증은 #674/#1254에서 별도로 추적한다. 현재 상태는 **merged; integration validation pending**이며 발행 결과가 아니다.

## All three successor code dependencies available — 2026-10-10

Exactadoptions1280=b8d4fb1f,1264=41d3bf35,1294=63d20195a9d980a31930c682ed56e8be87d5a11f areverifiedbyRoot.1294actualparent18a30a46,44/44nativeownedmodes/blobs from6bd3376d→4e4f3070exactandadoptedHEADancestryretained. Original1279archiveisstillpreservedat /Users/user/.codex/worktrees/physics-multi-hinge/barocss HEAD0de27c51574e2da6b09966c7ef0c28435d9c9592; itisnotcopiedintosharedRoot. The1294historicalrunnerrequiresits originalexternalparentHEAD; nocurrentRootselfcontainedreplayclaimed. OldwholeCADindexpinischangedcurrentindex, notrewritten.

#1298 isIMPLEMENTING withthreehelpers atb8d4fb1. #1308 and#1309 have actualcodedependencyavailable; eachstillrequiresits ownbeforecodecontractselection/fullsource-input-error-referencefreezebeforeexecution. Detailedoriginalconsumer/numeric/copy/errorownershipplansarealreadyinWiki/Issues. Thisisnotanotherparenttrialrequestorintegratedscreenwait. #1264physicalNO-GO/#1279physicalNO-GO/#1294diagnosticGOonly remain. No publicengine/fullCCD/jointrepair/cost/Viewer/releaseGO. Currentcomposedvalidation remains**merged; integration validation pending**674/1254.

## Scoped dependency delivery checkpoint — 2026-10-10

#1280 is CLOSED after exactlocaladoptionb8d4fb1f74e977fe25fa3a7093fa807943f207e6. Root independentlyverified46/46native modes/blobs and28artifacthashes plus276historicalsourcepins. [Canonicalclosure6097962677](https://github.com/barocss/barocss/issues/1280#issuecomment-6097962677) preserves selectedfaceGO and firstcompilerrepair; #1298 isimplementingunder[6097948886](https://github.com/barocss/barocss/issues/1298#issuecomment-6097948886).

#1264 is CLOSED after exactlocaladoption41d3bf353078cdad5cb1c0cdbd99b972e0eb79cc, parent239c64ee. Root independentlycompared86/86native modes/blobs from20168168→d2e6f59a; current18a30a46 retainsadoption. [Canonicalclosure6097974561](https://github.com/barocss/barocss/issues/1264#issuecomment-6097974561) retains physicalNUMERICAL_NO_GO atALIGNED5/OFFSET3/YAW4 andalloriginal2mmgates. #1308 archiveddiagnostic canstartafterits ownfullsource/input/errorfreeze; itdoesnotneedanotherparentworldcampaign. This closureiscompletedboundedexperimentdelivery, notsolverrepair/worldGO.

Both scopedadoptions are **merged; integration validation pending**674/1254. No currentproducerreplay, integratedscreen/file/recovery, force/cost/refinement/publicengine or releaseclaim. Existing1308/1309/1298contracts remainseparate; noduplicateIssue ornewPlannerapprovalgate.

## Execution started after exact CCD-00 adoption — 2026-10-10

Actual local adoption #1280 is **b8d4fb1f74e977fe25fa3a7093fa807943f207e6**, parentded1ef68. Root compared all46native/adopted modes and blobs from native6bd3376d→43ea7abc:exact46/46. Native selectednegative-Xface GO and manifestaa80b2a2 remain; original firstTS18048/guardrepair retained. This does not establish fullWorldCCD/angular/friction/publicengineGO. Current composed checks stay **merged; integration validation pending**674/1254. Historical wholeCADindex freeze is not silently rewritten or replayed.

**#1298 is implementing** in managed physics-capsule-world-1298 atb8d4fb1. [Before-code contract6097948886](https://github.com/barocss/barocss/issues/1298#issuecomment-6097948886) selects complete difference ledger and exacterrors. Three helper owners separate candidateparser/CCD/stagedworld, consumer/buildgraph/controls and independentreference. Onlynew examples/physics-rigid-capsule-face-world-reference/**; publicPhysics/root/lock/originalexamples untouched. Fullsourcefreeze/measurementcommit, affectedbuild/stricttypes, actualemittedfreeze precede ONE source/repeat/compiled-helper consumer. No numerictrial run yet.

Exactliteralbox[0,0,0]/half[.001,1,1], identity orYyaw.2; halfdt1/240 admitted besideoriginal1/120; empty/absentjoints equivalent. Preserveoriginal eightdiscretepasses afterCCD. Any actualnonzerospin/orientationchange is immediate physicalNO-GO, no reset/clamp. Full/half compare finalbody/time/firstabsoluteepisodehit withowncursors1/2, notwholelaststate. Diagnosticsnullclear andzero-timehit remain distinct. Unknownexceptions propagate; copiedobserver failures preserveacceptedstate. Nextcontact/hinge cards1308/1309 still followtheir own actualdependency availability.

Updated: 2026-10-10. Scope: BaroCSS's own reusable 3D rigid-body engine, with bounded existing previews and separately qualified simulation extensions. The owner-named Box3D comparison now has an explicit [engine target and completion gates](Physics-3D-Engine-Target). [Product family goal #660](https://github.com/barocss/barocss/issues/660) remains active. This is the canonical product roadmap; [Physics Manual](Physics-Manual) records implemented APIs and evidence. An open Issue describes work; it does not mean the API exists. Discovery Issues establish a consumer, exact profile and acceptance before implementation starts. Conditional delivery Issues may be created in advance, with explicit start gates, while dependencies await.

## Current Physics execution

#1234/#1252/#1263 scoped native tasks are CLOSED after exact local mergesf2c96057/98010f83/20168168. #1264 now completed its frozen native trial: build/types/consumer exit0; physical2mm penetration NO-GO at ALIGNEDstep5 (3.4315556403973985mm), OFFSETstep3 (2.1964824677117244mm), YAWstep4 (2.1317300099907652mm). All3source/repeat/compiled-helper graphs agree. Linear Fraction/KKT checks pass for the reached rows, but accepted all-pair geometry fails. Preserve the failed candidate; [CONTACT-13 #1308](https://github.com/barocss/barocss/issues/1308) and [full diagnostic contract](Physics-Rigid-Coupled-Position-Diagnostic) locate omitted/new/residual pairs before a different solver law. No tuning or10s/refinement/cost/browser GO.

#1294 final hinge residual diagnostic GO is recorded at native4e4f3070: build/types/oneconsumerexit0,24observations and exactsource/repeat/compiledparity. A freshoriginalcall still leaves angle residual1.136839100635001e-8rad aboveoriginal1e-9; parent1279physicalNO-GO remains. [JOINT-02 #1309](Physics-Rigid-Coupled-Hinge-Reference) plans a distinct coupled angle/anchor reference. #1279 physicalNO-GO and #1280 private selected-faceGO still require exact sole Integration adoption; #1298 capsule-face world is planned with source-only difference design. Engine#1179/family#660 stayOPEN. Final read-only Integration snapshotee87676c7b08e675dcbe426e9fc9ca9b72ff0939 contains0trackedpaths for each of1279/1280/1264/1294ownedprefixes. Exactadoption therefore remains unavailable for the planned consumers; this is a path check, not only an ancestor check. Later Integration screens/files/recovery are separately tracked674/1254.

## Latest Integration availability policy

The [owner policy recorded in #674](https://github.com/barocss/barocss/issues/674#issuecomment-6085589830) supersedes older post-merge screen/file/recovery waits. Sole Integration merges an eligible immutable native delta and records exact native/merged SHAs; downstream authors may use that actual code and retained native proof immediately. Track later integrated screen/Save/Open/recovery checks explicitly as **merged; integration validation pending**. Do not mark them passed or call a merge fully validated/published. Author affected builds/actual own flows, real public ABI/model GO and module ownership remain mandatory. A native candidate still absent from develop is not adopted. Preserve older actual full/failed receipts as history.

## Product outcome

A developer loads a real native BaroCAD part, assigns an explicit collision proxy and mass, steps a Physics world, and sees the returned pose and contact in Viewer. A small assembly can later receive forces, rotate, touch, rest, and move through a limited joint. The developer can inspect why a contact occurred and reproduce an accepted simulation from a versioned input. The CAD model remains authoritative and unchanged; the collision proxy and simulated pose are derived data.

The completed first target was **bounded interactive assembly preview**, followed by bounded visual water/particle simulation. The development target is now an **independently usable 3D rigid-body engine**: configurable scenes, composable contacts/joints/CCD, broader admitted collision geometry, measured scale, long-lived worlds and defined replay. [Physics-3D-Engine-Target](Physics-3D-Engine-Target) states current gaps, ordered milestones and unmeasured acceptance targets. [PHYS-ENGINE-00 #1179](https://github.com/barocss/barocss/issues/1179) is the next core contract/qualification question. Water, cloth, soft, gas and engineering reference work remain separate extensions with retained evidence. A visible demo must say when a box or sphere proxy differs from the CAD surface. We will not call mesh triangles exact NURBS contact, a simulation joint an authored CAD constraint, or a Viewer pose a native model edit. The host owns the wall clock and rendering. Physics owns admitted simulation state and its fixed steps. The host declares XYZ mapping and converts CAD/Viewer mm to Physics metres once at the boundary.

## Current core priority — 2026-10-10

**목표:** 렌더러 없이도 사용할 수 있는 3D 강체 엔진을 만든다. 지원하는 형상, 접촉, 조인트와 CCD를 하나의 월드 계약으로 제공한다. 품질, 오류 처리, 실행 비용을 측정한 뒤 지원 범위를 넓힌다. Box3D는 기능과 품질의 비교 기준이다. 현재 동등한 수준을 달성했다는 검증은 없다.

| 현재 항목 | 확인한 결과 | 다음 작업 |
| --- | --- | --- |
| 첫 범용 월드 계약 #1179 | 입력 수용 범위만 검증했다. 전체 엔진 검증은 미완료다. | 아래 ENGINE-01부터 ENGINE-05까지 순서대로 진행한다. |
| 8개 상자 접촉 | #1185, #1191, #1204는 수치 또는 안정성 기준을 충족하지 못했다. 실패 자료를 유지한다. | 접촉 형상과 솔버의 실제 실패 원인을 좁힌다. |
| 전역 접촉 솔버 #1219 | 면 접촉 전용 모델은 세 장면 모두에서 초기에 실행을 거부했다. 실제 병합83bbaba7를 확인하고 범위 이슈를 마감했다. 물리 품질은 NO-GO다. | [#1226](Physics-Rigid-Manifold-Refusal)의 네이티브 검사에서 접촉점 제거 분기를 확인했다. [#1233: SAT 피처 기반 접촉 형상](Physics-Rigid-Feature-Geometry)의 네이티브 검증이 통과했다. 정확한 병합4885bd13을 확인하고 #1233을 마감했다. [#1234: 전역 월드 검사](Physics-Rigid-Feature-Contact-Reference)는 네이티브 물리 품질 NO-GO다. [#1252: 침투 실패 분석](Physics-Rigid-Feature-Penetration-Diagnostic)을 진행한다. |
| 화면과 저장 흐름 | 기존 네이티브 검증과 현재 통합 검증은 별도다. | 미실행 통합 화면·저장·열기·복구는 OPEN #674에서 추적한다. 이 항목만으로 코드 소비를 대기하지 않는다. |
| 유체·천·연성체 등 | 기존 제한된 결과를 유지한다. 범용 강체 엔진의 완료 기준을 대신하지 않는다. | 강체 핵심 이후 각 모델의 수치·비용·실제 화면 조건에 따라 진행한다. |

#1226은 정확한 병합을 확인하고 범위 이슈를 마감했다. #1233은 접촉 형상 검사를 통과했고 정확한 병합4885bd13을 확인한 뒤 마감했다. 후속 월드 검사 #1234를 시작했다. 접촉점, 캐시, 통계, 오류 처리와 품질 기준을 기록했다. 실제 #1234 기본 월드 검사에서 세 장면 모두2mm 침투 기준에 실패했다. 다음 #1252에서 저장 상태의 침투 쌍과 SAT 축을 분석한다. 공개 솔버, 형상 수, 전체 엔진 지원 범위는 확대하지 않았다. 상세 수치와 정확한 커밋은 이 페이지의 각 영수증과 [엔진 완료 기준](Physics-3D-Engine-Target)에 남긴다.

## Roadmap checkpoint and extension ledger

The 2026-10-09 audit under [#972](https://github.com/barocss/barocss/issues/972) compared live Issue states, package exports/source and local Integration `cd03a361998d9ebe6ed0849cc746181442d0efd4`. The completed rigid and 256-particle water profiles are milestones within this roadmap. The whole roadmap remains active.

| Next step | Current stage | Work to advance it |
| --- | --- | --- |
| PHYS-DEMO-01 #968 | Closed; [merged-head receipt](https://github.com/barocss/barocss/issues/968#issuecomment-6079076966) at `cd03a361` | Same-server water and standalone route acceptance is complete |
| SOFT-00 #825 | Cloth numerical discovery; locally adopted and CLOSED | [Integration receipt](https://github.com/barocss/barocss/issues/825#issuecomment-6079444225). CLOTH-01 #978 and GPU #979 are locally integrated/CLOSED; Viewer #980 is adopted atf97db3d8; actual host #981 scopedCLOSED after exactba443963 adoption; native20626afe proof retained; current integrated validationpending674 |
| GRANULAR-00 #827 | Granular discovery | Native frozen 256-centre numerical trial completed at `9a945bf3`; #827 remains OPEN for Integration acceptance. CPU/GPU/Viewer/host #999–#1002 stay planned; real grain display and pile-scale friction remain unproven. |
| SOFT-01 #826 | Originaldynamic andfixedorder nativeNO-GO; nextindependentwork-budgetquestionPLANNED | Original383fcompressionfails; selectedvolume-first1c37 meetsvolume.133325 butedge.302261>.25. [Nextquestion6094502750](https://github.com/barocss/barocss/issues/826#issuecomment-6094502750) preserves.4m/.2kg/125nodes/384tets/604edges/plane/pins/material/dt andcomparesonly8x8vs8x16 work. All unchangedquality/refinement/raw/CPU/browsergates; UNMEASURED. Existingdiscovery826, no public1003–1006code or missing-modelGO bypass. |
| DEV-01 #1010 / entry consistency #1022 | Source-default accepted; error code actually merged, current integrated validation pending | [#1010 receipt](https://github.com/barocss/barocss/issues/1010#issuecomment-6081921614) at `ab81aaca`; conversion lease ended. [#1022 native receipt](https://github.com/barocss/barocss/issues/1022#issuecomment-6082349684), `ab81aaca` → `37ab94e0`, clean source `38072294`: four existing class references and six genuine errors agree in source and explicit compiled modes. Exact native37ab is actually merged at2f3fca83; current integrated build/source+compiled follow-up remains pending under674. #1022 stays OPEN until its scoped current receipt, but code is available. |
| FRACTURE #828 | Native bounded numerical NO-GO; adoption pending | [Actual receipt](https://github.com/barocss/barocss/issues/828#issuecomment-6082893889), `397ac1e5` → `a099dbe1`, clean source `aa4e45ac`: release references pass; floor exit129, below-Y0 after exit132, position bound165 and settling fail. [Diagnostic #1035](https://github.com/barocss/barocss/issues/1035) planned; actual Viewer #1028 stays gated. |
| GAS #829 | StandaloneCGreferenceGO; fullcoupled32³/4s NO-GO | Native62ac coupling accepts200thenrealCGstep20164caprefuses/wholepriorstateretained. Independentfullraw/force/transport/pressureproof; original4stranslationloses≈50%RMScontrast. [Physics-Periodic-Gas-Coupling](Physics-Periodic-Gas-Coupling) recordsactualfailure andplanned1155CGdiagnostic/1156lowerdiffusiontransport afterlistedadoption/subgate/freeze conditions. No fullgas/public1039/volume/CFDGO. |
| CHARACTER #830 / public1062–1064 / host1065 | Discovery830CLOSED/exactaggregateadopted; publiccode available; actualhost nativeGO | Discovery830dc6→a102 exactcff9ee87/62blobs/nativeproof scopedCLOSED; currentreferencevalidationpending674. Query1062closed/adopted49372f48; public1064closed/exactec20329c/retainednativeproof. [Actual1065host6094492409](https://github.com/barocss/barocss/issues/1065#issuecomment-6094492409) b097→c908/cleanb65 qualifies all8scenes/1687states/3Dpixels/play/copy/refusal/contextrestore/resources and fullcallerbudget; exacthostadoptionconfirmed deff1d1b/scopedCLOSED, current integrated validationpending674. [Detailedhost](Physics-Character-Viewer-Host). No arbitraryterrain/physicalhumanoid/preciseCADcollision claim. |
| VEHICLE #831 | Native single sprung-mass numerical GO; Integration pending | [Actual receipt](https://github.com/barocss/barocss/issues/831#issuecomment-6084420450), `7ba424b6` → `48ee3efa`, clean source `a3f8cb31`: FREE/ROAD all-step reference errors pass, refinement ratios.4971/.4869. Existing force commands suffice; actual Viewer host [#1068](https://github.com/barocss/barocss/issues/1068) planned. Tire/contact/traction/full vehicles remain unmeasured. |
| ROBOT #832 | Native natural-stop PRIMARY NO-GO / separate DIAGNOSTIC GO; Integration pending | [Actual receipt](https://github.com/barocss/barocss/issues/832#issuecomment-6084713417), `84ee44ea` → `e8542027`, clean source `f109d5e7`: originalcap refuses127/retains126; pre-frozen.0011cap stops/holds240. Actual display [#1073](https://github.com/barocss/barocss/issues/1073) planned; no general robot/control/load claim. |
| CFD #833 | Native educational viscous-channel reference GO; Integration and engineering validation pending | [Actual receipt](https://github.com/barocss/barocss/issues/833#issuecomment-6085061255), `84ee44ea` → `271b27aa`, clean source `e54e4997`: finest velocity/flux error 0.0243% / 0.0409%; corrected oracle and all raw numeric hashes preserved. One-coordinate flow in 3D storage, no general CFD/API/display claim. CPU #1077 and real host #1079 planned. |
| FEM #834 | Native cantilever reference preparation ready; 3D FEM GO and Integration pending | [Actual receipt](https://github.com/barocss/barocss/issues/834#issuecomment-6085410107), `c33dbc88` → `8b71dc1a`, clean source `17851b39`: three original meshes/EB reference fields/byte proofs passed. No volumetric solve or stress accuracy claim. CPU #1085/real host #1086 planned behind actual 3D GO and validation ownership. |
| GEOM #835 | Native labelled proxy-loss comparison complete; exact merge and visual host pending | [Actual receipt](https://github.com/barocss/barocss/issues/835#issuecomment-6085732768), `d7665217` → `4571f466`, clean source `57afa62c`: AABB false positives 3/8, oriented slab 1/8; 50 μm near-clear false contact remains. Reuse existing primitives, no exact CAD API GO. Actual host #1091 planned. |
| PHYS-13 #776 | Deferred Canvas2D consumer | Keep the owner's 3D priority; later admit its independent planar bridge |

The existing #822, #940 and #836 no-go decisions apply to their measured cases. New evidence and a concrete consumer can justify a new narrow extension Issue. Discovery work is part of delivery planning; an open discovery row is not a completed capability.

## Actual starting point

- Viewer owns its direct pose frame after [#749](https://github.com/barocss/barocss/issues/749), locally integrated at `ec424fbcabd35275f6a64377eb8b96d2fe9b587e` with a Surface/Curve browser flow.
- The old independent Motion package and examples were retired in [#750](https://github.com/barocss/barocss/issues/750), locally integrated at `d57b2c23677d0e8f3a109873f4c070658eb3bf80`. Historical Motion Issues and Git history remain evidence.
- Physics v0 [#751](https://github.com/barocss/barocss/issues/751) is locally integrated at `30e0aeab7a366105a68274833c90c12d15c07ef2`. It handles caller-driven fixed steps, translating dynamic spheres, static spheres/axis-aligned boxes, gravity, normal contact and restitution. Its host SVG scene and compiled probe passed. The named Viewer consumer [#764](https://github.com/barocss/barocss/issues/764#issuecomment-6058767629) is locally integrated at `5228ccae98942057b1945ef8e4e65dc4bf2900f9` with actual WebGL2 and contact proof. See the [exact v0 contract](https://github.com/barocss/barocss/issues/751#issuecomment-6057569679) and [10 m safety addendum](https://github.com/barocss/barocss/issues/751#issuecomment-6057697372).
- Those v0 results alone did not establish release acceptance. PHYS-12 below later accepted a **bounded local candidate at one pinned commit**. Neither milestone is npm publication, full 3D rigid-body coverage, exact CAD collision or industrial accuracy.

## Ordered Issues

**PHYS-01..11** have separate local Integration receipts. PHYS-10 also has an actual merged-head Viewer proof. **PHYS-12** has a locally integrated bounded prototype checkpoint. The complete full gate and actual Viewer flow then passed at pinned local Integration commit `0a5a154696b324a400ad6d3a84a245771f8171d3`, accepting this bounded 3D profile as a local release candidate. This is not npm publication. Each Issue freezes its API and numeric thresholds before code using real consumer fixtures. The owner may refine or split an Issue when evidence requires it; preserve its original requirement and links.

| Order | Product result and boundary | Depends on | Issue / stage |
| --- | --- | --- | --- |
| PHYS-00 | Independent fixed-step sphere/contact v0, SVG host proof | — | [#751](https://github.com/barocss/barocss/issues/751) locally integrated |
| PHYS-01 | A real native Surface follows a Physics pose in Viewer; contact and proxy are visible without CAD source edits | #749, #751 | [#764 Integration receipt](https://github.com/barocss/barocss/issues/764#issuecomment-6058767629); locally integrated |
| PHYS-02 | The host can apply a bounded linear force/impulse and control a kinematic target at a declared step | PHYS-01 consumer | [#765 Integration receipt](https://github.com/barocss/barocss/issues/765#issuecomment-6058835499); locally integrated |
| PHYS-03 | Begin/stay/end contact events, bounded sensors and simple overlap/ray queries let a host react to the simulation | PHYS-02 state rules | [#766 Integration receipt](https://github.com/barocss/barocss/issues/766#issuecomment-6058871782); locally integrated |
| PHYS-04 | Dynamic spheres have unit orientation, angular velocity, inertia and torque with explicit frame/units | PHYS-02 | [#767 Integration receipt](https://github.com/barocss/barocss/issues/767#issuecomment-6058980729); locally integrated |
| PHYS-05 | Moving oriented boxes and capsules collide with admitted primitives and exchange linear/angular normal impulse at one point | PHYS-04 | [#768 Integration receipt](https://github.com/barocss/barocss/issues/768#issuecomment-6059052524); locally integrated |
| PHYS-06 | Tangential friction changes a measured sliding sphere and two dynamic spheres remain within declared 240-step stack bounds | PHYS-05 | [#769 Integration receipt](https://github.com/barocss/barocss/issues/769#issuecomment-6060480929); locally integrated |
| PHYS-07 | Bounded fixed/hinge joints connect static or kinematic A to dynamic B with anchors, hinge limit and copied reaction output | PHYS-06 | [#770 Integration receipt](https://github.com/barocss/barocss/issues/770#issuecomment-6060490163); locally integrated |
| PHYS-08 | An opt-in fast-body collision path prevents a specified sphere/fixture tunneling case | PHYS-05 | [#771 Integration receipt](https://github.com/barocss/barocss/issues/771#issuecomment-6060499687); locally integrated |
| PHYS-09 | A bounded broad-phase limits unnecessary pair checks without changing accepted contact semantics | PHYS-05, PHYS-08 | [#772 Integration receipt](https://github.com/barocss/barocss/issues/772#issuecomment-6060511024); locally integrated |
| PHYS-10 | A CAD-to-Physics adapter creates explicitly labelled supported proxies with qualified IDs and one unit/frame mapping | PHYS-01, PHYS-05 | [#773 Integration receipt](https://github.com/barocss/barocss/issues/773#issuecomment-6060710173); locally integrated |
| PHYS-11 | Versioned scene/snapshot replay reproduces accepted state and refuses unsupported or stale inputs | PHYS-03, PHYS-07 | [#774 Integration receipt](https://github.com/barocss/barocss/issues/774#issuecomment-6060720887); locally integrated |
| PHYS-12 | Accuracy, stability, scale, compatibility and independent-consumer gates define a release candidate | PHYS-01..11 as supported | [#775 pinned candidate decision](https://github.com/barocss/barocss/issues/775#issuecomment-6061577605); local candidate accepted for `0a5a1546` |

## Workspace source workflow

| Order | Product result and boundary | Depends on | Status |
| --- | --- | --- | --- |
| DEV-00 | Physics examples read `src` through a bundler without a manual Physics build; normal Node imports and published package exports still read `dist`. Verify root, CAD proxy and replay subpaths plus one independent built-package consumer. | PHYS-12 package contract | [#811 local Integration receipt](https://github.com/barocss/barocss/issues/811#issuecomment-6062065073); completed at `e8d1b8e1` |

DEV-01 [#1010](https://github.com/barocss/barocss/issues/1010) is **CLOSED and accepted locally** at `ab81aacade3def44e1736ab0b935a8f6b72278ae`, [Integration receipt](https://github.com/barocss/barocss/issues/1010#issuecomment-6081921614). Ordinary workspace main/types/complete exports use src; complete publishConfig main/types/exports use matching compiled dist, access public. All six Physics public entries remain. No required custom source condition or package alias. The temporary conversion-path lease ended with that exact immutable result; module feature ownership continues normally.

Actual all-six source flow231ownsrc/0owndist, transitive published-map compiled flow0ownsrc/160owndist, six original-config builds and the real source browser/cache/edit/restore flow passed. All39public JS/declaration maps were checked; only consumed APIs executed. Raw Node does not resolve internal .js imports to .ts; use standard TS transformation. Published maps and installed pnpm override were checked, not a pack/tarball/registry release. Future #999/#1003 contracts use this accepted convention.

[#1022](https://github.com/barocss/barocss/issues/1022) defines a NEW shared compiled-error consistency contract. #1010's original root/cloth equality assumption was not previously promised; source=true/compiled=false and the first strict assertion failure remain history. Physics froze and implemented the new contract after #1010 acceptance: package build adds only `--external:./types.js`, leaving root bundling and all src/publish maps unchanged. Root imports shared emitted dist/types.js used by cloth/fluid/fluid-cad. Direct compiled-root serving needs that sibling; existing bundled browser hosts resolve it during their bundle.

[#1022 native receipt](https://github.com/barocss/barocss/issues/1022#issuecomment-6082349684): `ab81aacade3def44e1736ab0b935a8f6b72278ae` → `37ab94e0cc60b57bcdae2ad016b9507ad5dd4336`, clean measured source `3807229443f0f5de1c2b035e995a341913e1d705`, branch `codex/physics-error-1022`. Source186src/0dist and compiled0src/162dist pass four constructor equalities and six genuine error cases, one cloth step/disposal and root invalid-dt retention. Baseline31b0e35f retains actual inequality. Affected Physics clean build,12published JS/type files, one existing joint-demo browser bundle and read-only review passed. Bundle proof is not new Viewer pixels/GPU timing. #1022 stays OPEN for sole Integration adoption/receipt. Identity is within one own package graph, without version/realm/independent-bundle guarantees.

At the accepted DEV-00 checkpoint, workspace bundlers can select the **opt-in `barocss-source` condition** before normal `dist` conditions; the base and water example servers bundle Physics source, while some rigid joint examples still import compiled packages. Default Node imports and declarations use `dist`. The source condition needs a TypeScript-capable bundler. [Node conditional exports](https://nodejs.org/download/release/latest-jod/docs/api/packages.html) and [esbuild conditions](https://esbuild.github.io/api/#conditions) document this resolution pattern.

## Next product result: visible water particles

The first fluid consumer is a developer who starts a small water release, sees particles fall, hit a basin and settle in the **actual WebGL Viewer**, then pauses, advances one fixed step and resets the same scene. The host can read particle positions and numeric diagnostics. This is a visual simulation target. It is **not** validated computational fluid dynamics (CFD), water pressure for engineering loads, or a promise of photorealistic surfaces. The initial basin is a declared static boundary; two-way force exchange with moving rigid bodies comes later.

The first implementation decision is a measured solver spike. Compare a small CPU particle approach such as SPH and a position-based approach such as PBF against the same basin fixture. Record density behavior, boundary leaks, step cost and memory use before choosing the v0 solver. Rendering particles in WebGL does not require running the solver on the GPU. A GPU solver is a later decision supported by measured need and a browser compatibility plan.

| Order | Deliverable and acceptance boundary | Depends on | Status |
| --- | --- | --- | --- |
| FLUID-00 | Freeze the water-release fixture, units, fixed step, particle limits, host API and source-to-boundary contract. Compare candidate solvers and record a decision using 256, 1,024 and 4,096 particle workloads. Measure median/p95 step time, memory change, density error, boundary escapes and non-finite state. Choose a render data contract with the GPU owner. | PHYS-12 candidate; one actual Viewer consumer | [#812 decision receipt](https://github.com/barocss/barocss/issues/812#issuecomment-6062370207); completed at `485f2eda` |
| FLUID-01 | A bounded CPU particle world accepts a versioned scene, advances one host-requested step, returns copied state, reports diagnostics, resets and disposes. Include neighbor search, gravity and static basin boundaries. Invalid input leaves the accepted world unchanged. | FLUID-00 solver and limits | [#813 Integration receipt](https://github.com/barocss/barocss/issues/813#issuecomment-6063254927); closed, integrated at local `13754b20` |
| FLUID-02 | GPU provides a particle draw path; Viewer composes it with a real 3D scene and exposes play, pause, single-step, reset, particle count and bounds. A browser capture and numeric state refer to the same step. The renderer does not own simulation time. | FLUID-01 state; GPU render contract | [#814 Integration receipt](https://github.com/barocss/barocss/issues/814#issuecomment-6065237532); closed, integrated at local `c70bc331`; [GPU #850](https://github.com/barocss/barocss/issues/850#issuecomment-6064101989) and [Viewer #851](https://github.com/barocss/barocss/issues/851#issuecomment-6064766251) also integrated |
| FLUID-03 | Improve the chosen water solver's visible behavior on frozen release, splash and settling fixtures. Add viscosity or surface effects only as separate measured changes. Record density drift, leaks and frame/step costs before and after. | FLUID-02 actual display | [#815 Integration receipt](https://github.com/barocss/barocss/issues/815#issuecomment-6065661821); closed, opt-in v2 integrated at local `2679faba`; v1 hashes retained |
| FLUID-04 | Admit one static CAD-derived obstacle through an explicit collision proxy with source revision, ID, units, transform and proxy-loss label. A changed CAD source requires explicit re-admission. The simulation does not edit CAD. | FLUID-02; existing CAD proxy boundary | [#816 Integration receipt](https://github.com/barocss/barocss/issues/816#issuecomment-6065954711); closed, integrated at local `df803160`; bounded static CAD shelf verified |
| FLUID-05 | If a consumer needs it, exchange bounded forces between particles and one moving rigid body. Test momentum direction, stability, rejected candidates and cost against a one-way baseline. | FLUID-04; rigid-contact stability evidence | [#817 scope decision](https://github.com/barocss/barocss/issues/817#issuecomment-6065884544); closed, deferred outside the first visual-water profile until a named moving-rigid consumer supplies a fixture |
| FLUID-05a | Measure and improve actual 256-particle browser playback. Keep v1 numeric hashes and the 1/120 s step. Require warm solver p95 ≤8.33 ms and simulated/wall time ≥0.90 in bare and CAD-shelf scenes. | FLUID-04 integration; FLUID-06 preflight | [#871 Integration receipt](https://github.com/barocss/barocss/issues/871#issuecomment-6066330327); closed, integrated at local `0653f4b1`; six merged browser trials passed |
| FLUID-05b | Make the actual water demo legible: show the CAD Surface as a horizontal basin floor instead of a vertical slab that hides particles. Freeze its source geometry and camera, keep the floor display-only, and pair browser screenshots at steps 0/60/240 with unchanged Physics hashes. | FLUID-05a; existing Viewer scene | [#877](https://github.com/barocss/barocss/issues/877) closed; integrated in local `develop` at `1ad4918f`; merged browser step-0 flow passed |
| FLUID-05c | Frame the high-drop start without clipping its upper particles. Use a scene-specific display camera; preserve release framing, solver states and numeric hashes. Pair high-drop v1/v2 screenshots at steps 0/60/240 with diagnostics. | FLUID-05b; FLUID-06 visual preflight | [#909](https://github.com/barocss/barocss/issues/909) closed; integrated at local `dd362114`; actual merged-head high-drop framing and controls passed |
| FLUID-06 | Run frozen numeric, visual, resource and browser gates on a built package and an independent consumer. Pin the accepted commit, profile and limits. Decide any package publication separately. | Admitted FLUID rows; FLUID-05a playback gate; FLUID-05b/c visible samples | [#818 Integration receipt](https://github.com/barocss/barocss/issues/818#issuecomment-6072266857); closed, evidence merged locally at `4939c701`; bounded 256-particle local candidate stays pinned to product commit `dd362114`; no publication |

FLUID-00 selected a **CPU PBF-style density solver with fixed floor samples** for the first 256-particle, 0.7 × 1.3 × 0.5 m visual basin. Two wide-basin stress runs covered 256, 1,024 and 4,096 particles. A separate compact-basin 60/240-step fixture and state-derived projections checked release and settling. The saved states were reproducible at the merged local commit. The 1,024- and 4,096-particle results are measurements, not supported limits. The decision and exact local gates are in [#812](https://github.com/barocss/barocss/issues/812#issuecomment-6062370207). FLUID-01 is integrated in local `develop` and #813 is closed. The compiled 256-particle state at steps 0, 60 and 240 is recorded in [#814](https://github.com/barocss/barocss/issues/814#issuecomment-6063860016). GPU #850, Viewer #851, interactive Physics host #814, opt-in visual settling #815, static CAD shelf #816, browser playback #871, visible floor #877 and high-drop framing #909 are integrated in local `develop`, with those issues closed. FLUID-06's bounded local candidate is pinned to `dd362114`; its evidence was adopted at `4939c701` and #818 closed. Package publication remains separate.

FLUID-00 must set numeric pass thresholds from the measured fixture **before** FLUID-01 implementation. The particle counts above are measurement bands, not supported limits or performance promises. Every later FLUID Issue must state the exact supported count, boundary type, material parameters, time step and failure behavior. A visual check needs a captured browser frame *and* matching numeric diagnostics; either alone is insufficient.

FLUID-05 is a conditional extension. The current water and Viewer consumers need copied particle positions and a static shelf; they do not request forces on a moving rigid body. The first visual-water release gate excludes two-way coupling. A later consumer must supply one moving body's shape, mass, source identity and expected motion, then freeze impulse and stability limits before implementation. The #817 decision does not remove the future roadmap need.

The FLUID-06 preflight found an actual browser playback gap. A later same-method in-page trial of the unmodified parent measured bare v1 at 0.369 simulated seconds per wall second and the CAD shelf at 0.383. The isolated #871 candidate measured 0.982–0.989 in six runs; merged-head Integration measured 0.970–0.974 in six runs with browser solver p95 5.8–6.2 ms while preserving the frozen position hashes. A clean merged `60734bb8` gate then exposed high-drop camera clipping despite passing numeric, resource and playback checks. #909 corrected the display camera. The clean pinned `dd362114` gate passed all frozen native and actual-browser criteria: 18 paired screenshots, one independent built-package Viewer consumer, three retained-heap deltas near 165 KiB, and three measured bare and shelf runs each at 0.9808–0.9814 simulated/wall with browser solver p95 1.4–1.5 ms. These are local end-to-end and CPU observations on one browser and machine. Do not treat a fixed 1/120 s simulation step as proof that the host sustains 120 steps each wall second.

The [FLUID-06 frozen gate](https://github.com/barocss/barocss/issues/818#issuecomment-6066177892) requires an exact merged commit, offline builds, compiled v1/v2/CAD fixtures, copied and stale-input retention, paired browser screenshots and numeric state, a built-package independent Viewer consumer, three warm browser playback runs per bare/shelf scene at ≥0.90 simulated/wall and ≤8.33 ms solver p95, plus three 240-step Node runs with ≤1 MiB retained heap change after GC. Viewer submission time is reported separately from GPU completion. Passing this bounded local gate does not publish a package or certify CFD.

### Ownership and package boundary

- **Physics** owns particle state, neighbor search, solver, static boundaries, validation, snapshots and numeric diagnostics. Keep these in separate modules; do not append the fluid solver to the rigid `world` file.
- **GPU** owns particle drawing and browser capability handling. **Viewer** owns scene composition, controls and the host clock. Both read admitted Physics output; neither silently changes solver state.
- **CAD** remains the source of geometry and revision. A sampled or primitive fluid obstacle is a labelled derived proxy, never exact NURBS collision.
- FLUID-00 decides whether this solver belongs behind a `@barocss/physics` subpath or a separate package. Record bundle size, dependencies, consumer imports and lifecycle before choosing. Do not expose an unstable fluid API through the current rigid root export by accident.
- Simulation uses metres, kilograms, seconds, declared XYZ axes and caller-controlled fixed steps. Convert Viewer/CAD millimetres at one boundary. A change of source revision, units or frame invalidates prior admission.

## Rigid-body expansion after the bounded candidate

The candidate only supports its declared primitive pairs, small scene limit, limited joints and a narrow fast-sphere path. These rows address real gaps without changing what PHYS-12 accepted. Each RIGID row has an Issue. Its status below distinguishes integrated work from planned work.

| Priority | Proposed result | Acceptance focus | Status |
| --- | --- | --- | --- |
| RIGID-00 | Complete needed primitive collision pairs | Reproduce capsule/box and capsule/capsule cases, define pair matrix, contact normal and penetration bounds, and reject unsupported pairs explicitly | [#819 Integration receipt](https://github.com/barocss/barocss/issues/819#issuecomment-6063158888); closed, integrated at local `98c63e4d` |
| RIGID-00a | Correct the centred box-face contact point | A perpendicular support axis uses the face centre; the symmetric box-on-floor fixture has no spurious angular velocity. Measure the two-box stack before and after. | [#848 Integration receipt](https://github.com/barocss/barocss/issues/848#issuecomment-6063168632); closed, integrated at local `e818c067` |
| RIGID-01 | Persistent contacts and stable rest | Opt-in `persistent-box-v1` for at most four bodies; clipped face points and warm-started impulses on a 0.05 m offset box stack; repeat and replay remain deterministic in the declared runtime | [#820 Integration receipt](https://github.com/barocss/barocss/issues/820#issuecomment-6063229711); closed, integrated at local `cc80e8e6` |
| RIGID-02 | Larger admitted scenes | Sleeping, islands and collision layers with explicit wake rules; compare candidate pairs, p95 step time and memory with the PHYS-12 baseline | [#821 Integration receipt](https://github.com/barocss/barocss/issues/821#issuecomment-6064043979); closed, integrated at local `8edfd8c0` |
| RIGID-03 | More practical collision proxies | Compound/convex shapes and bounded static triangle mesh where needed; define pair matrix, thin-feature limits, proxy loss and invalid mesh rejection | Closed [#822 scope decision](https://github.com/barocss/barocss/issues/822#issuecomment-6077445465): no-go for new shapes now. The observed thin-box loss was addressed by bounded box CCD in #864; no named concave/convex consumer exists. A later consumer needs a new narrow Issue and frozen fixture. |
| RIGID-04 | More complete assemblies | Dynamic-to-dynamic joints, motors and reaction limits; test anchors, constraints, break/failure behavior and energy drift | Closed [#823 merged-head receipt](https://github.com/barocss/barocss/issues/823#issuecomment-6077035916); the bounded fixed pair, anchored motor and centred two-dynamic hinge are locally integrated. The last child `ab70324f` merged at `3acba2d2` and passed Node 22 numeric plus actual Chromium/WebGL2 two-Surface checks. Calibrated loads, break behavior and larger assemblies remain outside this result; no publication. |
| RIGID-04a | One separated dynamic hinge pair | Two 1 kg spheres start 0.2 m apart with local anchors at a common pivot; check anchor gap, momentum, energy, replay, invalid input and actual original-Surface Viewer poses | Closed [#939 merged-head receipt](https://github.com/barocss/barocss/issues/939#issuecomment-6077079018); child `664e539a` from #823 parent `ab70324f` merged locally at `f2cf40de`. Node 22 numeric and Chromium/WebGL2 Viewer gates passed with both original Surfaces, proxy centres and pivot. This is one planar offset pair, not general articulated joints or calibrated loads. |
| RIGID-04b | Decide simulation joint disconnection | Name a consumer and compare overload refusal with accepted disconnection; define trigger units, collision filtering, events, replay and Viewer state | Closed discovery, [#940 no-go decision](https://github.com/barocss/barocss/issues/940#issuecomment-6077083475). The named Viewer consumer needs accepted-state overload refusal; it does not establish a need or calibrated threshold for automatic disconnection. No break API or implementation Issue follows from this gate. Separate from CAD solid fracture #828. |
| RIGID-05 | Fast-body coverage | Extend CCD only for measured tunneling fixtures and named shape pairs; define initial overlap and fallback behavior | [#824 Integration receipt](https://github.com/barocss/barocss/issues/824#issuecomment-6064125829); closed, integrated at local `a1e5785e` |
| RIGID-05a | Stop one thin CAD-derived dynamic box from crossing a static box | Axis-aligned two-box CCD with source-linked 0.002 m panel fixture, explicit rotation refusal and accepted-state retention | [#864 Integration receipt](https://github.com/barocss/barocss/issues/864#issuecomment-6064899550); closed, integrated at local `34052e10` |

### RIGID-04b disconnection decision

The [#940 discovery record](https://github.com/barocss/barocss/issues/940#issuecomment-6077083475) names the offset-hinge Viewer as its measured consumer. Its original CAD Surfaces use source revision 0; two 1 kg sphere proxies have body IDs `part:a` and `part:b`, local anchors at one pivot and a caller step of 1/120 s. A +0.1 N·m·s angular impulse on B after accepted step 120 is refused with `NUMERIC_LIMIT`; Physics and Viewer retain the two accepted poses and the intact joint. The current 0.01 N·m·s reaction cap is a numeric refusal limit, not a material break strength.

The alternative would accept one intact-to-disconnected transition, emit one event, include joint status and source revision in replay, and enable pair collision from the next step. That state machine is a design option only. Per-step impulse limits depend on step size and solver behavior; force, torque or energy triggers need a declared interval and reference. This consumer supplies no break reference or user-visible detached-pair need. The decision is **no-go for automatic disconnection now**. Revisit it when a named consumer supplies that task, trigger units, reference or illustrative threshold, and numeric plus Viewer pass/fail limits. A Node 22 run measured 0.284 ms Physics p95 over 120 steps; a Chromium/WebGL2 run measured 4.2 ms p95 for Physics plus Viewer main-thread submission, excluding GPU completion. These are bounded measurements, not certification.

The integrated CAD Surface example exposed a thin-box tunneling case: its existing box proxy improves the sphere proxy gap, but at 0.002 m thickness the discrete solver missed contact in 120 steps. #864 corrected that named axis-aligned two-box case with opt-in CCD. [#822 closed as no-go for new shapes](https://github.com/barocss/barocss/issues/822#issuecomment-6077445465). A future mesh or convex shape needs its own native consumer and a measured loss that existing primitive proxies cannot handle, followed by a new narrow Issue.

Do not claim these rows are supported because an API name or test file exists. Each Issue needs an observed 3D consumer, frozen input/output contract, numeric threshold and a built-package plus browser check where visible behavior is part of the result.

## 3D Physics example entry point

| Order | Product result and boundary | Status |
| --- | --- | --- |
| PHYS-DEMO-00 | The Physics Viewer `/` page names and links its bounded fixed-pair, anchored-motor, centred-hinge and offset-hinge scenes. Each link distinguishes original CAD Surfaces from derived sphere proxies and states the visible limit. The offset demo documents its camera-projected proxy centres and common pivot; no solver or package API changes. | Closed [#959 merged-head receipt](https://github.com/barocss/barocss/issues/959#issuecomment-6077307151); child `f2285805` merged locally at `e9e40777`. Node 22 numeric and actual Chromium/WebGL2 navigation for all four links passed. No solver or publication claim. |
| PHYS-DEMO-01 | The same Physics Viewer example server links from `/` to the admitted 256-particle visual-water Viewer scene at `/water/`. The existing standalone water server still works; both routes use one basin source. The original CAD floor is display geometry, while Physics uses its fixed basin boundary. No solver or Viewer API change. | Closed [#968 Integration receipt](https://github.com/barocss/barocss/issues/968#issuecomment-6079076966); child `7cec2554` merged at `cd03a361`. Node 22 builds, v1/v2 numeric and actual Chromium/WebGL2 mounted/standalone hashes and controls passed. |
| PHYS-DOC-01 | The Physics package README maps the root rigid world and CAD proxy, replay, visual water and water-CAD subpaths. It explains source versus built imports and the integrated offset-hinge limit, and points to the numeric and actual Viewer examples. The package description reflects the bounded 3D range. No API or solver change. | Closed [#963 merged-head receipt](https://github.com/barocss/barocss/issues/963#issuecomment-6077601320); child `9e92e2b3` merged locally at `963b7476`. Node 22 builds, numeric probe and actual Chromium/WebGL2 Viewer gate passed. No solver or publication claim. |
| PHYS-DOC-02 | Reconcile the wiki manual's current feature map, historical v0 records and roadmap queue with Issue states and local Git. | Closed [#972 wiki receipt](https://github.com/barocss/barocss/issues/972#issuecomment-6079080311); wiki `e0e673a` preserves historical records and adds current profiles/queue. This documentation task adds no solver or release gate. |

## Other physics families: research gates first

These are separate **discovery Issues**. Each must identify an actual CAD/Viewer or independent consumer, a frozen fixture, units, numeric and visual checks, an owner, and a supported environment. A discovery Issue closes with a go/no-go decision and a set of narrow implementation Issues if justified. It does not deliver a solver. Work starts after the water v0 path unless a user need changes the order.

| Research ID | Question and first observable fixture | Prerequisite | Status |
| --- | --- | --- | --- |
| SOFT-00 | Cloth: can a bounded sheet drape over one static proxy with stable topology, constraints and a real 3D display? | FLUID render path; collision boundary | CLOSED [#825 Integration discovery receipt](https://github.com/barocss/barocss/issues/825#issuecomment-6079444225) at `c87a64b5c576c27ec2693052fb457a83b65e337c`. Selected XPBD8×2 numeric/repeat/browser CPU gates passed; Node p95 1.314916ms and browser p95 1ms. Go for the frozen 289-vertex visual prototype. Triangle-sampled display loss remains 0.001384084m; continuous triangle collision and calibrated material are unproven. Actual Viewer mesh acceptance and public API remain separate #978–#981 deliveries. |
| SOFT-01 | Volumetric soft body: what tetrahedral/material model and compression fixture would a consumer need? | SOFT-00 learnings; rigid contacts | OPEN; [native dynamic NO-GO](https://github.com/barocss/barocss/issues/826#issuecomment-6081761362), `4519e54d` → `383f5761`, clean source `378f6b21`. Frozen shape4×4 and XPBD4×4/8×4/8×8 all fail compression volume gate. No public implementation admitted. Static controls remain valid; conditional #1003–#1006 remain planned. Integration receipt is pending. |
| GRANULAR-00 | Sand or grains: what pile, friction and contact workload gives a useful visual result within browser limits? | FLUID particle data/render path | OPEN; [#827 executed native receipt](https://github.com/barocss/barocss/issues/827#issuecomment-6080820227), base `7a05da10` → `9a945bf3`, measured source `23bb35b9`. Bounded GO for aligned 256-centre 4×4 numerical visual profile; Node p95 3.632375 ms, Chromium 3.200000003 ms, peak grain overlap 0.000682411 m, floor/escapes 0, repeat hashes/console 0. Integration pending. No angular/calibrated/asymmetric-pile or actual Viewer acceptance. Delivery #999–#1002 stays planned. |
| FRACTURE-00 | Breakable solids: how are authored geometry, fragments, IDs and energy limits represented without editing CAD source? | Rigid proxy and replay rules | OPEN [#828 actual bounded NO-GO](https://github.com/barocss/barocss/issues/828#issuecomment-6082893889); default Physics admits8boxes+floor and release mass/momentum/inertia/energy references pass, but the proposed finite-floor trajectory fails. [#1035](https://github.com/barocss/barocss/issues/1035) planned impact/escape diagnosis after adopted negative evidence and frozen diagnostic scope. Derived Viewer composition remains source-only; [#1028](https://github.com/barocss/barocss/issues/1028) cannot start without a selected numerical GO/adoption. |
| GAS-00 | Smoke or gas: what flow fixture, volume representation and renderer are needed? Water particles do not define a gas solver. | Viewer/GPU volume display assessment | OPEN; [CG pressure reference](https://github.com/barocss/barocss/issues/829#issuecomment-6083537358) passes4smooth periodic cases; prior Jacobi k1failure remains recorded. CPU/GPU/Viewer/host #1039–#1042 PLANNED after exact adopted reference selection, bounded coupled model and actual public interfaces. No volume-grid API/plume screen proof. |
| CHARACTER-00 | Character motion: what capsule, ground and step fixtures need a controller instead of a new dynamics solver? | RIGID contact/query stability | OPEN; [actual raw capsule reference](https://github.com/barocss/barocss/issues/830#issuecomment-6083990501): rest/flat GO; 0.10m step tilts89.95deg,15deg slope is not rejected. Existing rays/overlaps lack normal/sweep, kinematic-static is excluded. [Query1062](https://github.com/barocss/barocss/issues/1062) → [controller1064](https://github.com/barocss/barocss/issues/1064) → [host1065](https://github.com/barocss/barocss/issues/1065), all planned. |
| VEHICLE-00 | Vehicle motion: what wheel, suspension, traction and steering fixture is required? | RIGID contacts and joints | Open [#831](https://github.com/barocss/barocss/issues/831); discovery |
| ROBOT-00 | Articulated robotics: what motor, joint, reaction and control accuracy does a named consumer require? | RIGID-04; replay | Open [#832](https://github.com/barocss/barocss/issues/832); discovery |
| CFD-00 | Engineering fluid analysis: what quantitative flow/pressure use case and independent reference data justify a validated CFD product? | Separate scientific validation owner | Open [#833](https://github.com/barocss/barocss/issues/833); discovery |
| FEM-00 | Finite-element solids: what stress/deformation case, material data and independent reference justify engineering claims? | Separate scientific validation owner | Open [#834](https://github.com/barocss/barocss/issues/834); discovery |
| GEOM-00 | Exact CAD collision: which native surface pair and geometric tolerance would need more than a labelled proxy? | CAD geometry authority; RIGID-03 | Open [#835](https://github.com/barocss/barocss/issues/835); discovery |
| COMPUTE-00 | GPU or parallel solver: does a frozen workload exceed CPU limits enough to justify a new backend, and can outputs match the reference within a declared tolerance? | FLUID-06 or measured RIGID workload | [#836 discovery decision](https://github.com/barocss/barocss/issues/836#issuecomment-6072183815); closed, no-go for measured 256-particle CPU workload; new larger consumer needs a fresh gate |

Other physical domains such as thermal, acoustic, optical and electromagnetic simulation remain unscoped. A consumer request must first define the product need, authoritative data and validation method; then add a discovery row and Issue here. This roadmap does not claim that one engine can provide all scientific simulation. None of the discovery rows is included in the current release candidate or initial water demo.

The first post-water discovery pass found no current cloth consumer or indexed dynamic cloth display path. The owner's continued roadmap direction now selects our developer cloth-preview host as the named demonstration consumer. [#825](https://github.com/barocss/barocss/issues/825#issuecomment-6079108390) freezes a 17×17 sheet, two pins, one static sphere, SI units and numerical experiment gates; an external application is not required to start that bounded discovery. A new cloth API and actual Viewer mesh acceptance still need their own delivery contracts. The actual #818 Viewer consumer gives a measured answer to #836 for the current 256-particle basin: CPU solver p95 1.4–1.5 ms and playback ratio 0.9808–0.9814 passed the frozen gate, so a GPU or worker solver is not justified for that profile. Earlier 1,024/4,096 prototype timings are exploratory and do not define a supported larger consumer. A future larger scene needs its own reference, tolerance and end-to-end browser measurement.

## Cloth delivery after SOFT-00

The named consumer is a developer running our owned 3D cloth-preview host. The sheet is derived simulation geometry, not an edited CAD Surface. The first experiment in `examples/physics-cloth-spike/` compares PBD and XPBD distance projections; second-neighbour distance constraints are an explicit bending surrogate. No material calibration or general deformable API follows from this experiment.

### Frozen first scene and observations

The scene is a 1 m square XZ sheet at Y=0.55 m, 17×17 vertices, 512 triangles and two Z=-0.5 corner pins. Triangle-area masses total 0.2 kg from density 0.2 kg/m². Gravity is `[0,-9.81,0]`; the caller step is 1/120 s. One static sphere has centre `[0,0.1,0]` m, radius 0.3 m and a 0.002 m vertex-collision offset. The first delivery admits only this profile for 240 accepted steps.

The initial large-step schedules failed the ≤10% peak structural-extension gate: XPBD at 16 iterations reached 16.59%. The [first-failure record](https://github.com/barocss/barocss/issues/825#issuecomment-6079170350) is preserved. Eight internal substeps with two XPBD iterations each measured 5.17% peak extension, zero pin drift and vertex-envelope penetration at rounding error. The exact final position hash matched repeats and the actual Chromium CPU run. One Node 22 run measured solver p95 1.38 ms; one Chromium run measured 1.10 ms. Neither measures Viewer drawing or GPU completion. The 33×33 workload remains exploratory and failed the original stretch gate.

Vertex collision does not separate every triangle interior from the displayed sphere. Independent centroid/edge-midpoint samples over all 240 host steps found maximum display penetration 0.001384 m at step 28. The product gate therefore keeps the original vertex bound and separately caps this sampled display loss at 0.002 m. This is an approximation label, not continuous triangle collision. Self-collision, tearing, moving obstacles, arbitrary sheet meshes and calibrated textile parameters are excluded from the first scene.

### Delivery sequence and ownership

| Order | Owner and contract | Dependency | Completion gate |
| --- | --- | --- | --- |
| CLOTH-01 [#978](https://github.com/barocss/barocss/issues/978) | Physics `/cloth` subpath; versioned fixed profile, copied positions/velocities/indices, diagnostics, step/reset/dispose and atomic refusal in separate modules | Adopted #825 numerical experiment | CLOSED at local `8dd457b9e976ad8cd19d8927ff91e79378caa84f`; [Integration receipt](https://github.com/barocss/barocss/issues/978#issuecomment-6080225303). Actual public/source imports,30invalid configs/nine retained numeric faults, exact0/60/240positions ANDvelocities and lifecycle passed. Three warm PUBLIC CPU p95 trials1.319042/1.234750/1.295083ms; sampled triangle loss0.001384084m. Actual Viewer/host remains980/981. |
| CLOTH-02 [#979](https://github.com/barocss/barocss/issues/979) | GPU derived indexed-mesh layer with explicit simulation identity, fixed topology, two-sided normals/material and retained accepted frames | #825 snapshot data; agree frame contract with Viewer | CLOSED at local `2503bbcb50d4fde992be45a9cf85d4838185bcda`; [Integration receipt](https://github.com/barocss/barocss/issues/979#issuecomment-6080295609). Actual WebGL2 ten captures/17retained refusals, both-face/shared-depth/copies/legacy/context-loss/all handles0. CPU complete-frame submission p954.5ms and10008derived bytes; GPU execution time unmeasured. Saved825GPUproof is separate from live public Physics-to-Viewer980/981. |
| CLOTH-03 [#980](https://github.com/barocss/barocss/issues/980) | Viewer copied caller-owned cloth frame, one metre conversion, separate derived identity, no hidden simulation clock | Agreed/integrated #979 GPU frame; #978 state | Real built Viewer consumer at 0/60/240, native camera/selection preservation, stale/equal-step/refusal retention, clear/replacement/disposal and GL/console 0 |
| CLOTH-04 [#981](https://github.com/barocss/barocss/issues/981) | Physics-owned independently runnable host; fixture, controller and display mapping separated, labelled static proxy and original CAD reference | Integrated #978/#979/#980 | Paired numerical state and actual Viewer screenshots, playback controls, three warm 240-step trials at ≥0.90 simulated/wall and ≤8.33 ms solver p95, proxy-loss label and retained resources; pin exact accepted commit/profile |

### CLOTH-01 public numerical delivery record

Native aggregate `f217cd7060a22f44fcfa6612d701e5bf3e432942` → `22601b55f54f6d6de3d3dca83918525c0ddaba48` was adopted once at local `8dd457b9e976ad8cd19d8927ff91e79378caa84f`; [merged-head numerical/public receipt](https://github.com/barocss/barocss/issues/978#issuecomment-6080225303) closes #978. Numerical delivery does not close the actual host #981. The final evidence pins clean source `11c4be8f1ada95887fe36dd7415ea8d43787245d`; later child adds reports only. The [frozen input/state contract](https://github.com/barocss/barocss/issues/978#issuecomment-6079574527) and [native numerical receipt](https://github.com/barocss/barocss/issues/978#issuecomment-6079678124) keep this separate from actual display.

The `/cloth` constructor admits exactly `{format:'barocss-cloth-scene',version:1,revision,basis:'right-handed-xyz-metres',fixedStepSeconds:1/120,profile:'pinned-sheet-sphere-v1'}`. Fields must be own data fields on Object.prototype; no accessors, custom/null prototypes or added geometry parameters. Revision is a 1–64 character qualified ASCII identifier. `step`, `getState`, `reset` return independent Float64 positions/velocities, fixed Uint16 triangle/pin indices, copied proxy and diagnostics. `dispose` is idempotent. The profile bounds 240 steps; invalid dt, step241, numeric limits or disposed operations use the explicit Physics error code and retain accepted state where applicable. No new command-log compatibility is inferred.

Admission, fixed profile, topology, constraints, solver, diagnostics and lifecycle are separated under `src/cloth/`. At this original #978 native checkpoint, normal import/types used dist and TypeScript bundlers could select a source condition. Accepted #1010 now makes normal import/types source-based, with complete published dist maps; the old manifest description is historical. Clean-source measurements include candidate copies, solver, diagnostics and returned state copies: p95 1.306083/1.312458/1.225500 ms. They exclude Viewer drawing/GPU completion and independent reference/sampling. Final position hash stays `127f1c7626b9b089ccfef63503a01d67ac05abb65d0bb7aad272d6f1e66ff1a4`.

Independent review found a prototype-admission mismatch, which was corrected and covered by the final 30-case report. Initial 29-case reports remain preserved. Existing bundled-root versus compiled-subpath PhysicsError constructor identity also differs; actual `/cloth` error identity passes and consumers can use stable error.code. This boundary observation does not authorize unrelated root changes.

Current dependency state: #978and#979are locally adopted and CLOSED with their own numerical/public and actualGPUreceipts. Viewer980has completed the copied public-producer bridge and retaining FrameV1 in its isolated native049a1c39; soleIntegrationadoption remains pending. Physics981still waits980and must run the actual clock/playback/numeric/display gate. The complete cloth product is not accepted from these producer-only results; use the public Physics world, not mutable research state, in the live host.

The Viewer owner [froze #980's nine-field typed bridge and retaining/clearing rules](https://github.com/barocss/barocss/issues/980#issuecomment-6080770260), and [completed native implementation/actual source+compiled verification](https://github.com/barocss/barocss/issues/980#issuecomment-6082347466) at `ab81aaca` → `049a1c39`; sole Integration adoption is still pending. #981 [host preparation](https://github.com/barocss/barocss/issues/981#issuecomment-6081166829) now records exact metre-frame projection, clear/new-context reset limits and the producer-commit-before-display staging problem. The proposed shadow-world strategy and playback cost require an actual host contract/measurement; they are not accepted runtime behavior. Do not promise atomic reset across two Viewer commands or hide duplicate producer work from CPU timing.

GPU frame names and the fixed cloth DTO are exported by integrated #979. Viewer names have native implementation and actual verification in #980; their sole Integration adoption remains pending, so #981 cannot start from the native-only result. Reuse existing buffers, normals, shaders and scene composition where compatible; do not disguise cloth as native CAD preview data. A 289-vertex frame contains 867 position components and 1536 indices. Float32 positions/normals plus UInt16 indices total 10,008 bytes before renderer overhead; copied Float64 Physics positions alone are 6,936 bytes. These are payload calculations, not measured heap or GPU time.

After the actual cloth host passes, add its discoverable example entry as a narrow follow-up if needed. While Viewer #980 or host #981 dependencies await, advance an independently frozen #829/#830 next reference or remaining #833–#835 discovery and conditional delivery backlog; cloth display is not a gate for that planning work. Volumetric soft bodies #826 can use the cloth lifecycle/constraint learnings but must freeze their own tetrahedra, material and reference scene. Do not mark the wider roadmap complete when these four cloth slices finish.

## Advance planning while dependencies await

Owner instruction on 2026-10-09: continue detailed roadmap and Issue preparation when the next runtime dependency is unavailable. Planning can advance independently of cloth display. Creating a future card does not authorize its implementation or prove feasibility.

1. Check current local commits, Issue receipts and active owner claims. A native candidate, adopted code, numeric acceptance and actual display are separate states.
2. Pick an unmet roadmap requirement. Check existing parent and child Issues before adding a card.
3. Specify the owned consumer, first scene, authoritative units/geometry, current-capability comparison, reference, exact copy/refusal/lifecycle behavior and numeric/visual budget.
4. Precreate conditional delivery cards with explicit prerequisites. No solver selection or expanded public contract is inferred from a planning target. A discovery no-go cancels or revises its children.
5. Run ready independent Physics discovery/reference work in its existing scoped Issue. Keep GPU/Viewer/CAD authors and sole Integration ownership intact.
6. Update each changed stage/receipt in this Wiki. Notify Planner only of newly created Issue numbers and titles; no response or assignment gate. Do not repeat unchanged updates or create speculative duplicates.

Detailed first scenes, targets and authority are maintained in [Physics Discovery and Delivery Backlog](Physics-Discovery-and-Delivery-Backlog). All targets on that page are planned until an executed receipt says otherwise.

| Lane | Discovery and current plan | Precreated delivery chain | Start gate |
| --- | --- | --- | --- |
| Cloth | #825, #978 and #979 CLOSED/integrated; #980 Viewer native complete/adoption pending; #981 host follows its Integration receipt | Existing #978 → #979 → #980 → #981 | Physics host starts after adopted Viewer bridge; no duplicate cloth cards |
| Grains | [#827 first-scene plan](https://github.com/barocss/barocss/issues/827#issuecomment-6080491950); owned 256-sphere pile, contact/reference comparison | [CPU #999](https://github.com/barocss/barocss/issues/999) → [GPU #1000](https://github.com/barocss/barocss/issues/1000) → [Viewer #1001](https://github.com/barocss/barocss/issues/1001) → [host #1002](https://github.com/barocss/barocss/issues/1002) | All children PLANNED; #827 native bounded GO awaits adoption; #999 exact public contract and later renderer/Viewer DTOs require separate gates |
| Volumetric soft body | [#826 first-scene plan](https://github.com/barocss/barocss/issues/826#issuecomment-6080492315); 125 vertices, 384 tetrahedra, 192 boundary triangles and a moving compression plane | [CPU #1003](https://github.com/barocss/barocss/issues/1003) → [GPU #1004](https://github.com/barocss/barocss/issues/1004) → [Viewer #1005](https://github.com/barocss/barocss/issues/1005) → [host #1006](https://github.com/barocss/barocss/issues/1006) | All children PLANNED; #826 current frozen dynamic experiment is NO-GO. A later validated and adopted GO must select model, units and profile. Cloth topology is not reused |
| Precut release | [#828 actual numerical NO-GO](https://github.com/barocss/barocss/issues/828#issuecomment-6082893889), release identity/references pass; finite-floor trajectory fails | [Diagnostic #1035](https://github.com/barocss/barocss/issues/1035) after adopted negative evidence and frozen diagnostic GO; [Host #1028](https://github.com/barocss/barocss/issues/1028) only after selected adopted release GO | PLANNED. Isolate existing default/persistent≤4 single-body impacts and finite-edge travel. No kernel/API extension from failure alone. Existing derived display composition remains unrendered |
| Visual gas | [#829 coupled NO-GO](https://github.com/barocss/barocss/issues/829#issuecomment-6093725107): fixedCG64 refuses201; continuous scalar diffusion measured. Prior pressure GO/Jacobi failure retained | [CPU #1039](https://github.com/barocss/barocss/issues/1039) → [GPU #1040](https://github.com/barocss/barocss/issues/1040) → [Viewer #1041](https://github.com/barocss/barocss/issues/1041) → [host #1042](https://github.com/barocss/barocss/issues/1042) | PLANNED after selected numerical GO and accepted public boundaries. Native depth renderbuffer/opaque particles are not volume rendering. No emitter/plume/pixels/playback proof |
| Capsule character | [Selected model GO](https://github.com/barocss/barocss/issues/830#issuecomment-6093024441); [public controller native GO](https://github.com/barocss/barocss/issues/1064#issuecomment-6093307603), all8 scenes | [Query #1062 adopted](https://github.com/barocss/barocss/issues/1062) → [controller #1064 native ready](https://github.com/barocss/barocss/issues/1064) → [real host #1065 planned](https://github.com/barocss/barocss/issues/1065) | Exact public code adoption pending. [Actual host plan](Physics-Character-Viewer-Host) reuses4-object Viewer/complete bindings. No actual visual capsule/frame proof yet |
| Other families | Existing #828–#835 each now has an owned first fixture, reference/capability comparison, targets and explicit limits | Reuse these eight existing discovery Issues; split conditional children when their concrete module contracts are ready | Reference/specification preparation can proceed; quantitative models need their own admitted data, norms and evidence |

Current native handoffs: #1022 new error-entry consistency, #827 bounded granular GO, #826 bounded dynamic NO-GO and #828 bounded precut numerical NO-GO plus #829 bounded periodic CG pressure GO (prior Jacobi NO-GO preserved), and #830 raw capsule controller NO-GO plus #831 bounded single sprung-mass numerical GO and #832 natural-stop PRIMARY NO-GO/separate DIAGNOSTIC GO plus #833 educational viscous-channel reference GO, all awaiting their Integration acceptance. After #827 acceptance, #999 can freeze its bounded public profile. [#826 dynamic receipt](https://github.com/barocss/barocss/issues/826#issuecomment-6081761362) preserves four failed cases at `383f5761`; #1003 cannot start from them. The projection-order successor has now executed: volume-first passes localvolume0.133325 but edgeextension0.302261stillfails0.25, boundedNO-GO at native383f→1c37. [Actual receipt](https://github.com/barocss/barocss/issues/826#issuecomment-6086063454); originalfourfailuresstayunchanged. No publicsoftdeliveryGO. The #828 frozen experiment is now executed: release references/clock/lineage pass, finite-floor trajectory fails; preserve that NO-GO. Prepared #1035 isolates the actual impact/escape boundary after adoption and a frozen diagnostic scope. #1028 remains planned behind a selected admitted release numerical GO. Its derived mesh composition is not yet rendered, with no inferred fracture or capacity API. The #829 CG alternative now passes k1/k4/mixed/mixed+constant with actual true residual and CPU gates; the rough64cap refusal, prior Jacobi failure and transport dissipation remain limits. The next existing #829 question is a bounded coupled density/velocity/model fixture under a new pre-code contract; it is unrun, and4public delivery cards still require adopted model/interfaces. The independent #830 capsule/contact/query experiment has now run: rest/flat pass, step tilt/slope policy fail. Its actual query and kinematic limits ground planned #1062/#1064/#1065. The private upright sweep has now executed: all22numericalcases pass, but first32-fixture p953.506584ms exceeds2ms. [Native cost NO-GO](https://github.com/barocss/barocss/issues/830#issuecomment-6086588593); no publicquery/controllerGO. Exact copied-geometry reuse has now passed the same fixed22 Node/actualChrome gates at native1817→0244. [Bounded reference GO](https://github.com/barocss/barocss/issues/830#issuecomment-6087042633); distinct32cost remains unmeasured and publiccapacity/API still needs freeze/adoption. The existing #831 oscillator reference has now executed and passed both1/120 and1/240 all-step continuous-reference/refinement gates using existing public force commands. Its actual native receipt is7ba424b6→48ee3efa; actual physically scaled suspension Viewer gate #1068 is prepared after adoption and display freeze. No new vehicle CPU/GPU/Viewer API is justified for that first scene; tire/unsprung/contact/traction discovery remains OPEN. The new #832 natural-stop/marker reference has executed: originalreactioncap.0005 refuses127/retains126; separately pre-frozen.0011cap stopsat127 and holds240. Preserve both exact84ee44ea→e8542027 outcomes. Actual #1073 host stays planned after selectedGO adoption/display freeze. The #833 educational one-coordinate viscous-channel reference has now passed three coupled space/time grids at exact84ee44ea→271b27aa, after an explicit factor-two oracle correction; actual numeric inputs/field hashes and gates stayed unchanged. General CFD/scientific validation remains unqualified, with a separate owner unassigned; public CPU1077/actualhost1079 stay planned behind model ownership, selectedGO adoption and actual interfaces. The existing #834 independent cantilever reference preparation has now completed at exact c33→8b71/source17851, with three original meshes and EB field/byte/geometry/reference controls. This is REFERENCE READY, not FEM GO. Conditional CPU #1085 and actual host #1086 require a selected 3D numerical GO, model/scientific validation ownership and adoption before code. Existing #834 private volumetric discovery needs those choices and a frozen element/BC/traction/patch/solve norm; reference-only tip5%/equilibrium1% and solver cost remain unmeasured. The #835 native finite-rectangle comparison is now measured at exact d766→4571/source57af: existing labelled oriented primitive reduces AABB false positives from3to1in8cases, but100µmhalfthickness still moves a native-clear sphere50µm. Exact CAD collision/closest/trim extension is NOT GO, #822 unchanged. Actual visual host #1091 is planned after exact merge/display freeze; no new backend card. Independently frozen #830/#829 next questions remain available while code adoption waits. If #980 adopts first, live cloth #981 is the product host priority. No broader physics or release completion follows.

## Deferred Canvas2D consumer

[PHYS-13 #776](https://github.com/barocss/barocss/issues/776#issuecomment-6058851869) remains open and deferred while the product owner prioritizes 3D Physics, now including the water path above. The bounded PHYS-12 candidate does not itself resume this Issue. No Canvas2D bridge has been committed. Canvas2D already owns a WebGL2 scene, public display tree and caller-controlled ticker. Later, a host can map a bounded Physics XY plane to Canvas2D logical pixels: choose an origin and pixels-per-metre scale, keep Z fixed, and reverse the Y direction once. The host applies Physics state to display objects; it does not change the authored Canvas2D document or CAD source. A labelled proxy and contact readout must match the physics IDs and numeric state in a real Canvas2D browser flow.

The first 2D bridge admits only the existing sphere/static-box Physics profile. It does not imply arbitrary 2D shape collision or rotation. A dedicated 2D dynamics profile and a separate 2D Viewer require an observed consumer and their own contract. The current Canvas2D renderer is enough for the first bridge.

## Evidence and acceptance for the completed rigid stage

**A. Useful consumer (PHYS-01..03).** The first example must load an actual BaroCAD source with Viewer, show one moving part and one fixed fixture, report the Physics contact pair and numeric state, and preserve the accepted Viewer/CAD state on invalid input. The example binds exact qualified IDs and converts mm↔m at one visible boundary. A host-supplied force/impulse and a contact event must be observable through a compiled consumer. These rows do not imply CAD collision geometry or a general event bus.

**B. Rigid bodies (PHYS-04..07).** Add rotation/inertia before claiming a box is a dynamic rigid body. Check angular momentum/impulse direction with bounded analytic fixtures. Then admit oriented primitive colliders, frictional rest and limited joints. A joint connects simulation bodies; it does not author or solve a CAD feature constraint. Each row must state initial overlap, invalid candidate retention, body disposal and supported shape pairs.

**C. Robustness and bridge (PHYS-08..11).** Measure the fast-body case before choosing a continuous-collision method. Compare broad-phase candidate pairs with a direct enumeration baseline; report wall time and allocation for a fixed workload without promising general speed. CAD proxy admission must state source revision, source-to-proxy loss, transform and identity; a source update requires explicit re-admission. Snapshot replay must bind format/version and the exact fixed-step contract.

**D. Quality gate (PHYS-12).** Run representative falls, impacts, rest, stacks, joints, CCD and save/replay fixtures on the compiled package and one independent host. Record quantitative tolerances, regressions, resource limits and unsupported cases. Decide publication in a separate release action; passing this Issue alone does not publish npm artifacts.

The [PHYS-12 native evidence](https://github.com/barocss/barocss/issues/775#issuecomment-6060780056) records a frozen offline build, eleven compiled probes and an independent offline tarball consumer on macOS 15.6.1 arm64 with Node 22.22.0. The fixed broad-phase workload measured 29,760 direct versus 960 AABB candidate calls with equal accepted contacts. A [separate merged-base preflight](https://github.com/barocss/barocss/issues/775#issuecomment-6060906237) applied the native range cleanly to a scratch clone of local Integration `develop` and repeated the gate plus actual WebGL Viewer revision flow. The [local Integration prototype receipt](https://github.com/barocss/barocss/issues/775#issuecomment-6061178822) confirmed the default bounded checkpoint and actual WebGL Viewer flow at merge `05dd6fba2dec54d0783ad562fe4542ac9a339941`.

The [full candidate decision](https://github.com/barocss/barocss/issues/775#issuecomment-6061577605) pins later Integration head `0a5a154696b324a400ad6d3a84a245771f8171d3`. An isolated clone of that committed head passed frozen offline setup, five library builds, eleven compiled probes, numeric and 32-body workload thresholds, and an independent offline tarball consumer. The actual Chromium WebGL Viewer at the same head showed native Surfaces, labelled proxies, contact and mm↔m pose agreement; rev1→rev2 refusal retained Physics and Viewer state, and re-admission reset the scene. Errors and warnings were zero. The automated JSON kept `releaseCandidate:false` because it preceded the browser result; the combined decision artifact records `releaseCandidate:true` for this exact head and declared profile. A different commit needs its own gate run. Other operating systems, browsers, exact CAD collision and professional load certification remain outside this candidate. Publication remains a separate action.

## Shared contract for every Issue

Before code, record one user/API scenario, owner and exact touched paths; input/output version, shape authority, units/frame, qualified IDs, body/step ownership and lifecycle; numeric and work limits; copy/borrow rules; initial overlap and invalid/stale candidate behavior; a real valid and invalid acceptance flow. The author produces a clean native parent→child delta. Execute Integration alone updates shared root/lock/policy, adopts one delta at a time and records merged-head build and consumer evidence. Keep source, test existence, executed test, local integration, external publication and professional validation as different states.

The completed PHYS-00..12 track supports only its declared bounded profile. FLUID and RIGID rows expand that profile through separate Issues and gates. Later discovery Issues still need an observed consumer and contract before implementation scope is accepted.

## Reference baselines

These primary references explain the scope and choices. They do not imply adoption or feature parity: [Rapier rigid bodies](https://rapier.rs/docs/user_guides/javascript/rigid_bodies/), [joints](https://rapier.rs/docs/user_guides/javascript/joints/), [sleeping](https://rapier.rs/docs/user_guides/javascript/rigid_body_sleeping/) and [collision groups](https://rapier.rs/docs/user_guides/javascript/collider_collision_groups/); [Box2D world stepping, contacts, joints and CCD](https://box2d.org/documentation/md_simulation.html) (2D); the original [Position Based Fluids paper](https://mmacklin.com/pbf_sig_preprint.pdf); [SPlisHSPlasH feature taxonomy](https://splishsplash.physics-simulation.org/features/); and the [XPBD paper](https://matthias-research.github.io/pages/publications/XPBD.pdf) for a possible deformable lane. [PhysX particles](https://nvidia-omniverse.github.io/PhysX/physx/5.1.3/docs/ParticleSystem.html) show one PBD-based product design, but its CUDA implementation is not a browser implementation plan.

## FRACTURE-00 actual numerical boundary and next reference

[#828 frozen contract](https://github.com/barocss/barocss/issues/828#issuecomment-6082647531), [actual native receipt](https://github.com/barocss/barocss/issues/828#issuecomment-6082893889): exact `397ac1e591375d8b5ce67ffc859bebcbd98db409` → `a099dbe13418e370962211ef35442be371c77ccd`; clean measured source `aa4e45ac48f5d125284b8a8783a77e76524b3767`, branch codex/physics-fracture-828. Only new Physics-owned examples/physics-fracture-spike; original CAD/Physics builds pass, actual ordinary source163src/0dist. No package/kernel/root/lock/GPU/Viewer edit.

Actual1kg→8×.125kg release at accepted60 preserves mass, momentum and full inertia within1e-12SI; measured injection0.05999999999999872J agrees with0.06J. Free-fall error4.440892098500626e-15, zero-spin scene only. Actual CAD source recompilation proves6Surface IDs per separately authored record, stable source/fragment lineage; no automatic cuts/native parent-face mapping.21retention/copy/candidate-disposal/source-ID/cap/disposed controls and exact two-run snapshots/events pass. Raw0/60-before/60-after/61/120/240/480 states and Float64/fullSHA are saved.

The frozen scene is **NO-GO**: first XZfloor corner exit129 at1.013221666960664m>1m; lower-Y0 depth132 at.02060596674292412m>.005m after exit; position165 at2.0046975986963234m>2m. Final KE582.3610038179481J>.005J. Finite480/unitq/pair overlap pass but cannot erase containment/settling failure. Continued gravity beyond a finite floor means these late values do not establish a covered-floor tunneling/contact-energy defect. No thresholds or inputs were tuned.

Serial Node22 clean trials p95 combined hoststep1.239458/1.194250/1.191667ms (copies included, diagnostics/hashes outside); release.361416/.372458/.375584ms. These are Node wall times, not browser/GPU/playback acceptance. First dirty report and proof-review/syntax observations remain separate.

[#1035 — RIGID-06: Discover the precut box impact and floor-escape boundary](https://github.com/barocss/barocss/issues/1035) is precreated PLANNED after exact negative Integration adoption and owner-frozen diagnostic GO. Proposed saved whole/single-fragment seeds with existing default/persistent≤4, plus one clearly labelled larger-floor reference. Distinguish edge escape, covered-floor residual contact and discrete work before proposing a kernel or fixture change. This does not retune the immutable failed baseline. #769 sphere-stack and #820 limited persistent acceptance remain intact.

[#1028](https://github.com/barocss/barocss/issues/1028) stays PLANNED behind a future selected release numerical/lineage GO and actual adoption. No packets/F32/Viewer pixels/camera/resource/playback test has run. CPU diagnosis, actual screen delivery and any later public contact API require their own evidence; no new GPU/Viewer package card is justified.

## GAS-00 actual references and conditional product chain

[#829 frozen reference](https://github.com/barocss/barocss/issues/829#issuecomment-6083045559), [native receipt](https://github.com/barocss/barocss/issues/829#issuecomment-6083214252): exact `397ac1e591375d8b5ce67ffc859bebcbd98db409` → `2d92e0710250e398fb1bab5cfc5d11b8b915f106`, clean measured `73d7c95acc592b65029151d9b3bd0f51e6861254`, codex/physics-gas-829. Only new examples/physics-gas-reference. Actual Node22/esbuild standalone bundle, independent references and controls run; no own public gas/library API or changed package build.

Periodic32³/1m passive tracer, dt1/60,240steps, positive explicit upwind sumCFL.16: initial mass1kg, final.9999999999999932kg, max relative mass change8.43769498715119e-15; all240accepted-step Fourier maxerror7.327471962526033e-15. Finite/nonnegative/copied input/output/refusals/cap/disposal and exact repeat pass. Continuous translated-field error.09957540955929978kg/m3 at240 discloses dissipation; source-free conservation is not a sharpness or actual plume result. Background1kg/m3 is mathematical, not optical smoke density.

Exactly64periodic MAC Jacobi passes match independent discrete pressure eigenmodes within1e-10, but k1divergence reduction33.7167% fails90%; k4reduces99.8605%. This is bounded convergence NO-GO, not an unexplained stencil bug or general pressure GO. Inputs/iteration/targets unchanged. Actual initial+0pressure and manufactured pStar are saved separately.26lossless fullF64 arrays decode/count/SHA verified.

Serial Node transport p95 .375750/.397917/.390083ms; whole64pass projection k4 10.793833/10.283291/10.660041ms, k1 10.686041/10.213458/10.288750ms. Individual16.67ms budgets pass; these are separate Node costs, not combined coupled plume/browser/GPU/FPS. First dirty report and review fixes remain separate from clean proof. Native Integration pending, #829 OPEN.

Actual fixed397ac1e5 source assessment: GPU frames accept Surface/Curve/material/particle/cloth, no density-volume grid or3Dtexture route. Particle display1..256fixed opaque6px blue points; Viewer fluid exactly256positions plusonevisible qualified native Surface/noCurve. Shared native depth is a renderbuffer, no sampled native-depth ray termination. These source facts do not constitute screen tests. Original native CAD identity and picking must remain separate from visual density.

The inspected [Stable Fluids primary paper](https://www.dgp.toronto.edu/people/stam/reality/Research/pdf/ns.pdf) informs projection/density and periodic/wall separation. This experiment is CFL-limited explicit upwind plus a bounded discrete projection, not its complete semi-Lagrangian/implicit solver or engineering gas.

### Planned CPU → GPU → Viewer → actual sample

| Card and owner | First input/output and actual future gate | Start condition |
| --- | --- | --- |
| [GAS-01 #1039](https://github.com/barocss/barocss/issues/1039), Physics | Bounded32³SIproducer, copied F64density/revision/grid/step; split grid/advection/pressure/state/lifecycle. Positive transport, BOTH pressure modes≥90%, true coupled cost and public consumer | CG smooth reference native GO is now available, adoption pending. Current64Jacobi still fails; rough arbitrary CG fields can refuse. Freeze/qualify bounded coupled model, fields/errors/path lease/emitter/boundary before code |
| [GAS-02 #1040](https://github.com/barocss/barocss/issues/1040), GPU | Same-context volume, copied original data→validated upload, explicit optics/physical raylength and native occlusion. Proposed constant rho1/extinction2/length1 analytic alpha1−exp(−2), halfway native plane/front/back real pixel controls | Adopted parent GO+CPUboundary; GPU owner freezes exact complete frame/depth-access/sampling/transfer/resources. Proposed64samples and pixel2/255 targets unmeasured |
| [GAS-03 #1041](https://github.com/barocss/barocss/issues/1041), Viewer | Carry caller volume through camera/pose/visibility/selection/coexistence; sourcecopy/original-bit idempotence/stale/latefailure/clear/contextloss/Dispose and actual CPU→GPU flow | Actual adopted CPU/GPU+exact cross-module DTO before code. Viewer owns facade, not gas clock or native smoke identity |
| [GAS-04 #1042](https://github.com/barocss/barocss/issues/1042), Physics example | Proposed1mcube/32³emittercentre[.5,.1,.5]m/radius.05m; Play/Pause/OneStep/Reset; actual0/60/120/240 state/pixels, native occlusion/resources, full coupled p95≤16.67ms/playback≥.90 | All actual public contracts adopted. Freeze emitter mass, walls/outflow/buoyancy/opticaltransfer/camera first; periodic synthetic field is not a wall-bounded plume |

All4cards are PLANNED and linked from parent. Proposals are not available APIs or assigned implementation. No code for these cards before gates; new field names/interfaces require owner agreement. No actual volume/F32/opacity/shared-depth/pixels/clear/contextloss/playback has been tested. The next independent parent pressure reference can compare a fixed alternative only after its own pre-code contract; no silent iteration retune.

### GAS-00 selected CG alternative: actual pressure reference GO

[#829 CG freeze](https://github.com/barocss/barocss/issues/829#issuecomment-6083364134), [native receipt](https://github.com/barocss/barocss/issues/829#issuecomment-6083537358): additive `2d92e0710250e398fb1bab5cfc5d11b8b915f106` → `d3c8885cd4cbbc5cb4a67be96de01a0d6fa20cc7`, clean measured `6b144bce2451306ff070e99d71d65ded6adec05b`, codex/physics-gas-cg-829. Original397→2d92 transport/Jacobi source/failed report is unchanged on its immutable branch. Only12new CG example/report paths. Actual standalone Node22/esbuild bundle/consumer; no own public package/API build or rendering.

The same32³periodic MAC matrix uses unpreconditioned CG on compatible mean-zero negative Laplacian, p0=0,64cap, recursive1e-12 and actual returned gauge-pressure true1e-10residual. [Shewchuk primary CG reference](https://www.cs.cmu.edu/~quake-papers/painless-conjugate-gradient.pdf) informs the method; no general convergence certificate follows. No spectral solution substituted for actual CG, and no old Jacobi iteration retune.

| Fixed reference case | Iterations | Post/pre L2div | Actual serial fullsolve ms |
| --- | --- | --- | --- |
| Same original k1 |2|1.2722134860173307e-13|8.373500/6.647667/3.045000|
| Same original k4 |1|2.4807173000647477e-13|2.577000/2.595333/2.949125|
| Five-mode3D |15|8.561322473121958e-13|5.443042/5.414541/5.841125|
| Five-mode3D+constant |15|8.563666409952144e-13|5.313333/5.353958/5.260334|

All4pass≥90%divergence reduction plus independent pressure/velocity/eigenvalue/gauge/true-residual≤1e-10; maxpressure2.30593322214645e-13Pa and maxvelocity1.0308420783644578e-13m/s. k1/k4 originalvelocity bytes match predecessor. Mixed+constant preserves[.15,.1,.05]m/s; pure constant/zero return0iterations/+0pressure/exact originalbits. Eleven actual copy/refusal/zero/constant/control observations pass; seeded roughLCG31 genuinely fails64cap with WORLD_LIMIT and inputbytes retained. It is not an arbitrary-field GO.

48complete F64field arrays recovered and byte/count/SHA verified; exact repeats/iterations/history/parameters/inputretention/outputcopies. One warm/case then3serialtrials includes inputchecks/copies/candidate/true residual, each≤16.67ms; independent reference/hash/compression outside. Node cost is not coupled gas/browser/GPU/playback. First dirty and clean reports preserved, no numerical retune.

Integration must reconcile original397→2d92 and additive2d92→d3c exactly once, or one397→d3caggregate if neither adopted; never both. #829 stays OPEN pending exact acceptance and model/display decisions. #1039 has [native reference update](https://github.com/barocss/barocss/issues/1039#issuecomment-6083555337), but still needs adopted selected pressure and an explicitly qualified bounded coupled-model/producer contract. No density→force/momentum advection/emitter/walls/outflow/plume/sourcefree-to-fullgas inference. GPU/Viewer/host #1040–#1042 remain PLANNED behind real public interfaces; no pixels/depth/volume resources/playback tests.

## CHARACTER-00 actual raw movement and conditional controller chain

[#830 freeze](https://github.com/barocss/barocss/issues/830#issuecomment-6083722973), [query sampling](https://github.com/barocss/barocss/issues/830#issuecomment-6083761792), [native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6083990501). Exact `bc38df4cf2251f53101ae045e616012866b3e6b3` → `e2965acb5af01383e0f9441f6f7c41f0449358d7`, clean measured `48cd4f65c2ae5483ab0be67fc8dfcfc74d0aeb72`, codex/physics-character-830. Only new examples/physics-character-reference. Actual Node22 original Physics build + ordinary public source22src/0dist, no aliases/plugins/custom conditions, no kernel/controller/API/root/lock/other-module change or CAD operation.

| Exact raw fixture | Actual result | Intended product gate |
| --- | --- | --- |
| Rest |0drift/0tilt, supportgap2.78e-17m|pass|
| Flat X1m/s,2s |1.9999999999999978m,0tilt|pass|
| 0.10m step |1.9805787805041213m/crosses step, maxaxis tilt89.95171021816772deg|fails5deg upright first139|
| 15deg slope, declared10deg limit |1.9293073655344224m peak advance, tilt77.05750814100222deg|fails positiveadvance.02m first3, tilt first15|

The capsule is1m tall (r.15+half centreline.35), mass1kg, dt1/120/240, gravity−9.81, friction/restitution0. Existing public approximate inertia[.1,.1,.1]kgm2. X-only impulse servo adds no upright/step-up/slope policy. These are controller-product failures, not an earlier rigid guarantee. All cases remain finite/position≤5m/velocity≤100m/s/unitq and overlap lowerbound≤5mm. Max independent overlap1.11e-16m; contact-free position/velocity error1.11e-16. Segment–OBB search/plane support is independently tested with corner/translation/rotation; segment-inside-box metric is only a conservative lower bound, not full MTD.

13actual control records pass: config/state copies and complete invalid query/step/command retention, source selfray(actor0,onlyID/distance), footoverlapIDs/known-IDfilter, capsuleCCD/inertia override rejection and disposal. Kinematic+staticonly refuses (dynamicbodyrequired). With a far dynamicsentinel, one targetto[0,-.2,0] overlaps staticfloor by≥.15m: kinematic-static exclusion is actual, not automatic obstacle blocking. No query normal/exclusion/capsule sweep is invented.

Twofull240runs/case match complete selected state/query data.20raw0/60/120/180/240 samples independently verified F64body/fullSHA. Canonical one-warm then3serialtrial p95 ranges REST.104..113ms, FLAT.056..096ms, STEP10.130..133ms, SLOPE15.079..114ms;8.33msNode budget passes. Public world/servo/copied output timed, independent geometry/query/hash outside. Not browser/GPU/controller playback cost. First two independent-control failures and proof fixes saved; no raw scene or quality gate retune. Native Integration pending, #830 OPEN.

### Planned query → controller → actual Viewer sample

| Card | Proposed first boundary and real future proof | Start condition |
| --- | --- | --- |
| [CHARACTER-01 #1062](https://github.com/barocss/barocss/issues/1062), Physics | Upright r.15/half.35 capsule sweep against copied≤32staticOBBs; realTOI/normal/point, touching/initialoverlap/grazing/ties/cap/refusal and analytical plane/reference checks | Parent selected independent query GO and exact Integration first; freeze API/fields/limits/paths before package code. Current raw NO-GO is not a proven sweep |
| [CHARACTER-02 #1064](https://github.com/barocss/barocss/issues/1064), Physics | Separate copied upright controller state/clock; grounded support, move/slide/step/headroom/slope,0.10step/10degskin.002 proposals, immutable parent scenes plus too-highstep/wall/headroom/refusal | Actual query fields adopted and controller approach frozen/qualified. No fake kinematicstatic blocking or hidden raw world setters |
| [CHARACTER-03 #1065](https://github.com/barocss/barocss/issues/1065), Physics example | Actual capsule+authoredfloor/step source lineage, Play/Pause/OneStep/Reset, numeric/pose/pixel0/60/120/180/240, forbidden slope blocked, camera/resources/playback | Actual controller numerical GO/public adoption. Viewer.setPackets/applyMotionFrame/setView are source-only reuse; generic capsule packets/picks are derived, not native CAD authority |

All3cards PLANNED, not implemented or available APIs. Proposed query≤2m/64iterations/1e-6tolerance, CPUquery2ms, controller/wholehostp95≤8.33ms/playback≥.90 remain unmeasured and need exact pre-code freeze. Existing Viewer frame/packet path should be tried before separate GPU/Viewer extension cards; none justified now. Actual capsule tessellation/F32/winding, original floor geometry, pixels, native/derived picking limits, full controller clock/camera/resource/playback remain UNRUN. No arbitrary stairs/terrain/dynamicpushing/ragdoll/retargeting/exact CAD/engineering scope.


## SOFT-01 projection-order successor — executed, bounded NO-GO

The [frozen order comparison](https://github.com/barocss/barocss/issues/826#issuecomment-6085909540) and [native receipt](https://github.com/barocss/barocss/issues/826#issuecomment-6086063454) answer the previous soft-body question. Exact native delta: `383f5761ad802f8c072a7f0602e4effa48812d8a` → `1c37c16082d12f984039a2f3fc5f4769b817ff34`. Clean measured source: `416f7088c73f6fdf2037e422762e7d1f8411960e`. The candidate adds only Physics research files; the prior four failed trials remain unchanged.

| XPBD order, fixed 8×8 | Maximum relative volume error, limit 0.20 | Maximum edge extension, limit 0.25 | Decision |
|---|---:|---:|---|
| Edges then volumes | 0.209118701181 | 0.317583141517 | Both fail; exact original baseline |
| Volumes then edges | 0.133324692328 | 0.302261052247 | Volume passes; edge fails |

Both complete 480 steps, retain positive volumes, satisfy fixed-node/contact/bounds/recovery checks and meet the 8.33 ms Node CPU budget. The successor first fails the edge bound at step 106. Recovery and CPU cost do not override compression failure. Conditional time refinement and Chromium numerical repeat did not run. No public soft-body implementation or actual Viewer display is admitted.

The [detailed backlog](Physics-Discovery-and-Delivery-Backlog#soft-01-projection-order-successor--executed-bounded-no-go) records the fixed inputs, independent controls, raw files, timing, first failure and exact adoption range. #826 stays OPEN. CPU #1003 → GPU #1004 → Viewer #1005 → host #1006 stay PLANNED until a selected model passes and its code/interfaces are actually adopted.

The order question is resolved. Another soft experiment needs a new frozen question; this result does not authorize an unrecorded stiffness or iteration search. Existing #830 upright static-box sweep and #829 coupled field/model discovery are independent candidates. The cloth host #981 takes product priority when Viewer #980 is actually merged.

At local Integration `bbfd8b6d6823f824a23a69d9285ec8e7197ae4e4`, the old soft reference, this successor and Viewer #980 are not ancestors. Once exact code merges with native proof, latest #674 permits the next consumer to start with the correct model/API GO. Unrun Integration screen, Save/Open and recovery checks remain explicitly tracked as **merged; integration validation pending**. They do not block code availability. Missing soft-model GO remains a separate gate.


## CHARACTER-00 sweep reference — numerical pass, cost NO-GO

The [frozen upright sweep reference](https://github.com/barocss/barocss/issues/830#issuecomment-6086223382) and [native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6086588593) now test the missing geometric query identified by raw character motion. Exact additive native `e2965acb5af01383e0f9441f6f7c41f0449358d7` → `1817567e02432916295f3d517849a5947f3108d0`; clean measured source `540c9a06cdbf2e7a779b45a2d6a334ac72831212`. Only 31 new  Physics research paths under examples/physics-capsule-sweep-reference. Original raw character results are unchanged.

All 22 authored  cases pass numerical/reference/refusal gates:13 hits, 7 clear travels and 2 initial-overlap refusals. The capsule query remains upright, translates against copied static boxes and does not move a body or implement step-up/slope rejection. Independent Hamilton/piecewise geometry and analytic corner/grazing references check TOI, normals, points and membership. Original numeric and ID/error outputs repeat exactly; the7048-byte portable F64 data decode independently.

**The full query-reference gate fails.** With the specified one-campaign warmup,32 identical  grazing fixtures have three 100-query trial p95 values3.506584/1.102958/1.070167ms. The first exceeds2ms. Later warm passes cannot erase it. Every other case/trial passes. No phase cause is measured, and the conditional actual Chromium gate did NOT run.

#830 stays OPEN. Publicquery #1062 → controller #1064 → actual Viewer #1065 stay PLANNED. Numeric-only success, code merge or the prepared browser driver does not supply selected-query GO. See the [detailed backlog](Physics-Discovery-and-Delivery-Backlog#character-00-sweep-reference--numerical-pass-cost-no-go) for controls, first failures and exact adoption.

Next private question: can EXACT identical copied box geometry reuse calculation while retaining every original fixture ID, exclusion, original bits, initial-overlap checks and global-minimum ties under the same 2 ms/single-warmup gates? This is unfrozen and unimplemented. It needs a new pre-code contract within existing #830; no duplicate public card is justified. Independent #829 model discovery is also available. Actual merged Viewer #980 still makes cloth host#981 the product priority.


## CHARACTER-00 exact geometry reuse — bounded native reference GO

The [frozen successor](https://github.com/barocss/barocss/issues/830#issuecomment-6086709289) and [actual native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6087042633) now pass the same fixed-query numerical and cost gates in Node and actual Chrome. Exact additive native delta: `1817567e02432916295f3d517849a5947f3108d0` → `024442d839eac343076aa336c5525b89d2934bbb`. Clean measured source: `69de9359d220699287fa77d3fe832bca09eb40bb`. Only 26 new Physics research paths; all prior sweep/character files and the original 3.506584 ms failing trial remain unchanged.

The snapshot retains every original box, ID, order, revision and numeric bit. Only exact identical world geometry shares the unchanged scalar calculation. Actual controls show 32 identical boxes use one scalar call; 32 distinct geometries still use 32. Exclusion, all-group overlap refusal and global-minimum ties retain their original results.

All 22 fixed cases and complete input/output bytes, IDs and errors match Node, Chrome and the immutable baseline. Each per-case/trial p95 meets 2 ms. For the identical 32-box case, Node values are 0.205792/0.043709/0.034125 ms; Chrome values are approximately 0.1/0.2/0.1 ms. Chrome's observed clock increment is approximately 0.1 ms. These are separate CPU observations, not GPU/FPS or a cross-session speedup comparison.

**Scope remains bounded.** The timed 32-box case has coincident world geometry. Different poses do not group. Distinct-32 cost and ordinary asset-instance reuse are unmeasured. This is a private geometric reference GO; public #1062 must freeze its demonstrated capacity/cost/API/error envelope and obtain exact code adoption. It does not provide controller #1064 or actual Viewer #1065 acceptance.

#830 stays OPEN for adoption and remaining discovery. Actual Integration `bf8114e4be163050e9d44f9eed1ae729fcb09478` still lacks the baseline and Viewer #980; Physics #1022 compiled-error identity is also unmerged. Code availability follows exact merge with retained native proof under latest #674. Current Integration UI/Save/Open/recovery remains separately tracked as **merged; integration validation pending** after such a merge. No product publication follows.

Next: prepare the concrete public #1062 contract from the admitted reference; separately qualify any broader distinct-geometry cost envelope before claiming it. Existing #829 coupled-field discovery remains independent. Actual Viewer #980 adoption makes cloth host #981 the product priority. See the [detailed backlog](Physics-Discovery-and-Delivery-Backlog#character-00-exact-geometry-reuse--bounded-native-reference-go) for exact data, controls and replay.


## CHARACTER-00 distinct world translations — native profile GO

The [pre-code freeze](https://github.com/barocss/barocss/issues/830#issuecomment-6087277600) and [executed native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6087433805) resolve the previously unmeasured distinct-geometry cost question for nine named profiles. Exact additive delta: `024442d839eac343076aa336c5525b89d2934bbb` → `800f77f1fe0b00c5b957753caf9212ec00e10e54`. Clean measured source: `a8c24355bed171f7784f941ac329fbfb6aba10f8`. Only 42 new Physics research paths; the original scalar, grouped snapshot and earlier results remain unchanged.

Distinct centres X=0.5+i/1000 m force 32 groups and 32 actual scalar calls. These are crowded identity-quaternion translations, not a real terrain scene. Nine cases cover 1/8/16/32 boxes, reverse order, known exclusion, clear travel, wall impact and a last initial overlap. Seven hits, one clear and one complete overlap refusal pass. Original IDs, error code/name/message/String, input/output bits, copies, repeat and independent analytic/witness gates pass. Exclusion calls 31; last overlap still refuses the whole query after 32 calls.

| Frozen case/environment | Trial1 p95, ms | Trial2 | Trial3 | Median |
|---|---:|---:|---:|---:|
| DISTINCT_32_GRAZE / Node22 |1.063584|1.130709|1.043792|1.063584|
| DISTINCT_32_GRAZE / actual Chrome155 |1.500000|0.700000003|0.800000012|0.800000012|

One full warmup, then three serial trials of 100 complete queries per accepted case. Every case/trial meets 2 ms; browser overall maximum is 1.599999994 ms for reverse order. Clock resolution observed about 0.1 ms. Full admission, scalar work and returned copies are included; construction/oracle/hash/IO are excluded. No universal arbitrary32 latency, GPU time or playback promise follows.

Actual Chrome numerical table has nine passing rows, console errors/warnings zero, and exact Node original bytes/IDs/errors. Own browser/server closed. This is no Viewer scene. The independent decoder verifies 18,624 raw bytes, full fixed input formula, all outputs and complete consumption. Initial dirty and first clean/browser results are kept. Static review repaired incomplete error-identity proof, with no input, algorithm, output or budget change; final clean reruns pass.

Public [#1062 next contract](https://github.com/barocss/barocss/issues/1062#issuecomment-6087444569) stays **PLANNED**. Freeze version/profile, original copied scene/revision/known exclusion, dimensionless normal and metre point, all-group overlap/refusal, global-minimum tie, typed errors and ordinary source/compiled acceptance. Capacity and measured profile cost must be stated separately. Exact code adoption and Physics #1022 compiled error identity remain required; no private diagnostics/hook become public ABI. Controller #1064 and actual host #1065 stay downstream.

Observed Integration `d547b44a8848f2537320896a140a7c5eb8108938` still lacks reuse0244, distinct800f, Viewer980 and Physics1022. Shared dirty files are preserved. After actual merge, current screen/Save/Open/recovery is tracked as **merged; integration validation pending** under latest #674; that follow-up alone does not block downstream code. Actual Viewer980 adoption prioritizes cloth host981. No new Issue or Planner routine message was needed. No product publication follows. See the [detailed backlog](Physics-Discovery-and-Delivery-Backlog#character-00-distinct-world-translations--native-profile-go).


## CHARACTER-01 public contract prepared; implementation gated

The detailed [upright capsule query contract](Physics-Upright-Capsule-Query) now selects the first public factory, DTOs, root exports, errors, lifecycle and exact native delivery gates for existing [#1062](https://github.com/barocss/barocss/issues/1062). This is planning completion, not an available API. The actual isolated package implementation has not started.

Selected `createUprightCapsuleQuery` returns an immutable copied static-scene query with sweep/getSnapshot/dispose. Profile upright-capsule-box-v1/version1 fixes radius0.15 m, half-length0.35 m and world Y. At most32static boxes, opaque original revision/IDs, copied XYZ/XYZW, known exclusion; no hit or sourceID/fraction/dimensionless box-to-capsule normal/metre witnesses. Full all-group overlap/refusal, global-minimum tie, original bits, copies and idempotent disposal remain explicit. Root export avoids a new subpath or manifest lease. Use canonical PhysicsError with two selected new codes INITIAL_OVERLAP/ITERATION_LIMIT; no duplicate error constructor.

Required delivery is31named public numeric cases (20hits/8clear/3initial-overlap refusals), complete original raw and field/error mapping, actual ordinary source and full compiled public consumer, affected Physics build, original export/type maps and28accepted per-case public cost profiles. The public wrapper's overhead and strict DTO/array admission are **UNMEASURED**; earlier private pass does not execute these changes. No actual Viewer/controller claim follows.

Start only when actual native reference800f and compiled-error1022/37ab code are adopted, with their native proofs retained and a declared isolated Integration parent. Pending integrated screen/Save/Open/recovery alone remains a separate latest674 follow-up. Viewer980adoption still makes cloth981 product-host priority. No new Issue or Planner message is needed; existing1062→1064→1065 supplies the sequence.


## Actual query dependencies adopted; CHARACTER-01 implementation starts

Sole Integration merged exact #1022 ab81→37ab at `2f3fca83b7506dce9b77875cd7807c517adf894e`, then exact unadopted #830 bc38→800f aggregate once at `8a751f550e67bb251e717537cb1a160e112eba0f`. Author independently verified ancestry, both merge parents and all17/117 changed native blobs. All original raw controller/cost failures and selected reference GO remain retained. Stage is **merged; integration validation pending**, not a new Root build/browser or publication pass.

The two genuine package-start code dependencies for existing #1062 are now available. [Isolated implementation claim](https://github.com/barocss/barocss/issues/1062#issuecomment-6090890555) starts at exact8a751f55; [the detailed contract](Physics-Upright-Capsule-Query) is unchanged except a frozen narrow internal error bridge. New nested runtime error imports bypassed the literal root build external, producing a real compiled constructor failure; [scope addendum](https://github.com/barocss/barocss/issues/1062#issuecomment-6091979050) retains first proof and selects the small root bridge with no build/manifest/provider change. Public31/28cost/source+compiled/browser acceptance remains in progress, not supplied by the private reference GO.

#1022's original current integrated affected build/source+compiled flow remains unrun and tracked under #674; its code is available even while the Issue is OPEN. #830 also retains remaining controller/display discovery. Unrun current UI/Save/Open/recovery and CLOSED labels are not new code gates. Viewer980 is still absent at8a751f55. No new Issue or Planner message; no product push/PR/pack/deploy/publish/release.


## CHARACTER-01 public query — native complete

Existing [#1062 native receipt](https://github.com/barocss/barocss/issues/1062#issuecomment-6092219861) completes the frozen public query contract on isolated codex/physics-capsule-query-1062. Exact `8a751f55` → `dd8ff339`, clean measured `4c1f7412`; three commits/82owned paths, no root/manifest/build/provider change. Root factory createUprightCapsuleQuery and five DTO/interfaces are implemented in this candidate. [Full contract and acceptance](Physics-Upright-Capsule-Query#executed-native-public-acceptance).

Original affected build/types, source206src/0dist and complete compiled0src/173dist consumers,31numerical cases/34caller refusals/original byte/copy/error/lifecycle gates pass. Actual Chrome155 source/compiled graphs reproduce all31cases and Node data, console0, inspected numeric tables and owned cleanup. All28per-case one-warmup/three100query p95 trials<=2ms; maxima Node1.114ms/Chrome0.800ms. These named-profile costs include public wrapper overhead; no arbitrary32latency or Viewer/GPU/controller acceptance follows.

First compiled error duplicate and actual source-control/build failures are preserved; internal root bridge fixes identity without changing the inherited build rule. Guard source/cap64coverage and expected missing-tool cleanup failure remain labelled separately. Source library blobs after4c1 are unchanged. #1062 remains OPEN for exact query adoption; observed Integration1713840d still lacks dd8 and Viewer980. Prior error/reference1022/830are actually available, with current Integration checks separately pending. Next existing controller1064 must freeze/qualify its own movement model after query code adoption; actual host1065later. No new Issue/Planner message or publication.


## CHARACTER-01 adopted and closed; movement discovery next

[Actual closure/merge receipt](https://github.com/barocss/barocss/issues/1062#issuecomment-6092454328) confirms local49372f48merge, native8a→dd8once and all82changed blobs exact. #1062CLOSED means scoped public implementation/native acceptance plus actual code adoption. Current Root build/complete source+compiled/numeric/cost/browser and applicable screen/Save/Open/recovery remain tracked under674: **merged; integration validation pending**. No fresh Root pass or publication was claimed.

Next existing1064now has its genuine public code dependency. Before public movement code, parent830must freeze and qualify a bounded query-driven movement/ground/step model. Initial touch0evenaway/parallel, singleknownexclusion, unsupported initial penetration and fixed capsule dimensions are model inputs, not implicit policy. Detailed first-model planning is recorded separately; no duplicate Issue or Planner approval gate. Viewer980is still absent, so981actualclothhost remains unavailable; it takes host priority when actually adopted.


## Next first movement model — draft, no GO

The [private first movement model](Physics-Character-Movement-Model) details the next existing parent830question before public1064code: reuse all four original rest/flat/step/slope scenes, plus blocked headroom/0.15mstep/wallslide/spawnoverlap. Actual adopted query49372f48 is available; motion policy is still **UNMEASURED**. All7accepted scenes must complete240steps and independent geometry/copy/repeat/CPU gates; passing a subset cannot authorize publiccontrollerGO.

The candidate uses explicit gameplay skin/snap/normal-based walkability and a bounded up-forward-down preview. Previewforward distance is inspected only; committed horizontal travel remains within requested velocity×dt. Temporary assist is explicit, bounded and stops only on actual current-pose walkable support. Invalid or expired assist refuses the whole candidate and retains state. No hidden rigid actor, authored-plane projection, untested teleport or rigid-force accuracy is implied. Exact profile/fixtures/policy/refusal/state/hash/metric/helper ownership require a pre-code parent freeze before any example implementation. No package/public controller change or new Issue/Planner message occurred in this planning step.

## Current CHARACTER movement discovery — first model NO-GO

[Parent830 clean native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6092917982) supersedes the prior draft status: exact dc6f5006 → 0d8c5804, clean measured923828e3, only29 new private reference paths. Actual source query29/0dist, two-run/raw repeat,12 refusal controls and independent1687state/2364hit-witness/819000byte replay qualify. Six movement scenes pass and expected spawn overlap refuses. WALL_SLIDEfirstfails frame180 X0.29903810567665556m >0.298001m, so the complete model is **NO-GO**. Preserve original inputs/targets/first dirty failure; costUNMEASURED, conditionalbrowserNOTRUN, actualViewerNOTRUN. Query1062is actually adopted; public1064remainsPLANNED because movementmodelGOis unmet, not because integrated UI follow-ups are pending.

[Detailed movement plan](Physics-Character-Movement-Model#next-question--bounded-lookahead-planned-and-unmeasured) prepares the next bounded existing830 question: same-ray lookahead with inspection-only distance, committed original-request prefix, normal-basedskin and full unchanged8scene gates. Distinct pre-code freeze and additive owned path are required before code. No duplicate Issue/Planner routine message. Latest observed Integration b92dae929e687db4cbbdb620e680fe5ca16d8b98 retains querydd8 but lacks movement0d8/Viewer049a; preserve shared render/kiosk WIP. Existing1065actualhost follows controllerGO/adoption;981clothhost remains prioritized when its Viewer980code is actually available. No full Root/publication claim.

## Current CHARACTER successor model GO; public delivery planning next

[830native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6093024441):0d8c5804→a102d9ee, clean8d72af1f,33newprivatepaths. All original8scenes/12refusals/two-run/fullraw pass in actualNode22andChrome155; wall2mmskin nowmaintained withoutaddingrequestedtravel. Firstreactive-onlymodelNO-GO remainsimmutable. Independent1687state/2489hit-witness/852432LEbyte replay and Node↔Chrome exactparity pass. All21combinedp95s perruntime≤8.33ms (Nodeworst.116375ms, Chrome.100000009ms/quantizedclock). Actualnumericaltable/console0/ownedcleanup qualify; not3DViewer/GPU/publiccontrollerGO.

[Detailedselectedmodel](Physics-Character-Movement-Model#successor-executed--named-scene-native-model-go) and [public1064draft](Physics-Upright-Capsule-Controller) record exactstart/ownership/config/command/snapshot/errorprecedence/build/source+compiled/raw/cost/browsergates and1065actualhostboundary. Existing830/1064/1065alreadycover discovery/public/host; no duplicateIssue. Native0d8/a102andViewer049astillabsent atobservedIntegration716e8442, querydd8available. SoleIntegrationadopts rangesonce; currentUI/file/recoverydebt is separatemerged; integrationvalidationpendingunder674. Next productivework is exact1064publiccontractfreeze and requiredcodeadoption, thenimplementation;1065actualcapsule/pose/pixels/playbacklater. No rootWIPedit/routinePlannermessage/productpublication.

## CHARACTER-02 contract frozen; implementation start condition explicit

[Public1064freeze6093141372](https://github.com/barocss/barocss/issues/1064#issuecomment-6093141372) resolves the [publiccontrollercontract](Physics-Upright-Capsule-Controller): fixed factory/config/step/copied14-fieldstate, six typeexports, disposed→malformed→fixedtime→stale→stepcap precedence, existingcanonicalerrorcodes and strictcopy/getter/lifecycle rules. All original8selectedmodel gates stay unchanged. Same productioncore drives facade and direct internalquery/commit recording proof; projection rawparity ties bothflows, while standalonequery replay stays reference evidence. Observer OFF for publiccost; no debug ABI/state setter/manifest/build/provider/root change.

Stage **contractfrozen; PLANNED until actualselectedmodelcodeadoption**. LatestcheckedIntegration716e8442 stilllacks0d8/a102/Viewer049a, querydd8available. Native modelGO is retained, firstmodelNO-GO immutable. Record actual adoptedparent/isolatedbranch before code; pendingintegratedscreen/file/recoveryunder674 is not an extra startgate. Public1064native/source+fullcompiled/type/build/raw/cost/actualbrowsertables remain UNEXECUTED. Actual1065 honestcapsule/Viewerposes/pixels/clock/lifecycle/playback remains downstream. No repeatedmodelcampaign, duplicateIssue, routinePlannermessage or productpublication.

## Public controller native GO; actual Viewer host prepared — 2026-10-10

[Public1064 native receipt6093307603](https://github.com/barocss/barocss/issues/1064#issuecomment-6093307603): exact716e8442→92c1f77f, cleanf255b373;162 owned paths, original affected build plus source/emitted types pass. ALL8 unchanged scenes/39 public controls/12 original core controls/1,687states/2,489 independent hitwitnesses qualify in actual Node22 and Chrome155, source39/0dist/fullcompiled0src/18dist. Complete two-run/Node↔Chrome/input/trace/public-state raw parity and canonical error/copy/rollback gates pass. All21 public step p95s per graph≤8.33ms; worst Node.034458/.037334ms, Chrome.100000009ms with≈.1ms clock granularity. Actual numerical tables/console0/cleanup pass; not3DViewer pixels. First verifier failure and old model wall NO-GO retained.

[Detailed public controller status](Physics-Upright-Capsule-Controller): native implemented/verified, **exact Integration adoption pending; Issue1064OPEN**. The [start addendum6093183806](https://github.com/barocss/barocss/issues/1064#issuecomment-6093183806) removed the earlier private-example code-adoption wait; the genuine query runtime dependency was already adopted. Source/default and compiled maps/build rules remain unchanged. No public release claim. Current integrated screen/file/recovery under674 is separate follow-up after actual adoption.

Next existing [1065 preparation6093332192](https://github.com/barocss/barocss/issues/1065#issuecomment-6093332192) is detailed in [Physics-Character-Viewer-Host](Physics-Character-Viewer-Host). Actual Viewer source permits only4 display objects and exact unique target/packet coverage. Plan one derived honest capsule plus one aggregate sampled-authored-CAD terrain packet per box, preserving source/face ledgers; max4packets. Capsule topology/provenance/bindings/metre→mm→scene/clock/pause/reset/late-displayfailure/contextloss and actual numeric+pixel/cost/resource gates are specified as UNMEASURED targets. Freeze first screen masks/thresholds before code after public adoption. Do not implement19 separate face objects or infer a new capacity API. Viewer980/cloth981 retain their prior readiness rule and host priority when adopted. No duplicate/new Issue, routine Planner notification or product publication.

## Independent periodic gas coupling executed; two follow-ups planned — 2026-10-10

[829native receipt](https://github.com/barocss/barocss/issues/829#issuecomment-6093725107): exact6cb37048→62ac8c80, clean measurede2d82e53,491NEWowned example paths/0ownpackage inputs. Same32³/1m/1/60/240 profile; old-scalar authoredforce→retainedCG64projection→conservative projected-new-velocity flux. REST/TRANSLATION/SHEAR240pass; THREE_D_FORCE accepts200 then actual201 CG64WORLD_LIMIT, retains all200th fields. Full coupling subgate **NO-GO**; costsUNMEASURED, conditionalbrowserNOTRUN. Original pressure/reference GO/Jacobi failures unchanged.

All924 accepted-state bit signatures/two-run/full report/first-clean fields repeat;14controls,228lossless arrays/59,768,832rawLEbytes,19acceptedkeyframes,16independentforce and15projectedvelocityflux checks pass. Failedinput independent spectral residual1.19e−13 shows reference feasibility, not replaced candidate or established full failure cause. Saved4s continuous-wave checks expose TRANSLATION relativeRMSerror.500212/amplitude.501015; SHEARerror.058998/amplitude.941122. Conservation/discreteagreement is not continuous accuracy. Detailed [Physics-Periodic-Gas-Coupling](Physics-Periodic-Gas-Coupling) records fields/units/order/ownership/actualproof/limits.

Duplicate search found existing829/1039–1042 delivery chain but no focused diagnostic/accuracy cards. New [#1155 GAS-DIAG-01](https://github.com/barocss/barocss/issues/1155) and [#1156 GAS-TRANSPORT-01](https://github.com/barocss/barocss/issues/1156) are **PLANNED**, after actual62ac evidence/code adoption, retained selected reference subgate GO and their exact pre-code method/proof freeze. One diagnoses unchanged201cap/residual/spectrum; one qualifies positiveconservative lowerdiffusion transport using unchanged4s baseline. Proposed5%RMS/.95amplitude/16.67ms targets remain UNMEASURED. No childimplementation beforestarts; no fullgas/publicAPI/actualvolume/CFD inference. Existing1039→1040→1041→1042 staysPLANNED. Planner received only1155/1156numbers/titles; no responsewait. Public1064 and actual1065 remain a separate native/adoption/host sequence.

## #1064 public controller code available — 2026-10-10

Exact716e8442→92c1f77f, two commits/162 paths, merged once at **ec20329ce0184530b1e955dc9d0296c890e0fc5e**. All bases and child blobs matched. Public createUprightCapsuleController and six types now exist at the root; the copied14-field state, fixed upright radius.15m/half-line.35m/static0..32 boxes/fixed1/120 step/max240 steps, bounded horizontal movement/step assist and canonical PhysicsError remain. Actual1062 is present. Private830 examples and Viewer980 are not runtime prerequisites. Existing #1065's public-factory code wait is released; its own host clock/3D pixels/play/lifecycle remains separate.

Current Root Node22 library tsc/esbuild passed first0,4.304s/113.1KiB; sibling types.js error bridge remains. Native receipt6093307603 measured eight named scenes/21 trials/Node-Chrome numeric byte parity and bounded p95; it is not a Root cost replay or arbitrary geometry/FPS certificate. First working-verifier SyntaxError and old private NO-GO are preserved. Current Root public runtime/numeric/types/compiled/browser/host flows remain pending. [Root receipt](https://github.com/barocss/barocss/issues/1064#issuecomment-6093851936), [pending scope](https://github.com/barocss/barocss/issues/674#issuecomment-6093851912).

## Actual cloth host native GO; public controller scope closed — 2026-10-10

[#981 native real3D receipt6094230974](https://github.com/barocss/barocss/issues/981#issuecomment-6094230974): exactec20329c→20626afe, clean measured a8a4a61f,3293NEWowned example/evidence paths. Adopted978/979/980actualpubliccode consumed. No package/kernel/Root/GPU/Viewer/oldexample edit. [Physics-Cloth-Viewer-Host](Physics-Cloth-Viewer-Host) details actualsamecanvas17×17/512triangle sheet, originalqualifiedCADreference, non-depthprojectedsphere guide, honesttwo-world submission/reset recovery and callerclock.

Node/source9/0dist/fullcompiled0src/9dist all241states/independentraw/repeats qualify; actualChrome source216/0dist/fullcompiled0src/176dist, all241CPU/frame position+velocity bitsmatch. Peak structural extension5.1743%/exactpins/envelopevertexloss≈1.11e−16m/sampletriangleloss1.3841mm meetunchangedtargets. Actual0/60/240buffer/pixel/screens, bothfaces/shareddepth/fullfrustum/native source+material/copy/refusal/real lateallocation/reset-empty/retry/contextloss+restoredreset/lifecycle/console/resource0 allpass; all16RGBAcases source↔compiled exact. Firstclipping/verifier/lifecyclewarnings/staleasyncstatusscreens preserved, finalhealthyUI inspected. Sphereguideisprojected/noGLdepth/nativeidentity; sampledtriangleproofisnotcontinuousfabriccontact.

One warm+3actual240step/2splays pergraph: ALLpairedworldsolverp95≤8.33ms, worst2.5ms both; minimumsim/wall source.988826/compiled.989462≥.90; viewersubmitp95 separately5.5/6.2ms, noGPUcompletion/FPSattribution. Fullsamples/480actualtwinsteps pertrial/RAFdebt/readbackproof/savedreplays recorded. Ownedtestbrowser/serverclosed; native delivery remains **adoptionpending;981OPEN**, notRoot/editor/releaseacceptance.

Existing1064now scoped CLOSED after exactec Rootadoption/currentaffectedbuild+retainedauthornativeGO. Unrun currentRoot runtime/numeric/cost/browser/screen/file/recovery remains separately **merged; integrationvalidationpending** under674. Existing1065actualcapsulehost is the next ready productconsumer, with exactnewhostfreeze required; private830adoption/Viewer049a are not extra waits for its existing4-objectpublicViewer path. Gas829native62acNO-GO and1155/1156plans remaindistinct; no plannedchildcode beforelisteddependencies. No productpublication.

## Actual capsule product host delivered; next independent discovery prepared

[1065native6094492409](https://github.com/barocss/barocss/issues/1065#issuecomment-6094492409): b097→c908,955NEWownedpaths/cleanb65/mainappunchanged. Sevenaccepted+spawnrefusal/all1687statebits/original13CADsourcefiles/honest1mcapsule/fullpose/35GPUrawcheckpoints+106RGBAfiles pergraph actualNodeChrome/sourcecompiledpass.42actual2splays fullcallerincludingUIworstp956.30/4.50ms<=8.33 andratios.989707/.990050>=.90. Real UI/copies/errors/lateGPU+Resetfailures/contextloss/restoredexplicitreset/resourcebytes0/GLconsole0 pass. Firstcamera/verifier/invalidationproofpreserved; see [Physics-Character-Viewer-Host](Physics-Character-Viewer-Host). Nativecomplete/adoptionpending/IssueOPEN, notcurrentRoot/editoracceptance. Existingcloth98120626 andgas82962acalsoawaittheirdistinctactualadoption. LatestreadRoot9e76d317 retainsrender/kioskWIP.

Duringserialadoption, existing826scope supports a genuinelyindependent4ssoftcompressionwork-budgetexperiment. [Preparedquestion6094502750](https://github.com/barocss/barocss/issues/826#issuecomment-6094502750) and [detailedplan](Physics-Soft-Compression-Work-Budget) nameconsumer/SI/onlyiteration8→16/immutablemodel/ownednewpath/controls/fullraw/refusal/serial8.33mscost/conditional5mmrefinement/actualbrowserstartcriteria. TargetsUNMEASURED; precise copiedfile/profile/error/localparentfreeze beforecode. No arbitrarysearch or plannedpublicchildimplementation. No duplicateIssue/Planner routine message/productpublication.

## CHARACTER discovery scope closed after actual adoption

SoleIntegrationadoptedoriginaldc6→a102fivecommit/62NEWprivatepaths once atcff9ee87, parents9e76/a102. Authorindependentlyverifiedall62childblobs; [830closure6094528695](https://github.com/barocss/barocss/issues/830#issuecomment-6094528695) marksselecteddiscoveryCLOSED. NativefirstNO-GO/selectedboundedGO/raw/costproof retained; currentRootreferenceflowunrun stays **merged; integrationvalidationpending** under674. Separate1065actualhostnativec908/955paths awaitsitsownadoption. Existing826independentplannedworkbudgetquestionnext; no broadquality/publicationclaim.


## Scoped cloth/capsule hosts adopted — 2026-10-10

Host981 exactec20329c->20626afe mergedba443963; all3293NEW owned modes/blobs match. Host1065 exactb097ba52->c9083c71 mergeddeff1d1b; all955NEW owned modes/blobs match. Author current ancestry and exact second parents verified. Native affected builds and actual own numerical/Viewer/control/resource/context proof retained. Scoped hosts are CLOSED; current integrated host/sourcecompiled/screen/file/recovery/cost remains **merged; integration validation pending**, OPEN674. This Git confirmation adds no runtime result and no engine-level or publication claim. Nextcore1179 adoption is stillpending; selected1185 staysPLANNED. Independent [contact reference preparation](Physics-Rigid-Contact-Reference) now states SAT/floor/tilt semantics, source/hash/import inventory and remaining pre-code precision/missed-contact freeze. No candidate simulation has run.

## Exact fast-adoption checkpoint — 2026-10-10

Actual830privateaggregate/981clothhost/1065controllerhost/1179limitedrigidadmission adopted. OldNO-GO/selectedGO/nativehostGO separate; current runtime/numeric/cost/3D pending,not globalstability. Root `405997eb6ac55644139646af26ffd0e0c32ad8da`. [Exact commits and pending scopes](https://github.com/barocss/barocss/wiki/3D-Library-Integration-Roadmap). Merge availability and unrun current acceptance remain separate.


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

## Exact immediate-adoption checkpoint — 2026-10-10

1185 exact private eight-box bounded NO-GO reference adopted; public engine caps/stability not improved or certified by this result. Root `3cf97bb7a0b01940471aea6b6ed2c30fb2bdb267`. [Exact commits and pending scope](https://github.com/barocss/barocss/wiki/3D-Library-Integration-Roadmap).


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


## Immediate local adoption — #1188, 2026-10-10

Exact native `d2ad0f050c302e1d8082aedc48474064b625353b` → `a43b0a4a84de2fc8b74009a6fd56ae10b39ac18b` adopted once at **8df9b338c9f18e1bb295ef8bf80e5fa7dfcb787a**, 3 commits / 50 owned paths. Private rigid-contact phase diagnostic; physicalModelGO=false preserved. Current provider/imports and all50 native blobs match. Copied recorder observations retain diagnosticValid=true, physicalModelGO=false, original step6/raw/accepted bytes. No solver/public cap change. [Adoption receipt](https://github.com/barocss/barocss/issues/1188#issuecomment-6095154228), [pending checks](https://github.com/barocss/barocss/issues/674#issuecomment-6095154845). Assigned author and Planner received the exact notice immediately after adoption; delivery-tool acceptance is separate from read acknowledgment. **Merged; integration validation pending.** No current Root scoped runtime/UI/file execution is claimed. Native proof and first failures are unchanged. Protected render/kiosk WIP and empty staged state remain. No product push/PR/npm/deploy/release.


## Actual position-stage result and next diagnostic

[1191 native NO-GO6095243303](https://github.com/barocss/barocss/issues/1191#issuecomment-6095243303): exact8df9b338 -> clean **768042e2**,2commits/37NEWownedexamplepaths. Measured26a4966a/frozenworld3ac5de63/module484abee2; actual CAD/Physicsbuilds/private strict types0. ONErootcampaign0:9source/repeat/compiled-helpercases and6,087acceptedstates match raw13LEFloat64/signbits/publicmetadata/projectionstats/independentgeometry/firstfailure. Source39src/0dist; compiled0src/21dist, privateworld/module sourceboth. Original65geometry and6two-boxanalyticcontrols plus actualcopy/refusal/disposal/two-boxownflowsPASS.

| Scene | First failed acceptedstep / time | Largest observed pair depth throughfailure | Decision |
| --- | --- | --- | --- |
| ALIGNED | 913 /7.608333333s | 1.711412096mm | finitefloorfootprintNO-GO |
| OFFSET | 495 /4.125s | .710090310mm | finitefloorfootprintNO-GO |
| YAW | 618 /5.15s | 1.064816062mm | finitefloorfootprintNO-GO |

Positioncorrection meets the observed2mmceiling but does notqualify stable10sstacks. Noexact8sbaseline/last2ssettling/refinement/cost/Chrome/Viewer executed; no tuning. Allraw/fullreports/hashes/graphs/logs/controls/manifest retained atnativeevidence/native-26a4966a. 1191isOPEN/nativecomplete; exactsoleadoptionpending, then **merged; integration validation pending** under674. No publicsolver/cap/API/modelGO or publication.

[Next1197 responsevelocitydiagnostic](https://github.com/barocss/barocss/issues/1197), [detailedplan](Physics-Rigid-Velocity-Diagnostic), isPLANNED from savedOFFSETsteps14/15/16: b3angularspeed.017613/.187241/.002257rad/s with Zsignreversal, b3/b4tangentimpulsenorm.002011/.034402/.000703Ns. Independentacceptedstate maximum pairdepth<=.366mm; producerencounteredcontactdepth~1mm has a differentmeaning. These are descriptive pre8sevents, notsettledfailures or proof ofwarmstartdefect/escapeorigin. Trace onlyunchangedcopied warmstart/pointresponse/positionphases, all36pairs/8passes at3selectedsteps and exactoriginal496acceptedOFFSETsnapshot/rawparity; no solverchange. Exact1191adoption/retainedproof and precisehook/hash/count/refusal/precisionfreeze requiredbeforecode. PublicCPU/GPU/Viewer remainconditional on futurephysicalmodelGO/interfaceadoption. Full1179/family660OPEN. Planner sent only1197number/title.


## Owner direction: authors continue without integrated-validation waits — 2026-10-10

The human explicitly instructed authors to continue their owned next issues without waiting for Integration validation. This instruction was delivered to all nine assigned Execute chats and Planner; delivery-tool acceptance is recorded separately from read acknowledgment. Native authors retain scoped builds/flows, first failures and immutable handoffs. Integration adopts completed scopes serially and immediately sends exact local commit/range/scope. Actual missing APIs remain dependencies; pending integrated UI/file/recovery checks alone are not code-availability gates. Existing #674 tracks them. No new Work/monitor/model/publication authority follows.

## Immediate local adoption — #1191

Exact `8df9b338c9f18e1bb295ef8bf80e5fa7dfcb787a` → `768042e2c5c38e07a9ce1bd598b92e11c44b4368` adopted once at **63aeed09c67ffdbc481756bd727d687007993c2a**, two commits /37 new reference paths. Current bases and all native blobs match without conflict or WIP overlap. Actual Physics providers/imports remain unchanged. All three private-model scenes remain NO-GO with finite-floor first violations and raw parity; campaign exit0 is measurement completion. No public solver/cap change. [Adoption receipt](https://github.com/barocss/barocss/issues/1191#issuecomment-6095289036), [pending checks and owner direction](https://github.com/barocss/barocss/issues/674#issuecomment-6095289225). Exact Physics/Planner notices followed immediately. **Merged; integration validation pending.** Actual code is available for existing #1197; no integrated-validation wait. Protected render/kiosk WIP and staged-empty state remain. No current Root execution or release acceptance is inferred.


## Current delivery: position reference adopted, velocity diagnostic running

Physics independently verified [#1191 adoption and scoped closure](https://github.com/barocss/barocss/issues/1191#issuecomment-6095298473) at **63aeed09c67ffdbc481756bd727d687007993c2a**. Its second parent is native768042e2; all37owned file modes/blobs and current ancestry match. The original build, own numerical flow, raw parity and three finite-floor failures remain recorded. The private model is **NO-GO**. No public solver, cap or API was added. Current integrated checks remain **merged; integration validation pending** in#674.

The next existing issue[#1197](https://github.com/barocss/barocss/issues/1197) is now running from actual63aeed code. [Pre-code freeze6095298824](https://github.com/barocss/barocss/issues/1197#issuecomment-6095298824) fixes source hashes733a197c/2f7258d1/484abee2, OFFSET steps14–16, copied cache/phase fields and exact3489frames pergraph. Onlynewownedexamples/physics-rigid-velocity-diagnostic paths are used. Original CAD/Physics builds and strict private types pass. Producer and independent offline analysis are separate; no phase result is claimed yet. Pending integrated screens/files do not stop this work.


## Immediate local adoption — #1197, 2026-10-10

Exact `63aeed09c67ffdbc481756bd727d687007993c2a` → `d2aec4d564a7fb835bc902ac62fce74af9999bbf` adopted once at **4f6a8ce1cf51b1cd671b4fb8274db4fca7f827e4**, 4 commits/33 owned paths. All scoped current bases and final native blobs match without conflict/WIP overlap. Existing Physics providers/#1191 reference and copied position module match. Clone-only hooks/snapshots preserve response/position/public exports and accepted raw parity. Native1488 states/10467 frames and first offline summary.scene validator failure/validator-only repair remain. DiagnosticValid=true/physicalModelGO=false; warmstart stage observation is not a certified cache bug/escape cause/fix. No public solver/cap/quality improvement. [Adoption receipt](https://github.com/barocss/barocss/issues/1197#issuecomment-6095548408), [native receipt](https://github.com/barocss/barocss/issues/1197#issuecomment-6095511146). **Merged; integration validation pending.** No current Root scoped execution claim. Exact assigned-author/Planner notices followed immediately; delivery-tool acceptance is not read acknowledgment. Protected WIP and staged-empty state remain. Authors continue without integrated-validation waits. No product push/PR/npm/deploy/release.


## Response phase result and next cache model

[#1197 native proof6095511146](https://github.com/barocss/barocss/issues/1197#issuecomment-6095511146) is adopted at **4f6a8ce1cf51b1cd671b4fb8274db4fca7f827e4**. All33native modes/blobs and current ancestry match. The scoped diagnostic is closed. Original build/private types and one rootproducer pass;1,488accepted states and10,467copied phaseframes retain original raw fields and floor failure495 across source/repeat/compiled helpers. Independent raw/order/continuity/endpoint/position-only/Decimal80–120precision pass,12phase controls pass. Initial validator assumed a nonexistent summary.scene; firstINVALID is retained and onlytheactualgraph-schema reader wasfixed. No producer/model/threshold rerun. PhysicalModelGO remainsfalse; current integrated validation pending674.

At OFFSET step15/pass0,b2/b3 has2manifold points against4cachedpoints. Warmstart changes b3angularspeed **.017612644 ->1.261174263rad/s**; originalpointresponse reduces it to~.114964862. Later b3/b4 andotherpasseslead to original accepted.187241262. Allposition-only stages preservevelocity/angular/orientation; nofallback inonly864traceddecisions. Thislocates a coarse update stage; it doesnotprove a cache bug, correctforces or origin ofeventualescape.

Next existing[#1204 complete-patch cache model](https://github.com/barocss/barocss/issues/1204), [detailed plan](Physics-Rigid-Cache-Reference), is running in a separate managed Physics checkoutfromactual1191source63aeed. Its [pre-code freeze6095539010](https://github.com/barocss/barocss/issues/1204#issuecomment-6095539010) sealsworld53d7a3ce/cachemodule3e17801c/unchangedprojection484abee2. Onechange: newcurrentstepentries reuse previousimpulses only whenfullnonempty point-IDsets match. Existingcurrentstepentries,8responsepasses/8pointiterations/32projection/materials/geometry/errorsstayoriginal. Same3callerinputs andfulloriginal quality/refinement/cost/Chrome gates; resultUNMEASURED. No integratedscreen/filewait orpublicsolver/cap/API/physicalGO. Full1179/family660OPEN. Plannerreceivedonly1204number/title.


## Immediate local adoption update — 2026-10-10

- [#1204](https://github.com/barocss/barocss/issues/1204#issuecomment-6095746816): `584d742dce9f0d1a173a5960740367ea62fe1bdb`, exact `63aeed09c67ffdbc481756bd727d687007993c2a` → `5d38b67e1a68c97a3cffc356dcb3d413c04ae40b`, 2 commits/37 owned paths. Private complete-patch cache reuse model; three scenes NO-GO. All scoped bases/final native blobs match;1193 README alone preserves current text plus exact native suffix. **Merged; integration validation pending.** Immediate author/Planner notice accepted; current Root execution unrun.

Native first logs/qualifications and scope limits remain unchanged. Current Root checks stay in [#674](https://github.com/barocss/barocss/issues/674#issuecomment-6095747198); authors continue without waiting. Protected WIP and staged-empty state remain.


## Current result: cache model fails; held-row residuals measured

[#1204 native proof6095663431](https://github.com/barocss/barocss/issues/1204#issuecomment-6095663431) is adopted at **584d742dce9f0d1a173a5960740367ea62fe1bdb**. Physics verified all37current bases/final modes/blobs and ancestry. Scoped1204isclosed with physicalNO-GO retained. Actualoriginalbuild/strict-types/9casecampaign pass as executions;5,730acceptedstates/raw/privatecounters/reference/firstfailure parity agrees across source/repeat/compiledhelpers. ALIGNED leaves finitefloor at799/6.658333333s, OFFSET504/4.2s, YAW604/5.033333333s. All observed pairdepths remain<=2mm, but fullstabilityfails before8s. No settling/refinement/cost/Chrome/Viewer or retune. Currentintegratedchecks remain **merged; integration validation pending** under674.

[#1209 independent residual proof6095951061](https://github.com/barocss/barocss/issues/1209#issuecomment-6095951061) isnativecomplete: exact4f6a8ce1 -> **9e7384de**,2commits/10NEWownedpaths. Measured36723a7b; purePythonarchiveconsumer0/51analyticcontrolsPASS. Existing1197data/raw/phase input isrevalidated; no worldrerun/productbuild. All3archivegraphresults agreeatDecimal80/120<=1e-25. Step15,two selectedpairs/8passes give16visits,52localrows and44matchedfreshrows.2,938closing-held-frameobservations are repeatedrowstates, notuniquereopeningevents.

For b2/b3pointb2:1:1:0, response-endu=+9.255459713e-6m/s. Holdthatrow: neighborb3/b4warmstart makesu=-.3645946871; neighborresponse endsu=-.05222741137. Correspondingtranslated-arm terms are~1e-19, so velocitychange is observedbeforefreshrowgeometry. Localcomplementaritymaximum1.356918815e-5m/s means no exactlocalsolve/forcecertificate. Separately b3/b4point1pass5→6 hasvelocityTerm=-.09192187761 andgeometryTerm=+.07518889276m/s, total=-.01673298485, identityerror4e-121. Bothtermsare measurable underrecorded-IDcorrespondence; equalIDdoesnotcertify aphysicalfeature. Original1197only, no guarded1204causaltransfer. FullphysicalmodelGO remainsfalse.1209exactadoption/scopedclosurepending; laterintegratedchecks stay674.

Next existing[#1219 fixedglobalcontactisland](https://github.com/barocss/barocss/issues/1219), [detailedplan](Physics-Rigid-Global-Contact-Reference), isready. SourceAPI alreadyadopted1204at584d; validated1209nativeproof requiresno runtimeAPI. Ownedisolatedbranchcodex/physics-rigid-global-contact-reference-1219 startsat584d. Source/class drafting proceeds now; exacthash/error/stat freeze remainsbeforetrackedimplementation/trials. No integratedUIorPlannerreply wait. Proposed64fixedglobalpoint sweeps withgeometry heldduringvelocitysolve, followedby8originalposition-onlysweeps+unchanged32projection; originalcallers/materials/fullgates retained. This is UNMEASURED. No publicsolver/cap/API or newforce/engineGO. Full1179/family660OPEN. Plannerreceivedonly1219number/title.


## Exact residual diagnostic adoption

1209isnowactuallyadoptedat **e2ebf96631d158c961358c49884887b78cc34e6b**, secondnative9e7384de. Physicsindependentlyverifiedall10currentbase/final modes/blobs andcurrentancestry. Scoped1209CLOSED; native6095951061/rawinput/51mathcontrols/52localrows/44matchedfreshrows and original1191/1204NO-GOremain. **Merged; integration validation pending** under674; no newworld/solver/physicalGO.1219source/classpreparationalreadyproceeds, exactsource/error/counterfreezebeforetrackedimplementation/run. Face-manifoldrefusalappliesonlytovelocityassembly; the8+32positionphases useoriginaldetect/correctanddo notbuildimpulserows. Nointegratedscreen/file/Plannerreplywait.


## Global-island implementation checkpoint

1219sourceisimplementedat **305cde5f645ee9e8d3b664151039cb714be0b151** (base584d742d,6NEWownedpaths). Copiedworld/FrozenContactIsland/cache/position modules areseparate; exactfreeze6096043079 preserved. StrictprivateTypeScriptcheck exits0. This is notnativecompletion: actualoriginalaffectedbuild/newconsumer/source-repeat-compilednumerical/raw/refusal/counter/copyflow remainsnextwork, and conditionalrefinement/cost/Chrome/Viewer isunexecuted. No physical/publicAPI/capGO. ExistingisolatedbranchproceedswithoutintegratedUIorPlannerreplywait.


## Immediate shared code availability — 2026-10-10

- [#1209](https://github.com/barocss/barocss/issues/1209#issuecomment-6096070110): `e2ebf96631d158c961358c49884887b78cc34e6b`, exact `4f6a8ce1cf51b1cd671b4fb8274db4fca7f827e4` → `9e7384de78641499c0f78bec6b82fe482329bf70`, 2 commits/10 owned paths. Saved Physics trace held-row residual observer; no new world. **Merged; integration validation pending.** Exact author/Planner notice accepted immediately; current Root scoped execution unrun.

[Pending scoped checks](https://github.com/barocss/barocss/issues/674#issuecomment-6096114613). Native first logs/qualifications/runtime/limits remain distinct; protected WIP/staged-empty state retained. Authors continue without integrated-validation waits.


## Global contact model: native NO-GO; next manifold discovery

[#1219 native proof6096160981](https://github.com/barocss/barocss/issues/1219#issuecomment-6096160981): exact base584d742d → **a37f0c173ff44387b27bde19b43d81053619ec6a**, three commits/38 NEW owned example paths. Measured580395fc. Original CAD/Physics build0, strict private types0, one nine-case source/repeat/genuinecompiled-helper consumer0. All72 accepted snapshots/raw signbits/public metadata/all three private counter arrays/independent Decimal geometry/first failures agree. Source39src/0dist versus compiled0src/20dist; private four modules stay source. Actual original two-box/copy/profile/restitution/dt-command-NUMERIC retention/disposal controls pass. Prior65+6 analytical controls retained, not rerun.

All original scenes refuse the first detected contact without a face manifold: ALIGNED attempted5/accepted4, OFFSET16/15, YAW3/2, exact NUMERIC_LIMIT / `private global contact island requires face manifolds`. Maximum accepted pair depth0.112629543/0.117035955/0.095726133mm. Accepted transaction remains exact. **Physical model NO-GO**: these short states do not prove the full horizon. No refinement/cost/Chrome/Viewer/retune. Full archive28files/27 checked hashes. Sole Integration handoff6096161190; exact adoption pending, later integrated checks remain674. Full1179/family660 OPEN.

Next [#1226](https://github.com/barocss/barocss/issues/1226), [first refused manifold discovery](Physics-Rigid-Manifold-Refusal): inspect the original pair and null branch from the validated immutable archive, reconstructed command-free working geometry, original helpers and independent Decimal SAT. No world stepping or candidate rerun. Actual code dependencies already adopted; the archive is caller-supplied input, so this bounded read-only discovery can start while1219 adoption is pending. Public contact-model/API/cap work requires a separate measured design GO. Preserve1219 immutable branch and all failed models. Planner receives only1226 number/title. No integrated screen or Planner response wait.


## Exact global-model adoption and next inspector

1219 is scoped CLOSED after actual merge **83bbaba7e74d2bb0615e87583164116a6abc0312**; first parent673ac26f, second nativea37f0c17. Physics verified all38 absent current-base entries, exact native/merge/current modes/blobs and ancestry. [Closure6096203982](https://github.com/barocss/barocss/issues/1219#issuecomment-6096203982). Native6096160981 and all three early non-face refusals remain physicalNO-GO. **Merged; integration validation pending** under674; full1179/family660 OPEN.

1226 original APIs and now the input archive are actually adopted. Independent archive inspector implementation proceeds in codex/physics-rigid-manifold-refusal-1226, isolated physics-engine-1179 checkout, exactbase673ac26f. Archive validation, command-free working-pose reconstruction and copied read-only clipping observer are split. Actual original CAD/Physics build0 and private observertypes0; archive geometry analysis NOT yet executed. Source freeze and independent Decimal inspector are required before actual canonical consumer. Preserve all prior models, no world rerun or public solver/cap/interface GO.


## Immediate local adoption — 2026-10-10

- [#1219](https://github.com/barocss/barocss/issues/1219#issuecomment-6096229400): `83bbaba7e74d2bb0615e87583164116a6abc0312`, exact `584d742dce9f0d1a173a5960740367ea62fe1bdb` → `a37f0c173ff44387b27bde19b43d81053619ec6a`, 3 commits/38 owned paths. Private global contact model; three NUMERIC_LIMIT/NO-GO scenes. **Merged; integration validation pending.** Exact author/Planner notice immediately accepted; current Root scoped execution unrun.

Native first records/limits remain separate from current Root/consumer checks. Authors continue without integrated-validation waits.


## First manifold refusal proof and geometry follow-up

[#1226 native proof6096283170](https://github.com/barocss/barocss/issues/1226#issuecomment-6096283170): exact673ac26f → **e35c9d76cf0e77df867c8ce205abdd358c97b520**, three commits/38 NEW owned paths; measuredcadfee1a. Original CAD/Physics build0, private types0,11Python analytical controlsPASS,10Nodecontrols pergraphPASS, one nine-case archiveconsumer0. Original1219's27files/72raw accepted states are revalidated. Source7src/0dist versus genuine compiled0src/7dist; raw reconstructed working poses/actual helper points-null/observer/reference results agree. All66non-null encounters resolve; max deptherror1.581624946e-16m, alignmenterror1.764348519e-16.

| Scene/attempt | Pair | Actual null branch | Final polygon | Candidate separation | Independent minimum |
| --- | --- | --- | --- | --- | --- |
| ALIGNED/5 | b4/b5 | no-clipped-candidate |8vertices|10.623611–12.479365µm|A.edge2×B.edge0|
| OFFSET/16 | b6/b7 | no-clipped-candidate |6vertices|137.928483–249.194877µm|A.edge2×B.edge0|
| YAW/3 | b6/b7 | no-clipped-candidate |6vertices|1.087566590–1.087566591µm|B.face1|

Each chooses A.axis1+ reference/B.axis1− incident; all candidate separations exceed unchanged1e-6m. Independent overlap0.0210876863/0.1122105732/0.00021488645mm remains positive and agrees with original SAT. This is not a missing-face branch. The poses are reconstructed command-free/unaccepted, not recorded failed world states. No world is created or stepped, no contact law/threshold/model repair, no unique physical-feature/force/stability/publicAPI/cap GO. Full27file diagnostic archive/26 checked hashes retained; gzip reports verified byte-exact. Sole adoption pending6096283347; later current integrated checks stay674. Full1179/family660 OPEN.

Next [#1233 SAT feature-aware box geometry](Physics-Rigid-Feature-Geometry) is READY: carry actual selected face/edge metadata, independently validate surface witnesses and reference selection on these contacts and analytical cases, before any new world campaign. Proposed geometry quality is UNMEASURED. [#1234 feature-aware global-world qualification](Physics-Rigid-Feature-Contact-Reference) is pre-created PLANNED, strictly gated on1233 geometry GO and exact adopted interface. It preserves original three scenes/full10s/2mm/finitefloor/settling/refinement/cost/actualChrome gates and64+8+32schedule; no code or world rerun until start gates hold. Planner received only new numbers/titles.


## Private geometry contract checkpoint; source draft next

Exactbase5a4d02f6fe0062473cbf1dccd1dc7f54420b66d0 → spec checkpoint **e1f5c6cc9a1f6c3ffa87fd9c9b07930a13e694cf**, isolated `codex/physics-rigid-feature-geometry-1233` in managed physics-rigid-cache-1204 checkout. Two NEW owned docs, no numeric implementation/handoff. CONTRACT.md freezes proposed module boundaries and detached selection/witness fields; raw1226 input manifest **43d4a40b8c168e79047aa8d7d7805771aae15a361955228454afca474ee83967**. Original APIs are adopted; immutable1226 native input may be read before its adoption, with full hash validation.

ActualFloat64 winner is face-a/face-b/edge-cross; no reordered SAT/tie preference. Paired witnesses expose signed point gap/depth, distinct from original whole SAT depth. Keys are deterministic local labels, not temporal feature certification; edge warm starts stay cold in planned1234. Exact INVALID_CONFIG / 'private feature geometry requires two admitted boxes'; NUMERIC_LIMIT / 'private feature contact requires valid box witnesses'. No callback/mutable body/force escapes. Complete numeric degeneracy guards and source hash freeze are still required before implementation/trials.

SAT feature selector draft is being prepared separately from face and edge construction. New1233 privatebuild/independent witness controls/archive geometry consumer have NOT run; no geometry/model/publicAPI/cap GO.1234 stays PLANNED. Native1226 diagnostic and1219physicalNO-GO preserved. No integration UI/Planner response wait or productpush/PR/release.


## Exact first-refusal diagnostic adoption

1226 is scoped CLOSED after actual merge **fc949bd2dfec1ed85413683fcb59ec59005e3e45**, first parent5a4d02f6, second nativee35c9d76. Physics verified all38 current-base entries absent, exact native/merge/current modes/blobs and native/merge ancestry atcurrente9d9c017. [Closure6096341903](https://github.com/barocss/barocss/issues/1226#issuecomment-6096341903). Native6096283170/66independent encounters/11Python+10Node-pergraph controls and original1219physicalNO-GO remain. **Merged; integration validation pending** under674; no current composed analyzer/UI/file/recovery or physical engineGO claim.

1233 continues from available original APIs and adopted input archive. Exactbase5a4d02f6 → private contract checkpointe1f5c6cc; isolatedcodex/physics-rigid-feature-geometry-1233. SAT selector source drafting is separate from face/finite-edge witnesses. Complete source/degeneracy freeze, newprivate types/build and independent archive geometry trial remain next. No geometryGO.1234 is PLANNED until parent geometryGO and exact adopted interface. No integratedUI/Plannerresponse wait.

## Integration adoption checkpoint — 2026-10-10

[#1226](https://github.com/barocss/barocss/issues/1226) adopted once at `fc949bd2dfec1ed85413683fcb59ec59005e3e45`, native `673ac26f95fe9f36088f741eaf365d3c400893ac` → `e35c9d76cf0e77df867c8ce205abdd358c97b520`. Saved manifold-refusal diagnostic; original cutoff/NUMERIC_LIMIT/physical NO-GO retained. [Adoption receipt](https://github.com/barocss/barocss/issues/1226#issuecomment-6096382269). **Merged; integration validation pending.** Native first results retain their own scope; no current composed Root acceptance or publication claim. Exact author/Planner notices were accepted immediately after adoption; read acknowledgment is separate. Continue owned next work without waiting for integrated validation.


## 2026-10-10 — 실제 접촉 형상 검증 통과, 전역 월드 검사 준비

[#1233 네이티브 결과6096511848](https://github.com/barocss/barocss/issues/1233#issuecomment-6096511848): 정확한 소스 기준5a4d02f6 → f12c61bbbcca09cc071e7015933b15457f8ae4df, 로컬 커밋5개/신규 소유 파일50개. CAD·Physics빌드, 비공개 타입 검사, 최종 소비자 실행은 종료코드0이다. 소스·반복 소스·빌드된 원래 의존성은 동일한 결과와 원시 Float64 비트를 만들었다. 각 실행의 제어 검사37개가 통과했다.

SAT 접촉66건은 이전 면 접촉 성공57건과 첫 거부9건의 합이다. 접촉점171개를 검증했다. 이전 위키의“66 non-null”은 SAT 접촉 수이며 성공한 manifold66건을 뜻하지 않는다. ALIGNED와OFFSET의 첫 거부는 모서리A2×B0를 선택하고, YAW는B면1을 선택한다. 각 지점에서 접촉점1개를 만들었고 독립 기하 검사도 통과했다. 최대 형상 포함 오차5.143346112e-16m, 간격 정의 오차1.563579885e-20m, 독립 정밀도 차이3.062162493e-79이다.

이 결과는 고정한 제어 입력과 재구성한 미승인 저장 입력의 **접촉 형상 GO**다. 월드 실행, 적층 안정성, 접촉 힘, 공개 API나 전체 엔진 완료를 증명하지 않는다. JSON의0/−0비교와57/66집계에서 발생한 두 검사 실패도 그대로 보존했다. 접촉 알고리즘과 허용오차는 조정하지 않았다.

다음 작업은[#1234](Physics-Rigid-Feature-Contact-Reference)다. [접촉점·캐시 계약6096521939](https://github.com/barocss/barocss/issues/1234#issuecomment-6096521939)을 준비했다. 면 키 비교는 알고리즘상 재사용 조건이며 실제 특징 대응의 증명이 아니다. 모서리는 매 단계 새로 시작한다. 원래64+8+32순서와10초·2mm·유한 바닥·정착·정밀 시간 간격·실행 비용·실제Chrome검증 기준을 유지한다. #1233의 정확한 병합과 후속 소스 고정 전에는 구현하지 않는다. 이미 병합된 코드의 소비는 미실행 통합 화면을 이유로 대기하지 않는다. 현재 화면·저장·열기·복구는OPEN674에서 계속 추적한다.

## Integration #1233 adoption — 2026-10-10

Private feature geometry adopted once at `4885bd13c1117afa4cc209c164293cdd5ec1d67b`, exact `5a4d02f6` → `f12c61bb`, five commits/fifty new example paths. [Receipt](https://github.com/barocss/barocss/issues/1233#issuecomment-6096534833). Unchanged original Physics providers/1219/1226 inputs and29artifact hashes verified. Native frozen/archive geometry GO (66=57+9 SATinstances/171witnesses/37controls per graph) retains JSONsignedzero and aggregate-count first errors. No world/force/stability/publicsolver GO. **Merged; integration validation pending.** Exact author/Planner notices accepted immediately. #1234 real geometry-code dependency is available; freeze its own world/cache/key/contact/source scope and continue without integrated UI waits.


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


#1264의 다음 월드 단계는 [구체적인 단계·API·오류·자료 계약](Physics-Rigid-Coupled-Position-World)에 기록했다. 기존64회 속도 풀이를 유지하고, 새 위치 단계에서 모든36쌍을 검사한다. 기존8+32회 위치 보정을 대체한다. 구현은 실제 인터페이스 병합 후 시작한다. 현재 에이전트3개는 힌지 구현, 캡슐 구현, 캡슐 독립 수치 참조를 동시에 작성한다. 결과는 아직 미측정이다.


## Parallel rigid native results and next question — 2026-10-10

Fouravailableagents wereused: primarydelivery, separatedhingeimplementation, capsulefaceimplementation and independentoracle/static/evidenceverification. Twoisolatedbranches implemented concurrently. Planner received onlynewIssue numbers/titles.

| Issue | Actual native outcome | Exact native / next action |
| --- | --- | --- |
| [#1279](Physics-Rigid-Multi-Hinge-Reference) | CAD/Physicsbuild/types/consumer0; threegraphs accept197/198states, then trueangle.8000000413549193 vsreported.8 exceeds1e-9rad. Publicsingle-pair parity passes. Physical10sNO-GO retained. | 0de27c51574e2da6b09966c7ef0c28435d9c9592; soleadoptionpending; [#1294](Physics-Rigid-Hinge-Limit-Diagnostic) archived196/197angle/anchor diagnosis next, no worldrerun/tuning. |
| [#1280](Physics-Rigid-Capsule-CCD-Reference) | Originalcapsulesize and100m/s selectednegative-XfaceTOI/remainingtimeGO. 24oraclecontrols,10cases/58receipts pergraph;raw4664bytesexact. Initialcompilerfailurepreserved, compiler/guard-only repair beforeONE numericaltrial. | 43ea7abcb83475b3beee1ceafbb40e45c94c2551; soleadoptionpending. FullworldCCD/angular/frictionremainunmeasured. |

[Serialnativehandoff6097250045](https://github.com/barocss/barocss/issues/674#issuecomment-6097250045). At currentactual Integration8a744dadf52cd941303463df405d9da315f24c8c, neither nativeisancestor and all41/46newpaths areabsent. Sharedrender/kiosk WIP remainsuntouched. Scopednativecompletion isnotadoption/fullquality/publication. #1263 detachedpositionGO and #1264 actualinterface/fullworldgatesstayseparate; #1179/#660remainOPEN.

## Parallel continuation after exact contact adoption

Root checked all52/42/53finalowned modes/blobs and second-parent/ancestor relationships at actual Integration6825189972fc21c015fe5c1cf2ccf708e2ffbb21. Closure receipts: [#1234](https://github.com/barocss/barocss/issues/1234#issuecomment-6097320449), [#1252](https://github.com/barocss/barocss/issues/1252#issuecomment-6097321043), [#1263](https://github.com/barocss/barocss/issues/1263#issuecomment-6097321667). No new world run follows from adoption.

All four runtime slots are used: root manages source freezes/evidence/roadmap; one helper implements#1294diagnostic; a second independently implementsitsPythonreference; a third prepares the nextCCDcontract then implements#1264world. Owned file responsibilities are disjoint. Code, controls and originaldependencies are frozen before any actualtrial. [#1264start](https://github.com/barocss/barocss/issues/1264#issuecomment-6097325179). No productpush/PR/release.

## #1298 planned capsule world transaction consumer

[#1298 contract](Physics-Rigid-Capsule-Face-World-Reference) is the next CCD step after1280selectedfaceGO. It preserves original.1/.2m capsule,100m/s, finite.002mwall, onefullstep/twohalfsteps and acceptedcopy/error/time/CCD/contactfields. Exact1280adoption and source-difference/API/errorfreeze precede implementation. It is independent of contact1264 and hinge1294. General/angular/frictionCCD,10s/Viewer/cost/publicAPI remainseparate gates. No newworldresult is claimed.
## Completed detached hinge semantics and remaining World stability — 2026-10-11

The current #1179 continuation is actually terminal: PID19901/controller19890 absent, saved receipt exit0/4.388922083s/stderr0. RESULT.md records SOURCE/repeat/genuinecompiled each12 returns/two strict-cap refusals and full JSON/raw parity. Historical genuineCAP and nativeREST output were reused; only failed REST reference evaluation and missing stages ran. worldCreated/worldStepped/publicEngineQualified remain false. Original missing stderr remains missing; separate jointReport adapter diagnostic and prelaunch filename collision/native0/ref0 are preserved. No physical law/input/cap/gate changed.

#1399 is our own CPU Physics experiment. Actual drift/tilt and finite-floor failures remain NUMERICAL_NO_GO_WORLD. Known source applies64 velocity sweeps then a position-only stage with orientation/velocity/angular-velocity unchanged. Saved positive position lambda and zero final floor-contact impulse have different units; they are not equivalent forces. Angular support, discrete-gap/position support and lever-arm consistency after translation are investigation targets, not proven causes. No NVIDIA PhysX defect, physical fix or successfulWorld follows from the adapter repair.

Owner finishes native provenance/handoff, then freezes the existing two-hinge World phase/reference/error/observer/storage contract before its actual new run, retaining originalfixture/1200step gates. Do not restart the completed continuation, replay genuineREST or relax stability criteria. Full1179/660 remain OPEN.

---


## 두 힌지 쌍 월드 검증 완료 — 2026-10-11

[#1179 네이티브 결과](Physics-Hinge-World-Native-Result): SOURCE·반복 SOURCE·실제 컴파일 Physics 의존성이 각각 1,200단계/10초를 통과했다. 실제 실행 `a341f222`, 최종 증거 `f40123da0eedb19245688557f865e1beb09d47ef`다. 에이전트 3개가 raw·참조·출처를 나눠 검사했다. 두 모터는 197단계에서 0.8 rad 한계에 도달했고, 실제 자세 변화도 확인했다. 최초 오류와 원래 #1279/#1399 NO-GO는 보존했다. 공개 API는 아직 원래 HINGE2 입력을 거부한다.

[전달 자료](Physics-Hinge-World-Native-Handoff)는 정확한 기반 `a59eaf877` → 최종 네이티브 `f40123da`의 9개 커밋·신규 소유 경로 133개다. 현재 Integration `3833ded7`에는 아직 없다. 채택·현재 통합 검증·발행을 구분한다.

다음 [기록 재생 Viewer](Physics-Hinge-World-Recorded-Viewer-Preparation)는 기존 #1179에서 진행한다. 승인된 원래 기록만 표시하고 Physics 계산을 재실행하지 않는다. 첫 소비자·단위·입출력·소유 경로·실패 보존·실제 화면 기준을 계약에 적었다. 새 중복 이슈는 만들지 않았다. 전체 #1179/#660과 현재 통합 후속 #674/#1254는 OPEN이다.

### Recorded HINGE2 Viewer execution selected — 2026-10-11

#1179 continues with an independent saved-frame Viewer consumer after native numerical GO. Separate worktree at f401 protects the pending immutable native handoff. Only new viewer subdirectory files, existing public Viewer APIs and authenticated frames; no World calls. [Selected execution contract and gates](Physics-Hinge-World-Recorded-Viewer-Preparation). Actual native adoption and #674/#1254 composed validation remain pending; source/compiled screen flow is not yet measured.

## 2026-10-11 기록 재생 Viewer 검증 완료

[기존 #1179의 실제 화면 결과](Physics-Hinge-World-Recorded-Viewer-Result)가 소스와 실제 컴파일 의존성에서 모두 통과했다. 원래 물체4개·관절2개의 기록을 표시한다. 자세5개와 픽셀3개, 1,200프레임 재생, 일시 정지·한 프레임·처음, 실제 WebGL 손실·복구·명시적 초기화, 자원 해제를 확인했다. 물리 계산은 재실행하지 않았다.

실제 실행9330df8f, 최종 증거ba4f06835ffc47438378712246295f152603b4f5다. f401 이후4커밋·신규viewer경로73개이며, 기존 World9커밋·133경로는 그대로 유지한다. Integrationddbd947에는 f401 채택이 아직 없다. 공개 World의 HINGE2 거절과 전체#1179/#660 OPEN은 유지한다. 현재 통합 화면·저장·열기·복구는#674/#1254의 후속 검증이다. 새 중복 이슈는 만들지 않았다.


## 2026-10-11 #826 selected original volume-phase diagnostic

[Full selected contract](Physics-Soft-Continuum-Volume-Phase-Plan): BEFORE119→120 and independently BEFORE120→121, exactly2 detached computations, original7cd arithmetic/core/mass/pins/8×8. Before-code contract `da851def`, base clean compactnative9eac. New signed cacheDATA reuses completed1,924-frame correspondence; no fresh384rest or oldWorld replay. Three authors own input/controls, phase/projector, saved-data decoder; Root owns tape/run/freeze. Exactly16 DATArefusals +4copychecks,49,768expected events/4,965,568rawB,32MiB/120s cap. Actualsource/runtime/result pending. Original volume20.312463% and costNO_GO remain. Public1003–1006PLANNED; no material/threshold change. Latest read-only Integration44620c has no Physicsadoption receipt for this new candidate.
