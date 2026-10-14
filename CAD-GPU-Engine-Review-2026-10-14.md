# CAD and GPU engine review (2026-10-14)

Independent review of `@barocss/cad` and `@barocss/gpu` against the owner goal: **each library reaches commercial grade**. Reference bars are the ones this wiki already names: CAD = Plasticity / OpenCascade-replicad class, GPU = Three.js class.

- **Base:** `develop` at `c997a35b` (2026-10-14). Review branch `review/cad-gpu-engine-2026-10-14`, no product code changes.
- **Method:** build, lint, type-check and test of both packages; eight parallel read-only reviews (CAD numeric core, CAD solids/documents, GPU WebGPU runtime, GPU scene/compiler/CAD bridge, language + API design, CAD capability, GPU capability, wiki roadmap); key claims re-run by hand.
- **Evidence tags:** **[reproduced]** = executed and observed in this review; **[code]** = confirmed by reading code; **[plausible]** = likely, not executed.
- This page is an analysis input for the Planner and Execute Integration. It does not change ownership, scope or priority by itself.
- **Follow-up (2026-10-15):** sections 9–11 add a CAD deep dive (numeric strategy and performance, real usage, core convergence, trajectory, 15-part scenario test) and GPU usage and trajectory. Section 11 reviews the CAD editor app.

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
- **Correction (2026-10-15, see 10.4):** of these 15 files, 10 already run because other test files import them; only 5 are truly unwired.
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

### 9.7 Fuzzing, mesh watertightness and test efficacy

Measured against `packages/barocss-cad/dist` built from `c997a35b` (2 s watchdog, 768 MB heap per input).

| target | execs | accepted | typed refusal | untyped crash | hang / OOM | accepted-but-invalid |
|---|---|---|---|---|---|---|
| `importIGES` (15 seeds) | 491,657 | 54,362 | 437,295 | 0 | 0 / 0 | 609 (one cause: −0) |
| `cad.load` (15 seeds) | 2,019 | 438 | 1,581 | 0 | 0 / 0 | 0 |
| `compileCadModel` (42 seeds) | 1,002,413 | 372,269 | 630,144 | 0 | 0 / 0 | 322 (long IDs) |
| 10 document parsers | ~1,470 each | ~20% | rest | 0 | 0 / 0 | 0 |

- **No crashes, hangs or memory blowups** across ~1.5 M inputs — the fail-closed design holds on untrusted input.
- IGES `-0` survives import but `exportIGES` writes `0` (`src/iges.ts:40`), so import → export → import is not stable for signed zero.
- The compiler accepts IDs (e.g. 300 characters) that `exportIGES` then rejects with an untyped `RangeError` (`iges.ts:122`, `iges.ts:46`).
- Error types are inconsistent: five document parsers throw plain `Error` without a code; others wrap `SyntaxError` in a typed error.

**Mesh watertightness (weld 1e-6; 2-manifold, T-junctions, orientation, signed volume vs native):** every convex/planar family (box, polygon, cut, intersect, split, chamfer, rotate, mirror, scale, patterns, translate), union / pocket / through-slot panels and the circle prism are closed and correctly oriented, with signed volume equal to the native value. **The hole-plate preview is not closed:** 32/48/80 boundary edges at 2/4/8 segments per quarter and 8 T-junctions — `src/own-plate-circular-hole-preview.ts:142` puts extra vertices on the cap's outer edge while `:145` draws each side wall as a single quad, leaving a crack along all 8 outer plate edges.

**Test efficacy:**
- Node coverage on `dist`: 17.5% lines / 90.1% branches / 34.1% functions (lower bound — 34 of 101 test files load esbuild bundles as `data:` URLs that V8 coverage does not report). 22 modules (4,925 lines) never run; `iges-import` ~3%, `axis-box-boolean` 3%, `convex-planar-solid-split` 4%, `convex-planar-solid-mass` 5%, `modeling-stl-internal` 6%.
- **Golden data:** 69 MB / 296 evidence files under `test/`; 14.5 MB are byte-identical duplicates. **No `*.test.mjs` compares against it** (except one 36 KB file); it is written by `*-native.mjs` scripts outside `node --test`, and re-running six of them on unmodified code did not reproduce the committed files — so the goldens are not a regression oracle.
- **Mutation spot-check:** the unit suite kills **1 of 11** realistic bugs (inertia sign flip, second-moment divisor, knot-insertion off-by-one, swapped split sides, reversed mesh winding, IGES Hollerith offset, negated STL normal, union dropping an operand, doubled chamfer distance all survive). The native scripts/demos kill 9 of 10. Main reason: tests such as `modeling-mass.test.mjs` stub the geometry engine with canned answers, so the real math is never checked.

