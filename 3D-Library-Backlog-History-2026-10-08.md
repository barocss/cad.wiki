# Historical snapshot before specification revision 1

Source Wiki commit: `addb4ec48e5b9ebb27dd2b0caf861238fbc08783`.
The text below is retained verbatim. It records older contracts and observations;
current-facing contracts are linked from [the specification](3D-Library-Specification).
Old task order, ownership, support or completion statements are historical.

---

# Active role and prototype checkpoint

Operating transition #674 is complete. Canvas #669, Loader #671, Motion #673 and CAD #672 now have current local compiled/source integration receipts. GPU #670 remains an actual feature dependency for Viewer; Loader [#675](https://github.com/barocss/barocss/issues/675) adds renderer-neutral native URL loading with existing transport and no new dependencies. [Current evidence/stages](3D-Library-Progress) and [single-writer responsibilities](3D-Library-Integration-Proposal). Registry publication, all-consumer support and deeper quality validation remain separate/unclaimed.

# Current next contracts — 2026-10-08

- [CAD #672](https://github.com/barocss/barocss/issues/672): native rational Curve reversal, exact coefficient lineage and explicit generated parameter map; assigned.
- [Motion #673](https://github.com/barocss/barocss/issues/673): owned two-clip pose blend; assigned after integrated #668.
- [Canvas2D #669](https://github.com/barocss/barocss/issues/669): native v1 Q/C/Z stroke paths; serial adoption pending.
- [Viewer #670](https://github.com/barocss/barocss/issues/670): external Motion poses; actual GPU transform dependency remains.
- [Loader #666/#671](https://github.com/barocss/barocss/issues/671): native Curve displays and cancellation; sequential adoption pending after integrated #663.

[Integration-role #674](https://github.com/barocss/barocss/issues/674) is approved. The dedicated Work is active after verified release/activation; it is the only integration/shared writer. [Transition plan](3D-Library-Integration-Proposal). GPU owns isolated GPU feature implementation; Integration owns serial/shared adoption. [Current measured evidence and status](3D-Library-Progress) supersede older queue descriptions below. Planned Physics remains need-driven; no Physics Work has started. All tasks, adoptions and validation debt remain in Issues; Wiki supplements them.

---

# 3D Library Backlog

## Current next contracts after usable module prototypes

CAD667 rational Curve join (native dependency661); Loader666 opt-in Curve consumers (native dependencies661+663); Motion668 deterministic markers (after662); Canvas2D669 Scenev1adaptiveQ/Cstrokes (after664); Viewer670 external Motion bindings/displayTRS (665+659 andGPU-owned per-entry backend). Each is separately frozen/assigned, compatibility limits and actualrun gates initsIssue. Original6publicmoduleprototype integration is separate from these children and professional validation.

[Current cross-Execute progress and exact dependencies](3D-Library-Progress)

## Source of truth and workflow

[Goal660](https://github.com/barocss/barocss/issues/660) and [living specification](3D-Library-Specification) define the library product family. This page organizes work; every executable scope, bug, consumer adoption and validation debt belongs in linked GitHub Issues. Wiki never substitutes for an Issue. Owner requests continuously updated specs from actual commits/runs.

Status vocabulary: planned, frozen-ready, active-claimed, native-implemented, prototype-integrated, fully-validated, npm-published. Exact task/merge proof required; a child prototype does not finish commercial CAD or all library quality.

## Current prioritized execution

| Order | Issue/module | Owner and dependency | Observable checkpoint |
|---|---|---|---|
| Done | Original Motion659 | GPU integrated91570332, originaldb0b803a preserved | Four actual affected build/API exits0 plus isolated known-pose3D browser proof |
| 2 | Motion 662 clip assetcodec | ExecuteMotion; native c3742ece, integration after completed659 | Producer/coldreader/actual Save/Open3D at0/2/4s,1111bytefile, preservedIDs/−0 |
| 3 | CAD661 adaptive Curve samples | ExecuteCAD; native fcdac330 reported onpublic89d043fd, consumerintegrationpending | Originaldomains/points/finitechordestimates/qualityobservations/refusals/source&compiled API |
| 4 | Loader663 native Babylon | ExecuteLoader; native eb8fbd3e reported, SDK9.29.0;GPUlockintegrationpending | Realnative Model→BabylonMesh/VertexData/localURL/owneddispose; CPU and browserproofseparate |
| 5 | Canvas2D 664 | NewExecuteCanvas2D; ownpackage/demo, base16dd7c | Logicalpx/Ydown retained frame/rectline/clipping/layers/panzoom/hitdrag/SaveOpen |
| 6 | Viewer 665 | NewExecuteViewer; own GPUpubliccomposition proposal ownedbyGPU, existingnative658 | Real2 native Surfaces together/fitcamera/orbitpanzoom/qualifiedselection/lifecycle |

GPU owns allroot/shared/static/policy/lock/catalog deltas andserial integration. Each originalchild reconciled once; no duplicatedWork/merge/parent campaign. CADengine handoffs reach bothGPU+Loader at native completion andexactintegratedavailability. NewCanvas/Viewer ownerrequests are explicitexceptions to old no-new Work text; no newmodel/scheduler/Review/publication.

## Library-specific next directions

- **CAD**: generalgeometry/topology/trim/intersections/Boolean/detail/features/constraints/documentgraphs/NURBS/assemblies/drawings/robustexchange under503/535/537. Adaptive Curve sampling is a reusablefreeformAPI, notanother fixture-only endpoint.
- **Loader**: finishnative Three/Babylon contracts; actualCurve-display consumption after661, laterexplicitnative frame/document/other-target adapters. Existingunsupported source 1/2/feature/assembly/holefaceDTO remainunsupported.
- **Motion**: native 659+662 integration first; marker/event crossing, composition/blend/transitions, glTFtrack adapters andprofessional numerical/version/resource/performancephase planned662. Corealgorithms andtargetadapters separate.
- **Canvas2D**: firstretainedprimitivecanvas; thenconcretevector/text/images/advancedclip/filter/color/input-accessibility contracts. Design-doc/editor-core components/history/collaboration are separateplannedlayers, not Figma-parityclaims.
- **Viewer**: firstown GPU/native Loader composition; laterMotion, annotations/displaymeasurements/section/explodedviews/formats/scale. NativeCADquery authority separate fromapproximatevisibletrianglepicking.
- **Spatial/Interaction/Physics**: researchedcandidates659; validateactual consumer need andboundedcontract beforeopening moreWorks.

## Verification and release phase

Current gate implement→affected build→shortrealAPI/source/file/browser→continue. Keepfirst failures, unsupported input/resources/adoptionlimits andoriginalfullproof. Broadunit/numerical/readers/packed/archive/parity/check/full guards/gallery/workspace/performance/Review remainexplicitlydeferred, notpassed. Professionalvalidation requireslaterrepresentativeconsumers andmeasuredrequirements. No verify-local.py.

Publiccompiledpackages/modules andactual npmpublication aredifferent; actual registry/product push/PR/deploy/release stillrequiresseparateauthorization. Preserve user scenes/tabs/hosts, inheritedrender/kiosk andapprovedRelease0.12.2.

---

## Concurrent Viewer and Loader contributions before reconciliation

The following published version is preserved verbatim as an additional snapshot. Its current contracts are reused in the main contract links.

## Current Viewer backlog — 2026-10-08

[Viewer v0 contract and Issue map](Viewer-v0-Contract): five of six original Viewer feature Issues are closed and locally integrated (#665/#670/#683/#689/#695); #688 is planned and depends on GPU #679. [#697](https://github.com/barocss/barocss/issues/697) owns the spec checkpoint and [#700](https://github.com/barocss/barocss/issues/700) owns the next typed distance API. The older #670/GPU waiting row and fixed queue below are history, not the current Viewer status or execution order.

---
# Current Loader work — 2026-10-08

[LDR-01..07](Loader-Manual) is the current Loader contract. #663 Babylon, #666 Curve display, #671 cancellation, #675 neutral URL, #682 Curve hit and #685 mixed display GLB have recorded prototype Integration receipts; their older queue entries below are history. [#690 Pixi3D](https://github.com/barocss/barocss/issues/690#issuecomment-6055651157) is native implemented with pinned target browser proof; Integration remains pending. [#693 qualified model set](https://github.com/barocss/barocss/issues/693) is a separate open neutral composition candidate. [#711](https://github.com/barocss/barocss/issues/711) records this Wiki reconciliation; [#699](https://github.com/barocss/barocss/issues/699) owns the family-wide canonical specification. Target selection remains with the module owner.

## Historical execution snapshots

# Active role and prototype checkpoint

Operating transition #674 is complete. Canvas #669, Loader #671, Motion #673 and CAD #672 now have current local compiled/source integration receipts. GPU #670 remains an actual feature dependency for Viewer; Loader [#675](https://github.com/barocss/barocss/issues/675) adds renderer-neutral native URL loading with existing transport and no new dependencies. [Current evidence/stages](3D-Library-Progress) and [single-writer responsibilities](3D-Library-Integration-Proposal). Registry publication, all-consumer support and deeper quality validation remain separate/unclaimed.

# Current next contracts — 2026-10-08

- [CAD #672](https://github.com/barocss/barocss/issues/672): native rational Curve reversal, exact coefficient lineage and explicit generated parameter map; assigned.
- [Motion #673](https://github.com/barocss/barocss/issues/673): owned two-clip pose blend; assigned after integrated #668.
- [Canvas2D #669](https://github.com/barocss/barocss/issues/669): native v1 Q/C/Z stroke paths; serial adoption pending.
- [Viewer #670](https://github.com/barocss/barocss/issues/670): external Motion poses; actual GPU transform dependency remains.
- [Loader #666/#671](https://github.com/barocss/barocss/issues/671): native Curve displays and cancellation; sequential adoption pending after integrated #663.

[Integration-role #674](https://github.com/barocss/barocss/issues/674) is approved. The dedicated Work is active after verified release/activation; it is the only integration/shared writer. [Transition plan](3D-Library-Integration-Proposal). GPU owns isolated GPU feature implementation; Integration owns serial/shared adoption. [Current measured evidence and status](3D-Library-Progress) supersede older queue descriptions below. Planned Physics remains need-driven; no Physics Work has started. All tasks, adoptions and validation debt remain in Issues; Wiki supplements them.

---

# 3D Library Backlog

## Current next contracts after usable module prototypes

CAD667 rational Curve join (native dependency661); Loader666 opt-in Curve consumers (native dependencies661+663); Motion668 deterministic markers (after662); Canvas2D669 Scenev1adaptiveQ/Cstrokes (after664); Viewer670 external Motion bindings/displayTRS (665+659 andGPU-owned per-entry backend). Each is separately frozen/assigned, compatibility limits and actualrun gates initsIssue. Original6publicmoduleprototype integration is separate from these children and professional validation.

[Current cross-Execute progress and exact dependencies](3D-Library-Progress)

## Source of truth and workflow

[Goal660](https://github.com/barocss/barocss/issues/660) and [living specification](3D-Library-Specification) define the library product family. This page organizes work; every executable scope, bug, consumer adoption and validation debt belongs in linked GitHub Issues. Wiki never substitutes for an Issue. Owner requests continuously updated specs from actual commits/runs.

Status vocabulary: planned, frozen-ready, active-claimed, native-implemented, prototype-integrated, fully-validated, npm-published. Exact task/merge proof required; a child prototype does not finish commercial CAD or all library quality.

## Current prioritized execution

| Order | Issue/module | Owner and dependency | Observable checkpoint |
|---|---|---|---|
| Done | Original Motion659 | GPU integrated91570332, originaldb0b803a preserved | Four actual affected build/API exits0 plus isolated known-pose3D browser proof |
| 2 | Motion 662 clip assetcodec | ExecuteMotion; native c3742ece, integration after completed659 | Producer/coldreader/actual Save/Open3D at0/2/4s,1111bytefile, preservedIDs/−0 |
| 3 | CAD661 adaptive Curve samples | ExecuteCAD; native fcdac330 reported onpublic89d043fd, consumerintegrationpending | Originaldomains/points/finitechordestimates/qualityobservations/refusals/source&compiled API |
| 4 | Loader663 native Babylon | ExecuteLoader; native eb8fbd3e reported, SDK9.29.0;GPUlockintegrationpending | Realnative Model→BabylonMesh/VertexData/localURL/owneddispose; CPU and browserproofseparate |
| 5 | Canvas2D 664 | NewExecuteCanvas2D; ownpackage/demo, base16dd7c | Logicalpx/Ydown retained frame/rectline/clipping/layers/panzoom/hitdrag/SaveOpen |
| 6 | Viewer 665 | NewExecuteViewer; own GPUpubliccomposition proposal ownedbyGPU, existingnative658 | Real2 native Surfaces together/fitcamera/orbitpanzoom/qualifiedselection/lifecycle |

GPU owns allroot/shared/static/policy/lock/catalog deltas andserial integration. Each originalchild reconciled once; no duplicatedWork/merge/parent campaign. CADengine handoffs reach bothGPU+Loader at native completion andexactintegratedavailability. NewCanvas/Viewer ownerrequests are explicitexceptions to old no-new Work text; no newmodel/scheduler/Review/publication.

## Library-specific next directions

- **CAD**: generalgeometry/topology/trim/intersections/Boolean/detail/features/constraints/documentgraphs/NURBS/assemblies/drawings/robustexchange under503/535/537. Adaptive Curve sampling is a reusablefreeformAPI, notanother fixture-only endpoint.
- **Loader**: finishnative Three/Babylon contracts; actualCurve-display consumption after661, laterexplicitnative frame/document/other-target adapters. Existingunsupported source 1/2/feature/assembly/holefaceDTO remainunsupported.
- **Motion**: native 659+662 integration first; marker/event crossing, composition/blend/transitions, glTFtrack adapters andprofessional numerical/version/resource/performancephase planned662. Corealgorithms andtargetadapters separate.
- **Canvas2D**: firstretainedprimitivecanvas; thenconcretevector/text/images/advancedclip/filter/color/input-accessibility contracts. Design-doc/editor-core components/history/collaboration are separateplannedlayers, not Figma-parityclaims.
- **Viewer**: firstown GPU/native Loader composition; laterMotion, annotations/displaymeasurements/section/explodedviews/formats/scale. NativeCADquery authority separate fromapproximatevisibletrianglepicking.
- **Spatial/Interaction/Physics**: researchedcandidates659; validateactual consumer need andboundedcontract beforeopening moreWorks.

## Verification and release phase

Current gate implement→affected build→shortrealAPI/source/file/browser→continue. Keepfirst failures, unsupported input/resources/adoptionlimits andoriginalfullproof. Broadunit/numerical/readers/packed/archive/parity/check/full guards/gallery/workspace/performance/Review remainexplicitlydeferred, notpassed. Professionalvalidation requireslaterrepresentativeconsumers andmeasuredrequirements. No verify-local.py.

Publiccompiledpackages/modules andactual npmpublication aredifferent; actual registry/product push/PR/deploy/release stillrequiresseparateauthorization. Preserve user scenes/tabs/hosts, inheritedrender/kiosk andapprovedRelease0.12.2.

---

## Final concurrent module update retained

Published source: `33cb5ce8b1de33cb3c33a5a1d95969fbf3841f6a`. Original content follows unchanged.

## Current Viewer backlog — 2026-10-08

[Viewer v0 contract and Issue map](Viewer-v0-Contract): #665/#670/#683/#689/#695/#700 are closed and locally integrated; #688 is planned and depends on GPU #679. [#697](https://github.com/barocss/barocss/issues/697) closed the spec checkpoint, and [#719](https://github.com/barocss/barocss/issues/719) is the next independent Motion transition consumer candidate. The older #670/GPU waiting row and fixed queue below are history, not the current Viewer status or execution order.

---
# Current Loader work — 2026-10-08

[LDR-01..07](Loader-Manual) is the current Loader contract. #663 Babylon, #666 Curve display, #671 cancellation, #675 neutral URL, #682 Curve hit and #685 mixed display GLB have recorded prototype Integration receipts; their older queue entries below are history. [#690 Pixi3D](https://github.com/barocss/barocss/issues/690#issuecomment-6055651157) and [#693 qualified model set](https://github.com/barocss/barocss/issues/693#issuecomment-6055765121) are separately native implemented with real target/source proof; both await Integration. [#711](https://github.com/barocss/barocss/issues/711) records this Wiki reconciliation; [#699](https://github.com/barocss/barocss/issues/699) owns the family-wide canonical specification. Target selection remains with the module owner.

## Historical execution snapshots

# Active role and prototype checkpoint

Operating transition #674 is complete. Canvas #669, Loader #671, Motion #673 and CAD #672 now have current local compiled/source integration receipts. GPU #670 remains an actual feature dependency for Viewer; Loader [#675](https://github.com/barocss/barocss/issues/675) adds renderer-neutral native URL loading with existing transport and no new dependencies. [Current evidence/stages](3D-Library-Progress) and [single-writer responsibilities](3D-Library-Integration-Proposal). Registry publication, all-consumer support and deeper quality validation remain separate/unclaimed.

# Current next contracts — 2026-10-08

- [CAD #672](https://github.com/barocss/barocss/issues/672): native rational Curve reversal, exact coefficient lineage and explicit generated parameter map; assigned.
- [Motion #673](https://github.com/barocss/barocss/issues/673): owned two-clip pose blend; assigned after integrated #668.
- [Canvas2D #669](https://github.com/barocss/barocss/issues/669): native v1 Q/C/Z stroke paths; serial adoption pending.
- [Viewer #670](https://github.com/barocss/barocss/issues/670): external Motion poses; actual GPU transform dependency remains.
- [Loader #666/#671](https://github.com/barocss/barocss/issues/671): native Curve displays and cancellation; sequential adoption pending after integrated #663.

[Integration-role #674](https://github.com/barocss/barocss/issues/674) is approved. The dedicated Work is active after verified release/activation; it is the only integration/shared writer. [Transition plan](3D-Library-Integration-Proposal). GPU owns isolated GPU feature implementation; Integration owns serial/shared adoption. [Current measured evidence and status](3D-Library-Progress) supersede older queue descriptions below. Planned Physics remains need-driven; no Physics Work has started. All tasks, adoptions and validation debt remain in Issues; Wiki supplements them.

---

# 3D Library Backlog

## Current next contracts after usable module prototypes

CAD667 rational Curve join (native dependency661); Loader666 opt-in Curve consumers (native dependencies661+663); Motion668 deterministic markers (after662); Canvas2D669 Scenev1adaptiveQ/Cstrokes (after664); Viewer670 external Motion bindings/displayTRS (665+659 andGPU-owned per-entry backend). Each is separately frozen/assigned, compatibility limits and actualrun gates initsIssue. Original6publicmoduleprototype integration is separate from these children and professional validation.

[Current cross-Execute progress and exact dependencies](3D-Library-Progress)

## Source of truth and workflow

[Goal660](https://github.com/barocss/barocss/issues/660) and [living specification](3D-Library-Specification) define the library product family. This page organizes work; every executable scope, bug, consumer adoption and validation debt belongs in linked GitHub Issues. Wiki never substitutes for an Issue. Owner requests continuously updated specs from actual commits/runs.

Status vocabulary: planned, frozen-ready, active-claimed, native-implemented, prototype-integrated, fully-validated, npm-published. Exact task/merge proof required; a child prototype does not finish commercial CAD or all library quality.

## Current prioritized execution

| Order | Issue/module | Owner and dependency | Observable checkpoint |
|---|---|---|---|
| Done | Original Motion659 | GPU integrated91570332, originaldb0b803a preserved | Four actual affected build/API exits0 plus isolated known-pose3D browser proof |
| 2 | Motion 662 clip assetcodec | ExecuteMotion; native c3742ece, integration after completed659 | Producer/coldreader/actual Save/Open3D at0/2/4s,1111bytefile, preservedIDs/−0 |
| 3 | CAD661 adaptive Curve samples | ExecuteCAD; native fcdac330 reported onpublic89d043fd, consumerintegrationpending | Originaldomains/points/finitechordestimates/qualityobservations/refusals/source&compiled API |
| 4 | Loader663 native Babylon | ExecuteLoader; native eb8fbd3e reported, SDK9.29.0;GPUlockintegrationpending | Realnative Model→BabylonMesh/VertexData/localURL/owneddispose; CPU and browserproofseparate |
| 5 | Canvas2D 664 | NewExecuteCanvas2D; ownpackage/demo, base16dd7c | Logicalpx/Ydown retained frame/rectline/clipping/layers/panzoom/hitdrag/SaveOpen |
| 6 | Viewer 665 | NewExecuteViewer; own GPUpubliccomposition proposal ownedbyGPU, existingnative658 | Real2 native Surfaces together/fitcamera/orbitpanzoom/qualifiedselection/lifecycle |

GPU owns allroot/shared/static/policy/lock/catalog deltas andserial integration. Each originalchild reconciled once; no duplicatedWork/merge/parent campaign. CADengine handoffs reach bothGPU+Loader at native completion andexactintegratedavailability. NewCanvas/Viewer ownerrequests are explicitexceptions to old no-new Work text; no newmodel/scheduler/Review/publication.

## Library-specific next directions

- **CAD**: generalgeometry/topology/trim/intersections/Boolean/detail/features/constraints/documentgraphs/NURBS/assemblies/drawings/robustexchange under503/535/537. Adaptive Curve sampling is a reusablefreeformAPI, notanother fixture-only endpoint.
- **Loader**: finishnative Three/Babylon contracts; actualCurve-display consumption after661, laterexplicitnative frame/document/other-target adapters. Existingunsupported source 1/2/feature/assembly/holefaceDTO remainunsupported.
- **Motion**: native 659+662 integration first; marker/event crossing, composition/blend/transitions, glTFtrack adapters andprofessional numerical/version/resource/performancephase planned662. Corealgorithms andtargetadapters separate.
- **Canvas2D**: firstretainedprimitivecanvas; thenconcretevector/text/images/advancedclip/filter/color/input-accessibility contracts. Design-doc/editor-core components/history/collaboration are separateplannedlayers, not Figma-parityclaims.
- **Viewer**: firstown GPU/native Loader composition; laterMotion, annotations/displaymeasurements/section/explodedviews/formats/scale. NativeCADquery authority separate fromapproximatevisibletrianglepicking.
- **Spatial/Interaction/Physics**: researchedcandidates659; validateactual consumer need andboundedcontract beforeopening moreWorks.

## Verification and release phase

Current gate implement→affected build→shortrealAPI/source/file/browser→continue. Keepfirst failures, unsupported input/resources/adoptionlimits andoriginalfullproof. Broadunit/numerical/readers/packed/archive/parity/check/full guards/gallery/workspace/performance/Review remainexplicitlydeferred, notpassed. Professionalvalidation requireslaterrepresentativeconsumers andmeasuredrequirements. No verify-local.py.

Publiccompiledpackages/modules andactual npmpublication aredifferent; actual registry/product push/PR/deploy/release stillrequiresseparateauthorization. Preserve user scenes/tabs/hosts, inheritedrender/kiosk andapprovedRelease0.12.2.
