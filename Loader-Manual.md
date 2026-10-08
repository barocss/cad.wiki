# Loader contract — revision 2026-10-08, issue #711

This section is the current Loader contract for `@barocss/cad-interop`. [#699](https://github.com/barocss/barocss/issues/699) covers the full library family; [#711](https://github.com/barocss/barocss/issues/711) tracks this Loader reconciliation. Each row states its own native or Integration stage; neither means npm publication or adoption by every consumer. Older receipts remain in the historical snapshots below.

| ID | API and input → output | Current stage and issue |
|---|---|---|
| LDR-01 | `./native` `parseBaroCadSource(text, options)` and `loadBaroCadSource(url, options, transport?)` → original source, native Model, Surface packets/meshes, Curve previews or unrendered Curve IDs. Source version 0 only. | Prototype integrated [#658](https://github.com/barocss/barocss/issues/658), [#666](https://github.com/barocss/barocss/issues/666), [#675](https://github.com/barocss/barocss/issues/675). |
| LDR-02 | `./three` `BaroCADLoader.parse/load/loadAsync/loadAbortable` → actual Three Group/Mesh and optional Line objects alongside LDR-01 data. | Prototype integrated [#658](https://github.com/barocss/barocss/issues/658), [#666](https://github.com/barocss/barocss/issues/666), [#671](https://github.com/barocss/barocss/issues/671). |
| LDR-03 | `./babylon` `BaroCADBabylonLoader.parse/loadAsync/loadAbortable` → actual Babylon meshes and optional Curve lines alongside LDR-01 data. Caller configures a right-handed Scene. | Prototype integrated [#663](https://github.com/barocss/barocss/issues/663), [#666](https://github.com/barocss/barocss/issues/666), [#671](https://github.com/barocss/barocss/issues/671). |
| LDR-04 | `baroCadSourceToGLB` and display encoders → bounded display GLB with Surface triangles and opt-in Curve line strips. A Three `GLTFLoader` may read this display asset; it does not read native `@model` text or restore editable NURBS. | Prototype integrated [#656](https://github.com/barocss/barocss/issues/656), [#685](https://github.com/barocss/barocss/issues/685); [integration receipt](https://github.com/barocss/barocss/issues/685#issuecomment-6054800267). |
| LDR-05 | Qualified Curve hit association retains original Curve context separate from display segment IDs. | Prototype integrated [#682](https://github.com/barocss/barocss/issues/682); [integration receipt](https://github.com/barocss/barocss/issues/682#issuecomment-6054768012). |
| LDR-06 | `./pixi3d` native source0 Surface adapter, pinned to Pixi3D 2.5.0/PixiJS 7.2.4. It returns original Model/IDs, an owned `Container3D` root, `{surfaceId, mesh}` bindings and idempotent disposal. Curves remain unrendered; `curveDisplay` refuses. | Prototype integrated at `d57ba971d322fb55ab0422f8710427a24face915`, [#690 Integration browser/build receipt](https://github.com/barocss/barocss/issues/690#issuecomment-6055871836). No PixiJS v8 or npm publication claim. |
| LDR-07 | `./model-set` `loadBaroCadModelSet` reads 1–4 separate source0 HTTP(S) assets into qualified `{aliasId, url, result}` entries without renaming native Models or creating renderer objects. Version 0 manifest has explicit URL and parse options per entry, bounded byte progress, cancellation and atomic refusal. | Prototype integrated at `9cc96b1da9f8eedc42599a40df9000e8cfa53611`, [#693 Integration HTTP/browser receipt](https://github.com/barocss/barocss/issues/693#issuecomment-6055919608). No renderer projection or assembly placement/constraint claim. |
| LDR-08 | `./model-set` `prepareBaroCadModelSetDisplay(set)` copies up to four total Surface PreviewPackets into unique alias-qualified **display** IDs and returns exact alias/model/Surface/URL bindings. The caller supplies display placement to an actual renderer; original native IDs and coefficients stay unchanged. | Prototype integrated at `b80d33eee5a01dd7ac48daed69bc1bd22e6fbaaa`, [#722 Integration WebGL2 receipt](https://github.com/barocss/barocss/issues/722#issuecomment-6056026637). No Viewer native-measurement, assembly or publication claim. |
| LDR-09 | Existing `./three` `BaroCADLoader` consumes separate source0 files from public CAD `extractSurfaceRegion` and `reverseSurfaceAxis` results. Each native Model, source, ID and nonunit U/V domain stays separate; a caller may position the two display Groups without changing native coordinates. | Native/example implemented at `bb82be37`, [#680 Loader Three/WebGL2 receipt](https://github.com/barocss/barocss/issues/680#issuecomment-6056149096), [#694 same consumer receipt](https://github.com/barocss/barocss/issues/694#issuecomment-6056151068). Integration and GPU consumer adoption pending; no new loader API or general trim/Boolean claim. |
| LDR-10 | Opt-in `curveDisplay:{version:1,chordToleranceMM,maxSegments,maxDepth}` in `./native` and `./three` consumes CAD #696's explicit wide sample DTO v1 from source0 Curves up to 64 poles/70 knots. Legacy three-field v0 and default Surface loading stay exact. Three receives original native parameters and a derived Line at explicit mm scale. | Prototype integrated at `9f610f47ffefc3d34b59c0f9ccf41c38b90d3908`, [#728 merged-head compiled receipt](https://github.com/barocss/barocss/issues/728#issuecomment-6056546163), with separate native headed Three proof. Babylon target is LDR-11; GLB/GPU/Pixi and publication remain separate. |
| LDR-11 | `./babylon` consumes the same explicit `curveDisplay.version:1` neutral result as a caller-scene `LinesMesh`, retaining source0/Curve ID/original parameters and existing approximate pick binding. A right-handed live Scene and explicit one-time mm scale remain required. | Prototype locally integrated at `26dece0cfcccc2b67b0809d532c662eb6bf97933`, [#733 merged-head compiled receipt](https://github.com/barocss/barocss/issues/733#issuecomment-6056808282) and separate [native headed WebGL2 proof](https://github.com/barocss/barocss/issues/733#issuecomment-6056633499). GPU #725 and Pixi Curve display remain separate. |
| LDR-12 | Display-only GLB export from explicit `curveDisplay.version:1`: glTF `LINE_STRIP` with sequential unsigned-short indices, v1 sample identity and original Curve ID/parameter/interval metadata. Optional exact source text is an untrusted reference. The old v0 GLB bytes/profile remain unchanged; v1 uses the existing 1 MiB output cap. | Prototype locally integrated at `224cddaa54bd4e295feda7a3c94cd4995786cfb6`, [#735 merged-head compiled receipt](https://github.com/barocss/barocss/issues/735#issuecomment-6056947827), with separate [native headed WebGL2 proof](https://github.com/barocss/barocss/issues/735#issuecomment-6056864436). No editable NURBS recovery or npm publication claim. |
| LDR-13 | Planned `./document` `parseBaroCadDocument(text)` and `loadBaroCadDocument(url,transport?)` return CAD #712's copied document1 direct-geometry result, including original source0 assets, compiled Models and asset-qualified body bindings. The new URL reader has a separate 2 MiB/4096-chunk bound; source0 transport stays at 262144 bytes. | [#740 frozen neutral document reader contract](https://github.com/barocss/barocss/issues/740), not implemented. CAD #712 is locally integrated. This does not add renderer, feature-graph, placement or old-editor-file support. |

## Shared admission, identity, and lifecycle

- LDR-01 through LDR-03 and native LDR-06 accept 1–4 supported source0 Surfaces, `countU`/`countV` 2–17, and an explicit finite positive `unitsPerMillimeter`. Source0 Surface XYZ is authored with right-handed Y-up intent; the loader applies millimetre scaling once and does not rotate it as a part-XYZ face mesh. Original native U/V is parameter data, not texture UV. Source1/2, document/feature graphs, assemblies, generic exchange and native hole-face DTO loading are outside this profile.
- Original source, native Model, object IDs, coefficients and domains remain authoritative. Surface triangles, GLB nodes, Curve samples and renderer IDs are derived display data. Default Surface loading keeps valid Curves in `unrenderedCurveIds`; explicit `curveDisplay` uses the bounded native sampler and does not turn a line into a B-Rep edge. #682 associations do not change this authority.
- URL loading uses at most 262144 source bytes and 4096 body chunks, fatal UTF-8 decoding, bounded progress and `AbortSignal`. A winning abort is `AbortError`/`ABORT_ERR`. Invalid version, schema, options, capacity, transport or target construction refuses; staged target resources are released. A previously accepted caller scene/result is not replaced by a failed attempt.
- The caller owns its Three Scene, Babylon Scene/Engine, or PixiJS Application/stage/camera and unrelated objects. The adapter owns only the objects it creates, and its result `dispose()` is idempotent. Neutral LDR-01 results create no renderer resources. GLB is an owned output buffer, not a native CAD save file. Target-specific behavior and exact limits are in the linked implementation Issues and package README.
- Public ESM/types configuration exists, but npm publication and all-consumer compatibility have not been verified. #690, #693 and #722 have local Integration build/browser receipts. LDR-09 has a separate native/example Three browser receipt and awaits Integration. None establishes npm publication or Viewer native-measurement adoption.
- LDR-09 regenerates the weighted `rational_panel` region U `[2.5,4.5]`, V `[12,18]` and its reversed U axis through compiled public CAD operations. A headed Three WebGL2 example loads the two exact source0 files with `0.001` scene units/mm, checks mapped native points and retains the accepted frame after invalid source. It disposes only adapter-owned Groups. This is Loader consumer evidence; #680/#694 remain open for the separate GPU and Integration steps.
- LDR-10 uses sourceVersion 0 with an explicit sample DTO version 1. Loader v1 accepts tolerance `1e-7..1000`, depth `0..16`, requested segments `1..4092`, at most 4096 aggregate display points/4092 segments and 1–4 total source0 objects. The CAD sampler may admit a wider result than this display budget; Loader refuses it atomically. The native #728 browser flow loaded the exact 2631-byte 64-pole/68-knot source, retained `-0` and original parameters, rendered 39 Three Line segments and resolved an approximate native-parameter pick. Original Model/source/IDs/knots remain authority. Line chords and picks are display observations, not exact native intersections or certified edges.
- LDR-11 uses the exact #728 64-pole source0 fixture in a real Babylon WebGL2 Scene. The native #733 browser run displayed one 39-segment `LinesMesh` with 1,191 non-background pixels and an approximate original-Curve parameter pick. Invalid source retained the prior mesh and pixel frame; double disposal retained caller Scene/Engine/mesh. It waited for Babylon shader readiness before measuring pixels. Native v1 sample/Float32 budgets and old v0 behavior do not change. Babylon's approximate chord pick is not an exact NURBS intersection.
- LDR-12 native #735 emitted a 5,212-byte GLB from the exact 2,631-byte wide source0 fixture. Actual Three `GLTFLoader` imported one 40-point/39-segment Line over local HTTP; a headed WebGL2 example drew 1,188 non-background pixels, retained the prior frame after invalid source and removed only its imported display. V1 may store up to 4093 points per Curve under Loader's existing 4096 total-point/4092 total-segment cap, using unsigned-short indices and a 1 MiB total output limit. The old v0 GLB remained byte-identical in the tested fixture. GLB JSON normalizes `-0` to `0`; optional exact source text is an untrusted reference, not native geometry/history/topology round-trip proof.
- LDR-13 uses the public CAD #712 `parseCadDocument` grammar and derived result. Document file version 1 remains distinct from embedded native sourceVersion 0. The supported direct-geometry profile has 14 authored fields, 1–4 source assets, 1–16 body references, mm/rad, authored XYZ, and empty feature/parameter/constraint/placement/cache arrays. Asset ID qualifies repeated native geometry IDs. The planned separate URL reader caps file bytes at 2 MiB and requires strict UTF-8; a valid document result is owned CPU data without renderer resources. No target loader accepts this wrapper yet.

## Historical snapshots and receipts

# Mixed display GLB and the selected Pixi candidate

[#685 native receipt](https://github.com/barocss/barocss/issues/685#issuecomment-6054765538) reports cleanbf95f22f2efa5371f825b37d62636e4a6c960438 oncb5f6dbc: own source0 multi-object GLB Surface triangles/mode4 and opt-inCurveLINE_STRIP/mode3, sourcebindings/unrenderedIDs, <=1MiB. Affectedbuild0 and realfile/HTTP/ThreeGLTFLoader2Mesh+1Line flow0 are reported. A Float32(.1) observation comparison firstfailed and was repaired. This establishes native producer/actualtarget evidence; integration/publication andCADauthoritative exchange remainseparate.

Loader independently created [690Pixi3D2.5/PixiJS7.2.4](https://github.com/barocss/barocss/issues/690); no Pixiv8 compatibility claim. [693neutralmodel-set](https://github.com/barocss/barocss/issues/693) is a separatecandidate, not a forcednext task or assemblysolver. NativeFrame/units/IDs/source/resource ownership stayexplicit; glTFdisplayMesh isnotnativeBRep.

---

# Neutral URL #675 now locally integrated

Exact task `9b7b01519d881515445425971afc2f701ee1c65e`, merge `1486f81258fd418d4a7ac7d194e5c3fc5ee2f098` ([actual receipt](https://github.com/barocss/barocss/issues/675#issuecomment-6053119070)). Current compiled /native build and real-file/local HTTP flow passed: 684 source bytes, 13 bounded requests, original Surface/Curve IDs and signed zero retained. `loadBaroCadSource(url, explicitOptions, transport?)` returns the existing neutral owned data and snapshots parse options before await; it constructs no renderer objects and reuses the #671 limits/errors. No root export or target adapter change. Native browser abort/success proof is preserved, not rerun on this head. Later GPU/Viewer adoption, wider CAD-source families, broad validation and publication remain separate.

---

# Cancellation #671 now locally integrated; neutral URL #675 assigned

Exact merge `52dcf1672caff74cc304958b2bfc5499da7adafc` ([actual receipt](https://github.com/barocss/barocss/issues/671#issuecomment-6052982459)). Current compiled build and actual bounded 688-byte HTTP/Three/Babylon lifecycle flow passed; this was an API/Null-engine check, not a new headed browser run. `loadAbortable` is locally available on both adapters with the documented byte/chunk/UTF-8/caller-resource rules.

[#675](https://github.com/barocss/barocss/issues/675) is assigned: `loadBaroCadSource` returns the existing neutral native result using the same transport. It will snapshot options before awaiting and construct no renderer objects. No implementation/integration claim yet. Pixi3D remains proposal-only. CAD reversal #672 compiled availability was sent once; a specific reversal render adoption remains open in that Issue.

---

# Curve adapter #666 now locally integrated

Exact task `34851b5e364020ffdd29823f29725f50695fe7ba`, merge `46c386c4a4d41da484155dfd41a5b1fe818e1eaf`, base `ebad41a4aab50664777d6f0764c82e10a2903219`. Four current affected build/ThreeLine/BabylonLinesMesh/native-file/URL checks exited 0 ([receipt](https://github.com/barocss/barocss/issues/666#issuecomment-6052620478)). Original headed browser proof remains distinct. CAD #667 join is integrated at `ccf13a0ba7665ec465aa60dc9610619c975e9d3f`; larger joined Curves remain outside the unchanged <=16-pole display sampler. #671 cancellation is still native-only.

[Pixi3D proposal](https://github.com/barocss/barocss/issues/660#issuecomment-6052694209) pins Pixi3D 2.5.0 / PixiJS 7.2.4 for a possible Surface adapter. Its frame is an inference requiring actual calibration; no PixiJS v8 support, installation, adapter implementation or browser compatibility is claimed.

---

# Latest native transport and target status — #663 / #666 / #671

Babylon #663 is locally integrated at `ebad41a4aab50664777d6f0764c82e10a2903219` ([receipt](https://github.com/barocss/barocss/issues/663#issuecomment-6052515556)). Exact task/merge builds and native-file/URL/NullEngine/disposal checks have four exits 0. SDK 9.29.0 reused existing local package bytes. Original headed WebGL2 proof is retained, not claimed as a new integration browser run.

Curve display #666 remains native-only pending serial adoption. Cancellation #671 is native-implemented at `1ed8acfb07caf8b91883f2325f324c0b84baef88`, parent `7664e30099577311f8d9fbb7a6792d042f8b4be2` ([actual report](https://github.com/barocss/barocss/issues/671#issuecomment-6052522476)). `loadAbortable(url, {signal?, onProgress?})` returns the existing owned result on Three and Babylon. Existing parse/load/loadAsync remain compatible. A pre/during/post-parse winning abort rejects AbortError/ABORT_ERR; late cancellation disposes only the new result. Callback false cancels; a thrown callback error propagates unless already aborted. Concurrent loads are independent; caller Scene/Engine/other objects remain.

Actual bytes are capped at 262144 and chunks at 4096; Content-Length is a validated hint. Fatal UTF-8 and a readable body are required. No timeout or unbounded no-stream fallback. Reported exact compiled build and real 688-byte native HTTP flow passed. The short headed flow aborted both targets at 48 bytes, retained the Babylon caller mesh, then visibly loaded two Curves and one Surface. Seven interop-only paths/ancestry and saved browser console were checked; Planner did not rerun these flows.

Default Surface-only behavior retains unrendered source Curves. Opt-in display still uses the <=16-pole #661 family; #667 joins can contain up to 31 poles and remain native but unsupported for current sampling. Do not widen that limit implicitly or treat display line segments as native B-Rep edges. #671 integration and publication remain pending/separate. Future Pixi3D compatibility needs a precise version/actual target contract under #660; PixiJS v8 support is not proven.

---

# Loader Manual

## Ready native Curve consumer666 (integration pending)

Original7664e30099577311f8d9fbb7a6792d042f8b4be2 on663eb8fbd3e is native-implemented. ExplicitcurveDisplay opts use actualCAD661sample/validator; defaultSurface-only behavior retained. ThreeLine/BabylonLinesMesh/actual mixedandCurve-onlyfile/URL/bounds/metadata/unit/disposal andheadedWebGL2twoCurves+oneSurface reportedpassed. Roleprefixbcv0c-index collisions refuse,4displayobjects/4096points/4092segments caps, originalCurveparameters/source/IDs/−0 preserved; no fakeSurface/BRepidentity. ActualGPUadoption waits663 then666; CAD661 integratedd5153ae4 wasdeliveredonce. [Nativecompletion](https://github.com/barocss/barocss/issues/666#issuecomment-6051966414). No genericfilegraph/otherformat support implied.

## Two different product paths

@barocss/cad-interop is a public-configured standalone package. [656](https://github.com/barocss/barocss/issues/656) provides display mesh/GLB conversion; [658](https://github.com/barocss/barocss/issues/658) provides our own nativeBaroCAD text loader. A GLB load does not prove native CAD interchange/editability. Normal ESM/declarations use dist; actual registry publication notperformed.

| Entry/API | Input and actual output | Evidence/status |
|---|---|---|
| copyCadPreviewPacket / prepareCadPreviewMesh / encodeCadPreviewGlb | SharedPreviewPacket v0→owneddisplay buffers/GLB | 656 adopted via public 657, actualCAD/GPU/Three consumption |
| prepareOwnNativeFaceMesh / encodeOwnNativeFaceMeshGlb | Nativeface-displayDTO→owneddisplay buffers/GLB withqualifiedmetadata | Nativeface conversion actual656 consumer; generaltrim/solid preservation not implied |
| ./native parseBaroCadSource | OriginalsourceVersion 0 @modeltext→native Model/preview/meshes/unrenderedCurveIds | Prototype-integrated 65889d043fd |
| ./three BaroCADLoader.parse/load/loadAsync | Same native text→actualThreeBufferGeometry/Mesh group plusoriginal data | Task/merge build andactual file/HTTPload4exits0 |
| ./babylon BaroCADBabylonLoader | Same native text→actualBabylonSceneMesh/VertexData plusoriginal data/owneddispose | Native663 completion reported, integration pending |
| Pixi native adapter | Planned | No native load proof |

## Actual native658 limits and preserved data

Input is sourceVersion 0 with1..4 supportedSurfaces, per-axis samples2..17. ValidCurves remainoriginalnative Model data andunrenderedCurveIds. Loader retainsoriginal source, compiledmodel/nativecoefficientbits/IDs/domains andsource diagnostics; displayFloat32/trianglesare separate. The native.barocad file isactualversioned@modeltext, notGLTFLoader input or a second invented kernel schema.

source0 Surface PreviewPacket retainsauthoredXYZ/noaxisconversion anddeclaresright-handed Y-up. Loader 658 expectsY-up-intendedsource andapplies mm→unitsPerMillimeter once. Z-up authoring requiresanexplicit host adapter. Separatenativeface-mesh part XYZ path uses(x,z,-y); neverapplythatrotationagain toSurface packet. NativeUV isoriginalparameterdata, notnormalized texture UV.

Optional./three importsThreeSDK; neutral/default entry doesnotrequireThree runtime. Threegroup/displayresources are distinct fromnative source/model. Caller owns itsScene/host; retainexplicitdisposal/allocation/erroradmission fromactual targetAPI. Unsupportedsource 1/2/fullfeature/documentgraph/nativeholefaceDTOs/assemblies/full cross-applicationeditability remainopen658/503.

## Exact actual checkpoints

- Public657939d50242fefa9d83d2863c214a285c19f743ea0: CAD/GPU/interopprivate:false/public access/distJS+d.ts; task/merge3builds+combinedcompiledCAD→GPUtypedmesh/GLB/source-routeflow8exits0. Actual1000mm→1m and1332byteGLB; no npm publication.
- Native65889d043fd9f16f230823ec82829541428189ab256, task6c76b0c76f28ca17f0885fdcadc52eb3ad390bf0: original2e3d5448+Y-upREADMEe735799a preserved, sixinteropfiles+minimal55linelock. Four actualaffected build/native Model→two Surface packets→realThreeMesh/directparse/localHTTPload exits0 againstcurrentcompiledCAD. [Completion](https://github.com/barocss/barocss/issues/658#issuecomment-6051025313).
- First Node 22 ProgressEvent URL test-host issue corrected by test-onlypolyfill; originaldependencyCLI/lockhelperfailures preserved. Nativeengine/evaluator notchanged. No broaderparent campaign.
- Existing656ThreeGLB/Khronos observations remainfullhistoricalevidence; Babylon/Pixi are not inferredfromthatGLBproof.

## Babylon 663 frozen target contract

ActualSDKpeer9.29.0, optional ./babylon only; neutralpackageimportdoesnotpullSDK. newBaroCADBabylonLoader(scene,options).parse(text)/loadAsync(url) useactualneutralreader. Caller mustsetscene.useRightHandedSystem=true beforehand; loaderdoesnotmutatescenehandedness. XYZauthoredY-up/noaxisflip, scaleonce, knownnative UV retainedseparately inpacket/metadata. CreatedMesh/sharedStandardMaterial onlydisposedthroughidempotentowned result.dispose(); caller Scene/Engine/unrelated objects preserved.

Native663eb8fbd3e3829e7afcac2b094a1816006f93686e0 on89d043fd reportsaffectedNode 22build, actualBabylonNullEngine/native Model/localURL/resourcechecks andheadedChromiumWebGL2two Surfaceframe/console0; firstScene.isDisposed-call buildfailure fixedwithsame flow. [Nativecompletion](https://github.com/barocss/barocss/issues/663#issuecomment-6051258229). Actualsole GPUtask/merge/currenttarget proof pending. SDKtargetimplementation isconsumeradaptation, notourkernelreplacement.

## Next consumers and validation

CAD661adaptiveoriginalCurve samples are a readyfutureCurve-display foundation; notalreadyconsumedbythisloader. NativeCADhandoffs/integratedavailability go toGPU+Loader once, withseparateactualadoption status. Viewer 665 planscompositionoverourGPU+neutralLoader; itdoesnotaddunsupportedformatsimplicitly.

Allbounds/refusals/resource/frame/version contracts stayinactualIssue/API docs. Broaderunits/readers/packed/archive/parity/full guards/check/wholegallery/workspace/Review/precision/performancecampaignsdeferred. Actualimplementation, integrationandnpm publication areseparate. [Live library specification](3D-Library-Specification).
