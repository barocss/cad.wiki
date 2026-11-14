# #1489: Root의 선택 계약 — 실행 전 준비

상태: 계약 준비. 구현·빌드·새 수치·브라우저 실행은 0회다. 실제 f401 채택, 독립 ID/순서 모델 GO, 전체 실행 전 소스·산출물 고정은 아직 필요하다. 이 문서만으로 실행을 시작하지 않는다.

## 선택한 범위

공개 createPhysicsWorld(config)와 기존 상태·질의·dispose API를 유지한다. 새 관찰자·복구 setter·진단 getter는 만들지 않는다. 새 4구체/2힌지 분기는 원래 물리 값만 받는다. 기존 2구체/1관절, 고정/정적/운동학 경로는 그대로 유지한다.

구성은 ID 문자열로 선택하지 않는다. 기존 ID 문법·고유성·참조 검사를 사용한다. Z0/Z1의 기하 역할을 정해 내부 순서를 고정하고, 전역 입력 인덱스와 관절 입력 인덱스를 별도로 보존한다. 공개 몸체·관절 배열은 호출자의 순서다. 기하 역할 순서로 만든 원시 비교 자료는 검증 자료이며 공개 상태를 다시 정렬한 결과가 아니다.

파서 상한32몸체/8관절을 새 지원 범위로 표시하지 않는다. 임의 좌표·질량·재질·축·연결된 관절망·접촉 혼합·CCD는 이 범위에 없다. 이름 변경1개와 순서 변경1개의 모델·매핑 결과는 아직 미측정이다.

## 단계와 새 오류

선택 순서는 motor1회 → free integration1회 → contacts8회 → component별 projection1회 → report1회 → 결과/상한 검사 → atomic commit이다. 빈 명령만 새 분기에서 계산한다. 같은 step에서 두 번째 motor/free를 적용하지 않는다.

원래 private stages.ts는 cross-pair 접촉 hit가 하나라도 있으면 거절한다. 새 분기에서도 이 결과 영역을 유지한다. 접촉을 풀어서 승인하는 구현은 새 모델 GO가 필요하다.

- 새 접촉 거절: PhysicsError / NUMERIC_LIMIT / `disjoint hinge contact profile is unsupported`.
- 새 비어 있지 않은 명령 거절: PhysicsError / INVALID_COMMAND / `disjoint hinge profile supports empty commands only`.
- 먼저 원래 parseCommands를 실행한다. 그 다음 두 component에서 원래 axis-only 검사를 한다. force/linear impulse/off-axis의 기존 오류가 우선한다. 기존 파싱·축 검사를 통과한 비어 있지 않은 명령은 새 메시지로 거절한다. 기존 단일 쌍의 명령 범위는 좁히지 않는다.
- 기존 DISPOSED, INVALID_STEP, 질의 오류와 실제 알려진 수치 오류의 코드·메시지·identity를 유지한다. 알 수 없는 thrown value는 같은 value로 전파한다. 임의 payload를 읽어서 PhysicsError로 바꾸지 않는다.

새 분기의 모든 실패는 승인된 몸체·관절 메모리·cursor/time·contacts/events·통계·cache·sleep을 유지해야 한다. 현재 승인 궤적의 cache는 비어 있다. 빈 cache의 유지가 비어 있지 않은 cache의 rollback을 검증한 것은 아니다.

## 생성자 오류 순서

기존 world field/mode/dt/gravity/body 검사와 호출자 순서의 body 파싱, dynamic 필요·body ID 중복 검사를 유지한다. 기존 지원 분기는 원래 parser와 계산 경로로 보낸다.

새 4동적 구체/2힌지 후보의 dense array, joint kind/field/ID/reference, 일반 anchor/axis/limit/motor 검사는 관절 입력 순서로 고정한다. 이후 disjointness·전 몸체 coverage·기하 역할·원래 물리 값·새 모드 제외 조건을 검사한다. 지원되지 않은 구조나 물리 값은 기존 dynamic-pair restriction 메시지로 거절한다. 새 후보의 malformed nested 입력 오류 순서는 별도 negative table에 고정한다.

기존 공개4/2 입력은 첫 dynamic-pair 제한에서 anchor/motor 검사 전에 거절됐다. 새 4/2 후보의 더 뒤쪽 오류를 ‘기존과 같은 오류’라고 주장하지 않는다. 기존 2/1 입력의 검증·오류 우선순위는 그대로 유지한다. 무효 sparse/accessor 입력을 지원 구성으로 고치지 않는다.

## 구현 경계와 검증 경계

패키지는 examples의 private factory·실험 파일을 import하지 않는다. 이미 검증한 수학은 소유 Physics의 작은 계산 모듈로 옮기며 원래 소스 해시와 새 DTO/인덱스 차이를 기록한다. 입력/구성 매핑, 계산 단계, 복사/보고, 검증 하네스를 분리한다. 원래 파일을 통째로 world.ts에 넣지 않는다.