**Top improvements:** (1) run the `*-native.mjs` scripts inside `node --test` with timings/paths normalised — mutant kills go from 1/11 to 9/10; (2) real-math tests with asymmetric bodies and independently computed volume, centroid, products of inertia, normals; (3) fix the hole-preview T-junctions and add a manifold check for every mesh family; (4) consistent typed errors and ID rules across IGES import/export and the compiler, plus a seeded fuzz smoke test; (5) dedupe/trim the 69 MB of evidence, make goldens deterministic, fix coverage for bundled tests.

### 9.6 What it means

- **The engine is correct but narrow.** Nothing built wrong in ~45 checked results; 4 of 15 first-week parts build as specified.
- **The narrowness is structural, not a backlog gap.** Exact-or-refuse sewing refuses ~99% of ordinary hole sizes; 55–81% of op time is defensive copying and rebuild validation; faces cap at ~12 because the exact-arithmetic budget runs out there.
- **Work is not going to the critical path.** 56% of src lines are special cases or parallel variants, 4% generalization; the B-rep seeds that exist are unexported and unconnected; result types went 0 → 19 in 9 days.
- **Recommended redirect:** (1) freeze new result families; (2) build `brep-core` with per-entity tolerance and filtered exact predicates, convex family as first client; (3) strip runtime overhead (estimated 3–6×); (4) gate progress on the roadmap's own plate-minus-cylinder scenario as an admission rate over random parameters; (5) track weekly: modules reachable from `modeling.ts` ↑, result types ↓, scenario pass rate ↑.

---

## 10. Follow-up: GPU deep dive (2026-10-15)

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

### 10.3 Scenario test: 15 first-week rendering scenarios in a real browser

**Verdict: 8 of 15 work fully, 11 of 15 with workarounds, 4 fail outright (two light types together, transparency, orthographic, shadows). What renders is numerically correct — exact shading and texel values, correct picking, bit-exact WebGPU/WebGL2 parity — except two defects in the engine WebGPU path.**
Setup (measured): Chrome 155 headless with `--enable-unsafe-webgpu`, Playwright 1.61, macOS arm64 Apple M3 Max; WebGPU adapter `apple` / `metal-3` (real hardware), preferred format `bgra8unorm`; WebGL2 on ANGLE Metal. Every number is a GPU readback checked against a CPU projection or shading calculation.

