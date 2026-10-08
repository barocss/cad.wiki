# Viewer Module Plan

## Assigned composition SDK

Owner explicitly assigned [665](https://github.com/barocss/barocss/issues/665) to Execute Viewer. Product @barocss/viewer, independent public compiledSDK, owns onlynewpackage andexamples/viewer-scene. Status: active API/backendproposal andimplementationpending. Reference UI is a consumer; privateexistingcad-preview controller is not a dependency.

Default Viewer actuallyusesourGPU andexistingneutralnativeLoader658. Coremodel/source/qualifiedIDs/camera/selection/resourceAPI, optional UI widgets. Planned API createViewer/loadNative/setScene/fit/setView/pick/resize/getState/dispose, names frozeninclaimbeforecode. Motionplayback lateractualadapter, not impliedbystaticobjects.

## Actual GPU boundary and ownership

Inspected publicGPU mountMesh/MeshRenderer, mountMeshViewport/MeshViewport, prepareMesh/validatePreviewPacket andcameraAPIs. Singlepacketdraw/render-clearing mayrequireminimalpublicmulti-surface/renderpass composition; GPUownsthatcode. Viewerpostsconcretebackendproposal under665beforeprivatecopying orundocumentedpacketmerging. Onecanvas/context; no stackedcanvas orfictitiousnativeidentity workaround. HeadlessViewerfacade mayproceedwhilelegitimateGPUdependency develops; finalownGPUbrowserproof waitsactualbackend.

## Data/frame/selection contract

Native source0Loaderpath supports1..4Surfaces/grid2..17; originalsource/model/controlcoefficients/domains/IDs/signedzero retained, Curvesclearlyunrendered. SurfacepacketRHYup/mm preservesXYZ; explicitscaleonce, no(x,z,-y)partface-map appliedtoit. Otherformats/nativefaceDTO/source1/2/docgraphs/assemblies requireseparatefuturecontract.

DisplayallacceptedSurfaces together, independentqualifiedobjectselection. Originalgeometryunchangedbyfit/orbit/panzoom. Actualdisplaytrianglepick/native-sourceassociation isapproximate, notcertifiedNURBS/BRepintersection. CameraFit usesactualdisplaybounds/frustum andexplicitplanar/near-fardegeneracyrules. Invalidload/view/displaycandidate preservesacceptedscene/camera/selection/resource state wherecontextavailable. Disposeonlyownedobjects/listeners/GLresources, notcallerCanvas/DOM/Scene.

## First actual checkpoint and later work

OneaffectedViewerbuild andonecompilednativefile→realownGPUbrowserflow: twooriginalweighted/nonunitSurfaces visible together, fit/orbit/panzoom, eachobjectpick, metadata/native/source/UVretained, invalidretention, dispose/recreate. Actualframebuffer/state/sourceevidence plususableURL/screenshot; isolateduserhost. Broadvalidation/hardwareperformance/formats/paritynotclaimed.

LaterMotion/annotations/displaymeasurements/sectionplanes/explodedviews/extraformats/largescene/accessibility are plannedchildren. Canvas2D linking requires explicitlogicalpx/Ydown versus3D unit/frame contract. [Familybacklog](3D-Library-Backlog) · [Specification](3D-Library-Specification).

