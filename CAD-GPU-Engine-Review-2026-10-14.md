# CAD and GPU engine review (2026-10-14)

Independent review of `@barocss/cad` and `@barocss/gpu` against the owner goal: **each library reaches commercial grade**. Reference bars are the ones this wiki already names: CAD = Plasticity / OpenCascade-replicad class, GPU = Three.js class.

- **Base:** `develop` at `c997a35b` (2026-10-14). Review branch `review/cad-gpu-engine-2026-10-14`, no product code changes.
- **Method:** build, lint, type-check and test of both packages; eight parallel read-only reviews (CAD numeric core, CAD solids/documents, GPU WebGPU runtime, GPU scene/compiler/CAD bridge, language + API design, CAD capability, GPU capability, wiki roadmap); key claims re-run by hand.
- **Evidence tags:** **[reproduced]** = executed and observed in this review; **[code]** = confirmed by reading code; **[plausible]** = likely, not executed.
- This page is an analysis input for the Planner and Execute Integration. It does not change ownership, scope or priority by itself.

---

## 0. Summary

- **Correctness and defensiveness are strong.** Exact rationals, rebuild-and-compare self checks and a fail-closed design mean wrong answers are rare; most failures are refusals.
- **Neither package has the shape of a commercial library yet.** Both are collections of narrowly bounded special-case vertical slices with **no shared core** (no common B-rep in CAD, no common renderer core in GPU). Adding features on top multiplies copies.
- **The roadmap has strategy but it is buried under process logs,** and there are no commercial exit criteria (performance, browser matrix, API stability, tests). What actually lands is micro features.

---

## 1. Build and test status

| Item | CAD | GPU |
|---|---|---|
| type-check / lint / build | pass | pass (single 1.4 MB `dist/index.js`) |
| `pnpm test` | 671/676 pass, 4 skipped, **1 fail** | 286/286 pass |
| Notes | Tests import `dist/`; without a prior build **81 of 85 files fail** | Same build prerequisite. **15 test files are not referenced by any package script** |

- The CAD failure: about 10 `examples/cad-nurbs/*-demo.mjs` scripts assert `process.versions.node === '22.23.3'`. The root `package.json` has no `engines` and there is no `.nvmrc`, so any other Node patch version fails. **[reproduced]**
- The 15 unwired GPU test files mostly pass when run directly. Failures are harness issues: they need CAD `dist`, and four files import `engine-webgpu-canvas-once.test.mjs`, whose 101 tests are re-registered as nested subtests and cancelled.

---

## 2. Correctness defects (fix first)

### CAD

| # | Defect | Location | Status |
|---|---|---|---|
| C1 | Quadratic Bernstein root solver **silently drops** a root near t≈1 (or 0): `filter(t>=0&&t<=1)` discards an estimate rounded just past 1. A sign change exists, yet it returns `[]`, so curve–plane intersection reports `support-disjoint`. All curve-plane, curve-line and plane-cylinder callers inherit it. | `own-homogeneous-bernstein-roots.ts:37` | **[reproduced]** `f=[2.6e8, 34.3, -4.2e-8]` → `[]` |
| C2 | Cubic solver depends on C1 for critical points, so a root pair near an endpoint can be lost. | `own-cubic-bernstein-roots.ts` | [plausible] |
| C3 | Integer splits refused: a box of width 22/25/50/100 cannot be split at x=7 ("Stored whole pcurve lift is not exact"), because 7/22 is not dyadic. A parameter edit 20→22 makes a valid chain unbuildable. | `convex-planar-solid-proof-internal.ts:95` | **[reproduced]** |
| C4 | Same cause refuses common integer hole radii (80×40 plate: r=3 refused, r=5 accepted). | `stored-plate-hole-solid.ts` | [code] |
| C5 | Persistent face reference validates `featureId` / `outputRole` / receipt `operationId` but **never compares them**, so it can bind to another feature's face on the other body. | `persistent-face-reference-v1.ts:34-52` | [code] (not exported from `index.ts`) |
| C6 | Adaptive sampling refuses ordinary curves via the `projection===0` guard (931 of 2000 random cases throw). Shared by all three samplers. | `curve-adaptive-sampling.ts:57` | [code] |
| C7 | Absolute 1e-7 mm residual checked against a 1e-12 parameter bracket refuses valid roots on ~1e5 mm geometry; the same 1e-7 is used for dimensionless UV. | `own-curve-plane-intersection.ts:83`, `own-curve-line-intersection.ts:142` | [code] |
| C8 | Exact split plan re-reads caller objects after snapshotting (a Proxy can change the result). | `exact-straight-edge-split-plan-v1.ts:60` | [code] |
| C9 | Coordinate admission ranges disagree: `math.ts` ±1e6 vs curvature/split/sampling/elevation ±1e4. A curve can be intersected but not split or measured. | several | [code] |
| C10 | IGES export has no trim entities (142/144) and `report.geometryLoss` is the literal `'none'`. Exporting a holed face's carrier surface loses the hole while reporting no loss. | `iges.ts:20,178` | **[reproduced]** |
| C11 | Flat 33-term sum `1+1+…` refused as "AST depth 32" (left chain counted as nesting). | `expression-parser.ts:126-129` | [code] |
| C12 | `@parameter { type: length; value: 5; }` is refused, while a bare `5` in a geometry field is accepted as mm. | `parameter-semantics.ts:143-148` | [code] |

