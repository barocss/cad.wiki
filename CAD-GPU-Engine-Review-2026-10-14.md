# CAD and GPU engine review (2026-10-14)

Independent review of `@barocss/cad` and `@barocss/gpu` against the owner goal: **each library reaches commercial grade**. Reference bars are the ones this wiki already names: CAD = Plasticity / OpenCascade-replicad class, GPU = Three.js class.

- **Base:** `develop` at `c997a35b` (2026-10-14). Review branch `review/cad-gpu-engine-2026-10-14`, no product code changes.
- **Method:** build, lint, type-check and test of both packages; eight parallel read-only reviews (CAD numeric core, CAD solids/documents, GPU WebGPU runtime, GPU scene/compiler/CAD bridge, language + API design, CAD capability, GPU capability, wiki roadmap); key claims re-run by hand.
- **Evidence tags:** **[reproduced]** = executed and observed in this review; **[code]** = confirmed by reading code; **[plausible]** = likely, not executed.
- This page is an analysis input for the Planner and Execute Integration. It does not change ownership, scope or priority by itself.
- **Follow-up (2026-10-15):** sections 9–10 add a CAD deep dive (numeric strategy and performance, real usage, core convergence, trajectory, 15-part scenario test) and GPU usage and trajectory. Remaining GPU scenario/performance/fuzz and CAD fuzz results will be appended when complete.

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
| G1 | Public `engineSceneWGSL` does not remap OpenGL depth (-1..1) to WebGPU (0..1). Geometry between near and ~2fn/(f+n) disappears on WebGPU only. Every other WGSL path applies `(z+w)*0.5`. | `engine-webgpu-frame.ts:13`, `camera.ts:54-57` | **[code + probe]** — fix `91181135e` exists, not on develop as of `e52aafad` |
| G2 | EngineScene culling differs: WebGL `CULL_FACE BACK` vs WebGPU `cullMode:'none'`. | `engine-scene-renderer.ts:246`, `engine-webgpu-pipeline.ts:39` | **[code]** |
| G3 | Canvas claim is a per-route module `WeakSet`. Mounting directional then point-light on one canvas steals the context; disposing one `unconfigure()`s the other's live context. The shared `engine-webgpu-context-claim.ts` is unused. | `native-*-webgpu-viewport.ts:70`, others | [code] — fix `34896499e` exists, not on develop as of `e52aafad` |
| G4 | CAD→GPU axis convention differs: kernel-face path rotates `[x,z,-y]`, Boolean / QualifiedFace paths pass authored XYZ unchanged. The same body can appear rotated 90° about X depending on route. | `kernel-face-preview.ts:83` vs `axis-box-boolean-buffers.ts` etc. | [plausible] |
| G5 | sRGB encoding differs per route (`pow 2.2` approximation vs exact piecewise), so the same linear color gives different bytes. | `point-light-program-wgsl-body.ts:82`, `engine-uv-texture-program-wgsl.ts:59` | [code] |
| G6 | Canvas format hard-coded `rgba8unorm` (primitive route uses `getPreferredCanvasFormat`). | `native-point-light-webgpu-viewport.ts:272` | **[code]** |
| G7 | SDF camera clips along the ray, mesh path clips by planar depth, so mixed SDF/mesh clip differently off-axis. SDF caps at 100 units / 128 steps while inputs allow ±1000, with no diagnostic. | `scene-view.ts:13`, `compiler.ts:91` | [code] |
| G8 | Three error scopes popped sequentially, each with a fresh 10 s bound: worst case 30 s, breaking the shared-deadline design. | `webgpu-primitive-viewport.ts:283-286` | [plausible] |
| G9 | `build:library` bundles without `--external:@barocss/cad`, so consumers ship two CAD copies. The `"./source"` export points at `dist`. | `packages/barocss-gpu/package.json` | **[code]** |

---

## 3. TypeScript API design

**Verdict: not commercial grade.** The public surface is an archive of per-feature, per-version entry points with no façade.

- **Scale:** CAD `index.ts` has 1,861 named re-exports plus 13 `export *` (719 runtime values, 122 `*Error` classes, 166 `validate*`). GPU has about 505 (21 `mount*`, six material compilers, `PrimitiveSceneRenderer` / `V1` / `V2`, …).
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

---

## 9. Follow-up: CAD deep dive (2026-10-15)

Same base (`develop` `c997a35b`). Measured on Node 22.19, Apple M-series. Key numbers re-run by hand.

### 9.1 Scenario test: 15 first-week parts, end to end

