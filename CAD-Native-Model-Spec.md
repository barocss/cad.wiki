# BaroCSS native modelling specification and export boundary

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

## Product compiler pipeline — active implementation

[Compiler feature543](https://github.com/barocss/barocss/issues/543) is active from integrated524/525 baseline56f851df. The owner now requires one compileCadModel API and removal of the freshly introduced legacy layer and old names; see the [superseding owner decision](https://github.com/barocss/barocss/issues/543#issuecomment-6010247142). The revised native930a143 precheck,133 tests,packed archive and independent exchange pass; final GPU current-host integration/postcheck remains pending. The product pipeline is source -> AST/source map -> name/type/unit semantics -> own versioned model IR -> original native lowering -> optional format adapter.

The compiler preserves source-v0/v1 language semantics, native-v0 geometry, construction provenance and numerical precision. It removes parseModel/compileConstruction names, historical exception replay and virtual wrapper parsing, and migrates current consumers to structured results/diagnostics. Earlier d37c4dea native precheck evidence is superseded as a final handoff. It adds a reusable data AST/resolvedIR and diagnostics without inventing all future language forms. [Typed parameters/expressions545](https://github.com/barocss/barocss/issues/545) follows as a separate agreed functional extension with an explicit new source/version contract. Original feature/constraint nodes then use that same compiler architecture. Research is reserved for concrete algorithm/protocol blockers; ordinary compiler work proceeds directly with accepted tests.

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

Source-v0 accepts our CSS-shaped `@model`/`@curve`/`@surface` grammar. Source-v1 accepts the additive `@curve`/`@extrude` grammar. Both compile to original native geometry-v0 with source/construction provenance. The active543 migration exposes both through `compileCadModel(source,{sourceVersion:0|1})`; previous parseModel/compileConstruction APIs are being removed. Until revised native and GPU host gates pass, local develop still uses the prior APIs.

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

This example is an open extruded surface. The source version and native geometry version are distinct; source-v1 does not imply native-v1 or a STEP version. Source supports no arbitrary executable expressions/imports. Future expressions require an original bounded typed parser/contract, not eval.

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

[545 frozen source-v2 parameter contract](https://github.com/barocss/barocss/issues/545) is prepared BLOCKED by543 exact final integration. It specifies length/scalar @parameter declarations, original bounded arithmetic with $references,mm/cm/m normalization,explicit dimensional rules,original dependency/cycle analysis and schema2 resolved IR parameters/bindings. Current source0/1 emit schema1; native Model stays0. CAD parameters are authoritative own data, not export schema or GPU render IR. Current project version1 remains source0/1 and rejects2 until a separate document migration child. No parameter GUI or implemented source2 capability is claimed from the plan.


545 isolated development is now assigned from verified native930a143 while GPU finishes its serial host gates; see [sequencing correction](https://github.com/barocss/barocss/issues/545#issuecomment-6010774865). Source2 is still unimplemented/unintegrated until its own evidence passes. Earlier blanket wait-before-code statements above are superseded only for isolated development; final integration/closure gates remain.


## Verified compiler/app checkpoint543

543 is fully integrated/verified CLOSED at e62930 with133native/44host/55actualframes/20exactserved modules and retained original physical/framebuffer/output parity. Source0/1 application uses only compileCadModel; oldCAD names/routes removed by explicit owner decision. Native545source2precheck is independently verified but genuine host/pixel/reader/finalintegration remains pending.553nativeXYprofiles now implements the next agreed sketch geometry child. No parameter GUI/newproject admission or released package follows from these checkpoints.
