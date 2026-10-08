## Latest confirmed owner decision — Motion retirement and own Physics

The human approved moving Viewer's required display-pose contract into Viewer [#749](https://github.com/barocss/barocss/issues/749), then retiring the independent Motion package [#750](https://github.com/barocss/barocss/issues/750), and implementing an independent own Physics prototype [#751](https://github.com/barocss/barocss/issues/751). This supersedes the earlier Physics-deferred/Motion-core product direction. Motion remains present until #749's actual integrated verification permits the separately tracked retirement; historical Motion manuals/receipts remain preserved.

The existing owner Work currently implements `packages/barocss-physics` and `examples/physics-scene`. First profile: caller-driven fixed-step translational 3D sphere dynamics with gravity and supported sphere/static-box contacts, SI metres/kg/seconds. Host rendering and collision proxies are separate from native CAD geometry; conversions to CAD/Viewer mm are explicit. Rotation, friction, joints, CCD, general CAD collision and numerical/commercial quality are not claimed by this first Issue. Planned, native, integrated, consumer and published stages remain distinct.

Spatial/Interaction remain demand-based candidates. Shader [#744](https://github.com/barocss/barocss/issues/744) is a separate language/compiler assessment; existing GPU shader execution is retained. No Shader Work was created by that assessment.

---

# 3D Library Product Vision

## Authoritative goal

Build our own reusable public 3D library family. [Goal660](https://github.com/barocss/barocss/issues/660) is the umbrella; [503](https://github.com/barocss/barocss/issues/503) remains the full commercial CAD pillar. The human activated the new Codex Goal. Editor/gallery/demos are reference consumers and verification applications.

Core standalone packages are own GPU rendering/compiler, authoritative CAD geometry/topology/parametric APIs, native Loader/interop and Motion. They expose compiled JavaScript, declarations, examples and explicit version/frame/unit/identity/data/resource/error contracts. External projects inform design or serve as requested rendering consumers; they do not replace our engines. Native source/topology is authoritative, separate from display triangles/GLB/animated poses.

## Actual current status (2026-10-08)

- GPU/CAD/interop public configuration657 integrated939d50242fefa9d83d2863c214a285c19f743ea0: private:false/public access/actual distJS+d.ts; three builds plus real compiled CAD→GPU/GLB/source-route flow passed at task and merge (eight exits0). Actual npm publication not performed.
- Native BaroCADLoader 658 integrated89d043fd9f16f230823ec82829541428189ab256: original source0/model preserved, actual Three parse and local HTTP URL load, four task/merge affected build/flow exits0. Surface author convention right-handed Y-up, mm scale once; valid Curves retained/unrendered.
- Goal660 root headers integrated16dd7c635025f3e3c8c6ccd154fa13987417f5fc: four reversible docs changes, historical policy/evidence preserved. This is not whole-goal completion.
- Original Motion 659 db0b803a70ecbd050d78b71723a465d87fa581e3: public dependency-free own clip/sampler/player implemented, actual Node API and isolated two-object3D browser proof. Prototype integration is now verified at91570332987d2f3926e8618d7244d8ea8299ec95, with four task/merge affected build/API exits0 and actual isolated3D browser observations.
- CAD661 adaptive original Curve sampling, Motion 662 clip asset codec and Loader663 native Babylon adapter are assigned executable children. Native versus integrated claims remain separate.
- Advanced CAD general B-Rep/trim/intersections/Boolean/features/constraints/documents/assemblies/drawings/exchange and measured numerical/performance quality remain open503/535/537. Small prototypes do not close commercial CAD.

See [live library specification](3D-Library-Specification), [Loader manual](Loader-Manual), [Motion manual](Motion-Manual), [CAD feature backlog](CAD-Feature-Backlog).

## Product roadmap

| Candidate | Useful product role | Status |
|---|---|---|
| Motion | Own timed TRS sampling/playback and portable clip assets | 659 prototype-integrated;662 native child ready/integration pending |
| Spatial | Display bounds/ray/BVH and scene query acceleration | Planned659, require real consumer/workload |
| Interaction | Reusable orbit/pan/zoom/selection/gizmo sessions | Existing GPU examples provide behavior; planned extraction659 |
| Physics | Own collision/rigid-body/constraint simulation | Planned research659, numerical/resource contract required |
| Canvas2D | Retained own GPU2D scene/render/hit/lifecycle | Owner explicitly assigned664, Execute Canvas2D active; no completed API proof |
| Viewer | Reusable own GPU/native Loader composition SDK | Owner explicitly assigned665, Execute Viewer active; GPU public backend proposal pending |

The owner subsequently authorized separate Execute Canvas2D and Execute Viewer tasks under664/665. Their functional/public API/ownership contracts are frozen; prototype implementation and actual run remain pending. A design editor/document model is a separate application/library layer. Text/layout, hit testing, data storage and actual resources need explicit implementation scopes.

## Delivery and honest acceptance

All work, bugs, validation debt and next consumer adoptions use GitHub Issues. Planner maintains specifications/manuals and exact scope/status/evidence. GPU alone serially integrates product/root/shared/lock changes; CAD, Loader and Motion have disjoint package ownership. Native CAD completion goes to both GPU and Loader once, followed by integrated availability once.

Implement first→affected build→one short real source/API/file/demo/browser flow→continue. Preserve original first failures and immutable parents. Broad unit/readers/archive/parity/check/whole-workspace/performance/Review campaigns are deferred to a later phase. No unrun compatibility/global precision/solid/commercial parity claim. Statuses are planned, native-implemented, prototype-integrated, fully-validated and npm-published.

Local public package configuration is not registry publication. Actual npm/product push/PR/deploy/release requires separate owner authorization. Keep current user scenes/tabs/hosts, inherited render/kiosk and approvedRelease0.12.2; one authorized monitor, same cadence/notification settings.

## Primary design references

The roadmap is an inference from our actual current APIs and consumer gaps. These references describe existing patterns; their engines are not adopted.

- [Three animation system](https://threejs.org/manual/pages/animation-system.html): clip/track data and playback are separate responsibilities.
- [glTF2 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html): TRS/quaternion/time semantics.
- [PixiJS introduction](https://pixijs.com/8.x/guides/getting-started/intro): GPU2D scene rendering.
- [Figma renderer](https://www.figma.com/blog/figma-rendering-powered-by-webgpu/): GPU canvas/application architecture.
- [model-viewer camera API](https://modelviewer.dev/docs/index.html): viewer composition and camera behavior.
