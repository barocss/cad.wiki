# Loader 제품 로드맵

## 현재 결과

기준: 2026-10-11. Loader 제목을 가진 열린 Issue는 **12개**다. 기능 Issue 5개와 검증 Issue 7개다. 이 수는 GitHub Issue 상태다. 구현, 통합 검증, 배포 상태는 아래에서 따로 기록한다.

최근 완료: #1325 중립 Body mesh reader, #1340 wide Surface 표시, #1362 Curve knot reader, #1345 interval Boolean reader. 각 Issue의 작성자 검증과 정확한 로컬 반영 기록이 있다. 현재 통합본의 전체 build, 화면, 저장·복구 검증은 #1254/#674에서 관리하며 UNRUN 상태를 유지한다.

## 제품 구조

```mermaid
flowchart LR
  CAD[Baro CAD 원본 결과] --> Neutral[전체 데이터 검증과 독립 복사]
  Neutral --> Three[Three 전용 모듈]
  Neutral --> Babylon[Babylon 전용 모듈]
  Neutral --> Pixi[Pixi3D 전용 모듈]
  CAD --> Exchange[선택한 교환 형식 export]
```

중립 모듈은 전체 Source, Model, 식별자, native proof와 report를 유지한다. 대상 모듈은 검증된 데이터로 실제 엔진 객체를 만든다. 대상별 optional entry를 사용한다. 필요한 peer만 로드한다. GLTF 교환 경로와 native CAD reader는 각자의 입력 계약을 가진다. 기존 Source0 loader와 새 전체 결과 reader를 같은 입력으로 취급하지 않는다.

## 기능 Issue와 실행 순서

