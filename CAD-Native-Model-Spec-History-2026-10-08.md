# Historical snapshot before specification revision 1

Source Wiki commit: `addb4ec48e5b9ebb27dd2b0caf861238fbc08783`.
The text below is retained verbatim. It records older contracts and observations;
current-facing contracts are linked from [the specification](3D-Library-Specification).
Old task order, ownership, support or completion statements are historical.

---

# BaroCSS native modelling specification and export boundary

Usage reference: [CAD feature manual](CAD-Manual) · [GPU feature manual](GPU-Manual) · [real CAD → GPU transfer](CAD-GPU-Manual-Transfer).

## Architecture decision

The original BaroCSS modelling specification is the source of truth. External file formats are adapters. Selecting STEP/AP214, IGES or a later supported format must not select or redefine the native modelling language, geometry or feature identity.

```mermaid
flowchart LR
    A[Own authoring source and parameters] --> B[Own validated native CAD data]
    B --> C[Preview tessellation]
    C --> D[GPU view]
    B --> E[Selected format adapter]
    E --> F[IGES current subset]
    E --> G[STEP bounded research]
    E --> H[Later supported formats]
```

Format choice is an adapter/profile option. Each adapter declares supported native entities/operations, units, identity mapping and retained/approximated/unrepresentable information. Successful geometry export does not automatically mean feature history, constraints or every application property was exported. Original saved projects retain the authoritative editing data.

## Current compiler checkpoint

#543 is CLOSED and integrated at e62930f5; #545 is CLOSED and integrated at a79f33c1. `compileCadModel(source,{sourceVersion:0|1|2})` is the one source compiler API. Source is parsed to a ranged own AST, checked for names/types/units/dependencies, resolved to versioned IR and lowered to original native geometry. Old parseModel/compileConstruction entry points and the legacy layer were removed by owner decision.

Source0/1 retain IR1 semantics and native Model0; source2 adds bounded typed length/scalar parameters, mm/cm/m units, arithmetic and references, dependency/cycle diagnostics and IR2. Native Model remains0. Existing project1 still accepts source0/1 only. Native feature document #557 is a separately scoped authoring orchestration child; it does not add another source compiler or unsupported source statements. Historical preparation sections below retain chronology; this checkpoint and the latest status section govern current claims.

## Current implemented native geometry contract

The original current core is `packages/barocss-cad/src/types.ts`:

```ts
Point = [number, number, number]
Model = { name: string, version: 0, lengthUnit: 'mm', objects: (Curve | Surface)[] }
Curve = { kind: 'curve', id, degree, knots, controlPoints: Point[], weights: number[] }
Surface = { kind: 'surface', id, degreeU, degreeV, knotsU, knotsV,
            controlPoints: Point[][], weights: number[][] }
```

This is our typed native data, with no STEP entity numbers/FILE_SCHEMA/AP choice or IGES directory pointers in the geometry contract. Coordinates are native Cartesian XYZ in mm; knots/parameters/weights are dimensionless. Surface control grids are U-major. The GPU packet separately states its explicit coordinate/winding/unit convention; conversion must record that mapping.

Current core limits and validation are explicit: Model1..16objects, curve2..64poles, surface2..16poles/direction, degree1..5 smaller than pole count, finite coordinates<=1e6mm absolute and weights1e-6..1e6. Open-clamped nondecreasing knot arrays use original positive parameter domains. These are current supported core budgets, not a design assertion that a full product document can contain only16geometric entities forever. Distributed body/bundle documents require an explicit separately versioned collection contract, not silent limit widening.

The native evaluator computes original rational geometry and D1; sampling/tessellation derives a view with measured selected deviation. A mesh/PNG is not authoritative NURBS/B-Rep geometry.

## Current own authoring languages

Source0 accepts `@model`, `@curve`, `@surface`. Source1 adds open-surface `@extrude`. Source2 admits the supported declarations with typed `@parameter`, `$references`, bounded arithmetic and mm/cm/m length units through the same `compileCadModel` API. Length/scalar types, division failures, missing/cyclic references and allocation budgets are checked before native lowering. Degree/weights/knots remain dimensionless.

```css
@model part {
  version: 1;
  length-unit: mm;
  @curve #profile {
    type: nurbs; degree: 1; knots: [0,0,1,1];
    control-points: [[0,0,0],[100,0,0]]; weights: [1,1];
  }
  @extrude #wall { curve: #profile; vector: [0,0,30]; }
}
```

This source1 example produces an open surface. The separate #555 API compiles a parameter-bound curve and six outward surfaces and applies original restricted box validity. Neither route implies a general solid/source feature declaration. Source versions, native Model version, native feature document version and external format versions are separate contracts. No eval, arbitrary executable functions or imports are admitted.

## Current topology and solid subsets

Own FaceBundles, qualified coplanar/orthogonal adjacency and exact outward box-shell descriptors are separate from per-face native geometry Models. Local IDs are qualified by owning wrappers; global edges/vertices/face uses and boundary parameters are our original data, not identifiers borrowed from an export file.

