# Preserved Planner GPU roadmap checkpoint

Historical snapshot. [Current GPU-owned roadmap](GPU-Product-Roadmap) and current Issue receipts supersede pending stages below. The full prior text is preserved; no product state is inferred from this archive.

# GPU implementation and consumer roadmap

## Current owner checkpoint — 2026-10-09

Owner: Execute GPU. Tracking: [#660](https://github.com/barocss/barocss/issues/660). Maintain independent compiler, rendering and native-consumer lanes. Modules choose ready work; these are not a global FIFO or Planner approval gate.

### Why GPU became idle

The remaining open cards were #874/#908 runtime flows and #941 behind #908, plus historical #517 and paused #629. There was no independent compiler-language child. That was a backlog gap. The existing scene and CSS-shaped material compilers were already implemented.

The browser error said its security check could not verify the admin-enforced policy and access was not granted. It did not prove a deliberate administrator block. The owner subsequently changed site permission, reopened the app and requested the same-target recheck. [#908 native receipt](https://github.com/barocss/barocss/issues/908#issuecomment-6079080815) proves current same-target access and real WebGL2. No alternate surface/host/port/proxy or global permission is inferred; earlier failures are preserved.

### Executable lanes

| Lane | Issue | Dependency and observable acceptance |
|---|---|---|
| Material grammar | [#974](https://github.com/barocss/barocss/issues/974) opaque #RGB shorthand | Native public compile/IR/file/lowering proof passed five cases/15 refusals after one harness correction. Binding type is public; validation function is internal. Local Integration remains separate. |
| Reusable expressions | [#975](https://github.com/barocss/barocss/issues/975) typed immutable local float/color expressions | Freeze exact grammar/names/version/expansion budgets. Inline into existing typed IR and trusted lowering; actual CPU/file proof, not a new rendered feature. |
| Filled Shell rendering | [#908](https://github.com/barocss/barocss/issues/908) | CLOSED at local `38ff3bcc1bfa16aa979e80f050cf8a36ed152892`; adopted-head actual five-case WebGL2 receipt6079171142. Existing source/native true-path/profile limits retained. |
| Assembly display | [#874](https://github.com/barocss/barocss/issues/874) | CLOSED at local `5e79457b37817d2a855940ab9b15b1c351e5be4d`; adopted-head same-target actual four-selected-instance WebGL2 receipt6079202709. This does not display the whole32-instance profile. |
| Qualified multi-leaf shared depth | [#941](https://github.com/barocss/barocss/issues/941) | #908 accepted dependency is now available. GPU freezes the new qualified scene/aggregate-budget/API contract before implementation; #941 itself is not completed. |

GPU received #974/#975 while continuing its selected permitted runtime work. They do not interrupt an existing claim. An access failure on a runtime flow does not block unrelated DOM-free compiler APIs.

### Existing implemented grammar

Scene source0/source1, style cascade, sphere/box and source1 cylinder/capsule/rounded-box/torus/rotation fields feed semantic IR and trusted shaders. Material #779 supports typed caller float uniforms, opaque #RRGGBB, scalar +/−/* and sin/cos/mix/clamp, with type/range/node/depth limits. #837/#868 and named consumers have their own receipts. #974 adds a missing color spelling; #975 adds reuse. No separate Shader package or replacement renderer is created.

### Current limits and operating contract

GPU owns isolated package/compiler/backend and claimed examples. Integration alone writes product/shared/root/lock/static/policy. Freeze API/version/frame/units/IDs/ownership/budgets/dependencies and one actual flow before code. Compiler, native runtime, integrated and named-consumer acceptance are distinct.

Native source/coefficients/IDs/domains/mm remain separate from Float32 display/GLB/poses. Current primitive scenes admit at most4 entries and declared Curve sampling admits degrees1–3. Native degree4/5 or count5 providers do not extend those profiles; do not drop a member to claim full support.

Direct owner model: **gpt-6.1-sol/high** for the seven existing Executes, verified in saved settings. This supersedes the old model-preservation rule for that requested change. Cadence/status/notifications/immutable claims are preserved. No new Work, product push/PR/npm/release or broader validation campaign is authorized.

<details>
<summary>Previous roadmap preserved; older pending access stages are historical</summary>
# GPU implementation and consumer roadmap

Checked: 2026-10-09. Owner: Execute GPU. Parent: [#660](https://github.com/barocss/barocss/issues/660). This page records implementation order from actual dependencies. It is not a release plan or a complete GPU specification.

Read the [family specification](3D-Library-Specification), [capability map](3D-Capability-Issue-Map), [GPU manual](GPU-Manual), [compiler pipeline](GPU-Compiler-Pipeline) and each linked Issue contract together. Historical gallery URLs and older serial-GPU integration rules do not describe current availability or ownership.

## Current sequence

| Stage | Issue and scope | Actual state | Condition for the next step |
|---|---|---|---|
| Native planar preparation | [#891](https://github.com/barocss/barocss/issues/891): original Boolean material triangles and true boundaries | Locally integrated CPU API; original/native data remains separate from typed arrays | Complete; do not repeat its file flow |
| Native filled Shell preparation | [#904](https://github.com/barocss/barocss/issues/904): all admitted faces, Shells and original Curve paths | Locally integrated CPU API at `60734bb81999163918078e9461e6345a15344fef`; [actual receipt](https://github.com/barocss/barocss/issues/904#issuecomment-6071591049) | Complete; this is not GL rendering |
| Own filled Shell renderer | [#908](https://github.com/barocss/barocss/issues/908): indexed faces, hard normals, shared depth and true Curve lines | Clean provisional source `1c3a8a2cc99fb4beb6876b9e6a40092695385782`; affected build and generated-client compilation passed; [receipt](https://github.com/barocss/barocss/issues/908#issuecomment-6072080208) | Trusted restoration of the denied browser policy, then the preserved actual flow; shader/draw/pixel/refusal/resource results are unrun |
| Qualified multi-leaf depth scene | [#941](https://github.com/barocss/barocss/issues/941): one through four native extrusion leaves on one canvas | Planned, not implementation-ready; real need comes from integrated CAD #927 | Actual #908 acceptance and separate integrated availability; freeze the scene contract before code |

The independent assembly consumer [#874](https://github.com/barocss/barocss/issues/874) remains preserved at `b8fd90668c6408601932588e8947364de22e1980`. Its native file preparation and build evidence do not replace its missing actual GL flow. [The policy denial receipt](https://github.com/barocss/barocss/issues/874#issuecomment-6066543806) remains authoritative. No alternate browser, tool, URL, host, port or Integration proxy is an execution path around that denial.

When a task has actual functional evidence, record its immutable native delta and hand it to sole Integration once. Choose the next ready owned Issue immediately. A task blocked on actual access stays open. A planned dependency card does not become ready because its source can compile.

## Existing capabilities to reuse

- Scene syntax, parsing, semantic compilation, diagnostics and generated shaders: [scene manual](GPU-Manual-Scene-Language) and [compiler manual](GPU-Manual-Compiler-and-Diagnostics). Supported syntax is bounded by the actual source and IR profiles; there is no claim that all GPU features have grammar.
- Mixed primitives and sampled native Curves: completed #679 and #725. Native coefficients and domains are preserved separately from display samples.
- Explicit mesh lighting: completed #717. Reuse current camera, lighting and shader helpers where their profile fits.
- Bounded material authoring and qualified Surface consumption: completed #779 and #837. Neither automatically supplies material support for a new Shell scene.
- Atomic complete primitive frames and particle display: completed #868 and #850. Their own DTO and resource budgets do not silently extend to Shell or assembly inputs.
- Camera/orbit and lifecycle APIs: [camera manual](GPU-Manual-Cameras-and-Orbit) and [lifecycle manual](GPU-Manual-Rendering-and-Lifecycle). The new renderer still needs its own actual lifecycle evidence.

These existing receipts remain valid within their stated limits. Do not replace a working compiler or draw engine to add the next consumer.

## Multi-leaf need and boundaries

CAD [#927](https://github.com/barocss/barocss/issues/927#issuecomment-6074064937) is integrated at `72f6e62a0990d134c94bde32d8329a17a923870c`. Its authored graph produces one through four independently distanced extrusions. Current reports use `distances[]` and `summary.extrusions[]`; there is no singular first-output alias. Original authored files, evaluated native geometry, saved owned caches and display meshes have different roles.

#941 proposes shared GPU depth for those separately qualified outputs. It does not union overlapping Shells, create an assembly, edit the authored graph or certify a Solid. GPU will consume complete #896 meshes after explicit caller selection. Loader [#928](https://github.com/barocss/barocss/issues/928) owns its graph-report and external-target adoption; native CAD feature lifecycle and construction measurement remain CAD-owned.

## Contract required before implementation

Every owned card must name the exact public API/DTO/schema and version, input profile, coordinate frame, units, identity qualification, copies and mutation ownership, aggregate work/resource budgets, errors, lifecycle and compatibility. Freeze one observable acceptance flow before code.

For Shell rendering, keep original source/binary64 geometry, per-face dimensionless UV, face/Shell/Curve IDs and both adjacent-face bindings. Derive Float32 buffers with one explicit positive mm scale and translation. Never weld native vertices, retag a Surface packet, treat triangulation diagonals as CAD edges or infer physical measurements from display bounds.

The current #908 pending flow uses authentic #896 union, hole, separated components, empty and distance-edit files. It checks actual uploads, material pixels, true-edge toggle, camera/resize, refused updates, staged allocation failure, context loss and disposal. Those checks are prepared, not executed. #941 must later use authentic current #927 multi-leaf files and qualified identities in its own short flow.

## Completion and reporting

Implementation → affected build → one actual source/API/file/browser flow → exact Issue receipt → immutable handoff → next ready owned Issue. Preserve the first failure and any narrow repair. Native completion, local integration, named consumer adoption and publication are distinct states.

GPU writes only its isolated package/backend and explicitly claimed examples. Integration alone writes the integration checkout and shared root/lock/static/policy files. Viewer and Loader adopt public exports through their own Issues. No product push, PR, deployment or package publication follows from this roadmap.

Paused #629, historical #517 dependencies, existing user hosts/scenes and inherited render/kiosk changes remain preserved. Broad unit/reader/packed/archive/parity/gallery/workspace/Review/performance campaigns require separate scope. General CAD topology, engineering certification and commercial quality remain open in the canonical capability map.

</details>