**Verdict: 4 of 15 parts can be built as specified (27%), 8 of 15 if design changes are accepted (53%), 7 fail outright. Every result that built is geometrically correct — the blocker is narrow coverage, not wrong geometry.** Run in Node against `packages/barocss-cad/dist` (develop `c997a35b`); times are one cold build.

Verification: kernel `massProperties` vs hand values; own binary-STL parse (signed volume, bbox, closed + outward); rectangular Booleans re-derived from their own faces with every edge shared by two faces; holes/cylinders through display meshes and point classification; IGES export → import control-point comparison; Save → `cad.load` → identical bytes.

| # | part | result | verified | blocker / workaround |
|---|---|---|---|---|
| 1 | plate 100×60×5 | **FULL** | volume 30000 exact; STL closed/outward; IGES exact | – |
| 2 | plate + 4× Ø6 holes | **FAIL** | – | one hole only ("Hole requires a direct rectangular extrusion"); Ø6 on 100×60×5 refused ("Exact whole-curve stored pole chart composition refused") — **re-verified**; one Ø6 works on 64×32×8 |
| 3 | L-bracket + 2 holes | APPROX | 19000 exact, centroid matches | no hole on a union; square cut instead; no STL |
| 4 | blind pocket | **FULL** (whole mm) | 105600 exact | no STL |
| 5 | through slot | **FULL** (square ends) | 54000 exact | no rounded ends |
| 6 | flange Ø80 + bore + 6-hole bolt circle | **FAIL** | disc correct | circles cannot take a hole or cut; circular pattern 90° only |
| 7 | shaft + keyway | **FAIL** | cylinder correct | "Integer-box Boolean requires authored rectangles" |
| 8 | all top edges chamfered | APPROX | 23840 exact | ≤2 chamfers, opposite edges only |
| 9 | fillet | **FAIL** | – | no fillet anywhere |
| 10 | enclosure, 2 mm walls | **FULL** (via cut, whole mm) | 35712 exact | no shell; 1.5 mm wall refused |
| 11 | revolved stepped shaft | **FAIL** | surface only | profile cannot touch axis, no caps |
| 12 | T/U profile + inner hole | APPROX | 6640 exact | concave polygon refused; built from boxes; low-level holed-polygon mesh has 48 open seam edges |
| 13 | gusset between plates | **FAIL** | gusset alone correct | third solid exceeds operation limit |
| 14 | loft rectangle → circle | **FAIL** (code read) | – | lofts return surfaces, not solids |
| 15 | bolt placed in plate | APPROX | Save/Open identical | no assembly mates; cylinders cannot be moved |

- **Export:** STL works only for flat-faced convex bodies (parts 1, 8, gusset alone); union/cut, holes and cylinders refuse. IGES round-trips control points exactly but writes untrimmed surfaces only. Save → Open is byte-identical for every success (35–380 ms, full rebuild).
- **Parameter edits:** plate width → 120 / 61.7 / 12.3 / 0.5 exact; pocket depth 5..25 exact (25 cuts through cleanly); bracket leg/thickness edits exact with suffix-only rebuild; failed edits keep the previous result. Hole radius edits on 80×40×8: 2.5 and 10 OK; 3, 4, 6, 12.3 refused.

**Nearby variations (measured):**

| base | built | refused |
|---|---|---|
| plate | 22×61.7×4.5; offset 12.5; rotate 90° | offset 12.3 on width 100 ("cap chart corner is not exactly representable"); rectangle rotated 30°/45° |
| hole | 64×32×8 r3/r4; centre 12.3; 80×80 r15 | every 100×60×5 case (r 2.5–15); r3/4/6 on 80×40 |
| L-bracket | leg 22; height/thickness edits | offset 12.3; thickness 2.5 |
| pocket / slot | width 22; open slot; overshooting tool | depth 12.3; offset 12.3; slot width 6.5 |
| cylinder | r12.3; centre 12.3 | rotate about y 90°; translate |
| chamfer | 1.5 mm; y-parallel/vertical edges | block offset 12.3; adjacent edge |
| other | split at z=12.3 | hexagon/octagon (bolt heads); translate (12.3, 0.1, 0.7); 30°/60° pattern |

- **Wrong geometry: none found** across ~45 checked results. Caveats: `massProperties` refuses holes, cylinders and union+cut, so those were checked only via display meshes; the hole display mesh is not closed (80 of 672 edges unmatched where caps meet the bore).

