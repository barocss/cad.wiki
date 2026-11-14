# Native CAD data and source specification

Current contract gateway, revision1 — 2026-10-08, [#699](https://github.com/barocss/barocss/issues/699). Native source snapshot `19ccd0748e48f461fa6414c28c0c6dbc8b135111`. [The prior full page](CAD-Native-Model-Spec-History-2026-10-08) retains original contracts/receipts and older task-order statements.

## Actual native core

```ts
Point = [number, number, number]
Model = { name: string, version: 0, lengthUnit: 'mm', objects: (Curve | Surface)[] }
Curve = { kind: 'curve', id, degree, knots, controlPoints: Point[], weights: number[] }
Surface = { kind: 'surface', id, degreeU, degreeV, knotsU, knotsV,
            controlPoints: Point[][], weights: number[][] }
```

Coordinates are authored Cartesian XYZ in mm; the mathematical core does not infer a universal up axis. Knots, parameters and weights are dimensionless; grids are U-major. Native Model0 IDs/coefficients/domains remain separate from topology references, instance poses, preview vertex indices and file entity numbers.

The current broad core profile has Model1..16 objects, Curve2..64 poles, Surface2..16 poles per direction, degree 1..5 below pole count, finite coordinates within1e6 mm and weights1e-6..1e6. These do not widen narrower operation/sampler/consumer profiles. Core admission requires supported open-clamped nondecreasing knots and positive original parameter domains.

## Own source front end

`compileCadModel(source,{sourceVersion:0|1|2})` is the source compiler. It parses a ranged own AST, resolves types/names/units/dependencies, emits versioned IR and lowers to native geometry. Source0 accepts native `@model/@curve/@surface`; source1 adds its declared open-surface `@extrude` profile; source2 adds its typed parameters/arithmetic/references through the same compiler. Native Model remains0. Source grammar version, IR version and saved-file version must not be conflated.

A source1 open extrusion is not a general solid feature declaration. Source0 literal source remains valid where current readers accept it. Unsupported source versions/statements, cyclic/unknown refs, invalid dimensions or unsafe allocations produce diagnostics before adoption; there is no arbitrary executable import/eval path.

## Native operation profiles

| Family | Current role and limit distinction |
|---|---|
| Direct Curve/Surface edits | Copied native coefficients/source; supported degree/pole/weight/coordinate/batch bounds declared per operation |
| Surface refine/split/region/reversal | Original U/V domains and coefficient/partial lineage; current axes≤16 and total poles≤256; local observations are not global continuity proof |
| Adaptive Curve samples0 | Genuine original evaluation/source, original parameters and bounded chord observations; current original poles≤16 |
| Wide Curve refinement | Native31-to64-pole support from #686; does not make old adaptive/display readers accept64 poles |
| Wide adaptive sampling | #696 defines the separate consumer version/profile; only an actual completed/compatible consumer flow establishes adoption |
| Native topology/trim | Qualified geometry/edge/loop/pcurve/face/bundle roles for actual supported families; affine Line-loop/hole subsets do not establish general freeform B-Rep/Boolean/sewing |
| Native queries | Original point/D1/domain/ref semantics, with native guard/refusal states retained |

[Current module/API examples](3D-Library-Module-Contracts), [NURBS authoring contract](CAD-NURBS-Authoring-Contract), [complete requirements map](3D-Capability-Issue-Map).

## Product document and interchange

The native Model0 is not the complete commercial part/feature/constraint/assembly document. Current example `.barocad.json`, editor scene1 and bounded native feature documents remain their own profiles. [Canonical document requirements](CAD-Document-Contract) and #712–#715 specify the missing authored envelope, qualified frame/reference, migration and export-report capabilities.

Native source is authoritative; formats are adapters. IGES geometry, researched STEP profiles and GLB display assets carry different retained/lost/approximated information. Export target selection cannot redefine native schema/identity. A validity observation or embedded source string in a mesh asset cannot certify topology/history equivalence.

General bodies/features/constraints/topology/assemblies/drawings/interchange remain under #503/#528–#542. Support requires exact native/integration/consumer receipts; no professional quality, manufacturing tolerance or registry publication follows from this documentation revision.
