# Viewer Module Plan

## Assigned composition SDK

Owner explicitly assigned [665](https://github.com/barocss/barocss/issues/665) to Execute Viewer. Product @barocss/viewer, independent public compiled SDK, owns onlynewpackage andexamples/viewer-scene. Status: active API/backend proposal andimplementation pending. Reference UI is a consumer; privateexistingcad-preview controller is not a dependency.

Default Viewer actuallyusesourGPU andexistingneutralnative Loader 658. Coremodel/source/qualified IDs/camera/selection/resourceAPI, optional UI widgets. Planned API createViewer/loadNative/setScene/fit/setView/pick/resize/getState/dispose, names frozeninclaim before code. Motionplayback lateractualadapter, not impliedbystaticobjects.

## Actual GPU boundary and ownership

Inspected public GPU mountMesh/MeshRenderer, mountMeshViewport/MeshViewport, prepareMesh/validatePreviewPacket andcameraAPIs. Singlepacketdraw/render-clearing mayrequireminimalpublicmulti-surface/renderpass composition; GPUownsthatcode. Viewerpostsconcretebackend proposal under665beforeprivatecopying orundocumentedpacketmerging. Onecanvas/context; no stacked canvas orfictitiousnativeidentity workaround. HeadlessViewerfacade mayproceedwhilelegitimateGPUdependency develops; finalown GPUbrowserproof waitsactualbackend.

## Data/frame/selection contract

Native source0 Loaderpath supports1..4 Surfaces/grid2..17; original source/model/controlcoefficients/domains/IDs/signedzero retained, Curvesclearlyunrendered. Surface packetright-handed Y-up/mm preservesXYZ; explicitscaleonce, no(x,z,-y)part face mapping appliedtoit. Otherformats/nativefaceDTO/source 1/2/docgraphs/assemblies requireseparatefuturecontract.

DisplayallacceptedSurfaces together, independentqualifiedobjectselection. Originalgeometryunchangedbyfit/orbit/panzoom. Actualdisplay trianglepick/native-sourceassociation isapproximate, notcertifiedNURBS/BRepintersection. CameraFit usesactualdisplay bounds/frustum andexplicitplanar/near-fardegeneracyrules. Invalidload/view/displaycandidate preservesaccepted scene/camera/selection/resource state wherecontextavailable. Disposeonlyownedobjects/listeners/GLresources, notcaller Canvas/DOM/Scene.

## First actual checkpoint and later work

OneaffectedViewerbuild andone compilednativefile→realown GPUbrowserflow: twooriginalweighted/nonunitSurfaces visible together, fit/orbit/panzoom, eachobjectpick, metadata/native/source/UVretained, invalidretention, dispose/recreate. Actualframebuffer/state/sourceevidence plususableURL/screenshot; isolateduserhost. Broadvalidation/hardwareperformance/formats/paritynotclaimed.

LaterMotion/annotations/displaymeasurements/sectionplanes/explodedviews/extraformats/largescene/accessibility are plannedchildren. Canvas2D linking requires explicitlogical pixels/Ydown versus3D unit/frame contract. [Familybacklog](3D-Library-Backlog) · [Specification](3D-Library-Specification).