The original restricted axis-box shell has six owned FaceBundles, eight vertices, twelve edges, twenty-four opposite uses and27explicit global IDs. Local geometry/loops remain unchanged. Its report stays `solid:false`/`solidProductImplemented:false`. The additive original `validateAxisBoxSolid` derives a separate restricted filled-box validity/volume/area/bounds report after validating one owned native snapshot. #524 is integrated at56f851df with exact native and current-host gates passed. None of these subsets asserts a general trimmed B-Rep/Boolean or arbitrary solid implementation.

Full product topology/feature/constraint data belongs to our own document specification as those capabilities are implemented. External readers remain independent consumers; their acceptance cannot replace original native validity.

## Own product document specification — required domains

Current `.barocad.json` version1 is a bounded example project envelope: accepted own source/sourceVersion, selected surface/grid/options and optional strictly matched primitive metadata. It is distinct from native geometry Model-v0 and from external exchange files. It does not yet represent all future commercial-CAD document domains.

The product-owned canonical document must evolve explicitly to cover:

- Native schema/version, units and coordinate-frame conventions.
- Stable part/body/sketch/feature/geometry/topology IDs and qualified references.
- Parameters, dimensional expressions and dependency/feature graph.
- Sketch geometry, dimensions/constraints and solver/result provenance.
- Native curve/surface/trim/edge/loop/face/shell/body data with supported validity contracts.
- Assembly instances/transforms/references and bounded mate data.
- User names/layers/material/document metadata and edit/save/migration history policy.

These are required backlog domains, not currently accepted runtime fields or a silently adopted new schema. Source, authoritative editing data, computed geometry, validity reports, preview caches and format-adapter metadata must remain distinct. Derived proof/mesh/file pointers cannot be trusted as authored native validity. Each schema extension gets its own supported inputs/semantics/version/migration/identity/failure and verification contract.

## Adapter contract and current support

| Target | Current status | Boundary |
|---|---|---|
| Original native/CSS authoring | Implemented bounded core/construction/topology subsets | Source of truth and basis of new product document domains |
| Local `.barocad.json` | Current example project-v1 implemented | Reopens accepted original source/settings and matching primitive editability; not an external geometry interchange format |
| IGES | Current original selected curve/surface writer | Original nativeModel + selectedIDs -> bytes/report; types126/128 bounded geometry, no serialized global feature/solid history claim |
| STEP | Original bounded AP214 prototype research #527 | Original validated restricted solid -> researched entity/unit/orientation representation; product exporter awaits final native/schema/reader gates |
| Other formats | Functional backlog | Separate supported adapter/profile and retained/approximated/lost-data report before release |

Today the concrete API is `exportIGES(model, ids) -> {iges,report}`. A future dispatcher such as `exportDocument(nativeDocument,{format,profile})` is a design direction only; it is not an implemented API. The export target may be selected among actually supported adapters. No universal lossless conversion is promised by having an own specification.

Imports should produce supported own native data plus explicit provenance/diagnostics/unsupported-or-loss reports. External file IDs and schema quirks are importer/exporter mapping metadata. They cannot become the internal feature identity or silently override document units, topology, constraints or edits.

## Delivery policy and references