**Three limitations blocking most scenarios**
1. **Exact-number gating** — whole-mm corners/sizes for union and cut, most common hole sizes refused, even a plain rectangle at x = 12.3 or a rotated rectangle can refuse.
2. **Small fixed recipe limits** — one Boolean, one hole, two chamfers, 6–8 operations, no feature on top of another (no hole in a union, no cut in a cylinder); patterns 90° only and terminal.
3. **Missing operations** — fillet, shell, solid revolve/loft, curved Booleans, assembly mates; STL only for flat convex bodies.

### 9.2 Numeric strategy and performance (measured on develop `c997a35b`, Node 22.19, Apple M-series)

**Verdict:** the current numeric/validation strategy cannot scale to a general B-rep. The blocker is not exact arithmetic itself but runtime overhead, hard ceilings and exact-or-refuse sewing.

| op | warm ms | snapshot copy + JSON byte accounting | BigInt rational | NURBS eval | rebuild-and-compare validation (inclusive) | face builds per distinct face |
|---|---|---|---|---|---|---|
| box extrude | 33 | 56% | 10% | 4% | 3% | 2.0× |
| hole on plate | 78 | 44% | 6% | 13% | 38% | – |
| union | 102 | 54% | 5% | 11% | 23% | 2.0× |
| split X | 162 | 73% | 6% | 2% | 15% | 2.1× |
| convex intersect | 201 | 71% | 9% | 2% | 22% | – |
| 2 chamfers | 353 | 79% | 5% | 1% | 13% | 3.6× |
| parameter edit (rebuild) | 196 | 77% | 4% | 2% | 14% | – |
| open (cold rebuild) | 385 | 81% | 6% | 1% | 13% | – |

- Top self-time frames are ledger copy/visit closures and `TextEncoder.encode(JSON.stringify(...))` used for byte budgeting (`convex-planar-solid-proof-internal.ts:29-60`, cloned in split/chamfer ledgers). A 6-face box costs ~26.5k `Object.freeze` calls, ~155k rational ops and 14 source-text compiles. Actual geometry is under ~15% of time everywhere.
- **Scaling (measured, faces 5–10):** rational ops = 909F² + 5720F − 15300 (R² 1.000); split time ≈ 35 ms per face; native body JSON ≈ 21 KB per face. The convex-solid face cap (12, `convex-planar-solid.ts:135`) coincides with the 200k rational-op budget (`section-rational-internal.ts:13`), which the fit exhausts at F ≈ 12.6.
- **Extrapolation (estimated):** 1k faces → split 35–130 s, ~21 MB body JSON (over the 16 MiB snapshot ceiling); 10k faces → minutes. Commercial kernels run 1k-face Booleans in ~10–100 ms.
- **Predicate micro-benchmark (measured):** exact `SectionRational` orient3d 15.2 µs vs filtered binary64 15.8 ns (~960×) vs plain BigInt 1.45 µs.

**Refusal sweeps via public `cad` API (measured):**

| sweep | cases | refused | pattern |
|---|---|---|---|
| split X, width 10..100, at 1..w−1 | 4,914 | 10.9% | 0 refusals when at/w is dyadic |
| split X decimal, width 10, at 0.1..9.9 | 99 | 50.5% | |
| hole, width 10..100 × r 1..10 (plate h=40) | 874 valid | **98.9%** | only dyadic r/w, r/h accepted (re-verified: 5 of 56 accepted — 20/r5, 40/r5, 40/r10, 80/r5, 80/r10) |
| chamfer d 1..7 / miter | 877 | 0% | |

All refusals are "pcurve lift is not exact" or "pole chart composition refused" — structural to zero-tolerance sewing (`convex-planar-solid-proof-internal.ts:95`, `stored-plate-hole-solid.ts:107`).

**Keep:** exact decisions for topology (orientation, side, classification) with an `indeterminate` outcome; stored binary64 as geometric authority; atomic snapshots; typed refusals; exact proofs as a **test oracle**.
**Change:** exact constructions → binary64; zero-tolerance sewing → per-edge/vertex tolerance (OCCT SameParameter / Parasolid tolerant edges); rebuild-and-compare on every op → validate once, brand results, full check in debug/tests; per-boundary deep copy + JSON byte charging → one ingress copy, count budgets; deep freeze → dev only; per-face source-text compile → direct construction; O(F·V) global convex proof → local manifold checks + BVH culling; fixed caps → input-scaled budgets.

