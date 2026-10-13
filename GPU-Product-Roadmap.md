# GPU product and implementation roadmap

Execute Tester screen checkpoint (2026-10-13): [actual WebGL2/WebGPU screen results, images, commit pins and open gates](GPU-Screen-QA-2026-10-13). This is a bounded observation, not a change to roadmap acceptance or release status.

Checked: 2026-10-10. Owner: Execute GPU. Family: [#660](https://github.com/barocss/barocss/issues/660). GPU maintains this roadmap and its bounded Issue contracts directly. The owner authorizes immediate continuation after each completed Issue and parallel agents with separate path ownership. Planner receives a notice when GPU creates an Issue; Planner approval or queue order is not an implementation gate.

The product outcome is a reusable own GPU library that can compile bounded source, render admitted original geometry, preserve qualified native identity and retain an accepted frame when an update fails. Editor tools and Viewer/Loader adoption use those public contracts. This page does not claim a complete commercial CAD renderer or feature parity with another engine.

Read the [family specification](3D-Library-Specification), [capability map](3D-Capability-Issue-Map), [product vision](3D-Library-Product-Vision), [GPU manual](GPU-Manual), [compiler pipeline](GPU-Compiler-Pipeline) and each exact Issue contract together. Historical local gallery URLs, older sole-GPU integration rules and older pending statuses are retained history. Exact later receipts establish current stages.

## Owner target update — 2026-10-10: a general own GPU engine

The owner explicitly requires Three.js-level GPU engine capability. [Detailed engine roadmap](GPU-Engine-Roadmap) now orders general Geometry, Scene hierarchy/material references, ownrenderer/resources, textures/lighting/selection/assets/animation and eventualmeasuredquality. Native-specific CPUexamples and smallgrammar conveniences are foundations; they do not complete this engine target. E0[generictrianglegeometry](GPU-Triangle-Geometry) is ready from an actual publicAPIrefusal and existinghelper reuse. Each later capability gets a bounded card and original/native-vs-derived authority, exact contracts/oneacceptance/stageledger. GPU continues substantive implementation and retains allownedkernel/consumer/publication boundaries.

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

**Native-complete runtime reference consumer:** GPU created and claimed [#989](https://github.com/barocss/barocss/issues/989) on exact clean integrated parent `7e4e7c7da32b2c3cfb99f2d7e4b5cc32f11cddd9`, with [before-code claim6080181081](https://github.com/barocss/barocss/issues/989#issuecomment-6080181081). The [material authoring consumer specification](GPU-Material-Authoring-Consumer) freezes one example plus three authored fixtures, using existing qualified #837 Surface material APIs and integrated #974/#975 compiler support. It introduces no kernel, public API, native editing or document authority. Native authored Source0 rational Surface/coefficients/UV/IDs remain separate from editable material source and caller-owned dimensionless amount. Native reference delta `7e4e7c7da32b2c3cfb99f2d7e4b5cc32f11cddd9` → `9f59b6892e82cb6601bc890ea8c92c96dcd95fce` is complete in [receipt6080381120](https://github.com/barocss/barocss/issues/989#issuecomment-6080381120): first syntax/generated-browser build and first actual UI/GL flow passed (seven captures/four retained refusals), original Surface/source/UV/IDs/buffers unchanged, live console/runtime/GL0 and handles0. Combined shorthand-plus-locals source now has actual GPU reference-consumer proof. Local Integration separately accepted #989 at `efb5f7d0bbc41aae2a45def401af29e9f8072d6f` in [receipt6080756454](https://github.com/barocss/barocss/issues/989#issuecomment-6080756454): first syntax/client build and actual seven-capture/four-refusal flow passed. Viewer/product/commercial editor adoption and publication remain separate. Planner received only the new Issue notice.

**#989 completed acceptance:** an editable source page applies/reset source and amount through the same real host functions used by Run. Authored local shorthand source is compared with its old inline equivalent, cold-reopened IR validated, and actual original Surface rendered at amount0/0.5/1 under explicit ambient lighting. Independent gamma-decoded color interpolation, source edit, native uploads/identity retention, diagnostic/forged-IR/out-of-range/injected-program refusal, exact native-default reset and double disposal establish the bounded consumer. Accepted host metadata commits only after successful GPU update; pending text remains separate. Runtime/browser logs must be collected before closing the temporary tab. Only the owned example syntax/generated-browser build plus this actual flow is required; unchanged packages need no extra build campaign. Actual amount0/0.5/1 RGB was[17,34,255]/[186,25,186]/[255,0,0]; edited green/blue midpoint[0,186,186]; exact native-default reset[179,128,77]. Filename discovery and an accidentally created empty external temporary file immediately removed are retained operational history, not functional repairs.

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

**Prepared card:** [#1019](https://github.com/barocss/barocss/issues/1019), with the [detailed preparation scope](GPU-Shell-Prepared-Contracts), now records the composition and ownership decision before implementation. Viewer #998 remains independent.

**Dependencies and artifacts:** accepted #941 contract plus the named consumer query/selection contract, exact frame/identity mapping, error/ambiguity rules, result ownership and budgets. Create a bounded Issue only after identifying the missing public observation; no new picking API is promised here.

**One future acceptance scenario:** a named consumer opens an authentic two-leaf model whose native IDs overlap, selects an observed leaf/edge, reports correct qualified native lineage, then replaces the scene and rejects stale selection. Preserve native/source data and dispose. For certified geometry selection, CAD must first define the native query/tolerance contract; display pixels cannot certify it.

**Exit and limits:** the consumer receipt names supported selection granularity and its actual backend dependency. Sampled edges, approximate display picking and native topology queries remain separate capabilities. Full CAD selection semantics and engineering hidden-line quality remain in the capability map.

## 7. Phase D — material authoring consumed by native Shell scenes

**Candidate need:** explicitly bind an accepted bounded material to a qualified native Shell leaf while retaining source/geometry identity and atomic scene update behavior. #837 Surface material consumption is a precedent, not proof that #941 already supports it.

**Prepared card:** [#1018](https://github.com/barocss/barocss/issues/1018), with the [detailed material contract preparation](GPU-Shell-Prepared-Contracts), now records the actual fixed-color baseline and future caller binding decision. No material API is claimed by this planning card.

**Dependencies and artifacts:** accepted #941 scene, actual adopted #779/#974/#975 compiler profile, a concrete caller binding need, exact public versus internal exports, dimensionless material/uniform values, light/normal/camera semantics, source-version admission and aggregate shader/resource budgets. Inspect existing public composition first. GPU owns a missing backend binding; Viewer/Loader own their facade/file routing.

**One future acceptance scenario:** an authentic two-leaf scene gets two explicitly qualified bounded materials from real compiled source; one caller uniform changes only its selected leaf. Original F64/source/UV/native IDs stay unchanged. An invalid material/binding or staged shader failure retains the entire prior scene/frame and releases candidates. This would establish that exact consumer profile only.

**Limits and exit:** no textures, implicit UV mapping, PBR, arbitrary GLSL, alpha sorting, deformation or commercial color accuracy from the current opaque prototype. A concrete Issue and frozen contract are required before code; this phase is a direction, not an implemented API or automatic backlog card.

## 8. Native-complete derived cloth display

GPU [#979](https://github.com/barocss/barocss/issues/979) is native functional COMPLETE under [frozen claim6079665999](https://github.com/barocss/barocss/issues/979#issuecomment-6079665999), on exact clean parent `5009d18b871d1178e5655be39fcaddaddcd86061`. The [GPU cloth-layer specification](GPU-Cloth-Layer) retains that dated before-code contract and formats its exact API/frame/units/identity/budget limits. Native delta `5009d18b871d1178e5655be39fcaddaddcd86061` → `d576a7142fefbb59560295de85b4b0520b7ac747` has [actual receipt6080001598](https://github.com/barocss/barocss/issues/979#issuecomment-6080001598); local Integration is accepted at2503bbcb50d4fde992be45a9cf85d4838185bcda ([receipt6080295609](https://github.com/barocss/barocss/issues/979#issuecomment-6080295609)); actual Viewer/host adoption and publication remain separate. The private Integration consumer measured CPU submission p95 4.5ms and10008derived bytes; GPU execution time remains unmeasured. Physics #825 is numerical discovery, not a public cloth world: its actual selected-trial file contains original metre-space step0/60/240 arrays of867 coordinates. Public Physics world #978, Viewer bridge #980 and host #981 are separate stages. GPU may display these genuine saved arrays independently, without claiming those public consumers.

The additive `ClothLayerV0` contract preserves own dense binary64 plain arrays before private Float32 lowering, fixed289 vertices/512 triangles/1536 canonical indices and10008 derived array bytes. Simulation layer/context/revision/step tags are separate from CAD source/document/Surface/topology and native picking. The caller converts metre positions once to explicit scene units; GPU does not apply native scale/pose again. Derived normals, fixed opaque two-sided material, normal/F32 refusal, active-identity/nondecreasing-step/equal-step bit identity, reset/null clear and accepted-plus-staged resource bounds are frozen in the exact specification. `PrimitiveSceneFrameV1` adds a required explicit cloth field for whole-frame atomic native+materials+particles+cloth updates; exact FrameV0 stays intact and successful v0 replacement explicitly clears cloth. No new native scene schema or fake Surface packet is admitted.

Affected build passed first exit0. Saved825-array → public compiled own-GPU → shared-depth WebGL2 passed with10 captures/17 refusals, independent cloth front/back RGB[167,114,48]/[120,82,35] and native[51,204,77] with opposite near-occlusion controls, copied/uploaded original values/10008 bytes, frame compatibility and all handles0. The first runtime flow passed, but required console lookup happened after tab closure and failed. Narrow example listeners/favicon repair completed the same flow in run-2 with runtime/browser warning/error lists empty; that verification-order failure remains recorded. Preserve original CAD F64/source/control/UV/IDs and saved metre-space arrays independently. Current native-array/particle/material limits remain; complete accepted and staged live handle/byte caps are specified, not measured physical memory. No Physics replay, p95/performance campaign, new solver/kernel, tearing/deformable framework, native collision/topology certificate or release belongs to this card. The exact native delta is locally integrated at `2503bbcb50d4fde992be45a9cf85d4838185bcda`; named Viewer/host adoption remains separate. GPU continues the next ready owned Issue. The next bounded runtime consumer of integrated #974/#975 shorthand-plus-locals is now [#989](https://github.com/barocss/barocss/issues/989), under its frozen contract in Phase A; its actual native reference flow and separate Integration flow passed, while product-consumer adoption remains separate.

## 9. Native-complete analytical Curve reference

GPU created and claimed [#1009](https://github.com/barocss/barocss/issues/1009), exact clean parent `fb9f919365787ec0ed0fa4b06eea5d890440686e`, under [before-code claim6080596057](https://github.com/barocss/barocss/issues/1009#issuecomment-6080596057). The [native Curve diagnostics contract](GPU-Native-Curve-Diagnostics) freezes one example and three original Source0 Curve fixtures. **Native analytical reference COMPLETE**, exact delta `fb9f919365787ec0ed0fa4b06eea5d890440686e` → `71d895fa735bd64f4ea004b70de602dce044d6c9`, [receipt6080833857](https://github.com/barocss/barocss/issues/1009#issuecomment-6080833857). Local Integration accepted the exact delta at `9a16d872cf56c70fddc6c7f0ee45c334805afd5d` in [Integration receipt6081299511](https://github.com/barocss/barocss/issues/1009#issuecomment-6081299511): first syntax/generated-client build and actual nine-capture/three-refusal flow passed; live console/runtime/GL0 and all resources0. Viewer/product adoption and publication remain separate. Actual CAD [#984](https://github.com/barocss/barocss/issues/984#issuecomment-6079673002) is CLOSED and locally integrated at `4c777c38d0c21e01c326a6f57891e4da24f529ac`; existing sampled Curve, qualified scene2, complete FrameV0 and ParticleLayerV0 point display are reused. There is no new field shader/API/profile/DTO/kernel/native inverse/picking or Physics-world claim.

Fixtures retain a radius2mm rational quarter-circle,4×2mm ellipse and genuine straight line, original nonunit parameter domains, signed zero/source/coefficients/IDs and up to five explicit original-parameter queries per model. Actual `evaluateCurveCurvature` supplies retained native point/D1/D2/speed/tangent/vector/magnitude in1/mm and radius inmm. Nonzero center is derived from original point plus radius times normalized curvature vector, then converted once with the same explicit raw XYZ scale0.1/translation0 as the original Curve. Finite/range refusal replaces clamping. Zero curvature means null radius/center and no marker, not Infinity or a fake origin. Query identity stays in the table; cyan6px marker tags are display ownership, not native Vertices or Physics measurement identity.

**One actual acceptance:** original saved sources/hashes → public CAD compile/query plus actual sampling-v0 → existing compiled GPU Curve and copied derived Number point centers → same-target WebGL2. Circle independently checks curvature0.5/mm, radius2mm and center near origin; ellipse endpoint radii1mm/8mm and varying centers; line has no marker. Exact whole FrameV0 atomically commits host source/query/table only after GPU acceptance. Actual uploads/pixels/projected cyan controls, toggle/camera/resize/source retention and outside-domain/malformed-point/allocation refusal retain the whole accepted state; double disposal and live logs precede tab closure. No unchanged library build, producer/simulation replay or broad campaign. Public curvature-result validation is not assumed: saved results are observations reconstructed through the actual API, not trusted query imports.

**Actual result:** syntax/generated client passed; first server attempt hit EADDRINUSE in a real race with Integration #989. The author waited for release, rechecked and reused the same52215 target in run-2, preserving the failure and no other lane process disturbed. First actual UI/GL passed with nine captures/three complete retained refusals. Circle0.5/mm/radius2/center0, ellipse endpoint radii1/8 and genuine no-marker line passed; original native color/source/IDs/coefficients/parameters and actual uploads remained intact. Toggle/camera/resize/runtime/browser/GL0 and double disposal all0 passed. The native delta was handed to Integration/Viewer once. This is a bounded local analytical reference consumer, not global regularity/G2, curvature-comb/field analysis, geometric inversion, engineering certification or commercial editor adoption. Sole Integration/native/consumer/publication stages remain separate. Planner already received only the new1009 Issue notice.

## 10. Source-development conversion and bounded checkpoint migration

**Narrow ownership transfer, not implementation acceptance:** GPU [#1010 transfer receipt6080987143](https://github.com/barocss/barocss/issues/1010#issuecomment-6080987143) inspected clean integrated base `574cd2496b2444533f54378ca04029f04094d74d` and temporarily assigned sole Integration only:

- `packages/barocss-gpu/package.json`: ordinary source-default development main/types/complete exports, with complete explicit compiled publishConfig main/types/exports and public access; root and `./source` names remain.
- `packages/barocss-gpu/tsconfig.json`: minimal declaration/build-resolution repair **only if an actual affected build requires it**; no preemptive toolchain refactor.
- `packages/barocss-gpu/README.md`: source-development versus compiled-checkpoint/release entry-point instructions only. Existing API/evidence sections remain GPU-owned.

GPU does not overlap those transferred conversion portions until Integration reports its immutable result. Every other GPU source/backend/example path stays GPU-owned. Existing immutable native/integrated #979/#989/#1009 receipts remain retained; no unrelated shared ownership or publication authority transfers.

**PLANNED #1016:** [explicit compiled-provider checkpoint migration](https://github.com/barocss/barocss/issues/1016) depends on actual #1010 source-default manifests, complete compiled publishConfig maps and matching emitted build receipt. #1010's [latest source audit6081113333](https://github.com/barocss/barocss/issues/1010#issuecomment-6081113333) is read-only; it establishes no conversion/build acceptance and observed no declaration failure. Current #989/#1009 scripts treat default root exports as compiled entries; #989 also uses raw Node imports that cannot resolve internal `.js` specifiers to `.ts` by a manifest change alone. Ordinary source execution, emitted compiled evidence and stale/mixed source-dist artifacts must remain separately labelled.

After the real provider receipt, freeze an exact clean parent for one small helper and the two named examples. Resolve actual publishConfig root/subpath and transitive own compiled entries to freshly emitted JS, record absolute paths/hashes/provider receipt, inspect actual compiled bundle inputs and fail clearly when compiled files are missing. Do not silently substitute source or stale dist. One affected example syntax/generated module build plus one named actual #989 or #1009 flow establishes this compatibility; common source imports/watch/edit invalidation belong to #1010. No custom source condition, developer alias, whole-gallery migration, broad packed campaign or publication is authorized.

**Other proposed derived simulation cards remain planned:** [#1000 granular display](https://github.com/barocss/barocss/issues/1000) requires discovery #827 GO, selected profile and adopted CPU #999; [#1004 soft-body boundary display](https://github.com/barocss/barocss/issues/1004) requires #826 GO, selected profile and adopted CPU #1003. Each also requires exact GPU/Viewer DTO/version/count/units/identity/frame/lifecycle agreement before code. Proposed counts/topology are not delivered GPU APIs. Native CAD authority and existing cloth/water profiles remain distinct; neither a new planning card nor a producer claim silently satisfies these gates.

The current automatic rule is to continue the next genuinely ready owned Issue after native handoff in the same run. If these exact dependencies are unresolved, preserve their evidence and inspect another ready need. Create a missing bounded roadmap card only for an evidenced gap, then notify Planner only of that new Issue. If none is ready, record the concrete dependency reason and remain quiet. The existing ten-minute heartbeat supports continuation; it is not an approval/assignment gate or authority to alter model, cadence, target, permanent Works or release scope. Scoped parallel agents retain disjoint paths and the same affected-build/one-actual-flow gate.

### Current readiness audit — 2026-10-09 12:47 UTC

Read actual Issues and local integration `c1bd3a48cf9ca89f5640952608b2b88bdb88e418`; completed native #979/#989/#1009 trees are clean and remain immutable. #1009 now has the separate adopted receipt above. No completed product flow was rerun.

- #1016 remains planned: #1010 has all six exact ownership acknowledgments, but the inspected GPU manifest still selects dist by default and publishConfig contains only access. No source-default conversion/emitted-build acceptance is recorded. Respect the temporary manifest/config/instruction transfers.
- #1000 remains planned: #827 has native numerical GO only for its frozen aligned-column profile in [receipt6080820227](https://github.com/barocss/barocss/issues/827#issuecomment-6080820227). Discovery adoption, the public CPU #999 implementation/adoption and exact GPU/Viewer agreement are still missing.
- #1004 remains planned: #826 has a static algebra/topology reference in [receipt6081114729](https://github.com/barocss/barocss/issues/826#issuecomment-6081114729), with no dynamic GO. Public CPU #1003 and exact GPU/Viewer agreement are still missing.
- Existing source authoring, sampled true-edge, material/Curve reference and shared-depth Shell contracts already cover delivered GPU capabilities. Roadmap selection/material consumer candidates have no new named consumer-backed backend gap at this check. Their facade/UI work belongs to Viewer. Do not create a duplicate or speculative GPU card to fill this interval.

No actually ready owned implementation remains at this check. Preserve the exact planned cards and claims; resume immediately when a required provider receipt or a concrete independent GPU need becomes available. The ten-minute heartbeat and current model remain unchanged.

### Available CAD construction-mass provider

CAD [#993 Integration receipt6080994524](https://github.com/barocss/barocss/issues/993#issuecomment-6080994524) is now reconciled: native `74faa34fb1f7293370286f1d923f0726e29ad337` → `887f0bd6eb50d691e2aa1cf743c48d7a09ddc2ca`, exact four blobs adopted at `574cd2496b2444533f54378ca04029f04094d74d`. First affected CAD build and its actual source/file/compiled-public flow passed: six analytical families,26 refusals,getters0. GPU did not replay that producer flow.

Existing public `estimateCoplanarFaceBooleanExtrusionMass` / `validateCoplanarFaceBooleanExtrusionMass` supply a declared uniform-density canonical prism construction estimate. Density is kg/m³ and finite positive≤1e6; mass is kg, authored centroid is mm and centroidal tensor is kg·m². Box10×20×30mm at1000kg/m³ gives0.006kg, centroid[5,10,15]mm and diagonal[6.5e−7,5e−7,2.5e−7]kg·m². Empty mass0 has null centroid/tensor. Native source/centroid bits and full parallel-axis component contributions remain authoritative.

Provider availability establishes no GPU marker/native picking/Physics/general-Solid/material-quality adoption. A later named display consumer must retain those units and native authority, test existing point/table composition first and create a GPU backend card only for an actual missing public capability. No new GPU renderer or Issue is required by this availability notice. #1012 is separately accepted at `c1bd3a48cf9ca89f5640952608b2b88bdb88e418` in [Integration receipt6081372343](https://github.com/barocss/barocss/issues/1012#issuecomment-6081372343): first affected CAD build and actual source/file/compiled flow passed, eight families/21 refusals/getters0. Public analyzeExtrusionConstructionPrincipalInertia/validateExtrusionConstructionPrincipalInertia use actual993SI tensor and bounded Jacobi trace/residual/reconstruction. Moments arekg·m² and axes are unit/right-handed authoredXYZ; repeated eigenspaces have nonunique local representatives, not persistent native identity. Empty tensors remainnull. GPU target adoption remains separate; this is the pre1010compiled receipt. #1010 now has a frozen common implementation scope in [receipt6081342205](https://github.com/barocss/barocss/issues/1010#issuecomment-6081342205), but this is not its completed build/source/compiled acceptance; #1016 retains that dependency.

### Prepared contract decisions — 2026-10-09 13:03 UTC

[#1018/#1019 detailed source-backed matrices](GPU-Shell-Prepared-Contracts) now separate static leaf RGB, existing source/IR/lowering, internal binding validation and the missing Shell material transaction. The material draft specifies four qualified bindings, separate complete frame, legacy resets/camera preservation, one linear-lighting-gamma path and explicit accepted-plus-staged proposal caps (program10/shader2/VAO16/buffer40/attachments2). Exact public names, actual caller need and maximum-program/lowered-source witness remain open; proposed limits are not available support.

Selection preparation concludes that copied native mesh/qualified refs/options plus public prepareBooleanShellBuffers/prepareCamera suffice for a host approximate leaf-only triangle query. No GPU picking observation is justified by this source audit. Host-owned pointer mapping/frame generation/ambiguity and CAD native precision remain distinct; actual pixel-equivalence is not claimed because depth24, polygon bias and preview-edge raster differ. Viewer998is independent. A future bounded named host flow retains its exact contract gate.

1010is actively editing its agreed manifests on Integration, with uncommitted workspace-source preparation. Neither dirty conversion files nor a ready-for-build scope establish the required accepted1016provider. GPU touched no transferred product files and replayed no completed flow.

### Advance preparation while runtime dependencies are pending

The latest direct owner instruction adds active preparation alongside immediate ready implementation. #1016 remains behind actual1010conversion acceptance; #1000/#1004 retain real producer gates. GPU has therefore precreated #1018(material/frame specification) and #1019(display-selection composition/ownership), with detailed deliverables, actual source observations, missing decisions and one future acceptance each in [GPU Shell prepared contracts](GPU-Shell-Prepared-Contracts). This supersedes any reading of the preceding dated readiness audit as an instruction to stop useful planning.

Prepared is not READY:941's current RGB/lighting can satisfy static appearance, existing camera/native provenance can potentially satisfy caller selection, and998owns its first facade adoption. Resolve those existing-capability choices before claiming a new GPU backend need. Keep source/default and emitted checkpoints separate after1010/1016. GPU updates these cards as actual consumer requirements and provider receipts arrive, without repeating unchanged edits or manufacturing support. Planner receives only the new Issue notices. The active heartbeat prompt now preserves this preparation rule with the existing ten-minute cadence/model/target.

## 11. Responsibility and adoption map

| Owner | Writes and accepts within its lane |
|---|---|
| GPU | Compiler/backend/public GPU contracts and explicitly claimed examples in isolated checkouts; detailed GPU roadmap and bounded Issue cards. |
| CAD | Original geometry, native parser/evaluator, topology/features/constraints/construction and native queries/units/quality. GPU does not reproduce kernels. |
| Viewer | Consumer facade, display navigation/selection/picking and UI-facing lifecycle; proposes an actual missing backend contract instead of editing GPU internals. |
| Loader | Authored file/model routing, adapters, graph/asset qualification and target adoption; no silent native version/frame conversion. |
| Integration | Sole integration checkout and shared root/lock/static/policy writer; serial exact-delta adoption and its own affected build/short flow receipt. |
| Planner | Receives newly created GPU Issue notices and maintains family coordination; not GPU execution-order approval. |

## Active independent grammar implementation

The owner explicitly directs continued GPU-owned language implementation. [#1021 literal division](https://github.com/barocss/barocss/issues/1021) is claimed on cleanc1bd3a48in isolatedcodex/gpu-material-literal-division, under the [exact before-code contract](GPU-Material-Literal-Division). Real /refusal and working reciprocal-multiplication control establish the authoring gap. Add only signed-literal denominator syntax, preserve currentIRversion0/profile and lower to currentmultiplication; zero/unsafeinverse/variabledivisors refuse. GPU edits onecompilerfile and oneactualCPUflow, with no1010transferredpath overlap or missingproducerdependency. Nativebuild/flow are COMPLETE at8521079308ead90e7e51dab16222dd597449a8d7 in [receipt6081909245](https://github.com/barocss/barocss/issues/1021#issuecomment-6081909245): repairedlocal-linkbuild0,sevenactualcases/20refusals/getters0. Integration/source1010/Vieweradoption remain separate. GPU immediately claimed [#1023 scalar mix](https://github.com/barocss/barocss/issues/1023) from85210793 under the [exact next contract](GPU-Material-Scalar-Mix): sourcefloatinterpolationlowers to existinga+(b-a)*t IR with chargedduplication/depth/ranges; no unrelatedproducerdependency.

## Prepared execution queue

[The prepared queue](GPU-Prepared-Execution-Queue) maps1016/1018/1019/1000/1004to current deliverables, exact missing dependencies and one future flow. It also records why6pxpoints cannot represent physical-radius grains and why fixed17×17cloth cannot admit a volumetricboundary; unused interior soft vertices need an explicit normal/identity rule. GPU continues these existing cards while providers are pending. No duplicate card or invented readiness is required.

## 12. Delivery artifacts and next-Issue rule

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

## Latest independent delivery and available source conversion

1021literaldivision and1023scalar-mix are native-complete under their exact receipts above, with currentpublicIRversion0/profile and no runtimeoperator/newDTO. GPU directlyimplemented its own language work under the owner's latest correction; unrelatedmoduledependencies do notblock this lane.

1010 is separatelyaccepted atab81aacade3def44e1736ab0b935a8f6b72278ae in [receipt6081921614](https://github.com/barocss/barocss/issues/1010#issuecomment-6081921614): sixsource-default manifests/39completecompiledJS/typepublishmaps,originaltsconfigs,firstsixaffectedbuilds/sourceCPUandtransitivecompiledCPU/actualsourcebrowserflow. ScopedGPUconversionpaths return to normalGPUownership afterthisimmutablehandoff. Thepre1010availabilityaudits remain datedhistory. No pack/publication follows. Actual1016dependency is now available; GPU freezes andcontinues the narrowtwo-example migration fromthisacceptedbaseline.

## Active compiled checkpoint migration — #1016

Actualaccepted1010ab81aacunblocks1016. GPU claims exactcleanab81aacade3def44e1736ab0b935a8f6b72278ae inisolatedcodex/gpu-compiled-checkpoints with [before-codecontract](GPU-Compiled-Provider-Checkpoints): onehelper+twoexisting989/1009scripts. Realpublished-distmaps/freshCAD-GPUbuilds/metafileownsrc0 andone1009actualsame-targetbrowserflow; sourcehost/sharedmanifest/runtime/nativefixtures unchanged.

Correction:989's acceptedscript importsCADinits generatedbrowserclient, notrawNode. The older rawNode wording indatedpreparationwas an inaccuratepremise. Actualbothscriptsresolve sourcedefaultexports after1010and canmislabel sourcebundlesascompiledproof; thisis the realmigrationgap. Node'sgeneralinternal.js→.tslimitation is notthis989path. The frozen1016contract supersedesoldpendingstatus/rawNodeclaims.

## Current native checkpoints and next grammar

1016compiledreference migration is native-complete atec814976cd447c4f65040bd19cdd4696047790ad, [actualreceipt6082294995](https://github.com/barocss/barocss/issues/1016#issuecomment-6082294995): freshproviders/twoclientmetafiles0ownsrc/140owndist,oneactual1009UI/GPUflowpassed9captures/3refusals/logsandGL0/dispose0. LocalIntegrationadoption is separate.

GPU immediatelycreated/claimed [#1027 literalRGBbytes](https://github.com/barocss/barocss/issues/1027) fromclean6229d911f651f1dbe5d009834e92cd0882647abc under the [exactspecification](GPU-Material-RGB-Literals). Actualrgb(17,34,51)refusal versusworking#112233control establishesa minimal sourceauthoringgap. Three literalinteger0..255channels canonicalize toexistinghex/linearcolorIR; originalsource, existinggamma2.2/version/profile/API, legalrgbvariable names and currentbudgets retained. Onlycompiler+newCPUflow; no runtime/dependentmodulegate.

## CAD editor delivery checkpoint — owner correction

The owner asks whether the CAD editor is actually progressing because recent visible results are sparse. Read-only local Git confirms existingeditorreceipts716(pole selection/grouptranslation),757(Surface point/D1query) and758(oriented boundary query) are CLOSED. The coreexistingPart/Surfaceeditor bootstrap andcontrol-netfiles' latest scoped commits are on2026-10-07(KST); additionalquery/selectionconsumers were integrated on2026-10-08, andacceptedSketchpoint/tangentconsumer on2026-10-09. Those isolated additions do not establish a newly completedcoherentCADeditor. CurrenthostUIwasnotbrowsed inthisstatusaudit.

Recent1021literaldivision/1023scalarmix/1027RGBliterals and1016compiledreference compatibility have realnativeproof, but arecompiler/referenceconsumerdelivery. They mustnot be reportedasCADeditoradoption. The unifiedCurveeditor629isstillOPENandpreservedpausedbycurrentownerdirections; do notrestartit orduplicateits scope solelyfromastatusquestion. Generaleditablefeaturetree551also remainsopen; currentnative903/915/922/927coverage is notgeneraleditorcompletion.

**Editor-facing reporting and next delivery unit:** name theexactexistingeditorroute, originalnative source/model, visiblecontrol andaccepted/pendingstate; complete edit→Apply→nativeGPUframe→accepted-onlySave→Open asoneactualflow. Record actualsame-editor source/ID/UV/nativecoefficientretention and failure/camera/draft/lifecyclecontrols. Newlibraryfunction, standalonefixture, APIfileflow orplannedUIpage is notthisresult. Useexistingcomponents/host and agreedpaths; sharededitor/root/staticadoption belongssoleIntegration. Existing629/551andViewer997/998must bereconciledbeforeanyduplicateclaim. Keepnexteditoradoptioncontract/actionseparatefromnativegrammarworkandpublication.

## Current adoption and next owned source task — #1030

Actual Issue receipts now confirm #1021 accepted at `003e483d6e6ee1e8da81183f2a3e399f1176bfc6` ([6082163914](https://github.com/barocss/barocss/issues/1021#issuecomment-6082163914)), #1023 at `8441907eb0e8ada796c90f9b79e7e7adc9214217` ([6082210275](https://github.com/barocss/barocss/issues/1023#issuecomment-6082210275)), and #1016 at `397ac1e591375d8b5ce67ffc859bebcbd98db409` ([6082494426](https://github.com/barocss/barocss/issues/1016#issuecomment-6082494426)). #1027 remains native-complete with Integration pending in the inspected Issue. These are scoped compiler/reference results, not a completed CAD editor.

GPU created and claimed [#1030](https://github.com/barocss/barocss/issues/1030) after actual annotated material refusal and successful block-comment control. [The frozen line-comment specification](GPU-Material-Line-Comments) preserves original source, UTF-16 diagnostic offsets, current IR/profile and bounds. Its two owned paths have no editor/root/config overlap. #1029 is a proposed editor architecture, not transferred host ownership; this language task does not implement that editor. Native #1027 is its available author baseline; sole Integration must adopt that compiler parent before this child.

## Native #1030 completion and immediate next preparation

[#1030 native receipt](https://github.com/barocss/barocss/issues/1030#issuecomment-6082782033) records clean `5b54e3e9` → `e5d0031f`, captured affected build0 after a preserved shell-wrapper failure, and first actual source/IR/file flow0 (10 cases/12 expected refusals/getters0). Line annotations retain original source and diagnostic offsets, current IR/profile and bounded semantics. Sole Integration and actual material consumer received the immutable delta once. Native1027 parent adoption remains separate; no CAD editor output is claimed.

GPU immediately continues existing #1018/#1019 preparation using [editor proposal #1029](https://github.com/barocss/barocss/issues/1029). [The revised queue](GPU-Prepared-Execution-Queue) retires delivered1016's old provider gate, and [Shell contracts](GPU-Shell-Prepared-Contracts) separate current Surface materials/fixed RGB from a real prospective Shell material requirement and Viewer/editor whole-file transactions. The proposal transfers no host paths. No duplicate or speculative runtime card is needed while caller choice and actual999/dynamic826+1003 remain unavailable.

## Next ready owned scene-source grammar — #1034

Material comments1030 do not alter the scene compiler. Actual public sourceVersion1 compile refuses an annotated scene, while the same program with an existing block comment compiles. GPU created [#1034](https://github.com/barocss/barocss/issues/1034) with the [exact source contract](GPU-Scene-Line-Comments), isolated clean parent e5d0031f and only scene-front.ts plus one CPU/source/file flow. Original AST offsets and inherited LF-only diagnostic line policy remain explicit; semantic scene/IR/shaders must match existing controls. This is independently ready GPU authoring work, with no Physics/Viewer/Shell/editor ownership dependency. Serial Integration parent adoption remains separate. First baseline fixture used an unsupported rotate vector; the corrected existing explicit deg fields established the real gap, and both observations remain evidence.

## Native #1034 and next native Curve preview preparation

[#1034](https://github.com/barocss/barocss/issues/1034#issuecomment-6083036104) is native-complete at `60fc24e79a2dd93ada0d51a2ebbf0f1ac00652b6` from `e5d0031f`: first affected build0, first source/AST/IR/shader/file flow0 (10 cases/13 expected controls/getters0). The original line comments, token boundaries and inherited source version/range semantics are preserved. This grammar evidence is separate from its pending Integration parent chain and CAD editor delivery.

GPU immediately created [#1036](https://github.com/barocss/barocss/issues/1036) and maintains [its bounded native uniform-preview specification](GPU-Native-Uniform-Curve-Preview). New native CAD1026 degree5 sources have a real display admission gap: public sampleCurve accepts degree1..5, while GPU679/725 only accept validated adaptivev0/v1 degree1..3. The uniform array lacks original-source/profile ownership; retagging it would be false. Preparation preserves complete source/native coefficients/IDs/domains and proposes a distinct nonadaptive GPU preview with exact future admission/budgets/transaction controls. Existing line renderer and CAD math are reused, not replaced.

The source-only route can use the already accepted native Source0/math provider and real saved1026 sources; no false constructor dependency. A builder-invoking route requires actual matching1026adoption. Names/DTO reconstruction/collapsed-segment/resource and one actual consumer contract must be frozen before READY. No new Curve profile is currently available. #1018/#1019/#1000/#1004 keep their actual existing gates; no broad validation or duplicate backlog. Planner received only the new1036notice.


## Native uniform preview and next whole-file selection — #1036 / #1055

[#1036 receipt6083442531](https://github.com/barocss/barocss/issues/1036#issuecomment-6083442531) records native a43703ab from60fc24e7. First CAD/GPU builds0 and ONE actual source/file/browser flow PASS: six GL captures, thirteen expected refusals, complete original source/model/F64/signed-zero parameters, actual Curve/Surface depth and buffers, disk DTO reconstruction, getters0, runtime/console/GL0 and disposal0. Immutable native handoff went once to Integration and Viewer. This is a reusable native uniform preview, not a CAD editor or adaptive accuracy certificate.

GPU immediately created and claimed [#1055](https://github.com/barocss/barocss/issues/1055) with the [frozen selected-preview contract](GPU-Selected-Uniform-Curve-Preview). Actual committed mixed.barocad retains two Surfaces/two weighted Curves. A real authored composition adds the saved degree5 Curve while retaining original whole-file authority; native compilation/sampleCurve pass and current single-Curve preview refuses PROFILE. An exact curveId within unchanged source/full Model is the minimum gap. New distinct DTO1/sampleVersion3 preserves all current profiles and reuses our kernel/backend; root/helper paths are disjoint and one actual flow is frozen. No speculative min syntax card: current clamp already composes the tested bounded min requirement. General uniform division cannot lower to current +,-,* IR and is not falsely added without its own compatibility need.

Actual new editor ownership is now explicit in [#1043 CAD Editor](https://github.com/barocss/barocss/issues/1043) and [#1047 Render Editor](https://github.com/barocss/barocss/issues/1047), superseding earlier proposal-only delivery status. These independently owned new packages/apps have their own first native-edit/file acceptance. GPU changes impose no new degree5 dependency on those first milestones; old hosts and paused629 remain preserved. Their claims are not completion, and this native preview is not editor adoption.


## Selected native preview delivered; next mixed-depth preparation

[#1055 native receipt6083786781](https://github.com/barocss/barocss/issues/1055#issuecomment-6083786781): clean a43703ab793b80f04af1590c5cfb9884015bcba1→061adf54b07cd49d4bac0733321bdf26f1ca8087. First CAD/GPU builds0. First example scale700 refusal retained; fixture-only scale100 repair, same focused actual source/API/file/browser flow retry PASS. Five GL captures/16 expected refusals/four real cold files, original complete mixed source/native data/qualified Curve IDs, actual shared native depth/uploads/camera/resize/rollback, getters0/console0/GL0/disposal0. Native stage COMPLETE; separate Integration/Viewer/Loader/editor adoption and publication are unclaimed. The immutable delta was handed directly to Integration/Viewer once.

Next owned card [#1059](https://github.com/barocss/barocss/issues/1059) prepares [true SDF/native common depth](GPU-Mixed-SDF-Native-Depth) for the named Render Editor Stage5 scenario. Fixed source shows that current SDF misses write opaque background without projected depth; native rendering uses a private depth candidate. Equal cameras/two mounts/overlay cannot implement required mutual occlusion. Reuse existing distance/native kernels and candidate staging. Proposed first profile is one source1 Sphere plus one original rational Surface; exact envelope, common clip/inside/tie, bounded resources/copies/errors and actual future consumer seam must be settled before code. This is useful PLANNED preparation, not READY runtime or completed editor output.

#1018/#1019 retain their exact caller/selection contracts; #1000/#1004 retain actual public producer/dynamic solver gates. Existing clamp composition supplies the inspected bounded min need; dynamic division needs a genuine compatibility requirement before a new operator/profile. These reasons do not block independently ready GPU source/compiler work. No unchanged planning is repeated on a timer. Editor startup1043/1047 remains independent; user hosts/paused629 and release history remain preserved.


Current #1036 adoption is now reconciled from actual [Integration receipt6083874517](https://github.com/barocss/barocss/issues/1036#issuecomment-6083874517): native a43703ab adopted at730e849b018c726f20e543cd93c0d78d3a8f85ec, example-only source-default compatibility6aacfbc0fe5539c509d2e12d0e188d03954ade13. Its first default-dist assertion failure was repaired using actual publishConfig entries, ownsrc0/owndist145; first affected build/actual six-capture browser/three saved-file flow passed. Original algorithms/DTOs remain unchanged. This separate adopted stage does not certify1055 or Viewer/editor/publication. GPU did not rerun this completed receipt.


## Current1055 adoption and1059 contract progress

Actual [1055Integration receipt6083951963](https://github.com/barocss/barocss/issues/1055#issuecomment-6083951963) closes local adoption at ecad28578745a1299833b385c77c8dc181efd496, first affected build/actual browser5 captures16 refusals/four cold files passed; no repair. Viewer/editor/publication remain separate. No prior native flow was replayed.

[1059 detailed proposal](GPU-Mixed-SDF-Native-Depth) now chooses the existing copied qualified Surface packet seam while host retains original native source/poles/UV; packet validation never proves source binding. It specifies additive frame/profile fields, actual F32 common-ray clipping/depth, camera-inside/near-intersection refusal, miss discard/tie policy and complete bounded resource staging. ONE current public CPU preparation passed authentic new rational Source0→tessellateSurface17x17→validatePreviewPacket/prepareMesh and demonstrated off-axis radial-versus-plane clipping from actual matrices. No common-depth GL or product API exists yet. Final consumer request/lifecycle and public/error/resize freeze remain exact gates; unrelated editor startup is independent.


## Native complete — 1059 direct common depth

Clean ecad28578745a1299833b385c77c8dc181efd496→249c0a6c9ec2b665dddd56f80ed0dcad1ff8415f; [native receipt6084434984](https://github.com/barocss/barocss/issues/1059#issuecomment-6084434984). Four claimed GPU/example paths only. First affected GPU build0, first actual source/API/file/browser flow PASS: five captures/eight expected refusals/getters0, actual native/Sphere both-way occlusion and native miss-region preservation, original Source0/Source1 and complete frozen frame copies, actual10008-byte F32/U16 uploads, common camera/resize/late-buffer rollback, two cold saved frames/native-source reconstruction. Live console/runtime/GL0/empty, all seven owned GL resource classes0 after double disposal; observed full-staging peaks4 programs/2 shaders/4 VAOs/6 buffers/2 attachment sets. No runtime/code/build/flow/file failure or repair. Own temporary tab/server closed; server SIGINT130 was teardown.

Unchanged current CAD provider was reused/snapshotted; no dependency build replay. GPU root b0025813ca3f53770b23b03bbfb6ec33f1a88446b08ea2af7e05f1e7eeefe152, CAD root42884d3190ce2def3dbc4b22c386bbb804a28ba4d9eef2a345a7527ed96a1dbb. Actual compiled JS/type maps, source hashes, accepted PNG and all first artifacts retained. No counted metafile graph, max-device capacity/timing, general SDF shapes/materials/inside-camera/clipped-Sphere/Shell/picking/global CAD accuracy/context-loss recovery certificate. Original CAD source equality remains host-proved, separate from GPU packet/ref validation.

The earlier broad consumer-agreement gate was corrected for the available direct GPU route before code. One immutable native delta was sent to sole Integration and actual Viewer/Render Editor consumers; no repeated handoff. Native stage COMPLETE; Integration/Viewer/editor/publication not inferred. Startup1043/1047 remains independent. Next actual source-qualified six-Face admission gap is being frozen from authentic1057 sources and old four-entry limit, without retagging closed incidence as Boolean/Solid or requiring a constructor that the source-only route does not invoke.


## Next ready source-qualified Face scene — #1072

After native1059 completion/handoff, GPU created [#1072](https://github.com/barocss/barocss/issues/1072) with the [exact six-Face source contract](GPU-Source-Qualified-Face-Scene). Authentic1057 has six independent original Source0 files, each Model0/mm with FIVE objects, not model/schema version5. Existing public compile/forward Face validation/tessellation and GPU packet lowering passed an actual source-only six-asset control. No new closed-shell constructor/adoption was assumed. Old primitive max4 and strict Boolean mesh profiles cannot provide the complete source-qualified six-Face frame without false retagging.

New profile preserves full original sources/Face geometry/topology/qualified Face-Surface-loop IDs, derives packets through existing kernels and has explicit aggregate/handle/copy/frame limits. Global1057 closed incidence/solid:false proof remains CAD authority; arbitrary reverse Face flags remain unsupported. Root/helper ownership and one actual flow are frozen; no shared/Viewer/editor/native changes. Loader1067's Three inspection is distinct. Initial exploratory report-as-FaceBundle harness failure was retained/corrected before freeze. Planner received only the new1072number/title.


## Native complete — source-owned six Faces

Clean249c0a6c9ec2b665dddd56f80ed0dcad1ff8415f→fc0ed9b85683c3c12ac0e6164cff51dc5048d99d; [receipt6085106477](https://github.com/barocss/barocss/issues/1072#issuecomment-6085106477). Four owned GPU/example files. First build2 rejected nonexistent native.type; source-file-only degreeU/degree guard repaired, build0. Earlier exploratory FaceReport-as-bundle failure also retained. ONE first actual browser/source/API/file flow passed five captures/eleven refusals, oldfour-entry actualrefusal, eighteen actualuploads60048bytes, original1734vertices/3072triangles, authentic F interior edit retaining otherfive/sourceboundary/IDs, commoncamera/resize/copies/latebufferretention, two complete cold scenes/twelve sourcefiles. Getters0, live/runtimeconsoleempty/GL0, seven handle classesdisposed0; observed peaks2programs/2shaders/12VAOs/36buffers/2sets. No runtime/file/flow repair or replay.

Original Source0/Model0/five-object forwardFaceBundle geometry/topology/UV/qualification remain source authority, distinct from derived F32/U16 display. Global1057constructor/validator notinvoked, noBooleanretag/Solid/globalclosure/picking/embedding/devicecapacity/performance/contextrecovery/editor/publicationcertificate. GPUroot53b492638d64400b3ca976a8fe1d2df931b15610a5ef22a9a6b5fcc3790a5847; unchangedCAD42884d31 reused. Scoped clean native receipt/evidence/acceptedPNG retained and immutable handoff sent once to soleIntegration and actual Viewer/RenderEditor consumers. NativeCOMPLETE; later stages not inferred.

Next actual1069 source-only target is its original degree4 worldSource through already available native-uniform-curve-v0. Current CPU admission129samples passes and five paired SurfaceUVdegree3/PlaneUVdegree4 observations reproduce original parentpoints (max local observed residual1.7763568394002505e-15mm). Dual UV remain dimensionless JSON and original parentSource models remain separate; no new1069builder/adoption or adaptiveupgrade presumed. A bounded owned actual display/file example is selected next, with no GPU API delta or duplicate Loader1078 card.


## Next actual degree4 world-source target — #1082

After native1072 completion/handoff, GPU created [#1082](https://github.com/barocss/barocss/issues/1082), [one exact owned source/file/browser example](GPU-Degree4-Section-Source-Preview). Actual existing uniformDTO0 admits untouched1069 world degree4/count129; originalSurfaceUV3/PlaneUV4 remain dimensionless and reproduce original native parent D0 at five observed parameters. No new GPU capability needed, no new1069builder/adoption or Loader1078 target availability presumed. Native mathematical representation certificate and five local F64 observations stay separate. The ordinary line display avoids opaque coplanar parent occlusion; parentSource0 authority and UV sidecars remain original CPU/file data. One new example/client build and short actual flow are frozen; no unchanged package-build/producer replay or inherited paths.


## Native example complete — original Curve4 and dimensionless UV

Cleanfc0ed9b85683c3c12ac0e6164cff51dc5048d99d→1df07caf2a437087f26f3d695521600f49e518b4; [receipt6085425924](https://github.com/barocss/barocss/issues/1082#issuecomment-6085425924). One new owned example only. First affected client build/syntax, ONE first actual browser/source/API/file flow and first cold inspect all passed; no1082failure/repair. Existing fresh GPU/CAD compiled providers were snapshotted, not rebuilt. Four GL captures/thirteen refusals, actual129World4points/128intervals/1548-byte upload/native linepixels, one mmconversion/camera/resize/wholeframe rollback, original world/parents/UV/IDs/weights24000/source bits saved/reopened; getters0/consoleempty/runtimeempty/GL0/disposal0. Observed peaks2programs/2shaders/2VAOs/2buffers/2attachmentsets. Actual JS/types/hashes recorded; no synthetic/metafile dependency count. Own tab/server closed after live logs; server SIGINT130 is teardown.

Five local SurfaceUV3/PlaneUV4 observations remained dimensionless and reproduced native parent/world D0; max observed local Surface residual1.7763568394002505e-15mm, Plane0. No mm UV conversion or original model merge; no new1069constructor/validator/mathematical certificate, adaptive upgrade, topology/Solid/general section/globalIEEE/performance/devicecapacity/contextrestoration/editor/publication claim. Original opaque coplanar parents are CPU/file authority, not falsely drawn as a visible exactintersection overlay. One immutable native one-file delta sent once to sole Integration and Viewer/RenderEditor consumers; parent1069 actual source-only target link6085439003 is separate from producer/adoption. Native COMPLETE; Integration/consumer/publication receipts pending.


## Current next owned readiness after1082

All concrete ready direct GPU source/backend/example slices identified in this run were implemented through1059/1072/1082 and handed off with exact native receipts. The next existing owned preparation is1018 appearance: current RenderEditor Stage3 still selects existing qualified Surface materials/RGB; no caller has requested different source/uniforms per qualified Shell leaf. Settle that real requirement before a backend delta.1019 now has actual Viewer1063 approximate CPU-query design and needs no new GPU observation API; Viewer owns remaining numeric/accepted998/actualquery gates.1000 public999 remains PLANNED/unimplemented;1004 public1003 still lacks dynamic826GO.517historical/629paused and user hosts remain preserved.

Independent language audit found current clamp composition already supplies the actual bounded min need; arbitrary dynamic division lacks a frozen actual authoring/IR compatibility requirement. No missing ready GPU capability or useful new bounded card is currently established by these receipts. Record the concrete gates, maintain existing prepared cards when real requirements change, and resume the next genuinely ready owned work. Do not manufacture speculative backlog, repeat unchanged Wiki text or replay native/producer/Integration flows on a timer. Native1059/1072 acknowledgements from RenderEditor are read-only contract receipts, not actual Integration/Viewer/editor adoption.


## Current owner policy — merge availability and later integration validation

Authenticated owner transcript Sentinel_23f7733188748191ab659a36051f9322, recorded in [tracking674/comment6085589830](https://github.com/barocss/barocss/issues/674#issuecomment-6085589830) and current HANDOFF, changes barocss Integration to serial merge first, immediate exact-SHA/scope/dependency notice, and explicit later screen/Save/Open/recovery follow-ups. This policy applies to barocss only and does not expand GPU ownership or release authority.

GPU uses an ACTUAL exact merged SHA and compatible code/native receipts as dependency availability. Pending integrated UI/file/recovery checks alone do not block the next owned implementation. Record `merged; integration validation pending` until those checks actually execute; a code merge is not passed validation, consumer adoption or publication. Real merge/build/API/profile/ABI incompatibility and true tool denial remain concrete gates. Native GPU authors still complete affected build and ONE own actual flow before an immutable handoff, with original source/F64/UV/IDs, first failures and limits retained.

Integration alone writes/adopts shared product state. It sends each actual merge notice immediately to affected Executes and Planner under the new specific owner authorization. GPU does not repeat native handoffs or issue merge notices for another lane, and Planner remains no order gate. GPU's normal newly-created-Issue notice rule continues. Receipt delivery-tool acceptance, recipient acknowledgment and human read are separate.

At this policy checkpoint, the first actual new-policy merge receipt is CAD Editor1045 at d7665217c4a7ec5f9f85f7e96d239ba8594e4981, [receipt6085592416](https://github.com/barocss/barocss/issues/674#issuecomment-6085592416), with integrated follow-ups pending. It is not a GPU1059/1072/1082 merge. Those exact GPU native children remain their recorded stages until their own actual merge notices/SHAs arrive; neither policy intent nor unrelated merge makes them adopted. Existing completed proofs are not rerun.


## Actual merged GPU code availability — integration checks pending

- #1059: `f043159f971644a0890bded899d092fed8568309` — [receipt6085656162](https://github.com/barocss/barocss/issues/1059#issuecomment-6085656162); one Sphere/one native Surface common depth; original CAD source remains host authority.
- #1072: `711aa374354d0fd98521a19490f67efb9949e5a9` — [receipt6085656614](https://github.com/barocss/barocss/issues/1072#issuecomment-6085656614); 2..6 source-qualified forward Faces; Model0 with five original geometry objects, no global Shell/Solid certificate.
- #1082: `f5ebc2a0db1951d448f5621ade4f52851a400200` — [receipt6085657264](https://github.com/barocss/barocss/issues/1082#issuecomment-6085657264); original degree4 world-source example; dual UV sidecars remain dimensionless CPU/file data.

All three stages are **merged; integration validation pending**. Their actual native parent chain is now present, so unrun integrated UI/file checks alone do not block code dependencies. No new integrated flow, consumer/editor acceptance or publication was claimed. GPU does not repeat the immutable handoffs or Integration's merge notices. Existing1018 caller/material,1019 Viewer-owned query,1000 public999 and1004 dynamic1003 gates remain their actual semantic/provider conditions rather than pending-UI gates.

## Merge-first code availability — 2026-10-10

Exact1059→1072→1082native chain is now in develop atf043159f/711aa374/f5ebc2a0. Four/four/one owned paths; exact bases and child blobs matched. Assigned GPU+Planner notices sent immediately;1059also reached RenderEditor. Native actual target/files and first1072build/typeguard failure remain native evidence. Current integrated build/provider/target/cold-file checks are pending in674/[Integrationqueue](3D-Library-Integration-Roadmap#merged-code--integrated-validation-pending). OneSphere/oneSurface commondepth,2..6source-qualifiedforwardFaces and degree4worlduniformreference are distinct bounded capabilities; no generic mixed editor, Solid, adaptive accuracy or publication is claimed.


## Whole-source native Surface authoring preparation

CAD1071 is actual merged code at5c1d0c9e with integrated checks pending. The [current Face contract](GPU-Source-Qualified-Face-Scene#available-whole-source-surface-editor-provider--1071) now specifies complete candidate source/model authority, unchanged sibling retention, boundary/topology revalidation and the smaller GPU display limits before host commitment. New1057/1069 builders are also merged; current1072/1082 source-only proofs remain distinct. [Queue audit](GPU-Prepared-Execution-Queue#new-provider-receipts-and-next-owned-gap-audit--2026-10-10) records no new backend gap from these notices; separately owned1092 mixed source authoring is ready without another GPU API. Future same-consumer edit/accepted-save/reopen flow is PLANNED, not a completed editor result.


Soft-boundary1004 now tracks actual826 order-successor NO-GO383f5761→1c37c160 ([receipt6086063454](https://github.com/barocss/barocss/issues/826#issuecomment-6086063454)): volume passes but edge extension0.302261052247 exceeds0.25 fromstep106. [CPU1003](https://github.com/barocss/barocss/issues/1003#issuecomment-6086114843) remains PLANNED. The [prepared queue](GPU-Prepared-Execution-Queue#soft-boundary-provider-update--numerical-admission-still-missing) distinguishes this real model-admission gate from pending integrated UI checks; no static reference is retagged as dynamic output and no new GPU card is justified.


## READY rendered Source1 identity query — #1095

Actual Render Editor canvas-to-source requirement supplies an independent GPU gap: same-color SDF objects cannot be selected from visible RGB or inventory rows. [New owned1095](https://github.com/barocss/barocss/issues/1095) freezes current compiler/camera reuse, Source1-only synchronous pickObject, strict CSS-to-backing coordinates, source-qualified approximate result, lazy private RGBA8 identity pass/cache/rollback/budgets and ONE actual source/browser/file flow in [canonical spec](GPU-Rendered-Source-Object-Picking#frozen-ready-implementation--gpu1095). Cleanbbfd8b6d parent, isolated codex/gpu-source-picking and exact GPU/example paths are claimed before code. No native/mixed/Viewer/editor/provider gate or new kernel is needed. Root continues implementation now; prior no-new-gap audit remains dated history.


GPU1095 implementation/build checkpoint is cleanbbfd8b6d→93849abd (core1c43db9d), five owned files. First affected GPU build0 and same-flow ordinary-source/current-emitted-JS five-fixture IR/scene/visible-shader preparation passed. The FIRST actual browser attempt to authorized127.0.0.1:52215 was refused before access because admin-enforced policy verification was unavailable; own server was listening normally, then deliberately stopped130. No bypass/tab/GL/click/console/screenshot/cold-browser/file proof. [Exact current spec/evidence](GPU-Rendered-Source-Object-Picking#current-implementation-checkpoint--actual-browser-policy-blocked) retains the claim and denial. Required actual flow/native completion/handoff/merge/editor/publication remain pending. Resume only after genuine policy restoration; no old receipt replay or speculative new card. Remaining1018caller/Viewer-owned1019/public999/dynamic1003 gates are unchanged.

## New mixed consumer contract and source-only selection preparation

[Render Editor1099](https://github.com/barocss/barocss/issues/1099#issuecomment-6086521279) now freezes its independent mixed session/app using accepted parent7c8a1446 and existing1059 public complete-frame renderer. It explicitly excludes picking/per-asset materials. No new GPU API is required, and1095's pending source-only query is not its delivery gate. Native editor implementation/actual app acceptance are still separate from accepted dependency code.

[GPU source-picking consumer preparation](GPU-Rendered-Source-Object-Picking#current-consumer-separation-and-future-host-acceptance--render-editor1099) now names the future source-only host decisions: actual content-coordinate conversion, accepted versus dirty-draft identity, hit invalidation, miss versus refusal, existing inventory selection, contextual Help/focus and one future source/file/UI flow. These are PLANNED host decisions, not a mixed query or new GPU implementation. The existing1095 claim/first policy denial is preserved; no retry, duplicate Issue, completed native handoff or publication follows.1018 still has no distinct qualified Shell material caller from this contract.

## Received curved trim candidate provider — native and display stages separate

[CAD1083](https://github.com/barocss/barocss/issues/1083#issuecomment-6086364869) native4b95cf64 supplies stored-UV candidate cycles and original World schema0/eight-object sources; received evidence includes its repaired affected build/new source flow. This is not a compatible curved-trim GPU Face profile or material-region display receipt. [Exact consumer limits and next gates](GPU-Degree4-Section-Source-Preview#new-native-trim-candidate-receipt--cad1083) preserve original world versus dimensionless UV authority, existing1072 exact-five-object profile, unchanged1082 world-line support, pending serial adoption and active/unproved CAD1098 classification. A new bounded display implementation needs an actual consumer and admitted geometry contract; no support is fabricated from this handoff and no speculative card or old producer flow is added.

Subsequent actual receipts supersede those two preparation stages:1083 is now **merged; integration validation pending** at `96f3aca52e841034c19c3cc1f09e4af396a953a9`, [receipt6086634306](https://github.com/barocss/barocss/issues/1083#issuecomment-6086634306).1098 native classification is complete at `818f514a66b01dccc2706cacd995b7c532b76ab7`, [receipt6086602954](https://github.com/barocss/barocss/issues/1098#issuecomment-6086602954), but absent from that1083 merge. Actual max0/max16 uncertainty remains a successful unresolved classification; max4 queries do not constitute clipped-region tessellation. Existing GPU profile/source/budget restrictions and missing named region-display/tessellation contract remain genuine gates. No1095 browser restoration, GPU runtime adoption, integrated validation or publication is inferred.

1098 later serial adoption is now available at `14f650de5ec49e1598610a003216cc4ac6476c36`, [receipt6086687994](https://github.com/barocss/barocss/issues/1098#issuecomment-6086687994), exact parents96f3aca5/818f514a and four additive CAD-owned paths inspected. Status **merged; integration validation pending**. Earlier pending-adoption wording is historical. A compatible CPU-query consumer may use the actual merged API/native proof; this does not produce a GPU clipped mesh, expand1072's profile or restore1095 browser policy. No new bounded GPU renderer need is established by this merge alone.


## READY independent native Curve coordinate admission repair — #1102

[Actual new1102](https://github.com/barocss/barocss/issues/1102) closes a reproduced CPU display-conversion defect, separate from Loader1100 and browser-blocked1095. Original nonzeroY1e-320 is retained by native Source0/samples but scales to binary64zero at1e-10 while X remains a noncollapsed segment. Current private Curve conversion only checks final range/full-segment collapse; existing Boolean native buffers already have per-coordinate scale/F32 guards. [Frozen contract](GPU-Curve-Coordinate-Admission) claims clean14f650de, isolatedcodex/gpu-curve-coordinate-loss and exactly three GPU/example paths, existing API/profiles/units/errors, pose order/legitimate-zero handling, original authority and ONE real CPU source/API/file flow. No GL success, browser workaround, native math rewrite or schema expansion is claimed. Immediate implementation follows;1095 actual picking flow stays separately blocked.


1102 native CPU conversion repair COMPLETE at clean14f650de→6507b1c2, exactly three owned paths. FIRST affected GPU build0 and ONE actual ordinary-source/emitted-publicAPI/cold-file flow0:34cases,10refusals/7safe context-boundary admissions perprovider. No successful renderer/GL/pixel/update-retention claim; no browser bypass or1095proof substitution. [Exact proof/limits](GPU-Curve-Coordinate-Admission#native-cpu-admission-repair-complete) records original bits, stage guards, legacy segment policy, currentpublicJS/types hashes and first operational failures. Integration/Viewer adoption/publication remain separate. Next concrete owned conversion need is assessed immediately, without speculative backlog.


## Immediate next READY Surface coordinate repair — #1103

1102 is now actually merged atc38bd8d7710d6e0f33cbab7c3b0d58db2a92d1cf, integrated checks pending. GPU immediately reproduced an independent publicprepareMesh Surface conversion gap: original tinyconstantZ is lost while XYtriangles survive; both binary64scalezero and finalF32zero are accepted. [New1103](https://github.com/barocss/barocss/issues/1103) freezes actualc38bd8d parent, reused isolatedGPU checkout/newcodexbranch, four ownedpaths, one internalshared scalar guard, unchangedpublicAPI/nativeprofiles/authority, per-axisposed semantics and ONE real CPU source/API/coldfile flow. [Exact spec](GPU-Surface-Coordinate-Admission) separates directGPU/prospectiveconsumer claims from actualViewer/RenderEditor adoption. Implementation proceeds now; no browser restoration/GLproof1095 or newkernel is inferred.


1103 native CPU conversion COMPLETE clean c38bd8d→3f581537, fourownedpaths. FIRSTaffectedbuild0 andONEfirstactualsource/emittedAPI/coldfileflow0:15Surfacefixtures/58preparations/32refusals; direct realF32arrays and posed intentionalNULLcontext only, actualGLfalse. [Exactproof/supportlimits](GPU-Surface-Coordinate-Admission#native-surface-cpu-admission-repair-complete) retains originalsignedzero/native/source/packet/pose data, unchangedroot52exports/declarationhash andlegacytrianglepolicy. Immutablehandoff followsonce; actualIntegration/Viewer/RenderEditor adoption andpublication remainseparate. Nextactualpose/source gap isassessedimmediately;1095browserdenial untouched.


## Immediate next READY positive-pose scalar repair — #1107

After1103nativeproof/handoff, GPU actuallyreproduced originalcoordinate5e-324 multiplied byadmittedpositivepose.scale.001 becomingzero BEFORErotation; later sceneTranslate1 conceals theloss inbothCurve/Surface CPUmountpreparation. [New1107](https://github.com/barocss/barocss/issues/1107) freezes clean3f581537 nativeparent/newisolatedcodexbranch/fourpaths, three scalar locals andfinite/nonzeroguard BEFORE existingrotation, distinctexistingCurveGPUError/SurfaceRangeError, unchangedlateunit/F32guards andONEsource/emittedAPI/coldfileCPUflow. [Exactcontract](GPU-Pose-Scale-Admission) preserves legitimate laterrotation/cancellation andnativeauthority.1103parent is now actuallymerged29d66ad566a98f3268ce27fca315db38db722e41; integratedchecks pending, not a codegate. Implementationproceeds;1095actualbrowserdenial unchanged.


1107 native CPU admission COMPLETE at clean3f581537→ee25156d, four owned paths. FIRST affected build0 and ONE actual source/emitted-public API/cold-file flow0:64 preparations/22 refusals, original source/native/caller data retained and52 root exports/declaration hash unchanged. [Exact proof and limits](GPU-Pose-Scale-Admission#native-pose-scalar-repair-complete) distinguish null-context instrumentation from actual GL/consumer/update-retention proof. No build/flow failure, browser workaround or1095 proof substitution. The next concrete seam is whole native1101 integer-box Boolean CPU preparation; current GPU profiles do not admit its complete72-panel/body/cavity/empty result. Contract preparation follows actual provider and capability audit, without replacing kernels.


## READY whole integer-box Boolean CPU preparation — #1111

[New1111](https://github.com/barocss/barocss/issues/1111) closes a source-audited whole-result seam after1107 completion. Actual native1101 code/proof is available at059891fa; chosen cleanparent9ab76c4f also includes all three CPU conversion repairs and1105 World queries (not called here). Existing extrusion-Shell DTO,4-entry Mesh/Primitive and2..6 qualified Faces do not admit complete72-panel/body/cavity/empty results. [Frozen CPU contract](GPU-Axis-Box-Boolean-Buffers) adds one bounded public preparation API, full copied original/generated native authority and exact panel/body/shell/source/lineage ranges, actual2×2 native tessellation,288 vertices/144triangles/7776 geometry bytes, explicit basis/unit conversion and valid empty buffers. No new Boolean/tessellation kernel, fake aggregateSurface, old profile widening, renderer or browser claim. Four owned GPU/example paths and ONE source/compiledAPI/cold-file acceptance are frozen before immediate code. Later rendered presentation remains a separate contract and actual GL gate.


1111 native CPU preparation COMPLETE at clean9ab76c4f→9831bd0e. First build/flow passed; incoming1108 same-schema domain expansion triggered an explicit old positive-overlap scope guard before handoff, then the same owned build/flow passed at final head.8 accepted/16 refusals, complete cavity60/sever2/empty data, actual buffers/source/cold files and54 root exports. [Exact proof/limits](GPU-Axis-Box-Boolean-Buffers#native-whole-boolean-cpu-preparation-complete) separates native Solid proof from derived CPU/GL/consumer support. New contact/separated admission and full rendering require their own frozen actual contracts; no silent scope inheritance or browser-denial bypass.


## Immediate next READY actual contact/separated domain — #1117

[New1117](https://github.com/barocss/barocss/issues/1117) follows complete1111 CPU preparation. Actual1108 mergedbeb947f9 broadens native input admission while keeping schema/API/native limits. CurrentGPUsource accepts its complete nativevalidation then refuses the deliberately retained positive-overlap guard; this actual gap is recorded. [Frozen extension](GPU-Axis-Box-Contact-Buffers) removes only that guard, preserves all output/54exports/geometry/copy/frame/error budgets and tests representative newwholeinputs through one freshsource/compiled/coldfileflow. Clean6249d7e7 composes actualca22e770 plus exactown1111 patches, preserving originalhanded-off range; newdeltaexcludesbasecopies. No newkernel/renderer or automaticconsumeradoption. Implementationproceeds; subsequentwhole-renderer card keeps a realGLgate.


1117 native CPU domain adoption COMPLETE clean6249d7e7→716bbf08,3 paths. FIRST affected build/ONE new source-emittedAPI-coldfile flow0:24 accepted/10 refusals, full/partial contact/disjoint/far/empty data and one baseline control. [Exact proof/limits](GPU-Axis-Box-Contact-Buffers#native-separatedcontact-cpu-admission-complete) retains all source/body/shell/lineage/copies and54 exports, actual nativeCONTACT bound for edge/corner union without forged GPU execution.1111 is actually merged d3c57e41; native1117 base blobs matched before handoff. Full rendered presentation is next owned preparation and needs its real GL flow; current policy denial is not bypassed.


## Next owned rendered deliverable — prepared #1119

[New1119](https://github.com/barocss/barocss/issues/1119) prepares complete native integer-box Boolean filled rendering after1117 native CPU completion. [Detailed spec](GPU-Axis-Box-Boolean-Renderer) names exact proposedpublicmethods/wholeframe/copy/frame/units/error rules, existingmeshshader/camera reuse, one combineddraw, genuineemptytargets, maximumsteady/peakhandles/bytes, latefailure retention/loss/disposal and ONEfutureactualsource/API/browser/file flow. No old4/6-entry profile is widened and no syntheticSurface/geometrykernel replacesnative authority. Current1095same-target administrator-policy denial remains a genuineGLaccess gate with no restoration evidence;1119 has not invented a new attempt/failure or declared renderedREADY. Beforecode choose the actual compatibleadoptedCPUbase and currentauthorizedaccess. Existingpendingproviders do not turn CPUcodeavailability into a screen/pixel/consumer/publication receipt.


## Current whole-result delivery and next acceptance design — 2026-10-10

GPU1117 is now **merged; integration validation pending** at `27288bad979d1d11b408a47e06f1fddc2972c0c5`, [receipt](https://github.com/barocss/barocss/issues/1117#issuecomment-6091998317). The exact adopted three-path contents match native716bbf08. No old CPU flow was rerun and no renderer/consumer/publication result is inferred.

[Prepared renderer1119](GPU-Axis-Box-Boolean-Renderer#provider-and-acceptance-preparation--2026-10-10) now selects six existing whole native files, explicit camera/unit/lighting cases, opposite-normal cavity depth pixels, honest silhouette/contact evidence limits, one actual GL handle witness, injected late-allocation refusal labelling, external-size/loss semantics and cold-file acceptance. This is useful specification preparation; all new GL observations remain UNRUN behind the preserved1095 policy gate. No new browser attempt or renderer branch claim was made.

CAD1112 mass properties are available as a separate native provider. The renderer does not require mass or principal axes, and no actual GPU mass consumer was selected. Existing Shell1018 caller, public999 grain and dynamic1003/826 numerical gates remain separate. No new ready owned implementation or additional concrete backlog need was found in this bounded receipt/capability audit. Continue1119 or1095 when actual access restoration arrives; deepen other prepared cards only when their requirements change.


## Ready independent grammar implementation — scalar abs1124

The owner's renewed implementation direction selects [1124](https://github.com/barocss/barocss/issues/1124), [bounded scalar abs](GPU-Material-Scalar-Abs). Actual public compilation rejects abs(phase), while the existing two-clamp arithmetic control passes. The new syntax expands into that existing IR/kernel, with complete duplicate-subtree/generated-node budget accounting and an exact bounded interval. Clean1713840d parent and three isolated GPU/example paths are claimed before code. One new source/emitted-public/cold-file CPU flow verifies the real compiler; no browser or editor success is inferred. Existing1095/1119 policy gates stay preserved.

1124 native CPU grammar COMPLETE: first affected build and one source/emitted-public/cold-file flow passed20 accepted/16 refused/getters0/54 exports. [Exact native record](GPU-Material-Scalar-Abs#native-scalar-abs-compiler-completion) preserves hashes, source/copy/IR/budget and unchanged renderer/publication stages. Next scalar min/max source gap is assessed immediately through existing clamp composition.


## Immediate next independent grammar — scalar min/max1127

[1127](https://github.com/barocss/barocss/issues/1127), [exact bounded contract](GPU-Material-Scalar-Extrema), follows native1124 without an execution-order wait. Actual source min/max fade controls refuse; existing ordered clamp compositions pass. Clean60f8fe43 native parent and three isolated paths are claimed. Two scalar forms expand to existing clamp/unary/constant IR, charge all generated nodes and derive exact conservative interval extrema. Original source/local names and public IR/profile/exports stay. One new actual CPU source/emitted/cold-file flow follows implementation. No1124 replay or browser/consumer claim.

1127 native scalar min/max COMPLETE. First affected build and one new source/emitted-public/cold-file flow passed26 accepted/38 refused/getters0/54 exports; unchanged declarations and existing IR/lowering retained. [Exact native record](GPU-Material-Scalar-Extrema#native-scalar-minmax-completion) records the clean child and proof/support limits.1124 and1127 are independent CPU grammar deliveries, not renderer/editor/publication results. Immediate next owned deliverable1119 remains prepared with actual merged CPU dependency and unresolved current browser access; preserve1095's first denied proof. No further concrete grammar/consumer need is established by these receipts alone.

1124 is now **merged; integration validation pending** at `b47d0852fd260f1753ad25bfaf81368e97acf153`. GPU checked actual local parents and all three exact native path contents once; [adoption details](GPU-Material-Scalar-Abs#exact-local-code-adoption). No native flow replay or new shader/consumer/publication claim.1127 retains its separate immutable delta and native proof.

1127 is now **merged; integration validation pending** at `235164d3e0200ada546b82e03cd33559346533d4`, directly after1124 mergeb47d0852. Actual parent and all three native path contents match; [exact adoption](GPU-Material-Scalar-Extrema#exact-local-code-adoption). Both new syntax deliveries are now available locally. Native proof, later integrated validation, material-consumer adoption and publication remain distinct.

CAD1125 explicit mass-frame properties are now available at local merge `402e7922a67e65c78d0fab371c9e7c79e9dd5b02`; [bounded GPU reconciliation](GPU-Axis-Box-Boolean-Renderer#explicit-mass-frame-provider-reconciliation--2026-10-10) records exact parents/four native contents and separate producer Node24 evidence. This changes no1119 geometry basis or readiness: properties do not transform original geometry, no GPU mass-frame caller is selected, and current browser access remains blocked. Loader1131 owns its separate selected contract. No speculative consumer card or repeated producer campaign follows.

CAD1129 authored integer-box Boolean editing is now available at local merge `e82aecf6c7a37ea5338e63c8ef8ba8c7a5a0a5e0`; [GPU provider reconciliation](GPU-Axis-Box-Boolean-Renderer#authored-boolean-feature-provider-reconciliation--2026-10-10) records exact native content, producer Node24 evidence and the separately corrected final-commit identity mismatch. Complete authored sources and regenerated native geometry remain authority; current1117 preparation can consume the whole result for a later selected caller.1119 is not blocked on1129 and has no new API or changed acceptance claim. Actual GPU/editor adoption is UNRUN; browser-policy restoration is still missing.

1129's bounded local CPU/API/file integration is subsequently **verified and CLOSED** in [Integration6093110680](https://github.com/barocss/barocss/issues/1129#issuecomment-6093110680), with first Node22 build/flow0 and exact unchanged native contents at flow Root716e8442. GPU reconciled that receipt once; no provider replay or GPU/editor/pixel/recovery/publication acceptance is inferred.1119 readiness is unchanged.

Owner-requested1095 same-target server diagnosis now verifies actual52215 listener/staticHTTP200 at2026-10-10T03:06:37Z; [receipt6093142306](https://github.com/barocss/barocss/issues/1095#issuecomment-6093142306), [server/policy boundary](GPU-Rendered-Source-Object-Picking#same-target-server-diagnostic--2026-10-10). Own temporary server was cleaned up. Historical policy denial and present server absence are separate; current changed-browser authorization/restoration remains unresolved. No browser retry, GL, picking or native completion was claimed.1119 retains its actual browser acceptance gate without asserting a new current policy refusal.

## Next original-source authoring consumer — prepared1144

New [1144](https://github.com/barocss/barocss/issues/1144), [exact source-edit preview contract](GPU-Source-Curve-Edit-Preview), selects a concrete GPU-owned CPU/file composition: actual CAD1134 full-source coordinate/weight edit -> existing1055 selected uniform preview -> saved original candidate source -> cold reconstruction/re-edit. Static existing-capability and all-state duplicate checks show no new GPU API/kernel is needed. Native1134 `dbd7d389..436f8d29` is complete with first Node24 build/flow proof; inspected current shared Root716e8442 does not contain it.1144 is **PLANNED**, requiring exact shared adoption/public names and a clean compatible parent before code; no product path is claimed yet.

GPU owns only the new example flow. Before-code spec freezes Source0/Model0/mm/native coefficients/domain/IDs versus derived observations, current selected-preview version1/profile, stricter65536source/4objects/129samples/64poles limits, copies/errors/work/atomic acceptance and ONE new source/API/compiled/cold-file flow. Actual GPU/GL/editor adoption remains UNRUN; paused629 is preserved. This readying step is independent of1095/1119 browser ambiguity. Planner receives only the new1144 number/title notice; implementation starts when actual1134 code availability is reconciled.

## Ready own grammar continuation — #1146

[Bounded smoothstep ramps](GPU-Material-Smoothstep), [#1146](https://github.com/barocss/barocss/issues/1146), is READY from clean native1127 parent4de3294c in the isolated GPU checkout. Actual smoothstep(0,1,amount) source refuses SYNTAX[77,87), while the existing local clamped cubic control compiles. GPU owns only material compiler/README/new CPU flow. Literal constant ordered edges and bounded reciprocal/x lower to existing float/binary/clamp IR; three t occurrences charge real duplication plus15 generated nodes. Exact versions/paths/work/diagnostics/compatibility and ONE source/emitted/cold acceptance are frozen before code. No pending unrelated consumer prevents this grammar implementation.1144 remains separately PLANNED because shared1134 is not observed at783f1449; no timer producer/browser replay follows.

1146 native grammar is COMPLETE at774f5c18e6aae37474759f0080706a3ac4f0bdb5 under [first build/ONE CPU flow6093390890](https://github.com/barocss/barocss/issues/1146#issuecomment-6093390890):22accepted36refusals/getters0/54exports; no failure/repair or new runtime intrinsic. Sole Integration received immutable delta once; integrated validation/consumer/pixels/publication remain separate. GPU immediately selects existing1144 because exact1134 merge6cb37048 was now announced; verify its actual4files and public providers before code. No newIssue/order approval is needed.

## Curve consumer delivered; next native Surface consumer prepared — 2026-10-10

1144 native COMPLETE at993ab241e8af1fbfc205da07d7d14607cf5e6d7d ([receipt6093432630](https://github.com/barocss/barocss/issues/1144#issuecomment-6093432630)): FIRSTGPUbuild0, FIRSTflow1 due to actual CAD validator report-return assertion; repairedONEsource/emitted/coldflow0/10accepted14refusals/getters0. Whole mixed sources/native bits/IDs/UV and all selected9/9/129/9observations passed; source4object65536/count129 profile still exact. Native1146 grammar and1144 example were handed once to soleIntegration; adopted/target/publication stages separate.

GPU immediately selects/prepares [1149](https://github.com/barocss/barocss/issues/1149), [complete native Surface edit mesh composition](GPU-Native-Surface-Edit-Mesh). Its real next deliverable reuses native tessellation/public GPUmesh CPU APIs; no newkernel or publicGPUAPI is needed. PLANNED until1147 actually freezes/implements its exact high-degree/full-source writer, genuine packet-admitted fixtures and sharedexports. Existing1071 cannot be retagged to degree5.1139's actualpiecewiseC0/arithmetic D1refusals are distinct: existing tessellation usesD0+triangle normals, notD1. Actual degenerate/nonfinite packets refuse withoutfallback; C0 alone is not a blocker. Fixedproposed9×9mesh/whole-source/cold/staging/refusal/ownership/version/frame contracts and outstandinggates are recorded in detail. Planner receives only this newcard number/title.

Current remaining owned gates reconciled from actualIssues:1000 lacks999publiccontract/implementation,1004 lacks1003numericalGO/publicprovider,1018 lacks named distinctShellmaterialcaller,1019 requires noGPUdelta under actualViewer1063CPUquerychoice.1095/1119 require actualsupportedbrowser/policy-restoration/GLproof, with03:06same-targetHTTP200delivery kept separate and changedbrowser ambiguity unresolved.1082/othercompletednativeadoptions awaitsoleIntegrationfollow-up, not authorreplay. No other bounded ready gap was found in this check; no timer speculative card or repeated unchanged docs/runtime campaign follows.


## Independent ready material angle authoring

[Bounded radians authoring](GPU-Material-Radians) freezes a real source refusal and working existing multiplication control at native774f5c18. GPU will implement only radians(x) into unchanged float/multiply IR, with explicit degree input, two generated nodes and existing conservative budgets. CAD1147 remains unavailable for prepared1149; it does not block this independent source task. Native, integrated, consumer and publication stages remain separate.


## Native1152 completed; next1149 contract advanced

[1152 radians authoring](GPU-Material-Radians) is native-complete at92c0907b from774f5c18: first build0, preserved first harness nesting failure, example-only repair and ONE CPU flow26accepted22refusals/getters0/54exports. Receipt6093542448 records exact hashes and unchanged declarations/IR. Sole Integration received immutable delta once; adoption/UI/publication remain separate. Next [1149 Surface composition](GPU-Native-Surface-Edit-Mesh) now incorporates actualCAD1147 frozen names/DTO/copy/work/quality limits from6093519732. It remains PLANNED until actual native1147 delivery, shared exports and genuine packet fixtures exist. No unavailable producer or whole-source edit recipe certificate is inferred.


## Native1147 received; actual1149 fixture gate resolved

[1149 preparation](GPU-Native-Surface-Edit-Mesh#actual-native-provider-and-bounded-fixture-admission--2026-10-10) now uses actual CAD1147 cleana37f02e3/receipt6093591411 and exact public owned-validator report return. Seven saved native candidates passed new9x9 D0/triangle-normal+GPUFloat32 admission; C0 retains10D1refusals and passes. Tiny-domain candidate genuinely refuses collapsed triangle. Original/request/candidate SHA256s, independent copy policy, no stale-Loft recipe certificate and final source/emitted/cold composition are pinned. Shared6cb37048 still lacks this producer child;1149 remains PLANNED pending sole Integration code adoption. No producer suite replay or new GPU implementation claimed.


## Smoothstep1146 code adopted

[Exact1146 adoption](GPU-Material-Smoothstep#exact-local-code-adoption--integration-validation-pending) is confirmed at24577d901532a715afd6b82b9e6f9919d4d9b2aa with all three native child blobs equal. Stage merged; integration validation pending. Native CPU evidence is preserved without replay;1152 child adoption and CAD1147 availability for1149 remain independently tracked.


## Smoothstep1146 integrated CPU gate complete

[Integration receipt6093747729](https://github.com/barocss/barocss/issues/1146#issuecomment-6093747729) closes1146 at24577d90 after its first current Root build and ONE CPU/compiler/file flow:22accepted36refusals/getter0/54exports/actualGL:false. This supersedes its earlier integration-validation-pending stage for that CPU gate. No GL/editor/publication or1152/CAD1147 adoption is inferred.

## Current Root material ramp scope verified — 2026-10-10

Exact adoption **24577d901532a715afd6b82b9e6f9919d4d9b2aa**, native4de3294c→774f5c18/three exact GPU blobs. Current Node22 build and ONE frozen source/emitted/canonical IR/independent cubic/saved-cold flow passed first0:22accepted/36refusals/getter0/54exports/actualGL:false. [Verified receipt](https://github.com/barocss/barocss/issues/1146#issuecomment-6093747729), [checked674 scope](https://github.com/barocss/barocss/issues/674#issuecomment-6093747769).1146is CLOSED for this bounded CPU/compiler/file scope. Current704.4KB and native703.3KB artifacts are separate. Actual node/depth charging and literal/intermediate bounds retain oldIR; no renderer/GL/global-floating/release certificate.1152actual parent code is available;1144is independent.


## Next authored workplane consumer preparation

New native CAD [#1148](https://github.com/barocss/barocss/issues/1148#issuecomment-6093783769) supplies real arbitrary proper-plane local intent, explicit world Curve bindings and authored file/cold regeneration. GPU's [prepared #1159 workplane-to-preview contract](GPU-Workplane-World-Curve-Preview) advances SK-01/SK-08 through existing selected uniform preview APIs, with no new GPU kernel/schema/parser. Existing XY #861 and source-edit #1144 do not retain this authored plane wrapper. The planned owned deliverable is one CPU/source/file example: explicit selected world IDs, point/plane edits, whole authored/unselected native retention, signed-zero Save/cold reconstruction and real late derived-preview rejection.

At inspected shared ec20329c, CAD e9d03e79 is not adopted. The new consumer remains PLANNED, with exact source/profile/copy/identity/units/work/error limits and pinned real provider inputs; no branch, implementation, build or new preview flow is claimed. Native file inspection establishes real source sizes and pole/knot counts, not consumer acceptance. Active #1149 retains its independent Surface provider adoption gate. Future arbitrary-plane editor controls, drawing, constraints and GL pixels remain separate deliverables.


## Prepared independent grammar candidate — bounded integer power

[Integer-power material authoring](GPU-Material-Integer-Power) records an unmet scalar intensity/fade task: pow(base,literal2..8), expanded to existing left-associated multiplication IR. It preserves the current source/diagnostics/profile, conservative arithmetic bounds, depth16/work256 and actual duplicated-subtree charges. This is prepared scope, not implemented/GL/full-language support. Current #1149 and #1159 retain their real missing shared CAD code dependencies; those waits do not imply an independent compiler task is blocked. The GPU author chooses whether to select this candidate after its clean parent/API/one-flow freeze. No repeated smoothstep/radians/native work, extra standing approval gate or browser-policy bypass.


[Issue #1164](https://github.com/barocss/barocss/issues/1164) now tracks the prepared integer-power candidate. Wiki preparation preceded creation; owner easylogic/Execute GPU, compiler+README+one new CPU flow only. Native/merged radians1152 remains separate (actual merge1d66ae0a); no pow support, GL result or owner selection is yet inferred.

## Radians1152 exact code availability

[Exact1152 adoption](GPU-Material-Radians#exact-local-code-adoption--integration-validation-pending) is confirmed at1d66ae0 with three matching native blobs and parent1146 available. Status merged; integration validation pending. Existing native CPU first failure/repair/26accepted22refusals is preserved without replay. The independently prepared integer-power candidate can reuse this actual unchanged IR/parser baseline; Surface1149/workplane1159 code availability remains separate.

## #1152 bounded current compiler/file scope verified — 2026-10-10

Exact774f5c18→92c0907b/two commits/three matching bases and native child blobs merged once at **1d66ae0adc64f65cda94367515f6b1b1dbc8a10b**. Current Node22 GPU build first0,4.689s/705.1KiB and ONE ordinary-source/explicit emitted-public/cold file flow first0,.421s:26 accepted/22 refusals/getters0/54 exports/actualGL:false. Existing5026-byte root declaration hash is unchanged. [Verified Root receipt](https://github.com/barocss/barocss/issues/1152#issuecomment-6094008752), [checked scope in674](https://github.com/barocss/barocss/issues/674#issuecomment-6094008762). #1152 is CLOSED for its frozen CPU/compiler/file acceptance.

radians(x) charges two old-IR nodes for x*0.017453292519943295, argument once, with scalar±1000/node256/depth16/parser16/intermediate±1e6 guards. Nine source/control pairs per provider, independent sin/cos/explicit-degree controls, bare/local/nested composition, complete Unicode/CRLF source and saved IR/cold reconstruction passed. Nodes256 accepted/258 refused and depth16 accepted/17 refused are separate boundaries. Native first build0/704.0KiB and first parser-nesting fixture failure/example-only repair remain separate. Current bundle size reflects the current source graph. No new intrinsic/schema/renderer/geometry conversion or GL/UI/pixel/editor/performance/publication result follows.


## Integer-power1164 native complete; next provider gates checked

[1164 source authoring](GPU-Material-Integer-Power#native-implementation-complete--1164) is native-complete at a8a47ac0 from92c0907b: FIRST affected build0 and ONE first actual source/emitted/cold-file flow0,44accepted44refusals/getters0/54exports. Actual repeated products preserve IR/profile/exports and charge every duplicated base, parsed exponent and multiply; work256/depth16 controls and genuine refusals pass. [Receipt6094039762](https://github.com/barocss/barocss/issues/1164#issuecomment-6094039762), immutable handoff once to sole Integration. No current integration, material consumer, GL/editor or release claim.

Immediate next owned audit at shared656bb587 retains the real1147/1148 code-availability gates for1149/1159. No nonexistent native provider or browser restoration is inferred. New concrete authoring needs can advance independently; no repeated completed receipt or speculative next function follows merely from this Issue boundary.


## Integer-power1164 exact code available

[Exact1164 code adoption](GPU-Material-Integer-Power#exact-local-code-adoption--integration-validation-pending) is confirmed at30f1a55a with all three native blobs equal and actual1152 parent available. Stage merged; integration validation pending. One immediate native notice, one bounded local blob check and this stage update; no completed native flow replay or inferred current-head/GL/editor/release acceptance. Prepared1149/1159 keep their own CAD availability gates.


## Integer-power1164 integrated CPU acceptance complete

[Receipt6094087438](https://github.com/barocss/barocss/issues/1164#issuecomment-6094087438) closes1164 at30f1a55a after first current affected build0 and ONE source/emitted/cold-file flow0:44accepted44refusals/getters0/54exports/actualGL:false. [Scope details](GPU-Material-Integer-Power#integrated-cpucompilerfile-acceptance-complete). The earlier pending-validation stage is superseded for this bounded gate; native/current artifacts and proof remain separate. GL/editor/general pow/release is not inferred. Prepared1149/1159 remain independent provider consumers.


## Surface1149 native complete; workplane1159 selected immediately

[1149 receipt6094173855](https://github.com/barocss/barocss/issues/1149#issuecomment-6094173855) records clean68dad2d0/one newexample, firstCAD/GPUbuilds0 and ONE new source/emitted/nativeMesh/F32/coldfile flow0:16accepted14refusals/getters0. Immutablehandoff once; no GL/editor/publication. Exact1148 provider e27 now makes [linear1159 composition](GPU-Workplane-World-Curve-Preview#exact-shared-provider-and-implementation-freeze--1159) READY from a clean frozen parent. GPU immediately implements its distinct authored-plane/localintent/worldchild/selected-preview Save/cold/re-edit flow; native1161 availability does not silently widen its payload.


## Linear1159 native complete; next mixed Arc composition

[1159 native and export compatibility receipts](GPU-Workplane-World-Curve-Preview#native-consumer-complete-and-additive-export-compatibility-repair--1159) record e27→finala6a79149, originalfirstbuild/flow0 and a narrowly repaired additive-export gate with sameflow0/14accepted20refusals. Bothimmutable deltas handed once; no mixed/GL/editor/publication acceptance. Original linear format is preserved.

[Next mixedArc workplane consumer](GPU-Mixed-Workplane-Arc-Preview) closes a distinct actual source/file workflow using now-shared1161 at2ffb259f: retain mixedauthored local/world/Arccentre-radius/seam roles through existingGPUselected previews and coldre-edit. All-state duplicate/capability checks found no matchingleaf; oneownedexample suffices, no publicAPI/kernel/grammarchange. Exact contracts/pinnedinputs/oneflow and separate completion stages are prepared before code. GPU chooses this nextreadyneed, without Planner execution-order gate.


## Ready mixed Arc target #1172 selected

[New1172](https://github.com/barocss/barocss/issues/1172) consumes the distinct actual1161 envelope from clean2ffb259f through existing selected-source previews. Exact original Arc radians/nativeparameter/seam/centre-radius/source/copy/error/cap and one new CPU/file acceptance are frozen; source language and public GPU contracts remain unchanged. It starts immediately after native1159, with no native producer/linear proof replay or unrelated dependency gate. Planner receives only the newnumber/title notice.

## Current Root merge-priority checkpoint — 2026-10-10

1152 and1164 bounded CPU/compiler/file acceptance passed at their recorded exact heads;1164 is CLOSED. Actual1144/1149/1159 code is adopted;1159 count suffix preserves full key equality. Current GPU library build first0; current example flows/GL/UI remain pending. Exact head `08fd74740f7a8eddbe7bbed547b0ce713f61cd32`. [Exact merges, receipts and pending scope](https://github.com/barocss/barocss/wiki/3D-Library-Integration-Roadmap). Native first failures stay native; library build is not runtime/browser/release acceptance.

## Three completed examples now code adopted

Exact1144 at75086fbe,1149 at6c2a356b and final1159 aggregate at08fd7474 are independently confirmed with matching sole adopted example blobs. Each stage is merged; integration validation pending, requiring current source-matched emitted artifacts. Native first results/failures remain separate; no current Root/API/file/GL/editor/publish result is invented. [Curve](GPU-Source-Curve-Edit-Preview), [Surface](GPU-Native-Surface-Edit-Mesh), [linear workplane](GPU-Workplane-World-Curve-Preview) receipts and this new1172 mixed target are independent.


## Mixed Arc1172 native complete and next owned gate audit

[Native1172](GPU-Mixed-Workplane-Arc-Preview#native-mixed-arc-target-complete--1172) at8bd81414 from2ffb259f passes firstCAD/GPUbuilds and ONE first source/emitted/authored/nativeWorld/Arcroles/parameter/coldfile flow0:16accepted14refusals/getters0,observed435+54exports. Explicit originalradians/nativeparameter distinction, wholemixedauthority, nongeometrycentre/radius roles, distinctfullturnendpointIDs/C0/periodicfalse and guardedpreviousfile retention are preserved. [Receipt6094369104](https://github.com/barocss/barocss/issues/1172#issuecomment-6094369104), immutablehandoffonce. No GL/editor/otherconsumer/publication result.

Actuallatest1018/1019/999/1003 gate receipts were rechecked once: remainingcaller/ownership/numeric conditions are unchanged; they do not fabricate readyGPU support. Independentgrammar1164andnativeSurface/linear/mixed consumers proceeded while those waits remained. No additional concreteownedsource gap is established by newprovider notices, so preservecurrentclaims and preparation withouttimer-generatedtasks.


## Mixed1172 code adopted; current library compatibility remains a separate gate

[Exact1172 code](GPU-Mixed-Workplane-Arc-Preview#exact-local-code-adoption--integration-validation-pending) is confirmed at77b8a266 with one native finalblob equal. Current sixlibraryfirst0 at08fd7474 (674/6094359559) establish librarybuild compatibility;1172 changesonlyanexample. Runtime/targetauthoredfile/GL/editor/recovery remain pending and separate from the actual nativeCPUflow. Existing1144/1149/1159 examples are likewise codeadopted with their own queued currentflows. No broader package/pixel/publication proof or repeatednativecheck follows.

## Exact fast-adoption checkpoint — 2026-10-10

Actual1181geometry0/triangle typedbuffers adopted,57exports; originalandF32triangles checked and referenced65535/65536 boundary preserved. Currentflow/renderedparity pending;1182authoractive. Root `405997eb6ac55644139646af26ffd0e0c32ad8da`. [Exact commits and pending scopes](https://github.com/barocss/barocss/wiki/3D-Library-Integration-Roadmap). Merge availability and unrun current acceptance remain separate.

## Latest exact engine-scene adoption — 2026-10-10

#1182 exact233b0e39→44fc758b/three commits/four matching current bases and final native blobs adopted ONCE at **3a9627b8833e95e8d36654885b2adba46991076f**, from405997eb. Scene0 groups/shared geometry/material references, original local data versus world/normal/F32 matrices and hidden/work guards are code available.1187 has the actual dependency. Immediate GPU/Planner notices were tool-accepted. [Root receipt](https://github.com/barocss/barocss/issues/1182#issuecomment-6094860954), [pending scope](https://github.com/barocss/barocss/issues/674#issuecomment-6094860973).

Native first build0/quarter-turn false refusal, before-repair contract6094820564, engine-scene-only cancellation repair and later example key-order repair remain. Direct encoding underflow stays refused; only legitimate rounded cancellation is admitted under finite/normal/area/winding checks. Thin translated2^-25 Float32 triangle collapse still refuses. Native final12accepted/86refusals/getters0/dynamic60/GLfalse is not current Root execution. Genuine1183 rendering remains separate. Current build/flow/GL was not run; no size/54-or57-export historical record is relabelled. Root/lock/inherited render-kiosk and active1187 author tree remain.

Latest bounded readiness snapshot:1174 Viewer,1173 CAD Editor and1180 Render have implementation commits but no completed handoff;1184 UV texture is preparation. Preserve all author work. No Root broad verification, old repair replay, product push/PR/npm/deploy/release or new Issue.

## Own general engine core — actual 2026-10-10 receipt

Generic geometry #1181, hierarchical shared-resource scene #1182 and original-world ray selection #1187 are native built/one focused flow verified. Geometry and scene code are serially adopted; integrated runtime/consumer/GL/publication remain separate. [Engine roadmap](GPU-Engine-Roadmap) / [general renderer exact preparation](GPU-Engine-Renderer). Current same original browser target again refused administrator-policy verification6094863823; server normal/listener released, no bypass. Next #1183 actual rendering, then #1184 textures; full Three.js-level engine remains the target, not achieved parity.

## Exact immediate-adoption checkpoint — 2026-10-10

1187 CPU source-Number nearest front-triangle selection code adopted atop1182; current flow/GL pending, native63-export scope separate and browser denial preserved. Root `3cf97bb7a0b01940471aea6b6ed2c30fb2bdb267`. [Exact commits and pending scope](https://github.com/barocss/barocss/wiki/3D-Library-Integration-Roadmap).

## New actual CAD Body availability — #1301

[Native provider/compatibility assessment](GPU-Source-Qualified-Face-Scene#actual-restricted-translated-strip-body-provider--1301-native) records genuine restricted Body51821d21, adoption PENDING, six entire Face material proof and complete Source0 Models [16,2]. Existing GPU1072 forward/five-object/untrimmed-Support profile cannot consume it by cast, truncation or retagging. Native authority is preserved; no actual GPU Body caller or compatible clipped-face tessellation/identity contract is yet selected. Loader's current lower-strip viewers remain their own whole-Support scope. Three bounded helper audits and root inspection advance future complete-source/trim/basis/budget/acceptance preparation; no new Issue/API/render proof, producer replay or current graphics-policy restoration is inferred.

### Subsequent exact provider adoption — #1301

[Canonical scoped closure6097913350](https://github.com/barocss/barocss/issues/1301#issuecomment-6097913350) now records actual adoption `ded1ef68b9877de2b487721bc7228e37daed2865`; #1301 is CLOSED. GPU independently read the five native handoff blob IDs and compared all five adopted final blobs exactly, with actual adoption base `957e5b7042d0aa29b58c96889fc132b36f8d4890` and current Root ancestry valid. No inspection failure, native replay, build or GPU flow. The earlier PENDING statements above preserve the state when the native notice arrived; provider code is now merged with integration validation pending. This removes adoption uncertainty but does not make the incompatible GPU1072 forward/Model5 profile or untrimmed Support renderer accept the restricted Body. Named caller, real trim-aware derived mesh and explicit frame/identity contract remain unselected. Current Root #1254/#674, GPU graphics/consumer and publication stay separate.

## Independent implementation candidate — source bounds #1320

[Issue1320](https://github.com/barocss/barocss/issues/1320), [source/API contract](GPU-Source-Scene-Bounds-Plan). Existing Source1 and adopted Source2 compilers provide original primitive parameters and transforms. New pure CPU object/aggregate bounds support a future Render Frame all/selected workflow without DOM/browser or #1297 graphics approval. Preserve actual denial and #1095/#1297 renderer claims. Exact API/numeric/copy/units/paths/parent/build and one source/emitted/file flow are frozen by GPU before code; three bounded helpers may partition it. This is derived Number-space framing data, not certified shader/culling containment. Render UI adoption remains separate.
