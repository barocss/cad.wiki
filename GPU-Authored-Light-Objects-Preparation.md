# Authored light objects: GPU preparation for #1445

GPU owns the catalog, frame and program providers. [Render #1445](https://github.com/barocss/barocss/issues/1445) owns editor controls, history and files. This page is a PLANNED specification. It does not advertise implemented light objects or rendered support. Keep the completed native UV01 CPU stages and their separate renderer preparation intact.

## Existing capability check

The actual `prepareEngineLightingBindings(sceneInput, lightingInput)` source has `sceneId`, one `MeshLighting` configuration, and bindings to material IDs. It derives one unit light direction. Current EngineScene nodes are group/mesh; current native frame0 uses a global ambient strength, one directional strength and one direction. Neither #1243 nor the successful global Native Canvas flow supplies light IDs, object lifecycle or two independent program contributions. These existing APIs stay supported.

## Provider and consumer stages

1. **CPU catalog:** stable unique light IDs; explicit source/node references; original direction, color, intensity and enabled state; safe copies and separately owned derived upload data. The first selected directional profile must support at least two independently identified lights. Freeze the exact schema, source/node reference, frame, units, color space, intensity convention, capacity, ordering, ownership and errors before code. A CPU receipt alone is not rendered completion.
2. **Frame and program:** an explicit new profile with two real directional contributions and stable ID-to-uniform associations. Freeze world normal/direction conventions, opaque clamp/gamma, complete candidate replacement, accepted state, #1334 recovery and disposal. Preserve existing global-light and scene formats. Derive resource and copy budgets from the selected route.
3. **Viewer:** join actual source/TEN/display context and light references. Commit accepted light metadata only after presentation succeeds. Preserve native source, geometry IDs, materials, camera and poses; report unavailable presentation if recovery fails.
4. **Editor:** supported Add options, Outliner selection, direction/color/intensity edits, Remove, one history transaction and complete versioned files. Follow #1445's UI acceptance flow.

Point lights remain a later explicit deliverable: position/frame, range and distance attenuation. Spot lights also need direction, inner/outer cones and angular attenuation. Shadows and advanced physical materials remain engine goals. Do not remove these requirements because the first profile is directional.

## Decisions needed for the first bounded CPU provider

The actual first consumer must name its route: Native Canvas #1049 or generic parametric Scene #1210/#1236. Native primitive refs and EngineScene node IDs are different authorities. Specify the stable sourceId/nodeId/reference shape that survives files and the matching source inventory. Choose local or world direction and the hierarchy transforms that apply. Choose linear RGB or authored sRGB with one explicit conversion, and relative intensity or physical units. Set disabled-object accounting and the first capacity. These are concrete frame/reference decisions; an existing singleton or a new Issue does not resolve them.

GPU owns the subsequent exact provider contract in an Issue and Wiki. No new public names, DTOs or ready implementation are claimed while these reference choices are open. Preparation stays under existing #1445; no duplicate renderer or speculative light backlog is created.

## One future acceptance flow

After the CPU contract is frozen, one source/emitted/DTS/file/cold flow uses two stable IDs, noncollinear directions, distinct colors/intensities and the actual source/node inventory. Verify original values, references, independent upload data and refusal retention for duplicate/stale/wrong-kind/reflection/numerical candidates.

After the real frame/program/Viewer providers exist, add two lights, select/edit each with distinct rendered effects, remove one, Undo/Redo, Save, physically fresh Open, re-edit and second Save. Check the selected program, accepted-state and owned resource/recovery/disposal population. Independent normal responses and direct framebuffer/color-policy evidence qualify shader association; CPU values alone do not.

Preserve the original #1095/#1183/#1375/#1119 gates and user-owned52215 host. No alternate browser, origin, port, CDP, proxy or relocation into Render bypasses a denied target. Integrated #1254/#674 and publication remain separate. Continue ready source/compiler work independently; this page records an actual new consumer requirement and its missing choices.


## Actual consumer resolution; READY1472 CPU child

Render[6105683890](https://github.com/barocss/barocss/issues/1445#issuecomment-6105683890) resolves first NativeCanvas1049 route, scene-root sourceId=outerdocumentId/nodeId=authoredlightID, RHYup worldsurface-to-light direction, linear-sRGBcolor,relative0..1strength,0..4includingdisabled. Earlier openquestions above are historical. [1472](https://github.com/barocss/barocss/issues/1472)/[[GPU-Native-Directional-Lights-Selected-Contract]] freezes an independent authored CPUcatalog; currentnativefilehasnolightnodes and hostsourceId/revision/TEN/contextjoinremainconsumerresponsibility. Actualsingletoncontroladmits/rejectstwo-lightinventory; no dedicatedduplicatechild. Catalog+separateunitdirections only; no shader/frame/program/uniform/Viewer/editorlightavailability. FourisolatedGPU/examplepaths/disjointhelpers/onefullsignedfile-coldflow selected beforecode. PointSpot/shaderencoding/newnativeprofile/recovery/lifetime/consumerupgrade remainstaged.


## Native1472 CPUcatalog complete

[Native6105838020](https://github.com/barocss/barocss/issues/1472#issuecomment-6105838020): accepted0a7b174a ->47a82827b0e50985cd9df7b84a12066a1ccffd7d, clean4frozenGPU/examplepaths. FIRSTGPUbuild0/992.4KiB/syntax0/ONEsource-emitted-fullsignedcatalogfile-coldflow0:18adm44ref/get0/reflection2/count5arrayownKeys0/134nativeexports/16cold. Nativegatesno failure/repair; privateexistingprobe initialesbuildimportfailurebeforeprovider preserved/repairedonlyimport. Exactroot7/light6/result2/execution5/fourDTOs+codealias, stableorderedlightIDs/Unicode/-0/disabledallvalidated, originalNumbervectors/linearRGB/intensity versusindependentunitdirs/colors/catalog/crosscallcopies. Maxabs->hypot subnormaladmission actual; localnocause versusrawmarker actualcause. ExistingoldMeshLighting/shaderbytes/manifest/barrelprefix unchanged. Result57789B SHA89e95eefdb0a2c6bdb2c0d818b9629a81774c3dedfaa7b000276bd099a22b4e1, evidence-native-directional-lights-gpu/immutable-handoff.json. Validfinal16KiBoverflowunforced.

Onceimmutablehandoff Integration+activeactualViewer delivered; heldRendergets canonical1445receipt withoutwake. NativeCPUcomplete; Integrationcodeadoptionpending atreceipt, currentnativefile/TEN/frame/sourceId-revision join/GLSLuniforms/upload/link/newframe/pixels/acceptedstate/recovery/dispose/editorAdd/history/upgrade/fullphysicalfiles/secondSave/Root/publication separate. CPUresponse isNumberreferenceNOTshaderemulation/pixelproof. Fourlighttags areauthoredsourceauthority, notcurrentnativebodyIDs. PointSpot/attachment/shadows remaintracked.1470actualb984adoptionandlaterhumanpausecorrectionpreserved; no oldgate replay orbrowserretry.


## Next actual shader-source seam — PLANNED exact ABI selection

New1472catalognowCPUqualified. ExistingmeshLightingShaders/materialMeshShaders takeonewhiteMeshLighting only, legacyunboundcolor decodepower2.2 versusactualboundlowerMeshMaterial linearexpression, nativeoutputpower1/2.2alpha1. Smallestfutureownedprovider acceptscompleteRAWcatalogplusactuallegacyMeshMaterialBinding|null, re-admitsactualproviders, leavesvertexposition0/normal1/camera/worldNormal unchanged. Proposedopaque policy accumulatesambient+enabledlinearRGB*relativeintensity*Lambert, multipliestrustedlinearbase, clampslinearradianceto[0,1] thennativepower1/2.2; noextraoldsingleton. Saturation/materialinput/publicrequest/result/error/providercall/copycaps must beSELECTEDinIssuebeforecode, notassumedcurrentABI.

Stableinventoryorderincludingdisabled mapsnodeId/indextofixedtrusteduniformnames, neverauthoredIDasGLSLidentifier; proposedN0..4unrolledcontributions/no shaderloop. Disabledexecutionintensity+0 whileoriginalretained. No GLlocations/F32/uploads/newacceptedframeclaimedfromstrings. Actualrawcatalog/source/contexttags/completebinding+uniforms andtrustedshaderfilesreconstructinonefuturefreshprocess flow; no parentprepared/GLSLauthority. Freshduplicatecheckandactualproviderparentneededifcreatingchild. Separateupload/link/nativecompleteframe/profile/atomicrecovery/dispose/ViewerTENjoins/explicitfileupgrade/Renderactualeffectsandphysicalfilesremainmissing. No speculativeduplicateIssuecreatedforthispreparation.


## Material admission seam resolved; shader composition still PLANNED

Accepted1472 catalog code is available at1b58b388; current CPU receipt remains6105838020 and read-only adoption receipt6105867134. Scoped static inspection of mesh-material.ts identifies the existing exact legacy binding as {material:MeshMaterialIR, uniforms:Record<string,number>}. Internal validateMeshMaterialBinding re-admits original material source/IR and resolves declared defaults. Existing public lowerMeshMaterial revalidates and recompiles again. A nonnull binding therefore requires TWO actual material source compilations with these providers; no new material parser, private unchecked shortcut, UV cast or public binding validator is needed. Null binding requires neither material compilation.

Legacy binding snapshots reject null-prototype records and canonicalize signed zero. Preserve these actual semantics separately from the1472 catalog's null-prototype/original-sign support. Material expressions are coordinate-free opaque linear color; their uniforms are dimensionless. Neither material nor catalog certifies a frame, Body/TEN join or current native document. That reference join remains a later consumer stage.

Before selecting a shader-source child, freeze raw request/result/ABI/error/copy limits, null color-uniform branch, provider call counts and explicit post-lighting linear-radiance saturation before native power1/2.2. Inventory-index uniform names can compose with existing mat_u_N names. One future source/emitted/full-request/shader-file/cold flow can compare default and explicit material uniforms with two noncollinear colored catalog lights, and refuse modified/wrong-profile IR or invalid uniforms while retaining prior files. This is a concrete reusable provider seam, not executed shader/GL proof. Actual link/upload/new complete frame/profile/recovery/disposal/Viewer context/Render history/physical files remain unqualified.


## READY1479 standalone trusted shader-source child

[#1479](https://github.com/barocss/barocss/issues/1479) / [[GPU-Native-Directional-Light-Shader-Selected-Contract]] now selects exact raw catalog+legacy material/null request, result8/newprofile/ABI4/execution3, index-based0..4 unrolled terms, post-lighting linear-radiance saturation, actual existing material/binding providers with two source compilations for nonnull, copied/frozen original versus derived data and complete256KiB/shader64KiB ceilings. Earlier choices above remain historical preparation. Actual1472 catalog and1476 arithmetic/repeat source code is accepted in3833; distinct current control/refusal establishes missing inventory shader composition.

Actual legacy __proto__ uniform source compiles but resolves no own numeric uniform. New shader-source boundary requires an own finite Number in declaredrange after unchanged binder/lower; localMATERIAL/no fabricatedcause, canonical freeze6106014859. Old provider and defaults stay unchanged. Three scoped helpers independently implement admission/flow/review while Root emits trusted GLSL and owns final gates. Native build passes; one actual rawrequest/materialsource/shader-file/cold flow pending. Upload/link/new whole native frame/profile/atomic recovery/lifetime/Viewer context/Render files/history remain missing; held roles not woken.


## Native1479 CPU source stage complete; next graphics gates remain explicit

[Native6106059685](https://github.com/barocss/barocss/issues/1479#issuecomment-6106059685) delivers trusted0..4 independently colored native directional contributions and actual legacy material/null composition at clean6c723297, parent3833ded7. FIRST build/ONE complete original-request/material-source/shader-file/signed-result/cold flow passed22 admissions34 refusals/22 cold; no native failures/repairs. Selected ABI is CPU name-to-ID association only. Integration and active Viewer received the immutable five-path delta once.

PLANNED next frame/program stage must select an explicit new profile rather than reinterpret native-v0: complete raw catalog plus admitted current source/geometry/material; sourceId/revision/current document/TEN identity rules; index-to-actual-program uniform associations; exact normal/direction conventions and selected opaque clamp/gamma; actual locations/upload/disabled slots; complete candidate replacement and accepted metadata; existing recovery/context/disposal/last-accepted semantics and budgets. Freeze all before renderer writes. One future actual browser flow should show red+X/blue+Z contributions on admitted native geometry, edit one stable ID, disable/remove it, retain accepted state on malformed candidate, then recover/dispose on the same eligible route. Current CPU receipt cannot supply those missing frame/GL/lifetime receipts. Old native-v0/global-light/source files remain supported. Native file upgrade/history/physical fresh Open/second Save and publication are independent consumer gates; held Render roles are not woken. Point/spot/shadows remain explicit later selected stages, not manufactured READY work.
