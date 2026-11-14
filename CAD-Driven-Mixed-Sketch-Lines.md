# Driving Linear Constraints on Authored Mixed Workplane Sketches

Status: #1168 native CPU/API/file complete at b129abee. Shared adoption and consumer rendering remain separate. This work belongs to CON under #532/#549/#550 and to the authored SK/PAR roadmap. The commercial target remains all129 requirements.

## User outcome and actual gap

Select complete Line and Polyline profiles in one mixed workplane Sketch. Apply horizontal, vertical, coincident, fixed and signed local-axis distance constraints. Regenerate their original native profiles and complete World Curves while preserving every original point/profile/world ID and the unselected Arc/Rectangle intent. Save the ORIGINAL seed Sketch and constraint authority, reopen, change a driving dimension and solve again.

At native `88a37ea37227c7e35f952dce3971a80aff5f7e79`, actual #559 `solveXYLinearSketch` solves its own standalone V1 point/segment document. Actual #1161 evaluates/edits/serializes a mixed authored Sketch but has no driving-constraint bridge. The fresh932-Issue all-state audit found no such native child. Existing #558/#559 provide the solver; broad #549/#550 still track larger native/UI scope. Reuse the actual solver and do not duplicate it.

## Prepared architecture and authority

Freeze one new authored envelope, additive evaluate/update/owned/serialize/parse APIs, exact fields, errors, limits and commands BEFORE code. The envelope retains the original mixed seed, selected whole-profile IDs, explicit solver-segment bindings and original ordered constraints. Solved coordinates and resulting native geometry are derived outputs. Do not replace original seeds with the solution or serialize a derived world/display cache as authority.

Project only complete selected Line/Polyline profiles. Their actual authored point IDs and XY bits become solver points. Every consecutive pair needs an explicit `{profileId, segmentIndex, solverSegmentId}` binding. Cover every real segment once; preserve profile and point order. Solver segment IDs are distinct from original whole-profile Curve IDs and world IDs. Solver Source0 contains separate Line Curves with domain[0,1]; the final original Polyline keeps its complete native Curve ID, knots/domain and every point binding. Retain both sources and their declared roles. Never inject an individual solver-Line tangent into a full Polyline's interior C0 refusal.

Arc centres/endpoints/radii and Rectangle derived corners are outside this selected linear solver scope. Do not invent a constant Curve, unrelated segment or orphan free point for them. Unselected authored profiles remain unchanged while the actual #1161 provider regenerates all World children. General radius/angle/tangency/nonlinear solving and whole-Sketch constraint certification remain open.

## Real existing solver limits and diagnostics

Actual #559 admits2..16 points,1..8 segments,0..32 constraints,512 own values/depth4, arrays32/records8/strings128 and coordinates within10000mm. Every point must participate in a real segment. Disconnected segment graphs are allowed; global graph connectivity is not required. A full64-point Polyline cannot fit this operation, and a full9-point Polyline already consumes all8 segment slots. No subset is silently dropped.

V1 distances are signed INTEGER local X/Y offsets within10000mm. Each scalar component containing a distance needs a fixed INTEGER target on that same axis. An orthogonal axis without a distance may retain a fractional fixed target. Preserve actual missing/fractional-anchor, conflict-cycle, redundant-constraint, reference, budget and solved-degenerate diagnostics. Accumulated integer potentials obey the actual310000 bound; each generated solver segment must be at least0.001mm. Original constraints and their chronological IDs remain authoritative.

Keep actual success `{ok:true,document,solution,report}` and failure `{ok:false,diagnostics}` data. The provider returns diagnostic data on refusal; do not manufacture an Error cause that it did not throw. DOF/rank/fullyConstrained describe ONLY selected scalar coordinates. They do not certify an unselected Arc/Rectangle or the whole mixed Sketch.

## One actual native flow

Use a genuinely oblique mixed Sketch containing a selected Line and three-point Polyline plus unselected Arc/Rectangle context. Five selected points and three explicit solver segments give ten scalar variables. Proposed independent constraints: fixed Line start[-0,-0], horizontal Line, localX distance+6; fixed Polyline start[2,3], horizontal first segment/localX+4, vertical second segment/localY−5. Expected coordinates are[-0,-0],[6,-0],[2,3],[6,3],[6,−2],rank10/DOF0. This is a prepared oracle, not an executed pass. Removing the Line distance leaves rank9/DOF1; consistent duplicate constraints expose actual redundant IDs.

One affected library build and one new source/solver-IR/request/authored/owned/cold/compiled flow. Change+6 to−6 and cold-reedit dimensions; retain original IDs, full Polyline C0 state and unselected intent. Use independent exact local scalar conditions and actual native world mapping/child proofs. Save both real solver and profile sources. Exercise conflicts, unsupported fractional drivers/anchors, missing references, degenerate segments, complete-selection budgets, getters0, owned tampering and unchanged prior results/files. Freeze precise reification/API call counts and publication atomicity before code. No old producer, reader, broad suite or renderer campaign.

## Delivery and following requirements

Candidate ownership is four paths: new native wrapper, additive index/README and new cad-nurbs demo, in a new immutable-parent owned checkout. Existing solver and mixed providers stay unchanged. Primary plus at most two static helpers; root owns one actual execution. Sole Integration adopts an exact immutable delta once and tracks its shared/consumer checks separately.

