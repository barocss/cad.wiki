# Own 3D library specification

Revision **3 — 2026-10-09**, Planner maintenance under [#660](https://github.com/barocss/barocss/issues/660). Manifest declarations were inspected at exact local integration `34052e10a904e6446634582ebc32597b6eaf6cd8`. Actual runtime claims below link exact merged-head receipts; this documentation update did not run new builds or tests. [Complete revision2](3D-Library-Specification-Revision2-History) preserves the previous fixed snapshot and every receipt note.

## Product target and roles

Provide independently usable **GPU, CAD, native Loader/interop, Canvas2D, Viewer and Physics** libraries with our own implementations. The full CAD target remains general geometry/topology, parametric parts, NURBS/freeform, features/constraints/documents, assemblies, robust exchange and measured professional quality under [#503](https://github.com/barocss/barocss/issues/503) and [CAD Feature Backlog](CAD-Feature-Backlog). Partial prototypes do not replace or complete those targets. Editors and examples consume the libraries; external projects are design references or named renderer adapters, not replacement CAD kernels.

Viewer owns direct display pose after #749. Independent Motion package/examples retired locally under #750; compatibility method names containing Motion remain Viewer-owned. [Motion Manual](Motion-Manual) and original evidence are historical, not current package or registry-deprecation claims. Spatial/Interaction follow [#720 demand criteria](3D-Library-Expansion-Requirements); Map/Geo remains a demand-based option. Physics is now a separate implemented library. Canvas2D Physics bridge [#776](https://github.com/barocss/barocss/issues/776) remains deferred under the primary owner's 3D-first direction.

Modules choose their own scoped work and may create/refine Issues. Planner maintains direction, specification and missing task coverage. Execute Integration alone chooses serial adoption under #674 and writes local product/shared/root/lock/static/policy. Planner never implements or merges product code. All tasks, bugs, consumer adoption and deferred validation belong in GitHub Issues; Wiki/chat/state supplement those records.

## Public package and entry declarations

All six manifests at `34052e10` declare `private:false` and `publishConfig.access:public`. GPU version is `0.0.0`; the other five are `0.0.0-experimental`. Normal root imports declare compiled `dist/index.js` and `dist/index.d.ts`. These are current manifest declarations, not registry publication or a fresh all-entry import campaign.

| Package | Declared entry points | Contract owner/navigation |
|---|---|---|
| `@barocss/gpu` | root; explicit `./source` TypeScript development entry | [Compiler](GPU-Compiler-Pipeline), [render/lifecycle](GPU-Manual-Rendering-and-Lifecycle), [materials](GPU-Material-Authoring-Requirements) |
| `@barocss/cad` | root | [CAD manual](CAD-Manual), [native source](CAD-Native-Model-Spec), [document](CAD-Document-Contract), [NURBS](CAD-NURBS-Authoring-Contract) |
| `@barocss/cad-interop` | root, `./native`, `./document`, `./document-glb`, `./three-document`, `./three`, `./babylon`, `./babylon-document`, `./pixi3d`, `./pixi3d-document`, `./model-set` | [Loader manual](Loader-Manual): actual target versions/runs/units/basis/limits |
| `@barocss/canvas2d` | root, `./document` | [Canvas2D specification](Canvas2D-Product-Specification) |
| `@barocss/viewer` | root | [Viewer contract](Viewer-v0-Contract) |
| `@barocss/physics` | root, `./cad-proxy`, `./replay`, `./fluid`; each declares opt-in `barocss-source` TypeScript condition | [Physics manual](Physics-Manual), [roadmap](Physics-Product-Roadmap) |

Default JS/types remain compiled dist entries. Source aliases, GPU's source subpath and Physics's source condition are explicit development mechanisms for capable hosts, not universal source exports. Actual compiled build/import/flow evidence belongs to exact module receipts. Public configuration #657 is distinct from npm publication; source-declared optional renderer exports do not prove every renderer/version/environment.

## Versions, frames, units and identity

Package, source-language, IR, native-data, document and adapter versions are distinct. Preserve original source and refuse unsupported profiles; no silent basis conversion or relabelling new data for an old reader.

| Contract family | Current boundary and authority |
|---|---|
| CAD geometry and references | Original authored XYZ/mm, coefficients/weights/knots/domains/IDs. #713 binds document/body/asset/geometry and exact logical revisions. Native source frame is `authored-xyz-no-axis-conversion`, not a universal renderer up-axis certificate. |
| Canonical document1 | Current direct-geometry assets/bodies; features/parameters/constraints/placements/caches remain empty. SourceVersion0 is geometry language, not historical document0. Current schema/API/examples may evolve together; no automatic historical canonical reader/migration layer. Separate native assembly0 #863 is integrated with unchanged embedded document1; it does not silently widen this direct-geometry profile. |
| PreviewPacket0 and Curve samples0/1 | Derived packet mm/RH-Y-up/CCW and original native UV; hosts meet the declared basis. Face-mesh part-XYZ adapters separately declare `(x,z,-y)`. Curve samples preserve original parameters/identity with distinct v0/v1 capacities. Mesh diagonals are not native boundaries. |
| GPU qualified primitives2 | Original geometry ID plus explicit display model namespace, bounded 1..4 native entries. Namespace/pose/camera/scale/colors are display provenance, not native assembly or topology authority. |
| GPU material and particles | #779/#837 opaque typed material/IR and caller uniforms/clock bind one qualified Surface. Whole-scene updates reset material bindings. #850 ParticleLayerV0 takes bounded dense scene-unit positions, context/revision/step and at most256 particles; GPU does not advance Physics or infer CAD collisions. |
| Loader targets | Preserve original source/asset/body/ref/revisions; copied target buffers/namespaces/GLB labels do not rewrite native IDs. Target scale/basis and actual target version are explicit per consumer. |
| Viewer pose and fluid | Display pose differs from original-local native measurement. #851 accepts exactly256 copied Float64 metre positions with context/revision/step; converts once by `1000*mmToSceneUnit` into the GPU layer. Host owns world/clock/reset. One visible qualified native Surface is required in this fluid profile; no Curves or raw legacy scene. |
| Canvas2D Scene0..9/document1 | Logical pixels, X-right/Y-down. #862 v9 visibility adds an authored Boolean flag; earlier v0..v8 retain exact schemas/effective visibility. Display-tree reconstruction upgrades only admitted versions. Images/glyph inputs and asset ownership have separate bounds; glyph quads are not text shaping or native CAD. |
| Physics world and fluid | SI m/kg/s, caller fixed step, copied bounded state/proxies. Named oriented/persistent/large/sphere-CCD/box-CCD profiles have separate admission. Fluid #813 is a256-particle CPU PBF prototype, not CFD or exact native CAD collision. No universal serialized world format or arbitrary shape/stack guarantee is inferred. |

Stable string IDs do not certify persistent topological naming. Instance identity, native body identity, display namespace and simulation body IDs are separate. Original-local quantities differ from transformed display quantities. Supported capacity and local observations are not global commercial accuracy/performance targets.

## Actual implementation and consumer checkpoints

- **Opaque materials:** [#779](https://github.com/barocss/barocss/issues/779#issuecomment-6061632622) integrated `fa474b382fbb1cdbc158622eddadbcf145706aff`; source → typed IR → trusted shader and actual Surface pixels passed. [Qualified #837](https://github.com/barocss/barocss/issues/837#issuecomment-6063828723) integrated `6522ef2e9601eb1c38dccdbd45e0e752dd8ee4f8`, final page repair `386a018982c5bbcc7a57282a06fb5d188801953f`; exact material/default/refusal/resource flow passed. No separate Shader Work/package. [GPU #868](https://github.com/barocss/barocss/issues/868#issuecomment-6065810098) is locally integrated at `af28c0e0ce73183a5402879f09d7761a0a603231`: actual atomic native/options/particle/material frame and refusal/resource flow passed. Its five required fields are version/scene/options/particles/materials; legacy update still resets bindings. [Viewer #869](https://github.com/barocss/barocss/issues/869) is the separate dependent camera-persistent consumer, not yet completed. Textures/PBR/UV/deformation/WGSL and global color/performance remain separate.
- **Native engineering quantities:** [#852](https://github.com/barocss/barocss/issues/852#issuecomment-6063390314) integrated conservative original control-hull bounds; not tight extrema or mass. [#857](https://github.com/barocss/barocss/issues/857#issuecomment-6064146827) integrated `c1669d371ec2ab81b78faa6a19294988af5b52ed`, actual source/ref/native-D1 arc-length estimate and heuristic convergence. [Loader #860](https://github.com/barocss/barocss/issues/860#issuecomment-6064265055) integrated `231e15c55dc4eb020dde382bbb7cdbede3813b40`: actual Three label keeps native quarter-arc estimate separate from13-point display chord sum. [Native area #859](https://github.com/barocss/barocss/issues/859#issuecomment-6064969573) is integrated at `616b4b352b2a3776ad8e7955b05aefc489426e91`, with actual native-Jacobian integral/source/ref/file/compiled flow, eight accepted results and fifteen refusals. Its heuristic parameterized estimate counts multiplicity; trimmed/union/B-Rep area, volume/mass and global numerical certification remain open. GPU/Loader area adoption is separate.
- **Shared-depth fluid display:** [GPU #850](https://github.com/barocss/barocss/issues/850#issuecomment-6064101989) integrated `120ca5cc534870abc7eb9431d9c99b042dd6844d`; [Viewer #851](https://github.com/barocss/barocss/issues/851#issuecomment-6064766251) integrated `7da14ee4fef7537f1aaca206a3111b3d7a4d1b67`. Actual Physics0/60/240 metre hashes,256 POINTS/uploads, Surface depth occlusion, refusal/layer/camera/scene/disposal passed. Submitted count is not individually visible-particle count. The finite automatic collector does not provide user-operated Play/Pause/Step/Reset. [Physics #814](https://github.com/barocss/barocss/issues/814#issuecomment-6065237532) is locally integrated at `c70bc331e64b0e122249def9787f93f129a526bc`, with evidence-wording correction `57b86391acdd8a6aa05cf5b793d2153f4f614294`. Its separate source-development live host passed actual Play/Pause/one-step/Reset/context-remount on the merged head. It passes raw metre state to compiled Viewer for the single conversion. Full host acceptance is not inferred from #851.
- **Usable Sketch queries:** [#805](https://github.com/barocss/barocss/issues/805#issuecomment-6063542672) integrated native Sketch polyline/rectangle pointer/numeric/UndoRedo/Save/Open. [#861](https://github.com/barocss/barocss/issues/861#issuecomment-6064878033) integrated `e722b9c470ca5d187ebc201a2ebf4ac21b50bf75`: actual original-parameter point/D1 query uses accepted geometry, refuses C0/outside/text, preserves pending edits and makes zero GPU updates. Native Sketch intent remains authority; generated Curve is not an independent B-Rep entity.
- **Canvas2D visibility:** [#862](https://github.com/barocss/barocss/issues/862#issuecomment-6064800028) integrated `1719837ec033f8ff97bde875ea3bcd3c3c7b74e5`, with build/types and actual hide/show/ancestor hit/pointer/hidden-asset refusal/1,188-byte Save/cold Open. #858 additive blending has separate actual proof. Full design editor, shaping and broad device/color certification are not implied.
- **Measured rigid collision:** [#821](https://github.com/barocss/barocss/issues/821#issuecomment-6064043979) integrated bounded64-body filter/sleep/wake; not general performance improvement. [#824](https://github.com/barocss/barocss/issues/824#issuecomment-6064125829) integrated two-sphere CCD; [#864](https://github.com/barocss/barocss/issues/864#issuecomment-6064899550) integrated `34052e10a904e6446634582ebc32597b6eaf6cd8`, actual thin-panel two-axis-aligned-box CCD plus retained sphere paths. Rotated/moving fixtures, arbitrary thin features, mesh/convex/remaining-time CCD and engineering quality remain unproved.

Other actual feature receipts remain in [CAD adoption ledger](CAD-Consumer-Adoption-Ledger), [module contracts](3D-Library-Module-Contracts) and author-owned manuals. Bounded closure does not close broad Boolean/sewing/trims/intersections/constraints/assemblies/exchange requirements. Native instance/frame graph [#863](https://github.com/barocss/barocss/issues/863#issuecomment-6066011878) is integrated at `46f3b6a4d559b7633b92d135c571baac52478ac2`; [actual functions/usage/limits](CAD-Manual-Assemblies) document original-local versus assembly-space data. Broad #538 remains open and actual renderer adoption is separate.

## Ownership and acceptance

Freeze every selected Issue's exact API/DTO/version/frame/units/identity/revisions, copied/borrowed resources, errors/limits and real dependencies before code. Native source and authored intent/graph are authoritative; computed geometry/cache, Float32 meshes/lines, pose/picks, GLB and Physics proxies/state remain separately labelled. Atomic refusal/disposal follows each declared API, not an inferred common rule for all adapters.

| Stage | Required evidence |
|---|---|
| Planned | Tracked Issue and unresolved choices; no implementation claim |
| Contract ready | Frozen scope/dependencies/API and one observable command/flow |
| Native implemented | Clean immutable aggregate base→head, affected build and actual supported flow |
| Locally integrated | Delta adopted once and exact merged-head receipt |
| Consumer adopted | Named target actually exercises version/frame/data/lifecycle |
| Fully validated | Separately scoped precision/reliability/scale/interchange requirements actually pass |
| Published | Separate owner authorization and actual registry/artifact verification |

A CLOSED Issue, public flag or declared export proves no unrelated stage. Preserve first failures and complete evidence. Implement → affected build → one short real flow → continue. Broader unit/readers/packed/archive/parity/check/repository/workspace/gallery/numerical/performance/Review campaigns remain deferred by default; separately authorized exact-scope quality receipts do not lift every other deferral. Deeper validation stays tracked in parent or linked Issues.

Meaningful CAD native and integrated availability go once to BOTH GPU and Loader; actual adoptions remain separate. Preserve inherited render manifest/kiosk evidence, user hosts/scenes/drafts, paused #629 and approved Release0.12.2. Keep the authorized10-minute monitor settings. No automatic product push/PR/npm/deploy/release, new Work or model/supervisor change follows from this specification.

## Navigation and preserved evidence

[Product Vision](3D-Library-Product-Vision) · [Module contracts](3D-Library-Module-Contracts) · [Capability map](3D-Capability-Issue-Map) · [Backlog](3D-Library-Backlog) · [Compiled quickstart](3D-Library-Quickstart).

[Complete revision2](3D-Library-Specification-Revision2-History), [revision1](3D-Library-Specification-Revision1-History) and [earlier history](3D-Library-Specification-History-2026-10-08) preserve original source snapshots/contracts/receipts. Current owner decisions supersede conflicting historical roles/stages; no historical evidence was deleted.