| # | scenario | path | result | evidence |
|---|---|---|---|---|
| 1 | lit box | `mountMesh`, `mountPrimitiveBackendViewport` | **FULL** | face colours equal Lambert + ambient exactly; WebGPU = WebGL2 bit-identical |
| 2 | coloured primitives, perspective | `mountEngineScene` (unlit only) | **FULL** | centroids within 0.3–2.1 px of projection |
| 3 | orbit/zoom then re-render | `EngineSceneRenderer.update` | FULL, slow | no camera-only path: every change re-validates and rebuilds (~15 ms for 5.6k triangles) |
| 4 | resize at DPR 2 | `resize()` | **FULL** | coverage 4.016×; sphere round; 4K refused (limit 2048) |
| 5 | directional + point light together | separate light viewports | **FAIL** | each alone correct; mixing refused ("Lights[1] has missing or unsupported fields") |
| 6 | textured plane | engine-UV texture WebGPU viewport | **FULL** | 16/16 texels exact; WebGPU only |
| 7 | 1,000 boxes + frame time | EngineScene | APPROX | refused (32 instances / 64 nodes); merged into 16 geometries; camera change 76 ms on WebGL2 (13 fps), 381 ms on WebGPU session; ~70 ms is CPU validation in `prepareEngineScene` |
| 8 | 200k-triangle mesh, uint32 | EngineScene | APPROX | one geometry refused (131,072-triangle cap); two meshes OK, 0 holes; mount 732 ms, update 650 ms, WebGPU mount 3.4 s |
| 9 | transparent over opaque | – | **FAIL** | unlit material only; blending off in every pipeline |
| 10 | click picking | CPU ray + `raycastEngineScene`; GPU `pick()` | **FULL** | 12,011 samples, 100% agree; 11.7 ms/pick |
| 11 | selection highlight / outline | mesh viewport highlight + edge overlay | APPROX | face highlight works; no silhouette outline; `PrimitiveBackendViewport.select()` changes no pixels |
| 12 | orthographic | – | **FAIL** | "Camera has missing or unsupported fields" |
| 13 | shadows | – | **FAIL** | no shadow API or shader |
| 14 | CAD model with edges | `compileCadModel` → `tessellateSurface` → `mountMesh`; `cad.model()` plate → EngineScene + edges | **FULL** | shading within 2 levels; outline matches projected corners within 0.5 px; edges WebGL2 only |
| 15 | rAF animation 10 s | `update()` / `updateFrame` | **FULL** (small scene) | WebGL2 60.1 fps, 0 frames > 20 ms; heap 22.14 → 22.80 MB; WebGPU 2.4 ms/frame |
| + | dispose/remount, context/device loss | both | **FULL** | 50 remounts +1.1 MB; clear errors and working remount after WebGL loss and WebGPU `device.destroy()` |

Robustness (measured): other camera angles, near 0.1 / far 1000, objects at z = −500, non-square canvases, tilted 260k-triangle mesh — all pass.

**Wrong renders found (measured):**
1. **Near-plane bug G1 reproduced on real hardware.** Quads at 1.2, 1.5, 1.9 × near render 0 pixels on WebGPU vs 676 on WebGL2; 2.1 × and 3 × near render. Cutoff matches 2fn/(f+n) for near = 1 and 0.1. Fix `91181135e` exists but is not on develop.
2. **Back-face culling differs (G2):** a quad seen from behind shows 14,400 px on WebGPU, 0 on WebGL2.
Both are confined to the engine WebGPU path (`engineSceneWGSL` / `prepareEngineWebGPUFrame`); primitive, light, texture and multi-surface programs are correct. Note: rendering is two-sided without normal flip, so back faces get ambient only.

**Three limitations blocking most scenarios**
1. **No cheap redraw** — every camera/transform change re-validates and rebuilds the scene; hard caps compound it (32 instances, 64 nodes, 16 geometries, 131,072 triangles/geometry, canvas ≤2048, WebGPU primitive viewport ≤1024 and ≤1 MP, which rules out a full-window retina canvas).
2. **Features split across viewports that cannot be combined** — EngineScene unlit only; lights in separate viewports; textures WebGPU only; edges WebGL2 only.
3. **Missing basics** — transparency, shadows, orthographic camera.

### 10.4 Fuzzing, shader validity and test efficacy

**Fuzz (8 min per area, 2 s watchdog, measured):**

| area | execs | accepted | typed refusal | untyped crash | hang | accepted-but-invalid |
|---|---|---|---|---|---|---|
| scene language (compileGpu v0/v1, parse/compileScene, 8 source2 entry points) | 1,482,950 | 217,447 | 1,265,503 | 0 | 0 | 0 |
| material language (6 compilers + lowerings) | 3,985,718 | 579,817 | 3,405,901 | 0 | 0 | 0 (but 11,389 accepted at compile, refused at WGSL lowering) |
| mesh packet / qualified face / triangle geometry / 8 generators | 407,202 | 180,703 | 226,481 | 0 | 0 | **18 with NaN** |

- **R1 — NaN reaches accepted, frozen output via a Proxy that changes its answers.** `src/mesh-packet.ts:43-61` checks descriptors but returns the caller's array (line 61); later reads go through the Proxy again (`triple()` line 64, spread at 136, `.slice()` in `validatePreviewPacket`). Result: `compileGpu(...)` `ok: true` with `parameters = [NaN, …]`, or frozen `options.color = [NaN, 0.2, 0.1]`. Fix: copy values from descriptors as `gpu-data` does.
- **R2 — a material compiles but only one backend accepts it.** `mix(#000,#fff,1e-50)` compiles; GLSL lowering emits `1e-50` (flushed to 0 in float32) while WGSL lowering throws `MeshMaterialError RANGE`. Refuse non-f32-representable coefficients at compile time.
- Indices above 65535 correctly switch to Uint32.

