# #1489: 저장 입력과 독립 참조의 선택 경계

상태: 실행 전 준비. 제품 구현·새 build·World·projection·reference·browser 호출은 0회다. #1489의 정확한 f401 채택 조건은 유지한다. 이 부록은 이전 참조 초안의 POSTCONTACT/전체 단계 구분을 구체화한다. [Root 선택 계약](Physics-Public-Disjoint-Hinge-Selected-Preparation)의 물리 값·오류·수치 기준·횟수·424MiB 한도는 유지한다.

## 확인한 실제 인터페이스

f401의 world_schema.py는 원래 고정 ID와 배열 순서를 검사한다. 원래 op는 initial과 world-step뿐이다. 이름 변경이나 순서 변경을 그대로 보내면 REFERENCE_INPUT이다. POSTCONTACT 몸체를 sourceState에 넣어 world-step으로 보내는 방식은 motor/FREE를 다시 계산하므로 사용하지 않는다.

원래 world_derivation.derive(request, source, pair_inputs, precision)는 원래 입력으로 예상 단계를 계산한다. 새 candidate 출력은 예상값의 입력이 아니다. 실제 world_schema, world_derivation, world_observation, 부모 motor/velocity Python의 전체 closure는 다음 실행 전에 고정해야 한다. 현재 소스 확인은 새 실행의 전체 freeze나 build 영수증이 아니다.

새 독립 adapter는 원래 저장 은행과 새 외부 입력을 연결한다. 기존 original wrapper에 새 op나 새 이름을 직접 전달하지 않는다. 제품 패키지는 예제 factory나 ID 변환 adapter를 import하지 않는다.

## 고정된 외부 요청: 11키

```text
{version, op, snapshot, variant, config, sourceState, sourceRawHex,
 postContactBodies, postContactRawHex, actual, negativeZeroPaths}
```

version=1, op=saved-postcontact. snapshot은 FIRST/LIMIT/FINAL 중 하나다. variant는 RENAME/PERMUTE 중 하나다. 두 선택자는 인증된 고정 은행을 찾는다. 임의 파일 경로·새 상태·물리 값·관찰자·복구 setter는 받지 않는다.

- config는 원래 fixedStepSeconds/gravityMps2/bodies/joints의 4키다. ID와 배열 순서만 선택한 변형을 적용한다.
- sourceState는 기존 공개 상태 8키다. step/time과 prior joint report memory는 원래 BEFORE다. LIMIT는196, FINAL은1199다. AFTER197/1200을 source로 쓰지 않는다.
- postContactBodies는 공개 PhysicsBodyState의 8키, 몸체4개다: id/kind/shape/positionM/velocityMps/orientation/angularVelocityRadps/inertiaKgM2. 원래 internal Body의 mass/inverseMass 등은 인증된 config와 입력에서 복원한다. 새 actual에서 얻지 않는다.
- sourceRawHex와 postContactRawHex는 각각 little-endian binary64 416B의 소문자 hex832자다. 각 몸체 p3/v3/qXYZW4/omega3의104B다. 호출자 배열 순서에 대응해야 한다.
- negativeZeroPaths는 config/sourceState/postContactBodies/actual의 4키다. 각 값은 중복 없는 상대 RFC6901 pointer 배열이다. input 3개 root의 부호를 먼저 복원한다. actual root는 독립 예상값과 은행 대응이 완료된 뒤에만 읽고 복원한다. 부호를 없애거나 기존 pointer를 순서 변경 후 그대로 쓰지 않는다.

원래 은행의 signed-zero·raw·offset·hash와 변형의 pointer/104B 순열을 별도 receipt로 남긴다. 원래 bytes를 JSON 숫자로 재생성해 raw 권위로 삼지 않는다. RENAME은 raw 불변이다. PERMUTE는104B 덩어리[3,0,1,2]이고 역정규화는[1,2,3,0]이다. 관절은[1,0]이다. 공개 출력 배열과 내부 Z0→Z1 역할 순서는 구분한다.

## 예상값 계산과 실제 비교 순서

