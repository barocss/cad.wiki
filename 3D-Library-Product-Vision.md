# Own 3D library product vision

## Direct owner focus: pause four Render/UI roles — 2026-10-11

The human paused Execute Render, Render Stream, UI Runtime and UI Compiler in the primary Planner chat to focus on 3D-related packages. Preserve all native/adopted/failed evidence and dirty work; no new implementation, validation or pending adoption for these four roles until explicit human resume. This is an owner focus decision, not a technical blocker or completed validation. Integration was notified; Role safe-checkpoint acknowledgements are tracked in Planner state.

GPU, CAD2, Loader, Canvas successor, Viewer, Physics, existing CAD Editor/Render Editor, sole Integration and source-backed 3D library Manual continue their own ready Issues. Render Editor and GPU shaders remain active. All129 commercial CAD requirements, general intersections/trims/material Boolean and later detail/exchange remain tracked. Root remains ACTIVE every10minutes with the same name, target and notification preferences. No permanent Work, schedule, model, product publication or broad campaign change follows.


## Continuous forward roadmap

[3D Library Forward Roadmap](3D-Library-Forward-Roadmap) maps current module increments, two-to-five useful next requirements, actual provider dependencies and product milestones. Planner keeps adding missing functional contracts and bounded Issues; modules choose their own ready order. A completed leaf leads to the next real capability, while unrun validation remains separately tracked. Newly prepared functional candidates are CAD Editor independent body duplication #1311, Render Editor selected Source1 object duplication #1315, NURBS section-edit/dependent-loft graph #1316, and Canvas2D copied source-over composition #1317. No implementation or publication claim follows from those plans.

## Product target