**Generated shader validity (real Tint via `createShaderModule` + `getCompilationInfo`, real WebGL2 compile/link, headless Chromium SwiftShader):** 1,432 unique programs (1,131 GLSL, 301 WGSL), **0 invalid**, 0 NaN/Infinity literals. Not covered: internal WGSL builders in webgpu-primitive-viewport, multi-surface and engine-UV viewport; bind-group/uniform layout agreement not checked by this method.

**Test efficacy (measured):**
- **Correction to section 1:** of the 15 test files not referenced by a package script, 10 already run because other test files import them. Only **5 are truly unwired** (engine-scene-edges, native-directional-light-webgpu-viewport, native-point-light-program-wgsl, native-point-light-webgpu-viewport, native-surface-uv01-webgpu-viewport; 105 tests, all pass). checked-present, device-loss, session and wait-budget fail only when run on their own (circular dynamic imports → `cancelledByParent`).
- **Coverage (src, via source maps):** scripted suite **25.1% lines** / 79.0% branches / 52.9% functions; with the 5 unwired files 44.4% / 82.1% / 73.2%. Lowest-covered large modules are under 1% (native light frames/programs/viewports, multi-surface, engine-scene-renderer, all four clip modules, scene-parameter-source, boolean-shell-renderer).
- **Real GPU execution:** only `mountScene` and `mountMesh` run on a real GPU (WebGL2 in `test:browser`, not part of `pnpm test`). **Every WebGPU mount runs only against a fake `navigator.gpu`.** 20+ public mounts/renderers are named by no test at all (BooleanShell*, EngineScene*, MeshScene/Viewport, MixedDepth*, PrimitiveScene V0/V1/V2/Frame, PrimitiveBackendViewport).

**Mutation spot-check (applied to a copy, rebuilt, run against scripted suite + 5 unwired):**

| mutant | result |
|---|---|
| point-light WGSL depth remap removed | survived |
| primitive WGSL depth remap removed | survived |
| Camera struct view/projection swapped | survived |
| sRGB 1/2.4 → 1/2.2 (WGSL) | survived |
| sRGB threshold ×10 (GLSL) | survived |
| cullMode none → back | survived |
| Uint16 threshold 65535 → 65536 | survived |
| readback bytesPerRow unaligned | killed |
| primitive bytesPerRow unaligned | survived |
| skip `buffer.destroy()` | killed |
| sphere normals flipped | survived |
| camera aspect ignored | killed |
| first point light dropped | killed only by unwired files |

**9 of 13 mutants survive `pnpm test`** — the suite catches resource-lifecycle and some layout bugs but not depth, colour, culling, normals or uniform-order regressions.

**Top improvements:** (1) fix R1 with a Proxy regression test; (2) wire the 5 files and remove circular test imports; (3) add a headless Chromium WebGPU (SwiftShader) lane — it works offline with `--enable-unsafe-webgpu` — with small pixel/depth probes on every WebGPU mount; (4) cross-check WGSL struct offsets against JS uniform packers, golden sRGB values, normal-vs-winding checks, 65536-vertex boundary; (5) package tests for the source2 scene family and compile-time f32 representability (R2).

### 10.5 Frame cost and performance strategy

**Verdict: the GPU is not the limit — the CPU path is.** Every update (camera, transform, colour, resize) runs full scene admission/validation on the CPU and then rebuilds all GPU resources. At the largest admitted scene (1.03M triangles) the routes run at **1.2 fps**; a persistent-resource WebGPU loop drawing the same triangles on the same machine finishes in **0.7 ms**.
Setup (measured): Apple M3 Max, Chrome headless `--enable-unsafe-webgpu`, adapter apple/metal-3; key numbers re-run at low system load and agreed within 5%.

