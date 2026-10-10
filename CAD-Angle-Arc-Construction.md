# Native Arbitrary-Start and Directed-Sweep Arcs

Status: #1158 selected; native contract frozen before code; implementation starts. No executed pass. Requirement SK-03 under #531/#548. Native workplane #1148 is complete separately.

## User outcome and fixed source gap

Create an original rational arc from a centre, radius, start angle and signed sweep. A positive sweep is counter-clockwise in local XY; negative is clockwise. Retain authored angle intent separately from the native Curve parameter. Save original source/request/result files and reconstruct them with actual public APIs. Later Sketch/workplane tools can consume the native result, but this child does not implement their UI or document schema.

At native e9d03e79d8d2511c3bdee3437d0e6bba10363b44, actual `buildXYArc` supports only quarter-arc quadrant0..3 and the full circle. `evaluateXYArcSketchDocument` retains only those two kinds. Neither provides arbitrary start/signed sweep. The all-state Issue audit returned922 Issues; existing #554/#587 cover original quadrant/circle construction and intent, and open #548 remains their broad host tracker. This new native gap must not duplicate them or close their remaining host work.

## Proposed bounded native construction

Freeze a NEW additive named builder/owned validator and typed request/result/report before code. The request has explicit original ID, XY centre in mm, radius in mm and start/signed sweep in radians. Keep original bits and direction; do not treat native parameter as angle or silently wrap authored angles. Candidate bounds: native ID48, centre/poles within10000mm, radius0.001..10000mm, bounded start and signed sweep up to one full turn. Decide minimum sweep, exact fields and all arithmetic/observation tolerances in the owner contract.

Split the directed angular interval into at most four equal angular spans of at most a quarter turn. Construct original degree2 rational coefficients; shared endpoints appear once, each middle pole is at the angular bisector with radial offset radius/cos(half-span), and weights are `[1, cos(half-span), 1]`. These are control coefficients, not points sampled along the curve. Native knots use clamped integer domain0..spanCount, interior multiplicity2, at most9poles/12knots. Preserve signed sweep and pole order. For an exactly authored full turn, freeze and disclose final endpoint bit-copy to the first, endpoint closure and nonperiodic representation; do not infer periodic continuity or global exact circularity from trigonometric binary64 arithmetic.

Use unchanged `compileCurveSource` for actual Source0 compilation and bit-faithful coefficient adoption. Its existing small request copier has a five-field cap and cannot silently accept a wider explicit-unit request; the new leaf must own strict descriptor-safe admission. Reuse actual native D0/D1. Interior multiplicity2 invokes the existing conservative C0 derivative refusal; retain the exact reason/state, never manufacture a smooth tangent. Verify actual finite/distinct poles, representable ordered angles and admissible weights, coordinate/source/file/copy/work limits. Freeze numerical absorption/underflow and exact-cardinal-angle policy before implementation.

## Evidence and atomic failure contract

One primary affected library build plus one new actual source/request/result/cold/owned/compiled flow. Include a nonquadrant start, short/long arcs, both directions, multiple rational spans and exact full-turn seam; independent homogeneous Bernstein and analytic radius/endpoint/tangent witnesses must distinguish rational parameter from linear angle interpolation. Record sampled radial/tangent residuals and actual native refusals; they are observations, not a global curve or manufacturing tolerance certificate.

Invalid fields/getters/IDs/units/radius/sweep/native coordinates, arithmetic collapse and tampered geometry/source/intent/report refuse with bounded diagnostics. Previous accepted results and saved file bytes remain intact. Strict owned validation reconstructs from original request and checks complete copied data. Inspect actual compiled public exports and declarations in the same flow. No old producer, unrelated suite, reader campaign or publication.

## Completion boundaries and following work

Native construction completion requires an immutable clean child, exact four owned paths, actual first build/flow evidence and one Integration handoff. Merge/integrated CPU acceptance, renderer use and editor tools remain separate. No region, Face, Solid, constraints, general Boolean, arbitrary 3D plane document, feature graph, persistent topology naming or commercial engine completion is implied.

After this foundation, author explicit arc intent in a named workplane and connect original endpoints/centre/radius to world geometry. General angle ranges, mixed profile documents, driving dimensions and constraint solving remain tracked by SK/CON/PAR groups. Keep the 129-requirement commercial target intact.

## Selected child and frozen native execution

[#1158](https://github.com/barocss/barocss/issues/1158) starts from clean native1148 e9d03e79 in a new owned checkout. Runtime4/type3 builder/owned API; request explicitly retains mm/rad/centre/radius/start/signed sweep. ID48, coordinates10000mm, radius0.001..10000, startabs<=2π and sweepabs1e-6..2π, spans1..4/poles<=9/observations<=17. Owner contract in the Issue freezes every result/report/binding/tolerance/count/own-data field before code. Exact cardinal-quarter lookup is disclosed; nearcardinal angles are not snapped. Exactfullturn copies first endpoint bits; periodicfalse remains.

Actual source compilation and native D0/D1 run once per defined operation; unique quarter-span observations use an independent rational angular map rather than linear angle interpolation. Native interior C0 refusals remain exact. Sample point/radius/derivative limits1e-7 and tangentorthogonality1e-7 do not establish global exact-circle/manufacturing quality. Atomic inputs/arithmetic/source/native/owned failures and first source/file/compiled flow are required; existing quarter/circle/document/math providers stay unchanged. Native/merge/consumer/UI/release acceptance remains separate.
