# Preserved specification revision 2

Historical fixed-source index and its subsequent receipt notes. Current specification revision 3 supersedes operational stage labels here; all original text follows intact.

# Own 3D library specification

Revision **2 — 2026-10-08**, Planner documentation maintenance under [#660](https://github.com/barocss/barocss/issues/660). Fixed source inspection: local integration `0698a58831fe21bbcfb83ea9d6fd3957fc4c87fe`. This page is a current contract index and acceptance model. It does not add APIs, rerun builds or replace author-owned manuals. Newer module receipts can advance their own stages independently.

## Target and authoritative navigation

Provide independently usable **GPU, CAD, native Loader/interop, Canvas2D, Viewer and Physics** libraries with our own implementations. [Product Vision](3D-Library-Product-Vision) states current roles. [Commercial CAD #503](https://github.com/barocss/barocss/issues/503) and [CAD Feature Backlog](CAD-Feature-Backlog) retain general geometry/topology, parametric parts, NURBS/freeform, features/constraints/documents, assemblies, exchange and professional quality. Editors/examples exercise the libraries; external projects are references or named consuming adapters, not replacement engines.

Viewer owns direct display pose after #749; independent Motion package/examples were retired by #750. [Motion Manual](Motion-Manual), original Git/Issues and [complete revision1](3D-Library-Specification-Revision1-History) remain historical. This does not certify a replacement for every old animation API or perform registry deprecation.

Use [Module Contracts](3D-Library-Module-Contracts), [CAD native/consumer adoption ledger](CAD-Consumer-Adoption-Ledger), [Capability-to-Issue Map](3D-Capability-Issue-Map), [Backlog](3D-Library-Backlog), [compiled Quickstart](3D-Library-Quickstart) and each author-owned manual below. A historical or planned example is not an accepted current API.

## Package and public entry contract

All six manifests at the fixed source SHA declare `private:false` and `publishConfig.access:public`. GPU version is `0.0.0`; the other five are `0.0.0-experimental`. Normal root imports point to compiled `dist/index.js` with `dist/index.d.ts`.

| Package | Source-declared public entry points | Contract owner/navigation |
|---|---|---|
| `@barocss/gpu` | root; explicit `./source` TypeScript entry for repository development | [GPU compiler](GPU-Compiler-Pipeline), [render/lifecycle](GPU-Manual-Rendering-and-Lifecycle) |
| `@barocss/cad` | root | [CAD manual](CAD-Manual), [native source](CAD-Native-Model-Spec), [document](CAD-Document-Contract), [NURBS authoring](CAD-NURBS-Authoring-Contract) |
| `@barocss/cad-interop` | root, `./native`, `./document`, `./three-document`, `./three`, `./babylon`, `./pixi3d`, `./model-set` | [Loader manual](Loader-Manual) records target versions, actual runs, frame/units and limits |
| `@barocss/canvas2d` | root, `./document` | [Canvas2D product specification](https://github.com/barocss/barocss/wiki/Canvas2D-Product-Specification) and its linked implementation Issues |
| `@barocss/viewer` | root | [Viewer v0 contract](Viewer-v0-Contract) and actual consumer receipts |
| `@barocss/physics` | root | [Physics manual](Physics-Manual), [Physics roadmap](Physics-Product-Roadmap) |

This table verifies manifest/source declarations, not fresh compiled import or registry availability. Compiled JavaScript/types/build/run proof belongs to each exact native/Integration receipt. [#657](https://github.com/barocss/barocss/issues/657) retains the original GPU/CAD/interop public conversion proof. Source-first development may use explicit source aliases/entries within a host; keep normal dist consumer exports and check one affected compiled checkpoint after the completed change. A `/source` entry for one package does not imply every package has it.

## Versions, frames, units and identity

Package versions, source-language versions, IR versions, native data versions and adapter DTO versions are separate. Refuse unsupported profiles; never relabel new data as an older reader's schema or silently convert its basis.

| Contract family | Current boundary and authority |
|---|---|
| CAD geometry/source | Native authored XYZ, original coefficients/knots/weights/domains/IDs; native lengths in mm. Source language/profile and compiler/model IR are separately tagged. Each operation declares its actual supported family and numerical/work capacity. |
| Canonical CAD document1 | Current `direct-geometry` profile declares mm/rad, `authored-xyz-no-axis-conversion`, authored source0 assets and body bindings. Feature/parameter/constraint/placement/cache arrays remain empty in this profile. Logical revisions are not content certificates. SourceVersion0 is geometry language, not historical document0. Current schema/API/examples may evolve together; no automatic legacy-document layer is required. |
| Surface PreviewPacket0 | Display contract declares mm/right-handed-Y-up/CCW and preserves authored values. A host must meet the stated basis; this is not universal CAD up-axis metadata. Native face-mesh part-XYZ adapters have their own explicit `(x,z,-y)` mapping; do not apply it to ordinary Surface packets. |
| Curve samples0/1 | Owned sampled display points with original parameters and native Curve identity; version0/1 have separate capacity profiles. Wide native or sample support does not widen a target's old reader. [#696](https://github.com/barocss/barocss/issues/696) and per-consumer Issues define actual adoption. |
| GPU qualified primitives2 | Original packet/sample geometry ID plus explicit display `modelId` namespace; 1..4 selected entries in this profile. Namespace qualification is display provenance, not a canonical document/assembly/topology certificate. Frame/scale/pose/color/lighting remain explicit target options. |
| Loader native/document/model set | Retain original source and asset/body/geometry refs. Document and model-set projection keep exact logical revisions/bindings. Derived target namespaces/GLB object labels do not rewrite original IDs. A document's authored XYZ tag alone does not certify a renderer's Y-up basis. |
| Viewer native/pose | Explicit source0 Y-up/mm input and target display scale; own pose frame/time with qualified bindings and caller basis. Same-source native point distance differs from posed/display distance. Cross-alias native distance is refused by current model-set profile. Public names containing Motion are compatibility names for Viewer-owned pose, not a Motion dependency. |
| Canvas2D Scene0..6/document1 | Versioned logical-pixel display/scene contract with X-right/Y-down. Source inspection contains Scene0..6 types; reader support and fields remain profile-specific. Image pixels/glyph quads are caller-owned inputs copied under their own bounds; glyph display is not text shaping. A rect/path handle is a display-tree feature, not a CAD object. |
| Physics current world API | SI m/kg/s, caller-fixed step, body IDs and named collision proxies; each consumer declares its spatial basis and mapping explicitly. Force/impulse/kinematic commands and contact/event/query results have their own bounds. No universal serialized world/document version is invented. Future rotation/oriented collision must have separate exact contracts and receipts. |

All identity fields bind to their own data context. Stable string IDs do not prove persistent topological naming across arbitrary edits. Bounds/capacities are declared support profiles, not measured final commercial targets. Complete limits and valid/invalid examples are in module contracts/Issues, not inferred from this summary.

## Data and resource ownership

Native CAD source, coefficients, domain and supported topology are authoritative. Authored feature/constraint/intent data remain separate from their evaluated or cached outputs. Display Float32 triangles/lines, screen picks, camera/pose, GLB and Physics collision proxies/state are derived. Mesh diagonals are not true native boundaries; a pcurve alone does not certify a trimmed B-Rep.

Each selected API freezes copied/borrowed arrays, snapshots, identity/revision binding, resource ownership, atomic refusal and disposal. A refused scene/material/file/command must preserve the last accepted state where the API promises it. Dispose only owned GPU/renderer/transport resources; keep host canvas, scene and source data as declared. Do not infer a common ownership rule for every third-party adapter without its exact contract.

## Actual profile receipts and remaining gaps

- Viewer direct pose #749 and Motion retirement #750 are locally integrated with exact receipt and native-data retention. Current [Viewer #759](https://github.com/barocss/barocss/issues/759#issuecomment-6058674707) actually displays two source files/four qualified original-ID objects, with picking/fit/native measurement/display pose/refusal proof. GPU [#763](https://github.com/barocss/barocss/issues/763#issuecomment-6058736930) proves one genuine empty/clear/restore native-Line viewport flow. Viewer clear/reload adoption is a separate author-owned Issue.
- Loader document/body original-ID GPU adoption [#761](https://github.com/barocss/barocss/issues/761#issuecomment-6058648445) and Three document adoption [#778](https://github.com/barocss/barocss/issues/778#issuecomment-6058861884) have separate affected-build/actual file/HTTP/browser receipts. This does not establish all renderer document targets or native roundtrip through GLB.
- CAD [#715](https://github.com/barocss/barocss/issues/715#issuecomment-6058784960) supplies actual exporter capability/loss/source-reference reports and a selected IGES/source/sidecar flow. Direct document GLB/STEP support and downstream export UI adoption remain separate. General sewing/Boolean/trims/intersections/constraint/assembly quality remains under the commercial backlog.
- Canvas2D [#760](https://github.com/barocss/barocss/issues/760#issuecomment-6058718945) has actual vector display-tree/path/pointer/document Save/Open proof. [#762](https://github.com/barocss/barocss/issues/762) path commands and [#777](https://github.com/barocss/barocss/issues/777) host-Blob decoding are locally integrated with their own receipts; source exports do not establish every image format or text/editor capability. Rect handle #780 has a native author receipt and requires its own Integration stage.
- Physics v0 #751 and real native-Surface/Viewer consumer [#764](https://github.com/barocss/barocss/issues/764#issuecomment-6058767629) have separate actual results. Forces/kinematic controls [#765](https://github.com/barocss/barocss/issues/765#issuecomment-6058835499) and sensor/contact/query [#766](https://github.com/barocss/barocss/issues/766#issuecomment-6058871782) are locally integrated with compiled numerical flows. Dynamic sphere rotation #767 is native-reported, not part of the fixed integrated snapshot. Exact CAD collision, oriented box contact, full rigid-body/joints/CCD and measured general numerical quality remain separate roadmap work.

Planned GPU material language [#779](https://github.com/barocss/barocss/issues/779) has [explicit requirements](GPU-Material-Authoring-Requirements), not accepted syntax/runtime. Spatial/Interaction follow [#720 criteria](3D-Library-Expansion-Requirements); geographic Map/Geo remains a demand-based option. The primary human message in Physics says finish 3D first; Canvas2D Physics consumer [#776](https://github.com/barocss/barocss/issues/776#issuecomment-6058851869) stays deferred until the 3D Physics scope/release gates. Its frozen XY bridge is not implemented support.

## Newer integrated receipts after the fixed source snapshot

These receipts advance support beyond `0698a588`; they do not change what the static source table above inspected. [Physics rotation #767](https://github.com/barocss/barocss/issues/767#issuecomment-6058980729) is integrated at `11ddf9063b70fdac52d741cf214a52907b439090`, with actual compiled inertia/angular-command/quaternion and refusal flow. [Oriented primitive contacts #768](https://github.com/barocss/barocss/issues/768#issuecomment-6059052524) is integrated at `76a405b1c652528dfd549ccf27318ccfd5db8cc5`, with actual dynamic-box angular response, rotated capsule/box and box/box fixtures; one-point primitive response is not exact CAD collision or general stacked-body stability.

[Canvas2D rect handle #780](https://github.com/barocss/barocss/issues/780#issuecomment-6059014729) is integrated at `93da9f161e0b23cf6ee240607a09c97171b569f5`, with affected build, actual rect/pointer/refusal/file/browser flow and retained builder/image-decoder consumers. [Viewer clear #782](https://github.com/barocss/barocss/issues/782#issuecomment-6059041880) is integrated at `3667b692a44c2f0063213c8ab0edffc4234d3967`, with genuine empty/native/pose/clear, stale URL AbortError, model-set reload/resize/disposal WebGL2 proof. Use author-owned manuals for their exact current API and bounds.

## Requirements and acceptance stages

Every feature must name requirement ID/scenario, owner, linked Issue, exact API/format/version, native/authored/display roles, units/frame/transform order, qualified identity/revision, data/resource ownership, limits/refusals and real dependencies before implementation. Freeze one observable acceptance flow and command. Preserve current claims and use matching Issues before duplicates. Modules may create/refine necessary Issues and select their own next work; Planner maintains direction and coverage, not a fixed FIFO.

| Stage | Required evidence |
|---|---|
| Planned | Issue and explicit unresolved choices; no accepted API claim |
| Contract ready | Frozen boundary/dependencies and one actual acceptance flow |
| Native implemented | Clean immutable parent/child, affected build and actual supported flow |
| Locally integrated | Delta reconciled once and exact merged-head receipt |
| Consumer adopted | Named target exercised the compatible version/frame/data and lifecycle |
| Fully validated | Separately scoped representative precision/reliability/scale/interchange requirements actually pass |
| Published | Separate owner authorization and actual registry/artifact verification |

A closed Issue, public flag, declared export or successful prototype does not prove another stage. Keep original first failures and complete evidence at their exact SHAs. Implement -> affected build -> one short real flow -> continue. Broad unit/reader/packed/archive/parity/check/full repository/workspace/gallery/numerical/performance/Review campaigns remain deferred; deeper required quality stays in Issues for the later phase.

Integration alone chooses ready serial adoption and writes shared/root/lock/static/policy under #674. Planner never implements or merges product code. Meaningful CAD native and later integrated availability go to both GPU and Loader once; actual consumer adoptions remain separate. Preserve user states/hosts, render/kiosk evidence, paused #629 and approved Release0.12.2. Keep the existing 10-minute Planner monitor settings. No automatic npm/product push/PR/deploy/release or new Work follows from this documentation revision.

## Preserved specifications

[Complete revision1](3D-Library-Specification-Revision1-History) preserves the prior author/source/Wiki snapshots and all historical contracts/receipts. [Earlier original history](3D-Library-Specification-History-2026-10-08) is unchanged. Current decisions supersede only conflicting active roles/profiles; historical evidence remains available.