### GPU

| # | Defect | Location | Status |
|---|---|---|---|
| G1 | Public `engineSceneWGSL` does not remap OpenGL depth (-1..1) to WebGPU (0..1). Geometry between near and ~2fn/(f+n) disappears on WebGPU only. Every other WGSL path applies `(z+w)*0.5`. | `engine-webgpu-frame.ts:13`, `camera.ts:54-57` | **[code + probe]** |
| G2 | EngineScene culling differs: WebGL `CULL_FACE BACK` vs WebGPU `cullMode:'none'`. | `engine-scene-renderer.ts:246`, `engine-webgpu-pipeline.ts:39` | **[code]** |
| G3 | Canvas claim is a per-route module `WeakSet`. Mounting directional then point-light on one canvas steals the context; disposing one `unconfigure()`s the other's live context. The shared `engine-webgpu-context-claim.ts` is unused. | `native-*-webgpu-viewport.ts:70`, others | [code] |
| G4 | CAD→GPU axis convention differs: kernel-face path rotates `[x,z,-y]`, Boolean / QualifiedFace paths pass authored XYZ unchanged. The same body can appear rotated 90° about X depending on route. | `kernel-face-preview.ts:83` vs `axis-box-boolean-buffers.ts` etc. | [plausible] |
| G5 | sRGB encoding differs per route (`pow 2.2` approximation vs exact piecewise), so the same linear color gives different bytes. | `point-light-program-wgsl-body.ts:82`, `engine-uv-texture-program-wgsl.ts:59` | [code] |
| G6 | Canvas format hard-coded `rgba8unorm` (primitive route uses `getPreferredCanvasFormat`). | `native-point-light-webgpu-viewport.ts:272` | **[code]** |
| G7 | SDF camera clips along the ray, mesh path clips by planar depth, so mixed SDF/mesh clip differently off-axis. SDF caps at 100 units / 128 steps while inputs allow ±1000, with no diagnostic. | `scene-view.ts:13`, `compiler.ts:91` | [code] |
| G8 | Three error scopes popped sequentially, each with a fresh 10 s bound: worst case 30 s, breaking the shared-deadline design. | `webgpu-primitive-viewport.ts:283-286` | [plausible] |
| G9 | `build:library` bundles without `--external:@barocss/cad`, so consumers ship two CAD copies. The `"./source"` export points at `dist`. | `packages/barocss-gpu/package.json` | **[code]** |

---

## 3. TypeScript API design

**Verdict: not commercial grade.** The public surface is an archive of per-feature, per-version entry points with no façade.

