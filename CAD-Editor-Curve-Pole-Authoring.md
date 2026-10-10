# CAD Editor original Curve pole authoring

Status: prepared CE-N01 functional candidate, not implemented or executed editor support. Owner: Execute CAD Editor. Parent #1029/commercial CAD roadmap. The owner chooses ready work; no new engine, Work or approval gate.

## User task and actual missing bridge

Select a named original Curve, choose one real control point, edit X/Y/Z in mm and its dimensionless weight, Apply/Discard, Undo/Redo, Save/fresh Open/re-edit. Preserve the COMPLETE original asset Source0, unrelated geometry, degree/knots/domain/count/IDs and original source spelling outside actual numeric patches. Do not replace a mixed file with an isolated Curve helper result.

Bounded read-only code audit at fixed94f8aecdfd761c4b8f6777c6748e5590a86520a9 found that session classifies Curve as read-only, editable selection accepts Surface only, and React controls expose Surface U/V poles only. Existing #1135 is original length inspection, not coefficient authoring; old #629 remains paused and is a different unified-example contract. Current native writer #1134 and newly adopted Viewer #1090 are real providers, not automatically connected editor controls. All-state cad-editor Curve and Curve-pole/editor searches found no matching dedicated leaf.

## Provider, document and presentation boundaries

| Layer | Actual usable API/profile | Missing editor responsibility |
|---|---|---|
| Native authoring | editSourceCurveControlPolygon and validateSourceCurveControlPolygonEdit; degree1..5/2..64 poles/knots<=70/XYZabs<=1e6mm/positiveweights1e-6..1e6; up to64 pole edits/256 fields, whole Source0<=16objects/262144UTF8+UTF16 | Qualify current accepted original asset/Curve, retain full source, rebuild canonical document/fresh references and commit only after actual presentation |
| Existing canonical view | Current Viewer.loadDocument and document-body binding; admitted Curve degree1..3, with its real coordinate/source/display limits | Keep this path and Surface editor unchanged; do not pretend it displays degree5 |
| Explicit Curve focus | GPU prepareSelectedUniformCurvePreview + Viewer.loadSelectedUniformCurvePreview; degree1..5/64poles, COMPLETE source Model1..4/source<=65536bytes+codeunits/count2..129; actual scaled points<=1000sceneunits | Explicit one-Curve focus and source/native body qualification. Viewer document/documentBodies becomes empty in this mode: never forge an old document receipt |

Native16object/262144source authoring is broader than the current focused view profile. Preserve that native capability and track wider complete-file/multiasset/simultaneous display as actual provider/consumer follow-ups in CE-N01; do not silently extract one Curve, clamp profiles or close full commercial scope on four-object acceptance. A candidate must pass its selected actual view admission; a valid native edit with a view refusal retains raw draft and accepted document/frame. No source-only pretend presentation.

Canonical body/asset refs, original source Model/Curve refs and derived display refs are distinct. Rebuild all canonical references from complete candidate source through createCadDocument or the actual equivalent public facade; retain document/asset identity, unrelated assets and friendly names. Original authored geometry is authority; sampling/Float32 buffers are derived. Actual feature/recipe intent is not replaced by coefficient edits where it remains the document authority.

## Reusable module and refined task UI

- Add separate Curve pole index selection/raw XYZ/weight staging and apply path. Keep Surface U/V public APIs/callbacks/history intact. Freeze exact public method/type/error/copy and reentrancy contract before code.
- Named Curve and Point selector with relevant XYZ(mm)/Weight fields, concise Apply/Discard and source/draft status. Existing tree selection/draft guard resolves real conflicts; typing, Tab or IME composition does not apply.
- Focus Curve is an explicit view action, with Return to document view and honest sampled-view limits. Do not silently discard another visible body's display, serialize buffers as authority or imply native picking/dragging. Preserve actual canonical display choices separately from temporary focus.
- Complete native result, original refs, supported profile and technical failures belong in Help/Details. Consequential view/profile refusal remains actionable at the operation. No API/version/SHA/algorithm paragraphs in ordinary properties.
- Stale/foreign/wrong-kind/binding/native/view refusals retain source/drafts/history/selection/frame. Freeze no-op behavior explicitly; do not invent a changed geometry or accepted history from an unchanged source.
- Undo/Redo and Save/fresh Open/re-edit use the same complete canonical authority and fresh reference rules. Preserve #1165 accepted recovery copies/unsaved provenance, #1140 replacement guard, #1133 friendly names, #1093 whole-source Surface edits and geometry analysis. Focus is derived view state, not a new native file format.

## Ownership and actual prototype flow

Own packages/barocss-cad-editor and apps/cad-editor only. Existing CAD/GPU/Viewer dependencies are already declared. No CAD kernel, GPU/Viewer producer, source grammar, root/lock/shared or paused old-example change. A missing public provider seam must be a separate scoped owned Issue, not a cast or duplicated mathematics.

Before code freeze exact clean adopted parent, owned files, original Source0 admission/view profiles, canonical-to-focus receipt mapping, source/ref/history/recovery semantics and ONE real flow. Use two bounded disjoint helpers at most; primary owns combined evidence.

```sh
pnpm --filter @barocss/cad-editor build:library
pnpm --filter @barocss/cad-editor-app build
```

One actual source/public-compiled/browser/file flow: original mixed file with quartic/quintic Curve plus unedited siblings; explicit Curve selection/focus; real XYZ/weight drafts and Apply; whole source bytes outside native patches/knots/count/IDs/siblings/-0 retained; no-op/stale/native binding and true view rejection; Undo/Redo; genuine Save/fresh pickerOpen/re-edit; return to existing document/Surface workflow and recovery behavior. Observe ordinary/invalid/Help/focus at the supported1000x700 workspace within this same flow. Include a real unsupported larger-focus file to verify refusal/retention and its tracked remaining support; do not relabel refusal as broad adoption.

Freeze exact commands/camera/oracles/public maps and supported inputs when selected. Preserve first failures, immutable native head and actual limits. Exact Integration adoption and later current screen/file/recovery checks remain separate; broader numerical/device/release/full commercial validation is deferred. No broad suites/readers/gallery/packed parity/Review/product push/PR/npm/deploy or additional Work/model/schedule.


## Tracked candidate — #1173

[#1173](https://github.com/barocss/barocss/issues/1173) was created after5fb1502/published2cc49a3 preparation and fresh all-state duplicate checks. Assignee easylogic; existing CAD Editor owns the bridge and selects its own ready order. The native writer and selected focus APIs exist; exact canonical-to-focus lifetime/admission/ref/history contract still needs the author freeze. No new Curve UI or larger profile acceptance is claimed from Issue creation. Remaining full native16object/262144focus and simultaneous display stay tracked in this child/CE-N01 rather than being silently discarded.