**Recommended strategy:** binary64 geometry in typed arrays, ~1e-5 mm model resolution with recorded per-entity tolerance growth; Shewchuk/CGAL-style filtered predicates with exact fallback; tolerance-aware ON classification; interval/Bernstein root isolation; `verify: 'exact'` mode for tests/fuzzing.
**Migration:** (1) strip overhead with no semantic change — estimated 3–6× (e.g. two chamfers 353 → ~60–110 ms); (2) unified B-rep core with tolerance fields, convex family ported, exact checker kept as oracle; (3) deviation ≤ edge tolerance instead of exact lifts — removes nearly all refusals above; (4) filtered predicate library; (5) general Boolean (BVH, SSI, imprint, classify, tolerant sew), then fillets; (6) full checker as `checkBody()` for tests/import.
**Risks:** tolerance creep (cap and report), predicate/construction inconsistency (topology-first decisions), cross-platform determinism, loss of exact fixture volumes (compare within tolerance).

### 9.3 Actual usage of the CAD public surface

- **317 of 1,931 exports (16%) are used by any non-CAD package; 130 by two or more.** Production `src/` code uses 273 symbols (137 runtime values). Of the `cad` façade only `cad.model` (~71 calls) and `cad.load` (~38) are really used; `cad.sketch` / `cad.solid` essentially unused.

| bucket | all exports | values |
|---|---|---|
| used by ≥2 packages/apps | 130 | 90 |
| exactly 1 package | 187 | 80 |
| examples only | 874 | 429 |
| CAD tests/scripts only | 70 | 9 |
| unused anywhere | 670 | 111 |

- Production consumers: cad-editor package 188 symbols, cad-interop 107, viewer 23, gpu 22, apps/cad-editor 22, render-editor 16, apps/render-editor 10, physics 1.
- Most used: `compileCadModel`, `Surface`, `tessellateSurface`, `evaluateSurface`, `surfaceDomain`, `Curve`, `evaluateCurve`, `curveDomain`, `createCadGeometryReference`, `CadDocumentV1`, `parseCadDocument`.
- **138 exported modules (26,979 lines) have no package consumer**; 115 files (24,470 lines) are unreachable from production usage. `*DiagnosticCode` family: 101 of 125 unused.
- **Six real workflows:** (1) parametric modeling via `cad.model()`; (2) source → NURBS → mesh (`compileCadModel` → evaluate → `tessellateSurface` → GPU buffers); (3) document I/O and references; (4) assemblies; (5) direct source-geometry edits (control net/polygon, knot insertion, interval, elevation), each paired with `validate*`; (6) seven separate feature-graph formats, each with its own parse/serialize/evaluate/update/validate and Error class. cad-interop re-validates every result 1–5 times before building meshes.
- **Proposed subpaths:** root façade ~120 exports now, target ≤60 (model, compile, mesh, geometry, document, assembly, measure, exchange, one `CadResult`/`CadError`); `/geometry` 489; `/advanced` 1,281; `/internal` 41. Replacing 166 `validate*` with `CadResult` and 122 `*Error` classes with one `CadError` removes ~410 exports from the stable layer. Migration shim: publish today's barrel as `@barocss/cad/legacy` plus a codemod.
- **GPU bundling:** GPU needs 10 CAD runtime functions (50 modules, 7.7k lines) but `dist/index.js` inlines **160 CAD modules (~503 KB, 35% of 1.45 MB)** — CAD has no `"sideEffects": false`, and GPU does not mark CAD external. Two copies also break `instanceof *Error` across packages.

### 9.4 Core convergence: is the engine converging on a general B-rep?

**Verdict: no.** There is one closed mini-kernel that works but is convex-only by design (convex-planar-solid family), a set of good exact 2D predicates used by nothing, and ~9k lines of paired-*/trim families each with fixed-shape topology types. No two families share a topology type.

- Composition (code): exact predicates → segment crossing/intersection/split-plan → native crossing graph → native half-edge twins (consumers: tests only). Section rational → own convex face → convex-planar-solid → split/intersection/chamfer/mass/mesh. Coplanar face Boolean feeds no solid. Paired-surface/trim families feed only their own fixed bodies. **No edge between native-* and convex-planar-solid, or between native-* and paired/trim.** The roadmap's "reuse intersection, trim and Solid providers" exists only in docs.
- `native-half-edge-twins-v1` admits only one degree-4 vertex named `'crossing'` with degree-1 neighbours (`:26`, `:49-50`) and is imported by no src module (re-verified).

