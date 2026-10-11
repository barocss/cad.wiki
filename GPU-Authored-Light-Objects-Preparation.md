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
