# GPU product and implementation roadmap

Checked: 2026-10-09. Owner: Execute GPU. Family: [#660](https://github.com/barocss/barocss/issues/660). GPU maintains this roadmap and its bounded Issue contracts directly. The owner authorizes immediate continuation after each completed Issue and parallel agents with separate path ownership. Planner receives a notice when GPU creates an Issue; Planner approval or queue order is not an implementation gate.

The product outcome is a reusable own GPU library that can compile bounded source, render admitted original geometry, preserve qualified native identity and retain an accepted frame when an update fails. Editor tools and Viewer/Loader adoption use those public contracts. This page does not claim a complete commercial CAD renderer or feature parity with another engine.

Read the [family specification](3D-Library-Specification), [capability map](3D-Capability-Issue-Map), [product vision](3D-Library-Product-Vision), [GPU manual](GPU-Manual), [compiler pipeline](GPU-Compiler-Pipeline) and each exact Issue contract together. Historical local gallery URLs, older sole-GPU integration rules and older pending statuses are retained history. Exact later receipts establish current stages.

## 1. Current evidence and stage ledger

| Capability | Native implementation and functional evidence | Local Integration | Consumer and publication boundary |
|---|---|---|---|
| Planar Boolean CPU buffers, #891 | Original triangles and true boundaries; completed saved-file/API flow | Accepted; completed foundation | CPU preparation, not a renderer certificate |
| Complete native Shell CPU buffers, [#904](https://github.com/barocss/barocss/issues/904) | `e2404fb9e087460f3196e0eed9e975f58d88817a`; actual native files and copied typed buffers | `60734bb81999163918078e9461e6345a15344fef`; [acceptance](https://github.com/barocss/barocss/issues/904#issuecomment-6071591049) | CPU preparation only |
| Own filled Shell renderer, [#908](https://github.com/barocss/barocss/issues/908) | `1c3a8a2cc99fb4beb6876b9e6a40092695385782`; authentic five-file actual GL flow passed | `38ff3bcc1bfa16aa979e80f050cf8a36ed152892`; [acceptance](https://github.com/barocss/barocss/issues/908#issuecomment-6079171142); CLOSED | Available dependency for #941; no implied Viewer/Loader adoption or release |
| Selected assembly consumer, [#874](https://github.com/barocss/barocss/issues/874) | `b8fd90668c6408601932588e8947364de22e1980`; actual four selected instances from six native instances, six GL captures | `5e79457b37817d2a855940ab9b15b1c351e5be4d`; [acceptance](https://github.com/barocss/barocss/issues/874#issuecomment-6079202709); CLOSED | Bounded example consumer; not 32-instance capacity, mates or another module's adoption |
| Opaque material shorthand, [#974](https://github.com/barocss/barocss/issues/974) | `73c895bd1ca5a3747aa693a53ce46d4326704021`, parent `d1a6cd97dbe51c5f30d85a367547ccb1b8281ced`; [CPU completion](https://github.com/barocss/barocss/issues/974#issuecomment-6079181993): five fixtures, 15 refusals | `2b1ebab4bed2f8c56f146e1a7a3c652d4a2b0c21`; [acceptance](https://github.com/barocss/barocss/issues/974#issuecomment-6079333498); CLOSED | CPU compiler acceptance, not new material pixels |
| Typed compile-time material locals, [#975](https://github.com/barocss/barocss/issues/975) | `1c5c8ff805c6198ab39a55cadb318fbb6670886c`, parent `5e79457b37817d2a855940ab9b15b1c351e5be4d`; [CPU completion](https://github.com/barocss/barocss/issues/975#issuecomment-6079283466): four fixtures, 20 refusals | `a1c89e604287d1204a8f6c1c7ad66f6507cbc759`; [acceptance](https://github.com/barocss/barocss/issues/975#issuecomment-6079363842); CLOSED | CPU authoring only; shorthand preserved on the adopted parser |
| Qualified native Shell scene, [#941](https://github.com/barocss/barocss/issues/941) | Native functional COMPLETE, `2c7c00dce40390e834ec40b85f3490ba9797e550` → `abe3b5076dbf7d99049604b7c780618a8e8a5fed`; [actual receipt](https://github.com/barocss/barocss/issues/941#issuecomment-6079499385) | CLOSED, local `5009d18b871d1178e5655be39fcaddaddcd86061`; [Integration receipt](https://github.com/barocss/barocss/issues/941#issuecomment-6079601746). Affected build and actual same-target WebGL2 nine cases/six refusals passed | One through four complete native leaves sharing one depth scene; Viewer/Loader adoption separate |

The prior #874 access error said policy verification failed. It did not prove deliberate administrator blocking. After the owner's permission change and app reopen, actual access succeeded at the same `http://127.0.0.1:52215/` in-app target. #908 and #874 now have separate native and adopted-head actual receipts. Preserve the prior denial and first failures as history; do not repeat completed flows solely to update this page.

#908's adopted flow recorded material pixels 8740/11816/6752/0/9388 for union/hole/separated Shells/empty/distance edit. True-edge pixels, uploads, camera/resize, refused updates, context loss and double disposal passed; all seven tracked resource classes ended at zero. These are bounded runtime observations, not hidden-line certification or a performance campaign. #874 recorded GL0, actual uploads, qualified instance retention and resource cleanup0 across its six captures.

## 2. Completed foundations to reuse

- Source syntax, parser, semantic compiler, diagnostics and trusted generated shaders: [scene language](GPU-Manual-Scene-Language), [compiler and diagnostics](GPU-Manual-Compiler-and-Diagnostics). A new native geometry provider does not automatically add source grammar.
- Mixed primitives and native Curve samples: #679 and #725. Preserve original coefficients, domains and source separately from display samples; sampling-v1 has its own complete validator.
- Explicit mesh camera and ambient/directional lighting: #717. Reuse actual compatible shader and camera helpers.
- Bounded opaque material compiler and qualified Surface consumption: #779 and #837. These do not automatically provide per-Shell material binding.
- Atomic complete primitive frames and particle display: #868 and #850. Their DTO, pose, work and resource budgets do not extend implicitly to Shell scenes.
- Camera/orbit and resource lifecycle: [camera manual](GPU-Manual-Cameras-and-Orbit), [lifecycle manual](GPU-Manual-Rendering-and-Lifecycle). New scene types still need their own short actual acceptance.

Before adding a capability, inspect these contracts and try the relevant existing public composition. Add the smallest evidenced gap; do not replace a working compiler, renderer or CAD kernel.

## 3. Shared data and compatibility rules

| Subject | Required contract |
|---|---|
| Native authority | Retain exact source, binary64 coordinates/control coefficients, weights, knots, original IDs and native parameter domains. GPU display state never becomes CAD authority. |
| Shell topology | Retain face/Shell/Curve identity, true global edge paths and adjacent-face bindings. Per-face dimensionless UV is native parameter data, not automatically a material texture coordinate. Do not weld native vertices or label triangulation diagonals as CAD edges. |
| Frame and units | #896/#904/#908 use original XYZ/mm, with one explicit positive display scale and translation. A host adapter must declare a different axis convention; do not silently retag a PreviewPacket or use the separate `part-xyz` mapping for this profile. |
| Display arrays | Float32 positions/normals/edge samples and Uint16 indices are derived copies. Refuse unsafe range or collapsed display geometry. Caller array mutation must not alter accepted CPU authority or GL state. |
| Qualified identity | Repeated native IDs across graphs/assets/leaves require explicit qualified ownership. Source revision, feature/output slot, native IDs and display selection identity are distinct; persistent topology naming is not implied. |
| Versions | Source, Model, sampling, PreviewPacket, material IR, scene DTO and document/file versions are independent. Validate the actual version/profile; never normalize incompatibility by relabeling data. |
| Ownership and failure | Validate whole admitted input before replacement. Freeze/copy accepted metadata; stage candidates; retain accepted scene/frame/options on refused update; release staged resources; context loss preserves documented CPU data and refuses GL work; disposal is idempotent. |
| Budgets | Freeze per-entry and aggregate native observation, vertex/triangle/edge, scene count, expansion depth/work and accepted-plus-staged GL handle budgets. Count real work; no silent truncation, hidden alias or unlimited expansion. Handle counts are not measured memory or throughput. |
| Errors | State public error classes/codes and source ranges where relevant. No invented public function, implicit fallback, arbitrary callback or partial acceptance. |

Current complete single-Shell limits are 384 vertices, 288 triangles, 192 true paths, 80 faces and eight Shells; empty is genuine empty geometry. Current primitive scenes accept at most four entries. #958 native affine Curves admit degrees1..5, but current wide GPU sampling supports degree1..3. #964 complete patterns can have five geometries; the four-entry scene cannot claim a complete five-member pattern or silently drop its fifth. These are actual boundaries, not automatic reasons to add another kernel.

## 4. Phase A — source authoring with existing trusted lowering

**Deliverable:** admitted source → typed immutable IR → trusted lowering, with exact source/diagnostics and bounded work. Native CPU authoring acceptance can complete independently of a browser renderer task.

**Current cards:** #974 shorthand and #975 locals are native-complete and separately adopted under the exact receipts above. The [material requirements](GPU-Material-Authoring-Requirements) and [exact locals specification](GPU-Material-Locals) define their scope.

**Active runtime consumer:** GPU created and claimed [#989](https://github.com/barocss/barocss/issues/989) on exact clean integrated parent `7e4e7c7da32b2c3cfb99f2d7e4b5cc32f11cddd9`, with [before-code claim6080181081](https://github.com/barocss/barocss/issues/989#issuecomment-6080181081). The [material authoring consumer specification](GPU-Material-Authoring-Consumer) freezes one example plus three authored fixtures, using existing qualified #837 Surface material APIs and integrated #974/#975 compiler support. It introduces no kernel, public API, native editing or document authority. Native authored Source0 rational Surface/coefficients/UV/IDs remain separate from editable material source and caller-owned dimensionless amount. Combined shorthand-plus-locals source UI/GL adoption is still unrun; implementation/actual acceptance are pending. Planner received only the new Issue notice.

**#989 acceptance:** an editable source page applies/reset source and amount through the same real host functions used by Run. Authored local shorthand source is compared with its old inline equivalent, cold-reopened IR validated, and actual original Surface rendered at amount0/0.5/1 under explicit ambient lighting. Independent gamma-decoded color interpolation, source edit, native uploads/identity retention, diagnostic/forged-IR/out-of-range/injected-program refusal, exact native-default reset and double disposal establish the bounded consumer. Accepted host metadata commits only after successful GPU update; pending text remains separate. Runtime/browser logs must be collected before closing the temporary tab. Only the owned example syntax/generated-browser build plus this actual flow is required; unchanged packages need no extra build campaign.

- #974 accepts opaque `#RGB` and `#RRGGBB`, normalizes to existing uppercase six-digit IR and applies existing gamma2.2 decoding once. Original source/ranges remain exact. No alpha, named colors, CSS Color4 compliance or new GL branch.
- #975 accepts zero through16 source-ordered typed `@let` definitions after uniforms and before the fragment. ASCII names1..32, no collision/forward/self/cyclic references. Definitions and every full reference expansion count the same256 compile-work budget; expanded depth16. Locals inline existing expressions and create no public IR field, uniform slot or runtime branch.
- Public compiler APIs remain `compileMeshMaterial`, `validateMeshMaterialIR` and `lowerMeshMaterial`. `MeshMaterialBinding` is a public type; the binding validator function remains internal compiled code. Do not describe its internal witness as a public export.
- Existing material limits remain source64KiB UTF8/tokens4096/uniforms16/nodes256/depth16/intermediate ±1e6/sin-cos inputs ±1000/own-data8192 values-depth24. Materials are dimensionless, not native CAD coordinates or measurements.

**Acceptance scenario:** after the affected GPU build, a Node22 manifest-resolved compiled public entry compiles saved source fixtures, compares final typed expression/uniform layout/lowering with equivalent original inline source, serializes complete IR, cold-reopens through source reconstruction, and rejects malformed/forged/getter inputs without changing accepted data. Record public and internal entry hashes separately.

**Evidence:** #974 first flow exited1 because the harness assumed a nonexistent public binding function. The example alone was repaired to name the real internal path/hash; repaired flow exited0 with15 refusals/getterCalls0. #975 build and flow both exited0 on the first run; four fixtures and20 refusals/getterCalls0. Preserve those histories.

**Integration result:** #974 adopted build/flow passed first exit0. #975 first merge stopped on adjacent README additions; mechanical reconciliation kept both paragraphs. Compiler source merged automatically. Its adopted build/locals flow passed first exit0, and the existing shorthand flow ran once to resolve the concrete same-parser merge risk (five fixtures/15 refusals passed). Both parser capabilities are retained at `a1c89e604287d1204a8f6c1c7ad66f6507cbc759`; a novel combined source fixture or new rendered adoption is not implied.

**Next gate:** a later authoring card must cite a concrete source use case or diagnostic gap; do not invent grammar merely to fill the queue. New consumer or API claims need their own bounded actual flow, not another broad compiler campaign.

## 5. Phase B — qualified native Shells in one shared depth scene

**Deliverable:** #941 renders one through four complete native #896 meshes on one canvas/context with shared depth. Separate canvases do not meet this outcome. Reuse accepted #908 drawing and #904 CPU preparation.

**Dependencies:** #908 accepted at `38ff3bcc1bfa16aa979e80f050cf8a36ed152892`; native CAD [#927](https://github.com/barocss/barocss/issues/927#issuecomment-6074064937) integrated at `72f6e62a0990d134c94bde32d8329a17a923870c`. The actual current graph has `distances[]` and `summary.extrusions[]`, with no singular first-output alias. Loader #928 owns its separate graph/external-target consumption.

**Frozen current contract:** [claim6079350439](https://github.com/barocss/barocss/issues/941#issuecomment-6079350439) fixes exact clean parent `2c7c00dce40390e834ec40b85f3490ba9797e550` and owned input/renderer/index/README/example paths. Public `mountBooleanShellScene` / `BooleanShellSceneRenderer` are implemented and locally accepted under the native and Integration receipts above. DTO is exact `schema:barocss-gpu-boolean-shell-scene`, version0, dense0..4 entries. Each entry supplies complete native input, explicit color/edges and `{graphId,graphRevision,featureId,outputSlotId}`; IDs are case-sensitive ASCII1..64 and revision a safe nonnegative integer. Whole qualified tuples are distinct. GPU validates admission but the caller owns actual graph-to-leaf association.

Options require explicit camera, mm conversion, translation/background and optional existing lighting. Entries retain all per-mesh limits; aggregate caps are1536 vertices/1152 triangles/768 paths/320 faces/32 Shells. Derived geometry arrays are at most77568 bytes across four maximal entries, excluding native/JS/framebuffer memory. Dimensions1..4096/area4194304. Accepted-plus-staged live handle caps: programs4/shaders4/VAOs16/buffers40/FBO2/textures2/renderbuffers2. Clear once, draw all opaque triangles before all enabled true paths in shared depth. Equal-depth ties retain explicit input order; no geometric certification.

Copied original entries/ref/native/appearance, options and aggregate bounds remain separate from private arrays. Empty scenes/all-empty entries have clear-frame semantics. Entire candidate admission/preparation precedes GL, and atomic scene/options/resize failure retains accepted state. Exact lifecycle, error and compatibility details remain in the frozen Issue; do not extend them implicitly.

**One acceptance scenario:** authentic current #927 authored files and hashes → actual CAD parse/evaluation → explicit qualified leaf selection → complete #896 meshes → compiled own GPU scene → actual WebGL2. Observe independently edited leaf heights, native identity/source retention, hole and separated Shells, genuine empty output and depth at overlap. A malformed entry or staged allocation failure must retain the full prior scene/frame/resources; disposal releases owned resources. Preserve first failures and any narrow repair.

**Limits:** complete admitted leaves, no union/welding, assembly pose, implicit first-leaf selection, graph mutation, topology certification or persistent naming. Aggregate capacities must be explicit and refuse over-budget scenes; the single-mesh limits must not be multiplied silently.

**Current completion:** five owned files at `abe3b5076dbf7d99049604b7c780618a8e8a5fed` supply the frozen public scene API. First affected build exited2 on TS2551 descriptor typing; one type annotation repaired it, then build exited0. The actual same-target WebGL2 flow passed on its first UI execution: nine cases, six refusals, original uploads/qualified identities retained. One depth clear and all triangles before all true-edge lines were observed. The nearest cap RGB[227,168,24] won in both forward and reversed whole-scene order; the farther cap alone was RGB[203,48,36]. Context-loss retention and double disposal ended with all seven resource classes0. The [native receipt](https://github.com/barocss/barocss/issues/941#issuecomment-6079499385) preserves exact inputs/hashes, first failures, actual outputs and unchanged single-mesh code. The immutable delta was handed to sole Integration and actual Viewer/Loader consumers once. Local Integration separately accepted #941 at `5009d18b871d1178e5655be39fcaddaddcd86061` in [receipt6079601746](https://github.com/barocss/barocss/issues/941#issuecomment-6079601746): first affected build and actual nine-case/six-refusal flow passed, with shared depth and cleanup0. Consumer adoption and publication remain separate and unclaimed here.

**Completed gate:** sole Integration adopted the exact native delta at `5009d18b` and recorded its affected build/actual same-target WebGL2 flow. GPU selects independent owned work; later named consumers retain their own contracts and receipts.

## 6. Phase C — true-edge and selection consumers

**Existing baseline:** #908 renders genuine global Curve paths as a sampled display edge layer. It does not provide certified hidden-line output, precise native hit testing or a full editor selection tool.

**Candidate need:** consume qualified display identity for Viewer/editor selection of a Shell leaf or true edge without losing native lineage. First inspect accepted #941 provenance and existing Viewer selection APIs. A Viewer facade/UI gap stays Viewer-owned; a missing backend observation is GPU-owned only when a real consumer cannot compose the public API.

**Dependencies and artifacts:** accepted #941 contract plus the named consumer query/selection contract, exact frame/identity mapping, error/ambiguity rules, result ownership and budgets. Create a bounded Issue only after identifying the missing public observation; no new picking API is promised here.

**One future acceptance scenario:** a named consumer opens an authentic two-leaf model whose native IDs overlap, selects an observed leaf/edge, reports correct qualified native lineage, then replaces the scene and rejects stale selection. Preserve native/source data and dispose. For certified geometry selection, CAD must first define the native query/tolerance contract; display pixels cannot certify it.

**Exit and limits:** the consumer receipt names supported selection granularity and its actual backend dependency. Sampled edges, approximate display picking and native topology queries remain separate capabilities. Full CAD selection semantics and engineering hidden-line quality remain in the capability map.

## 7. Phase D — material authoring consumed by native Shell scenes

**Candidate need:** explicitly bind an accepted bounded material to a qualified native Shell leaf while retaining source/geometry identity and atomic scene update behavior. #837 Surface material consumption is a precedent, not proof that #941 already supports it.

**Dependencies and artifacts:** accepted #941 scene, actual adopted #779/#974/#975 compiler profile, a concrete caller binding need, exact public versus internal exports, dimensionless material/uniform values, light/normal/camera semantics, source-version admission and aggregate shader/resource budgets. Inspect existing public composition first. GPU owns a missing backend binding; Viewer/Loader own their facade/file routing.

**One future acceptance scenario:** an authentic two-leaf scene gets two explicitly qualified bounded materials from real compiled source; one caller uniform changes only its selected leaf. Original F64/source/UV/native IDs stay unchanged. An invalid material/binding or staged shader failure retains the entire prior scene/frame and releases candidates. This would establish that exact consumer profile only.

**Limits and exit:** no textures, implicit UV mapping, PBR, arbitrary GLSL, alpha sorting, deformation or commercial color accuracy from the current opaque prototype. A concrete Issue and frozen contract are required before code; this phase is a direction, not an implemented API or automatic backlog card.

## 8. Native-complete derived cloth display

GPU [#979](https://github.com/barocss/barocss/issues/979) is native functional COMPLETE under [frozen claim6079665999](https://github.com/barocss/barocss/issues/979#issuecomment-6079665999), on exact clean parent `5009d18b871d1178e5655be39fcaddaddcd86061`. The [GPU cloth-layer specification](GPU-Cloth-Layer) retains that dated before-code contract and formats its exact API/frame/units/identity/budget limits. Native delta `5009d18b871d1178e5655be39fcaddaddcd86061` → `d576a7142fefbb59560295de85b4b0520b7ac747` has [actual receipt6080001598](https://github.com/barocss/barocss/issues/979#issuecomment-6080001598); local Integration is accepted at2503bbcb50d4fde992be45a9cf85d4838185bcda ([receipt6080295609](https://github.com/barocss/barocss/issues/979#issuecomment-6080295609)); actual Viewer/host adoption and publication remain separate. The private Integration consumer measured CPU submission p95 4.5ms and10008derived bytes; GPU execution time remains unmeasured. Physics #825 is numerical discovery, not a public cloth world: its actual selected-trial file contains original metre-space step0/60/240 arrays of867 coordinates. Public Physics world #978, Viewer bridge #980 and host #981 are separate stages. GPU may display these genuine saved arrays independently, without claiming those public consumers.

The additive `ClothLayerV0` contract preserves own dense binary64 plain arrays before private Float32 lowering, fixed289 vertices/512 triangles/1536 canonical indices and10008 derived array bytes. Simulation layer/context/revision/step tags are separate from CAD source/document/Surface/topology and native picking. The caller converts metre positions once to explicit scene units; GPU does not apply native scale/pose again. Derived normals, fixed opaque two-sided material, normal/F32 refusal, active-identity/nondecreasing-step/equal-step bit identity, reset/null clear and accepted-plus-staged resource bounds are frozen in the exact specification. `PrimitiveSceneFrameV1` adds a required explicit cloth field for whole-frame atomic native+materials+particles+cloth updates; exact FrameV0 stays intact and successful v0 replacement explicitly clears cloth. No new native scene schema or fake Surface packet is admitted.

Affected build passed first exit0. Saved825-array → public compiled own-GPU → shared-depth WebGL2 passed with10 captures/17 refusals, independent cloth front/back RGB[167,114,48]/[120,82,35] and native[51,204,77] with opposite near-occlusion controls, copied/uploaded original values/10008 bytes, frame compatibility and all handles0. The first runtime flow passed, but required console lookup happened after tab closure and failed. Narrow example listeners/favicon repair completed the same flow in run-2 with runtime/browser warning/error lists empty; that verification-order failure remains recorded. Preserve original CAD F64/source/control/UV/IDs and saved metre-space arrays independently. Current native-array/particle/material limits remain; complete accepted and staged live handle/byte caps are specified, not measured physical memory. No Physics replay, p95/performance campaign, new solver/kernel, tearing/deformable framework, native collision/topology certificate or release belongs to this card. The exact native delta is ready for sole Integration and actual consumers; GPU continues the next ready owned Issue. The next bounded runtime consumer of integrated #974/#975 shorthand-plus-locals is now [#989](https://github.com/barocss/barocss/issues/989), under its frozen contract in Phase A; no accepted rendered profile is claimed until its actual flow passes.

## 9. Responsibility and adoption map

| Owner | Writes and accepts within its lane |
|---|---|
| GPU | Compiler/backend/public GPU contracts and explicitly claimed examples in isolated checkouts; detailed GPU roadmap and bounded Issue cards. |
| CAD | Original geometry, native parser/evaluator, topology/features/constraints/construction and native queries/units/quality. GPU does not reproduce kernels. |
| Viewer | Consumer facade, display navigation/selection/picking and UI-facing lifecycle; proposes an actual missing backend contract instead of editing GPU internals. |
| Loader | Authored file/model routing, adapters, graph/asset qualification and target adoption; no silent native version/frame conversion. |
| Integration | Sole integration checkout and shared root/lock/static/policy writer; serial exact-delta adoption and its own affected build/short flow receipt. |
| Planner | Receives newly created GPU Issue notices and maintains family coordination; not GPU execution-order approval. |

## 10. Delivery artifacts and next-Issue rule

1. **Select:** inspect actual local source, canonical spec/capability map and current Issue receipts. Reuse a ready owned Issue. If none covers the next evidenced roadmap gap, search for duplicates and create one bounded owned Issue. Record the scenario, existing-capability result, dependencies and minimum gap. Notify Planner which new Issue was created; do not wait for Planner FIFO approval.
2. **Freeze:** Issue/Wiki contract names exact parent, owned paths, public API/DTO/schema/profile/versions, frame/units/identity/copies, budgets/errors/compatibility and one actual acceptance flow before code. An unresolved provider stays unresolved; select another genuinely ready task.
3. **Implement:** use isolated checkouts and explicit agent/file responsibility. Parallel work must not overlap another writer's paths; preserve concurrent changes and handed-off history. Freeze shared interfaces before concurrent consumers use them.
4. **Verify:** affected build plus one meaningful compiled source/API/file/browser flow suited to the capability. Preserve input hashes, first failure/repair, commands/exits, actual outputs and limits. A CPU compiler can complete with a real compiled CPU flow; a renderer requires actual GL behavior. Neither mocks nor another engine's pixels prove own runtime support.
5. **Record and hand off:** clean immutable parent→head, exact Issue receipt and owned paths go once to sole Integration and actual dependent consumers. Distinguish source/build only, native functional completion, local integration, named consumer adoption and publication. Integration alone closes its adopted task under its current policy.
6. **Continue immediately:** choose the next ready owned Issue in the same run. If no actually ready work remains, record the concrete unmet dependency/access/scope reason and stay quiet until meaningful change. Do not fabricate support or speculative cards to look busy.

Docs changes need owned-path/diff/link checks, not product builds. Concurrent Wiki updates are fetched and merged with normal pushes, without force/history rewrite. Runtime access denial must not be bypassed by another browser/tool/URL/host/port/proxy; record the exact error and preserve the flow until actual authorized restoration.

Paused #629 and dependent historical #517, existing user hosts/scenes/drafts, inherited render/kiosk files and approved Release0.12.2 remain preserved. No legacy V1/supervisor, `verify-local.py`, standing Review or broad unit/reader/packed/archive/parity/whole-gallery/workspace/performance campaign belongs to this gate. Product push, task PR, package publication, deployment and release need separate owner authority. Professional CAD quality, certification and broader unrun targets remain open.

## Preserved Planner diagnosis

[Earlier Planner checkpoint](GPU-Roadmap-Planner-Checkpoint-2026-10-09) preserves the runtime-access/backlog diagnosis and independent compiler974/975 rationale. Current author-owned stages above are authoritative. Seven Execute model settings are gpt-6.1-sol/high; no schedule or product release follows.
