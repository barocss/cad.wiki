## 현재 Material 구현 경계 · 2026-10-11

이 체크포인트가 아래의 오래된 pending/later 표시를 대체합니다. 기존 문법·수치·소유권·실패 유지 계약은 그대로 보존합니다.

| 범위 | 현재 상태 | 남아 있는 사용자 결과와 근거 |
| --- | --- | --- |
| float/color 함수 | #1454/#1456 소스가 채택됐습니다. #1456 채택은 363f583c입니다. | 예전 pending #1454 문구는 이력입니다. [#1456](https://github.com/barocss/barocss/issues/1456) |
| select / CPU sampler | #1498 d3af43cf와 #1502 23321ac5가 채택됐으며 sampler의 select 의존성은 해소됐습니다. | CPU discrete sampler 결과를 실제 texture GPU 결과로 확대하지 않습니다. [#1502](https://github.com/barocss/barocss/issues/1502) |
| EngineUV sampler | #1508 compiler/IR/trusted shader source가 1ce68ccd로 채택됐습니다. | Resource join은 NOT STARTED이며 #1512 우선순위 때문에 보류입니다. Runtime·consumer·픽셀 완료가 아닙니다. [#1508](https://github.com/barocss/barocss/issues/1508) |
| 제품·편집기 방향 | #1507의 두 담당자 assessment가 완료됐습니다. 기존 고정 WebGL2 기준선은 과거 증거로 유지됩니다. | Internal workspace first는 추천이며 제품 승인 결과가 아닙니다. 빠진 material preview/cancel 계약을 먼저 유한하게 정합니다. [#1507](https://github.com/barocss/barocss/issues/1507) |

