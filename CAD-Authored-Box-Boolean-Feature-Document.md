# Authored Integer-Box Boolean Feature Document

Status: prepared native CAD candidate under #503/#551/#533 and PART-06/PART-10/PAR-04/PAR-06/PAR-08. Not implemented. Preserve current #1125; CAD chooses its ready order.

## User result and actual gap

Open two complete original Source0 box-support assets, edit an integer origin/side or the Boolean operation, recompute actual native material/boundaries atomically, save authored intent, cold-rebuild and edit again. Existing #1101/#1108 computes a real restricted integer-cell Solid result; it is not an authored parameter-edit/file/revision contract. Existing #903/#915/#922/#927 is a different planar-region/extrusion feature graph. Do not relabel either as this feature.

All-state box-feature/Solid-document/axis-box-parameter searches and a bounded source audit found no matching executable child. This moves native parametric modeling beyond measurement-only wrappers while the full general B-Rep/freeform/constraint/assembly target stays open.

## Existing providers and boundary authority

- #1071 `editSourceSurfaceControlNet({source,sourceVersion:0,surfaceId,edits:{poleEdits}})` changes admitted scalar literals in the complete original source.
- #511 `buildParametricFace(surface,ids)` receives `{faceId,loopId,vertexIds:[4],edgeIds:[4],curveIds:[4]}`, with15distinct local IDs. It derives four boundary Curves/vertices/edges/UV uses and returns a Model containing the Surface plus four generated Curves.
- #523 `buildAxisBoxShell(origin,sides,faces,ids)` accepts six real FaceBundles and `{shellId,faceIds:[6],vertexIds:[8],edgeIds:[12]}`,27distinct global IDs. Native integer sides1..10000mm and all corners within±10000mm remain.
- #524 restricted Solid validation and #1101/#1108 Boolean/owned validators supply actual incidence/material/source/boundary proof. #1105 WorldXYZ membership is a downstream witness; mass/principal/frame analysis remains separate.

The current admitted operands use six AUTHORED support Surfaces; Face boundary Curves are DERIVED. Update every affected support in the complete source, then rebuild ALL six FaceBundles and their24derived Curves/vertices before Shell/Solid/Boolean reconstruction. Never keep old boundary data after editing supports.

There is no current public complete-source Curve/Line writer. Raw `editCurveControlPolygon`/Wide regenerates a one-Curve source and cannot replace a mixed source. Thus unrelated authored Curves remain unchanged and do not become boundaries by name or coordinate matching. Refuse any proposed authored-Curve boundary binding until an explicit source-preserving writer/binding exists. Stable authored support/local/global IDs are distinct namespaces; regenerated Boolean topology is not persistent naming.

## Before-code functional freeze

Propose an authored versioned record containing two original source assets, existing qualified support/Face/Shell/operand IDs, admitted integer origin/sides, one union/intersection/difference feature, native operation options and revision identity. A full native result retains authored intent, complete updated sources, every actual source-edit proof and all real native children. The primary freezes exact public API/schema/identity/revision/no-op policy, copy/size/work limits, source/namespace associations and file codec before code. This is an additive bounded document; canonical document1 and general feature graph do not silently change.

Initial build must prove declared dimensions match the real original supports. Only explicit origin/side/operation edits are accepted. Stage all complete-source edits and derived reconstructions privately. One failure publishes no partial source, feature revision, result or accepted file. Do not write a display mesh or evaluated DTO as authored authority. Native empty, disconnected, cavity, face-contact and genuine CONTACT/bound refusals inherit actual #1108 rules.

For a width-only edit at fixed origin, the current canonical supports require5source-edit calls/12changedcoordinate literals,6Face builds/24internallyderived Curves,1Shell build,1restrictedSolid validation and1Boolean evaluation. These are direct orchestration observations to confirm in the actual selected fixture, not a global work bound; inherited validations count separately. All origin/side edits require a separately frozen bounded call schedule. Whole original Model names, object order, comments, unused geometry and untouched signed-zero/source spans remain.

CAD owns new package helper/types/barrel/README and one new native example. No old provider/math/compiler/manifest/root/consumer edits. Proposed names `buildAxisBoxSolidFeatureDocument`, `editAxisBoxSolidFeatureDocument`, `serializeAxisBoxSolidFeatureDocument` and owned validator are not existing exports; primary freezes the final names before code.

## One actual implementation-first flow

Affected CAD build plus one new source/request/result/file/cold/compiled public flow, proposed `examples/cad-nurbs/axis-box-solid-feature-document-demo.mjs`. Open authentic nonzero-origin original assets with unrelated degree5 Curve/signed-zero data; change one side and the Boolean operation, compare actual panel/material/volume/WorldXYZ results, serialize authored intent, cold-rebuild and re-edit. Confirm all six boundaries are current and every unrelated source span/object remains exact. Exercise genuine contact/bounds/inconsistent support/ID/stale revision and malformed owned-input refusals with previous files/results retained. Use native providers, not a second analytic geometry engine or old fixture replay.

Preserve first failures and exact immutable native parent/child. Record actual source versus compiled JS/declarations and budgets. Integration alone adopts once; notify GPU and Loader when native and later exact shared code become available, without claiming their adoption. Broad suites/readers/packed/parity/repository campaigns and publication remain deferred.

General rotated/curved Boolean, arbitrary authored boundary curves, mixed feature kinds/reorder/selective regeneration, persistent topology naming, assemblies, drawings and STEP are still tracked in their existing parents. This useful executable feature does not complete those requirements.


Tracking: [#1129](https://github.com/barocss/barocss/issues/1129); native CAD owns before-code freeze and its own work order.