| B-rep requirement | best seed | generality |
|---|---|---|
| half-edge adjacency | native-half-edge-twins / native-planar-face-boundary | twin-only fixed 5V/4E; or next/prev with `twinId: null` — not reusable |
| edge-use pairing | convex-planar-solid `edgePairs` + vertex union-find | reusable idea |
| face→surface, edge→curve + pcurve | own-convex-planar-face | planar, straight only |
| curved binding | paired-surface-*, exact-surface-*-trim | real NURBS pcurves, but fixed 4-use loops / 6-face shell |
| per-entity tolerance | none | 98 files share a global 1e-7 |
| loops with holes | own-convex-planar-face-holes, coplanar-face-boolean | convex holes in convex outer; feed no solid |
| shells with voids, Euler operators | none | batch construction + rebuild validation |
| validity checker | convex-planar-solid.ts:100-122 | good checks, but fused with the convexity proof |
| exact predicates | exact-binary64-orientation, segment-intersection-point | exact, reusable |

- **Runs (measured):** convex solid correct on cube/tetra/pyramid-capped cube; refuses dented cube, L-prism, coplanar-split top face, 9-gon. Native loop qualification accepts non-convex loops (L, 12-vertex comb) correctly but caps at 16 vertices and has no hole parameter; two squares sharing an edge get separate vertex ids with no sewing API. Coplanar face Boolean is correct on overlap/nested/triangle cases but refuses two squares that only share an edge (`CONTACT`).
- **Duplicates:** 6 orientation predicates, 7 binary64→BigInt decoders, 3 rational representations, ≥8 face/loop representations, 6 adjacency builders, vertex-link code in 28 files, Euler checks in 17.
- **Recommendation (estimated):** a fresh `brep-core` (~3–4k lines: topology, Euler operators, checker) using existing exact predicates, `SectionRationalContext`, math/derivatives and native loop qualification as building blocks. The convex family becomes a fast-path client; paired/trim families (~10.6k lines) become intersection providers.
- **Plan:** (1) next week, ~500 lines: Body→Shell→Face(surface, sense)→Loop(outer/inner)→Coedge(next/prev/twin, pcurve)→Edge(curve, tolerance)→Vertex(tolerance), `validateBrep` generalised from the convex checker to V−E+F−(L−F)=2(S−G), adapter from `ConvexPlanarSolidResult`, exit test on cube, L-prism and through-hole plate; (2) Euler operators + extrusion of polygons with holes (lift 16-vertex / 8-edge caps); (3) exact n-segment planar arrangement with T-junctions/touching; rebuild coplanar Boolean on it; (4) planar polyhedral Boolean on the core, retiring orthogonal/convex split/intersection result types; (5) curved faces with NURBS + pcurves, porting paired/trim as intersection providers; (6) point `cad.model()` `CadBody` at the core body; naming over the core.
- **Stop meanwhile:** new fixed-shape body families (paired-roof-*, translated-strip-*, axis-box/orthogonal variants), more hard-coded v1 topology micro-modules, raising convex-family caps, new float+1e-7 binding paths.

### 9.5 Development trajectory

**Verdict: the package is accumulating special cases, not converging on a general kernel.** The whole CAD history is 9 days (2026-10-06 → 10-14), 552 non-merge commits (re-verified). Class labels are estimates from commit subjects and added modules (~40 corrected by hand); SHAs, limits, counts and reachability are measured.

| class | commits | src lines added | share |
|---|---|---|---|
| new special-case family | 136 | 28,643 | 43% |
| parallel variant ("wide" / "complete-source" re-implementation) | 27 | 8,606 | 13% |
| generalization (widens existing admission) | 27 | 2,944 | **4%** |
| core B-rep (topology, trims, SSI, classification, predicates) | 51 | 9,145 | 14% |
| general NURBS / sketch / document / exchange infrastructure | 103 | 16,112 | 24% |
| bug fix | 37 | 399 | <1% |
| refactor / lint | 43 | 185 | – |
| tests / docs / evidence | 128 | 216,845 test lines (mostly generated fixtures) | – |

- 79 commits are integration replays (reconcile / adopt / port / carry-forward) landing work a second time.
- Weekly: special-case share stayed ~56% (W41 and W42); work moved from NURBS/trim foundations (W41) to `cad.model()` part recipes (W42).