- **Scale:** CAD `index.ts` has 1,861 named re-exports plus 13 `export *` (719 runtime values, 122 `*Error` classes, 166 `validate*`). GPU has about 505 (25 `mount*`, six material compilers, `PrimitiveSceneRenderer` / `V1` / `V2`, …).
- **Process vocabulary in names and data:** `buildOwnPlateCircularHole`, `exportQualifiedTranslatedStripBodyBinaryStl`, `XYAffinePrismFeatureDocumentV1/V2`, `profile: 'source2-typed-mixed-generation-v0'`, `taskToken`, `kernelResultRevision`.
- **Mixed error model:** result objects (`compileGpu`, `compileCadModel`, `renderer.update`) vs throws (`mountScene`, source2 compilers, `exportIGES` `RangeError`). GPU diagnostic codes are guessed from message text by regex (`gpu-compiler.ts` `code()`).
- **Units:** suffix-encoded with mixed spelling inside one request (`centreMM` with `parameterIds.centerX`); GPU "scene units", CAD mm, GLB metres.
- **Packaging:** versions `0.0.0` / `0.0.0-experimental`, no stability tags, no `sideEffects: false`, GPU bundle inlines CAD.
- **Good:** frozen deep-copied outputs, getter inputs refused, ranged AST diagnostics, deterministic output. The `cad` namespace in `public-api.ts` is the right direction for a façade.
- **Hello-world comparison:**
  - Lit box + orbit camera: 18 lines. Orbit is not in the library (hand-written); light is fixed. Three.js: ~15 lines with `OrbitControls`; Babylon: ~6.
  - Plate with hole + STL/IGES: 16 lines. Needs `buildOwnPlateCircularHole` with six `parameterIds` and a six-field revision context; STL hand-written; IGES loses the hole (C10); no STEP. replicad / CadQuery: ~3 lines.
- **Source readability:** many files are written as minified one-liners (2–4k characters per line). Each module re-implements a 30–40 line `snapshot` / `same` / `check` / Error block (`function snapshot(` appears in 159 CAD files; an estimated 5–10k duplicated lines).

## 4. CSS-based languages

**Verdict: CSS-shaped, not CSS, and actually three dialects.** Today the familiar look costs more than it gives.

- Standard CSS rejected: `.class`, `#a, #b`, `:root{--x}`, `var(--x)`, `red`, `rgb(255 0 0)`, `1px`, `!important`, nesting, `transform: rotateX()`, `0.3rad`, omitted final `;`.
- Selectors are type or `#id` only; no classes, groups, hierarchy or inheritance. `calc()` accepts exactly one `$a OP $b` (`calc($p*2)` and `calc(($a+$b)*2)` fail). `@repeat` has no index variable, so patterns cannot be expressed. Caps: 32 objects (GPU), 16 geometry declarations (CAD).
- Three dialects:

  | | Parameter | Unit | Vector | Selectors |
  |---|---|---|---|---|
  | GPU scene | `@param p:length(2scene)` | `2scene` | `1 0 0` | type / `#id` |
  | CAD | `@parameter #r { type: length; value: 1 cm; }` | `1 cm` | `[0,0,30]` | none |
  | Material | `@shader #w { @uniform t: float(0,2,0); … }` | — | — | — |

  A scene cannot reference a material or a CAD model.
- **Version fragmentation:** GPU v2 features are spread over eight compile functions with different subsets (`@when` compiles in only two). Source `version:` and the API option must both match. CAD has v0–v3.
- **Diagnostics:** always stop at the first error, no recovery; material diagnostics lack line/column.
- **CAD source** has no box, hole, sketch, Boolean or fillet; a box is six hand-written NURBS patches (`examples/cad-nurbs/axis-box.css`).
- **Real strength:** CAD dimensional checking (length × length used as a coordinate gives a UNIT error at the right column), mm/cm/m normalisation, typed `@function`.
- **For AI agents:** the CSS look invites standard-CSS output that is then refused. Multi-error diagnostics with "did you mean" hints are what would turn the language into an advantage.

## 5. CAD modeling capability

**Verdict: a collection of exact-arithmetic special cases, not a general kernel.** There is a shared NURBS `Curve` / `Surface`, but **no shared Solid / B-rep type**: 16 distinct solid / shell / body result types; `cad.model()` exposes a four-way `CadBody` union (`modeling.ts:162`). `CadModelLimits` (`modeling.ts:216`): 6 nodes, 2 sketches, 2 extrusions, 1 each of cut / union / intersection / hole, 2 chamfers, 8 polygon points, ±10000 mm.

