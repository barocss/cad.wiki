# NURBS authoring and boundary contract

## Current requirement coverage —845

Current845 coverage:64-pole coordinate/weight authoring804 and wide reversal839 are integrated native subsets. Curve672/Surface694 reversal, two-section ruled616/630/631 and cubic Plane781/793 are explicit limited capabilities. Use the requirement map/consumer ledger for exact phase; no general loft/sweep/trim/topology/G1/G2 certificate. Paused629 stays paused. [Map](3D-Capability-Issue-Map) · [Backlog](CAD-Feature-Backlog) · [Actual consumer ledger](CAD-Consumer-Adoption-Ledger).

Requirements revision1, 2026-10-08. Parent [#537](https://github.com/barocss/barocss/issues/537), current [product specification](3D-Library-Specification), current editor prototype [#646](https://github.com/barocss/barocss/issues/646)/[#647](https://github.com/barocss/barocss/issues/647)/[#652](https://github.com/barocss/barocss/issues/652)/[#654](https://github.com/barocss/barocss/issues/654).

## Native and visible entities

| Entity | Meaning and edit/selection contract |
|---|---|
| Original NURBS control pole | U/V-indexed coefficient with authored XYZ and positive rational weight; not generally a point on the Surface |
| Control net | Connections between original coefficient rows/columns; an explicitly labelled X-ray editing aid |
| Surface parameter boundary | Original U/V domain boundary extracted as a real Curve; an untrimmed chart can have four parameter sides |
| U/V parameter curve | Fixed original U or V, varying the other; an inspection Curve, not a B-Rep edge or trim |
| Trimmed B-Rep boundary | Native edge/loop/pcurve/face reference with its declared orientation/context; cannot be inferred from a triangle or the four untrimmed sides |
| Sample/triangle vertex | Derived display data; moving it alone is not a native NURBS coefficient edit |

Boundary/control/parameter lines require distinct styles and labels. Toggling their visibility is a view operation. Picking must state whether it selects a qualified native entity, an original pole index or an approximate display association. Occluded/X-ray/tied controls must not be guessed without the documented policy.

## Current admitted authoring profiles

The coherent Part editor creates an original rational degree 2, 3x3 Surface. Direct-edit admission is degree 1..3; U/V grids2..16, at most 256 poles, original XYZ ±10000 mm and positive weights1e-6..1e6. An Apply batch changes at most 16 distinct poles. Native mathematical/core capacity and wider Curve operations are separate profiles.

A plain click selects one original pole; local X/Y/Z handles use the original point and explicitly invert the instance rotation/positive scale. Numeric staging can retain multiple pending pole edits, but the current canvas does not provide a multiple visual pole-selection set. [#716](https://github.com/barocss/barocss/issues/716) specifies that missing behavior; it does not resume paused #629.

Weights, knots, degrees, domains and unrequested coefficients remain native/source authority. Instance Translate/Rotate/Scale changes placement; pole edits change geometry. Refinement changes the representation and invalidates old grid-index selection where the contract requires it. Curve/Surface reversal changes parameter correspondence; it is not a physical frame rotation.

## Editing transaction

1. Select the native object and its original pole(s) or operation input.
2. Stage requested fields; keep accepted source/model separate from pending values.
3. Derive any ghost display without adopting partial geometry/history.
4. Run the actual native operation once for the whole accepted batch.
5. Stage tessellation/boundaries/active parameter inspection together.
6. Adopt native source, display and one history entry only if the whole candidate succeeds.

Refusal retains prior source/model/frame/history and pending values. Escape cancels a gesture. Undo/Redo restores complete accepted native changes; view-only inspection does not create native features. Save contains accepted authored data, not pending fields, fake pole IDs or GPU caches. Open/New/object/grid-changing actions follow explicit stale-selection/reset rules.

## Requirement coverage

| ID | Existing partial capability | Remaining requirement / Issue |
|---|---|---|
| SURF-01 | Native Surface pole/weight #619; Curve pole/weight #625; visible Surface #646/#647 | General Curve host editing remains #629 paused; no new claim inferred |
| SURF-02 | Curve/Surface knot insertion #617/#620; visible #652; bounded Curve/Surface Bezier degree #627/#628; wider refinement #686 | General knot removal/degree reduction and wide consumer compatibility are not complete; #537/#696 |
| SURF-03 | Native evaluation/sample families | Interpolation/fit with an explicit error contract is planned under #537 |
| SURF-04 | Bounded extrusion/revolve #505/#610/#612/#613/#623 profiles | General ruled/loft/sweep/revolve authoring is not completed by a single bounded profile; #534/#537 |
| SURF-05 | Surface numeric/native pole editing and one selected XYZ handle | Explicit visual selection sets/group translation #716; rectangle selection is separately frozen if selected |
| SURF-06 | Native D1/guard observations | General G0/G1/G2 joining and continuity certification remain planned #537 |
| SURF-07 | Native Curve join/reverse/split; bounded affine Line-loop trimmed-face families | General freeform trim/join/extend/fill and native topology policy remain #535/#537 |
| SURF-08 | Native iso-Curve #621 and session overlay #654 | Curvature/analysis displays need their own native derivative/quality contract under #537 |
| SURF-09 | Restricted closed part/trim families | General freeform Surface-to-closed-body/sewing validity remains #535/#537 |
| SURF-10 | Scoped original source/native/display/refusal receipts | Representative accuracy/singularity/continuity/exchange validation is a separately specified #541 phase |

## Observable acceptance

A user adds the actual weighted Surface, enables native boundaries/control net, selects a pole, changes XYZ or weight, observes the native source and shaded/boundary shape change, and undoes/redoes/saves/reopens it. Invalid native or Float32/display candidates preserve the last accepted result. Parameter curves use original nonunit domains and clear/reset as documented; they cannot be mislabelled as topology or saved native features.

For #716, two selected original poles must translate by the same native delta in one native call/history step, while all unrequested weights/knots/coefficients remain. A grid-changing refinement clears stale indexed selection. The task uses one affected editor build and one actual pointer/source browser flow.

The current Surface display uses sampled/faceted normals and a bounded grid. Boundary line sampling, approximate selection, native coefficient authority and exact topology/solid certification remain separate claims.