**What an update does (code, counts measured):** all WebGPU viewports route `updateFrame`/`resize` through `replace()` → `create()`: new shader module + `getCompilationInfo`, `createRenderPipelineAsync`, all vertex/index/uniform buffers, bind groups and three render targets; render offscreen, await `onSubmittedWorkDone`, `copyTextureToTexture` to the swapchain, await again. WebGL2 `EngineSceneRenderer.update` re-runs `prepareEngineScene`, relinks the program, re-uploads all buffers, recreates FBO/targets and does a full synchronous `readPixels`. **Only the SDF `SceneRenderer.setCamera` has a real camera fast path.**

| route / scene | mount ms | camera update ms (median/p95) | rAF loop |
|---|---|---|---|
| EngineScene WebGL2, 2 nodes, 1024×768 | 14 | 4.5 / 6.0 | 60 fps |
| EngineScene, 32 × 64² grid (254k tris) | 236 | 202 / 207 | 4.9 fps |
| EngineScene, 32 × 128² (1.03M tris) | 840 | 788 / 803 | **1.2 fps** |
| EngineUV WebGPU, 1.03M tris, 8 materials | 880 | 804 / 824 | 1.2 fps |
| same + one 1024² texture | 1,947 | 1,866 / 1,934 | 0.5 fps |
| Primitive WebGPU, 4,096 verts (cap) | 28 | 9.7 / 11.3 | 59.5 fps |
| SDF, 32 objects, `setCamera`, 2048² | 9–18 | 6.1 (CPU 0.1) | 61 fps |

- **CPU breakdown (sampling profiler):** `prepareEngineScene` is 95% of update time at max size; inside it `transformedBounds` is 86% (every vertex of every instance transformed twice, f64 and f32, with small temporary arrays), `validateMeshGeometry` 15%. GL work under 2%. Admission alone is 783 ms of the 788 ms update.
- No leak (≈ +0.1 MB heap over 1,000 updates), but every update allocates throwaway objects.
- **What fails first against commercial targets:** 60 fps frame time; then object count (32 instances / 64 nodes, ~300× under 10k objects); triangles (≈1M admitted but not interactive; 4,096 vertices on single-surface routes; 512 triangles mixed-depth); canvas (WebGPU routes ≤1024 px / 1 MP, so a retina 1440p canvas is refused while the adapter allows 16,384); ≤4 lights; textures ≤1024² re-validated each update (~1.06 s).

**Reference baseline (measured, same machine):** persistent resources, one 64-byte camera write per frame, direct swapchain present, no waits — 1.03M tris / 32 draws: 0.7 ms; 10k instanced (980k tris): 0.9 ms; 10k separate draws with dynamic offsets: 4.3 ms; all 60 fps.

**Strategy, in migration order**
1. **Camera-only path on every route** (as SDF `setCamera`): write the uniform, draw, keep the accepted scene — estimated 788 → ~5 ms immediately, < 1 ms once resources persist.
2. **Validate once per geometry revision**, not per instance per frame; bounds from the transformed local box; full validation in debug builds; transform/colour as per-node uniform writes (estimated ≥100× on admission).
3. **Persistent device and resources:** pipeline cache keyed by program hash + vertex layout + target formats with parallel async compile; long-lived geometry buffers keyed by id/revision with sub-range writes; uniform ring with 256-byte dynamic offsets; bind-group reuse; targets kept until resize; textures as typed arrays uploaded once per revision.
4. **Present directly** to `getCurrentTexture()`; drop the copy and both waits; read back only on demand (1-pixel pick ring); error scopes at creation/debug only.
5. **rAF scheduler** with dirty flag, on-demand mode and latest-wins coalescing instead of refusing with BUSY.
6. **Instancing/batching** by geometry id (`engine-draw-batches.ts` exists), then raise caps to device limits (≥10k instances via storage buffer, canvas up to `maxTextureDimension2D` with DPR).
Steps 1–2 give interactive orbit; 3 removes per-frame churn; 4–5 hold 60 fps at large canvases; 6 meets 10k objects / 1M triangles — achievable on this hardware per the baseline.


---

## 11. CAD editor app review (2026-10-15)

**Owner question:** the editor does not feel like a CAD program at all — why, and what would fix it? Reviewed on latest develop `373aeaf8` by using the app by hand and by a code audit.

### 11.1 Hands-on session (develop `373aeaf8`, Vite dev server, 1440×900, in-app Chromium)

