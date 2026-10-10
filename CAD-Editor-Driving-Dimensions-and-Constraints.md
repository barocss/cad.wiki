# CAD Editor: driving dimensions and selected linear constraints

Tracked candidate: [#1377](https://github.com/barocss/barocss/issues/1377). Owner-selected order; exact contract freeze before code.

## Product outcome and actual provider

Create a planned child under #532/#1029, commercial editor CE-S03. The editor roadmap's older missing-solver description is superseded for the selected Line/Polyline profile by adopted #1168. All-state editor/sketch/constraint searches found no matching editor leaf; #549/#550 retain broader native requirements and #1364 owns assembly poses separately.

Actual providers are `evaluateDrivenMixedSketchLines`, `updateDrivenMixedSketchLines(document, {seedEdit, constraints})`, `serializeDrivenMixedSketchLines` and `parseDrivenMixedSketchLines`. Parsing restores authored intent; evaluation regenerates derived geometry. Preserve the complete mixed seed, constraint definitions, point/profile/world IDs, unselected Arc/Rectangle intent and actual solver diagnostics. These APIs do not prove a general sketch solver.

## Proposed functional scope and ownership

Execute CAD Editor owns the reusable constraint session under packages/barocss-cad-editor and refined React/shadcn application controls under apps/cad-editor. Exact public names, version/file discriminator, paths, immutable parent, provider signatures and one actual flow must be frozen in the Issue before code. Integration remains sole serial shared/root/lock writer. Preserve current assembly and other active claims; the owner chooses ready work.

Select one admitted Line/Polyline profile and segment, edit signed local X/Y driving dimensions, and apply supported horizontal, vertical, coincident and fixed constraints through the real provider. Show only actual selected-scope DOF and diagnostics. Reuse current components and history/file machinery. Product UI contains concise actions, dimensions and errors; implementation explanations and evidence stay in documentation.

The existing provider admits at most 16 selected points, 8 segments and 32 constraints; coordinate magnitude is at most 10000 mm and segment length is at least 0.001 mm. Driving distances are integer mm and require the provider's same-axis integer anchor. DOF describes the selected subset, not the complete mixed document. Owner confirms all names/codes/admission against the frozen provider before code; unsupported geometry/constraint combinations refuse explicitly.

## Native intent, display and transaction

The complete original seed and constraint recipe remain authoritative. Display Curves, buffers, DOF and solver reports are regenerated. Local dimensions use the authored oblique workplane; do not interpret screen pixels or world axes as local millimetres. Preserve native frame, IDs and unrelated profiles.

Freeze the actual selected-Curve display route before implementation. Native eight-profile admission does not establish eight simultaneous displayed objects; use the actual Viewer/GPU profile and declare its independent limit. A valid CPU result that the display route cannot admit is not an accepted editor Apply.

Stage copied intent, run native evaluation and prepare the supported display candidate before accepting document/history/file state. Freeze actual presentation and rollback semantics; do not invent pixel retention. Conflicting, invalid or stale constraints retain accepted intent and frame, with a corrective draft and real diagnostic. One accepted Apply produces one history entry. Undo/Redo, pending file operations, cancellation and disposal use current session ownership and generation rules.

## One observable completion flow

Open a complete mixed sketch on an oblique workplane. Select an admitted segment and change an integer driving dimension through the actual bridge; observe regenerated original World Curves. Remove that dimension and observe one restored selected DOF where the real solver establishes it. Apply supported orientation/coincidence/fixed controls in the declared profile. Undo/Redo, save the complete authored intent, fresh Open into a new session, evaluate and re-edit. A genuine conflicting constraint must retain accepted data and display.

Record one affected editor build, short actual source/emitted/API/browser/file flow, declared type use, original failures and clean native SHA. Do not replay broad solver campaigns. Publication, integrated #1254/#674 acceptance, general nonlinear/arc constraints, geometric certification and commercial parity remain separate.

## Later branches

Broader profile editing and nonlinear constraints stay under #532/#549/#550. Structural knot features and Loft graph evolution belong under #533/#537 and must not be represented as scalar edit support. Assembly creation/mates remain beyond #1364 pose/hierarchy editing. No new package or permanent Work is needed for this leaf.

## Verified selected-profile display route — planned consumer, available APIs

At actual Integration `0f4ae421`, reuse the selected `result.target.profiles` item's full `profile.affine.source` and `profile.worldCurveId` through public `prepareSelectedUniformCurvePreview` (count65), then `viewer.loadSelectedUniformCurvePreview` with `basis:'authored-xyz-matches-rhyup'`. Compare the complete preview Model with affine.model and selected Curve with affine.geometry before presentation. Preserve the entire two-object local-plus-World source, not a standalone solver Line. Existing #1055/#1090/#1341 supply this route.

One selected-profile canvas focus retains the full eight-profile intent/results. Existing preview admission is source<=65536 UTF8 bytes and UTF16 units, Model1..4, samples2..129. Preserve profile/world IDs (native World ID<=48 characters), full generated Model and editor generation; do not truncate IDs. World points already contain the workplane mapping in authored XYZ/mm; only declared Viewer mmToSceneUnit follows, with finite coordinates within +/-1000 scene units. Native D0 display does not fabricate C0 tangents.

The native driven document has no revision field. The session uses its own actual generation/eligibility guard. Freeze actual public call completion, candidate presentation and restoration errors before accepting history or claiming pixels retained. Save complete seed/constraints via the native serializer; Open parses then evaluates. No new canonical wrapper, serializer or display API is needed for this profile, and no #1377 execution is claimed yet.