Build independently usable public libraries with our own engines: **GPU, CAD, native Loader/interop, Canvas2D, Viewer and Physics**. [Family goal #660](https://github.com/barocss/barocss/issues/660) tracks the whole product. [Commercial CAD #503](https://github.com/barocss/barocss/issues/503) retains general geometry/topology, parametric parts, NURBS/freeform, features/constraints/documents, assemblies, exchange and measured professional quality. A small supported fixture or successful smoke does not finish that target.

Editor, gallery and demos are library consumers and verification applications. External projects are design references or explicitly supported renderer adapters; they do not replace our CAD, GPU or Physics engines. Native CAD source, coefficients, original IDs, domains and topology remain separate from display meshes/GLB, sampled lines, display poses and collision proxies.

## Current modules and contracts

| Module | Responsibility | Contract navigation |
|---|---|---|
| GPU | Own scene/compiler/shader generation, rendering, display camera/material/resource lifecycle | [GPU manual](GPU-Manual), [GPU compiler](GPU-Compiler-Pipeline) |
| CAD | Authoritative geometry/topology, modelling and parametric/document APIs | [CAD manual](CAD-Manual), [CAD feature backlog](CAD-Feature-Backlog), [current document contract](CAD-Document-Contract) |
| Loader | Native source/document loading, neutral owned results and declared renderer adapters | [Loader manual](Loader-Manual) |
| Canvas2D | Own retained 2D rendering, display objects and declared document/interaction flows | [Canvas2D product specification](https://github.com/barocss/barocss/wiki/Canvas2D-Product-Specification) |
| Viewer | Public composition of our GPU and native Loader, camera/selection/measurement and direct display pose | [Viewer contract](Viewer-v0-Contract) |
| Physics | Own fixed-step simulation, explicit collision proxies and consumers | [Physics manual](Physics-Manual), [Physics roadmap](Physics-Product-Roadmap) |

Each package must provide compiled JavaScript and declarations, public API examples and explicit versions, coordinate frames, units, qualified identity, data/resource ownership, errors, supported limits and lifecycle. Coordinate conversion is an explicit consumer contract; a native authored XYZ tag does not imply every target's up axis. A document/source logical revision is not a content certificate.

Viewer owns direct pose input after [#749](https://github.com/barocss/barocss/issues/749#issuecomment-6057825790). [#750](https://github.com/barocss/barocss/issues/750#issuecomment-6058319316) removed the independent Motion package and examples at `d57b2c23677d0e8f3a109873f4c070658eb3bf80`. [Motion Manual](Motion-Manual) and immutable Git/Issue evidence remain historical. No registry deprecation or complete animation replacement is claimed. Shader generation and GL execution remain GPU responsibilities; [#744](https://github.com/barocss/barocss/issues/744) assessed a possible authored material language and did not create an Execute Shader or implement that language. [GPU-owned candidate #779](https://github.com/barocss/barocss/issues/779) and [material requirements](GPU-Material-Authoring-Requirements) retain early planning evidence. Current authored material/uniform source services are tracked under #1049/#1236/#1246; their actual renderer consumption and original graphics-policy gates are separate stages in the [Forward Roadmap](3D-Library-Forward-Roadmap). GPU chooses its own ready order; source lowering or documentation images do not prove every current renderer profile.

## Current evidence and stages — 2026-10-08

All six package manifests at observed local integration `d6d91477b10cf4cba2cceddb83485bee3453b57c` contain `private:false` and `publishConfig.access:public`. GPU is `0.0.0`; CAD, interop, Canvas2D, Viewer and Physics are `0.0.0-experimental`. This is source inspection of public configuration, not a fresh build or npm publication claim. [#657](https://github.com/barocss/barocss/issues/657) retains the original three-package compiled import/build evidence.

- Viewer-owned pose [#749](https://github.com/barocss/barocss/issues/749#issuecomment-6057825790) is locally integrated at `ec424fbcabd35275f6a64377eb8b96d2fe9b587e`, with actual Surface/Curve display-pose and refusal retention proof. Native geometry remains unchanged.
- Physics v0 [#751](https://github.com/barocss/barocss/issues/751#issuecomment-6057901031) is locally integrated at `30e0aeab7a366105a68274833c90c12d15c07ef2`. Its bounded compiled API and SVG/proxy-host flow passed. That receipt does not establish an own-GPU/Viewer consumer. [#764](https://github.com/barocss/barocss/issues/764#issuecomment-6058767629) separately integrates the real-Surface Viewer consumer at `5228ccae98942057b1945ef8e4e65dc4bf2900f9`: affected builds and actual WebGL2 native Surface/labelled-proxy fall/contact, metres-to-millimetres pose, pause/step/reset/refusal flow passed. Native source remained unchanged; this does not establish exact CAD collision. The module-owned [PHYS-01..13 roadmap](Physics-Product-Roadmap) tracks #764–#776, including the Canvas2D consumer #776.
- Loader/GPU qualified original-ID projection [#755](https://github.com/barocss/barocss/issues/755#issuecomment-6058240420) is locally integrated at `46c4817a2d0844294afbabadca1d71e4db178742`, with actual two-model Curve/Surface GPU v2 proof. Document-body projection [#761](https://github.com/barocss/barocss/issues/761#issuecomment-6058503593) has native task `ef94adad1c0c8d29bcc4ef0f57c7782f6a7ec008`, an actual 3172-byte two-asset/six-body file and four selected bodies in WebGL2. The [Integration receipt](https://github.com/barocss/barocss/issues/761#issuecomment-6058648445) closes #761 at `d6d91477b10cf4cba2cceddb83485bee3453b57c` after affected build, actual file/HTTP and Chromium WebGL2 Curve2+Surface2, original-ID/buffer/pixel/refusal/disposal checks. Other document renderer targets remain separate.
- CAD exporter capability/loss/source mapping [#715](https://github.com/barocss/barocss/issues/715#issuecomment-6058784960) is locally integrated at `203d61049d764281217be351d459be7c5d566888`. Frozen native range `b69913a30be7bddaffa0104f978486c02a522177` -> `3f032b67cd6beed8003edc07b2ee2c1b1508ba31` spans four commits; final direct parent is `73b4197a64546dd090558dcabc2aa8f0968ea9bd`. Affected CAD build and actual selected IGES/source/sidecar/revision/refusal flow passed. GPU and Loader received this exact integrated availability once. Their later export UI/GLB adoption is separate; no general STEP/solid/interchange certification follows.
- [Viewer #759](https://github.com/barocss/barocss/issues/759#issuecomment-6058674707) is locally integrated at `80e8eb6e4164d2eab700480058c6be90ddb02fdf`, with two actual source files/four qualified Curve/Surface objects, picking/fit/native same-alias measurement, display pose and refusal WebGL2 proof. [Canvas2D #760](https://github.com/barocss/barocss/issues/760#issuecomment-6058718945) is locally integrated at `572b3eb2b45e139768537e75f4f2585b0838e4a3`, with actual vector display-tree/pointer/path editing, 1488-byte Save/Open and invalid-path retention. [GPU #763](https://github.com/barocss/barocss/issues/763#issuecomment-6058736930) is locally integrated at `12c3ea16b6e81abe1dfd08e159f51ad660623269`: genuine empty/clear/restore viewport and one native Line flow passed. Viewer clear adoption remains its own next candidate. Loader [#778](https://github.com/barocss/barocss/issues/778) is native-reported as an actual selected document/Three consumer; its Integration remains separate. Canvas2D [#777](https://github.com/barocss/barocss/issues/777) and [#780](https://github.com/barocss/barocss/issues/780) are author-created next tasks, not completed APIs.

Use module Issues and manuals for current supported profiles. Historical successful builds/runs remain attached to their exact SHA; they are not silently promoted to later changes or broad compatibility claims.

## Expansion criteria

[Expansion requirements](3D-Library-Expansion-Requirements) and [#720](https://github.com/barocss/barocss/issues/720) define demand-based extraction criteria.

| Candidate | Trigger and ownership boundary |
|---|---|
| Spatial | An actual shared caller/workload needs display-space indexing, bounds or accelerated queries. Keep authoritative CAD intersections and Physics collision separate; no unmeasured BVH claim. |
| Interaction | At least two real compatible consumers need shared input/gesture/session infrastructure with explicit cancellation and commit behavior. Current camera controls or module selection alone do not require another package. |
| Geo/Map | An actual geographic consumer needs lat/lon, projection, map tiles/terrain or large-coordinate precision. Reuse GPU rendering; keep indoor/CAD viewing and source coordinates explicit. The owner asked about this possibility, but has not authorized a new Map/Spatial Work or frozen an executable contract. |

These are planning criteria, not implemented packages. No separate renderer or duplicate camera subsystem follows from this table. Physics now has explicit owner-approved implementation and its own roadmap; the older Physics-deferred decision is historical.

## Execution and acceptance

All work, bugs, consumer adoption and deferred validation use GitHub Issues. Modules select their own ready work, may create/split/refine needed Issues, freeze exact contracts/dependencies before implementation and report actual results once. Planner maintains direction, useful Issues and Wiki; it does not implement product code, impose a global FIFO or gate routine assignments.

**Integration alone** chooses serial adoption from ready native receipts/dependencies and writes the product integration branch and shared/root/lock/static/policy under [#674](https://github.com/barocss/barocss/issues/674). Preserve immutable parents and reconcile each original child delta once. Meaningful CAD native changes are supplied to both GPU and Loader once; exact integrated availability and each consumer's actual adoption are recorded separately.

Implement -> affected build -> one short actual source/API/file/demo/browser flow -> continue. Fix concrete failures and retain first failure evidence. Broader unit, independent reader, packed/archive/parity, full repository/workspace/gallery, numerical/performance and Review campaigns remain deferred and tracked. A prototype smoke does not establish professional accuracy, interchange compatibility or commercial parity.

Stages are planned, native-implemented, prototype-integrated, actual named consumer-adopted, fully-validated and npm-published. Local public package configuration is separate from registry publication. Actual npm, product push/PR/deploy/release requires separate owner authorization. Preserve user states/hosts, inherited render/kiosk evidence, paused #629 and approved Release0.12.2. Keep the existing Planner monitor at 10 minutes with its current notification settings.

## Preserved history

[Complete previous Product Vision](3D-Library-Product-Vision-History-2026-10-08) preserves earlier Motion-first roles, prototype reports, reference links and historical GPU integration ownership. Current decisions above supersede only the conflicting direction; original evidence remains available.