[CAD feature backlog](CAD-Feature-Backlog) tracks the required domains and implementation order. [Commercial product vision](Commercial-CAD-Product-Vision) and [goal503](https://github.com/barocss/barocss/issues/503) define part design first and NURBS/freeform expansion.

Implementation proceeds from agreed feature Issues; research is limited to a concrete blocker such as an uncertain solver/geometry algorithm or protocol rule. Current #524/#525/#527 claims and mandatory exact native/current host/file/export gates remain preserved. This document records the actual baseline and architectural ownership; it does not expand runtime grammar or authorize release/dependency/model changes.

Read-only baseline evidence: `packages/barocss-cad/src/types.ts`, `compiler.ts`, `iges.ts`, packageREADME and completed native/current-host #523 at6be6998d. Source-v1->native-v0 and original geometry->IGES boundaries are explicit in these actual modules. The larger product document domains remain unchecked capability backlog until implemented/verified.


## Prepared next parameter feature545

[545 frozen source-v2 parameter contract](https://github.com/barocss/barocss/issues/545) is prepared BLOCKED by543 exact final integration. It specifies length/scalar `@parameter` declarations, original bounded arithmetic with $references,mm/cm/m normalization,explicit dimensional rules,original dependency/cycle analysis and schema2 resolved IR parameters/bindings. Current source0/1 emit schema1; native Model stays0. CAD parameters are authoritative own data, not export schema or GPU render IR. Current project version1 remains source0/1 and rejects2 until a separate document migration child. No parameter GUI or implemented source2 capability is claimed from the plan.


545 isolated development is now assigned from verified native930a143 while GPU finishes its serial host gates; see [sequencing correction](https://github.com/barocss/barocss/issues/545#issuecomment-6010774865). Source2 is still unimplemented/unintegrated until its own evidence passes. Earlier blanket wait-before-code statements above are superseded only for isolated development; final integration/closure gates remain.


## Verified compiler/app checkpoint543

543 is fully integrated/verified CLOSED at e62930 with133native/44host/55actualframes/20exactserved modules and retained original physical/framebuffer/output parity. Source0/1 application uses only compileCadModel; oldCAD names/routes removed by explicit owner decision. Native545source2precheck is independently verified but genuine host/pixel/reader/finalintegration remains pending.553nativeXYprofiles now implements the next agreed sketch geometry child. No parameter GUI/newproject admission or released package follows from these checkpoints.

## Current owner capability review and next native document — 2026-10-06

The owner review in Execute CAD completed against actual native #555 code and the current application. Current source0/1/2 can express NURBS curves/surfaces, bounded length/scalar expressions and open surface extrusion. Native profile/arc/capped-rectangle APIs are separate supported constructions; latest #553/#554/#555 prechecks pass, but their final GPU current-host integration remains pending. Source2 compiler support does not admit source2 into existing project1 files.

The concrete remaining gap is editable high-level intent: #555's generated source2 and Model0 contain a curve and six surfaces; source alone does not restore the original extrusion feature. [#557](https://github.com/barocss/barocss/issues/557) is the executable native child of #551 at verified immutable #555 d5a44c06. Its frozen single-feature document retains five actual length parameters, profile/feature/body references, atomic dimension batches and deterministic authoring-only serialization. Evaluation uses the existing constructor and single source compiler, then fresh native validity. It is prepared/dispatched, not implemented or integrated.

Document format `barocss-axis-rectangle-feature` version0 is separately named and bounded to one integer XY rectangle extruded in +Z. It is not Model0, source3, project1, a universal feature graph or an external exchange file. Proposed `@workplane`, `@sketch`, `@constraint`, `@dimension`, `@feature`, `@part`, `@instance`, `@assembly` remain unsupported syntax proposals. The broader agreed feature inventory already covers document/units, workplanes/sketches/constraints, features, B-Rep/intersections/Boolean/detail operations, NURBS continuity, measurement, assemblies, exchange and recovery/performance. Solve its bounded children in dependency order.

Commercial readiness remains an end-to-end task criterion: create a useful part, edit dimensions and dependent features, recover from invalid edits, save/reopen editable intent, and exchange geometrically matching supported output. Current small native budgets and restricted box validity are foundation controls, not commercial capability claims. STEP #527's recorded blockers remain unchanged.

Current GPU #556 camera correction continues. CAD #557 owns package/cad-nurbs only. GPU alone integrates #553 -> #554 -> #555 -> #557 after exact native/current-host gates; no duplicate parent merge. GUI work belongs in `/workspace.html`, retaining minimal root gallery. Named follow-ups remain #546 whole-body workspace/project migration, #549 driving dimensions, #550 actual bounded constraint/DOF/failure contract, #551 multi-feature dependencies/reference failure handling, and #534 general closed-profile extrusion/rotation after region/trim feasibility.

## Verified native feature document and ready linear sketch child

[#557 native handoff](https://github.com/barocss/barocss/issues/557#issuecomment-6013709078) is verified at `5f23c77bab49021c7ae5c82517471e14aea23d20`: 184 native tests and full/packed/replay/reader gates pass. Planner checked all 3,017 retained hashes, 56 archived JS/type files, 28 runtime proposal hashes and 12 owned paths. Eight original IGES files cover initial, edited and reopened documents; 56 selected entities, 2,352 surface point/D1/normal samples, 608 footprint positions, 560 footprint D1 checks and four independent rejection controls pass. Parameter edits and signed-zero authoring round trips preserve actual original source/IR/geometry/identity; 809 parent artifacts remain exact. Final GPU parent/current-host integration still remains, so #557 stays open/running. One new handoff was queued after existing #553/#554/#555 gates; no duplicate parent integration.

[#558](https://github.com/barocss/barocss/issues/558) is the executable native child of agreed #550/CON-03/CON-06/CON-07/CON-10, dispatched once to the free CAD lane at verified immutable #557. It solves only XY line-point coincidence, horizontal, vertical and fixed targets by original scalar equality components and anchors. The frozen input has at most 16 points, eight lines and 32 constraints; actual DOF/rank/redundancy/conflict, atomic failure, original source0/line geometry, packed types and independent rank/IGES controls are required. Planner's exact rational matrix-rank feasibility controls establish the selected subset; they are not product solver evidence. No new source grammar, nonlinear/radius/angle solver, closed-region certification or GUI/project admission follows from the plan.

Native #558 implementation can proceed now; its final integration waits #553 -> #554 -> #555 -> #557 exact GPU current-host gates and fresh child-only checks. GPU remains active on #553. Parent #550's interactive/dimension/document dependencies remain separate; do not reimplement this native subset in the parent. Named next work remains #546 workspace body/projects, #549 driving dimensions, #550 signed linear-distance constraints before nonlinear work, #551 multiple feature dependencies/reference failure handling, and #534 region/trim-based general extrusion/rotation.
