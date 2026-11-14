## 목적과 상태

볼트·너트·나사 표준부품 기능의 근거를 기록하고, solidcore의 참고 가능한 기반과 자체 개발이 필요한 제품 계층을 구분한다. 외부 프로젝트는 기술 참고자료이며, solidcore를 barocss 제품의 backend/runtime dependency로 채택한다는 뜻이 아니다.

**조사 기록 및 단계별 제안이며, 구현 완료·채택 결정·일정 확정이 아니다.** 제품 코드/UI/테스트 및 개발 브랜치를 변경하지 않는다. 제품 구현은 기존 cad-studio 담당 흐름에서 별도 판단한다.

## 조사 기준

- 대상: [bherbruck/solidcore](https://github.com/bherbruck/solidcore)
- 고정 커밋: [3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a](https://github.com/bherbruck/solidcore/commit/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a), 2026-10-16 11:09:58 UTC
- README뿐 아니라 재귀 소스 트리 1,616항목(잘림 없음), 관련 구현 및 plan/modules.toml, fastener/bolt/screw/nut/cosmetic/thread/helix/assembly 코드 검색을 확인했다.
- 코드·manifest를 읽은 조사이며 이번 작업에서 solidcore를 빌드하거나 실행하지 않았다. green/partial 수치는 저장소가 보고한 이식·차등시험 상태다.

## 확인 결과

| 항목 | 고정 커밋에서 확인한 범위 | 해석상 한계 |
|---|---|---|
| 규격 볼트·너트·나사 카탈로그 / 크기·길이 선택 | 전용 카탈로그·생성기는 확인되지 않았다. bolt/screw 검색 결과는 upstream 테스트 모델 참조였다 | 검색상 미확인이며 영구적/포괄적 부재 단정이 아니다 |
| 나선 곡선 | primitive::api_curves::create_helix(&HelixParams) -> Result<BSplineCurve>. origin, height, radius_start/end, num_turns, right_handed, tolerance 입력 | 허용오차로 근사하는 B-spline 곡선. 나사산 솔리드나 표준 규격 부품 자체가 아니다 |
| 실제 나사산 솔리드 생성 | B-rep create_curve_sweep / create_pipe_sweep / linear / rotational sweep 등은 검증·복사 후 SolidError::Unported | API 이름 존재를 실행 가능한 솔리드 연산으로 간주하면 안 된다 |
| 곡면 연산 | api_surfaces의 create_extrude, create_sweep, create_ruled_surface, create_skin은 B-spline Surface를 반환하는 구현이 있다 | 일부 곡면 sweep 지원을 완성된 나사산 B-rep/닫힌 Solid 지원으로 확대하지 않는다. 같은 모듈의 B-rep 경로는 partial |
| Cosmetic thread | 전용 표현/API는 확인되지 않았다 | 렌더 표시·메타데이터로 별도 설계할 수 있는 제안이지 현재 지원 확인이 아니다 |
| 조립 배치 | Assembly / AssemblyInstance에 부품·하위 조립체, placement, scale, mirror 구조가 있다 | topology.proto_topology_p1 전체는 partial. 자동 구멍 인식, 체결, mating/constraint solver까지 확인한 것은 아니다 |

### 정확한 소스

- [crates/solidcore/src/primitive/api_curves.rs — HelixParams와 create_helix](https://github.com/bherbruck/solidcore/blob/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a/crates/solidcore/src/primitive/api_curves.rs#L255-L297)
- [crates/solidcore/src/nurbs/spiral.rs — 나선 근사 기반](https://github.com/bherbruck/solidcore/blob/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a/crates/solidcore/src/nurbs/spiral.rs)
- [crates/solidcore/src/sweep/api_brep.rs — 전체 진입점의 Unported 경계](https://github.com/bherbruck/solidcore/blob/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a/crates/solidcore/src/sweep/api_brep.rs#L43-L47)
- [동일 파일 create_curve_sweep](https://github.com/bherbruck/solidcore/blob/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a/crates/solidcore/src/sweep/api_brep.rs#L322-L364)
- [crates/solidcore/src/sweep/api_surfaces.rs — Surface 반환과 미이식 B-rep 경로 구분](https://github.com/bherbruck/solidcore/blob/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a/crates/solidcore/src/sweep/api_surfaces.rs#L1-L44)
- [crates/solidcore/src/topology/proto_topology/p1/assembly.rs — AssemblyInstance placement](https://github.com/bherbruck/solidcore/blob/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a/crates/solidcore/src/topology/proto_topology/p1/assembly.rs#L192-L270)
- [plan/modules.toml — 이식 상태와 의존성](https://github.com/bherbruck/solidcore/blob/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a/plan/modules.toml): primitive.api_curves/nlib.spiral/geom.transform은 green, sweep.api_brep/sweep.api_surfaces/topology.proto_topology_p1은 partial, primitive.primitive_creation_p1..p3는 todo
- [fixtures/topology.brep_data/upstream_files.json — bolt/screw 테스트 모델 참조](https://github.com/bherbruck/solidcore/blob/3ae8f8f56ea1753c4e3e8c2127c549caf815eb6a/fixtures/topology.brep_data/upstream_files.json)

## 단계별 표준부품 제안

아래는 논의용 분해다. 순서·채택·담당·일정은 아직 결정하지 않았다.

1. **최소 카탈로그와 단순 표현**
   - 제한된 볼트/너트/나사 종류부터 명칭, 규격 출처, 단위, 공칭 지름, pitch, hand, head/drive 정보를 명시한다.
   - 단순 원통/육각형/구멍 표현과 cosmetic 표시를 실제 나사산 geometry와 구별한다. 단순 표시만으로 체결 적합성을 보증하지 않는다.
2. **검증된 크기·길이 데이터 + 파라미터 생성기**
   - 지원 size/length 조합, 머리 높이·대변 폭·나사부 길이 등의 표와 출처/버전을 관리한다.
   - 데이터와 생성 API를 분리하고 유효 조합, 단위 변환, 범위·비유한 입력 거부, 재생성 결정성을 검증한다. 크기 숫자만 바꿔 임의로 규격을 추정하지 않는다.
3. **명시적 조립 배치**
   - 축 방향, 기준점, 머리/너트 착좌면, 부품 instance를 정의하고 명시적 placement부터 다룬다.
   - clearance hole + nut와 tapped hole 직접체결을 구분한다. 자동 mating/구속·구멍 인식은 별도 계약이다.
4. **후속 실제 나사산 및 호환성 검사**
   - helix + thread profile + sweep + 필요한 Boolean/위상 검증 의존성을 먼저 충족한다.
   - nominal diameter, thread form, pitch, hand, internal/external tolerance 조합, engagement 및 blind-hole 바닥 여유를 확인한다.
   - 오른나사/왼나사, 내부/외부 나사, 짧은/긴 길이, 시작·끝 처리, 경계 입력, 간섭·폐합·manifold·허용오차를 별도 시험한다.
   - 치수·형상 호환성 검사를 강도/preload/풀림 방지/제조 적합성 인증으로 확대하지 않는다.

## 검증 계획과 의존성 경계

- 구현 검토 시 위 커밋을 고정 기준으로 삼고 새 upstream 커밋의 해당 경로/manifest 차이를 다시 확인한다.
- Surface 생성 성공, B-rep 생성 성공, 닫힌 Solid 유효성, 규격 데이터 일치, 조립 placement, 실제 thread 호환성을 각각 독립된 증거로 남긴다.
- API 이름이나 green unit 하나를 전체 fastener workflow 완료로 간주하지 않는다.
- solidcore 조사 결과는 barocss의 현재 지원 상태를 증명하지 않는다. barocss 기능 지원은 해당 제품 소스와 테스트로 별도 확인해야 한다.

## 관련 개념 이미지와 문서

- [#2092 볼트·너트·나사, cosmetic/실제 helical geometry 설명](https://github.com/barocss/barocss/issues/2092)
- [#2093 통과구멍+너트 vs 탭구멍 직접체결](https://github.com/barocss/barocss/issues/2093)
- 두 갤러리는 일반 CAD 개념/목표 설명이며 런타임 캡처·정밀 치합/규격/강도 검증 증거가 아니다.
- 원 조사·논의: [barocss/barocss#2094](https://github.com/barocss/barocss/issues/2094).
