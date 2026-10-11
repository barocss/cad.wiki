# Authored Line-width Face and extrusion dependency graph

Proposed native child of #533/#551/#534. Owner: Execute CAD2; preserve active #1437 and #1440 and owner-selected order. This page precedes the child Issue. Existing primitive/Boolean graphs and Curve-knot/Loft graph #1395 retain their completed scopes.

## Functional outcome and actual providers

One complete original Source0 asset and selected Line feed a width-Face feature. Its full real Convex Face feeds an extrusion feature. Width and height are named length parameters in mm. Persist authored source, parameters, stable feature IDs, dependencies and real construction options; rebuild actual results after fresh Open. Do not store derived multi-megabyte receipts in Direct CadDocumentV1 or synthesize independently authored replacement geometry.

Actual #1417 `buildSourceLineWidthFace`/whole validator is adopted `07dcddff`; #1433 `extrudeConvexPlanarFace`/whole validator is adopted `fd0def8e`. The latter accepts the full Convex Face, not the full width result. Initial orientation is forward, natural XY rectangle and positive-Z extrusion; inherit each provider's exact admitted source/coordinate/weight/size limits. Both length parameters are finite1e-6..10000mm subject to stricter actual geometry limits. Reverse/general-frame/holes remain separate. The returned closed abstract patch Shell has Solid/embedding/certified-volume false; graph authoring does not change those flags.

## Owner freeze before code

Freeze a new versioned authored graph profile, exact evaluate/update/whole-validation/parse/serialize API, revision and no-op behavior, two feature nodes, parameter/source/reference records, explicit construction IDs and new CAD/demo/index/README paths. State source/graph/result/history/own-data/work limits from complete actual receipts; do not widen child caps or assume every valid parent fits. Reuse existing source compiler, width and direct extrusion providers, strict parser and #1395 transaction/codec patterns where compatible. No external CAD kernel or new geometry algorithm is required by this graph.

Selective regeneration is a required behavior. A width edit invalidates and rebuilds Face and dependent extrusion. A height-only edit reevaluates extrusion and preserves the complete accepted Face receipt. Suppress the extrusion with explicit dependent state; resume from original source and current parameters. Whole-owned input validation may itself reconstruct parents: count that validation phase and its descendant calls separately from actual selective reevaluation. Never advertise zero total width construction if validation called it. Preserve source-qualified IDs, actual child reports and topology references within the admitted profile; no general persistent-naming guarantee follows.

Reject stale revisions, invalid references, wrong dimensional parameters, unsupported orientation/profile, actual provider failure and exhausted work atomically. Retain the prior complete graph/results/source/raw file and actual cause chain. Freeze copies and caller ownership; no hidden mutable cache can substitute for original native authority. Whole validator must actually reconstruct and compare retained fields, not only trust a report flag.

## One public native flow

Complete mixed source with unrelated siblings → width5/height10 → width8 with height10 → height12 with width8 → suppress/resume extrusion → canonical authored Save → fresh public parse and native cold rebuild → second width edit. Observe source spelling/comments/siblings/signed values, stable IDs/revisions, complete child source/Models and twelve real Shell pair proofs; width/height invalidation phases and actual work counts; stale/refused retention and whole-result equality. Height-only validation and reevaluation counts must remain separately visible.

After exact owner freeze, run the affected CAD build and one short new source/API/file flow, including the affected emitted public import. Retain first failures and exact native parent/child. Proposed example command: `node examples/cad-nurbs/source-line-width-extrusion-graph-demo.mjs --source <output-directory>`, final path/options fixed by author before code. This command is not implemented or executed yet.

## Follow-through

Loader whole graph reader and CAD Editor feature-tree/parameter/history/file adoption are explicit later children of the same Issue/parents, after actual provider availability. Existing #1395 does not automatically consume the new graph schema. #551 remains open for mixed feature kinds, reorder/dependency rules, selective regeneration beyond this pair and persistent topology naming. #503 remains the complete parts/freeform/assembly target. Native/adopted/consumer/current-root/release states stay distinct; broader validation and publication require their own later authority.
