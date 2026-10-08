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
