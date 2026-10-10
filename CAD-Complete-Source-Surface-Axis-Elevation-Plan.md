# Complete-source Surface axis degree elevation

Status: PLANNED candidate under commercial CAD #503/#537. This is a bounded new native operation; it is not an interruption or ordering gate for active #1395.

## Need and existing capability

Curve #1385 now elevates a selected complete-source single Bezier or C0 Bezier chain by one degree, including quartic to quintic. Old Surface #628 admits only selected single-span 1→2/2→3 and emits a selected Surface source. It does not preserve a full caller source/Models/siblings or cover the newer axis degree profile. An ALL-state Surface elevation title search found the old628 scope and no equivalent full-source leaf.

SURF-02 matrix: Curve complete-source elevation = native/adopted1385; Surface selected narrow elevation =628; complete-source Surface U/V elevation = this planned gap.

## Owner and proposed scope

Execute CAD2 owns new packages/barocss-cad/src/source-surface-degree-elevation.ts, additive src/index.ts exports, package README suffix and one examples/cad-nurbs source demo. Integration remains sole serial/shared/root/lock/policy writer. The author may narrow or amend the exact four-path contract before code; do not edit existing operators.

Proposed public elevateSourceSurfaceAxisDegree and validateSourceSurfaceAxisDegreeElevation names/schema are not available APIs. Freeze exact request/result/report/error names, owned copy rules, source AST ranges, output envelope and CLI before implementation.

Admit one selected U OR V axis, input degree1..4→exactly p+1 output2..5, single Bezier or existing C0 Bezier chain only. Other axis is retained within existing Surface admission. Complete final net is at most16×16,256 poles. Input dimensional admission must guarantee the generated net fits; do not promise every16-pole input can elevate. General lower-multiplicity splines, degree reduction/removal and automatic two-axis elevation are separate.

Reuse adopted1385 curve-c0-degree-elevation-internal coefficient helper once per real selected-axis strip. Full-net/AST binding follows1363 and1147. Do not duplicate arithmetic or reprove the parent algorithms. Explicit original controlPoints[u][v] indexing, homogeneous strip receipts and consistent selected-axis knot bits are required.

Preserve Surface identity, Model names/order and all unrelated Curve/Surface objects, original source spelling/comments/Unicode/CRLF and every byte outside four sorted exclusive UTF16 patches: selected degree token, selected knot array, complete weights and complete control-point net. Keep nonselected degree/knots/domain bits, original selected knot bits and copied endpoint rows/columns, including negative zero. Generated binary64 coefficients and ideal homogeneous identity remain different claims.

Whole result retains original/candidate source, Models, Surfaces, actual strip receipts, patch provenance and observations. A whole validator rebuilds and compares its exact family and returns a REPORT ONLY. The author freezes this schema and actual getter-free ownership/aggregate budgets before code; do not inherit Curve2MiB or Surface4MiB caps without measuring the new result.

## Observable completion

ONE affected CAD library build plus ONE short source/API/file flow at the final immutable native SHA:

- Weighted nonplanar U and V quartic→quintic cases, one actual C0-chain selected axis and unrelated source siblings.
- Correct strip orientation, copied knots/endpoints/other basis and complete original/candidate Models.
- Save complete source, cold compile, then a genuine generated-pole edit through1147 with changed native output and retained siblings.
- Preserve actual D0/D1 observations and native C0 derivative refusals; a refused derivative is not a failed whole coefficient result or an invented smoothness certificate.
- Meaningful axis/target/basis/generated-capacity/binding/owned/tamper refusals retain accepted input/result/file; getters remain uncalled.

The author records exact clean parent→child, actual command/exit/first-failure repair, API/limits and native result once. Local adoption, GPU/Loader consumption and current674/1254 acceptance remain separate.

General Surface-Surface intersections, capped curved-profile extrude, thicken, shared B-Rep topology, manufacturing/global-error/G1G2 and commercial parity remain under existing parents. No product push/PR/npm/deploy/release, new Work/model/schedule or broad validation campaign.

