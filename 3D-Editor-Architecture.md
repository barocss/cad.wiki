> **2026-10-17 owner direction — legacy Rendering plan superseded.** Build a completely new **Rendering Editor**. Do not extend or copy the old Render Editor. The old app/package are already absent at develop `7bd82291`; CAD Studio's current Render workspace remains outside this plan. Current planning: [Studio-Product-Roadmap](https://github.com/barocss/barocss/wiki/Studio-Product-Roadmap) and [Rendering-Studio-Roadmap](https://github.com/barocss/barocss/wiki/Rendering-Studio-Roadmap). This notice changes planning direction only. No deletion, implementation, lane restart, or assignment is performed. The historical text and receipts below remain intact.

# CAD and render editor architecture

## Latest owner decision — new modules and separate apps

The owner explicitly authorized two new packages, two new Execute Works and bounded multi-agent continuous delivery. Reusable modules: packages/barocss-cad-editor (@barocss/cad-editor) and packages/barocss-render-editor (@barocss/render-editor). Full shadcn applications: apps/cad-editor and apps/render-editor. Package pure session/controller APIs and reusable React bridges are separate from app menus, file picker/download, project routing, fixtures and workspace composition. Existing CAD examples and paused629 stay under their current owners. No old path transfer is implied.

Publish precise [CAD Editor roadmap](CAD-Editor-Product-Roadmap) and [Render Editor roadmap](https://github.com/barocss/barocss/wiki/Render-Editor-Product-Roadmap) first, then create bounded startup/followup Issues and open the two authorized Works. Each Work uses at most two helpers with disjoint owned files, preserves peers' edits, and the primary alone runs combined build/actual flow and sends one immutable handoff. Every task/bug/adoption is an Issue. Authors maintain Wiki and choose ready work; sole Integration owns shared root/lock/dev scripts and serial adoption. Source-default/publishConfig-dist convention follows accepted1010. No registry publication or broad validation is authorized.

These current decisions supersede tentative example-host/old UI transfer proposals below. The first modules/apps remain planned until executed receipts exist.

Owner requested design consideration for two additional Execute lanes. [Planning Issue #1029](https://github.com/barocss/barocss/issues/1029) contains exact source-backed capabilities, boundaries and first acceptance workflows. This page is a PROPOSAL. No new Work, editor implementation or merged product support is claimed.

## Commercial product quality

Both applications target commercial editors. [Commercial Editor UI and UX Contract](https://github.com/barocss/barocss/wiki/Editor-Commercial-UX-Contract) defines refined task UI, contextual Help, staged feature and interaction inventory, reference research and evidence boundaries. Current prototypes remain limited executed checkpoints.

## Two authors, one Studio direction

Present CAD and Scene workspaces over shared native asset identity and reusable UI components. Split author responsibilities into Execute CAD Editor and Execute Render Editor. Start from the existing React/shadcn CAD workspace and a separate rendering host; shared navigation/components/tooling are Integration-owned when genuinely needed. No extra Editor Core lane is needed initially.

| Lane | Authored state | Services consumed | First visible outcome |
|---|---|---|---|
| CAD Editor | Native source, document/feature/assembly revisions, actual CAD edit commands and accepted history | CAD operations, Loader admission, Viewer/GPU display | Weighted Surface pole/weight edit -> native Apply -> accepted file Save -> fresh Open -> same pole re-edit |
| Render Editor | Scene source/assets, qualified display pose/visibility, camera/light/material source/uniforms, optional Physics initial config | GPU scene/material compilers, Viewer, native CAD/Loader, Physics | GPU scene source Apply -> Save/Open/re-edit, then native asset/material workspace and optional rigid preview |

Existing CAD controller/UI has real draft resolution, bounded history, accepted-only files and Surface control-net editing. Reuse it; native algorithms stay in packages. GPU/Viewer/Physics authors keep API/kernel ownership. New app-required gaps become their scoped Issues. Integration alone owns root/workspace/lock registration and serial adoption. Exact existing CAD UI/controller ownership transfer must be agreed before activating a new author; paused629/legacy examples and user files remain preserved.

## Document and coordinate boundaries

A shared project index references distinct native CAD document, feature-graph and assembly formats. Canonical CadDocumentV1 direct geometry does not contain feature graphs or display placement. Current private CAD scene v1 has four intent kinds and declares mm/right-handed-Z-up. Viewer/Physics have separately admitted rawXYZ/RH-Y-up/metre routes. Freeze explicit mapping and revision identity; never silently rotate or replace native coefficients.

Render files save authored source/ref/revision/pose/material/config. IR/GLSL/mesh/Float32/GPU handles and running simulation frames are derived. Save/Open must regenerate and validate them before accepting a candidate. Simulation does not overwrite native geometry or authored constraints. Rigid replay is a separate format, not a universal live-state restore.

## First milestones and actual prerequisites

1. CAD native Surface document editor through Viewer; existing control-net/document APIs are present. Keep old scene files and canonical native documents distinct.
2. CAD one real parameter/Boolean/extrusion graph; actual903/915/922/927 serializers and geometry operations. Shell GPU projection exists; public Viewer Shell998 remains planned.
3. CAD shared-part assembly editing through native1015; fresh refs repair all affected instances and preserve poses/foreign parts.1015nativeb4561ba5 is complete, but serial acceptance and Viewer assembly997 remain separately required.
4. Render GPU sourceVersion1 authoring with accepted/draft source, real diagnostics and file reload.
5. Render qualified native CAD asset/material/camera controls. setSurfaceMaterial requires admitted document/model-set visible Surface refs; generic loadNative is insufficient. Host target selection and GPU selection-highlight restrictions must be defined.
6. Optional rigid preview: fixed host clock, Play/Pause/Step/Reset; recreate rigid world for Reset and save authored initial config. Source/revision/unit/proxy bindings remain explicit.

These are separate scoped children to freeze before execution, not six broad simultaneous assignments. Each author chooses ready owned work.

## Seams that must not be invented

- SDF SceneRenderer and Viewer mesh are separate paths; Viewer has no public SDF scene admission. Shared-depth SDF+CAD mesh composition needs a named GPU/Viewer contract. Initial admitted workspace modes do not imply final mixed-backend support.
- Viewer document load, poses and multiple materials are separate calls, not an all-scene transaction. Agree supported composition or staged candidate/canvas swap before promising atomic whole-file Open.
- Water Viewer supports256particles plus one visible native Surface/noCurve. Cloth980native acceptance and981playback are separate. Soft826dynamic is NO-GO. These profiles do not define arbitrary scene simulation.
- Physics CAD sphere/box proxies are approximate and labelled. Metres/kg/seconds and CADmm must map explicitly once per boundary. Native mate/constraint solving is separate.

## Prototype proof

Use normal source-default package imports under accepted1010; emitted JS/type checkpoints resolve complete publishConfig maps. One affected build and one real edit -> Apply -> Save -> fresh Open -> re-edit workflow suffice per prototype child. Observe native data, real pixels, pending/accepted state, failure retention and owned disposal. Broader numerical/device/workspace/packed/archive/Review campaigns remain deferred; publication needs separate authority.
