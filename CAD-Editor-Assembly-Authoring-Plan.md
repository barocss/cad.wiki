# CAD Editor: native assembly placement and hierarchy

## User outcome and scope

Edit the local pose and parent of existing assembly instances while retaining shared part identity and complete original part documents. Undo/Redo, save the authored assembly, open it in a fresh session and continue editing.

Planned CE-A01 child [#1364](https://github.com/barocss/barocss/issues/1364) of #538/#1029. Fresh all-state assembly/editor searches found no matching editor leaf; native #863/#876/#1015, Viewer #997 and Loader #1033 cover different stages. Preserve active #1361 Loft standard views and all completed editor work. The owner chooses ready order.

This first assembly authoring branch uses actual native geometry references admitted by the current Viewer. It does not add mates, instance creation, shared-part replacement, Solid union or general topology. CE-A02 part replacement remains separate and uses #1015 with explicit reference repairs. Wider assemblies and commercial quality stay in the roadmap.

## Real providers and units

At inspected Integration `d9a4a6203b5c9f4f2114b7fb329a1a024083551a`:

- CAD `evaluateCadAssembly`, `updateCadAssembly(previous,{expectedRevision,revision,instanceEdits})`, `serializeCadAssembly`, `parseCadAssembly`.
- Viewer `loadAssembly(result,{native,basis:'authored-xyz-matches-rhyup',instanceIds})`, `queryAssemblyInstancePoint`, `setView` and selected verification readPixels.

Native bounds:4parts,32instances,hierarchy depth16; ASCII IDs1..48; local translation±10000mm and Euler XYZ±360degrees. Reparenting preserves the local pose. World pose follows parent-world×local with Rz×Ry×Rx; do not silently keep world position.

Viewer's current profile displays1..4 selected instances, one original geometry per instance, explicit authored XYZ/mm matches right-handed Y-up. Displayed world translation is±10000mm, stricter than native world±1000000mm. Keep every other instance and complete part document in the authored tree/file; a selected display subset is not full32-instance support.

Logical instance IDs, part IDs, original geometry IDs and Viewer namespaces remain distinct. A pose edit does not rewrite shared part source, source-qualified bindings or CAD material/topology proofs. Display transforms are not new native part geometry.

## Ownership and proposed files

CAD Editor owns `packages/barocss-cad-editor/**` and `apps/cad-editor/**` only. Proposed new pure assembly session/types, a reusable React assembly component, app instance tree/local-pose inspector/file actions and one actual example. Primary coordinates current root/React exports, README and app wiring; helpers may own disjoint session, UI and example files.

Before code the owner freezes exact paths, immutable parent, public names/result/status schema, actual supported complete input and candidate/display/history/file contract in the Issue. No existing BooleanExtrusion or Loft session casts. Integration alone reconciles shared/root/lock and adopts native deltas.

## Candidate and history contract

Stage corrective raw local XYZ/rotation/parent fields; create the real revision-checked native candidate; admit the complete chosen display through loadAssembly; commit accepted assembly and one history entry only after successful presentation. Public queries verify original instance identity and local/world points.

Pin session revision, assembly revision, display generation and displayed IDs. Stale revision, unknown parent, cycle, invalid local values or genuine Viewer world-bound refusal keeps accepted assembly/source/history/frame and corrective draft. Freeze the actual same-backend candidate/refusal/recovery behavior; do not invent an atomic cross-backend restoration promise. If restoration actually fails, expose unavailable presentation and retain both causes.

Pixel readback belongs to the short verification flow, not a required product readback on every Apply. Keep product UI focused on instance names, local values, hierarchy and errors; no permanent implementation prose.

Native authored file limits:16MiB UTF8 and the matching native UTF16 limit; embedded documents retain2MiB/4assets/16bodies caps. Inspect exact native unit counting and measure the chosen complete file before final freeze. Proposed history20states/64MiB of serialized payload needs an explicit eviction/refusal rule; it is not process peak memory. Never silently reuse the canonical editor2MiB admission or drop embedded sources.

## One actual completion flow

Open two instances sharing one part plus a nested child, using real complete original documents. Edit one local translation/rotation; reparent the child; compare native local/world points, rendered placement and unchanged shared source/ref identity. Undo/Redo. Download the actual authored assembly via native serde; fresh Open, reconstruct, re-edit and download again. Refuse cycle, stale revision, unknown target and a genuine display-bound candidate while retaining prior accepted state/draft.

Build affected library/app and exercise ordinary public source plus emitted JS/types with one actual UI/file flow. Record original failures, limits and clean native parent/child; exact adoption and currentRoot1254/674 remain separate. No broad unit/gallery/archive/performance campaign, new Work or publication.