| Area | Status | Restriction |
|---|---|---|
| NURBS curve/surface evaluation, derivatives, curvature, knot insertion, degree elevation | **General** | Accurate (≤1.6e-9 relative vs finite differences) |
| Sketch solver | Restricted | 8 constraint kinds, 16 points / 32 constraints, convex 3–8 point profiles, under-constrained refused |
| Extrude | Restricted | Convex polygon or circle, +Z only, no draft |
| Revolve / sweep / loft | Restricted | Surfaces only (not solids); revolve Z-axis 360° only; sweep translational only |
| Boolean union / subtract | Restricted | **Two integer axis-aligned rectangles only.** Box − cylinder, rotated box ∪ box, three-box union all refused **[reproduced]** |
| Intersect | Restricted | Convex ∩ convex |
| Fillet / shell / offset / draft | **Missing** | |
| Chamfer / hole / pattern / mirror / rotate | Restricted | 2 axis-parallel edges / 1 hole / origin-based cardinal axes, ±90/180/270°, 2–4 instances |
| Parametric history | Restricted | Suffix rebuild and Save/Open within 6 nodes |
| Persistent naming | Restricted / missing | Isolated module plus C5 |
| Assemblies | Restricted | Placement tree, no mates |
| IGES | Restricted | Entities 126/128, 16 objects, imports only its own writer's output |
| STEP / OBJ / glTF / DXF / 3MF | **Missing** | |
| STL | Restricted | Binary, convex-planar, ≤40 triangles |
| Tessellation | Restricted | Uniform 2..64 grid, no chordal / angular tolerance |

Performance: single operations on 6–12 face bodies take 100–270 ms (exact rationals, deep freeze, snapshot validation). This will bottleneck at general B-rep scale.

## 6. GPU rendering capability (starting from the camera)

**Verdict: about 20 independent mount entry points (6 WebGPU viewports + 9 WebGL2 renderers), not one engine.** Many "engine" modules are CPU validators with no renderer consumer.

| Area | Status | Notes |
|---|---|---|
| Perspective camera | Partial | RH look-at, GL depth + WGSL remap, FOV 10..100, eye ±1000, no reversed-Z |
| Orthographic | **Missing** | |
| Orbit / pan / zoom, fit-to-bounds | Partial | **Lives in `barocss-viewer`, not GPU**; turntable only |
| Resize / DPR | Partial | Caller passes backing size (≤2048); no DPR / ResizeObserver |
| Picking | Partial | CPU brute-force raycast (no BVH, not wired to a renderer) plus a separate WebGPU r32uint ID readback |
| Scene graph | Partial | EngineSceneV0: ≤32 meshes, depth ≤16; **only the WebGL2 renderer consumes it**; WebGPU viewports bake world positions |
| Instancing / LOD / sorting | **Missing** | |
| Frustum culling, draw batches, clips, lighting bindings | Code only | **Zero renderer consumers** **[code]** |
| Incremental updates | **Missing** | Camera / highlight change rebuilds pipelines and buffers |
| Materials | Partial | Unlit, Lambert (≤4 lights). **No PBR, Phong, normal maps, spot/area, IBL, shadows** |
| Textures | Partial | ≤1024², nearest + clamp, no mipmaps |
| Transparency, MSAA, HDR / tone mapping, post-processing | **Missing** | |
| Render loop | **Missing** | No rAF; `onSubmittedWorkDone` wait plus offscreen copy every frame |
| Device loss | Terminal | No automatic recreation ("explicit remount required") |
| WebGL2 fallback | Partial | Primitive viewport only |
| Multiple viewports / worker | **Missing** | Each viewport owns its canvas and device |

- **One frame cannot combine** directional + point light + UV texture + CAD face + highlight: each is a different viewport and pipeline, and canvases are exclusive, so they cannot be layered either.
- **Duplication:** after name normalisation, directional vs point-light viewport differ in **10 of 526 lines** **[reproduced]**; frames 260/260 identical; program WGSL 97%; surface-uv01 viewport 90%. Roughly 2,000+ lines are copies of one lifecycle.
- **Orphaned shared runtime:** `engine-webgpu-*` (19 files, 1,021 lines: session, wait budget, device loss, error scopes, readback, claim) is well tested but imported by **none** of the six public viewports **[code]**. Fixes do not propagate (G1, G3, G8 are right in one copy and wrong in another).
- **Done well:** TS↔WGSL uniform layouts match everywhere; `bytesPerRow` 256-aligned at all readback sites; every `mapAsync` unmaps and destroys; error scopes balanced; primitive geometry normals/winding correct; uint32 index switching correct.
- `webgpu-platform.ts` types descriptors as `object`; adopting `@webgpu/types` would catch G6-class and limit mismatches at compile time.