**Limit timeline (measured):**
- `CadModelLimits` first appears at `4a2d2c5a` (Oct 12). It was "widened" only by adding single-use slots (`intersections:1`, `splits:1`, `holes:1`, `unions:1`, `differences:1`), `chamfers` 1→2, and `compositionNodes:8` for one exact union-slot chain. **`nodes: 6` and `polygonPoints: 8` never changed** (re-verified); sketches still must be convex.
- Booleans: convex coplanar loops (`81e56216`) → integer axis boxes (`414630d6`) → convex ∩ convex (`dfd07128`) → dyadic coordinates for convex prisms (`7c81d103`) → one fixed translated-source recipe (`857136ee`). Union/difference still require integer boxes.
- Rotation cardinal ±90/180/270° only; mirror cardinal planes; scale 0.5 or 2. Rotated/mirrored/scaled/patterned outputs are **terminal** (cannot feed a Boolean or edge query).
- Solid patterns were rebuilt narrower (linear 3 → 2|3|4, circular 3 → 3|4) than the older curve/surface pattern (1–5).
- IGES 126/128 only; STL one family then convex outputs ≤40 triangles; tessellation (`preview.ts`) never changed since its first commit.

**Module growth and reuse (measured):**

| date | modules | src lines | solid/body result types |
|---|---|---|---|
| 10-06 | 33 | 3.5k | 0 |
| 10-07 | 78 | 11.1k | 3 |
| 10-10 | 182 | 32.9k | 7 |
| 10-11 | 221 | 53.1k | 10 |
| 10-12 | 258 | 59.2k | 18 |
| 10-14 | 288 | 64.2k | 19 |

- Only **68 of 288 modules (24%) are reachable from `modeling.ts`**. Of 191 modules created Oct 7–11, 14 were wired in later (all special families). 86 modules are exported but imported by nothing.
- **The 19 modules not even exported are exactly the core B-rep work** (half-edge twins, planar face boundary, exact orient2d / segment predicates, crossing incidence graph, persistent face reference, split-face evolution, known-solid qualification, rebuild/preview infrastructure) — none integrated.

**Roadmap alignment:** the wiki's own execution order (Oct 10) says to start with an executable plate-minus-cylinder scenario and to prioritise curved material, intersections/trims/classification and a general Solid Boolean. Oct 10–11 went to restricted Stage 3/4 families; Oct 12–14 to Stage 5 planar recipes (chamfer, split, union, slot, pocket, gusset, cardinal transforms, patterns); Oct 13 added ~900 lines of predicates/half-edge never connected. **Plate-minus-cylinder and rotated or curved Booleans received no commits — the critical path is not being worked.**

**Capability milestones:** non-convex extrude — standalone module only, in `cad.model()` only as a union of boxes; extrude with holes — one hole on an origin rectangle; Boolean with cylinder — no; rotated Boolean — no; fillet — no; shell — no; revolve to solid — no (Z-axis surface only); STEP — no; more than 6 features — one 8-node chain only; arbitrary-radius hole — no.

**Process changes**
1. **Integration before new families.** Freeze new result types. Next milestone: wire the half-edge / predicate modules into one shared body that existing families convert to. Track weekly: share of modules reachable from `modeling.ts` (must rise) and number of result types (must fall).
2. **Acceptance by scenario with a tolerance policy.** Gate on the roadmap's own plate-minus-cylinder at random radius and position plus one non-cardinal rotated operand, measured as an admission rate on a random corpus — not as a bounded "qualified" receipt.
3. **Issue rules.** Every Issue names the limit/admission it relaxes or the isolated module it wires in. Merge wide / complete-source variants back into one API. Drop separate "expose contract" and double-replay commits.

### 9.6 What it means

- **The engine is correct but narrow.** Nothing built wrong in ~45 checked results; 4 of 15 first-week parts build as specified.
- **The narrowness is structural, not a backlog gap.** Exact-or-refuse sewing refuses ~99% of ordinary hole sizes; 55–81% of op time is defensive copying and rebuild validation; faces cap at ~12 because the exact-arithmetic budget runs out there.
- **Work is not going to the critical path.** 56% of src lines are special cases or parallel variants, 4% generalization; the B-rep seeds that exist are unexported and unconnected; result types went 0 → 19 in 9 days.
- **Recommended redirect:** (1) freeze new result families; (2) build `brep-core` with per-entity tolerance and filtered exact predicates, convex family as first client; (3) strip runtime overhead (estimated 3–6×); (4) gate progress on the roadmap's own plate-minus-cylinder scenario as an admission rate over random parameters; (5) track weekly: modules reachable from `modeling.ts` ↑, result types ↓, scenario pass rate ↑.

---