다음 화면 결과는 [#1512](https://github.com/barocss/barocss/issues/1512)의 원래 단일 Surface에서 amount=0.75 변경·선언된 픽셀 비교·잘못된 프레임 후 유지 증거를 확정하는 것입니다. 사람의 초기 화면·선택 성공만 확인됐으며 자동 접근 정책 거부와 후속 JSON 대기는 남아 있습니다. WebGPU-later라는 과거 순서는 [현재 WebGPU 계획](GPU-WebGPU-First-Implementation-Plan)으로 대체합니다.

저장한 재질의 source/IR, resource binding, 실제 GPU, 명명된 consumer, 현재 통합 #1254/#674 수용은 각 단계의 정확한 증거로만 판정합니다. 모듈은 독립적으로 작업을 선택하고 Integration은 immutable delta를 직렬 채택하여 즉시 알립니다. 현재 문서 정리는 runtime 실행이나 default 변경이 아닙니다.

---

# GPU authored opaque material requirements

## Actual language support and extension stages — 2026-10-11

[Own language expansion roadmap](https://github.com/barocss/barocss/wiki/Own-3D-Language-Expansion-Roadmap) separates completed779/975/1305 uniform/local/scalar-colour expressions from new requirements. Float min/max/default, immutable float/colour locals and existing mix/smoothstep/math are reused. General authored vectors/unit types, user functions, noise, material texture-sampling expressions and layer/value-selection language need new exact contracts. Colour is not automatically a geometric vector; vec2 GLSL varying is not an authored type system.

Reuse1184 texture ownership/sampling before syntax; freeze seed/domain/numeric/work for noise, acyclic functions and expansion ranges, colour-mask versus BSDF composition and explicit selection evaluation. No binary64/Float32 bit parity or lazy evaluation promise. Active1449 trusted source ABI and1445 authored lights retain their scopes; compiler/source proofs do not qualify link/frame/pixels. Existing original graphics denial and consumer stages remain separate.

## Current prototype integration — 2026-10-08

[#779 is CLOSED](https://github.com/barocss/barocss/issues/779#issuecomment-6061632622), locally integrated at `fa474b382fbb1cdbc158622eddadbcf145706aff`. Exact native range `90c6c49173fa101dedea20f9ffd22b7a6bb1adde` -> `265e6718050d73405a0629090d842ff9ea0ba928` was adopted once. This is the GPU-owned CSS-shaped opaque material/compiler profile on the existing **MeshRenderer**, with `setMaterial`; no separate Shader Work/package or second renderer was created.

The affected GPU build and compiled DOM-free source -> typed IR -> JSON reimport -> trusted lowering probe passed. One actual rational Surface/WebGL2 flow at caller time0/1/2 returned center RGB `[130,81,76]`, `[178,101,25]`, `[130,81,76]`, matching independently specified linear mix/lighting/gamma22 expectations. Native source, signed zero, packet/UV/IDs and uploaded positions/normals/indices stayed intact. Source/IR/uniform refusals and an injected program allocation failure retained accepted state; `setMaterial(null)` restored exact old shader/pixels. Disposal left zero tracked owned resources. The only console error was collector favicon404; this is functional local proof, not hardware/color/performance certification.

Current usage and exact frozen syntax/API/limits: [GPU compiler pipeline](GPU-Compiler-Pipeline) and the #779 claim/receipt. The old grammar/caps below are original proposals, not a substitute for the implemented contract. The initial profile refuses unsupported selection-highlight/overlay combinations; Curve/compound/Viewer/Canvas materials, texture/UV access, deformation, PBR/shadows/postprocessing and WGSL are not implied. Host clock/uniform ownership and native/display boundaries remain explicit. Full validation/publication are separate.

## Current consumer adoption boundary

| Consumer | Actual support and next Issue |
|---|---|
| Single MeshRenderer | #779 locally integrated; opaque caller-owned material/clock/uniform Surface flow actually exercised. |
| Qualified primitive v2 / viewport | [#837](https://github.com/barocss/barocss/issues/837#issuecomment-6063828723) is closed and locally integrated at `6522ef2e9601eb1c38dccdbd45e0e752dd8ee4f8`, with final browser-page repair `386a018982c5bbcc7a57282a06fb5d188801953f`; merged-head WebGL2 proof includes one qualified Surface binding, exact default reset and refusal retention. Public `setMaterial(ref, binding|null)` and copied `materials` are available. Successful whole-scene `update` resets bindings. |
| Viewer / Part editor | GPU-owned [#868](https://github.com/barocss/barocss/issues/868#issuecomment-6065810098) is CLOSED and locally integrated at `af28c0e0ce73183a5402879f09d7761a0a603231`, with public atomic `PrimitiveSceneFrameV0`/`updateFrame` and actual merged-head material/particle WebGL2 proof. Viewer-owned [#869](https://github.com/barocss/barocss/issues/869#issuecomment-6066510816) froze its contract before code, then integrated its bounded consumer at local `develop` merge `68216ed3789bc3c0f4440dc1d605cae30142c37a` with merged-head Chromium/WebGL2 proof. #869 is CLOSED. Native measurements/source/docs remain separate from appearance; remote push and publication are unclaimed. |

[Viewer #880](https://github.com/barocss/barocss/issues/880#issuecomment-6066908656) froze an additive 1..4 qualified Surface binding consumer against the already integrated GPU #837/#868 APIs and closed Viewer #869. Two different source aliases may share an original Surface ID; Viewer retains bindings by the full qualified pair. The clean native author `5e877a22` was locally integrated at `3918e50e4b9ec49279b66a2269a12c15ebf14dad`. Merged-head Viewer build, actual two-source Chromium/WebGL2 materials and #869 one-Surface/Physics compatibility flow passed. #880 is CLOSED; remote push and publication are unclaimed. The [Viewer Wiki](Viewer-v0-Contract) keeps the exact copied multi-binding query, unique-binding compatibility field and selection/visibility/refusal/lifecycle policy.
| Curves / Canvas2D / other profiles | Not established by #779. A real consumer/profile/contract is needed; no automatic shared grammar, UV/PBR/deformation or all-renderer claim. |

The #837 merged-head GPU build and one actual headed HTTP/source/API/WebGL2 flow passed. Two native Surfaces with the same native ID used distinct qualified model references; only one received the material. Caller times 0/1/2 produced expected and actual RGB `[130,81,76]`, `[178,101,25]`, `[130,81,76]`; the other Surface and Line stayed unchanged. Native source/references/UV and geometry uploads stayed intact. Copied material query, invalid reference/Curve/IR/uniform/overlay refusal, injected program-allocation failure, null restore, whole-scene reset, resize, clear/restore and zero tracked resources after disposal were observed. Full-frame restaging is the admitted implementation; reuse/performance, textures/PBR and Viewer adoption remain separate. No new Shader Work/package, broad validation or publication follows. The primitive target has no selection/highlight/edge overlay API.


## Original planning record — preserved history

# GPU authored opaque material requirements

Status: **planned candidate**, [#779](https://github.com/barocss/barocss/issues/779). No authored material parser/runtime is implemented by this page. [#744 assessment](https://github.com/barocss/barocss/issues/744#issuecomment-6057703382) distinguishes existing shader generation/execution from the missing authored language. The owner confirmed Shader execution can remain GPU-owned. No new Execute Shader or package is created.

## Product scenario and ownership

A host uses an actual native rational Surface, compiles CSS-shaped opaque material input and updates declared time/color uniforms. Native source, original IDs, coefficients, domains/UV, positions/normals and camera remain unchanged. GPU already owns shader generation, compile/link/draw and resource staging. CPU language compilation remains separate from GL allocation inside the GPU package. Host time is explicit; no player or hidden clock is part of this feature.

GPU selects this candidate through its own Issue order. [Sketch authoring #547](https://github.com/barocss/barocss/issues/547) remains independently selected work, with current native/document/ref and empty viewport #763 dependencies; this candidate does not interrupt or order it.

## Decisions required before implementation

| Boundary | Required frozen decision |
|---|---|
| Source/API/IR | Exact exported signatures, CSS-shaped grammar, ranged diagnostics, versioned opaque material profile, typed expressions, uniform layout and validation of imported/forged IR. Source snippets remain proposals until the implementing Issue freezes them. |
| Target interface | Current Surface/mesh position and normal attributes. Native packet parameters are not material UV varyings. Curves retain their current line material. |
| Color | Declare linear expression and existing legacy gamma2.2 conversion/lighting stages exactly once. Absent material preserves current default behavior. No CSS Color4, exact sRGB or PBR certification. |
| Numeric work | Proposed 64KiB source, 16 uniforms and 256 nodes plus an author-declared depth/range policy. Conservative finite float32 intermediate bounds, explicit caller uniform defaults/ranges and output color admission; no implicit unsafe coercion. |
| Ownership/lifecycle | Owned CPU snapshots/GC; GPU owns staged programs/uniform uploads/framebuffer/native buffers. Invalid source/type/IR/uniform/range/program/resource candidates retain prior accepted state and release candidate-only resources. No CAD mutation. |

The proposed first expression subset is literals/declared uniforms with bounded arithmetic, sin/cos/mix/clamp. Variable division awaits a nonzero/range rule. Opaque alpha1 only. No raw GLSL escape, eval, loops, imports, callbacks, textures/samplers, UV access, vertex deformation, PBR/shadows/postprocessing or WGSL/WebGPU support is promised. Exact syntax and capacities are not accepted product API yet.

## One actual prototype checkpoint

Freeze the exact clean parent, public consumer and commands in #779 before code. Use the affected GPU library build, compiled Node CPU source-to-IR probe without DOM/WebGL and one GPU-owned source/API/browser script. One short real Surface flow observes trusted CPU lowering into existing WebGL2 compile/link/draw, caller time0/1/2 with independently declared color expectations, default path/native buffer retention, actual invalid candidates and resource disposal. Record only failures actually exercised. Native implementation, serial Integration, later Viewer/Canvas adoption and deeper color/numerical/resource quality remain separate receipts.

Integration alone adopts immutable deltas. Broader unit/readers/packed/archive/parity/check/workspace/gallery/Review/performance campaigns remain deferred. No product push/PR/npm/deploy/release, dependency download, additional Work/schedule or standalone compiler package follows from this planning card.

## Navigation

[Family Product Vision](3D-Library-Product-Vision) · [GPU compiler](GPU-Compiler-Pipeline) · [GPU lifecycle manual](GPU-Manual-Rendering-and-Lifecycle). The author updates exact syntax/API/examples/limits and stages from implementation evidence; this planning page provides no runtime proof.

## Atomic GPU frame integrated — #868

[Actual Integration receipt](https://github.com/barocss/barocss/issues/868#issuecomment-6065810098) at `af28c0e0ce73183a5402879f09d7761a0a603231` records native range `589d08cc0ab5bb6c9a3d2082c7d465be2fc4565e` → `0992339049963da3a5b1bffa8b1218503ff96a1d`, adopted once across seven owned paths. Affected GPU build and one compiled source/CAD/WebGL2 flow passed: two qualified same-ID Surfaces and one native Line, explicit material/camera/pose/256-point layer, copied frame query, candidate-scene namespace bindings, forged/ref/getter/program-failure retention, explicit particle clear, legacy material reset, empty/restore/resize/disposal. All seven tracked GPU resource classes ended at zero.

The complete-frame API requires exactly version, scene, options, particles and materials. Material/particle state is explicit; no inferred carry to another namespace. Full-frame restaging remains the implementation, not buffer-reuse or performance certification. Viewer #869 is now a real consumer dependency with an integrated backend, but its own API/selection-feedback/clock/lifecycle and actual adoption receipt remain separate. The planning record below preceded code and does not override the actual #868 contract.

## Planned camera-persistent Viewer appearance

Source inspection confirms qualified primitive `update` prepares new primitives without material bindings, while Viewer `present` calls it for camera/pose/visibility. A post-presentation `setMaterial` is a second transaction. #868 freezes one public complete-frame scene/options/particles/materials path with candidate-scene reference validation, staged program failure retention and unchanged legacy reset semantics. #869 carries accepted copied appearance through that path and must preserve selection feedback or explicitly refuse unsupported highlight combinations. Material time remains caller-owned; native source/IDs/UV/measurement remain unchanged. One affected build and actual compiled/WebGL2 flow per owner; no new renderer/parser/Shader package/Work, implicit target support, broad campaign or publication.

## Current independent material-language backlog — 2026-10-09

[#974](https://github.com/barocss/barocss/issues/974) adds opaque #RGB authoring normalized to existing color IR and identical trusted lowering. [#975](https://github.com/barocss/barocss/issues/975) freezes typed immutable local expressions with canonical inlining and honest expansion budgets. GPU-owned source/API/file compiler acceptance executes without DOM/WebGL; it is not a browser workaround or renderer claim.

The old missing independent cards were a backlog gap, not absence of the language engine. Same-target #908/#874 native WebGL2 completion after owner restoration is separately tracked; #941 still needs accepted #908 integration. See [GPU roadmap](GPU-Product-Roadmap). Existing source/IR/renderer evidence is preserved.

## Actual shorthand compiler API boundary — #974

[Native974receipt](https://github.com/barocss/barocss/issues/974#issuecomment-6079181993) records clean `d1a6cd97dbe51c5f30d85a367547ccb1b8281ced` → `73c895bd1ca5a3747aa693a53ce46d4326704021`. First Node22 GPU build passed; first actual flow failed on the prepared public-export premise. Package index exports `compileMeshMaterial`, `validateMeshMaterialIR`, `lowerMeshMaterial` and binding type; `validateMeshMaterialBinding` is an internal compiled helper. The repaired five-case/15-refusal source/file flow passed after correcting only that harness import. Public compiler/IR/lowering proof and internal binding witness are distinct. No new package export, renderer branch or actual shorthand pixel claim was introduced. Integration acceptance remains separate. #975 is the next author-selected typed-local-expression scope.
