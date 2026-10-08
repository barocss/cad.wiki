## Current Motion evidence — 2026-10-08

[Motion Manual](Motion-Manual) and [#701](https://github.com/barocss/barocss/issues/701) reconcile the public clip/file/marker/blend/timing/range/transition contracts. Core #659/#662/#668/#673/#677/#681/#687/#692 are locally integrated with their own exact receipts; transition #692 merge is `cbc9c61ab7aec8a21491b4f5b71f1bea9c7dfa65`. Native glTF TRS adapter [#718](https://github.com/barocss/barocss/issues/718#issuecomment-6055760660) is implemented at `27b0871bef7a69665f4a34876cc7b0b2cade3d69` on exact #692 native parent, with affected build and real file/headed rotation/refusal proof. Native [#721](https://github.com/barocss/barocss/issues/721#issuecomment-6055929457) adds the bounded GLB animation container at `7572948f8fabfa4c171c56c1ad1dcba9882ab885` on exact #718 parent, with actual build/file/headed proof. Both adapters await their own Integration/Viewer receipts. Viewer [#719](https://github.com/barocss/barocss/issues/719) is an active separate transition consumer; code preparation is not a clean native completion receipt.

Motion authors choose the next actual ready Issue. The older Motion candidate/pending paragraphs below are historical snapshots, not current status or a fixed order. Actual consumer support, full validation and npm publication remain separate. [Verbatim Motion history](Motion-Planning-History-2026-10-08).

---

## Current Viewer selection — 2026-10-08

[Viewer v0 contract and Issue map](Viewer-v0-Contract) supersede the older Viewer candidate row below. #665/#670/#683/#689/#695/#700 are locally integrated; #697 closed the current spec. #719 author example/browser proof passed and awaits Integration. #688 has a frozen DTO and remains open until the actual GPU #679 mixed primitive API is integrated. Viewer chooses the next ready Issue; this is not a fixed Planner order.

---
# Current Loader queue — 2026-10-08

[#690 Pixi3D adapter](https://github.com/barocss/barocss/issues/690#issuecomment-6055871836) and [#693 neutral qualified model set](https://github.com/barocss/barocss/issues/693#issuecomment-6055919608) are locally integrated with actual browser receipts. Dependent [#722 own-GPU display projection](https://github.com/barocss/barocss/issues/722#issuecomment-6055947861) has native WebGL2 proof and awaits serial Integration. The combined [#680/#694 Loader Three consumer](https://github.com/barocss/barocss/issues/680#issuecomment-6056149096) has native/example WebGL2 proof and awaits separate Integration and GPU consumer adoption. [#682](https://github.com/barocss/barocss/issues/682) and [#685](https://github.com/barocss/barocss/issues/685) are prototype integrated. Contract and limits: [Loader Manual LDR-01..09](Loader-Manual). Documentation reconciliation: [#711](https://github.com/barocss/barocss/issues/711). The entries below record an earlier planning snapshot.

## Historical queue snapshot

# Newly supplied candidates

Motion692 (caller-driven transition), Loader693 (qualified model sets) and CAD696 (wide sampling/version) supplement the available pool. Module-created689/690/691/694/695 are reused, not duplicated. Modules determine order and may define better owned Issues. [Current reports and limits](3D-Library-Progress).

---

# Module-owned Issue selection and candidate pool — #660 / #674

Latest direct owner decision: Planner monitors Issue state/reports, adds useful missing tasks and checks overall product direction. It does NOT finalize execution order. Each module selects its own work from real needs/dependencies, may create/split/reprioritize necessary Issues within its owned scope, records the Issue and actual result, and proceeds without routine Planner approval. Current active work is preserved, not restarted.

| Module | Available candidates | Actual dependency notes |
|---|---|---|
| GPU | #670 per-entry transforms; #679 native Curve/Surface primitives | Actual public transform interface must exist where required; GPU decides implementation decomposition/order |
| CAD | #680 Surface region; #686 wide Curve refinement | Both can use current b90b5aa0 baseline; no required680->686 sequence |
| Loader | #682 Curve-hit associations; #685 mixed displayGLB export | Both use existing native/SDK/GLB capabilities; no required682->685 sequence. Pixi3D remains unsupported proposal until actualdependencies/Issue are handled |
| Motion | #681 cubic timing; #687 absolute-time range timeline | Current677/668 APIs exist; range does not require timing |
| Canvas2D | Integrate native #702 then #703 host work and independent #705 document adapter; #707 SVG subset can use integrated #706 | #702/#703/#705 are native complete and await serial integration. #664/#669/#678/#684/#691/#706 are locally integrated. [Current Canvas2D specification and Issue map](Canvas2D-Product-Specification) |
| Viewer | #683 native Surface point measurement; #670 Motion consumer; #688 nativeCurve display/pick | #683 independently ready;670/688 need actualGPU capabilities, not fakeBackend |
| Integration | Finished immutable native children under674 | Sole serial/sharedrootlock writer, chooses ready adoption order and communicates real semantic dependencies; never duplicates an original delta |

## Module responsibilities

For Canvas2D, the user's 2026-10-08 direction assigns product Wiki and follow-up Issue creation directly to Execute Canvas2D. Planner receives created Issue numbers and status; it does not duplicate Canvas2D Wiki or Issue edits for this request.

- Create/claim an Issue with owner/scope/public API/data/frame/unit/limits/real dependencies and one affected build/short actual flow before code. This is the module's detailed plan, not a request for Planner approval.
- Choose actual immutable base, preserve active claims/clean native parents and one module writer. Repair concrete failures in scope and preserve first logs/artifacts.
- Report created/claimed/completed Issue once. Native CAD changes reach BOTH GPU and Loader; finished child reaches Integration directly once. Do not wait for a Planner relay or repeat old handoffs/tests.
- Coordinate cross-module public interfaces directly in Issues. Actual unavailable backend/format/dependency cannot be faked. Work on another actually ready owned candidate if available.
- Root/shared/lock/static/policy edits remain Integration-only. Each module owns its package/examples and can create necessary follow-ups. Publication, kernel replacement, new Work/model/supervisor/schedule and broad deferred validation are not implied.

## Planner responsibilities

Read Issue status and module reports, search matching Issues before adding candidates, identify missing product capabilities/dependencies and direction drift, and keep Wiki current. Refill a useful candidate buffer, not a forced sequence or busywork quota. Do not implement, merge, independently replay smoke campaigns, micromanage module order or turn detailed technical choices into repeated permission/assignment waits. Needed owner decisions remain only actual permission/release/boundary changes.

The whole target stays own reusable GPU/CAD/Loader/Motion/Canvas2D/Viewer libraries, actual public JS/types/docs, and eventual general BRep/intersections/trims/Boolean/features/constraints/documents/assemblies/exchange/measured quality. Prototype caps are explicit, not finalcommercial completion. Nativegeometry/IDs/source/parameters remain separate from displaymesh/GLB/Canvaspaths/Motionposes. Spatial/Interaction/Physics require actualrequirements and separate authorized Work.

All bugs/debt/follow-ups are Issues. Implement->affectedbuild->one shortactualconsumer->report/nextselectedtask. Broad suites/readers/archive/parity/check/fullguards/gallery/workspace/Review/numerical/performance remain deferred; neververify-local.py. No productpush/PR/npm/deploy/release. Preserve inheritedrender/kiosk/userhosts/paused629/Release0.12.2. Existingmonitor is ACTIVE every10minutes and quietly checks Issueprogress/direction; it is not an execution gate.
