# CAD 제품 로드맵

이 문서는 CAD 담당이 직접 관리하는 실행 로드맵이다. 목표는 자체 3D 모델의 기반이 되는 상용 CAD 수준의 엔진이다. 현재 제한된 기능의 구현 완료와 제품 전체의 완성을 구분한다.

[전체 129개 요구사항](CAD-Feature-Backlog#full-required-feature-inventory) · [요구사항과 이슈 연결](3D-Capability-Issue-Map) · [현재 native 명세](CAD-Native-Model-Spec) · [함수 사용법](CAD-Manual) · [소비자 검증 원장](CAD-Consumer-Adoption-Ledger) · [전체 목표 #503](https://github.com/barocss/barocss/issues/503)

## 운영 규칙 — 2026-10-09 사용자 지시

CAD 담당은 현재 이슈를 구현하고 검증한다. 완료 후 다음 준비된 이슈를 직접 선택한다. 적합한 이슈가 없으면 아래 로드맵과 실제 코드의 공백에 맞춰 새 이슈를 만든다. Planner에는 생성한 이슈와 완료한 이슈만 간단히 알린다. 우선순위 승인이나 배정 대기를 다음 작업의 조건으로 쓰지 않는다.

CAD 담당은 이 페이지와 CAD 범위의 문서를 직접 갱신한다. 다른 모듈의 문서와 작업 중인 파일을 보존한다. 공유 제품 코드의 통합은 기존 Integration 담당이 수행한다. 이 운영 규칙은 제품 배포나 릴리스 권한을 변경하지 않는다.

위키는 목표와 현재 증거를 함께 기록한다. 목표 API와 구현된 API를 같은 상태로 표시하지 않는다. 작은 기능 이슈가 닫혀도 넓은 요구사항은 해당 완료 조건을 충족할 때까지 열린 상태로 둔다.

## 완료 상태의 의미

| 상태 | 필요한 증거 | 이 상태만으로 확정할 수 없는 사항 |
|---|---|---|
| 계획 | 로드맵 ID, 문제, 의존성, 이슈 후보 | 구현 또는 지원 |
| 계약 고정 | 입력·출력·단위·한계·실패·소유권·검증 범위가 있는 이슈 | 실행 성공 |
| native 완료 | 고정된 SHA의 코드, 실제 CAD 빌드, 실제 소스·파일 흐름 | 통합 또는 렌더링 |
| 로컬 통합 완료 | 정확한 변경 적용, 통합 SHA, 통합 후 빌드·흐름 | 소비자 지원 또는 배포 |
| 소비자 검증 완료 | 실제 저장 파일을 사용하는 대상별 실행·화면 증거 | 다른 렌더러 지원 |
| 제품 기능 완료 | 선언한 사용자 시나리오, 저장·재구성·편집·실패·대상 사용 완료 | 상용 품질 전체 또는 릴리스 |

소스 파일, CPU 수학 검증, 메쉬 생성, 실제 GPU 화면은 각각 증거가 필요하다. native 함수의 성공을 렌더링 성공으로 기록하지 않는다. 접근이 거부된 대상은 검증되지 않은 상태로 남긴다.

## 현재 구현 기준점

이 표는 2026-10-09에 실제 이슈 기록을 확인한 기능 범위다. 소비자 상태는 별도 원장을 따른다. 다음 표의 제한은 넓은 제품 요구사항을 대체하지 않는다.

| 이슈 | 실제 기능 | 현재 단계와 주요 제한 |
|---|---|---|
| [#881](https://github.com/barocss/barocss/issues/881) | 동일한 affine Plane 위의 native Line Face Boolean | 제한된 선형 경계 프로필. 일반 Surface/Solid Boolean은 미완료 |
| [#888](https://github.com/barocss/barocss/issues/888) | 실제 support normal을 따르는 다중 영역·구멍의 cap/wall extrusion | 로컬 통합. Shell 후보와 인증된 Solid를 구분 |
| [#896](https://github.com/barocss/barocss/issues/896) | native Shell의 채워진 메쉬와 실제 경계 경로 | 로컬 통합. 메쉬 삼각형을 native Edge로 취급하지 않음 |
| [#903](https://github.com/barocss/barocss/issues/903), [#915](https://github.com/barocss/barocss/issues/915), [#922](https://github.com/barocss/barocss/issues/922), [#927](https://github.com/barocss/barocss/issues/927) | authored Boolean/extrusion graph, parameter·feature 수명 관리, 공통 결과의 extrusion 분기 | 로컬 통합된 특정 graph 프로필. 일반 피처 종류·재정렬·선택 재생성은 미완료 |
| [#931](https://github.com/barocss/barocss/issues/931) | 제한된 extrusion의 구성 체적과 기하 중심 | 로컬 통합. 밀도 기반 질량·관성 또는 일반 Solid 특성은 아님 |
| [#934](https://github.com/barocss/barocss/issues/934) | 독립 rational profile/path의 고정 방향 sweep Surface | 로컬 통합. 이동 프레임·guide·cap·Solid는 미완료 |
| [#943](https://github.com/barocss/barocss/issues/943), [#946](https://github.com/barocss/barocss/issues/946), [#947](https://github.com/barocss/barocss/issues/947), [#949](https://github.com/barocss/barocss/issues/949) | Curve/Surface 통과점 보간, parameter 선택, 고정 양수 weight 보간 | 로컬 통합. 최소제곱 fitting·미지 weight·전역 오차 증명은 미완료 |
| [#952](https://github.com/barocss/barocss/issues/952) | 같은 U basis/weight를 가진 2..15개 section의 loft | 로컬 통합. 다른 basis의 정합·guide·Solid는 미완료 |
| [#958](https://github.com/barocss/barocss/issues/958) | 원래 basis를 유지하는 affine Curve/Surface 복사 | 로컬 통합. topology와 face orientation을 변환하거나 인증하지 않음 |
| [#964](https://github.com/barocss/barocss/issues/964#issuecomment-6077823462) | 원본 포함 1..5개 구성원의 atomic 직선 geometry pattern | 로컬 통합 `0cb33f5adb4332dc9e16794acbc24eab5e4048e8`. 6 정상 상태·21 거부 |
| [#967](https://github.com/barocss/barocss/issues/967#issuecomment-6079009674) | authored 축과 angle step의 atomic 원형 geometry pattern | 로컬 통합 `61efe7d74d0890cc6b3eed189a79a3014bca9f18`. 7 정상 상태·25 거부. 원본 포함 1..5개 |
| [#971](https://github.com/barocss/barocss/issues/971) | 분석적 Curve D2와 Surface duu/duv/dvv | 로컬 통합 `f44e5bb8967207acf8c029b54acaeccf6bee519e`. 실제 빌드와 source/file/compiled 소비에서 23 가족·86 query·41 거부 통과. D1 bit와 원본 파일 보존. 곡률·regularity·G2 인증은 별도 |
| [#984](https://github.com/barocss/barocss/issues/984#issuecomment-6079673002) | native 로컬 Curve 곡률·반지름과 Surface 평균·Gaussian·주곡률 | 로컬 통합 `4c777c38d0c21e01c326a6f57891e4da24f529ac`. 실제 빌드·source/file/compiled 소비에서 10 해석 가족·41 query·18 거부 통과. 분석 화면·전역 품질·G2 인증은 별도 |
| [#986](https://github.com/barocss/barocss/issues/986#issuecomment-6080332989) | Curve의 transverse 교점과 구멍 있는 planar Face 재료의 판정 | 로컬 통합 `fb9f919365787ec0ed0fa4b06eea5d890440686e`. 실제 빌드와 source/file/compiled 소비에서13가족·14이벤트·23거부 통과. Guarded local hull query이며 전역 enclosure·sewn topology·Solid 인증은 별도 |
| [#993](https://github.com/barocss/barocss/issues/993#issuecomment-6080994524) | 균일 밀도의 extrusion construction 질량·도심 관성 텐서 | 로컬 통합 `574cd2496b2444533f54378ca04029f04094d74d`. 실제 빌드·source/file/compiled 소비에서6해석 가족·26거부 통과. Declared-density construction estimate이며 실제 소비·Solid/material 인증은 별도 |
| [#1012](https://github.com/barocss/barocss/issues/1012) | 실제 construction 관성 텐서의 주관성값·주축 | 계약 고정·구현 중. 실제 #993 결과 검증, bounded 회전·잔차·반복 관성값의 비유일성. 최종 실행은 아직 확인 전 |

현재 직접 native Model은 Curve/Surface를 담는다. 완전한 상용 Part/Body/Feature/Assembly/Drawing 문서와 같지 않다. 작업별 허용 degree, pole 수, 좌표, 예산은 해당 함수 계약을 따른다. native 코어의 큰 한계를 좁은 작업이나 렌더러에 자동 적용하지 않는다.

## 전체 요구사항의 책임과 완료 기준

전체 목록의 129개 요구사항 ID는 유지한다. 아래 표는 그룹별 완료 조건을 정한다. UI 작업은 해당 모듈과 연결하되 CAD 담당이 다른 모듈의 코드를 대신 수정하지 않는다.

| 그룹·상위 이슈 | 최종 산출물 | 완료 판정의 핵심 |
|---|---|---|
| CAN [#528](https://github.com/barocss/barocss/issues/528) | native 모델·단위·identity·오차·operation 명세 | source, document, topology, preview, exchange의 의미가 구분되고 현재 API와 일치 |
| COMP [#542](https://github.com/barocss/barocss/issues/542) | own source → ranged AST → typed IR → native operation | 타입·단위·참조·순환·미지원 구문 진단. 의미를 보존한 lowering과 편집 후 재구성 |
| UI [#529](https://github.com/barocss/barocss/issues/529) | 선택·뷰·workplane·query 도구 | 실제 native 대상 identity와 실제 화면의 연결. 대상별 확인 |
| DOC [#530](https://github.com/barocss/barocss/issues/530) | 저장·열기·수정 이력·복구 | authored 입력과 파생 cache 구분. 실패 시 이전 상태 유지. stale 참조의 명시적 처리 |
| SK [#531](https://github.com/barocss/barocss/issues/531) | 선·호·원·profile·workplane | 원래 curve/parameter와 폐곡선 의미 유지. 교차·퇴화·구멍·방향의 유효성 진단 |
| CON [#532](https://github.com/barocss/barocss/issues/532) | driving 치수와 기하 constraint solver | 자유도, 부족·중복·모순 제약 진단. 수렴·잔차·편집 결과와 실패의 atomic 보존 |
| PAR [#533](https://github.com/barocss/barocss/issues/533) | 일반 editable feature graph | 타입 의존성·추가·삭제·억제·재정렬·선택 재생성·revision·재구성 |
| PART [#534](https://github.com/barocss/barocss/issues/534) | extrude/revolve/sweep/loft/hole/pattern/mirror/multi-body | 실제 native 결과와 authored feature intent. cap·trim·Body·재생성·failure 계약 |
| BREP [#535](https://github.com/barocss/barocss/issues/535) | 교차·trim·sewing·manifold Body·Solid Boolean | 원래 parameter·pcurve·topology·orientation·incidence·오차·접촉 분류 |
| DETAIL [#536](https://github.com/barocss/barocss/issues/536) | fillet/chamfer/shell/draft/offset | 실제 support surface와 trim 변경. singularity·작은 feature·실패 재구성 |
| SURF [#537](https://github.com/barocss/barocss/issues/537) | NURBS authoring·fit·미분·곡률·연속성 분석 | 원래 rational basis와 domain. 로컬 수학, 경계 연결, 전역 품질의 별도 증거 |
| ASM [#538](https://github.com/barocss/barocss/issues/538) | part/instance/frame/mate graph | 공유·복사 geometry 의미, pin/revision, 자유도·모순, 계층 transform과 저장 |
| XCHG [#539](https://github.com/barocss/barocss/issues/539) | STEP/IGES/STL/DXF/SVG 등의 선언한 import/export | geometry/topology/history의 보존·손실·근사·단위·entity identity 보고 |
| ENG [#540](https://github.com/barocss/barocss/issues/540) | 치수·면적·체적·질량·관성·단면·도면 | native 기준 측정, 밀도 단위, 원본 revision, 공차와 근사의 명시 |
| QA [#541](https://github.com/barocss/barocss/issues/541) | 실제 정확도·안정성·성능·규모 기준 | 요구된 fixture와 실측 결과. 실패·메모리·시간·회귀 범위를 수치로 기록 |

## 단계 1 — native 수학과 분석 기반

목표는 실제 Curve/Surface를 직접 질의하고 오류를 구분하는 것이다. 현재 D0/D1, 보간, refine/split/reversal, 제한된 sweep/loft와 geometry 복사가 기반이다.

현재 #971의 native 구현과 첫 빌드·소스 파일 검증이 완료되었다. D2는 기존 D1의 point와 1차 미분을 그대로 유지한다. 원래 knot 단위의 2차 미분을 계산한다. 정확한 interior knot의 degree-multiplicity가 2보다 작으면 보수적으로 거부한다. 다른 위치의 낮은 연속성은 해당 query 자체를 막지 않는다.

[#984 native 로컬 곡률](https://github.com/barocss/barocss/issues/984)의 첫 native 빌드·실제 파일 검증이 완료되었다. Curve의 curvature/radius와 Surface의 Gaussian/mean/principal curvature를 실제 D1/D2에서 계산한다. zero tangent와 퇴화 metric은 실패로 구분한다. native U/V normal과 부호 규칙을 명시한다. 실제 원·포물선·평면·안장면·원기둥·구, parameter 변경과 U 반전의 부호를 확인했다. 전체 regularity·G2·형상 품질과 분석 화면은 아직 별도 작업이다.

후속 후보는 closest point/projection, Curve 길이와 trim 영역 적분, G0/G1/G2 경계 검사다. 각각 반복 예산·domain·잔차·수렴 실패·오차의 의미를 정한다. 점 몇 개의 일치나 preview 오차를 전역 geometry 오차로 보고하지 않는다.

완료 조건은 현재 소스에서 실제 native 데이터를 저장하고 다시 읽어 같은 결과를 얻는 것이다. 독립 분석식과 원래 parameter 단위가 일치해야 한다. singularity와 표현 불가 수치가 정해진 진단으로 거부되어야 한다.

## 단계 2 — authored intent와 일반 재생성

목표는 geometry를 만든 방법을 편집 가능한 상태로 저장하는 것이다. 기존 특화 graph를 재사용하되 공통 envelope와 typed 참조를 분명히 한다.

필요한 작업은 여러 feature 종류의 조합, geometry 의존성, suppression, reorder, selective rebuild, 편집 revision과 atomic transaction이다. 원본과 파생 geometry/cache를 구분한다. 직선·원형 geometry pattern을 generic feature-tree pattern 완료로 취급하지 않는다.

현재 source0은 직접 geometry, source1은 선언한 open extrusion, source2는 typed parameter/arithmetic 참조를 제공한다. Sketch/Body/Feature/Assembly 구문을 추가할 때 ranged AST, typed IR, 실제 lowering과 저장·재구성을 함께 구현한다. 문법 이름만 추가하고 기능을 지원했다고 기록하지 않는다.

개발 중에는 현재 스키마·API·예제·문서·소비자를 함께 갱신한다. 별도 legacy reader나 alias를 기본값으로 만들지 않는다. source version, 저장 파일 schema, native Model version, document revision을 구분한다.

완료 조건은 parameter·입력 geometry·feature operation 변경이 의존하는 실제 결과만 다시 만들고 저장 후 재구성되는 것이다. 실패와 충돌은 이전 승인 결과를 보존해야 한다. 재정렬·삭제로 무효가 된 참조를 조용히 다른 face에 연결하지 않는다.

## 단계 3 — native B-Rep와 정체성

목표는 Curve/Surface 외에 Vertex/Edge/Loop/Face/Shell/Body의 관계를 명시적으로 보유하는 것이다. 기존 선형 Face Boolean과 cap/wall extrusion은 시작점이다.

필요한 계약은 geometry 참조, edge의 원래 parameter interval, face support의 UV pcurve, loop 방향, seam 사용, body 소속, tolerance와 provenance다. 논리 ID, 현재 geometry ID, revision-qualified topology 참조, 렌더링 ID를 구분한다.

sewing은 경계를 허용 오차 안에서 연결하는 작업이다. 허용 오차·pairing·gap·orientation·자유 경계·non-manifold 진단을 명시한다. 좌표를 같은 값으로 덮는 처리나 강제 welding을 일반 sewing으로 보고하지 않는다.

완료 조건은 실제 face/edge incidence와 geometry 관계를 보존한 저장·재구성이다. paired local incidence, closed Shell, manifold Solid와 내부/외부 분류는 각각 확인한다. 오래된 topology 참조는 유효성을 재검사한다.

## 단계 4 — 교차와 trim

목표는 실제 곡선·곡면의 교차를 원래 domain과 연결하고 잘린 경계를 생성하는 것이다. 현재 Curve/Plane과 특정 Plane/Cylinder·선형 영역의 subset을 활용한다.

현재 [#986](https://github.com/barocss/barocss/issues/986)은 CAD 담당이 기존 후보를 선택한 뒤 구현했으며 첫 native 빌드·파일 검증을 통과했다. 기존 wide degree1..3 Curve–Plane roots와 실제 holed Face 분류기를 합성한다. 모든 root contribution의 원래 bracket을 local Bezier로 제한하고, positive-weight control hull을 원래 dimensionless UV chart와 모든 loop 반공간에 비교한다. 추정점과 양 끝점 세 개를 전체 구간 증명으로 사용하지 않는다. 판정 여유가 부족하면 atomic 거부한다. 원래 Face Model16과 Curve/Plane Model2는 별도 파일로 보존한다. 이 작업은 교점·provenance query이며 Face trim이나 sewing 완료가 아니다.

Curve-Curve, Curve-Surface, Surface-Surface의 각 프로필을 별도 이슈로 다룬다. 고립 교점·교차선·접선 접촉·겹침·불확실 구간을 구분한다. 반복·subdivision·root 격리·geometry 관찰의 예산을 입력 계약에 넣는다.

trim 결과는 support Surface와 UV 경계를 보유한다. 화면의 polyline만으로 native trim을 대신하지 않는다. open boundary, seam, 구멍, 다중 성분과 작은 sliver를 판정한다.

완료 조건은 실제 입력에서 교차·trim 결과와 provenance를 생성하고 원본 domain으로 재질의할 수 있는 것이다. 접촉·퇴화·불확실 데이터는 정의한 결과 또는 거부로 처리한다. 모든 결과를 일반 Boolean 성공으로 바꾸지 않는다.

## 단계 5 — Solid와 part feature

목표는 닫힌 물체의 합집합·차집합·교집합과 실제 part feature를 구현하는 것이다. 일반 Solid Boolean은 단계 3의 topology와 단계 4의 교차·trim·분류에 의존한다.

대표 시나리오는 plate → through hole → 치수 변경 → 재생성 → 저장·열기다. 구멍은 authored feature로 유지하고 native 경계·wall·cap과 재생성 의미를 기록한다. 내부 구현이 Boolean이더라도 단순 원기둥 표시를 실제 절삭으로 취급하지 않는다.

blind hole, multiple hole, additive/subtractive extrusion, revolve, 이동 프레임 sweep, 서로 다른 basis의 loft, feature-tree pattern/mirror와 multi-body를 순서대로 다룬다. 기존 특화 profile을 일반 feature 완료로 확장 해석하지 않는다.

완료 조건은 실제 geometry/topology·체적·안팎 분류와 edited feature intent가 일치하는 것이다. 접촉·자기 교차·cap 불가·작은 feature와 형상 생성 실패를 재현한다. 실제 Body에 대한 downstream query와 파일 재구성이 필요하다.

## 단계 6 — 상세 형상과 자유곡면 품질

fillet/chamfer는 경계의 실제 support·trim을 변경해야 한다. shell/thicken/offset/draft는 방향·두께·곡률·자기 교차 조건을 가져야 한다. 재질·shader·rounded preview로 해당 CAD 작업을 대신하지 않는다.

자유곡면 작업에는 다른 basis의 section 정합, guide와 이동 프레임, periodic curve, 최소제곱 fitting, tangent/curvature 조건, boundary fill과 연속성 분석이 필요하다. 기존 basis를 변경한 경우 원래 데이터와 결과 오차를 보고한다.

완료 조건은 선언한 오차·연속성·입력 family에서 실제 형상을 만든 것이다. local sample residual, 전역 근사 오차, G1/G2 patch 연결, 전체 Solid validity는 서로 다른 판정이다.

## 단계 7 — 조립·교환·엔지니어링

Assembly는 part 정의와 instance pose를 구분한다. 외부 part 참조는 revision/pin을 가진다. mate solver는 자유도·수렴·모순과 failure transaction을 보고한다. 계층 frame과 coordinate 단위는 파일에서도 유지되어야 한다.

STEP/IGES import/export는 선언한 geometry/topology 프로필을 다룬다. STL/GLB 같은 메쉬 결과는 근사와 geometry/history 손실을 보고한다. 단위와 native/entity identity를 재구성한다. 미지원 항목은 진단한다.

현재 [#993](https://github.com/barocss/barocss/issues/993)은 새로 만든 ENG-03 child이며 첫 native 빌드·파일 검증을 통과했다. 실제 상자·밀도 변경·회전·편심 구멍·분리 성분·empty의 6 해석 가족과 26 거부를 확인했다. 기존 #931의 실제 체적·기하 중심 결과를 한 번 호출해 보존한다. 명시적 균일 밀도는 kg/m³, 질량은 kg, 중심은 mm, 도심 관성은 kg·m²다. 원래 canonical trim의 directed outer/hole 경계에서 중심 기준 물리 mm 모멘트를 계산한다. 실제 support D1과 canonical Surface D0를 사용한다. 별도 성분의 tensor는 full parallel-axis 항으로 합산한다. Empty는 질량 0, 중심과 도심 관성 null이다. 이 결과는 declared construction estimate이며 Solid나 실제 재료 인증이 아니다.

질량과 관성은 밀도 및 단위에 의존한다. 구성 체적과 기하 중심을 질량 특성으로 이름만 바꾸지 않는다. 단면과 도면은 실제 source revision, projection, 치수·공차·stale 상태를 가진다.

후속 [#1012](https://github.com/barocss/barocss/issues/1012)은 실제 #993의 도심 관성 텐서를 검증한 뒤 주관성값과 world XYZ 축을 계산한다. 제한된 symmetric Jacobi 회전의 실제 횟수, 고유계·재구성·단위·직교·오른손 방향 잔차를 보고한다. 반복되거나 가까운 관성값은 비유일한 축 공간으로 표시한다. 대표 축을 persistent geometry 이름이나 유일한 주축으로 취급하지 않는다. Empty는 주관성·축 null이고 반복 작업은 0이다.

완료 조건은 선언한 파일을 다시 읽은 결과와 보존/손실 보고가 일치하는 것이다. 조립과 도면의 원본 참조를 확인한다. 실제 대상 사용과 별도 exchange 검증을 구분한다.

## 단계 8 — 정확도와 제품 규모

품질 작업은 각 단계에서 수행한다. 완료된 코드 줄 수나 닫힌 이슈 수를 상용 엔진 품질의 지표로 사용하지 않는다.

수치 정확도는 단위, model 크기, weight 비율, 짧은 span, 큰 offset, 접선 접촉, 거의 겹치는 경계와 singularity를 포함한다. topology 품질은 orientation, incidence, seam, manifold, 자기 교차와 참조 무효화를 포함한다.

성능은 실제 model과 feature graph의 크기를 고정하고 시간·메모리·작업 예산을 측정한다. 현재 64-pole/16x16 Surface/작은 pattern 한계의 성공은 큰 assembly·대량 face·장시간 편집의 성능 증거가 아니다.

제품 규모 확대는 현재 한계에서의 실제 요구를 확인한 별도 이슈로 수행한다. 제한을 제거하기 전에 allocation·source·sampler·reader·renderer·feature cache의 의미를 함께 확인한다. 검증 규모와 릴리스 기준의 변경은 선언한 범위를 따른다.

## 다음 이슈 선택과 생성

1. 현재 native 결과를 실제 고정 SHA와 실행 결과로 기록한다. Integration과 소비자 상태는 별도로 확인한다.
2. 로드맵 ID와 열린 이슈를 확인한다. 이미 완료되었거나 다른 담당이 구현 중인 기능을 중복 생성하지 않는다.
3. 다음 주요 목표를 막는 실제 공백을 찾는다. 현재 함수의 조합으로 해결되면 그 조합을 사용한다.
4. 준비된 이슈가 없으면 최소 기능 계약을 가진 이슈를 만든다. API, 단위, 한계, failure, 소유권, source/파일 의미, 의존성, 완료 시나리오를 적는다.
5. 해당 native package와 example에서 구현한다. 현재 최종 gate는 하나의 affected CAD build와 하나의 실제 새 소스·파일 흐름이다. 첫 실패를 보존하고 구체적인 수정 후 필요한 재실행만 한다.
6. 이슈에 native receipt를 남기고 Integration에 정확한 parent→child 변경을 전달한다. Planner에는 생성·완료 이슈를 짧게 알린다.
7. 이 로드맵과 함수 문서의 실제 상태를 갱신한다. 다음 이슈로 계속 진행한다.

현재 다음 순서는 **로컬 통합된 #971 D2 → 로컬 통합된 #984 곡률 → 로컬 통합된 #986 planar Face 재료 교차 → 준비된 geometry/topology 또는 authored feature 의존성 공백**이다. 곡률 이후의 순서는 실제 결과와 의존성에 따라 선택한다. 현재 #993 균일 밀도 construction 질량·관성의 native 검증을 완료했고 #1012 주관성·주축을 구현 중이며, #986의 실제 대상 소비는 별도로 확인한다. 여기의 후보 목록은 없는 backend나 consumer가 준비되었다는 의미가 아니다.
