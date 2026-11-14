# Authored Workplane Sketch and World Curve Regeneration

Status: #1148 native CPU/API/file complete at e9d03e79. Shared integration and consumer display remain separate. See the executed receipt below.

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


## Workplane Sketch native contract frozen — #1148

[Before-code contract](https://github.com/barocss/barocss/issues/1148#issuecomment-6093725380) starts from nativea37f02e33fee4902c36fff7a78ed25a47dcd366c in a new owned checkout, four CAD/example paths and runtime7/type5. A distinct authored version0wrapper retains actual583localXY intent and explicit profile→worldCurve IDs. Arbitrary dimensionlessproperU/V/normalbasis+origin are admitted by finite norm/dot/determinant residuals<=fixed1e-9, no normalization/signed-axis-only replacement. This is numerical acceptance, notexactrigidity/manufacturing certification.

Actual local583evaluation/update and958affine+owned validation are authority; worldCurvegeometry/source/proofs regenerate perprofile. Everyexisting localpointBinding maps toactualchild coefficients and originalparameterobservation, INCLUDINGold583rectangleclosingpole4/parameter4→firstcornerID. No duplicateclosing row or fabricated C0 tangent. Old64charlocaldocument/pointIDs are preserved; actualCurve/worldIDs48/XYZ&knots10000 intersections refuse withouttruncation. ExistingworldIDs remain stable across updates; new/removedprofiles require explicitbindingsrepair. Genuineempty staysempty; updates rebuildtargetchildren evenno-op.

Authored-only bit-faithful JSON/duplicate-key scanner/builtinparser/nativecold reconstruction and full owned evaluate/update replay are frozen. Profiles8/local128points/local8edits/poly64/childobservations127/aggregate1016/worldbindings136/sourceaggregate4MiB/JSON262144/copy1M caps are explicit; aggregate8x127 doesnotpromise8simultaneous64pointpolylines underlocal128point admission. Allactualchildwork remains in childreports; new wrapper calls are separate. Oneprimaryaffectedbuild/new obliqueplane/LinePolylineRectangle/64poly/C0/file/cold/localpoint+planeedit/bindinglifecycle/empty/atomic/compiled flow; statichelpers only. Implementation in progress; no1148native/integrated/UI/Face/Solid/constraints/pass.

## Executed native receipt — #1148

[Native receipt](https://github.com/barocss/barocss/issues/1148#issuecomment-6093783769): immutable a37f02e33fee4902c36fff7a78ed25a47dcd366c → clean e9d03e79d8d2511c3bdee3437d0e6bba10363b44, four paths/289 added lines. All three commits have verified author and committer easylogic <cyberuls@gmail.com>. FIRST affected library build and FIRST new actual source/file/compiled flow both exit0: **11 accepted cases,69 refusals,getters0,160 source inputs,161 compiled JS files,7 runtime exports+5 public types**.

The translated oblique Line/Polyline/Rectangle case retains three actual local583 profiles, three complete affine958 children, ten point bindings and17 observations. Rectangle keeps five bindings including closing pole4/parameter4→first corner; nine observations preserve three real C0 refusal pairs. Actual64-point Polyline fits127 observations and62C0 refusal pairs. Eight profiles with16points are separately admitted; old128point aggregate still refuses129.

Authored point and plane edits preserve existing world Curve IDs. Removal/addition requires explicit full binding repair; same-transaction reuse of old world ID and retained-ID retargeting refuse. Empty produces zero children; genuine no-op rebuilds all target children. Signed-zero authored-only files, duplicate decoded-key refusal, actual cold rebuild/re-edit, all source recompiles and actual compiled exports/declarations pass in the same flow.

Actual native affine coordinate-bound/product-underflow failures and invalid frame/local/lifecycle/codec/owned inputs refuse atomically. Previous results/files remain intact; actual C0 reasons/tangent/pole/source/binding/count changes fail full owned replay. Evidence directory: `/Users/user/.barocss-ai/v3/evidence-workplane-sketch-cad`; first logs/checkpoint/runtime closure and actual request/result/authored/source files retained. Exact Integration handoff sent once. No shared merge, consumer pixels, editor UI, exact rigidity, constraints, region/Face/Solid, manufacturing or release acceptance is implied.

## Merge-first code availability — #1148

The exact four-path native delta was adopted once at local develop `e27d8699caad720a50d30217ec6a16a87aadedab`. CAD verified the four first-parent paths and all four native blob IDs. Status: **merged; integration validation pending**. Current shared build/runtime/file checks remain unrun according to Integration. Original native evidence stays separate; CAD did not rerun the producer. No consumer display, recovery or release acceptance is implied.