새 분기에서는 원래 cap.01와 빈 명령만으로 실제 public strict-cap failure를 만들 입력이 아직 없다. cap을 바꾸거나 hidden state를 주입해 public cap 검증으로 표시하지 않는다. 직접 계산 guard 검사는 내부 단위 검증으로 기록하고, 기존 centred public cap/refusal 사례와 구분한다. 오류 observer나 store setter를 공개하지 않는다.

저장된 native 원본은 참조 권위다. 이름/순서를 바꾼 저장 비교와 새 공개 실행을 구분한다. 새 public source·repeat·genuine compiled1200 흐름은 아직 실행하지 않았다. 단계·state mapping·실제 numeric/raw 결과를 확인해야 한다. 재사용 가능한 이전 기록을 다시 계산해 새 실행으로 표시하지 않는다.

## 횟수·자료 한도·추가 선택

이 선택은 아래 참조/호환성 초안보다 우선한다. 모든 수는 계획 상한이며 실제 결과가 아니다.

- 공개 main: 원래 순서의 HINGE2 1,200단계 × SOURCE·반복 SOURCE·실제 compiled = 3,600단계.
- 이름/순서 변형: 각 graph에서 새 World를 만들고 빈 첫 단계만 1회씩. 총6단계·6World다. 변형의 전체1,200단계는 미측정으로 남긴다.
- 원래 입력·BEFORE 상태·AFTER 상태·raw·전체 certificate가 실제 새 공개 결과와 일치할 때만 저장된 참조를 재사용한다. main의 새 cold IPC 재계산은 하지 않는다. 실제 입력이 은행과 다르면 즉시 실패로 보존하고 참조를 예측 상태로 채우지 않는다.
- 저장 입력 FIRST/LIMIT/FINAL × RENAME/PERMUTE의6개는 내부 POSTCONTACT 단계 검증이다. FIRST의 원래 비대칭 angular command 기록은 내부 단계 입력의 출처이며, 새 공개 명령으로 호출하지 않는다. 내부 candidate 단계는 SOURCE·compiled에서 각각6회, 총12회다. 두 pair 하위 호출은 별도로 센다.
- 독립 cold reference 요청은6 positive+2 schema guard =8개를 한 번 실행한다. 참조 expected 값은 저장된 입력에서 계산한다. SOURCE·compiled의 입력이 byte-exact일 때만 같은 참조 결과를 두 비교에 사용한다. 두 음성 요청은 wrapper 입력 거절이며 물리 계산이 아니다.
- 기존 비교와 새 명령·복사·질의·dispose 제어는 SOURCE·compiled에서만 실행한다. 반복 SOURCE는 main과 두 변형 첫 단계만 반복한다. 기존 probe 전체는 다시 실행하지 않는다.
- 호환성 표의 기본 상한을 합치면 constructor39회, World step attempt4,182회다. 아래 생성자 음성4개를 두 graph에 추가하므로 최종 constructor attempt는47회다. 질의18회, 명시적 dispose 제어4회, 내부 cap guard12회다. legacy24개 World와 main/변형9개 World의 종료 cleanup33회는 별도로 센다. 정상 완료시 dispose 호출 합계는37회다. 조기 실패의 cleanup은 실제 생성·종료 횟수로 기록한다. getter·refusal·accepted·old/new factory·하위 계산 횟수는 따로 기록한다. 예상 개수를 실제 개수로 채우지 않는다.
- 추가 생성자4개: hinge0 axis[0,1,0]는 지원되지 않은 물리 값; hinge0 limits[-.7,.8]도 지원되지 않은 값이다. 두 경우 INVALID_CONFIG / `dynamic pair supports one joint between two dynamic spheres`로 거절한다. anchorALocalM[.09,0,0]은 INVALID_CONFIG / `initial joint anchors must coincide`; sparse anchorALocalM Array(3)는 INVALID_CONFIG / `anchorALocalM must be a dense 3-vector`다. 각 입력은 한 변경만 적용한다. 두 overlap 경우와 중복하지 않는다.
- 새 분기의 runtime MAX_STEPS3600과 우선순위는 원래대로 유지한다. 실제 품질 검증은1,200단계까지다. step1201이 거절된다고 주장하거나3600단계 실행을 새로 추가하지 않는다. source 상한과 측정 기간을 구분한다.
- queries/copy는 S1에서 먼저 실행한다. 마지막 empty recovery가 S2를 만들고, 그 다음 dispose를 실행한다. 이후 오류는 S1에 대한 질의로 기록하지 않는다.
- shared-A 구조 음성은 초기 anchor coincidence를 유지한 뒤 기존 restriction 메시지로 거절한다. 새 disjointness 오류 문자열은 추가하지 않는다.
- 새 자료 한도: main128MiB ×3, fixed/control32MiB, 별도 emergency8MiB = 총424MiB. 이전 부모 archive를 새 결과처럼 복제하지 않는다. 압축률을 가정하지 않는다. 실제 byte 크기·원래 파일 hash·스트림 EOF/alias를 기록하고 결과 후 한도를 올리지 않는다.

