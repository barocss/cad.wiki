# CAD: complete-source rational Curve degree elevation

Tracked candidate: [#1385](https://github.com/barocss/barocss/issues/1385). Planned; owner freezes exact contract before code and selects ready order.

## Product requirement and duplicate audit

Planned leaf under #537 SURF-02/#503/#660. Actual #627 is CLOSED for single-span degree1->2 or2->3 selected-only Bezier construction. #631 covers unlike-degree single-span ruled sections only through degree3. #1134/#1353/#1363 preserve degree. All-state degree/elevation/elevate searches found no wider complete-source leaf. Preserve all closed receipts and current #1378/#1373 claims; this is a new capability, not a reinterpretation of their completion.

The first explicit reusable profile admits positive rational single-span Bezier Curves and existing piecewise-C0 Bezier chains, input degree1..4 -> output2..5 by one elevation step. Arbitrary lower-multiplicity B-splines, automatic unlike-degree Loft, smoothness, structural graph nodes and larger capacities remain requirements under #537. They are not silently reduced to this profile.

## Proposed own algorithm and native contract

Reuse or factor the owned homogeneous Bernstein calculation behind #627 with an actual wider-degree provider; the old public constructor cannot admit degree3/4 input. Per span, retain endpoints and compute Hnew[i]=(i/(p+1))*H[i-1]+(1-i/(p+1))*H[i]. For an admitted C0 chain, share original join endpoints and increase each knot multiplicity by one, preserving every original parameter/domain bit. A polynomial algorithm reference is [MTU degree elevation notes](https://pages.mtu.edu/~shene/COURSES/cs3621/NOTES/spline/Bezier/bezier-elev.html). Applying it to positive homogeneous rational coefficients is our proposed implementation design; it is not executed numerical evidence or external runtime use.

Freeze exact constructor/validator/types/error names, input/result fields, unsupported-basis admission, immutable parent and paths BEFORE code. Bind the selected full Source0 declaration, IR and native Curve through the actual compiler. Patch exactly four real UTF16 ranges: degree token, knots, control points and weights. Keep complete original/result sources, IDs, Model metadata/order/siblings, every outside byte and unchanged endpoint bits. Reject protected comments inside replaced arrays; never erase them or rebuild a selected-only source.

Keep native Source<=262144 UTF8 bytes and UTF16 units, Model<=16, final<=64 poles and<=70 knots, selected XYZ magnitude<=10000 mm and weights1e-6..1e6. Owner confirms the actual source/kernel bounds against the frozen code. Preflight final dimensions and complete retained result envelope before new work; do not infer a valid source fits a new wrapper. Freeze maximum spans, operations, own-value/array/depth/file bounds and any explicit new result envelope without widening old profiles.

Refuse unsupported lower-multiplicity bases, degree5 input, unsafe/nonfinite homogeneous arithmetic, generated weight/coordinate violations or source/comment/cap conflict. No clamp, normalization, fitting or silent reparameterization. Preserve caller originals/copies and actual causes. Ideal coefficient identity is separate from rounded stored output; actual D0/D1 and C0 refusals are named observations, not a global error, G1/G2 or topology certificate.

## Ownership and one observable flow

CAD owns one new native leaf/private helper only if needed, additive index/README and one fresh cad-nurbs example. Existing parser/compiler/writer/kernel contracts remain unchanged. Primary owns shared leaf integration/exports/final build; helpers are bounded disjoint subtasks of this Issue. Sole Integration owns serial adoption/shared/root/lock. No new package, permanent Work or external CAD kernel.

Use weighted cubic->quartic and quartic->quintic including nonuniform original-parameter C0 spans inside a mixed complete source. Save, cold compile/whole validate, edit a new pole through actual #1134 and repeat elevation only where the declared degree/cap profile permits. Compare complete originals/siblings/IDs/outside ranges and actual local D0/D1, retaining generated rounding. Genuine unsupported-basis, over-cap and representability refusals leave originals intact.

One affected build and short actual source/API/file/cold/emitted-import/type flow, original failures and clean native SHA suffice. General lower-multiplicity elevation and later unlike-degree Loft/graph consumers remain separate tracked follow-ups. CurrentRoot1254/674, broad robustness/performance/reader/packed campaigns and publication are deferred or unauthorized.