| 순서 | Issue | 현재 상태 | 실제 입력과 결과 | 시작·완료 조건 |
| --- | --- | --- | --- | --- |
| 1 | [#1381 Three](https://github.com/barocss/barocss/issues/1381) | 구현 중 | #1325의 전체 Body mesh 결과 → 6개 Face Mesh와 독립 CPU 데이터 | Node 준비 검증 통과. 공개 SDK, source/emitted, 파일, 실제 WebGL2, 타입, 자원 해제 검증 후 정확한 로컬 반영 |
| 2 | [#1382 Babylon](https://github.com/barocss/barocss/issues/1382) | private 계약 고정, 작성 중 | 같은 결과 → 호출자의 right-handed Scene에 소유 Mesh | 실제 Babylon 배열·index·geometry·material 수명 확인. NullEngine 준비 결과와 실제 WebGL2를 구분 |
| 3 | [#1383 Pixi3D](https://github.com/barocss/barocss/issues/1383) | 계획됨 | 같은 결과 → Container3D와 Uint32 Mesh | 실제 index 지원, Camera/Lighting 환경, 자원 수명부터 확인. Uint16 변환이나 가짜 GPU 결과 금지 |
| 4 | [#1374 Surface knot reader](https://github.com/barocss/barocss/issues/1374) | 의존 코드 사용 가능, reader UNRUN | #1363의 전체 U/V knot 결과와 원본 tensor evidence → 독립 전체 Read | 전용 4MiB/1M codec와 실제 whole validator를 준비 검증한 뒤 계약 고정. 저장 잔차와 이상적 항등식을 구분 |
| 5 | [#1342 Surface band Three](https://github.com/barocss/barocss/issues/1342) | 계획됨 | 전체 band proof와 원본 Surface/Curve → 기존 uniform Curve 경로와 Face 표시 | degree4 경계는 기존 count129 uniform entry 사용. 전체 Model5/proof를 유지. 실제 화면은 UNRUN |

Three, Babylon, Pixi3D의 코드는 서로 다른 optional entry를 소유한다. 중립 reader가 준비되면 각 엔진 준비와 작성은 병렬로 진행할 수 있다. 공유 package.json/README 반영과 실제 첫 검증은 Root가 순서대로 처리한다. Integration만 공유 develop/root/lock/policy를 수정한다.

## 현재 고정 계약 — #1381

[최종 Issue 계약6100535994](https://github.com/barocss/barocss/issues/1381#issuecomment-6100535994), [상세 Three 명세](Loader-Qualified-Body-Boundary-Mesh-Three-Plan). 실제 작성 부모0f4ae421, 14개 소유 파일. SDK 1개, 예제·관찰·검증 5개, 원본 데이터 6개, Root metadata 2개다. 작성 부모의 모든 공개 경로40개를 보존하고 전용 경로1개만 추가한다. 현재 Integration 경로 수와 작성 부모의 수를 혼동하지 않는다.

`BaroCADQualifiedBodyBoundaryMeshThreeLoader({unitsPerMillimeter:0.001})`의 parse/read는 실제 중립 reader를 한 번 호출한다. 결과는 data/group/faceBindings/dispose다. position/normal은 독립 Float32, index는 독립 Uint32다. native UV와 remap은 CPU 데이터로 보존한다. Approximate facet normal을 native SurfaceD1 인증으로 바꾸지 않는다.

전체 흐름: main owned-read → 입력 거부 4개 → edited text → single text → fresh edited text → 호출자 자원 포인터 차용 검사 → cleanup 두 번. 실제 생성·해제 수와 peak를 기록한다. shader·buffer 준비는 같은 카메라의 offscreen target에서 확인한 뒤 표시 결과를 교체한다. 실패하면 기존 결과와 프레임을 유지한다. source CPU와 headed WebGL2를 build 전에 실행하고, 배포용 JS·타입과 새 headed session을 build 후 실행한다.

SDK 작성 후 소비자 파일을 두 작성자로 나눴다. 한 작성자는 예제·observer·config와 원본 데이터10파일을 맡고, 다른 작성자는 검증기1파일만 맡는다. Root가 전체 정적 검토를 한다. Root까지 **가능한 4개 슬롯**을 사용한다. 완료된 SDK 에이전트는 다음 Babylon 준비로 이동했다. 함수·타입·build·브라우저 첫 실행과 최종 Git 기록은 Root가 맡는다.

## 최근 완료 영수증

| Issue | 작성자 커밋 | 정확한 로컬 반영 | 검증 범위 |
| --- | --- | --- | --- |
| [#1325](https://github.com/barocss/barocss/issues/1325) | aa25a365 → 314de8f3 | 256714a2 → bb6f234b | 중립 전체 reader/source/emitted/파일/타입, 별도 private Three 실제 화면, scoped Git audit |
| [#1362](https://github.com/barocss/barocss/issues/1362) | d9a4a620 → 2db81da8 | c7e7a596 → 0f4ae421 | 전체 Curve knot reader/source/emitted/파일/타입/5 gates, scoped Git audit |
| [#1345](https://github.com/barocss/barocss/issues/1345) | d9a4a620 → b3943a9a | 527a4407 → 26822dfe | source와 실제 published JS 각9success/19refusals, 178DTS/5 gates, 전체 signed 값·파일과 scoped Git audit |

#1345 [Root 종료 기록6100512553](https://github.com/barocss/barocss/issues/1345#issuecomment-6100512553). 실제 parent/child 전체 SHA, 원본 해시, 첫 오류와 수정은 각 Issue와 ONE #674 기록에 보존한다. scoped Git audit는 현재 통합본의 함수 재실행을 뜻하지 않는다.

## 기존 검증 Issue

다음 열린 검증 Issue는 별도 backlog다. 해당 Issue의 실제 조건과 이전 기록을 확인한 뒤 선택한다. 진행 중인 기능 결과를 이 목록의 완료로 대신하지 않는다.

| Issue | 대상 |
| --- | --- |
| [#1033](https://github.com/barocss/barocss/issues/1033) | Assembly part 교체와 명시한 native repair |
| [#1038](https://github.com/barocss/barocss/issues/1038) | 원본 Surface curvature와 Three preview |
| [#1053](https://github.com/barocss/barocss/issues/1053) | 원본 endpoint continuity와 Three |
| [#1067](https://github.com/barocss/barocss/issues/1067) | qualified closed patch incidence와 Three |
| [#1070](https://github.com/barocss/barocss/issues/1070) | endpoint continuity와 Babylon |
| [#1074](https://github.com/barocss/barocss/issues/1074) | endpoint continuity와 Pixi3D |
| [#801](https://github.com/barocss/barocss/issues/801) | 독립 packed ESM consumer — **HELD** |

## 다음 요구와 배포 단계

CAD #1378 complete-source interval extraction과 #1373 knot-aligned Loft의 실제 반영 소식이 있다. 이 기능의 전체 결과를 기존 reader가 자동 지원한다고 주장하지 않는다. 엔진 모듈의 현재 작업을 유지하고, 실제 결과 파일·제한·whole validator를 확인한 뒤 중복 없는 후속 계약을 만든다. 공급자 데모를 다시 실행해 새 소비자 결과로 쓰지 않는다.

전체 기능은 입력 계약 → 실제 준비 검증 → Issue/Wiki 계약 → 격리 작성 → source/file/engine/타입 검증 → 로컬 반영의 순서로 완료한다. 의존성이 없으면 다른 독립 작업을 선택한다. 예정 Issue에는 실제 입력, 소유 경로, 시작 조건과 완료 기준을 고정한다.

독립 npm consumer와 배포 검증은 #801 보류 상태를 존중한다. 현재 작업에는 제품 원격 push, PR, npm publish, 릴리스가 포함되지 않는다. Planner에는 새 Issue와 주요 결과만 전달한다. Root가 이 로드맵과 계약을 직접 관리한다.

## 이전 기록

[2026-10-11 이전 전체 checkpoint 기록](Loader-Product-Roadmap-History-2026-10-11)을 원본 바이트 그대로 보존했다. 현재 상태는 이 문서의 표를 기준으로 읽는다. 세부 명세와 원본 오류 영수증은 각 Issue·계약 Wiki·#674에 남아 있다.