## 10. Follow-up: GPU usage and trajectory (2026-10-15)

### 10.1 Actual usage of the GPU public surface

- 505 exports (193 values / 312 types) from 94 modules; **21 `mount*` functions** (corrects the earlier "25") and **43 renderer `instanceof` tests** in `packages/barocss-viewer/src/index.ts` (corrects the earlier "29") — both re-verified.
- **Product source uses 133 exports (26%, 60 values)**: viewer 68, render-editor 63, cad-editor 26, apps/render-editor 8.

| bucket | all | values |
|---|---|---|
| ≥2 consumer packages/apps | 38 | 23 |
| 1 package/app | 115 | 57 |
| examples only | 111 | 51 |
| GPU tests only | 10 | 8 |
| unused | 231 | 54 |

- **39 of 94 modules (5,418 lines) have no package consumer**, including webgpu-primitive-viewport, engine-uv-*, multi-surface-*, all engine-*-clip/bindings/frustum/draw-batches, five scene-*-source modules, compiler.ts, face/object highlight, edge-overlay, the Boolean buffer modules.
- **mount*:** 13 used by product (viewer 11, render-editor 2, cad-editor 2), 5 examples only, 3 unused/test-only. **WebGPU viewports:** product uses 3 of 6 (native surface UV01, directional, point light — via viewer); the other 3 are examples only. **Material compilers:** 2 of 6 have product use.
- Deep import bypassing the barrel: `apps/render-editor/src/native-light-workbench-flow.tsx:8` imports `prepareSceneTransform` / `sceneRotation` from `packages/barocss-gpu/src/mesh-scene-transform` (re-verified).

**How products actually render**
- **viewer** keeps one `renderer` field typed as a union of 8 classes and branches on the CAD payload shape (empty / qualified native V2 / curve V1 / curve V0 / mesh / shell / mixed / faces). Each branch updates in place if the class matches, otherwise mounts new and disposes old; `setView`, resize and context loss repeat the branching.
- **Camera controls live in viewer** (orbit/pan/zoom, pointer, keyboard); GPU only supplies `prepareCamera` / `validateMeshCamera`.
- **Picking lives in viewer on the CPU** (`shell-pick.ts`, `qualified-face-pick.ts`, `screen-triangle.ts`); cad-editor separately uses GPU's CPU `prepareEngineCameraRay` + `raycastEngineScene`. **Highlight is viewer recolouring**; GPU's highlight types have no external use.
- **render-editor:** `compileGpu` for diagnostics then `mountScene(..., {sourceVersion:1})`; mixed depth via `mountMixedDepthScene`; `prepareEngineScene` is called 8 times only as CPU pose/gizmo math, never rendered.

**Proposed façade:** `createRenderer(canvas, {backend:'webgpu'|'webgl2'|'auto'})` returning one `Renderer` with `scene.add/update/remove/setHighlight`, `camera.get/set/fit`, `setLighting`, `render/start/stop/resize/pick/dispose`; `attachOrbitControls`; `compileMaterial`, `compileScene` returning `Result<…, Diagnostic[]>`; one `GpuError` with a code. This replaces the viewer's 8-way renderer union and moves picking/controls into the library.
**Subpaths:** root façade (~25 new + 8 existing), `/scene-language` 116, `/advanced` 114 (everything any package uses today), `/internal` 267 (examples/tests/unused only). Cutting root breaks 68 product source files; shim = keep `export *` of `/advanced` and `/scene-language` in root as `@deprecated` for one minor plus a codemod.

### 10.2 Development trajectory and core convergence

**Trajectory (git history; the whole package history is 2026-10-06 → 10-14, 216 non-merge commits).** Class labels were assigned by hand from commit subjects.

| class | W41 (Oct 6–11) commits / src lines | W42 (Oct 12–14) | total |
|---|---|---|---|
| new vertical route / viewport | 21 / 6,417 | 2 / 1,087 | **23 / 7,504** |
| CPU-only model with no renderer consumer | 40 / 6,600 | 1 / 516 | **41 / 7,116** |
| language / grammar convenience | 40 / 3,298 | 0 | **40 / 3,298** |
| engine infrastructure consumed by a renderer | 7 / 490 | 0 | 7 / 490 |
| engine-webgpu-* infrastructure with no public consumer | 0 | 24 / 1,118 | 24 / 1,118 |
| generalisation / unification | 4 / 240 | 2 / 249 | **6 / 489 (~2%)** |
| bug fix | 10 / 138 | 16 / 321 | 26 / 459 |
| tests / evidence / docs | 3 | 46 | 49 |