1. 고정 은행 manifest와 선택 record/request/reply/raw locators를 인증한다. 원래 full certificate를 보존한다. 완료한43파일/7201프레임 전체 감사를 새 실행으로 반복하지 않는다.
2. 외부 input 3개 root를 복원한다. caller ID/order, directed endpoints, config 물리 값, source report memory와 POSTCONTACT 값/raw를 원래 입력에 대응시킨다. candidate grouping이나 움직인 AFTER 좌표로 역할을 정하지 않는다.
3. 인증된 원래 whole world-step request를 원래 schema에 통과시킨다. 원래 repaired120-digit admission context를 유지한다. 새 actual은 아직 읽지 않는다. 원래 request의 AFTER는 파서/후속 대응 자료이며 예상값 seed가 아니다.
4. 원래 independent derive를80/120 precision에서 각각 실행한다. 원래 source/command/prior memory에서 angular/motor/FREE/contact/projection/report를 독립 계산한다. saved motor j는 독립 결과와 비교하는 자료다. expected j로 복사하지 않는다. 부모 수학·행렬·scale·상한·수치 gate를 바꾸지 않는다.
5. 두 precision, 독립 POSTCONTACT와 외부 POSTCONTACT, 원래 full expected/certificate 대응을 먼저 확인한다. 불일치나 unresolved는 보존하고 멈춘다. 원래 AFTER를 가져와 차이를 채우지 않는다.
6. 이 단계 뒤에만 새 SOURCE actual의 shape/raw/부호/IDs/order를 읽고 비교한다. 실제 compiled는 같은 인증 input의 완료된 expected를 DATA 비교로 재사용한다. 추가 IPC는0이다. SOURCE와 compiled의 실제 비교 영수증은 별도다.

REFERENCE가 원래 전단계를 독립 계산하는 것과 candidate가 전단계를 다시 실행하는 것은 다르다. 새 candidate INTERNAL phase는 저장 POSTCONTACT에서 두 쌍의 projection/report만 각1회 수행한다. motor/angular/FREE/contact 또는 World step은 호출하지 않는다. FIRST의 과거 angularImpulse는 원래 reference 입력 출처이며 새 공개 명령이 아니다.

## 실제 phase 비교 DTO: 6키

```text
{projectedBodies, projectedRawHex, jointReports, bodyCorrections, reportCaps, calls}
```

projectedBodies는 공개 body8키4개, projectedRawHex는 caller order416B다. jointReports는 기존 report8키2개이며 caller joint order다. bodyCorrections는 canonical component order의2배열, 각각 directed A/B2개다. 각 correction은 bodyId/linearImpulseNs/angularImpulseNms다. reportCaps는 canonical component order2개이며 angularReactionNormNms/maxReactionNms/exceedsCap의3키다. calls는 projectionCalls/reportCalls의2키이고 정상 완료시 각각2다. 이 DTO는 qualification 내부 자료이며 공개 PhysicsState/World API에 추가하지 않는다.

actual에는 새 native projection certificate가 없다. 새 native certificate 검사나 private observer를 실행했다고 주장하지 않는다. mapped actual raw·reports·corrections·cap이 원래 bank와 bit-exact일 때 원래 full certificate를 같은 입력/출력에 연결한다. independent numerical gate 통과와 exact-bit 대응은 별도 결과다. 어느 대응이 실패하면 원래 certificate 재사용은 실패다. 새 예상값이나 tolerance로 대체하지 않는다.

새 wrapper의 outer8키는 ok/resolved/executionFailure/referenceStatus/metrics/reference/violations/error다. reference payload는 derived80/derived120/pairModels80/pairModels120/historicalPairReplies/bank의6키로 선택한다. derived와 pairModels는 원래 derive의 실제 반환 값을 그대로 보존한다. Decimal은 kind=decimal/text의2키, Fraction은 kind=fraction/numerator/denominator의3키로 exact 문자열을 저장한다. 부동 소수점으로 줄여80/120 proof를 잃지 않는다. bank는 원본 manifest와 선택 record/request/reply/raw locator 및 대응 결과다.

실제 derive는 pairReplies를[null,null]로 남긴다. historicalPairReplies에는 인증된 원래9키 부모 reply2개와 전체 certificate/transcendentals/zeroAuthority를 둔다. 이는 과거 대응 증거이며 새 부모 reply나 새 actual certificate 검사가 아니다. world_observation.observe_parent/P.evaluate_physical을 추가 호출해 reply를 채우지 않는다. 그렇게 하면 계획에 없는 독립 solve가 늘어난다. cold positive6요청은 derive12회, 두 pair의 independent at_precision24회이며8IPC와 별도다. guards2개는 부모 계산0이다.

original schema/precision 결과와 새 phase mapping/caller-order/raw/report 비교는 별도 항목으로 남긴다. 기존 World 전체 call counts를 새 phase의2/2 call counts로 거짓 변환하지 않는다. 새 phase 비교가 원래 World 전체 actual 비교를 통과했다고 표시하지 않는다.

두 schema 음성은 duplicate RENAME source body ID, PERMUTE sourceState 재정렬+원래 raw 유지다. 둘 다 REFERENCE_INPUT / hinge world reference input is invalid이며 부모 계산 전에 거절한다. 실제 IPC/EOF/유효하지 않은 reply/저장 실패는 실행 실패다. resolved 수치 불일치는 물리 비교 실패다. 알 수 없는 candidate thrown value를 wire에 직렬화하지 않는다. 원래 in-memory identity/cleanup ledger로 보존한다.