Task attempted: the first-week part "plate 100×60×5 with a Ø6 hole near a corner", then edit and inspect it — the way a Fusion / Onshape / Plasticity user would.

| step | what a CAD user expects | what happened (observed) |
|---|---|---|
| Find solid modeling | Home → New part | Projects page offers only a "Weighted surface" sample and Open document. Solid modeling (`#/model`) is reachable only via File → "Model a part". Hash navigation from the menu often does not re-render until a page reload. |
| App shell | one workspace | **At least three different shells**: the document viewer (`#/documents/…`, menu bar + Objects + Inspector), the Fusion-like ribbon (`#/model`, DESIGN / CREATE / MODIFY / INSPECT / FILE + Browser tree + timeline), and the driving sketch app (`#/sketches/…`, its own header). File menu lists New Boolean extrusion / New NURBS loft / New assembly / New driving Sketch / Solid Split / Model a part as separate modes. |
| Load time | instant | `#/model` shows "Building the initial model…" / "Computing native geometry…" for several seconds; viewport controls disabled while busy. |
| Create plate | sketch rectangle on a plane, dimension it, extrude | **CREATE offers only "New rectangular part" / "New circular part" / "Add rectangular arm" / "Modeling examples".** New rectangular part is a numeric dialog (width, profile height, thickness) that **replaces the whole model and resets Undo history**. There is no sketch tool, plane choice, or extrude-a-profile command. |
| See the part | grid, axes triad, view cube, black edges | Flat-shaded blue body on a dark background; **no grid, no axes, no edges/silhouettes, no dimensions, no view cube**. |
| Orbit / zoom / pan | mouse drag and wheel | **Drag and wheel do nothing.** The modeling workspace supports exactly two views, `'isometric' | 'top'` (`packages/barocss-cad-editor/src/react/modeling-editor.tsx:93`). |
| Select the top face | face highlights, context commands appear | No highlight, no context menu; only a status text "Selected part face · approximate". |
| Add a hole | Hole tool → click face → place point → diameter | MODIFY → "Add through-hole" opens a numeric dialog (Center X, Center Y, Radius). No click-to-place, no preview marker. Ø6 at (6, 6) → after ~10 s: "CAD model hole: Stored plate-hole Solid: Exact whole-curve stored pole chart composition refused". **The dialog's own default (40, 20, r5) is also refused on a 100×60 plate.** |
| Error presentation | plain language, points at the problem | Raw kernel message shown; it overflows over the input fields; **the stale error banner persists after closing the dialog and reappears inside the unrelated "Edit sketch dimensions" dialog.** |
| Edit the sketch | enter sketch mode, drag/dimension on canvas | Selecting/double-clicking "Sketch 01" shows nothing in the viewport. MODIFY → "Edit sketch dimensions" = two number fields (Max X, Max Y) in a side panel. |
| Other commands | general Fillet / Chamfer / Pattern / Mirror on a selection | Command names are recipes: "Chamfer front top edge", "Cut rectangular pocket", "Add rectangular arm", "Split part". INSPECT → "Capabilities & limits" states that Rotate/Move, Linear pattern, Mirror and Circular pattern each require "the exact untransformed four-node owned two-bevel rectangular rail" — i.e. they work on one example model only. |
| Sketching | sketch tools (line, rectangle, circle, arc, constraints) | The driving sketch app shows a single line in a 3D isometric view with a constraint list in the inspector; Arc and Rectangle are "Read only"; no drawing tools; not connected to "Model a part". |
| Wording | product language | Visible copy is full of process terms: "native model loader", "Bound accepted outputs: part · m1_solid · feature 2", "accepted model retained", "Candidate authored source", "Provider and receiver limits still apply", "Native geometry and complete display remain authoritative". |

Screenshots (this review): ![Plate](images/cad-editor-plate.jpg) ![Hole refused](images/cad-editor-hole-refused.jpg) ![File menu](images/cad-editor-file-menu.jpg) ![Driving sketch](images/cad-editor-driving-sketch.jpg)

### 11.2 Why: code-level audit

**Short answer: `#/model` is not a modeller. It is a menu of fixed templates that rewrite the model graph, unlocked by how many nodes the graph has, shown through a fixed camera. The other routes are separate editors, each with its own session, file format and renderer.**

