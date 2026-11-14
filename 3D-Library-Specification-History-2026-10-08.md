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

# 3D Library Specification

## Accepted Motion662 clip codec checkpoint

Reconciled candidateea3a1c60 was applied once (originalc374not duplicated), task578d9d5d1105dbf4215062211d94b0ba7d37ecb3 integratedfbbebda81f7632440aa9af1920876d8080ad8241. Four actual task/merge build and real1111byteproducer→separatecompiledcoldreader exits0; shortcurrentfilebrowserOpen known2spose/wrongcontext retention/onecanvas/console0. Original fullSave/download/target/PlayPause proof preserved, notreplayed asabroadcampaign. Frame/units/IDs/−0/qsign retained. Native668 timeline parent nowready;668ownintegration stillpending. This supersedes pending662status below; no npm/professionalclaim.

## Actual Canvas2D664 integration

Task006e58961f5d752410490e7bcb8e9237bb780ad2 integrated0f59fb8d54de730035b778f57910cfad0979a1be afterViewer665. Four affected task/merge build/compiledJSON probe exits0; current isolated browser drag35/45→65/65,125%zoom, actualSaveBlob bytehash845b51631b7dbefd9c4f89bc8116879af78f950b657c251d843eb84889f0f7f0 and supportedIABOpen/restoredselection/onecanvas/console0. Original DPR2/pixel/hit/clip/invalid/contextloss/dispose proof preserved, notclaimedreplayed. [Completion](https://github.com/barocss/barocss/issues/664#issuecomment-6052199596). Usable http://127.0.0.1:52170/examples/canvas2d-scene/ . No OSdownload/Pixi/hardware/Figma/npm/professional parity claim. Scenev1Curve strokes remain active669. This supersedes pending664status below.

## Actual Viewer665 integration checkpoint

GPU backend20cf8c2309c4dc0023ea02aac924510ade5768a5 preserves original1..4 packets inonecontext/depth. WholeViewer facade task6deb7875838eef8d36d27e81276b3be08c5e23e2 integrated2e8fd726424b5d5cd5a39ba1859cb6d5d1858769, four affected task/merge build/native-probe exits0 plus shortactualcurrentbrowser52166/52167. Original fullpixel/invalid-retention/disposal/native-source proof preserved, notclaimedreplayed. [Completion](https://github.com/barocss/barocss/issues/665#issuecomment-6052096324). This supersedes pending665status below; no npm/professionalclaim.

## Evidence and scope

This is the current evidence-based library specification under [660](https://github.com/barocss/barocss/issues/660). Every capability is tied to actual native/task/merge proof; a roadmap entry is not an implemented contract. Full professional validation is incomplete and the overall Goal stays active.

| Module | Actual public product contract | Actual stage |
|---|---|---|
| @barocss/gpu | Own rendering language/compiler, SDF/indexed display mesh, camera/resource APIs; compiled ESM and declarations | Public-config/prototype-integrated657 |
| @barocss/cad | Own compileCadModel/evaluation/construction/topology family APIs; source0/1/2 as explicitly supported by compiler, per-operation limits | Public-config/prototype-integrated657; generalCAD open503 |
| @barocss/cad-interop | PreviewPacket/face-mesh display buffer and GLB conversion; native source0 neutral/Three Loader through optional target entry | Public-config657/native Three658 prototype-integrated |
| @barocss/motion | createMotionClip/sampleMotionClip/createMotionPlayer, own v0 TRS interpolation/caller-time playback | Prototype-integrated65991570332; actual compiled API/build/browser proof |
| Babylon native Loader | Optional ./babylon target, own native source reader feeding real Babylon objects | Native663 implemented/reported with actual CPU/browser proof; GPU integration pending |
| Motion clip asset codec | serializeMotionClipFile/parseMotionClipFile v0 envelope and original scalar/ID preservation | Native child662 reported complete; GPU adoption pending |
| Adaptive Curve samples | Original Curve domain/XYZ/lineage plus bounded chord estimates/observations | Native661 Git/parent/owned-delta/receipt precheck passed; integration pending |
| Canvas2D | Own retained logical-pixel/Ydown scene/draw/hit/lifecycle | Assigned664 to newExecute Canvas2D, prototype pending |
| Viewer | OwnGPU/Loader model+camera+selection+resource SDK | Assigned665 to newExecute Viewer, backend proposal/prototype pending |

### Public package and publication boundaries

657 actual integrated939d50242fefa9d83d2863c214a285c19f743ea0 sets GPU/CAD/interop private:false, publishConfig.access:public and normal dist/index.js/index.d.ts entries. GPU version0.0.0; CAD/interop0.0.0-experimental. Native Motion 659 uses0.0.0-experimental/public configuration as well. Eight actual task/merge affected builds/compiled-import flows passed under657; source-development entries remain explicit. No npm publication occurred. SDK target support and native CAD completeness are not inferred from package flags.

## Format-specific coordinates and units

| Input/output family | Declared convention | Actual conversion responsibility |
|---|---|---|
| source0 Surface PreviewPacket v0 | mm, right-handed-Y-up; actual original authored XYZ retained | Native API applies no axis rotation; host must author/interpret that convention |
| Native .barocad Loader 658 source0 | Y-up-intended @model text; original model/source retained | mm→unitsPerMillimeter once; source 1/2/scene graphs unsupported |
| Native-face-mesh v0 | part-xyz/mm, qualified native context/face metadata | Existing display bridge uses(x,z,-y) once into right-handed Y-up; native data unchanged |
| Motion clip v0 | part XYZ translation/mm, seconds, positive scale, unitXYZW quaternion | Renderer-neutral; caller explicitly maps its target frame and units once |
| Motion asset v0 envelope (662) | barocss-motion/mm/part-xyz with clipv0 | Codec preserves original values; no frame/axis/clock conversion |

A universal CAD up axis is not inferred. Surface packet source0 and part face-mesh are different contracts. Z-up source authoring needs an explicit host conversion; do not apply the face-mesh rotation to the existing source0 Surface packet or silently relabel old metadata. NativeUV is dimensionless original parameter data, not automatically normalized texture UV.

## Native versus display identity/data

CAD native Model/source/control coefficients/knots/weights/domains/native geometry/topology and contextual references remain authoritative. Display triangles, Float32 buffers, GLB and animation poses are owned derived state. Native face/loop/Curve/use/pcurve/vertex identity is distinct from mesh triangle indices, display diagonals, labels and session inspection IDs. Renderer selection may need actual native query confirmation; triangle visibility alone does not certify topology.

Motion targets use exact(contextId,targetId) rather than labels/property-path evaluation. Sampled poses do not mutate CAD source/features/history or renderer objects in the neutral core. Source-preservation and display frame/scale evidence are reported separately.

## Standalone loader and Motion bounds

Native Loader 658 supports sourceVersion 0 with1..4 native Surface displays, grid2..17 per axis. Valid native Curves are preserved as unrenderedCurveIds. Neutral parse is separate from Three optional ./three adapter; GLB writer is a different display conversion path. Native source 1/2 feature/document graphs, holeface DTOs, assemblies and Babylon/Pixi native loads are not completed by658. Three parse/localURL against actual compiledCAD passed before/after integration89d043fd9f16f230823ec82829541428189ab256, four exits0. See [Loader manual](Loader-Manual).

Motion 659 v0 bounds64targets/192tracks/256keys per track/4096total keys/3600s; translation±10000mm, positive scale.001..100, unit norm within1e-9. STEP/LINEAR translation/scale and STEP/shortest-path SLERP rotation; authored endpoints retained, generated interior normalization explicit. Deterministic player starts paused; inclusive seek, clamp endpoint pauses, repeat positive advance wraps, idempotent disposal. No hidden clock/scene mutation/mixing/physics. See [Motion manual](Motion-Manual).

## Resource/error/compatibility evidence

Every public operation declares admission before allocation, ownership, rollback/refusal and lifecycle. Target adapters must dispose only created resources and preserve caller-owned Scene/Engine/objects. Invalid native/display/file/context/target input preserves the prior accepted state where its operation contract allows. Report actual implementation failures even when corrected; first Node 18 Motion build failure was toolchain-beforecompilation and the same flow passed withNode 22.

Support is demonstrated only by actual target runs. Existing Three658 is proven; Babylon 663 CPU observations and later browser/task/integration are separate pending stages. GPU direct Motion adapter, other renderers, generic CAD exchange and broad precision/performance are not proven by a reference demo.

### Exact checkpoint links

- [657 public configuration completion](https://github.com/barocss/barocss/issues/657#issuecomment-6050789853): integrated939d5024, eight actual build/import exits0.
- [658 native Three completion](https://github.com/barocss/barocss/issues/658#issuecomment-6051025313): integrated89d043fd, four actual build/native-file/HTTP exits0.
- [659 nativeMotion completion](https://github.com/barocss/barocss/issues/659#issuecomment-6050954357): originaldb0b803a, standalone API/build/browser, integration pending.
- [662 clip-file completion](https://github.com/barocss/barocss/issues/662#issuecomment-6051196820): nativechildc3742ece, cold file/real browser producer-consumer, integration pending.
- [661 adaptive Curve](https://github.com/barocss/barocss/issues/661), [663 native Babylon](https://github.com/barocss/barocss/issues/663): active.
- 660 policy-only merge16dd7c635025f3e3c8c6ccd154fa13987417f5fc preserves history and records the activated library-family Goal; it does not complete the family.

Broader suites/readers/packed/archive/parity/full guards/check/gallery/workspace/Review/numericalperformance are deferred. Preserve older full evidence under its original SHA; no unrun test or commercial/solid/globalprecision claim. [Product vision](3D-Library-Product-Vision).

---

## Concurrent Viewer and Loader contributions before reconciliation

The following published version is preserved verbatim as an additional snapshot. Its current contracts are reused in the main contract links.

## Current Viewer specification — 2026-10-08

The [Viewer v0 contract](Viewer-v0-Contract) records the actual public API, native/display distinction, Motion and measurement semantics, bounds, failure rollback and evidence ledger. Viewer #665/#670/#683/#689/#695 are locally integrated. #700 is the next owned measurement API change; #688 awaits GPU #679. Older Viewer assignment/pending entries below are historical and superseded. Local integration is not full validation or npm publication.

---
# Current Loader contract — 2026-10-08

The normative Loader profile is [LDR-01..07 in the Loader Manual](Loader-Manual). Native source0, Three, Babylon, bounded URL/cancellation, opt-in Curve display, qualified Curve hits and mixed display GLB have recorded prototype Integration receipts. [#682](https://github.com/barocss/barocss/issues/682) and [#685](https://github.com/barocss/barocss/issues/685) are integrated at `981c8eccf6be74b6ea7a2312dd19ba22104a80d0` and `968905d423131b97a5b58ac80245d646c9c14116`. [#690 Pixi3D](https://github.com/barocss/barocss/issues/690#issuecomment-6055651157) is native implemented with actual PixiJS 7/Pixi3D 2.5 browser proof and awaits Integration. [#693 qualified model set](https://github.com/barocss/barocss/issues/693) remains an open candidate. GLB display conversion and native CAD loading are separate APIs; neither implies generic CAD exchange or npm publication. [#711](https://github.com/barocss/barocss/issues/711) tracks this reconciliation under [#699](https://github.com/barocss/barocss/issues/699).

## Historical library checkpoints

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

# 3D Library Specification

## Accepted Motion662 clip codec checkpoint

Reconciled candidateea3a1c60 was applied once (originalc374not duplicated), task578d9d5d1105dbf4215062211d94b0ba7d37ecb3 integratedfbbebda81f7632440aa9af1920876d8080ad8241. Four actual task/merge build and real1111byteproducer→separatecompiledcoldreader exits0; shortcurrentfilebrowserOpen known2spose/wrongcontext retention/onecanvas/console0. Original fullSave/download/target/PlayPause proof preserved, notreplayed asabroadcampaign. Frame/units/IDs/−0/qsign retained. Native668 timeline parent nowready;668ownintegration stillpending. This supersedes pending662status below; no npm/professionalclaim.

## Actual Canvas2D664 integration

Task006e58961f5d752410490e7bcb8e9237bb780ad2 integrated0f59fb8d54de730035b778f57910cfad0979a1be afterViewer665. Four affected task/merge build/compiledJSON probe exits0; current isolated browser drag35/45→65/65,125%zoom, actualSaveBlob bytehash845b51631b7dbefd9c4f89bc8116879af78f950b657c251d843eb84889f0f7f0 and supportedIABOpen/restoredselection/onecanvas/console0. Original DPR2/pixel/hit/clip/invalid/contextloss/dispose proof preserved, notclaimedreplayed. [Completion](https://github.com/barocss/barocss/issues/664#issuecomment-6052199596). Usable http://127.0.0.1:52170/examples/canvas2d-scene/ . No OSdownload/Pixi/hardware/Figma/npm/professional parity claim. Scenev1Curve strokes remain active669. This supersedes pending664status below.

## Actual Viewer665 integration checkpoint

GPU backend20cf8c2309c4dc0023ea02aac924510ade5768a5 preserves original1..4 packets inonecontext/depth. WholeViewer facade task6deb7875838eef8d36d27e81276b3be08c5e23e2 integrated2e8fd726424b5d5cd5a39ba1859cb6d5d1858769, four affected task/merge build/native-probe exits0 plus shortactualcurrentbrowser52166/52167. Original fullpixel/invalid-retention/disposal/native-source proof preserved, notclaimedreplayed. [Completion](https://github.com/barocss/barocss/issues/665#issuecomment-6052096324). This supersedes pending665status below; no npm/professionalclaim.

## Evidence and scope

This is the current evidence-based library specification under [660](https://github.com/barocss/barocss/issues/660). Every capability is tied to actual native/task/merge proof; a roadmap entry is not an implemented contract. Full professional validation is incomplete and the overall Goal stays active.

| Module | Actual public product contract | Actual stage |
|---|---|---|
| @barocss/gpu | Own rendering language/compiler, SDF/indexed display mesh, camera/resource APIs; compiled ESM and declarations | Public-config/prototype-integrated657 |
| @barocss/cad | Own compileCadModel/evaluation/construction/topology family APIs; source0/1/2 as explicitly supported by compiler, per-operation limits | Public-config/prototype-integrated657; generalCAD open503 |
| @barocss/cad-interop | PreviewPacket/face-mesh display buffer and GLB conversion; native source0 neutral/Three Loader through optional target entry | Public-config657/native Three658 prototype-integrated |
| @barocss/motion | createMotionClip/sampleMotionClip/createMotionPlayer, own v0 TRS interpolation/caller-time playback | Prototype-integrated65991570332; actual compiled API/build/browser proof |
| Babylon native Loader | Optional ./babylon target, own native source reader feeding real Babylon objects | Native663 implemented/reported with actual CPU/browser proof; GPU integration pending |
| Motion clip asset codec | serializeMotionClipFile/parseMotionClipFile v0 envelope and original scalar/ID preservation | Native child662 reported complete; GPU adoption pending |
| Adaptive Curve samples | Original Curve domain/XYZ/lineage plus bounded chord estimates/observations | Native661 Git/parent/owned-delta/receipt precheck passed; integration pending |
| Canvas2D | Own retained logical-pixel/Ydown scene/draw/hit/lifecycle | Assigned664 to newExecute Canvas2D, prototype pending |
| Viewer | OwnGPU/Loader model+camera+selection+resource SDK | Assigned665 to newExecute Viewer, backend proposal/prototype pending |

### Public package and publication boundaries

657 actual integrated939d50242fefa9d83d2863c214a285c19f743ea0 sets GPU/CAD/interop private:false, publishConfig.access:public and normal dist/index.js/index.d.ts entries. GPU version0.0.0; CAD/interop0.0.0-experimental. Native Motion 659 uses0.0.0-experimental/public configuration as well. Eight actual task/merge affected builds/compiled-import flows passed under657; source-development entries remain explicit. No npm publication occurred. SDK target support and native CAD completeness are not inferred from package flags.

## Format-specific coordinates and units

| Input/output family | Declared convention | Actual conversion responsibility |
|---|---|---|
| source0 Surface PreviewPacket v0 | mm, right-handed-Y-up; actual original authored XYZ retained | Native API applies no axis rotation; host must author/interpret that convention |
| Native .barocad Loader 658 source0 | Y-up-intended @model text; original model/source retained | mm→unitsPerMillimeter once; source 1/2/scene graphs unsupported |
| Native-face-mesh v0 | part-xyz/mm, qualified native context/face metadata | Existing display bridge uses(x,z,-y) once into right-handed Y-up; native data unchanged |
| Motion clip v0 | part XYZ translation/mm, seconds, positive scale, unitXYZW quaternion | Renderer-neutral; caller explicitly maps its target frame and units once |
| Motion asset v0 envelope (662) | barocss-motion/mm/part-xyz with clipv0 | Codec preserves original values; no frame/axis/clock conversion |

A universal CAD up axis is not inferred. Surface packet source0 and part face-mesh are different contracts. Z-up source authoring needs an explicit host conversion; do not apply the face-mesh rotation to the existing source0 Surface packet or silently relabel old metadata. NativeUV is dimensionless original parameter data, not automatically normalized texture UV.

## Native versus display identity/data

CAD native Model/source/control coefficients/knots/weights/domains/native geometry/topology and contextual references remain authoritative. Display triangles, Float32 buffers, GLB and animation poses are owned derived state. Native face/loop/Curve/use/pcurve/vertex identity is distinct from mesh triangle indices, display diagonals, labels and session inspection IDs. Renderer selection may need actual native query confirmation; triangle visibility alone does not certify topology.

Motion targets use exact(contextId,targetId) rather than labels/property-path evaluation. Sampled poses do not mutate CAD source/features/history or renderer objects in the neutral core. Source-preservation and display frame/scale evidence are reported separately.

## Standalone loader and Motion bounds

Native Loader 658 supports sourceVersion 0 with1..4 native Surface displays, grid2..17 per axis. Valid native Curves are preserved as unrenderedCurveIds. Neutral parse is separate from Three optional ./three adapter; GLB writer is a different display conversion path. Native source 1/2 feature/document graphs, holeface DTOs, assemblies and Babylon/Pixi native loads are not completed by658. Three parse/localURL against actual compiledCAD passed before/after integration89d043fd9f16f230823ec82829541428189ab256, four exits0. See [Loader manual](Loader-Manual).

Motion 659 v0 bounds64targets/192tracks/256keys per track/4096total keys/3600s; translation±10000mm, positive scale.001..100, unit norm within1e-9. STEP/LINEAR translation/scale and STEP/shortest-path SLERP rotation; authored endpoints retained, generated interior normalization explicit. Deterministic player starts paused; inclusive seek, clamp endpoint pauses, repeat positive advance wraps, idempotent disposal. No hidden clock/scene mutation/mixing/physics. See [Motion manual](Motion-Manual).

## Resource/error/compatibility evidence

Every public operation declares admission before allocation, ownership, rollback/refusal and lifecycle. Target adapters must dispose only created resources and preserve caller-owned Scene/Engine/objects. Invalid native/display/file/context/target input preserves the prior accepted state where its operation contract allows. Report actual implementation failures even when corrected; first Node 18 Motion build failure was toolchain-beforecompilation and the same flow passed withNode 22.

Support is demonstrated only by actual target runs. Existing Three658 is proven; Babylon 663 CPU observations and later browser/task/integration are separate pending stages. GPU direct Motion adapter, other renderers, generic CAD exchange and broad precision/performance are not proven by a reference demo.

### Exact checkpoint links

- [657 public configuration completion](https://github.com/barocss/barocss/issues/657#issuecomment-6050789853): integrated939d5024, eight actual build/import exits0.
- [658 native Three completion](https://github.com/barocss/barocss/issues/658#issuecomment-6051025313): integrated89d043fd, four actual build/native-file/HTTP exits0.
- [659 nativeMotion completion](https://github.com/barocss/barocss/issues/659#issuecomment-6050954357): originaldb0b803a, standalone API/build/browser, integration pending.
- [662 clip-file completion](https://github.com/barocss/barocss/issues/662#issuecomment-6051196820): nativechildc3742ece, cold file/real browser producer-consumer, integration pending.
- [661 adaptive Curve](https://github.com/barocss/barocss/issues/661), [663 native Babylon](https://github.com/barocss/barocss/issues/663): active.
- 660 policy-only merge16dd7c635025f3e3c8c6ccd154fa13987417f5fc preserves history and records the activated library-family Goal; it does not complete the family.

Broader suites/readers/packed/archive/parity/full guards/check/gallery/workspace/Review/numericalperformance are deferred. Preserve older full evidence under its original SHA; no unrun test or commercial/solid/globalprecision claim. [Product vision](3D-Library-Product-Vision).

---

## Final concurrent module update retained

Published source: `33cb5ce8b1de33cb3c33a5a1d95969fbf3841f6a`. Original content follows unchanged.

## Current Viewer specification — 2026-10-08

The [Viewer v0 contract](Viewer-v0-Contract) records the actual public API, native/display distinction, Motion and measurement semantics, bounds, failure rollback and evidence ledger. Viewer #665/#670/#683/#689/#695/#700 are locally integrated. #719 is the next independent Motion transition consumer candidate; #688 awaits GPU #679. Older Viewer assignment/pending entries below are historical and superseded. Local integration is not full validation or npm publication.

---
# Current Loader contract — 2026-10-08

The normative Loader profile is [LDR-01..07 in the Loader Manual](Loader-Manual). Native source0, Three, Babylon, bounded URL/cancellation, opt-in Curve display, qualified Curve hits and mixed display GLB have recorded prototype Integration receipts. [#682](https://github.com/barocss/barocss/issues/682) and [#685](https://github.com/barocss/barocss/issues/685) are integrated at `981c8eccf6be74b6ea7a2312dd19ba22104a80d0` and `968905d423131b97a5b58ac80245d646c9c14116`. [#690 Pixi3D](https://github.com/barocss/barocss/issues/690#issuecomment-6055651157) has actual PixiJS 7/Pixi3D 2.5 browser proof; [#693 qualified model set](https://github.com/barocss/barocss/issues/693#issuecomment-6055765121) has actual two-source HTTP/browser proof. Both are native implemented and await Integration. GLB display conversion and native CAD loading are separate APIs; neither implies generic CAD exchange or npm publication. [#711](https://github.com/barocss/barocss/issues/711) tracks this reconciliation under [#699](https://github.com/barocss/barocss/issues/699).

## Historical library checkpoints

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

# 3D Library Specification

## Accepted Motion662 clip codec checkpoint

Reconciled candidateea3a1c60 was applied once (originalc374not duplicated), task578d9d5d1105dbf4215062211d94b0ba7d37ecb3 integratedfbbebda81f7632440aa9af1920876d8080ad8241. Four actual task/merge build and real1111byteproducer→separatecompiledcoldreader exits0; shortcurrentfilebrowserOpen known2spose/wrongcontext retention/onecanvas/console0. Original fullSave/download/target/PlayPause proof preserved, notreplayed asabroadcampaign. Frame/units/IDs/−0/qsign retained. Native668 timeline parent nowready;668ownintegration stillpending. This supersedes pending662status below; no npm/professionalclaim.

## Actual Canvas2D664 integration

Task006e58961f5d752410490e7bcb8e9237bb780ad2 integrated0f59fb8d54de730035b778f57910cfad0979a1be afterViewer665. Four affected task/merge build/compiledJSON probe exits0; current isolated browser drag35/45→65/65,125%zoom, actualSaveBlob bytehash845b51631b7dbefd9c4f89bc8116879af78f950b657c251d843eb84889f0f7f0 and supportedIABOpen/restoredselection/onecanvas/console0. Original DPR2/pixel/hit/clip/invalid/contextloss/dispose proof preserved, notclaimedreplayed. [Completion](https://github.com/barocss/barocss/issues/664#issuecomment-6052199596). Usable http://127.0.0.1:52170/examples/canvas2d-scene/ . No OSdownload/Pixi/hardware/Figma/npm/professional parity claim. Scenev1Curve strokes remain active669. This supersedes pending664status below.

## Actual Viewer665 integration checkpoint

GPU backend20cf8c2309c4dc0023ea02aac924510ade5768a5 preserves original1..4 packets inonecontext/depth. WholeViewer facade task6deb7875838eef8d36d27e81276b3be08c5e23e2 integrated2e8fd726424b5d5cd5a39ba1859cb6d5d1858769, four affected task/merge build/native-probe exits0 plus shortactualcurrentbrowser52166/52167. Original fullpixel/invalid-retention/disposal/native-source proof preserved, notclaimedreplayed. [Completion](https://github.com/barocss/barocss/issues/665#issuecomment-6052096324). This supersedes pending665status below; no npm/professionalclaim.

## Evidence and scope

This is the current evidence-based library specification under [660](https://github.com/barocss/barocss/issues/660). Every capability is tied to actual native/task/merge proof; a roadmap entry is not an implemented contract. Full professional validation is incomplete and the overall Goal stays active.

| Module | Actual public product contract | Actual stage |
|---|---|---|
| @barocss/gpu | Own rendering language/compiler, SDF/indexed display mesh, camera/resource APIs; compiled ESM and declarations | Public-config/prototype-integrated657 |
| @barocss/cad | Own compileCadModel/evaluation/construction/topology family APIs; source0/1/2 as explicitly supported by compiler, per-operation limits | Public-config/prototype-integrated657; generalCAD open503 |
| @barocss/cad-interop | PreviewPacket/face-mesh display buffer and GLB conversion; native source0 neutral/Three Loader through optional target entry | Public-config657/native Three658 prototype-integrated |
| @barocss/motion | createMotionClip/sampleMotionClip/createMotionPlayer, own v0 TRS interpolation/caller-time playback | Prototype-integrated65991570332; actual compiled API/build/browser proof |
| Babylon native Loader | Optional ./babylon target, own native source reader feeding real Babylon objects | Native663 implemented/reported with actual CPU/browser proof; GPU integration pending |
| Motion clip asset codec | serializeMotionClipFile/parseMotionClipFile v0 envelope and original scalar/ID preservation | Native child662 reported complete; GPU adoption pending |
| Adaptive Curve samples | Original Curve domain/XYZ/lineage plus bounded chord estimates/observations | Native661 Git/parent/owned-delta/receipt precheck passed; integration pending |
| Canvas2D | Own retained logical-pixel/Ydown scene/draw/hit/lifecycle | Assigned664 to newExecute Canvas2D, prototype pending |
| Viewer | OwnGPU/Loader model+camera+selection+resource SDK | Assigned665 to newExecute Viewer, backend proposal/prototype pending |

### Public package and publication boundaries

657 actual integrated939d50242fefa9d83d2863c214a285c19f743ea0 sets GPU/CAD/interop private:false, publishConfig.access:public and normal dist/index.js/index.d.ts entries. GPU version0.0.0; CAD/interop0.0.0-experimental. Native Motion 659 uses0.0.0-experimental/public configuration as well. Eight actual task/merge affected builds/compiled-import flows passed under657; source-development entries remain explicit. No npm publication occurred. SDK target support and native CAD completeness are not inferred from package flags.

## Format-specific coordinates and units

| Input/output family | Declared convention | Actual conversion responsibility |
|---|---|---|
| source0 Surface PreviewPacket v0 | mm, right-handed-Y-up; actual original authored XYZ retained | Native API applies no axis rotation; host must author/interpret that convention |
| Native .barocad Loader 658 source0 | Y-up-intended @model text; original model/source retained | mm→unitsPerMillimeter once; source 1/2/scene graphs unsupported |
| Native-face-mesh v0 | part-xyz/mm, qualified native context/face metadata | Existing display bridge uses(x,z,-y) once into right-handed Y-up; native data unchanged |
| Motion clip v0 | part XYZ translation/mm, seconds, positive scale, unitXYZW quaternion | Renderer-neutral; caller explicitly maps its target frame and units once |
| Motion asset v0 envelope (662) | barocss-motion/mm/part-xyz with clipv0 | Codec preserves original values; no frame/axis/clock conversion |

A universal CAD up axis is not inferred. Surface packet source0 and part face-mesh are different contracts. Z-up source authoring needs an explicit host conversion; do not apply the face-mesh rotation to the existing source0 Surface packet or silently relabel old metadata. NativeUV is dimensionless original parameter data, not automatically normalized texture UV.

## Native versus display identity/data

CAD native Model/source/control coefficients/knots/weights/domains/native geometry/topology and contextual references remain authoritative. Display triangles, Float32 buffers, GLB and animation poses are owned derived state. Native face/loop/Curve/use/pcurve/vertex identity is distinct from mesh triangle indices, display diagonals, labels and session inspection IDs. Renderer selection may need actual native query confirmation; triangle visibility alone does not certify topology.

Motion targets use exact(contextId,targetId) rather than labels/property-path evaluation. Sampled poses do not mutate CAD source/features/history or renderer objects in the neutral core. Source-preservation and display frame/scale evidence are reported separately.

## Standalone loader and Motion bounds

Native Loader 658 supports sourceVersion 0 with1..4 native Surface displays, grid2..17 per axis. Valid native Curves are preserved as unrenderedCurveIds. Neutral parse is separate from Three optional ./three adapter; GLB writer is a different display conversion path. Native source 1/2 feature/document graphs, holeface DTOs, assemblies and Babylon/Pixi native loads are not completed by658. Three parse/localURL against actual compiledCAD passed before/after integration89d043fd9f16f230823ec82829541428189ab256, four exits0. See [Loader manual](Loader-Manual).

Motion 659 v0 bounds64targets/192tracks/256keys per track/4096total keys/3600s; translation±10000mm, positive scale.001..100, unit norm within1e-9. STEP/LINEAR translation/scale and STEP/shortest-path SLERP rotation; authored endpoints retained, generated interior normalization explicit. Deterministic player starts paused; inclusive seek, clamp endpoint pauses, repeat positive advance wraps, idempotent disposal. No hidden clock/scene mutation/mixing/physics. See [Motion manual](Motion-Manual).

## Resource/error/compatibility evidence

Every public operation declares admission before allocation, ownership, rollback/refusal and lifecycle. Target adapters must dispose only created resources and preserve caller-owned Scene/Engine/objects. Invalid native/display/file/context/target input preserves the prior accepted state where its operation contract allows. Report actual implementation failures even when corrected; first Node 18 Motion build failure was toolchain-beforecompilation and the same flow passed withNode 22.

Support is demonstrated only by actual target runs. Existing Three658 is proven; Babylon 663 CPU observations and later browser/task/integration are separate pending stages. GPU direct Motion adapter, other renderers, generic CAD exchange and broad precision/performance are not proven by a reference demo.

### Exact checkpoint links

- [657 public configuration completion](https://github.com/barocss/barocss/issues/657#issuecomment-6050789853): integrated939d5024, eight actual build/import exits0.
- [658 native Three completion](https://github.com/barocss/barocss/issues/658#issuecomment-6051025313): integrated89d043fd, four actual build/native-file/HTTP exits0.
- [659 nativeMotion completion](https://github.com/barocss/barocss/issues/659#issuecomment-6050954357): originaldb0b803a, standalone API/build/browser, integration pending.
- [662 clip-file completion](https://github.com/barocss/barocss/issues/662#issuecomment-6051196820): nativechildc3742ece, cold file/real browser producer-consumer, integration pending.
- [661 adaptive Curve](https://github.com/barocss/barocss/issues/661), [663 native Babylon](https://github.com/barocss/barocss/issues/663): active.
- 660 policy-only merge16dd7c635025f3e3c8c6ccd154fa13987417f5fc preserves history and records the activated library-family Goal; it does not complete the family.

Broader suites/readers/packed/archive/parity/full guards/check/gallery/workspace/Review/numericalperformance are deferred. Preserve older full evidence under its original SHA; no unrun test or commercial/solid/globalprecision claim. [Product vision](3D-Library-Product-Vision).