실제 whole source/provider/emitted/code/API hash와 새로운 계산 모듈 경계·오류 registry는 f401 채택 뒤 코드를 쓰기 전에 고정해야 한다. 지금의10개 source pointer hash는 설계 출처일 뿐 실행 전 전체 closure가 아니다. 본문·초안의 미측정 제안을 실행된 native proof로 표시하지 않는다.

## 참조 문서

[ABI](Physics-Public-Disjoint-Hinge-ABI-Preparation), [저장 입력·독립 참조](Physics-Public-Disjoint-Hinge-Reference-Preparation), [호환성·거절·복사·질의](Physics-Public-Disjoint-Hinge-Compatibility-Preparation), [CPU 이슈#1489](https://github.com/barocss/barocss/issues/1489), [실시간 Viewer 이슈#1490](https://github.com/barocss/barocss/issues/1490).

## 설계 출처 — 전체 실행 freeze가 아님

```json
{
  "kind": "design-source-pointers-only-not-execution-freeze",
  "nativeCommit": "f40123da0eedb19245688557f865e1beb09d47ef",
  "integrationObserved": "38e3dc1dfda2f034a1a8fcc69275a2ced70db6aa",
  "publicPhysicsDiff": "",
  "pins": [
    {
      "path": "packages/barocss-physics/src/joints.ts",
      "bytes": 7222,
      "sha256": "733db740db6cdfb079faab141ac876909cf57bdb372c8c018b6336d07b48528c"
    },
    {
      "path": "packages/barocss-physics/src/dynamic-hinge-joint.ts",
      "bytes": 4826,
      "sha256": "f41e935efcc92d931277c3d7ccc42921cc98049f2febcf5eee26cc7ba82aa171"
    },
    {
      "path": "packages/barocss-physics/src/world.ts",
      "bytes": 19416,
      "sha256": "f34f79ee743dff7302b5c87c56407767b7dabb61c2715c90a60826c07637dc69"
    },
    {
      "path": "packages/barocss-physics/src/types.ts",
      "bytes": 5118,
      "sha256": "e8befc80c94e1b109f5024581f056639acff2c19ed445f2875e20eaf2d3bf240"
    },
    {
      "path": "packages/barocss-physics/src/limits.ts",
      "bytes": 417,
      "sha256": "748bad886bb7acf5fedc21b8251243b018858b7e5de2478c99fb86a9276c54c3"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/profile.ts",
      "bytes": 9083,
      "sha256": "0e57c3f1c7c923c08af18a11be9769e3a6cb28f1b6fffa5e68e68ecc74766ebc"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/stages.ts",
      "bytes": 7851,
      "sha256": "88a0e41466bb3cd7c675b9644bec2c1d9755f20316c57a83615578a5709eba70"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/postcontact-pair.ts",
      "bytes": 4273,
      "sha256": "0c127a3fff5f0d0900681e50814706d6ab5a9fe48b3f30d9666c64cd9006929e"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/fixture.mjs",
      "bytes": 1536,
      "sha256": "039c4e58ce0558d881750f7d4356b85ab2322dad8c3cfd4a145bd17167b5cfde"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/errors.ts",
      "bytes": 2526,
      "sha256": "bf952c0164bb5fd26057fad8f72032bb78c0089ccd580cca40bdfd238dfe6bb0"
    }
  ],
  "newBuilds": 0,
  "newNumericCalls": 0,
  "newBrowserFlows": 0
}
```

## 저장 입력 인증과 참조 경계의 선택

[실제3개 저장 입력 인증](Physics-Public-Disjoint-Hinge-Saved-Input-Authentication)과 [선택 참조 경계](Physics-Public-Disjoint-Hinge-Saved-Reference-Contract)를 추가했다. 원래 FIRST의 비대칭 명령 결과, LIMIT196→197, FINAL1199→1200의 BEFORE/POSTCONTACT/AFTER·raw·full parent 증거 위치를 인증했다. 인증은 DATA-only이며 새 물리 결과가 아니다. 새 candidate는 POSTCONTACT projection/report만 처리한다. 독립 참조는 원래 whole 입력으로 derive80/120을 먼저 완료한 뒤 새 actual을 비교한다. derive의 비어 있는 pairReplies를 추가 solve로 채우지 않고 원래 reply를 historical proof로 구분한다. 새 numeric 메시지5개와 parsed pair/internal 모듈 경계도 선택했다. 제품 구현·새 build/numeric/browser는0회다. 정확한 f401 채택과 새 작성 소스/산출물 검증은 남아 있다.