---

## 7. Wiki roadmap

**Verdict: strategic content exists (CAD 8 stages, 129 requirement IDs, Plasticity bar; GPU E0–E6 mapped to Three.js classes) but is buried under process logs, and commercial exit criteria are missing.**

- **Scale and churn:** 658 pages, ~1.95M words, 4,173 commits (3,352 on 10-09..10-11). +953,265 / −12,203 lines (1.3% deleted): append-only, never pruned.
- **Commercial definition gaps:** no target users / personas, **no performance budgets** (fps / ms / memory), no browser / GPU matrix, no semver / API-stability policy, no test-coverage target, no docs bar. QA is explicitly deferred until "after functional gates".
- **No milestones:** stages are not tied to versions, dates or exit tests. Module agents pick the next ready Issue, so micro tasks accumulate.
- **Signal to noise:** ~30 strategic pages vs ~600 feature / contract / receipt pages. 137 page names match roadmap / backlog / queue / plan (16 "Roadmap", three GPU roadmaps plus a queue). 59 Selected-Contract, 23 Preparation, 14 Physical-QA, 12 Receipt pages. GPU-Engine-Roadmap: 175 of 215 headings are process notes; 3D-Library-Integration-Roadmap is 863 KB. CAD-Product-Roadmap opens with an adoption log; the stage table begins around line 227. Home.md contains localhost links; there is no `_Sidebar`.
- **Priority inversion:** the largest commercial gaps (general B-rep Boolean, fillet, STEP, PBR, shadows, unified renderer, camera controls) are named but not scheduled; camera controls have no item at all. What lands is `abs()` (arguments bounded to ±1000), literal-edge `smoothstep`, origin-only mirror.
- **Out of sync with code:**
  1. GPU-Engine-Roadmap lists renderer #1183 as "Not adopted… BLOCKED", but `mountEngineScene` was adopted and exported on 10-11.
  2. Point lights are described as a future named stage, but `prepareNativePointLights` and the WebGPU point-light viewport are exported.
  3. Home says both packages are private experimental; both `package.json` files are `private: false` with `access: public`.
  4. CAD-Feature-Backlog shows 2 of 129 checked; partially shipped items have no partial state.
- **Progress unit:** contract / receipt counts, not user capability. No single source of truth (Progress, Specification, Integration Roadmap, module roadmaps, backlogs, manuals and Issues contradict each other).

---

## 8. Recommendations: order toward commercial grade

### Principle
**Consolidate the core before adding features.** Adding shadows or fillets to the current structure creates a seventh copy. The current mode (module agents pick ready Issues and ship micro features) will not fix this on its own; the "core" milestones below need to be pinned above feature work.

### CAD
1. **One B-rep data structure** (half-edge shell / solid, trimmed NURBS faces with pcurves, tolerance and sewing model) replacing the 16 result types and the 6-node cap. Everything else depends on it.
2. **Numeric policy:** relax dyadic-only exactness to "exact or tolerance-certified" (C3, C4); scale-relative tolerances (C7, C9); bracketed root isolation (C1, C2).
3. **General surface–surface intersection + face split / trim** → 4. **General Boolean** with classification and healing.
5. **Solid sweep / loft / revolve, non-convex and holed profiles, draft** (can run alongside 3–4).
6. **Fillet / shell / offset** → 7. **STEP AP214 + tolerance-driven tessellation**, with STL / glTF / 3MF on top. Persistent naming alongside 4–6.
- Immediately: property / fuzz tests over ordinary integer parameter ranges (they find C1, C3, C4, C6 in seconds); fix C5 and C10.