Native driving lines are one commercial foundation slice. Remaining work includes nonlinear distance/radius/angle/tangent constraints, construction geometry, general mixed constraint graphs, editable feature dependencies, regions/Face/Solid, renderer/editor tools and measured quality. No source-language Sketch/Part syntax, persistent topology, global manufacturing or release certificate is implied.

## Selected next child — #1168

[#1168](https://github.com/barocss/barocss/issues/1168) was created after Wiki2f337e8 and source-backed solver/mixed-document checks. Native parent88a37ea3 is available; shared adoption2ffb259f is verified but integration checks remain pending. The chosen scope is complete selected Line/Polyline profiles and real explicit solver segments. Original seed/constraints remain authored authority; original full-profile/world identities and unselected Arc/Rectangle intent stay intact. Exact schema/API/selection/codec/errors/budgets/reification/counters/paths will be frozen before code. Existing559 and1161 providers need no mutation. No test pass is claimed for this prepared child.

## Frozen native contract — #1168

[Before-code contract](https://github.com/barocss/barocss/issues/1168#issuecomment-6094262656) starts at native88a37ea3 in a new owned checkout. Four declared paths, runtime7/type5, new nine-field authored envelope and eight-field result. Original mixed seed and ordered constraints remain authority; solutions are derived. Exact selection, segment maps, reification, report, errors, counters, copied data, codec and commands are frozen in the Issue before code.

Complete selected Line/Polyline profiles use actual sixteen-point/eight-segment/thirty-two-constraint V1 solver limits. Every real consecutive segment has an explicit different solver Curve ID. Scalar components with distances require integer fixed targets on that axis; disconnected segment graphs are valid and an orthogonal axis without distance may retain fractional anchors. No fake Arc/Rectangle/centre point or global fully-constrained claim. Actual solver failure diagnostics are copied unchanged, without a manufactured Error cause.

One actual seed evaluation, one real solver call and one actual mixed target update per evaluation; update inherited base work and optional authored seed update are separate counters. Authored seed never becomes its derived solution. Raw no-op still re-solves and rebuilds. Source/IR/whole-profile bindings and original Polyline C0 states remain. Authored-only signed-zero JSON has strict bounded duplicate-key admission and full owned reconstruction. One primary affected build/new dimension-change/world-source/file/cold/compiled flow; no old producer or broad suite. Planned rank10/DOF0 oracle remains unexecuted until that flow.

## Executed native receipt — #1168

[Native receipt](https://github.com/barocss/barocss/issues/1168#issuecomment-6094434816): immutable88a37ea3 → cleanb129abeea422f35089b03cc7de6d16948b74488a, fourpaths270 additions. All three commits have verified author and committer easylogic <cyberuls@gmail.com>. FIRST affected library build and FIRST new actual source/solver-IR/request/authored/owned/file/cold/compiled flow returned0: **10 accepted cases,71 refusals,getters0,164 source inputs,165 compiled JS files,7 runtime exports+5 public types**.

Actual selected5point/3segment dimensions+6/+4/−5 give rank10/DOF0 and independent solved[-0,-0],[6,-0],[2,3],[6,3],[6,−2]. Removing Line distance gives rank9/DOF1. Actual redundancy, negative distance and a fractional orthogonal fixed axis without distance passed. DOF applies only to selected scalar coordinates. Original authored seed remains separate from derived target. Null no-op has authored.noOp:true while target reification.noOp:false; clearing constraints restores seeds/rank0/DOF10. Explicit Arc-context seed edit/non-null empty edit and cold dimension+8 re-edit preserve authority and real counters.

Whole original Line/Polyline IDs/point order/world IDs and unselected Arc/Rectangle intent/source/coefficient bits remain. Solver segment IDs/domain[0,1] bind exact whole-profile consecutive poles and original Polyline ranges[0,1]/[1,2]. Full Polyline nativeC0 refuses at interior1, despite individual solver-Line endpoint derivatives. Real solver Source0/IR and every seed/target local/world source are saved and cold-compiled. Actual public compiled APIs/declarations agree. Original and owned copies have no caller or repeated-result aliases.

Actual conflict/fractional driver or driven-axis anchor/missing anchor/reference/degenerate/unsupported-kind/old snapshot-depth LIMIT diagnostics match direct provider data exactly. SOLVER errors retain copied diagnostics and no manufactured cause. Getter/selection/binding/budget/codec/owned tampering refuse. A real local solver succeeds at[9000,9000]→[9001,9000], then actual mixed World affine bounds refuse; original parent cause and previous accepted result/file bytes remain. Evidence `/Users/user/.barocss-ai/v3/evidence-driven-mixed-sketch-lines-cad`, first logs/checkpoint/runtime closure and actual files retained. Exact Integration handoff once; no old producer replay. Shared/renderer/editor/nonlinear/whole-Sketch/region/Solid/generalBoolean/manufacturing/release acceptance remains separate.

## Merge-first code availability — #1168

The exact four-path native delta was adopted once at local develop9e76d317b3eaaf18014c4503c8603bbb3c40334a. CAD independently verified all four first-parent paths and native blobs. Status: **merged; integration validation pending**. Current affected library/runtime/file checks at this head are unrun; earlier08fd build compatibility is not relabelled as current9e76 execution. Native Node24 first10case/71refusal evidence remains separate. No producer rerun, consumer display or publication follows from this merge.
