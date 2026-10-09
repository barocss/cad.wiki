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
