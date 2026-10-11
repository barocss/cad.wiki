## 2026-10-11: 새 HINGE2 World 작성·자체 빌드 완료; 초기 참조 오류 복구

실제 반영 기준 `a59eaf87`의 새 Physics 작업 공간에서 구현을 작성했다. 코드 전 계약 `2ef344eb`, 구현 `9f7d32c3`, 전체507개 소스 고정 SHA `906a68f937b454f1c3f1a1ff5e91fc54b032e377527b2c8d5e94973b0945d986`다. 단계/진단, World/store/query/controls, 독립 참조를3에이전트가 분리했다. Physics/CAD/Viewer package와 shared/root/lock은 수정하지 않았다.

자체 CAD build0/3.843180458s, Physics tsc0/3.874825625s, index bundle0/.492494125s, private types0/1.370448250s, 구문16개 모두0이다. 실제554개 산출물 ledger SHA `00d78b5e5cf8d60ae77efb69eb520e9578b436009cd5f3815f3a894a83e9cad7`는 실제 build/types 소스 `9f7d32c3`와 보고 커밋 `039f4852`를 구분한다.

첫 실행은 초기 참조 입력에서 멈췄다. Consumer exit1/1.059732250s, World step0/projection0, 실제 초기 요청1개가 REFERENCE_INPUT을 반환했다. 통과한 public 생성자1/private 거절17개, W0 생성/입력 복사/초기 상태를 보존했다. 원래 raw/stdout/stderr/종료/primary 오류와 이후SIGTERM은 archive `238c45b6`,13자료/295073B, manifest SHA `8a1c5f7fd1b3e16fd311c456a87f5fcc9300fb447a515c75f2c76a1df721420f`에 있다. **물리 World NO-GO가 아닌 참조 admission 오류다.**

원인은 inherited exact-radius admission 호출에 Decimal context가 없던 것이다. 기존 부모는80/120 context 안에서 같은 검사를 실행한다. 한 callsite만 localcontext120으로 감쌌다(`04ffb17a`). 부모 검사·상수·입력·법칙·cap·gate는 유지했다. 새508개 소스 고정 SHA `e55ffb84c930ebccbf49e433be0a356f02d89f899e83ad4fc994a3790d1f6e5f`, 기존554emits는 일치했다. 저장된 실패 초기 입력 한 건만 독립 평가해 exit0/.080301167s/RETURN/violations[]를 확인했다(`855688b5`). 새 native step/projection은0이다.

다음은 아직 실행하지 않은 단계의 SOURCE 이어가기다. 기존20개 native 기록/raw와 완료된 초기 참조를 인증해 재사용한다. 기존18개 admission/copy 검증을 반복하지 않는다. 실제 런타임을 만들 W0 생성1회는 필요한 복구 호출이며 논리 사례 수와 실제 추가 호출 수를 나눠 기록한다. Setter/restore를 추가하지 않는다. 새로운 전체 source/emitted 고정 후 미실행 controls·1,200단계·repeat/actualcompiled를 진행한다. **새 World/Viewer/공개 엔진 GO는 아직 없다.** #1179/#660 OPEN, 현재 integration 화면/파일/복구는 별도674/1254다.

[작성 고정](https://github.com/barocss/barocss/issues/1179#issuecomment-6105687394), [실제 build/emitted](https://github.com/barocss/barocss/issues/1179#issuecomment-6105717949), [첫 실패와 수정 계약](https://github.com/barocss/barocss/issues/1179#issuecomment-6105770710).