**Eight apps under one menu.** The router (`apps/cad-editor/src/app.tsx:555`) mounts 9 mode roots and hides the inactive ones.

| route | shell | engine family | what a user can do |
|---|---|---|---|
| `#/documents/<id>`, `#/projects` | DirectApp + CadEditor viewport | NURBS curve/surface document | control points, move/rotate/scale gizmos, curve/surface split, knot, join |
| `#/model` | ModelingWorkspace (own header, ribbon, browser, timeline) | `cad.model()` graph | template commands (below) |
| `#/features/*` | FeatureApp | Boolean-extrusion feature graph | extrusion height handle, face-corner edit |
| `#/features/affine-prism`, `#/features/serial-part-v2` | PrismFeatureEditor | XY prism v0/v2 | source/result views — **no menu links; URL only** |
| `#/solids/split` | SolidSplitEditor | convex solid split | drag a cut handle |
| `#/lofts/*` | LoftApp | NURBS loft | section handles |
| `#/assemblies/*` | AssemblyApp | cad-assembly | translation handles |
| `#/sketches/*` | DrivingSketchApp | driven mixed sketch lines | anchor/dimension handles |

Eight viewport-plus-panels layouts, **three renderers** (`@barocss/viewer` with orbit; `@barocss/gpu` `mountEngineScene` with a fixed camera for modeling/prism/split; `mountBooleanShellScene` for features), and no document shared between modes.

**Command model in `#/model`.** Enable flags come from `getModelingStructureCapabilities` (`packages/barocss-cad-editor/src/modeling-structure.ts:502-640`), which checks the **exact node count and shape of the graph**, not the geometric selection (e.g. `:164` "Chamfer requires one unmodified rectangular part", `:183` "exact three-node front-bevel part", `:323`/`:357` `nodes.length === 5` — re-verified).

| command | enabled when | input |
|---|---|---|
| New rectangular / circular part | always (replaces model) | numeric form |
| Add rectangular arm / through-hole / rectangular pocket | graph has exactly 2 nodes; hole/pocket also need Extrude selected in the browser | numeric |
| Union bodies | exactly 4 nodes | none |
| Cut rectangular through-slot | exactly 5 nodes **and thickness exactly 8 mm** | numeric |
| Chamfer front / opposite top edge | chamfer-plate shape match; hard-coded edge "Y=0, Z=max" | numeric distance |
| Rotate / Move part, Linear pattern, Mirror, Circular pattern | exactly the 4/5-node "owned two-bevel rail" example | cardinal angle / numbers |
| Split part | split-prefix match | numeric X |
| Edit sketch / extrusion / model dimensions | that node selected in the browser | numeric fields |
| Modeling examples | always | 15 hard-coded models (`modeling-engine.ts:56-228`) |

No general tool exists: no sketch drawing, no extrude of a picked profile, no hole on a picked face, no fillet, no chamfer on picked edges, no Boolean between picked bodies. All `#/model` input is numeric text fields; the timeline is labelled "Feature order · read-only" (`modeling-workspace.tsx:193`).

**Viewport.**

| capability | `#/model` | `#/documents` |
|---|---|---|
| orbit / pan / zoom | **none** — Top and Isometric buttons only; fixed eye (`modeling-scene.ts:266`); view locked during preview | yes (`attachPointerControls`, `viewport.tsx:493`) + 7-view navigator |
| face pick | raycast → status text "Selected X face · approximate"; drives no command, no highlight | body selection |
| edge/vertex pick, hover, selection filters | none | none |
| grid, triad, view cube, section, measure | none | view buttons only |
| multiple bodies | one output shown at a time (`modeling-scene.ts:382`) | up to 4 |

**Wording.** In the `#/model` code path (approximate count of literals): accepted 106, native 76, authored 57, exact 48, owned 40, refuse/refused 26, candidate 9, certified 9. `modeling-editor.tsx` alone has 67 explanatory paragraphs. Engine errors are shown raw (`modeling-controller.ts:408,466` → `role=alert` in `modeling-workspace.tsx:172,186`), up to 2,048 characters; the limits panel joins 9 reason strings into one paragraph.

