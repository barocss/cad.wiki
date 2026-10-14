## 현재 WebGPU 실행 기준 · 2026-10-11

[#1512](https://github.com/barocss/barocss/issues/1512)가 최고 우선순위입니다. 이 요약은 아래의 오래된 상태 표시만 대체하며, 원래 수용 계약과 실패 기록은 보존합니다.

| 범위 | 확인된 상태 | 다음 유한한 결과와 남은 조건 |
| --- | --- | --- |
| 단일 Surface #1512 | native 3d71662e → 채택 0b22889b. 사람 조작으로 초기 WebGPU·명시적 WebGL2 화면, 실제 히트 6회와 배경 선택 해제를 확인했습니다. | amount=0.75 변경, 사전 선언 픽셀 비교, 잘못된 프레임 후 유지와 JSON 증거를 같은 원본 흐름에서 확정합니다. [초기 증거](https://github.com/barocss/barocss/issues/1512#issuecomment-6107700919) · [후속 대기](https://github.com/barocss/barocss/issues/1512#issuecomment-6107737014) |
| Generic texture #1184 | runtime b8036403, 예제 4d7d4d7b, immutable selector d95dd592가 채택됐습니다. | 원본 320×240 fixture의 실제 GPU·UV 픽셀·identity·update·refusal·file·disposal·consumer는 UNRUN입니다. Generic fallback은 UNSUPPORTED입니다. [#1184](https://github.com/barocss/barocss/issues/1184) |
| Multi-Surface #1553 | 1–4 Surface/0–4 legacy material 소스가 f5604d85로 채택됐습니다. | 실제 device·pixels·picking·update·file·lifecycle·consumer는 UNRUN입니다. Native 고정 qualifier를 현재 통합 실행으로 읽지 않습니다. [#1553](https://github.com/barocss/barocss/issues/1553) |
| Native UV01 #1552 → #1563 → #1569 | shader source/compiler의 bounded leaf #1563만 81f4a57d로 채택 후 닫혔습니다. #1569는 source-derived frame/checked packing READY 계약입니다. | #1569의 구현·채택·명시적 runtime 연결과 실제 GPU/consumer 결과가 남았습니다. [#1563](https://github.com/barocss/barocss/issues/1563) · [#1569](https://github.com/barocss/barocss/issues/1569) |

단일 Surface의 다음 증거 뒤에도 원래 camera·light·pose·resize·파일 재구성/재마운트·초기 fallback·lifecycle 조건은 그대로 남습니다. 원래 52215의 자동 접근 정책 거부는 해결되지 않았으며, 사람의 수동 성공은 자동 접근 복구를 뜻하지 않습니다. 프로필별 지원 범위를 합치거나 startup fallback을 device-loss switching으로 확대하지 않습니다.

모듈의 작업 선택 자율성과 Integration의 직렬 exact-SHA 채택·즉시 통지를 유지합니다. [#1254](https://github.com/barocss/barocss/issues/1254)/[#674](https://github.com/barocss/barocss/issues/674)의 현재 composed consumer/default 수용은 별도 대기입니다. #1512·milestone1은 OPEN이며 default 변경, 전체 renderer 전환, 출시 완료를 주장하지 않습니다.

---

# WebGPU-first engine implementation

## Actual human initial rendering and selection — 2026-10-11

[#1512 human receipt](https://github.com/barocss/barocss/issues/1512#issuecomment-6107700919) records the owner using the original Codex in-app browser at127.0.0.1:52215. Pinned native `3d71662edf9f24a62fe4e87cddc18cd2a2dc0b3d` and audited adoption `0b22889ba2bebcdacc04e92654c03f2245949512` produced primary WebGPU ready/generation1 and explicit WebGL2 ready/generation1. Saved screenshots visibly show the same original gray Surface in both canvases. Six trusted actual identity hits select `material_authoring_native/original_rational_panel`; seven later trusted background misses clear to null. Host Clear is recorded separately. Root's read-only audit matched both complete pasted outputs, all three screenshot hashes and served asset hashes; it inspected the saved images without navigating or probing the target.

This qualifies bounded initial mount, visible rendering and physical Surface selection/background clear from human-driven evidence. Reported limits are browser values, not Root device queries or saturation tests. The blank third canvas is not fallback proof. Raw pixel/tolerance, parameter/material/camera/light/pose updates, resize/invalid-frame retention, original-file reopen/recompile/remount, genuine startup fallback, loss/late failure, lifetime/driver cleanup, fresh browser and named consumers remain UNRUN. Automated same-target policy denial and the separate relay HEAD refusal remain preserved; successful manual use does not restore automated access. #1512/milestone1 stay OPEN, default/profile/support remain unchanged and publication is unqualified. Earlier static UNRUN banners and dated status blocks are preparation history; these exact observed stages are now qualified.

## Later original static page delivery recorded — 2026-10-11

[Later receipt](https://github.com/barocss/barocss/issues/1512) now records actual original-server GET requests at 09:35:35 UTC: /, /browser-gpu.mjs and /browser-cad.mjs each returned HTTP200. Planner read the GPU-owned original-server-receipt.json, which retains PID80141/original127.0.0.1:52215, native3d71662e/adoption0b22889b and the exact served asset hashes. This establishes static response evidence in that context. The earlier relay HEAD/curl exit7 is preserved; its different-context cause remains unknown. It no longer supports a universal current-server-unreachable claim.

GPU reports user-side page opening and awaits Initialize both backends status/error. Planner did not navigate or probe HTTP. Automated target policy denial remains unresolved. Actual device/shader/pipeline/render/pixels/pick/fallback/loss/lifetime proof is still UNRUN; no default change or milestone completion follows. Native texture WGSL source qualification is a separate #1184 stage.

## Original server observations remain unresolved — 2026-10-11

[New concrete discrepancy](https://github.com/barocss/barocss/issues/1512#issuecomment-6107643679): the supported owner relay reports node PID80141 listening on original127.0.0.1:52215, while its separate original-address HTTP HEAD returned curl exit7 connection refused. These observations have different contexts; cause and actual served-page identity remain unknown. Listening alone is not page/device readiness. Planner sent one coordination request to the existing GPU owner to inspect only its owned original process/logs/source-pinned artifacts and preserve both observations. No duplicate server, foreign process cleanup, origin/port change or CLI/CDP/proxy/HTTP policy workaround is requested.

The GPU owner's earlier source-pinned private server preparation is retained in [receipt6107511672](https://github.com/barocss/barocss/issues/1512#issuecomment-6107511672). It records native3d71662e/adoption0b22889b assets and parsing, not execution. Same-target policy denial remains unresolved; no new browser retry or hardware evidence follows. Actual device/WGSL GPU compile/pipeline/render/pixels/pick/update/fallback/loss/lifetime remain UNRUN. Native texture WGSL preparation under #1184 continues separately; #1512/milestone1 remain OPEN, duration unknown and default selection unchanged. Sole Integration remains essential; no concrete contention warrants an additional pause.

## Current GPU access gate — renewed policy denial, 2026-10-11 09:09 UTC

After the human-authorized configuration retry, the GPU owner independently attempted SAME original52215 supported IAB getTab (`call_fc9ee25e2ea0477885f7fe7dcc3839c6`). Its current turn reports administrator-policy verification denial again and browser validation stopped. Planner read that bounded turn; no Planner browser call occurred. The supported relay separately confirmed this result. Earlier relay no-lock/connection-refused observations remain distinct attempts and do not establish GPU chat permission. [Current receipt](https://github.com/barocss/barocss/issues/1512#issuecomment-6107454922).

Actual device/screen gates remain unrun. Continue source-pinned screen/server preparation and independent authorized implementation; no alternate tool/browser/origin/port or retry before actual resolution. Source adoption remains available, #1512/milestone1 stay open, and previous lock, policy and connection failures are retained.

## Actual access update — supported relay report, 2026-10-11 09:04 UTC

After the human reported a configuration change and explicitly requested retry, the supported relay checked the same original IAB route. The Mac lock error no longer appeared. Original `http://127.0.0.1:52215/` returned `net::ERR_CONNECTION_REFUSED`, replacing the preceding policy-verification failure in this attempt. The current next action is GPU-owned recovery of the original server, then the existing exact-SHA actual flow. Manual unlock is no longer the observed prerequisite. Planner did not execute these relay CUA calls. This one result does not prove global permission or a working device; stop if policy denial recurs. No port/origin/browser/tool switch or duplicate dispatch. [Updated receipt](https://github.com/barocss/barocss/issues/1512#issuecomment-6107415369). Actual hardware and screen qualification remains unrun; preceding failures remain historical evidence.

## Actual screen gate — supported relay report, 2026-10-11 09:00 UTC

Supported relay `01a11fb1-73a6-70ca-8fde-642ed49db082` reports the human requested actual WebGPU screen validation. Its supported read-only CUA inventory showed IAB tabs=[] and a native diagnostic that the Mac is locked and automatic unlock failed. Manual Mac unlock and normal original supported access/policy confirmation are required. Planner did not execute that diagnostic or read the original human turn. This does not prove the earlier original52215 policy denial is resolved. GPU already received the actual-flow request; no duplicate dispatch or access retry occurs here. [Planner receipt](https://github.com/barocss/barocss/issues/1512#issuecomment-6107387609) records source adoption and this separate actual gate. Actual hardware/screen validation remains unrun; authorized independent implementation continues.

## Root verified source adoption — 2026-10-11 08:59 UTC

Sole Integration adopted native `1ce68ccd528df49d8fddd62ad2b499e3f520379c` → `3d71662edf9f24a62fe4e87cddc18cd2a2dc0b3d` at `0b22889ba2bebcdacc04e92654c03f2245949512`, shared parent `13e5cea7`. Six frozen paths contain four exact native files and complete current README/index plus native suffixes. Integration delivered the actual SHA to GPU and Planner once. Status: **merged; integration validation pending**.

Preserved author build repairs and the one CPU/source/file/cold flow qualify source availability. Current integrated build/flow and actual device, shader, pipeline, render, pixels, physical picking, fallback, loss and hardware cleanup remain unrun. The original target policy denial remains; #1512 and milestone1 stay open. Default selection and WebGL2 remain unchanged. No consumer display, release or duration claim follows.

## Root native code checkpoint — 2026-10-11 08:34 UTC

[#1512 immutable native receipt](https://github.com/barocss/barocss/issues/1512#issuecomment-6107226372) is source/build/CPU-file-qualified at `1ce68ccd528df49d8fddd62ad2b499e3f520379c` → `3d71662edf9f24a62fe4e87cddc18cd2a2dc0b3d`. Root's bounded read-only audit matched six exact native pins and 11 evidence artifacts. FIRST build exit2 remains preserved; narrow repairs and final build passed. FIRST syntax and one actual source/emitted/original-file/cold flow passed: 10 admissions, 34 refusals, getter0, two raw reflections, DOM reads0, 153 exports, nine type names and six cold rows. Result125050B SHA `9f4637564e181145f84c07fb5553e44809b0909439bb9fcf68020448a486f8e4` is retained. Static layout/light/lifecycle findings are not GPU execution failures.

Source implements the bounded WGSL/layout/preparation/async backend path and explicit startup fallback, but device/shader/pipeline/render/pixels/physical picking/fallback/loss/owned hardware cleanup remain UNRUN. Original52215 policy-verification denial remains unchanged. Native author delivered the immutable delta to sole Integration once; fixed adoption is separate. **Keep #1512 and milestone1 OPEN, preserve WebGL2 and default selection, and do not claim actual WebGPU completion.** No new Issue or proof replay is needed.

## Root direction checkpoint — first WebGPU profile frozen, 2026-10-11 08:24 UTC

The GPU owner froze [#1512's before-code contract](https://github.com/barocss/barocss/issues/1512#issuecomment-6107094962), published as [GPU-WebGPU-Primitive-Vertical-Contract](https://github.com/barocss/barocss/wiki/GPU-WebGPU-Primitive-Vertical-Contract). Exact native parent is `1ce68ccd528df49d8fddd62ad2b499e3f520379c`; six isolated GPU/example paths are claimed. One genuine saved rational Surface uses the existing native compiler/tessellator, `qualified-v2` common frame, numeric MeshMaterialIR, camera and MeshLighting. The first route includes WGSL/layout, transactional runtime, color/identity attachments and pixel selection. Other profiles refuse explicitly; this does not deliver all renderers or texture/EngineUV parity.

Actual browser qualification is currently blocked: the owner reports the original `http://127.0.0.1:52215/` IAB getTab request failed because the admin-enforced policy could not be verified and access was not granted. No device query or screen proof was obtained. This is an access-verification failure, not evidence of deliberate administrator blocking, a global browser outage or a product backend defect. Preserve the failed request and previous successful WebGL2 receipts. No alternate tool/browser/origin/port or retry before actual access resolution. Native implementation and affected build/CPU/file work continue; their success cannot complete the real WebGPU milestone.

The concrete work breakdown is typed WGSL lowering; shared preparation/platform and transactional runtime; additive exports/docs; one source/file/cold qualifier; then actual device/screen/WebGL2 comparison. Duration remains unknown pending real device/browser admission. Startup auto fallback is distinct from device-loss switching; the latter is terminal lost in this first profile. Default selection remains unchanged until required proof. GPU and sole Integration remain essential; no concrete contention warrants another pause. Current product Integration is `d67243aa`; current integrated #1254/#674 acceptance remains UNRUN.

## Owner authorization and current fixed source

The human's latest direct request, supplied through supported relay 01a11fb1-73a6-70ca-8fde-642ed49db082 on 2026-10-11, makes WebGPU implementation the highest priority. The target is WebGPU first with explicit WebGL2 fallback. This supersedes the earlier later-planned WebGPU position; it does not claim implementation or permit deletion of WebGL2.

Current local Integration is `1ce68ccd528df49d8fddd62ad2b499e3f520379c`, including native #1508 `ff2934dd89f806e846babb04626ffa645da5a4b5`. Its compiler/IR/trusted GLSL text is available, not WebGPU, texture resource join or pixels. #1507 remains design/reference assessment; this implementation has its own Issue and milestone.

## Existing owners and first vertical milestone

Execute GPU owns backend algorithms, typed lowering/WGSL and isolated GPU source. GPU selects and freezes the smallest viable existing scene/profile from exact current source immediately; it may create linked disjoint implementation children. Reuse common documents, authored scene/material data and validated typed IR; no compiler/renderer fork in editors. Execute Integration remains the sole serial shared/root/lock/policy writer and reconciles exact immutable native deltas once. Planner owns Issues/Wiki/state and read-only audits.

First milestone requires an existing genuine saved scene through common IR → trusted WGSL → actual WebGPU rendering on a declared supported device/browser, parameter updates and a bounded camera/selection/material/light path that reuses the same authored scene. GPU must declare its admitted profiles and unsupported features before code; the first bounded vertical route is not all renderers/CAD Surface UV/texture/mesh/PBR parity. Freeze exact files/API/lowering/bindings/layout/numeric/color/coordinate/ownership limits and one actual author flow.

Affected build plus real GPU/screen evidence must compare the same scene with the preserved WebGL2 baseline: declared feature/numeric tolerance, initialization and resource cleanup, and a bounded failure/recovery witness. Source compilation alone does not complete the backend. Default selection switches only after required feature/limit/initialization evidence exists. Unsupported features must refuse or explicitly select an admitted WebGL2 fallback, never silently disappear. Startup fallback and device-loss-time switching are separate contracts; the latter is not inferred from the former.

## Work preservation and concurrency decision

Keep GPU and sole Integration active. Keep the existing 3D owners active during first scope selection; no concrete contention measurement currently justifies a wider pause. The owner conditionally authorizes pausing nonessential Executes if actual workload/contention warrants it. Before any such pause, preserve each dirty path, native/adopted parent/child, build/actual-flow/unrun stages, processes and resume condition at a safe boundary. Do not reset/revert/archive active edits. Coordinate only necessary provider/interface dependencies; no blanket shutdown.

Render, Render Stream, UI Runtime and UI Compiler remain owner-paused. CAD129 requirements/eight stages and other active claims remain. Render Editor is not the paused Render role. Existing denials #874/#908 and other proof restrictions remain; no alternate-target bypass, new permanent owner, paid/auth changes, publication or release.

## Estimate and acceptance stages

A grounded duration is currently unavailable: the exact first source/profile, WGSL lowering scope, admitted device/browser limits, actual runtime access and reuse seams must be assessed by GPU. Ask for a bounded work breakdown and actual dependency/blocker evidence with its first owner acknowledgment. Do not give a calendar promise before this review.

Track native implemented, locally merged, actual GPU qualified, named consumer display and release separately. Merge available code and immediately notify exact scope/SHA; current integrated global/file/recovery acceptance remains in #1254/#674. The newly requested bounded actual WebGPU milestone is authorized; unrelated broad repository/numerical/performance/parity campaigns remain deferred.

## Implementation tracking and activation

Implementation [#1512](https://github.com/barocss/barocss/issues/1512), [milestone1](https://github.com/barocss/barocss/milestone/1). Existing GPU owner acknowledged the priority and published the exact first profile, six files and APIs in contract receipt6107094962. Isolated implementation is active; affected build, CPU/file qualification and actual WebGPU device/screen qualification remain pending. A duration estimate is unavailable until actual browser/device admission is established. This is not implemented or GPU-qualified. #1184 prior preparation/evidence is retained. Keep GPU and sole Integration plus existing ten 3D lanes active until concrete contention justifies a safe optional pause. Existing four non3D owner-pauses remain. Duration is unknown before exact scope/device/browser admission; no calendar promise. The first handoff's #undefined field mismatch was corrected once to #1512; no duplicate Issue was created.
