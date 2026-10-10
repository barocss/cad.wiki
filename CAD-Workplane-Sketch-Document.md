# Authored Workplane Sketch and World Curve Regeneration

Status: prepared constructive CAD candidate [#1148](https://github.com/barocss/barocss/issues/1148) under #531/#547 SK-01/SK-08, #534 and #503/#660. Wiki preparation ed4a020 preceded Issue creation. Not implemented or executed. Preserve the owner's selected degree-five Surface editing #1147 and immutable #1139/#1134 receipts. CAD chooses its order.

## User outcome and actual gap

Author a named plane with an explicit origin and orientation, create/edit its local line/polyline/rectangle intent, and regenerate real World-XYZ native Curves. Save the authored plane and Sketch, reopen, edit a point or plane and regenerate. Display/assembly poses do not supply this authored native operation.

At fixed shared `6cb37048c08ee5c99266111d4fd710636b38e25f`, #583 provides evaluate/update/serialize/parseXYSketchDocument and original point/profile bindings but fixes workplane:'xy'. #958 provides transformNativeGeometryAffine and validateAffineGeometryTransform, actual new control coefficients/source and native D0/D1 observations. No workplane wrapper leaf was found in all-state workplane/native/frame-sketch searches; #547 is a separate existing XY consumer, not this native frame document.

## Prepared contract and existing providers

Freeze additive evaluate/update/validate/serialize/parse workplane-document API names and a distinct versioned authored format before code. The wrapper explicitly declares the old XY intent as its local-mm input and retains it intact. Old files remain old XY files; never silently reinterpret them as the new wrapper. Authored authority is plane ID/origin/basis, original local Sketch intent and explicit profile→world Curve ID bindings. Derived world geometry, child affine reports/sources and any display mesh are reconstructed outputs.

Keep arbitrary proper plane orientations in scope. Admit finite origin and explicit dimensionless local U/V/normal basis, with exact field/bit/copy rules. Freeze unit-norm, orthogonality and positive determinant-near+1 residuals, numerical tolerances and reported measurements. Reject shear, scale, reflection and uncertain frames rather than normalizing them silently. #958 accepts general affine maps; it is not itself a rigid-plane validator. A signed-axis-only replacement would leave this requirement unmet. Frame admission is bounded numerical acceptance, not global exact rigidity or manufacturing certification.

Evaluate the actual local Sketch once. For each admitted profile, invoke actual #958 with its explicit DIFFERENT world Curve ID, then its owned validator. Retain every original native local Curve/source/binding and complete transformed Curve/child proof. Preserve degree/knots/domain/weights/pole order, and map authored points/corners to the same pole index and original parameter on the explicit world Curve. Retain the closing rectangle corner occurrence. All children succeed before publishing the new result; late native/source/observation/budget failure keeps prior accepted files/results unchanged. Empty intent uses the actual old empty contract and empty outputs, never a placeholder shape.

Native IDs and limits stay real: old Sketch document/point IDs allow64 characters, while the original profile Curve ID and world ID must satisfy affine48. Do not truncate/rename original profile IDs or relax providers. Original/generated XYZ and original knots obey affine10000 bounds; origin translations obey10000mm. Old Sketch admits at most8profiles/128authored points/8upsert-remove edits; polyline has2..64points. Freeze the intersection and aggregate work/copy/source/file limits before native work. Explicit bindings must cover the current profiles exactly, retain unchanged world IDs and require caller repair on profile lifecycle changes. This is authored-point mapping, not persistent B-Rep naming.

## C0 and real numerical behavior

No new transform provider is needed for corners. Actual #958 compares evaluated/native-refused D1 states and accepts matching original/target refusals; asymmetry/reason mismatch or genuine D0 failure refuses atomically. Rectangle native degree1 has5poles/unit weights/knots[0,0,1,2,3,4,4]:9observations,3actual C0 refusal pairs and6evaluated pairs. An n-point polyline uses2n−1observations and n−2interior C0 refusals; n64 fits127. Preserve these real states, never invent a smooth tangent. The wrapper retains each actual child report; inherited and direct work counts are distinct.

## Files, ownership and one real flow

CAD owns only packages/barocss-cad/** and a new examples/cad-nurbs/** demo. No old provider/manifest/root/lock/editor change. Author freezes exact immutable parent, API/schema/frame tolerances, bindings, empty/edit semantics, strict data admission and bit-faithful authored serialization before code. Preserve local intent, signed-zero fields, declared frame and stable IDs through file/cold reconstruction; do not serialize display or pretend ordinary JSON retains negative zero automatically. No original mixed-source text replacement, arcs/constraints/plane-attached feature graph, Face/region/Solid or UI support is implied.

Observable proposed prototype commands: affected `pnpm --filter @barocss/cad build:library` and one owner-frozen `node examples/cad-nurbs/workplane-sketch-document-demo.mjs --source <owned-output-directory>`. Confirm the exact name when selected. One flow uses a translated genuinely oblique proper plane with Line, Polyline and Rectangle; construct world Curves, compare independent original→world points and successful tangent pairs, retain actual C0 refusals/bindings/closing corner, Save/cold-rebuild, edit one authored point and then plane orientation. Include honest empty/lifecycle/binding repair and atomic invalid frame/reflection/scale/local-ID/native-coordinate/budget failures. Inspect actual compiled exports/declarations in that same flow. Preserve first failures. Native, serial merge, target adoption and broader validation remain separate; no old producer/suite/reader/packed/workspace campaign or publication.

## Editor and reference use

Later editor UI uses a named Plane/local coordinates/contextual Sketch tools with explicit Apply/Cancel and current errors. Detailed frame math/quality goes in Help; no permanent tutorial or unsupported tool. Plane/Sketch source authority and rendered placement remain separate. The native child does not implement this UI.

Official [Onshape Plane](https://cad.onshape.com/help/Content/PartStudio/plane.htm) and [Sketch Basics](https://cad.onshape.com/help/Content/Sketch/sketch_basics.htm), reviewed2026-10-10, document plane-based authoring and plane coordinate systems. They support the user workflow reference; the bounded explicit-frame wrapper is our design decision. No external application UI was run, no external kernel/code was adopted and no product parity is claimed.
