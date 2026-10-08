# Loader Manual

## Two different product paths

@barocss/cad-interop is a public-configured standalone package. [656](https://github.com/barocss/barocss/issues/656) provides display mesh/GLB conversion; [658](https://github.com/barocss/barocss/issues/658) provides our own nativeBaroCAD text loader. A GLB load does not prove native CAD interchange/editability. Normal ESM/declarations use dist; actualregistrypublication notperformed.

| Entry/API | Input and actual output | Evidence/status |
|---|---|---|
| copyCadPreviewPacket / prepareCadPreviewMesh / encodeCadPreviewGlb | SharedPreviewPacket v0→owneddisplaybuffers/GLB | 656 adopted via public657, actualCAD/GPU/Three consumption |
| prepareOwnNativeFaceMesh / encodeOwnNativeFaceMeshGlb | Nativeface-displayDTO→owneddisplaybuffers/GLB withqualifiedmetadata | Nativeface conversion actual656 consumer; generaltrim/solid preservation not implied |
| ./native parseBaroCadSource | OriginalsourceVersion0 @modeltext→nativeModel/preview/meshes/unrenderedCurveIds | Prototype-integrated65889d043fd |
| ./three BaroCADLoader.parse/load/loadAsync | Same native text→actualThreeBufferGeometry/Mesh group plusoriginaldata | Task/merge build andactualfile/HTTPload4exits0 |
| ./babylon BaroCADBabylonLoader | Same native text→actualBabylonSceneMesh/VertexData plusoriginaldata/owneddispose | Native663 completion reported, integration pending |
| Pixi native adapter | Planned | No native load proof |

## Actual native658 limits and preserved data

Input is sourceVersion0 with1..4 supportedSurfaces, per-axis samples2..17. ValidCurves remainoriginalnativeModel data andunrenderedCurveIds. Loader retainsoriginalsource, compiledmodel/nativecoefficientbits/IDs/domains andsource diagnostics; displayFloat32/trianglesare separate. The native.barocad file isactualversioned@modeltext, notGLTFLoader input or a second invented kernel schema.

source0SurfacePreviewPacket retainsauthoredXYZ/noaxisconversion anddeclaresright-handed-Yup. Loader658 expectsYup-intendedsource andapplies mm→unitsPerMillimeter once. Zup authoring requiresanexplicit hostadapter. Separatenativeface-mesh partXYZ path uses(x,z,-y); neverapplythatrotationagain toSurfacepacket. NativeUV isoriginalparameterdata, notnormalizedtextureUV.

Optional./three importsThreeSDK; neutral/default entry doesnotrequireThree runtime. Threegroup/displayresources are distinct fromnative source/model. Caller owns itsScene/host; retainexplicitdisposal/allocation/erroradmission fromactualtargetAPI. Unsupportedsource1/2/fullfeature/documentgraph/nativeholefaceDTOs/assemblies/fullcrossapplicationeditability remainopen658/503.

## Exact actual checkpoints

- Public657939d50242fefa9d83d2863c214a285c19f743ea0: CAD/GPU/interopprivate:false/publicaccess/distJS+d.ts; task/merge3builds+combinedcompiledCAD→GPUtypedmesh/GLB/source-routeflow8exits0. Actual1000mm→1m and1332byteGLB; no npm publication.
- Native65889d043fd9f16f230823ec82829541428189ab256, task6c76b0c76f28ca17f0885fdcadc52eb3ad390bf0: original2e3d5448+YupREADMEe735799a preserved, sixinteropfiles+minimal55linelock. Four actualaffectedbuild/nativeModel→twoSurfacepackets→realThreeMesh/directparse/localHTTPload exits0 againstcurrentcompiledCAD. [Completion](https://github.com/barocss/barocss/issues/658#issuecomment-6051025313).
- First Node22 ProgressEvent URL test-host issue corrected by test-onlypolyfill; originaldependencyCLI/lockhelperfailures preserved. Nativeengine/evaluator notchanged. No broaderparentcampaign.
- Existing656ThreeGLB/Khronos observations remainfullhistoricalevidence; Babylon/Pixi are not inferredfromthatGLBproof.

## Babylon663 frozen target contract

ActualSDKpeer9.29.0, optional./babylon only; neutralpackageimportdoesnotpullSDK. newBaroCADBabylonLoader(scene,options).parse(text)/loadAsync(url) useactualneutralreader. Caller mustsetscene.useRightHandedSystem=true beforehand; loaderdoesnotmutatescenehandedness. XYZauthoredYup/noaxisflip, scaleonce, knownnativeUV retainedseparately inpacket/metadata. CreatedMesh/sharedStandardMaterial onlydisposedthroughidempotentownedresult.dispose(); callerScene/Engine/unrelatedobjects preserved.

Native663eb8fbd3e3829e7afcac2b094a1816006f93686e0 on89d043fd reportsaffectedNode22build, actualBabylonNullEngine/nativeModel/localURL/resourcechecks andheadedChromiumWebGL2twoSurfaceframe/console0; firstScene.isDisposed-call buildfailure fixedwithsameflow. [Nativecompletion](https://github.com/barocss/barocss/issues/663#issuecomment-6051258229). ActualsoleGPUtask/merge/currenttarget proof pending. SDKtargetimplementation isconsumeradaptation, notourkernelreplacement.

## Next consumers and validation

CAD661adaptiveoriginalCurve samples are a readyfutureCurve-display foundation; notalreadyconsumedbythisloader. NativeCADhandoffs/integratedavailability go toGPU+Loader once, withseparateactualadoption status. Viewer665 planscompositionoverourGPU+neutralLoader; itdoesnotaddunsupportedformatsimplicitly.

Allbounds/refusals/resource/frame/version contracts stayinactualIssue/API docs. Broaderunits/readers/packed/archive/parity/fullguards/check/wholegallery/workspace/Review/precisionperformancecampaignsdeferred. Actualimplementation, integrationandnpm publication areseparate. [Live library specification](3D-Library-Specification).

