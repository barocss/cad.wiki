# Editable NURBS section sources and dependent loft graph

## Planned forward capability

Parent [#551](https://github.com/barocss/barocss/issues/551), parametric graph [#533](https://github.com/barocss/barocss/issues/533), freeform [#537](https://github.com/barocss/barocss/issues/537), commercial [#503](https://github.com/barocss/barocss/issues/503). This candidate broadens real authored geometry/dependency operations independently of active restricted Body #1301. CAD2 chooses ready order; no active claim is restarted.

At read-only fixed local ee87676c7b08e675dcbe426e9fc9ca9b72ff0939, `editSourceCurveControlPolygon` (#1134) edits selected literal degree1..5 Curve coefficients in complete Source0 while retaining unselected objects; `buildPiecewiseRationalLoftSurface` and its validator (#1139) construct a real degreeU1..5/degreeV1 rational Surface from ordered common-basis sections with independent positive weights and explicit V stations. Existing coplanar Boolean/extrusion graph #903/#915/#922/#927 contains no source-edit/loft node family. All-state NURBS feature/loft graph/dependency searches found no matching bounded child.

## Native functional contract

Add an independently usable authored graph DTO/API for source-section edits and dependent piecewise rational loft construction. Freeze two node kinds, typed poleXYZ millimetres and dimensionless weight edits, explicit source/Curve/node identities/dependencies, document revision, output Surface ID and caller V stations. First useful profile is three ordered same-basis degree1..5 Curve sections with2..16 poles from retained complete Source0; unrelated original objects remain authored and untouched. If multiple sources are later admitted, qualify namespaces explicitly and resolve actual provider identity constraints rather than silently renaming duplicates.

Use actual existing source writer and loft constructor/validator. A middle-section edit regenerates the affected downstream loft and retains unrelated source/results; fail/stale/suppression transitions are atomic. Suppress/resume the loft node, preserving its authored recipe and source dependencies. Authored graph serialization and cold parsing re-evaluate real source/geometry; cached mesh/report flags never become authority. Keep an explicit construction output Source0/Model separate from each original complete source context. Do not pretend the loft constructor preserves original mixed source text: its generated Model is a new construction artifact.

Proposed names, not current exports: `evaluateNurbsSourceLoftFeatureGraph`, `updateNurbsSourceLoftFeatureGraph`, `serializeNurbsSourceLoftFeatureGraph`, `parseNurbsSourceLoftFeatureGraph`. CAD2 freezes actual public schema/errors/ownership/dependency/changed-node results before code. Reuse graph lifecycle design; do not widen the old coplanar graph report by casting, add a new general parser or place features into the unrelated direct-geometry document profile.

Retain existing Model16, source262144-byte, Curve/source-writer and loft caps. The current loft constructor has max15sections/max16UPoles/degreeV1/common exact U basis and explicit observations; a new graph chooses finite node/source/file/work budgets at freeze, not larger global caps. Preserve represented -0/coefficient/source provenance where existing operations guarantee it, native D1 evaluated/refused states and source-derived numeric observations. A C0 piecewise rational loft is not smoothG1/G2, closedBody/Solid, manufacturing quality or a general automatic section alignment engine.

## Ownership and actual checkpoint

Execute CAD2 owns new dedicated `packages/barocss-cad` graph leaf, additive public index/README and one `examples/cad-nurbs` demo. Before code freeze exact APIs/schema/owned paths/clean parent/source and revision IDs/budgets/error transitions/literal commands. Up to three bounded helpers may own DTO/evaluation, lifecycle/serialization, and real demo with disjoint files; primary composes shared exports once and runs final native checkpoint. Preserve #1301 active paths and all immutable earlier evidence. Integration is sole serial writer; meaningful native changes and exact availability reach both GPU and Loader once.

Affected `pnpm --filter @barocss/cad build:library` plus ONE new real source/API/file/cold/public-entry flow, proposed `node examples/cad-nurbs/nurbs-feature-graph-demo.mjs --source <owned-evidence-directory>` (not run; exact owner path frozen before code). Start with a complete source containing three degree5/six-pole sections and an unrelated Surface. Change middle-section poleZ and weight through the real writer; observe actual dependent Surface regeneration and original U/station data, unchanged unrelated source, suppression/resume, genuine authored graph Save/cold Open/re-edit. Refuse unsupported knot/basis/reference/cycle/stale revision/budget input without replacing accepted source/graph/result. Use actual one graph profile across admitted degrees with meaningful native oracles; no broad campaigns or old-producer replay.

Native implemented, locally adopted, consumer/editor workflow and later numerical/robustness/performance validation remain distinct under #1254/#674 and parents. Current prototype does not complete general Extrude/Thicken/intersections/Boolean/assemblies/exchange goals. No product push/PR/npm/deploy/release.


## Next structural refinement graph dependency checklist — existing #533 requirement

The requirement is already tracked in #533 comments6100105597/6100473850; no new duplicate leaf is created. Actual1134 complete-source scalar edits,1353 Curve insertion and1139 Loft are ready for an initial common-basis graph. Constructor1373 is not a prerequisite and does not implement persisted recipes/revisions/suppression/graph codecs.

Freeze a NEW version/discriminator for three source-edit nodes -> one shared original-parameter knot recipe -> dependent Loft, preserving old1316. Always regenerate refinement from current upstream scalar-edited originals, not the previous refined output. Stage all sections atomically with common exact degree/domain/knot bits and finalU<=16; retain full source/comment/representation refusals.

Suppression bypasses refinement with unchanged upstream sources and zero insertion calls, not fake no-op1353 receipts. Five logical nodes can invoke seven direct producers: three writers, three insertions and one Loft. Measure actual retained complete receipts/file/copy/work envelopes before code. Save original sources and recipes; cold rebuild regenerates derived results with actual revision/ownership guards. Existing1330/1341 consumers remain old-profile only.

One eventual flow changes a shared knot on weighted quintic sections, suppresses/resumes, Save/cold rebuilds and edits the original middle pole with only affected descendants regenerated. Generic reorder, smooth/G1G2 Loft and Solid remain separate. Owner selects when to split the executable leaf.