### GPU
1. **One renderer core:** one device / context owner, one scene (extend EngineSceneV0), a frame graph, materials and lights as data. Move the six WebGPU viewports onto it and adopt the orphaned `engine-webgpu-*` layer as its base. One shared clip/depth helper and one sRGB helper (removes the G1 / G5 class).
2. **Persistent resources and a real frame loop:** pipeline cache, long-lived geometry buffers, camera / transform changes as uniform writes only, rAF scheduler, direct swapchain present, DPR / ResizeObserver, device-loss recreation, WebGL2 as a backend of the same core.
3. **Camera completeness** (parallel with 4): orthographic, native [0,1] depth + reversed-Z, orbit / pan / zoom / fly, fit-to-bounds and auto near/far moved from Viewer into the core, GPU ID picking unified with the CPU ray, camera tweening.
4. **Scene scalability:** wire frustum culling and draw batches into the renderer, instancing, sorting, BVH raycast, uint32 everywhere, lift the 32-mesh cap.
5. **Materials and lighting:** PBR metal-roughness, mipmapped filtered textures, normal maps / tangents, unified light list (>4, spot), sorted transparency, HDR + tone mapping, MSAA; then shadow maps (CSM) and IBL.
6. **Post / overlay passes:** screen-space outline, thick lines / points / text, FXAA / SSAO / bloom, multiple viewports, OffscreenCanvas, glTF loader, pinned performance benchmark.

### API and language
1. **Façade layer:** GPU `createViewer(canvas, { scene, camera, controls: 'orbit', lights })`; CAD fluent `sketch().rect().extrude().hole()` with `toSTL()` / `toSTEP()`. Move V1/V2, `Own*`, `Qualified*`, `Native*` and per-feature validators to `/advanced` or `/internal` subpaths; drop process vocabulary from names.
2. **One error model** (`Result<T, Diagnostic[]>` or a single `BarocssError` with `code`), codes assigned at the throw site.
3. **Decide the language direction first:** real CSS syntax (`--x` / `var()` / classes / nested `calc()`) or drop the CSS look. Then one grammar (one parameter, unit and vector form), `@version` in source only, and one `compile(source)` instead of 18+ compile functions.
4. **Diagnostics:** multiple errors with recovery, one range shape, "did you mean" hints for standard-CSS input (largest win for AI agents).
5. **Composition:** classes / groups / hierarchy with transform inheritance, indexed `@repeat`, components and imports; sketch / hole / Boolean / solid primitives in CAD source.
6. **Packaging:** GPU depends on CAD as external, per-module ESM with `sideEffects: false`, stability tags and semver; `test` scripts build first and include the 15 unwired files; pin Node with `engines` and remove hard-coded Node version asserts.

### Wiki
1. **One canonical page per library** (`CAD-Roadmap`, `GPU-Roadmap`, ~600 line cap, rewritten in place, not appended). Receipts go to Issues.
2. **Archive namespace:** move `*-Receipt`, `*-Selected-Contract`, `*-Preparation`, `*-Physical-QA-*`, `*-History-*` and dated checkpoints to `Archive/…`; feature contracts to `CAD/Specs/…` and `GPU/Specs/…`. Merge the three GPU roadmaps and the queue; merge the three cross-library roadmaps.
3. **Capability matrix as status source of truth:** per requirement ID, None / Restricted / General / Commercial, one-line supported profile, code symbol and test; lint it against `index.ts` exports.
4. **Commercial exit criteria section:** features (129 IDs at General), robustness (Boolean / fillet fixture corpus failure rate), performance (e.g. 10k-face Boolean under N ms, 60 fps at X draws), exchange (STEP round-trip corpus), API (semver, frozen surface), tests (coverage, fuzzing), docs, browser matrix.
5. **Versioned milestones** (example):
   - CAD: v0.1 sketch + constraints + extrude/revolve → v0.2 general B-rep + curved Boolean → v0.3 fillet / chamfer / shell → v0.4 feature tree + persistent naming → v0.5 STEP / assemblies → v1.0 QA gate.
   - GPU: v0.1 unified core + unlit + orbit camera → v0.2 PBR + textures + directional / point / spot → v0.3 shadows, IBL, transparency → v0.4 glTF, instancing, animation → v0.5 picking, culling, LOD, post → v1.0 performance / QA gate.
6. **Home.md** as a ten-minute orientation plus a `_Sidebar`. Agents edit only the Status cells and "Changelog (last 10)" of canonical pages.
