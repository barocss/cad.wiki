# CAD Editor: original section editing and dependent NURBS loft

## Product outcome and status

A user opens three original section sources, edits a middle section pole and rational weight, and applies the regenerated loft. The editor retains the complete source, revision history and accepted display, then saves and opens the authored feature graph for further editing.

**Planned editor capability.** Native #1316 and Loader #1330 are complete; this is not an implemented editor workflow. Tracked leaf [#1341](https://github.com/barocss/barocss/issues/1341). Parents #1029/#533/#537; roadmap CE-N04 / CE-P04. The read-only all-state audit found no matching bounded editor leaf. CAD Editor chooses its ready order and retains current #1329 work.

## Actual dependencies

Snapshot `d96315f09b9e161f5bab1f57282efe013db2bb2a` includes #1316 adoption `7b4341ea6cc9d7959121dcd42bff99102141f9f1` and #1330 ingestion. Native `nurbs-source-loft-feature-graph.ts` provides evaluate/update/whole validation/serialize/parse. Three complete source-edit nodes and one dependent three-section loft support selective regeneration, revision checks, suppress/resume and authored cold reconstruction.

The actual loft admits common exact U basis, degree1..5, poles2..16, independent positive weights and ordered stations. V is piecewise degree1/C0. The source writer's larger pole limit does not enlarge the loft. Existing editor `feature-session.ts` handles BooleanExtrusionFeatureGraph; do not cast a loft result into that session.

The owner must confirm the chosen original generated Model's real Viewer/GPU display admission before UI implementation. Initial actual flow may use a supported degree2 section profile; native wider capability and display admission remain distinct. No new backend or fallback geometry is inferred.

## Bounded ownership and proposed paths

CAD Editor owns only `packages/barocss-cad-editor/**` and `apps/cad-editor/**`. Proposed new reusable `src/nurbs-loft-session.ts`, scoped root/React exports and README, one source/API/file example, and app loft panels/wiring. The owner freezes exact touched paths, immutable parent and public API names in the Issue before code. Preserve unrelated app changes and current feature-session behavior. Integration alone reconciles shared/root/lock files.

Transient helpers may own disjoint pure-session, app UI and actual-flow files; primary owns combined exports, build and receipt. No same-file concurrent edits.

## Session and UI contract

- Keep the actual complete native authored graph and evaluated receipt. Use the existing native evaluator/updater/codec; no app parser, kernel or duplicate transaction arithmetic.
- Track corrective draft, accepted native revision and accepted display generation separately. Apply changes the accepted state only after a genuine native and display transaction succeeds. Native or display refusal retains accepted graph/frame/history and the draft needed for correction.
- Contextual section selection and pole/weight fields use clear labels and units. Apply, Undo/Redo and suppress/resume are product actions. Details may show affected/reused nodes; permanent debug or implementation explanations do not belong in the canvas UI.
- Preserve original complete section sources, unrelated Curve/Surface siblings, qualified IDs, comments and signed-zero semantics. An active generated loft preview is not the whole graph's source authority.
- Download the actual authored graph with its matching native serializer. Open validates and reconstructs with its matching parser; never substitute generated mesh JSON. Revision conflicts, invalid basis/stations, source mismatch and unsupported display are explicit failures.
- Freeze retained history/file/copy budgets against actual native graph/update caps and measured original files. Do not silently reuse another editor document family or widen global limits.

## Observable completion

One actual supported source/UI/file flow: open three complete sections with unrelated siblings; change one middle pole and one rational weight; Apply through the actual native updater and visibly update the dependent loft; suppress/resume; Undo/Redo; Download; fresh Open and re-edit. An invalid revision, incompatible basis/station and a genuine display refusal keep prior accepted state and corrective draft. Inspect actual affected/reused receipts and full saved source preservation.

Build the affected editor package and app, check actual public source and compiled JS/types availability, and retain the short executed flow's exact results, first failures and clean parent/child SHA. Native completion, sole integration, current-root acceptance #1254/#674 and broader quality remain separate. No broad unit/gallery/archive campaigns.

## Remaining commercial scope

This does not close generic feature graphs, smooth/G1/G2 loft, topology/Solid, arbitrary section fitting, assemblies or professional numerical quality. Structural source knot editing remains #537; assembly authoring CE-A01 remains #538/#1029. No publication or new permanent Work follows.
