## 현재 실행 체크포인트 · 2026-10-11

이 표가 아래의 오래된 상태 표시를 대체합니다. 과거 증거와 계약은 보존하며, 소스 구현·정확한 SHA 채택·실제 화면 검증·현재 통합 검증은 별개입니다.

| 패키지 | 현재 상태 | 다음에 닫을 사용자 결과 | 실제 남은 조건과 근거 |
| --- | --- | --- | --- |
| GPU | #1512가 최우선입니다. 단일 Surface의 사람 조작 초기 WebGPU·명시적 WebGL2 화면과 실제 선택만 확인됐습니다. | 같은 Surface의 amount=0.75 변경, 사전 선언 픽셀 비교와 잘못된 프레임 후 유지 결과를 JSON 증거로 확정합니다. | [#1512](https://github.com/barocss/barocss/issues/1512): 자동 접근 정책 거부와 사람의 후속 증거 대기. #1184 generic texture와 #1553 multi-Surface는 소스 채택 상태이며 실제 GPU는 UNRUN입니다. |
| Material | 함수·select·CPU sampler·EngineUV 소스가 채택됐습니다. | 저장한 재질을 지원 프로필의 실제 Surface에 적용하고 변경 결과를 확인합니다. | [#1508](https://github.com/barocss/barocss/issues/1508), [#1512](https://github.com/barocss/barocss/issues/1512): resource binding과 실제 화면 증거는 분리해서 남깁니다. |
| Viewer | #1551은 native 완료, 채택 대기입니다. #1570은 계약 RED입니다. | 원본 Viewer 계약의 미완료 항목을 실제 채택·화면 증거와 대조하여 하나의 유한한 수용 결과로 닫습니다. | [#1551](https://github.com/barocss/barocss/issues/1551), [#1570](https://github.com/barocss/barocss/issues/1570): 원본 유지·fresh mount·backend 증거를 낮추지 않습니다. |
| Loader | #1536은 채택 후 닫혔습니다. #1543은 private 계약 선택, 함수 실행 UNRUN입니다. | 선택한 private 파일 흐름의 실제 읽기·거부·원본 유지 결과를 #1561 범위에서 확정합니다. | [#1543](https://github.com/barocss/barocss/issues/1543), [#1561](https://github.com/barocss/barocss/issues/1561): native 완료와 채택 미확인을 구분합니다. |
| Canvas2D | #1447은 닫혔고 #1451은 부분 채택입니다. 원래 cleanup 부채는 열려 있습니다. | 남아 있는 lifecycle/cleanup 조건을 하나의 실제 소비자 흐름으로 충족합니다. | [#1451](https://github.com/barocss/barocss/issues/1451): #1566–#1568은 before-code이며 완료 증거가 아닙니다. |
| Manual | 최신 native 7bf12a61의 110페이지·45예제·57이미지와 이전 채택 494f9a95를 구분합니다. | Material 12경로 compile bench를 바탕으로 #1560 retrieval smoke의 찾기·따라 하기 결과를 확정합니다. | [#1560](https://github.com/barocss/barocss/issues/1560), [#1571](https://github.com/barocss/barocss/issues/1571): 진단 상자 5개는 실제 GPU Surface 화면이 아닙니다. |

AI 관련 4개 작업은 사용자 지시로 정지 상태를 유지하며, Motion은 폐기된 실행 항목입니다. CSS kit/browser/server의 현재 담당자는 확인되지 않았고 #301은 LATER입니다. 이 문서는 재활성화나 새 담당자 배정을 지시하지 않습니다. 패키지 목록의 기존 12개와 #1366–#1368은 이슈에서 도출한 15개 후보이며 검증된 manifest가 아닙니다.

모듈은 실제 의존성과 자기 범위 안에서 다음 작업을 선택합니다. Integration만 정확한 immutable delta를 직렬 채택하고 즉시 SHA·범위를 알립니다. [#1254](https://github.com/barocss/barocss/issues/1254)/[#674](https://github.com/barocss/barocss/issues/674)의 현재 통합 수용과 출시 판정은 별도입니다. 이미 진행 중인 계약·검증 기준은 변경하지 않습니다.

---

## Current Motion evidence — 2026-10-08

[Motion Manual MOT-01..11](Motion-Manual) links eleven separate local Integration receipts. #718 glTF TRS import, #721 bounded GLB container and #724 finite cubic bake passed their affected integrated builds and actual file/API flows; their native headed browser proofs were retained, not rerun as those Integration checks. The cubic bake is a finite approximation between generated keys and does not change old import APIs' refusal policy.

Viewer [#719](https://github.com/barocss/barocss/issues/719#issuecomment-6056084740) is integrated at `ce44dd6bd83dbf3bd18b84f9b16e0a8af5180020` with actual own-GPU transition/clocks/refusal flow and unchanged native source/distance. This is transition adoption, not all Motion/format adapter support. [#701](https://github.com/barocss/barocss/issues/701) closed documentation reconciliation. Future Issues remain module-selected; older Motion pending/candidate rows below are historical. Full validation and publication remain separate.

---

## Current Viewer selection — 2026-10-08

[Viewer v0 contract and Issue map](Viewer-v0-Contract) supersede the older Viewer candidate row below. #665/#670/#683/#689/#695/#700/#719/#688 are locally integrated; #697 closed the current spec. #688 needed a merged-head v0-only sample repair after Loader #728. #731 has a clean dependent native author/browser proof and awaits its own Viewer Integration. Viewer chooses the next ready Issue; this is not a fixed Planner order.

---
# Current Loader queue — 2026-10-08

[#690 Pixi3D adapter](https://github.com/barocss/barocss/issues/690#issuecomment-6055871836), [#693 neutral qualified model set](https://github.com/barocss/barocss/issues/693#issuecomment-6055919608), [#722 own-GPU display projection](https://github.com/barocss/barocss/issues/722#issuecomment-6056026637), [#728 wide Curve v1 neutral/Three consumer](https://github.com/barocss/barocss/issues/728#issuecomment-6056546163), [#733 Babylon v1 target](https://github.com/barocss/barocss/issues/733#issuecomment-6056808282) and [#735 v1 display GLB/GLTFLoader path](https://github.com/barocss/barocss/issues/735#issuecomment-6056947827) are locally integrated with separate receipts. The [#680/#694 Loader Three consumer](https://github.com/barocss/barocss/issues/694#issuecomment-6057395164) and [#680 GPU consumer](https://github.com/barocss/barocss/issues/680#issuecomment-6057367836) are separately integrated. [#740 direct-geometry document1 reader](https://github.com/barocss/barocss/issues/740#issuecomment-6057416656) is locally integrated as a neutral reader. [#743 mixed model-set Surface/Curve projection](https://github.com/barocss/barocss/issues/743#issuecomment-6057856173), [GPU #746 qualified scene v2](https://github.com/barocss/barocss/issues/746#issuecomment-6057673245), [#755 Loader native-ID GPU v2 consumer](https://github.com/barocss/barocss/issues/755#issuecomment-6058240420) and [#761 document-body GPU v2 projection](https://github.com/barocss/barocss/issues/761#issuecomment-6058648445) are separately locally integrated with source/HTTP/WebGL2 receipts. #761 selects at most four document bodies and requires an explicit host basis. [#682](https://github.com/barocss/barocss/issues/682) and [#685](https://github.com/barocss/barocss/issues/685) are prototype integrated. Contract and limits: [Loader Manual LDR-01..16](Loader-Manual). Documentation reconciliation: [#711](https://github.com/barocss/barocss/issues/711). The entries below record an earlier planning snapshot.

[#778 selected CAD document bodies in Three.js](https://github.com/barocss/barocss/issues/778#issuecomment-6058861884) is locally integrated at `c11f15f8`, with actual merged-head file/HTTP/Three WebGL2 proof. It reuses integrated #740/#761 document authority and existing Three source0 objects. Original asset/body/native IDs, explicit basis and owned disposal remain bounded; npm publication is separate.

[#784 selected CAD document bodies in Babylon.js](https://github.com/barocss/barocss/issues/784#issuecomment-6059080374) is locally integrated at `1a5e39ba` after native `0695bf00`. It reuses #740/#761 document authority and existing Babylon source0 meshes. Merged-head file/HTTP/NullEngine/headed WebGL2 proof passed; npm publication remains separate.

[#786 selected CAD document display GLB](https://github.com/barocss/barocss/issues/786) is native-implemented at `ff2ab2eb` on integrated #784. It reuses #761 document authority and the existing GLB writer, reports explicit source-to-derived-node identity and loss under #715/CAN-07, and has actual file/HTTP/GLTFLoader/WebGL2 proof. Local Integration is pending.

[#788 selected CAD document Surfaces in Pixi3D](https://github.com/barocss/barocss/issues/788) is native-implemented at `a427c7e3` stacked after #786 native `ff2ab2eb`. It reuses integrated #740/#761 authority and pinned #690 Surface-only Pixi source0 adapter. The actual file/HTTP/Pixi WebGL2/owned lifecycle proof passed; selected Curves refuse. Serial Integration must apply #786 before #788. No PixiJS v8 or npm publication claim.

## Historical queue snapshot

# Newly supplied candidates

Motion692 (caller-driven transition), Loader693 (qualified model sets) and CAD696 (wide sampling/version) supplement the available pool. Module-created689/690/691/694/695 are reused, not duplicated. Modules determine order and may define better owned Issues. [Current reports and limits](3D-Library-Progress).

---

# Module-owned Issue selection and candidate pool — #660 / #674

Latest direct owner decision: Planner monitors Issue state/reports, adds useful missing tasks and checks overall product direction. It does NOT finalize execution order. Each module selects its own work from real needs/dependencies, may create/split/reprioritize necessary Issues within its owned scope, records the Issue and actual result, and proceeds without routine Planner approval. Current active work is preserved, not restarted.

| Module | Available candidates | Actual dependency notes |
|---|---|---|
| GPU | #670 per-entry transforms; #679 native Curve/Surface primitives | Actual public transform interface must exist where required; GPU decides implementation decomposition/order |
| CAD | #680 Surface region; #686 wide Curve refinement | Both can use current b90b5aa0 baseline; no required680->686 sequence |
| Loader | #682 Curve-hit associations; #685 mixed displayGLB export | Both use existing native/SDK/GLB capabilities; no required682->685 sequence. Pixi3D remains unsupported proposal until actualdependencies/Issue are handled |
| Motion | #681 cubic timing; #687 absolute-time range timeline | Current677/668 APIs exist; range does not require timing |
| Canvas2D | [#754](https://github.com/barocss/barocss/issues/754#issuecomment-6058195564) integrated; [#756](https://github.com/barocss/barocss/issues/756#issuecomment-6058253822) native ticker awaits Integration; [#760](https://github.com/barocss/barocss/issues/760) path handle specified | #702–#710, #739, #741, #747 and #753 are locally integrated. C2D-18 #754 is locally integrated through `1da3e7e0` with merged-head compiled consumer and browser/file proof. C2D-19 native `9ba50720` has deterministic and browser proof; C2D-20 was specified in the [Canvas2D product contract](https://github.com/barocss/barocss/wiki/Canvas2D-Product-Specification) before Issue creation. |
| Viewer | #683 native Surface point measurement; #670 Motion consumer; #688 nativeCurve display/pick | #683 independently ready;670/688 need actualGPU capabilities, not fakeBackend |
| Integration | Finished immutable native children under674 | Sole serial/sharedrootlock writer, chooses ready adoption order and communicates real semantic dependencies; never duplicates an original delta |

## Module responsibilities

For Canvas2D, the user's 2026-10-08 direction assigns product Wiki and follow-up Issue creation directly to Execute Canvas2D. Planner receives created Issue numbers and status; it does not duplicate Canvas2D Wiki or Issue edits for this request.

- Create/claim an Issue with owner/scope/public API/data/frame/unit/limits/real dependencies and one affected build/short actual flow before code. This is the module's detailed plan, not a request for Planner approval.
- Choose actual immutable base, preserve active claims/clean native parents and one module writer. Repair concrete failures in scope and preserve first logs/artifacts.
- Report created/claimed/completed Issue once. Native CAD changes reach BOTH GPU and Loader; finished child reaches Integration directly once. Do not wait for a Planner relay or repeat old handoffs/tests.
- Coordinate cross-module public interfaces directly in Issues. Actual unavailable backend/format/dependency cannot be faked. Work on another actually ready owned candidate if available.
- Root/shared/lock/static/policy edits remain Integration-only. Each module owns its package/examples and can create necessary follow-ups. Publication, kernel replacement, new Work/model/supervisor/schedule and broad deferred validation are not implied.

## Planner responsibilities

Read Issue status and module reports, search matching Issues before adding candidates, identify missing product capabilities/dependencies and direction drift, and keep Wiki current. Refill a useful candidate buffer, not a forced sequence or busywork quota. Do not implement, merge, independently replay smoke campaigns, micromanage module order or turn detailed technical choices into repeated permission/assignment waits. Needed owner decisions remain only actual permission/release/boundary changes.

The whole target stays own reusable GPU/CAD/Loader/Motion/Canvas2D/Viewer libraries, actual public JS/types/docs, and eventual general BRep/intersections/trims/Boolean/features/constraints/documents/assemblies/exchange/measured quality. Prototype caps are explicit, not finalcommercial completion. Nativegeometry/IDs/source/parameters remain separate from displaymesh/GLB/Canvaspaths/Motionposes. Spatial/Interaction/Physics require actualrequirements and separate authorized Work.

All bugs/debt/follow-ups are Issues. Implement->affectedbuild->one shortactualconsumer->report/nextselectedtask. Broad suites/readers/archive/parity/check/fullguards/gallery/workspace/Review/numerical/performance remain deferred; neververify-local.py. No productpush/PR/npm/deploy/release. Preserve inheritedrender/kiosk/userhosts/paused629/Release0.12.2. Existingmonitor is ACTIVE every10minutes and quietly checks Issueprogress/direction; it is not an execution gate.