## 실행 수와 남은 조건

선택은6개 저장 입력, SOURCE/compiled 내부 phase12회, 정상 pair projection/report 각24회, cold reference positive6+schema guard2=8요청 한 번이다. independent80/120 하위 계산과 새 candidate 계산 횟수는 따로 기록한다. compiled 추가 IPC는0이다. 실제 첫 실패에서 멈춘 prefix를 그대로 남긴다. 계획 상한을 실제 수로 채우지 않는다.

원래 public main1200×3graph, 두 변형의 빈 첫 단계×3graph, compatibility/negative/copy/query/dispose 계약은 유지한다. 이 준비가 공개 main의 실행·변형1200·비어 있지 않은 명령·새 native certificate·전체 엔진 GO를 입증하지 않는다.

다음 코드 전에 새 bank reader, independent external adapter와 actual DATA comparator의 파일/오류/전체 source·provider·emitted closure를 고정한다. exact f401 채택과 모델/API 소유 조건도 확인한다. 현재 #1489/#1490은 PLANNED다.

## 이동할 계산 오류와 내부 모듈

원래 공개 PhysicsError class, DISPOSED→dt→상한→parse→두 axis 검사 순서를 유지한다. validateResult의 원래 body/contact 오류는 새 generic 오류로 덮지 않는다. 모든 검사 후 관절 입력 순서의 strict cap과 atomic commit을 유지한다. private profile/carrier bridge와 observer whitelist는 공개 World로 옮기지 않는다. emerged unknown value는 그대로 전파한다.

이동한 계산 guard의 새 numeric registry만 다음과 같이 선택한다. class는 기존 PhysicsError, code는 NUMERIC_LIMIT이다. 실제 source 이동과 exact 조건/우선순위 대응은 다음 before-code transfer ledger에서 확인한다. 원래 private 오류를 immutable 증거에서 고치지 않는다.

| 원래 private guard | 선택한 공개 계산 message |
| --- | --- |
| private hinge velocity archived pose is invalid | hinge pose state is invalid |
| private hinge velocity result is invalid | hinge projection result is invalid |
| private hinge velocity linear data is invalid | hinge velocity problem is invalid |
| private hinge velocity system is singular or unsafe | hinge velocity system is singular or unsafe |
| private hinge velocity certificate is invalid | hinge velocity certificate is invalid |

새 registry는 옮긴 해당 numeric guard에서 직접 사용한다. 전체 계산에 generic catch나 임의 문자열 변환을 추가하지 않는다. private constructor/dt/carrier admission은 이동하지 않는다. 원래 public parser가 먼저 처리한다. body별 validateResult, unsafe contact result, unsafe joint reaction, joint별 cap literals와 앞서 선택한 crosscontact/emptycommands2개는 별도다. 모델·pivot·condition·residual·certificate threshold는 그대로다.

내부 모듈은 component admission/map, parsed pair DTO, pose, rows/measurement, dimensionless solve/certificate, projection compose, report, disjoint phase dispatcher로 나눈다. 이름은 실제 코드 전 파일 소유 목록에서 고정한다. DTO는 directed A/B의 local0/1, global bodyIndices, caller jointInputIndex, immutable rest midpoint originM을 구분한다. POSTCONTACT midpoint를 origin으로 쓰지 않는다. 새 branch만 이 경로를 쓰고 기존2/1 계산을 바꾸지 않는다. 패키지 export/API/PhysicsState에 관찰자나 solver proof를 추가하지 않는다.

[실제 저장 입력 인증](Physics-Public-Disjoint-Hinge-Saved-Input-Authentication), [CPU 이슈#1489](https://github.com/barocss/barocss/issues/1489), [실시간 Viewer 계획#1490](Physics-Public-Disjoint-Hinge-Viewer-Plan).

## 새 phase 판정 계약 선택 — 2026-10-11

[저장 phase 판정 계약](Physics-Public-Disjoint-Hinge-Saved-Phase-Qualification-Contract)을 선택했다. 정확한 metrics8키/checks21개, 원래 pair8개 SI 오차1e-12와 frame 오차의 별도 유지, 이미 반환된 expected model의 물리 gate 추출, actual correction/B cap 재계산, exact historical certificate 대응, null/실패 분류를 고정했다. 전체 World qualifier를 완화하지 않는다. 추가 solve 없이 반환 자료를 사용하며 actual은 독립 예상값·은행 대응 후 읽는다. 새 actual certificate/work를 주장하지 않는다.

이 완료는 실행 전 계약 준비다. exact f401 채택과 새 adapter/product/provider/emitted 전체 고정이 남는다. #1489/#1490은 PLANNED이며 새로운 모델·빌드·화면 결과는 없다.