**Latency (from code).** Everything runs in one Worker. Structural Preview/Apply rebuilds the whole graph with `cad.load(text)` ("cold native evaluation"); dimension edits reuse the unchanged prefix. Every result is then saved, canonicalised and deep-compared, every output re-tessellated, the scene prepared on the main thread, and **a new canvas and renderer created**. After Cancel the worker is terminated, so the next action first replays the accepted model — two full evaluations. This explains the 1–10 s waits.

### 11.3 Verdict and what to do

**Verdict: it does not feel like CAD because it is not built around the CAD interaction loop.** A CAD user works *select geometry → choose a tool → manipulate on canvas → see it live → edit history*. `#/model` works *pick a template that the current graph shape unlocks → type numbers → wait for a full rebuild → read a status line*. The engine limits from section 9 (6 nodes, convex sketches, one hole, dyadic sizes) are visible directly as the shape of the menu, but even within those limits the editor lacks the basics that make any CAD tool feel like one.

**Ranked gaps (contribution to "doesn't feel like CAD"):**
1. No orbit / pan / zoom in `#/model` (the viewer that has it is not used there).
2. No sketch mode: cannot draw a profile; constraints/dimensions exist only in the separate `#/sketches` app, which is not wired to Extrude.
3. Commands are templates gated by graph shape, not tools applied to a selection; edges are hard-coded ("front top edge").
4. Picking drives nothing: no highlight, no edge/vertex pick, no hover, no selection-driven commands.
5. Numeric dialogs only; no drag handles in `#/model` (they exist in other modes).
6. Read-only timeline: no rollback, reorder or edit-in-place.
7. Process jargon and raw kernel errors everywhere; long explanatory paragraphs.
8. Slow Apply (cold rebuild + new renderer every time), all commands blocked while it runs.
9. Eight disconnected shells, three renderers, many file formats; some routes reachable only by URL.
10. One output visible at a time; no grid, triad, view cube, section view or measure.

**Recommended order (UI work that does not wait for the B-rep core):**
1. **One workspace shell** for parts: keep `#/model`'s ribbon/browser/timeline layout, retire the other shells into it or behind a "Labs" menu, one document format.
2. **Viewport basics first** (1–2 weeks): reuse `@barocss/viewer` pointer controls for orbit/pan/zoom; grid + axis triad + view cube; edge/silhouette rendering; face/edge hover and selection highlight; keep the camera live during preview.
3. **Selection-driven commands:** commands enable from what is selected (face → Hole/Extrude/Sketch on face; edge → Chamfer; body → Pattern/Mirror/Move), with the refusal reason shown inline before Apply — not unlocked by node count.
4. **Sketch mode inside `#/model`:** enter on a plane/face, draw line/rectangle/circle, show dimensions and constraints on canvas — bring the `#/sketches` solver in rather than keeping a separate app — then Extrude the picked profile.
5. **On-canvas manipulation + live preview:** drag handles for extrude distance, hole position/diameter; debounce to background evaluation; show the candidate ghosted.
6. **Editable timeline:** rollback marker, edit-in-place, suppress, reorder where legal.
7. **Plain-language copy:** translate refusals into user terms ("Holes must be at least X mm from the edge" / "This size is not supported yet"), hide engine detail behind "Details"; remove process words (accepted, native, authored, candidate, owned, certified) from product UI.
8. **Performance:** keep one renderer and update buffers instead of recreating canvas/renderer per result; avoid the double replay after Cancel.

**Dependency on the engine work:** items 1–3 and 5–8 can start now. Item 4's Extrude-of-any-profile and general Hole/Chamfer/Fillet need the general B-rep and tolerance policy from section 9 — until then the editor should show honestly which sizes/shapes are supported, at the point of input, instead of failing after a 10 s preview.

**Next step:** a redesign proposal (home, part workspace, sketch mode, extrude with live preview, fillet on selected edges with in-context limits, measure/section/rebuild errors) has been drafted as a design canvas for the owner; implementation is planned as a separate new app so it does not collide with ongoing cad-editor work.

**Update (2026-10-15):** the owner chose the viewport-first direction and a working prototype now exists — see [CAD Studio prototype](CAD-Studio-Prototype).