- **Entry points grow monotonically:** mount lines 2 (Oct 6) → 10 → 17 → 21 → 23 (Oct 14); WebGPU viewports 0 → 6 between Oct 10 and 12; material compilers/bindings 1 → 7. **No source file or mount entry point has ever been deleted or merged.**
- **Roadmap alignment:** the 2026-10-11 override makes "WebGPU-first implementation with explicit WebGL2 fallback" the top priority, yet three WebGPU-only viewports without fallback were added afterwards. E4 shadows/PBR received 0 commits. Critical path: unified core — private session exists, public mount unmerged; persistent resources — none; camera controls — none; PBR/lights — went into new per-light viewports, not the core; shadows — 0.
- **Capabilities still absent on develop:** orthographic camera, render loop, devicePixelRatio, PBR, shadows, orbit controls (0 hits). EngineSceneV0 is ≤32 meshes and `unlit` only; textures ≤1024 px nearest/clamp; ≤4 lights and one light type per viewport.

**Work already done but not on develop (re-verified at latest develop `e52aafad`):**
- `91181135e` fix(gpu): map generic camera clip depth to WebGPU once (#1183) — fixes defect G1.
- `33f0a0433` expose explicit generic WebGPU mounted viewport (#1183); `200e03bfc` generic WebGPU viewport resize (#1183).
- `34896499e` share canvas and context custody across light viewports (#1922) — addresses defect G3.
These live only on `codex/gpu-engine-*-1183` and `codex/gpu-shared-light-context-1922` branches.

**Core candidates**

| candidate | data model | resource lifetime | verdict |
|---|---|---|---|
| A. EngineSceneV0 + EngineSceneRenderer + engine-webgpu-frame/pipeline | hierarchy (group/mesh TRS), geometry + material catalogs, camera; fits the 8 primitive builders and existing lighting/texture/opacity/material bindings, clips, raycast, frustum | full rebuild on every update/resize (`engine-scene-renderer.ts:314-350`) | **data model of the core** (also consumed by the WebGPU engine-UV texture viewport, not only WebGL2) |
| B. orphaned engine-webgpu session stack | runtime only | rebuilds pipeline/buffers per update (`engine-webgpu-session.ts:95-115`), fixed size | **runtime of the core**; error scopes, wait budget, device loss, readback, context claim done well |
| C. webgpu-primitive-viewport | SDF primitive frame, 1 material, no hierarchy | rebuild | poor core; keep its WebGL2 fallback contract |
| D. native-*-webgpu-viewport family | five near-identical classes (415–551 lines) | rebuild all modules/pipelines/buffers per update | strongest pixel-proven routes, but adapters, not a core |

- Four orphaned suites (session, wait-budget, device-loss, checked-present) report 1–2 failures and 42–87 cancelled subtests each because subtests are not awaited — a test-structure defect, not a demonstrated logic failure.
- **Duplicated concepts:** pipeline creation ×7, error scopes ×7, device loss ×6, canvas configure ×7, readback ×6, canvas claim ×5 separate WeakSets (two routes have none), depth remap in 6 WGSL copies (missing in a seventh), sRGB piecewise ×3 vs gamma-2.2 ×3, light packing files differing by 12 of ~265 lines.

**Convergence plan**
1. **Next week:** adopt `91181135e`, `33f0a0433`, `200e03bfc`; fix and register the four orphaned suites. Exit test: near plane → WebGPU z = 0 and far → z = 1 in a Node test; the four suites 0 fail / 0 cancelled; `mountEngineSceneWebGPUViewport` exported; one fake-device resize passes.
2. Persistent resources: cache geometry, pipelines and uniform buffers by id/version; camera-only change = one uniform write.
3. EngineSceneV0 v1 with `lights[]` and lit materials, reusing native directional/point packing; one shared depth, sRGB and canvas-claim module.
4. Port the native light and UV01 viewports onto the core as adapters (CAD surfaces → TriangleGeometryV0) and delete their private pipeline / error-scope / readback copies.
5. WebGL2 fallback as a backend of the core; then shadows/PBR, an explicit render loop, DPR.
- **Stop adding:** new `mount*` entry points or per-light-type viewports, material grammar sugar, CPU-only DTOs with no renderer consumer, new WGSL copies of depth/sRGB code.

_GPU scenario rendering, frame-cost/performance and fuzz/test-efficacy results, and CAD fuzz/test-efficacy results, will be appended here when complete._
