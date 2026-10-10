# CAD Editor Product Roadmap

## Latest owner requirement — commercial product UX

Both editors target commercial authoring products. Follow [Commercial Editor UI and UX Contract](Editor-Commercial-UX-Contract): refined task UI, complete staged feature/interaction inventory, contextual Help for explanations, honest capability status, stable viewport/focus and actual error recovery. packages/ holds reusable modules; apps/cad-editor and apps/render-editor are the full shadcn applications. Maintain references to established editors as design research. Current functional milestones continue; broader validation remains separately deferred.

Status: owner-authorized roadmap published before startup Issues and Work creation; commercial UX requirement added 2026-10-10. Implementation acceptance requires actual receipts.

## Product and authorization

Build a reusable `@barocss/cad-editor` module and a real shadcn application at `apps/cad-editor`. The owner authorized this new package and a new Execute CAD Editor lane. The reviewed Wiki was published first at aa762e6cfc1a396b6a54b464bbad3bef6e72cdc0. The owner-authorized CAD Editor Work is active. Current native and integration receipts are recorded below.

The full target is a commercial CAD authoring application using our own CAD, GPU and Viewer engines: parametric parts, native sketches and constraints, NURBS/freeform construction, topology, assemblies, exchange, drawings and measured reliability. The first prototype is a bounded native Surface editing workflow. Its completion does not complete the full target.

Package paths are `packages/barocss-cad-editor/**`. Application paths are `apps/cad-editor/**`. These two paths belong to the new CAD Editor lane. There is no `examples/cad-editor` startup. Existing `examples/cad-preview`, its live hosts/artifacts and paused #629 remain preserved under their existing owners. A new package is not an implicit transfer of old GPU editor ownership.

The separate rendering editor application is `apps/render-editor`. Its lane owns render authoring. Both applications use reusable editor modules and shared native engines. A CAD editor changes authored geometry/feature/assembly data. A rendering editor changes render intent, materials, lights, cameras and declared scene composition. Their input adapters may consume the same native documents.

## Boundaries and module entries

| Layer | Responsibility | Authority |
|---|---|---|
| `@barocss/cad` | Geometry, source compiler, native editing, solvers, topology, feature/assembly evaluation, native file validation/serialization | Native authored input and actual native results |
| `@barocss/cad-editor` root | Pure session/controller, accepted document, pending raw fields, selection, revision checks, bounded history, candidate preparation and file serialization | Current authoring transaction and original native documents |
| `@barocss/cad-editor/react` | Reusable React mount component, inspector primitives and Viewer bridge; explicit props, callbacks and lifecycle | Session state and module-owned display resources |
| `apps/cad-editor` | Application shell, full menus, routes/workspace composition, file picker/download, sample fixtures, host policy and evidence flow | User workflow and host resources |
| Viewer/GPU | Display admission, camera/selection/projection, rendering and resource ownership | Derived display state, not authored geometry |
| Optional Physics | Explicit simulation preview, declared proxies/units and lifecycle | Simulation state, separate from native CAD edit state |

The package root imports no React, browser globals, DOM, Viewer, GPU or CSS. It can be imported by a Node consumer. The React entry uses existing React/shadcn patterns and Viewer public APIs. It does not contain a geometry kernel, copied source parser, copied tessellator, local constraint solver or rendering kernel.

The React component does not own the full application menu, file picker, download implementation, route definitions or sample projects. The app supplies those. Package callbacks expose requests such as Apply, errors and accepted-state changes without embedding host transport.

### Source development and compiled artifacts

`@barocss/cad-editor` is public-configured local `0.0.0-experimental`: `private:false`, `publishConfig.access:public`. This is package configuration, not npm publication.

The complete development export map is:

| Entry | Development target | `publishConfig` target |
|---|---|---|
| `main`, `types`, `.` | `./src/index.ts` | `main:./dist/index.js`, `types:./dist/index.d.ts`; root import/types use those compiled files |
| `./react` | import/types `./src/react/index.tsx` | import `./dist/react/index.js`, types `./dist/react/index.d.ts` |
| `./styles.css` | `./src/styles.css` | `./dist/cad-editor.css` |

Declare every entry in both maps. Do not leave React or CSS pointing at source in `publishConfig`. Compiled files are explicit build artifacts. Default workspace imports remain source-first. The app imports `@barocss/cad-editor/react` and `@barocss/cad-editor/styles.css` through public entries. A compiled checkpoint resolves the complete published map explicitly and consumes actual JS/types/CSS. It does not require packaging, archive installation or npm publication.

Use the installed React19, Radix/shadcn, Vite, Tailwind and TypeScript runtime/version family already present in `examples/cad-preview/package.json`. Keep React/ReactDOM as declared peer dependencies for the reusable React entry. Declare actual CAD/Viewer module dependencies; GPU remains the Viewer backend unless a later scoped bridge needs a direct public GPU import. Integration alone changes common root/workspace/lock data. New runtime installation is not a first milestone requirement.

CSS is scoped to the editor component. App-level layout and route styling belong to the app. Keep original shadcn source headers and license notices when adapting primitives. Reuse existing components and interaction patterns; do not create another UI library or take an existing file from its owner.

## Native, accepted, pending, history and file authority

1. Native source text, canonical document/asset/body IDs and revisions are authored authority. A compiled Model, mesh, pixels, query result and runtime cache are derived.
2. Accepted session state changes only after the complete native candidate and its declared display admission succeed. Raw pending fields remain distinct until Apply or Discard.
3. A session selection is qualified by document revision, asset revision and body identity. Pole indices refer to a particular accepted Surface grid. Open, accepted geometry replacement or grid change invalidates old selection/query bindings.
4. History records accepted authored content. Camera, hover, approximate picking, query overlays and simulation frames do not create native modeling history. Undo/Redo restores authored content with fresh native revisions; it does not revive stale references by decrementing revisions.
5. Save serializes the accepted native file through the appropriate CAD serializer. Pending fields, display meshes, camera, runtime resources and derived reports are excluded. Host UI states what was downloaded; browser download initiation is not a proof of filesystem persistence.
6. Open uses actual CAD strict parsers and validators. It preserves all admitted native objects, assets, body records and source text. A supported selected object does not authorize dropping unselected objects.
7. Current canonical `CadDocumentV1` is `profile:direct-geometry`; `features`, `parameters`, `constraints`, `placements` and `derivedCaches` are empty. Feature/Sketch/Assembly authoring uses its actual separate native file contract. A future common project envelope must be an explicit native contract, not extra fields silently inserted into document1.
8. Native assembly poses, editor display poses and Physics states are different records. A display scale or move does not edit native dimensions, a part definition or assembly references.

## Coordinate and display contract

Native files keep `length:mm`, canonical `angle:rad`, `nativeFrame:authored-xyz-no-axis-conversion` and all original coordinates/parameters. Assembly files retain their actual `mm`/`deg` contract separately.

For the first milestone, the app explicitly adopts the existing Viewer assertion `basis:authored-xyz-matches-rhyup`: authored XYZ maps to the same right-handed target XYZ. It displays native axis labels and makes no imported Z-up certification. No hidden axis swap, source edit or object-pose rotation follows from Open.

Use `Viewer.mmToSceneUnit:0.01`. Document projection options use `unitsPerMillimeter:1`, so native packet coordinates remain raw mm. Viewer applies the one display scale. Check actual packet/display buffers and query coordinates rather than inferring a conversion from option names.

The old private CAD preview compositor maps Z-up XYZ to `[x,z,-y]`. Current `Viewer.loadDocument` has no public document axis-map option. Do not copy that private transform and call it Viewer native-document support. A later explicit workplane/Z-up display contract belongs to the Viewer/GPU API owner and requires actual native/display/query/selection receipts. It does not block the first identity-basis workflow.

Screen hits and sampled triangles are approximate display observations. Native pole editing uses exact authored U/V indices. A pole is not a point on the Surface. G0/G1/G2, closed Shell, Solid and manufacturing quality each need their own native evidence.

## Evidence and completion types

| Status | Required evidence | Claims still separate |
|---|---|---|
| Candidate | Roadmap ID, actual gap, owner, existing dependencies and a bounded user flow | API or implementation availability |
| Contract frozen | Exact paths/API/DTO/version/units/limits/failure/file/ownership and commands | Successful execution |
| Module complete | Clean immutable package/app delta, affected build and actual interactive/file flow | Local Integration or unrelated target support |
| Locally integrated | Exact once-only adoption and merged-head build/short actual flow | Publication, broad quality or release |
| User workflow complete | Actual native edit, accepted display, genuine file Save/Open and re-edit, with failure retention | Whole commercial CAD completion |

Source inspection, author receipt, Integration receipt, real browser behavior and package publication are distinct. Preserve initial failures and exact supported limits. Broad suites, independent readers, packed/archive/parity/full-repository and release campaigns remain deferred unless separately authorized.

## Stage 1 — Foundation and canonical Surface editing

Dependencies are available: #619 Surface editing, #712 canonical document1, #713 references and current Viewer document admission. Reuse existing draft/accepted/history and shadcn patterns from the old workspace through owned adaptations.

| Candidate | Dependency and bounded scope | One observable user flow |
|---|---|---|
| CE-F01 — New module/app and native Surface edit | READY providers; full first milestone contract below | Open two-object canonical file, edit Surface pole, Save/Open and edit again while the Curve remains unchanged |
| CE-F02 — Keyboard authoring and draft transitions | CE-F01 session/component; existing native index edit | Select U/V in the inspector, stage fields, change selection through Apply/Discard/Cancel, then Escape a pending action |
| CE-F03 — Explicit selected-body inventory | Existing document1 and Viewer selected1..4-body admission; full source preservation | Load up to the native document limit, select a bounded display subset, edit one admitted Surface and retain every unselected asset/body |
| CE-F04 — Modeling history and file dirty identity | CE-F01 accepted snapshots and native revision policy | Edit, Undo, Redo, download, edit again and reopen; camera changes leave modeling history/dirty identity unchanged |

Stage completion is an independently usable reusable module and real app with native multi-object file preservation. It is not a general Part document or assembly editor.

## Stage 2 — Real parametric feature graphs

Use real authored graph nodes and dependency references. Existing scene labels such as Rectangle/Extrude are not a general feature graph. Use #903/#915/#922/#927 native APIs and their native serializers. Viewer Shell adoption #998 is planned; current public GPU Shell renderer is separately available.

| Candidate | Dependency and bounded scope | One observable user flow |
|---|---|---|
| CE-P01 — Boolean/extrusion graph parameter editor | Native #903/#915/#927; actual selected Shell display contract | Open authored graph, change one length parameter, rebuild selected outputs, Save/Open and change it again |
| CE-P02 — Feature lifecycle and explicit repair | #922 native create/upsert/remove transactions | Remove a referenced feature with explicit same-transaction repairs; refuse missing repairs without changing accepted graph |
| CE-P03 — Shared-result fanout tree | #927 plural extrusion results; qualified selected-output display | Edit a shared Boolean region and observe all selected dependent extrusion leaves with their own IDs/distances |
| CE-P04 — Mixed feature/reorder/suppression workflow | FUTURE native #533/#551 contract where current graph lacks the operation | Reorder or suppress an admitted native feature, Save/Open and obtain the declared dependent results; unsupported native operation stays unavailable |

The app may consume current GPU `mountBooleanShellScene` through a reusable display bridge after its explicit contract is frozen. It must not fabricate Surface packets from Shell triangles. A future public Viewer Shell mode has its own #998 acceptance. Module authors choose which real ready display path to adopt.

## Stage 3 — Sketches and constraints

| Candidate | Dependency and bounded scope | One observable user flow |
|---|---|---|
| CE-S01 — Native line/polyline/rectangle sketch editing | #583/#805 authored Sketch APIs, current public Curve display | Add and edit authored points, retain profile/point bindings, Save/Open and edit the same point |
| CE-S02 — Native circle/arc profiles | #587/#609 native arc intent, actual Curve preview | Change radius/center with native IDs and original parameters retained, Save/Open and restore an invalid draft |
| CE-S03 — Driving dimensions and linear constraints | #558/#559 actual solver; freeze its explicit mapping to authored Sketch intent | Apply an admitted constraint/dimension, show real degrees of freedom/residuals, and refuse a contradictory edit atomically |
| CE-S04 — Drag constrained geometry/workplanes | FUTURE #532/#531 native drag/rollback and workplane contracts | Drag an admitted native constrained point on a declared plane; failed solve restores accepted sketch and file |

Do not turn a standalone solver result into authored Sketch constraints without a real mapping contract. General angle/tangent constraints and arbitrary workplanes remain native engine work where missing.

## Stage 4 — NURBS/freeform controls and analysis

| Candidate | Dependency and bounded scope | One observable user flow |
|---|---|---|
| CE-N01 — Curve poles/weights and Surface grid controls | #804/#619 edit APIs; explicit current display admission | Edit original coefficient indices/weights and reopen the exact source; representation edits do not claim topology edits |
| CE-N02 — Refine/split/reverse with provenance | #686/#620/#622/#672/#694/#839 supported subsets | Run one admitted operation, inspect original/result domains and source lineage, Save/Open the operation output and re-edit |
| CE-N03 — Native derivative/curvature inspection | #971/#984 native D2/curvature; #1009 real GPU precedent | Query actual native parameter, show original-unit derivatives/curvature and honest singularity/continuity refusal |
| CE-N04 — Constructed freeform sections/endpoint constraints | #1014 actual rational ruled alignment; #1026 only after its native availability; #952 limits stay | Edit section/endpoint constraints, build the real native Curve/Surface, retain authored recipe where provided and save/rebuild its exact result |

General rational fitting, periodicity, transported sweep frames, guides, boundary fill and global G1/G2 quality remain #537/native roadmap work. UI controls appear only for declared actual native operations.

## Stage 5 — Native topology and assemblies

| Candidate | Dependency and bounded scope | One observable user flow |
|---|---|---|
| CE-T01 — Qualified Face/boundary adjacency inspection | #1013 native receipt and later exact Integration availability | Select actual source-qualified Face boundaries, build admitted exact adjacency, inspect opposite uses/free boundaries and reopen proof without welding |
| CE-A01 — Assembly instance hierarchy and pose edits | #863/#876 native assembly APIs; Viewer #997 actual admission or another frozen public bridge | Edit one native instance pose/reparent, retain shared part geometry, Save/Open and inspect local versus assembly-space points |
| CE-A02 — Shared part source replacement | #1015 native author complete, exact Integration availability required; #997 target adoption separate | Edit one shared part, provide every fresh reference repair, update all affected instances, Save/Open and re-edit while unrelated parts/poses remain |
| CE-A03 — Native mates/Body editing | FUTURE #538 mates and #535/#536 Body/trim/sewing contracts | Apply one admitted mate or topology edit with native freedom/failure/reference diagnostics; render and reopen the real native result |

#1015 author parent `1362632877a736642ee6782f82f23b464dba0098` → child `b4561ba5d9547da03a456b30a3c28566f48dc578` has an actual four-family/29-refusal native receipt. Public names are `replaceCadAssemblyPart` and `validateCadAssemblyPartReplacement`. This is same-identity embedded source replacement with explicit repairs. It is not hidden topology matching, a mate solver or renderer adoption.

Viewer #997/#998 are planned public consumer contracts, not current `loadAssembly`/`loadShellScene` exports. They do not block Stage1. No CAD-editor implementation should create those APIs locally and claim the Viewer supports them.

## Stage 6 — Exchange, engineering and drawings

| Candidate | Dependency and bounded scope | One observable user flow |
|---|---|---|
| CE-X01 — Export capability and loss review | #715 `getCadDocumentExportCapabilities`, `inspectCadDocumentExport`, `exportCadDocument` | Select original bodies, review supported/lost data, download actual declared export and retain original native document |
| CE-X02 — Native import and source/entity association | FUTURE #539 native import subset | Open a declared external file, inspect actual units/entity mapping/loss, save native result and re-edit an admitted object |
| CE-E01 — Native engineering properties | #857/#859/#931/#993/#1012 availability by supported profile | Change real geometry, query native length/area/construction mass/inertia and preserve units/source revisions; no proxy-as-Solid claim |
| CE-E02 — Revision-bound drawings/sections | FUTURE #540 drawing/section DTO and native projection contracts | Create one admitted sheet/section, change source revision and show explicit current/stale references before update/export |

Independent exchange readers and engineering certification are separate authorized quality gates. Display GLB/STL results must state their approximation and history/topology loss.

## Stage 7 — Recovery, accessibility and measured scale

| Candidate | Dependency and bounded scope | One observable user flow |
|---|---|---|
| CE-R01 — Accepted-state recovery/autosave | #530/#541 explicit recovery record/persistence contract | Recover a real accepted native revision after a host restart; incomplete pending fields are distinguished from saved authority |
| CE-R02 — Resource/context lifetime | Actual Viewer/GPU recovery contracts and current module state | Remount the editor, replace documents, dispose twice and recover context through declared APIs while original native files remain |
| CE-R03 — Accessible/compact authoring | Current stage controls and shadcn keyboard/focus pattern | Complete the same native edit/file workflow through keyboard and compact panels with named status/error feedback |
| CE-R04 — Measured larger documents/assemblies | #541 model-size/measurement contract; native/display caps explicit | Open a fixed larger admitted model, record latency/memory/budget failures and retain accepted state; request a scoped native capacity change only from the actual limit |

This stage produces measured evidence. A larger fixture, closed Issue count or code volume is not commercial acceptance.

## First milestone CE-F01 — Frozen vertical scope

### Owned files and UI/host split

The first implementation Issue freezes this exact owned set, allowing new files only under these package/app subtrees when named in the contract:

```text
packages/barocss-cad-editor/package.json
packages/barocss-cad-editor/README.md
packages/barocss-cad-editor/LICENSE
packages/barocss-cad-editor/tsconfig.json
packages/barocss-cad-editor/vite.config.ts
packages/barocss-cad-editor/src/index.ts
packages/barocss-cad-editor/src/session.ts
packages/barocss-cad-editor/src/types.ts
packages/barocss-cad-editor/src/react/index.tsx
packages/barocss-cad-editor/src/react/cad-editor.tsx
packages/barocss-cad-editor/src/react/viewer-bridge.ts
packages/barocss-cad-editor/src/react/surface-inspector.tsx
packages/barocss-cad-editor/src/react/ui/**
packages/barocss-cad-editor/src/lib/utils.ts
packages/barocss-cad-editor/src/styles.css
apps/cad-editor/package.json
apps/cad-editor/README.md
apps/cad-editor/tsconfig.json
apps/cad-editor/vite.config.ts
apps/cad-editor/index.html
apps/cad-editor/src/main.tsx
apps/cad-editor/src/app.tsx
apps/cad-editor/src/file-actions.ts
apps/cad-editor/src/components/**
apps/cad-editor/src/styles.css
apps/cad-editor/fixtures/canonical-surface-and-curve.cad-document.json
apps/cad-editor/flows/canonical-surface-flow.mjs
```

The package supplies an embedded viewport/inspector component. The app supplies document menu, file actions, document/body tree shell, routes and the real fixture. It owns an independent Vite host and no existing gallery/workspace URL. First package name `@barocss/cad-editor`; app name `@barocss/cad-editor-app`.

Primary owns `package.json`, barrel/types, package build config, CSS integration, app wiring and final combined result. At most two helpers may work: one owns pure `session.ts`/session types proposal, one owns React component/Viewer bridge/inspector. Primary owns the app host/file flow. Helpers are not alone, preserve other changes, coordinate shared types through the primary and run no independent runtime campaigns. All use `gpt-6.1-sol/high`. Integration is the sole writer of shared root/workspace/lock and serial adoption paths.

### Proposed editor APIs — not existing exports

The first Issue adopts these proposed names and DTOs or records an explicit pre-code contract adjustment. Do not present them as existing engine APIs.

- Root `createCadEditorSession(initialDocument: CadDocumentV1)` returns an owned session.
- Root types: `CadEditorSession`, `CadEditorSnapshot`, `CadEditorSurfaceSelection`, `CadEditorCandidate`, `CadEditorError` and bounded `CadEditorDiagnosticCode`.
- Session methods: `getSnapshot()`, `subscribe(listener)`, `selectSurfacePole(selection)`, `stageSurfacePoleField(field,rawText)`, `discardPending()`, `prepareApply()`, `prepareOpen(text)`, `prepareUndo()`, `prepareRedo()`, `acceptCandidate(token)`, `cancelCandidate(token)`, `serializeAccepted()`, `markDownloaded(token)` and `dispose()`.
- Selection: `{bodyId,uIndex,vIndex}`. The session derives and retains document/asset revisions, asset/geometry IDs and accepted grid association. Callers cannot substitute a geometry ID alone.
- Candidate: a copied current `CadDocumentResult`, operation kind and session-issued opaque token. The session retains the authoritative candidate privately. Tokens are never serialized. Candidate preparation changes no accepted state/history.
- React `CadEditor` props: `{session,displayOptions,onError?,onAccepted?,className?}`. Host owns the session. Component mount owns exactly one canvas, one Viewer and its controls/listeners. Unmount disposes those once and leaves the caller session usable. Session disposal is a host action.
- Component callbacks contain copied current snapshots/errors and no renderer handle. Root import has no React/DOM/CSS side effect.

Proposed editor diagnostic codes are `INPUT`, `UNSUPPORTED`, `BUDGET`, `STALE`, `NATIVE`, `DISPLAY`, `FILE`, `REVISION` and `LIFECYCLE`. Messages are bounded to1024 characters. Retain causes only from actual reached native/parser/Viewer calls, with document/body/field context. A stale candidate or unsupported editor profile is not a native kernel failure. Disposal is idempotent; later mutating calls refuse `LIFECYCLE`.

Staging accepts field `xMM|yMM|zMM|weight`, raw string<=128 characters, on one current selected pole for CE-F01. Empty/nondecimal/nonfinite values fail on Apply. Parse trimmed decimal/exponent notation only; preserve negative zero. Native XYZ values have abs<=10000mm; weights1e-6..1e6. Canonical metadata/identity edits and multi-pole drag are outside CE-F01.

### Native file and multi-object limits

CE-F01 admits exactly one canonical document1 with two assets and two body records: one asset's original Source0 Model contains one editable Surface; the other contains one unaffected Curve. Both bodies stay in the file and display inventory. The Curve is read-only in this milestone.

Surface profile: actual #619 degreeU/V1..3, grid axes2..16, total<=256, original/generated XYZabs<=10000mm, native positive weights1e-6..1e6, original native clamped domains. Surface ID must satisfy actual #619 ASCII<=48 admission. First Curve display profile is degree1..3, poles2..16 and at most8 native spans, within current sample0 admission; the fixture uses a genuine two-pole Line. Source0 allows no construction nodes in either asset. Other valid native profiles are explicitly unsupported by this first editor milestone and refuse whole Open, rather than being dropped.

File UTF-8 bytes and code units<=524288. Each original source bytes/code units<=262144; the complete file limit also applies. Check File size before reading and computed UTF-8/text limits before actual `parseCadDocument`; use the native strict parser, not a permissive app JSON replacement. The full result must pass `createCadDocument`/`validateCadDocumentResult`. Original document/body/asset order, names, IDs, source frame, units and untouched Curve source/revision remain exact.

Save format is the native `barocss-cad-document` version1 direct-geometry file, serialized by actual `serializeCadDocument`, with suggested extension `.cad-document.json`. No editor envelope or camera/cache fields are inserted. The fixture must be an actual admitted canonical file with a nonplanar weighted3x3 Surface and a separate visible native Line. Source asset IDs and body IDs are distinct and stable.

Freeze the fixture as document `cad_editor_fixture`, initial document/asset revisions0, asset IDs `surface_asset`/`curve_asset`, body IDs `surface_body`/`curve_body`, geometry IDs `surface_fixture`/`reference_line`. Surface degrees2/2 and both knots `[0,0,0,1,1,1]`; control rows `[[[0,-0,0],[0,20,3],[0,40,0]],[[30,0,5],[30,20,18],[30,40,5]],[[60,0,0],[60,20,3],[60,40,0]]]`; weights `[[1,1,1],[1,1.5,1],[1,1,1]]`. The Curve is degree1 with knots `[0,0,1,1]`, poles `[[-15,-10,-5],[-15,50,-5]]`, weights `[1,1]`. Each asset is one actual Source0 Model with one geometry object. Original signed zero remains in Surface source. The app file fixture, actual CAD parser and the browser flow use the same genuine file bytes.

First edit selects U1/V1: Z18→24mm and weight1.5→2. Independent tensor-Bernstein evaluation at u=v0.5 gives `[30,20,70/9]` before and `[30,20,56/5]` after. After genuine download/Open, edit Z24→28 with weight2; the expected point is `[30,20,64/5]`. Compare actual native vectors with local tolerance1e-8mm and retain the actual coefficients/source bits separately. The unaffected Curve at t0.5 is `[-15,20,-5]` throughout. No sampled-screen point substitutes for these original native queries.

### Exact existing calls and transaction sequence

Existing CAD calls are `parseCadDocument`, `createCadDocument`, `validateCadDocumentResult`, `serializeCadDocument`, `editSurfaceControlNet`, `createCadGeometryReference`, `resolveCadGeometryReference` and `queryCadDocumentPoint`. Existing Viewer calls are `createViewer`, `loadDocument`, `attachPointerControls`, `attachKeyboardControls`, `selectGeometry`, `getState`, `readPixels` and `dispose`. Verify their actual signatures at the immutable implementation parent. No public `loadAssembly`/`loadShellScene` is assumed.

1. Resolve the selected Surface through accepted body/asset binding and original compiled asset. Hold pending raw fields separately.
2. Apply parses the selected pole fields, calls actual `editSurfaceControlNet` once and retains its complete source/model/provenance. Do not text-replace a coefficient inside arbitrary source. The result is the actual one-Surface source for the edited asset.
3. Use actual changed-field provenance. A true bitwise no-op clears pending without native revision/history changes. An effective edit advances document revision exactly+1 and edited asset revision exactly+1. Preserve all other document fields, body records and the entire Curve asset/revision/source. Unsigned native revision cap2147483647; overflow refuses atomically. Recreate the full native document with `createCadDocument`.
4. Prepare a candidate with its base session generation. The React bridge calls `Viewer.loadDocument` on the complete candidate. Native and display admission failures keep accepted document, pending draft, saved-file identity, history, selection binding and prior frame.
5. Only successful presentation permits `acceptCandidate(token)`. Reject stale/superseded tokens. The bridge restores the currently accepted presentation if its own stale-token commit is rejected after display; any restoration failure is an explicit failed display state, never a false accepted edit. Host event handling must not commit a second candidate during the same admission.
6. On success, commit the whole accepted native document, record one authored history state, clear applied pending fields and invalidate stale query/pole bindings. Re-select the admitted pole using the new accepted revision.
7. Save captures accepted content only. Pending fields remain pending. `markDownloaded` checks the captured accepted token and cannot mark a subsequently changed document clean. Status is “Download started”, not filesystem-save certification.
8. Open reads a genuine file, invokes actual parser/admission, presents the full candidate and replaces accepted state only on complete success. Preserve incoming native file revisions; increase the separate session generation, clear pending after acceptance and start a fresh history baseline.

CE-F01 history holds at most20 authored accepted states and8MiB serialized UTF-8 content. After an accepted edit, discard the redo branch and trim oldest snapshots to these bounds. Pending text and view changes are excluded. Undo/Redo prepares a full document candidate from prior source content while advancing current document/changed-asset revisions; it preserves metadata/unaffected assets. An unavailable history direction, revision overflow or display refusal leaves the accepted state intact. Reopening a file is not historical reference rebinding.

Viewer options are explicit: `mmToSceneUnit:0.01`, finite background. Document options are `{basis:'authored-xyz-matches-rhyup',native:{sourceVersion:0,countU:17,countV:17,unitsPerMillimeter:1,curveDisplay:{chordToleranceMM:0.1,maxSegments:64,maxDepth:8}},bodyIds:[surfaceBodyId,curveBodyId]}`. These are actual existing option names. Geometry sampling is display approximation; native document/query data remains original. Viewer owns camera/navigation. Camera changes do not change source, revisions, history or downloaded native bytes.

### First actual acceptance flow and commands

Freeze a clean immutable parent before code. Use Node22. Package/app builds operate only on affected new code; unchanged CAD/GPU/Viewer builds are not automatic gates. The new package build must emit the compiled root, React JS/declarations and scoped CSS public targets. The real app host imports source entries by default.

```sh
pnpm --filter @barocss/cad-editor build:library
pnpm --filter @barocss/cad-editor-app build
node apps/cad-editor/flows/canonical-surface-flow.mjs --source --headed --port 52010 --evidence /Users/user/.barocss-ai/v3/evidence-cad-editor-foundation
```

These are required future implementation commands, not executed checks in this draft. The browser flow starts the app's existing Vite runtime on its declared port, drives actual installed Chromium through the installed automation runtime, saves genuine downloaded bytes, and stops its server/browser afterward. Reuse installed tools; no browser/dependency download or new toolchain is required.

The ONE bounded browser/file flow must:

- Open the actual two-asset/two-body canonical fixture through the app file input. Show both original Surface and Curve on one canvas/context. Record native source/binding IDs and actual nonbackground pixels.
- Select an original Surface pole, change Z and weight, click Apply and record actual CAD operation provenance, new native queries, changed display/pixels and native revision advances. A readable inspector displays native units/IDs and pending versus accepted fields.
- Compare the full untouched Curve asset's source bytes/revision and compiled geometry coefficients, Curve body binding, and native Curve point before/after. It must remain displayed and unchanged through every Surface edit, Undo/Redo, file round trip and re-edit. Do not test only the edited asset.
- Download the actual accepted native file. Reopen those exact bytes through the file input, cold-parse/reconstruct with actual CAD APIs and re-edit the same pole. The Curve remains exact. Compare accepted source/model coefficients and native query values; pending fields and camera are absent from downloaded JSON.
- Exercise one real weight0 refusal and one malformed/unsupported source-file refusal. Keep accepted file bytes/document/history/frame and pending input. Exercise one actual Viewer admission refusal through the real declared options/data boundary; no fabricated thrown-error-only proof. Restore legitimate display options and continue the same flow.
- Exercise one Undo/Redo and a camera change. Verify source/revision semantics and view exclusion. Check separate session generation and stale candidate refusal.
- Import the built pure root with browser/React globals absent, use a saved file/session operation, verify actual public declarations and compiled CSS target, then mount the actual built React entry in the host's explicit compiled check. This remains the same focused checkpoint, not a packed consumer campaign.
- Unmount/remount the component, retain host session, dispose controls/Viewer once and check current actual resource/error evidence. Do not broaden into a long resource stress suite.

Primary alone runs the combined gate. Preserve first stdout/stderr/exit, source/runtime closure, downloaded files, browser observations and failure cause. Retry only this same flow after a concrete repair. Hand Integration a clean immutable parent→child delta and exact owned path list; Integration adopts once and performs its own affected build/short actual merged flow. Broader validation and publication remain separate.

## Current source and Issue evidence used for this draft

- Existing UI pattern: `examples/cad-preview/src/components/editor-app.tsx`, `components/ui/**`, `editor-controller.ts:57` candidate display-before-state commit, `native-adapters.ts:21` real Surface edit, `scene-document.ts` host-private scene meaning. Existing assets are preserved; the new app/module owns adapted files.
- Engine: `packages/barocss-cad/src/surface-control-net.ts:74` actual #619 editing and one-Surface source result; `cad-document.ts:27` direct-geometry document1 with explicitly empty unsupported feature domains; `cad-document-reference.ts` current qualified resolution/query.
- Display: `packages/barocss-viewer/src/index.ts:822` current document admission; `packages/barocss-cad-interop/src/document.ts:18` exact identity-basis/selected-body contract; `native.ts:32` explicit native preview scale/options.
- Native feature graphs: #903/#915/#922/#927. Current `@barocss/cad` exports the graph evaluators, strict serializers and parameter/feature transactions. Shell mesh is #896; GPU scene is #941. Viewer #998 is separately planned.
- Native topology/freeform: #1013 exact opposite whole-boundary correspondence and #1014 real rational knot alignment have author receipts. Their actual Integration and renderer receipts are separate.
- Assembly: #1015 [native completion](https://github.com/barocss/barocss/issues/1015#issuecomment-6082389518); #997 remains a planned public Viewer assembly contract. #1026 is a future endpoint-D2 constructor child; degree5 native math/source/D2 support is available but this does not implement that constructor.

## Startup and ongoing lane protocol

The reviewed Wiki is the product roadmap and must be published before executable Issue creation and Work startup. Create only the next useful bounded Issue(s), with actual dependencies and exclusive owned paths. Candidate IDs above are roadmap labels, not dispatched claims or a FIFO queue.

Execute CAD Editor chooses ready scoped work, freezes any still-proposed editor API in its Issue, implements the new package/app and records module/native/display/file evidence. CAD engine work stays with Execute CAD. Viewer/GPU/Physics contracts stay with their owners. A missing upstream capability is recorded precisely and is not silently implemented inside the editor.

The primary may use at most two disjoint helpers with the same `gpt-6.1-sol/high` settings. Primary owns shared in-scope files, combined verification and handoff. Integration alone owns common root/lock/workspace and serial product integration. Preserve other authors' edits, native branches, old editor artifacts, paused #629 and deferred quality evidence. No npm publication or release follows from editor implementation.


## Active startup tracking

The owner-authorized Work 01a12128-1ee0-7222-9acb-7f3433255b6c is active on local with saved gpt-6.1-sol/high. This roadmap was published at aa762e6cfc1a396b6a54b464bbad3bef6e72cdc0 before the following Issues and before Work creation.

[#1043](https://github.com/barocss/barocss/issues/1043), [#1044](https://github.com/barocss/barocss/issues/1044), [#1045](https://github.com/barocss/barocss/issues/1045), [#1046](https://github.com/barocss/barocss/issues/1046) are the initial bounded candidates; the first is the startup module/application milestone. [Shared registration #1051](https://github.com/barocss/barocss/issues/1051) belongs to sole Integration. Each author chooses next ready work and maintains this page from actual receipts. Runtime/API/UI completion is not inferred from task creation.

## Native delivery checkpoint — CE-F01 / #1043 (2026-10-10)

**Native module/application complete; serial Integration pending.** Clean immutable parent `397ac1e591375d8b5ce67ffc859bebcbd98db409` → child `dadc5bc7fddfb0f7c6d40994b73f4d743378edc5`, branch `codex/cad-editor-foundation`, managed worktree `/Users/user/.codex/worktrees/cad-editor-1043/barocss`. Only `packages/barocss-cad-editor/**` and `apps/cad-editor/**` changed. Git identity is easylogic `<cyberuls@gmail.com>`. The prior primary checkout, Integration dirty files, existing editor and paused #629 remain preserved.

| Feature / user flow | Actual provider and authority | UX and refusal | Receipt / status |
|---|---|---|---|
| Open and Surface control-point fields | Actual document1 parser/create/validator; #619 control-net edit; #713 qualified references | Named tree/object and U/V, mm coordinates/weight, unapplied/current values, Apply/Discard | #1043 native complete; source-attempt-009.json |
| Accepted candidate and history | Private native candidate; complete document; fresh document/changed-asset revisions | Whole-document Viewer admission before commit; camera excluded; real weight0/parser/profile/display refusal retains source/history/frame | Same source flow; fresh actual readPixels hash/readIndex/dimensions/camera/selection compared |
| Download / fresh Open / same-pole re-edit | Actual serialize/parseCadDocument; genuine downloaded file bytes | Download accepted data, leave drafts pending; truthful Download started status | Center native point70/9 →56/5 →64/5 mm; Curve point[-15,20,-5] and complete asset/binding remain exact |
| Embedded component and context lifetime | Actual Viewer controls/loadDocument/selectGeometry/readPixels/dispose | One viewport; component unmount/remount retains host session; Help Escape restores focus | Source and compiled flows; no page errors; one real disposal per mount |
| Public compiled entries | Complete editor root/React/CSS maps plus exact transitive CAD/GPU/Viewer/interop JS/declaration maps | Pure built root imports with no browser globals; actual built React entry mounted in host | compiled-attempt-003.json; published declaration consumer passed; no source runtime fallback |
| Commercial task UI | Reused installed shadcn patterns; [commercial UX contract](Editor-Commercial-UX-Contract) | Main panels show names, units, selection, draft/current values and actionable errors. Native IDs/revisions/source/history/limits live in contextual Help. Notices preserve viewport dimensions. | Actual screenshot, Help keyboard close/focus and same edit/file flow; broad accessibility/IME acceptance remains #1044 |

Evidence is at `/Users/user/.barocss-ai/v3/evidence-cad-editor-foundation/`. Immutable handoff is `handoff-1043-dadc5bc7.json`. Affected package/app builds passed. Source and compiled clean-commit flows both exited0. Earlier launch/flow failures remain intact: missing requested Chromium before launch; composited notification screenshot versus real RGBA comparison; missing fresh host file-error read; unsupported test asset missing a body binding. Corrected evidence requires a new actual Viewer RGBA read on refusal. Installed Chromium1223 was selected explicitly; no downloads occurred.

Support remains the declared CE-F01 one-original-Surface plus separate-original-Curve profile. Whole valid inputs outside that editor profile are refused; no selected-object overwrite can discard siblings. Authored XYZ has no axis conversion, native sampling units1 and one positive mm-to-scene scale0.01. Native points and actual pixels are separate evidence. No general Part/feature/assembly/exchange/Curve-pole editing, manufacturing certification, full commercial parity, npm publication or release is inferred.

Shared importer/dev command registration is proposed in [#1051](https://github.com/barocss/barocss/issues/1051). Integration alone adopts this delta once and records its own merged-head result; that receipt is still pending. Next ready owned task is [#1044](https://github.com/barocss/barocss/issues/1044), draft/keyboard/selection transitions. #1045 complete body inventory and #1046 native feature-tree stages remain distinct prepared candidates; their order follows actual dependencies rather than FIFO.

### Current external task-flow references

[Onshape Edit Curve](https://cad.onshape.com/help/Content/PartStudio/edit_curve.htm) exposes original control-point index, position/weight overrides and optional structural details. The adapted decision is explicit original U/V and native fields, with extended details in Help. [Fusion Edit Form](https://help.autodesk.com/view/fusion360/ENU/?contextId=FORM-EDIT-FORM-CMD) organizes selection and form edits as a contextual command. The adapted decision is a focused selection/inspector workspace. These are external UX references only. They do not prove our geometry, feature, manipulator or downstream support.

## Native delivery checkpoint — CE-F02 / #1044 (2026-10-10)

Native authoring implementation is complete in isolated `codex/cad-editor-foundation`: clean parent `dadc5bc7fddfb0f7c6d40994b73f4d743378edc5` → child `004f8b4969116df45ae4a8044ceba8e959d3b2b9`. Author/committer is `easylogic <cyberuls@gmail.com>`. The 13-file delta is confined to `packages/barocss-cad-editor/**` and `apps/cad-editor/**`. Integration adoption and release acceptance remain separate.

| User action | Implemented behavior and executed evidence |
| --- | --- |
| Change an object or original U/V pole with a draft | Public `requestSelection` queues a validated revision-qualified target. Apply/Discard/Cancel uses a single actual shadcn dialog. Same target preserves pending text. Curve bodies can be selected read-only. |
| Apply before changing selection | Actual native edit prepares the candidate. Viewer admits the requested body and reads actual RGBA before atomic commit. Native weight0 and Viewer sampling-count1 refusals retain accepted document, history, draft, decision, prior selection, camera and frame. |
| Cancel or Escape | Cancel keeps the old selection and raw values. Real Escape closes the decision and restores the last coefficient input focus. Escape in a field and canvas retains the editor selection. |
| Enter during text composition | Actual Chromium CDP composition events include `compositionstart`, composing `input`, `keydown Enter` with `isComposing:true`, and `compositionend`. Enter did not apply during composition. This is browser composition evidence, not certification of every OS input method. |
| Undo and Redo | Actual Cmd/Ctrl+Z inside an input changes browser text only. Outside inputs, accepted Undo/Redo uses native candidates with fresh revisions. Shift+Cmd/Ctrl+Z and Ctrl+Y were both exercised. Drafts block document history without loss. |
| Invalid or stale selection | Out-of-grid target and actual native stale-reference resolution refuse before mutation. Stale decision tokens refuse. Copied caller transition mutation cannot change the private commit target. Valid Open/history refusal retains even the prepared candidate. |
| Genuine file round trip | Selection Apply gives independent native midpoint `[30,20,68/5]`; Enter edit gives `[30,20,72/5]`. Real downloaded native bytes are reopened in a fresh browser context and Enter re-edit gives `[30,20,76/5]`. Complete Curve asset/source/model/body/revision stays exact and its point stays `[-15,20,-5]`. |

Affected package/app builds passed with installed Node22. Source and compiled `--draft --headed` focused flows passed. Evidence is retained in `/Users/user/.barocss-ai/v3/evidence-cad-editor-drafts`; the immutable native handoff is `handoff-1044-004f8b49.json`. The compiled checkpoint checks actual built editor root/React/CSS and explicit transitive native runtime/declaration maps, including a published declaration consumer. No product push, PR, npm/deploy, dependency/browser download, packed-consumer, parity, full-suite or release claim is made. Owned browser/server resources were closed and the native checkout remained clean.

The next owned candidate is CE-F03 / #1045. Its full native inventory and bounded displayed body set require a separate provider/profile freeze. Feature/Boolean/extrusion graph authoring remains #1046 and is not implied by this draft/selection checkpoint.

## CE-F03 provider/profile freeze — #1045 (2026-10-10)

Fixed provider source remains startup `397ac1e591375d8b5ce67ffc859bebcbd98db409`; next editor parent is clean `004f8b4969116df45ae4a8044ceba8e959d3b2b9`. Actual canonical document APIs admit 1–4 assets and 1–16 bodies, with full unbound sibling objects and asset-qualified geometry IDs. Source0 assets retain original native Curve/Surface content and canonical 2 MiB file / 256 KiB individual source / 1 MiB aggregate source budgets. Degree4/5 or other preview-incompatible native geometry must remain in the full inventory; it must not be truncated to current display limits.

The displayed set is an explicit unique 1–4-body choice, separately committed after actual Viewer admission. Existing interop `nativeCapacity:{version:1,maximumObjects:16}` permits whole-asset previews; output follows canonical document body order, not requested-array order. Selecting one body previews its complete asset, so an unsupported sibling can refuse the whole attempted presentation. Native source, revisions, history and downloaded bytes remain unchanged by display-only operations. No full16-body GPU display claim is made.

A true CAD provider seam exists: public `editSurfaceControlNet` emits only the selected Surface Model/source. The complete Model emitter used by native owners is internal and unexported. Until CAD supplies an actual public asset-aware edit/emitter, multi-object Surface assets remain selectable/displayable but explicitly read-only for coefficient edits. The editor will not splice text, copy a kernel/emitter, or drop siblings. Single-object native Surface assets within the actual control-net editor profile remain editable. This limitation is recorded in the #1045 execution contract; broader editable multi-object assets need a separate native-provider receipt.

Planned executed fixture: full4asset/16body document, foreign cross-asset duplicate geometry IDs, explicit1–4 displayed bodies, hide/reveal/load/qualified selection/fit, supported single-asset native edit, genuine file roundtrip, preserved hidden sources/models/IDs/revisions, over-display-budget refusal and actual unsupported-preview refusal with retained prior frame. Public editor DTO/method freeze is in #1045 before implementation. This entry is a source-backed implementation plan, not an executed CE-F03 receipt.

## Native delivery checkpoint — CE-F03 / #1045 (2026-10-10)

Native authoring is complete at clean child `2e7b120a7161f7f38baea0bc770fbf89b0401797`, parent `004f8b4969116df45ae4a8044ceba8e959d3b2b9`, isolated `codex/cad-editor-foundation`. Exactly17 package/app files are owned; author/committer remains `easylogic <cyberuls@gmail.com>`. Integration adoption and release acceptance remain separate.

Affected package/app builds passed. Exact clean source/compiled `--draft --inventory --headed --port52012` flows passed, with no page errors. The bounded genuine fixture has4assets/16bodies/16objects, including foreign same-ID Surface and hidden native degree5Curve. Actual Open asks for1–4 displayed objects; canonicalbody order is retained. Actual pointer pick uses asset namespace and native ID, ambiguous pick refuses without native mutation, and native Fit uses selected displayed body/revision. Hide/reveal commits only displayGeneration and retains native source/history/draft/downloadcapture. Five-body requests refuse without truncation. Attempted preview of an asset with a native degree5sibling reaches actual sampling refusal and retains old native document/history/displayset/camera/fresh RGBA. Hidden native body selection remains valid with no display binding; Fit refuses and retains its prior frame.

The native Surface edit advances only document/selectedasset revisions. Full foreign/hidden asset source, Model contents, body records and revisions stay exact. Genuine full-document Download → fresh Open with a different displayed choice → Enter re-edit yields independent points `[30,20,56/5]` then `[30,20,64/5]`; foreign same-ID Surface remains `[110,20,6]` and reference Curve remains `[-15,20,-5]`. Actual built root/React/CSS plus explicit native transitive JS/types and a published declaration consumer passed. Source/compiled checks confirmed their own listening child server at52012; active Integration host52010 was untouched.

Evidence: `/Users/user/.barocss-ai/v3/evidence-cad-editor-inventory`; immutable handoff `handoff-1045-2e7b120a.json`. First build failures (optional property boolean and Dialog import path), port-collision attempts, asynchronous Help focus check, double Dialog translation and ambiguous central pick/refused checkbox harness cases remain retained. Collided UI attempts are expressly invalid native-editor UI evidence. The harness now waits for its own child listening URL and refuses occupied ports. Focus waits for actual restoration; CSS removes duplicate individual translation; refused checkboxes use real click with explicit retained-state assertion. Own browser/server closed and native checkout clean. No shared/root/lock/dev/provider edits, product push/PR/npm/deploy, downloads or broad deferred validation.

Multi-object Surface assets and single-Surface Model-name mismatches remain explicitly read-only for coefficients. This is safe current capability, not full multi-object editing. The real provider seam is tracked by [#1071](https://github.com/barocss/barocss/issues/1071) and [CAD Source Surface Control Net Edit](https://github.com/barocss/barocss/wiki/CAD-Source-Surface-Control-Net-Edit); native provider implementation, Integration and actual editor adoption remain distinct later receipts. #1071 is not a gate on this completed inventory/display stage. The next ready owned candidate is #1046, with an exact native graph/drawing route freeze required before code.

## CE-P01 provider/profile freeze — #1046 (2026-10-10)

Parent editor is clean `2e7b120a7161f7f38baea0bc770fbf89b0401797`; actual CAD/interop/GPU/Viewer source remains fixed startup397. Adopt native graph903/915/922/927 evaluation/update/strict serde and existing qualified Shell mesh/GPU scene. The actual graph is two original coplanar affine Face inputs → one Boolean →1–4 normal-extrusion leaves sharing that region, with0–8 typed length parameters. This is not Boolean of two already extruded solids. Native suppression is unsupported and excluded; no borrowed circle-graph suppression or source/display flags.

Separate pure `createCadEditorFeatureSession` owns accepted authored graph, private display-qualified candidates, raw parameter definitions/Boolean operations and bounded native history. `CadEditorFeature` uses actual `mountBooleanShellScene`/transactional update/readPixels before session commit. Viewer at this provider has no Shell-load API; this explicit GPU mode makes no Viewer Shell integration claim. Native XYZ/mm stay intact; only display uses positive scale0.01. App mode/task controls and native files remain host-owned. Full proposed API/file/failure freeze is in [#1046](https://github.com/barocss/barocss/issues/1046).

Planned actual fixture preserves inclined Plane/native Line contexts and authored feature order from the authentic native graph. Dependency chain base_height →design_height →extrusion, Boolean operation edit, actual native refusals, genuine graph Download →fresh Open →re-edit and independent native vectors/actual pixels form one focused source/compiled gate. This is a pre-code source-backed contract, not an executed completion receipt. All changes stay in CAD Editor package/app; shared registration belongs to Integration. Native provider1071 remains separate.

## Verified local CE-F01 integration — 2026-10-10

Exact397ac1e5→dadc5bc7 adopted once at338d586c08909459b02e3d42bcefe25d6d12d904; [executed Integration receipt](https://github.com/barocss/barocss/issues/1043#issuecomment-6085003067).35native-owned package/app blobs match. Shared1051root/lock registration84ee44ea is separate. First package/app builds passed. Actual CUA source native-picker Open/U1V1Z24weight2Apply/weight0refusal/HelpEscape-focus/realDownload/freshOpen/Z28/UndoRedo/realDownload passed. Real source files query11.2→12.8mm Surface and unchanged completeCurve/point[-15,20,-5]. PendingZ29/camera excluded.

A separate actual built React/CSS host, public transitive runtime/types map and pure compiled-root consumer passed realOpen/re-edit/Download and native12.8mm/unchangedCurve. Root prepared checkpoint10selectedexports/208sourcefiles is distinct from subsequent executed consumer receipts. Source/compiled liveconsole[]; own tabs23/24/27 and servers closed. Screenshotgeometryregion0changed onrefusal and742×589viewport stable, with expectedbottomerroroverlay changes; not a full GLreadPixels certificate. Browserdownload eventwait timeout is retained, actualfiles arrived/reopened/verified. Full native author source009/compiled003 remains separate; no current OSIME/hiddenlifetime campaign/publication claim. Next exact1044→1045 has its own contract/consumer.
## Native delivery checkpoint — CE-P01 / #1046 (2026-10-10)

Native authoring is complete at clean child `25a60e85c7d3bed3127ccdf04e7ff9e97598aa5e`, parent `2e7b120a7161f7f38baea0bc770fbf89b0401797`, isolated `codex/cad-editor-foundation`. Exactly17 owned package/app paths changed, author/committer easylogic `<cyberuls@gmail.com>`. CAD/interop/GPU/Viewer source remains fixed397. The pre-code entry used CE-F04 as a label; this corrects that label to roadmap CE-P01 without changing the native/API contract. Integration adoption and release acceptance remain separate.

Pure `createCadEditorFeatureSession` owns the actual Boolean/extrusion graph V0, typed length/offset drafts, Boolean operation drafts, bounded native history, accepted serde and private qualified mesh candidates. React `CadEditorFeature` uses existing transactional GPU Shell scene admission and fresh RGBA before native commit. The actual tree reports Face/Boolean/extrusion and parameter dependencies. Surface and feature modes retain each host session/draft through actual UI navigation. No canonical document graph fields or Viewer Shell API are invented.

Exact clean source-attempt-005.json and compiled-attempt-002.json passed, no page errors. Actual height2→3 changes inclined native extrusion vectors `[-sqrt(2),0,sqrt(2)]`→`[-3/sqrt(2),0,3/sqrt(2)]`. Union native UV area24→intersection4; original Face inputs/contexts and signed zero remain exact. Genuine accepted graph Download→fresh app Open→height4 re-edit gives `[-4/sqrt(2),0,4/sqrt(2)]`, preserving actual native graph authority. Independent native evaluation and actual pixels are separate checks. Height/value0, actual cyclic parameter dependency, native boundary CONTACT, malformed file, actual mesh budget and GPU scale0 refuse while preserving accepted graph/history/raw draft/camera/fresh frame. Real empty intersection is accepted with native empty outputs and zero foreground pixels; it is not suppression. Help Escape restores focus/dimensions; Fit leaves native history unchanged; actual direct Surface editing still gives midpoint `[30,20,56/5]` while feature draft survives mode navigation. Component unmount/remount preserves host session and actual GPU resource counts reach0 on disposal.

Affected package/app builds passed. Public built root/React/CSS, explicit transitive CAD/GPU/interop JS/types and a published declaration consumer passed without source runtime fallback. Evidence `/Users/user/.barocss-ai/v3/evidence-cad-editor-feature-graph`, immutable handoff `handoff-1046-25a60e85.json`. Owned52012 child listening confirmed and owned browser/server closed. Retained failures: first CONTACT test shifted a boundary past the finite Plane domain; corrected fixture moves only its lower edge. Returning from refused display options initially reset the camera; accepted options are now retained. Empty-frame check initially preceded the React display receipt; the flow now waits for matching native/display revisions. A final added resize return-value check failed TypeScript because the actual API returns void and throws; that check was removed and accepted builds passed. No dependency/browser download, provider/shared/root/dev edits, product push/PR/npm/deploy or broad deferred suites.

The owned editor manifest adds public `@barocss/gpu:workspace:*` for its React Shell bridge. Any shared lock/importer update is proposed only to Integration. Current authored editing supports existing parameter definitions and Boolean operations; feature/parameter creation/removal, native suppression, general constraints/assemblies and certified solids are not implemented here.

### Next ready bounded candidate — CE-P03 shared-result fanout

Source audit at fixed397 confirms the actual graph can contain four normal-extrusion leaves sharing one Boolean region and the current GPU scene accepts up to four qualified native meshes with shared depth. Add a separately committed explicit1–4-output display set; preserve complete native graph/history/drafts/download capture during view changes. Native height/Boolean edits must rebuild every native leaf and derive every selected mesh. Four nested extrusions can occlude each other; tree selection and solo/subset display support inspection without moving native geometry. GPU has no native pointer leaf picker or BRep Fit. Display-only selected-bounds Fit, if adopted, is explicit presentation scope. Feature lifecycle/repair CE-P02 remains distinct and native suppression unavailable. A new bounded Issue and exact additive API/file freeze must precede implementation; this is a source-backed next candidate, not an executed receipt.

CE-P03 is now frozen and active as [#1081 — inspect qualified shared Boolean extrusion outputs](https://github.com/barocss/barocss/issues/1081), created after this page checkpoint b31c985. Native/API/file/ownership and one actual flow are explicit in its pre-code Issue contract. No new implementation or acceptance is inferred from Issue creation.

## Verified local draft/selection integration — #1044, 2026-10-10

Native exactdadc5bc7→004f8b49 adopted once atc33dbc88ae1e783902221ebd341fba237689a463; [executed Integration receipt](https://github.com/barocss/barocss/issues/1044#issuecomment-6085250027).13owned paths, no root/lock/manifest change. Issue was alreadyCLOSED for native completion; actual develop adoption was still separate. Both affected editor/appbuilds passed first.

Actual CUA currentsourcehost exercised Escape-preservedZ30draft/focus, U0request/Cancel keepingU1 andreturningZfocus, realweight0dialogApplyrefusal keepingdialog/oldU/pendingweight0, Discard movingtoU0 withoutacceptedhistorychange, Apply committingoldU1beforemovingU0, read-onlyCurve/no poleinputs, EnterZ32Download/freshnativeOpen/EnterZ34Download. Real savedfiles queried Surface14.4→15.2mm and complete unchangedCurve/point[-15,20,-5]. Liveconsole[]; own28/29tabs/serverclosed.

Separate current publiccompiledroot/React/types/CSS preparation and executedNodepublicconsumer verified noDOMglobals/cancel/discard/unchangedaccepted/staletoken/read-onlyCurve/doubledispose plusactualsavedfiles. No newcompiledReactbrowsermount, OSIME or hiddenViewer/readPixel/lifetimecampaign is claimed. Exactnative source007/compiled001 remains author evidence. Later1045/1046notmerged. No runtimefix/replay/pack/publication; inheritedrender-kioskunmodified.


## Native delivery checkpoint — CE-P03 / #1081 (2026-10-10)

Native authoring is complete at clean child `2642e148e8b5fec4b6db9cf3311af181879daa20`, parent `25a60e85c7d3bed3127ccdf04e7ff9e97598aa5e`, isolated `codex/cad-editor-foundation`. Eleven owned package/app paths changed. Author/committer is easylogic `<cyberuls@gmail.com>`. CAD/interop/GPU/Viewer source stays fixed397. No manifest/shared/provider delta exists in this stage. Integration adoption and release acceptance remain separate.

Pure `prepareDisplayOutputs` stages an explicit unique1–4 qualified extrusion-output set. Actual native graph/feature/slot and mesh validation precede private candidate creation; actual GPU full-scene admission and fresh RGBA precede commit. Output order follows authored graph order. A display-only commit advances displayGeneration and retains native revisions, history, selection, raw drafts, dirty identity and captured Download tokens. Native Apply/Undo/Redo rebuild the complete graph and derive every selected native mesh with fresh references. Existing one-output API/receipt compatibility remains.

Exact clean source-attempt-002.json and compiled-attempt-001.json passed with no page errors. The genuine inclined four-leaf fixture retains original Face inputs, signed zero, distinct native evaluation prefixes/slots and all seven authored features. Native distances2/3/4/5mm become3/4/5/6mm through shared base-height editing; Boolean union24UVarea becomes intersection4. Genuine accepted graph Download, fresh browser Open with a different two-output view and re-edit gives4/5/6/7mm in all four native leaves. Independent native evaluation/top-bottom vectors and actual scene RGBA are separate checks. All four actual qualified GPU meshes were admitted; four edge-enabled meshes use8VAOs/20buffers. Unmount releases owned resources to0; remount retains the host session and pending fields.

Actual hide/reveal, solo/subset, Show all and selected native-bounds Fit preserve modeling state. Hidden/empty selected Fit, empty/over-budget5/duplicate/foreign/stale output requests, actual native mesh-budget refusal and GPU scale0 scene refusal retain accepted graph/history/draft/camera/fresh frame. No output is silently truncated. Empty native intersection stays a real accepted empty result, not suppression. Selected Fit is display camera scope; no native BRep Fit or pointer-leaf picker is claimed.

Affected package/app builds passed. Actual public built root/React/CSS, explicit transitive native JS/types and published declaration consumer passed without source runtime fallback. Evidence is `/Users/user/.barocss-ai/v3/evidence-cad-editor-feature-fanout`; immutable handoff `handoff-1081-2642e148.json`. First source001 passed before material refinement; actual screenshot showed color stripes on coincident nested walls. All displayed outputs now use the same blue material; final source002/compiled001 screenshots were inspected. Native geometry remains exact and coincident faces remain coincident. Solo inspection is the explicit view option; no welding, offsets, omitted output, separate-volume or full commercial parity claim follows. Owned52012 child/browser resources are closed and native checkout is clean.

The next candidate is CE-P02 explicit native feature/parameter lifecycle and repair. Its current provider audit is read-only; an exact pre-code Issue/API/repair/display-repair freeze must precede implementation. Native suppression and unsupported reorder remain unavailable. The current provider Issue mapping is parameter lifecycle #915 and feature lifecycle #922.

### Integration relay status — CE-F03 / #1045

Sole Integration reported once-only local adoption of `004f8b4969116df45ae4a8044ceba8e959d3b2b9`→`2e7b120a7161f7f38baea0bc770fbf89b0401797` at merge `d7665217c4a7ec5f9f85f7e96d239ba8594e4981`. The relay explicitly reports merged, with Integration screen/save/recovery verification pending. This is not an executed Integration acceptance receipt. Native source018/compiled001 evidence remains separate; native authoring continues on its clean chain without resetting to Integration or inferring #1071 adoption.


## Next bounded CE-P02 candidate — extrusion lifecycle with explicit display repair

At native parent2642e148 and fixed397, public feature transaction #922 is ready. Parameter lifecycle #915 is independently ready and will remain a later bounded task. This first CE-P02 slice adds/updates/removes only normal-extrusion leaves through `transactBooleanExtrusionFeatureGraphFeatures`; it does not combine parameter and feature transactions. Face/Boolean CRUD, reorder and suppression are unavailable in this slice.

Freeze a pure `prepareExtrusionTransaction(actual BooleanExtrusionFeatureTransaction, postDisplayOutputs?)` candidate with exact native expected/current+1 revisions and unchanged admitted native options. Reject non-extrusion operations, unresolved scalar drafts or an active candidate. Native whole-graph validation owns logical/native identity collisions, final1–4 leaves and dependency/mesh budgets. Removing a displayed leaf requires an explicit full1–4-output post-view with refs for the candidate revision. No automatic output replacement. Accepted lifecycle changes append one native history entry; changed output configuration also advances displayGeneration. Clear selection only if its authored feature disappeared. History restoration keeps current display choice and refuses when that choice is absent in the restored graph; the user must choose a surviving output before retrying.

The app uses actual shadcn dialogs for Add extrusion and Remove extrusion. Fields show height/mm or existing parameter+offset and selected remaining outputs. IDs/slot/evaluation/prefix are fresh host-generated technical values, reported in Help. Removal requires a concrete named retained view; the final leaf cannot be removed. Real GPU admission and fresh RGBA gate every native candidate. A failed native or GPU admission retains the dialog fields, accepted file/history, current view and frame. Closing the dialog restores trigger focus.

One actual flow: Open the four-leaf native file; remove the top leaf with an explicit three-output view; add a fresh parameter-driven leaf with explicit display choice; change its height definition; exercise fifth-leaf/duplicate/recycled/stale/missing-view/last-leaf/mesh/GPU refusal; genuine complete Download→fresh Open→edit the shared parameter; then attempt history restoration with a missing new leaf, choose a surviving view and Undo/Redo. Check complete authored Face/parameter/order/-0/native vectors independently from actual pixels. Exact owned paths/API/failure/file/build/flow details must be frozen in a new Issue before code. This is readiness, not executed acceptance. No shared/provider changes or new dependencies are needed.

CE-P02 first bounded extrusion slice is now active as [#1088 — author extrusion lifecycle with explicit display repair](https://github.com/barocss/barocss/issues/1088). The exact pre-code contract follows published43b238a and preserves native #922 feature / #915 parameter ownership. No executed lifecycle acceptance is inferred.


## Native delivery checkpoint — CE-P02 extrusion slice / #1088 (2026-10-10)

Native authoring is complete at clean child `eb993f5eb743480cf1ddbd36c33487169a153749`, parent `2642e148e8b5fec4b6db9cf3311af181879daa20`, isolated `codex/cad-editor-foundation`. Ten owned package/app paths changed; easylogic `<cyberuls@gmail.com>`. CAD/interop/GPU/Viewer remain fixed397. No manifest/shared/provider changes. Integration adoption and release acceptance remain separate.

`prepareExtrusionTransaction(actual BooleanExtrusionFeatureTransaction, postDisplayOutputs?)` copies plain caller input, permits only normal-extrusion upsert/removal and calls actual native #922 once. Native provider owns revision/identity/stable-options/dependency/final-profile validation. Unresolved scalar drafts and active candidates refuse. A displayed removed leaf requires a full explicit result-revision view; no replacement is chosen automatically. Actual native mesh derivation, full-scene GPU admission and fresh RGBA precede acceptance. One authored history entry is added; changed output configuration advances displayGeneration. Surviving selection remains, removed selection clears. History keeps the current view and genuinely refuses a missing new leaf; explicit surviving-view selection permits Undo/Redo.

Actual shadcn Add/Edit/Remove dialogs use literal height or parameter+offset/mm and explicit resulting output choices. Fresh logical/native identifiers are generated by the host. Refusal retains raw dialog fields, full accepted file/history/display/camera/frame. Accepted removal focuses enabled Add when Remove becomes disabled; Cancel/Escape returns to the live original trigger. Long filename truncation preserves toolbar actions within the actual desktop viewport. IDs and provider details stay in Help; the task UI uses extrusion/length names and units.

Affected package-final/app-layout builds passed. Exact clean source-attempt-003.json and compiled-attempt-001.json passed with no page errors. Public built root/React/CSS and explicit transitive native runtime/types/declaration consumer passed without source fallback. Pure actual native guards exercised fifth leaf, stale revision, remove/recreate, stable-options violation, missing parameter, non-extrusion scope, final leaf and mesh budgets, plus active/draft/private-view/history refusal. Actual UI removes the top of four leaves to retain explicit three, adds a fresh parameter-driven leaf and edits its offset. Native distances2/3/4/5→2/3/4/6; GPU scale0 refusal retains the modal raw value and full frame. Undo restores2/3/4/5, then refuses missing-new-leaf history. Explicit solo surviving view permits Undo→three leaves and Redo→four. Real accepted Download→fresh browser Open→shared height re-edit gives4/5/6/7mm. Complete seven-feature order/original Face+Boolean data, parameter table and signed zero remain exact; independent inclined native vectors and actual pixels are separate evidence.

Evidence `/Users/user/.barocss-ai/v3/evidence-cad-editor-extrusion-lifecycle`, immutable handoff `handoff-1088-eb993f5e.json`. Owned52012/browser resources closed and checkout clean. Retained failure: source001 UI context was destroyed after primary edited source during the active Vite run; the server reload is recorded and that attempt is invalid UI evidence. Source002 passed before final focus/layout refinement; final source003/compiled001 separately prove those changes, and screenshots were inspected. No downloads, product push/PR/npm/deploy, broader deferred suites or release claim. This is the extrusion slice of CE-P02; parameter-table lifecycle and referenced Face/Boolean structural repair remain distinct later work. Suppression/reorder remain unavailable.

### Current merged-code notices, validation pending

Sole Integration reports #1046 merged at `02c5dfdae23f1d652b1bb83bcbe6400b17a65178`, with separate GPU workspace importer/link registration `dfa1cc6c266eb92c04347f7f26c632d5569411ef`; #1081 merged at `ae77cdb517c6e9d3e94d2ebf2dcc361233931708`. These notices explicitly retain screen/save/recovery verification as pending. Native author evidence stays separate. They release actual code dependencies without an unrun post-merge UI/file validation gate.

Native provider #1071 is complete at82bde19d→e9d59973 and merged at `5c1d0c9ec84b0a692745c04ab25699092f7a8751`, validation pending. Actual public `editSourceSurfaceControlNet` and validator are present. Complete `result.source/model` are authority; child `result.edit.source/model` remain single-Surface proof. The next candidate is a bounded editor consumer facade for full source-preserving selected Surface edits. Pin an isolated exact combined provider/editor parent before code; preserve Integration dirty render/recordings. Use original multi-object named Model/comments/whitespace/-0 and separate foreign/hidden degree5 assets, genuine native Download/fresh Open/re-edit and actual refusal retention. Same-asset degree5 sampling remains a real display limit; native source preservation does not prove degree5 display. A new consumer Issue and exact contract precede implementation.

## Merge-first editor code availability — 2026-10-10

1045exact004f→2e7b mergedd7665217;1046exact2e7b→25a6 merged02c5dfda withactualGPUworkspace importer/linkdfa1cc6c;1081exact25a6→2642 mergedae77cdb5. AssignedCAD Editor+Planner notifiedimmediately withSHA/scope/dependencies; CAD Editor's1081handoff explicitlyrecordedfirstd766notice. Core1071sourcefullSurfaceedit isalso present5c1d0c9e andavailabilitynotifiedtoCAD Editor. All integratedscreen/file/recoverychecksaretrackedpending674; native fullbuild/source/compiledproof staysseparate. Originalactual1043/1044receipts remain verified for their earlier exactscopes, not automatically for these laterdeltas.


## CE-F03 whole-source edit facade freeze — next bounded consumer

Exact clean isolated consumer parent is `61a0d229e029f96221e93c5b4529b10e3e0d70ff`, branch `codex/cad-editor-source-full`, managed `/Users/user/.codex/worktrees/cad-editor-source-full/barocss`. It starts from real Integration code cut `00a6e6e6ece9f5bcdd1542a50ffc05f9e8a6c72e` (#1071+#1046+#1081 and GPU registration present) and replays only the ten immutable owned #1088 paths. Those editor/app blobs equal original `eb993f5e` exactly. No provider/shared file is replayed or edited; original native chain/receipts and Integration render/recording WIP remain preserved. Replay is a consumer baseline, not another #1088 adoption request. Provider trees and provenance are pinned in evidence-cad-editor-source-full/consumer-parent.json. Post-merge screen/save/recovery validation remains pending; no such gate is inferred before this separate consumer implementation.

Use actual public `editSourceSurfaceControlNet({source,sourceVersion:0,surfaceId,edits})` in direct session Apply. Full result.source is the selected asset's authored candidate; result.model must remain the full Model; edit.provenance is only child edit proof. Remove the resolved sibling/Model-name restrictions, retain real selected degree/grid/coordinate/weight profile limits and actual native binding refusal. Preserve canonical body/asset identities and advance only selected asset/document revisions. Native no-op keeps exact spelling and revisions. Existing selection Apply/Discard/Cancel, Undo/Redo, private candidate, actual Viewer admission/readPixels-before-commit and genuine native file authority stay intact.

One actual fixture uses a differently named three-object original Model containing weighted Surface, unchanged Line and another Surface, exact Unicode comments/whitespace/-0 lexemes; separate foreign same-ID asset and hidden degree5 asset remain exact. Edit Z/weight, compare native point and complete sibling/source preservation, Download full document, fresh Open and re-edit. Actual native weight/binding/profile refusal and same-displayed-asset degree5 preview refusal must preserve accepted source/history/draft/camera/fresh pixels. Hidden degree5 source is retained without a display claim. Source and actual compiled root/React/CSS consumer are separate scoped receipts. Exact Issue paths/API/failure/file/build/flow freeze must precede code.


CE-F03 facade is active as [#1093 — edit Surface poles without discarding source siblings](https://github.com/barocss/barocss/issues/1093). A pre-code parent correction replaces preliminary61a0d229 with actual combined Integration `bbfd8b6d6823f824a23a69d9285ec8e7197ae4e4`, branch `codex/cad-editor-source-full-1093`, same isolated managed path. Sole Integration's immediate #1088 code merge notice arrived just after Issue creation; the body/comment freeze was amended before any facade code/build/runtime. Editor/app blobs equal immutable eb993f5e. #1071/#1046/#1081/#1088 and GPU registration are present; no provider/shared replay/edit is needed. The preliminary baseline/provenance remain preserved and superseded. Active provider hashes are in consumer-parent-1093.json. #1088 status is now merged atbbfd8b6d, with Integration screen/save/recovery verification pending; author source003/compiled001 stay separate. Implementation uses available code without treating those unrun checks as passed.

## Merge-first extrusion lifecycle code — #1088

Exact2642e148→eb993f5e adoptedonceatbbfd8b6d6823f824a23a69d9285ec8e7197ae4e4,10ownedpaths/no manifest/provider/shared delta. AssignedCAD Editor+Planner notifiedimmediately; [merge-only receipt](https://github.com/barocss/barocss/issues/1088#issuecomment-6085919321). Existingnative922upsert/remove, resultingrevisionviewrepair andactualaccepted-onlymodal/nativehistorycode areavailable. Native source003/compiled001/fullfirstfailureproof staysnative; current integratedUI/graphfile/refusal/recoveryispendingopen674. Core1071source-fullSurfacecodeispresent5c1d0c9e fornextfacadeimplementation; noextraUIvalidationblock or genericBooleanCRUD/suppression/reorder/publicationclaim.


## Native delivery checkpoint — CE-F03 whole-source editor / #1093 (2026-10-10)

Native immutable owned delta `bbfd8b6d6823f824a23a69d9285ec8e7197ae4e4` → `6aaefb79a3f0c6f740d6d3dc0037324ff36d2657` changes eleven editor/app paths in isolated codex/cad-editor-source-full-1093. Actual merged #1071 provider is consumed without CAD/interop/GPU/Viewer/shared/root/lock edits. Direct Surface Apply uses complete editSourceSurfaceControlNet result.source, actual owned validator and complete createCadDocument; nested result.edit remains child provenance only. Sibling/Model-name denials are removed; selected degree1–3/grid2–16/256poles/coordinates10000/weights1e-6..1e6/ASCII48 limits remain. Provider validator internally reconstructs its proof; no claim of one total underlying native call follows.

Affected package/app builds passed. Exact clean source-attempt-013.json and compiled-attempt-001.json passed without page errors. Actual publishConfig public root/React/CSS and explicit transitive runtime/types/declaration consumer ran without source fallback. The four-asset/six-body/fourteen-native-object fixture retains differently named original_workpiece Model, exact Unicode comments/whitespace/decimal spelling/signed zero, original weighted Surface, same-asset Line+Surface siblings and unchanged separate foreign/hidden source assets. Actual native midpoint [30,20,56/5] becomes [30,20,64/5] after genuine accepted native Download → fresh browser Open → same-pole re-edit. Full original sibling coefficients, canonical associations/order and other revisions remain exact; provider original-range patch reconstruction independently matches full result.source. No-op retains exact source/revisions/history; private candidate/captured file and real draft/selection/keyboard/refused state remain bounded core evidence.

Actual selected Surface edit is accepted while its degree5 same-asset sibling is hidden from presentation. Attempting to show that complete asset reaches real Viewer sampling refusal and retains accepted source/history/raw draft/selection/display set/camera/fresh RGBA. A separate hidden degree5 asset remains native authority. Native-edit legality does not prove default degree5 display. No valid admitted normal Source0 editor input route to defensive BINDING was found: compiler and provider bind the same decimal grammar/Number/Object.is bits. This is source-backed reasoning, not a formal proof or executed BINDING branch. All guards and cause propagation remain. The explicit acceptance correction is recorded in [#1093](https://github.com/barocss/barocss/issues/1093#issuecomment-6086201289); no synthetic parser ranges/provider mutation/mock were introduced.

Evidence `/Users/user/.barocss-ai/v3/evidence-cad-editor-source-full`, immutable handoff `handoff-1093-6aaefb79.json`, SHA256 e591ac8273da316f589a44bc14e5cfb8a0a97e8b447f403abfa9ef2dcc4c8338. First failures remain: initial build nullable selection, source001 inherited weight assertion reading outer wrapper, source003 exponent0e0 actual Source0 admission failure. Actual resolved geometry ID, nested cause inspection and accepted decimal0.000 corrected these cases; source007 preceding pass remains separate. Clean source013/compiled001 screenshots were inspected; owned browser/server closed and checkout clean. Native authoring is complete; sole Integration adoption, subsequent screen/save/recovery and release remain separate. No product push/PR/npm/deploy, dependency/browser downloads, broad deferred campaigns or OS-wide IME/publication/commercial certificate.

## Next bounded CE-P02 candidate — native parameter lifecycle with explicit repairs

Actual public #915 transactBooleanExtrusionFeatureGraphParameters and BooleanExtrusionParameterTransaction are present at the combined consumer parent. #1088 extrusion lifecycle remains a separate #922 transaction; do not invent one combined parameter/feature operation. Next owned slice can add/upsert/remove native length parameters and specify each dependent parameter definition/extrusion distance repair in one real #915 transaction. Keep authored surviving parameter order/IDs/types, feature identities/options/Face+Boolean sources, explicit current1–4output choice and complete native file authority. No auto-cascade, suppression/reorder or Face/Boolean CRUD.

Freeze a new bounded Issue/API/paths/actual flow before code. Reuse private candidate + actual fresh full GPU scene admission before acceptance, unresolved-draft/active-candidate guards, history/file capture and source/native capacity limits. Main app can reuse shadcn modal controls with clear names, units, literal/parameter+offset definitions and explicit repair rows. Pure root remains browser-independent. One actual inclined shared-leaf flow should Add a fresh length, refuse missing repair, then Remove a referenced base length with explicit dependent length/distance repairs while retaining all four native extrusion vectors. Genuine Download/fresh Open/re-edit, real GPU refusal keeping modal raw repairs/source/history/camera/frame, native cycle/budget/identity/dependency guards, clean affected builds and source/compiled consumers are required. This is a source-backed ready candidate, not implementation or executed acceptance.


CE-P02 parameter lifecycle slice is now active as [#1097 — author length parameter lifecycle with explicit repairs](https://github.com/barocss/barocss/issues/1097), exact clean native parent6aaefb79, codex/cad-editor-parameter-lifecycle in the preserved source-full managed checkout. Its pre-code Issue freezes actual #915 request/result/native limits, additive prepareParameterTransaction/candidate parameter kind, private actual GPU gate, sidebar modal and explicit dependent parameter/distance repairs, owned paths and one genuine file/re-edit source/compiled flow. Native #922 feature/extrusion lifecycle remains separate. No implementation/acceptance is inferred from this tracking entry.

### Integration immediate merge notice — #1093

Sole Integration reports once-only adoption of bbfd8b6d→6aaefb79 at local develop `0aa5ee031d2afd8aee0ae4461d179e9c38f218a0`, eleven owned editor/app paths, no conflicts/root/provider/lock delta. Actual #1071 whole-source consumer is now merged. Status: merged; Integration screen/save/recovery validation pending. No new integrated build/browser/file/recovery check was run or claimed by that notice. Native source013/compiled001 and BINDING branch limitation remain separate preserved evidence. Available merged code does not require waiting solely for the unrun later UI gate before independent #1097 work.

Integration recorded the [exact merge receipt](https://github.com/barocss/barocss/issues/1093#issuecomment-6086289744) and [open validation follow-up](https://github.com/barocss/barocss/issues/674#issuecomment-6086290126). CAD #1097 remains the active parameter lifecycle slice. Its normal/failure UI observation, Help/manual binding and draft/focus return follow the existing commercial UX contract within its focused native flow; no additional merge gate is added.

## Latest Integration parameter code availability — #1097

Exact6aaefb79→ae8e9505 was adopted once at `bf8114e4be163050e9d44f9eed1ae729fcb09478`,10owned package/app paths, no provider/shared registration delta. [Merge receipt](https://github.com/barocss/barocss/issues/1097#issuecomment-6087035792); [current integrated follow-up](https://github.com/barocss/barocss/issues/674#issuecomment-6087036097). Actual #915 provider and private parameter candidate are available. Native003/001 remains author evidence; current build/UI/native file/refusal/Help/focus/recovery checks are pending. Native CLOSED is separate from Root acceptance. The newer #1104 referenced Face/Boolean repair handoff is the next existing code candidate; it is not generic integer Solid Boolean adoption.

## Latest Integration referenced repair availability — #1104

Exactae8e9505→a66965e6/two native commits was adopted once at `255fb8cc903e91abf09506f5c02ee5dd32ba4a52`,10owned package/app paths, no provider/shared registration changes. [Merge receipt](https://github.com/barocss/barocss/issues/1104#issuecomment-6087490646); [open current validation](https://github.com/barocss/barocss/issues/674#issuecomment-6087491080). Actual922provider supports private structure candidate Face/Boolean upsert/remove with explicit existing-leaf region repair; distance/options/new extrusion/parameter mixing remains separate. This is planar region/extrusion workflow, not integer Solid Boolean UI.

Native002/001 files/RGBA/Help/focus/refusal proof remains author evidence. Prepared compiled checkpoint, separately executed compiled flow/declaration consumer and pure surviving-selection proof remain distinct. First ArrowDown harness failure and real macOS i-typeahead/Tab/probe/popup cleanup are preserved. Current Root builds/UI/file/recovery and new-GPU compatibility are pending; native CLOSED is not their completion.

## Latest Integration Face corner availability — #1110

Exacta66965e6→4601d947/two native commits/twelve paths adopted once at `0881bdeef88092026713e041a609160e432c554b`. [Merge receipt](https://github.com/barocss/barocss/issues/1110#issuecomment-6089522138); [open current validation](https://github.com/barocss/barocss/issues/674#issuecomment-6089522381). No provider/root/lock/dependency changes. Adjacent authored endpoints only, graph/revision/Face/slot/Line/pole binding and actual922transaction remain within existing planar Face profile. GeneralCurve/NURBS/topology/Solid editing is separate. Original interruptedDownload/CONTACTguidance failure, native002/00120stages and prepared-versus-executed compiled states remain distinct. Files have no camera. Current Root build/UI/file/recovery/newGPU acceptance is pending; native CLOSED is author completion.

## Latest Integration construction inspector availability — #1116

Exact4601d947→76e7bf79, one commit/11 owned paths, adopted at `7ff00c2b9d59ff089f06916474bfe8e258bd9446`. [Merge receipt](https://github.com/barocss/barocss/issues/1116#issuecomment-6092061381); [open current validation](https://github.com/barocss/barocss/issues/674#issuecomment-6092061600). Actual937/931 providers are present; no provider/root/lock/dependency changed. One selected accepted output provides native section area, construction volume estimate and centroid. This is not1112Solid mass/inertia or overlapping-output union. Native001/00218stages, read/Help/focus/refusal/file/empty/disposal evidence remains separate from current Root checks. Prepared compiled state, headed001 viewport observation and unattended final002 consumer pass remain distinct. Native CLOSED is author completion only.

## Native delivery checkpoint — CE-P02 parameter lifecycle / #1097 (2026-10-10)

Native authoring is complete at clean child `ae8e9505fbe9cbbb58806b46ed615894343e5708`, parent `6aaefb79a3f0c6f740d6d3dc0037324ff36d2657`, branch `codex/cad-editor-parameter-lifecycle`, ten owned editor/app paths. Fixed CAD/interop/GPU/Viewer trees remain exactly the combined consumer-parent receipt. No provider/shared/root/lock/dependency delta. Native #1093 merged at0aa5ee03 with Integration screen/save/recovery pending is separate. #1097 Integration adoption and post-merge acceptance are also separate, pending.

Public pure `prepareParameterTransaction(actual BooleanExtrusionParameterTransaction)` adds candidate kind parameter and consumes actual #915. It copies descriptor-safe plain inputs, refuses unresolved scalar drafts/active candidates, calls the real parameter transaction once, rederives every explicitly selected1–4 native mesh and requires complete GPU scene admission/fresh RGBA before acceptance. Native controls exact revision+1, length table/order/type/identity/cycle/dependency/budgets. Acceptance adds one native history state, dirty/generation and stale-save invalidation while retaining leaf choice/displayGeneration/selection. Native #922 feature/extrusion transaction remains separate.

Lengths sidebar Add/Edit/Remove uses existing shadcn dialogs, friendly names and mm fields. Remove starts direct dependent parameter/distance repairs disabled/unchosen; only explicitly enabled replacements enter the real transaction. Missing/cyclic references and invalid resolved extrusion heights give actionable local instructions while retaining raw fields, repair selections, accepted native graph/history/view/camera/fresh frame. Cancel/Escape returns trigger focus; accepted removal returns Add length. Nested Length editing help closes to its Help trigger without losing raw draft/repairs/error. Header/actions stay visible while the repair body scrolls. Detailed limits/API/evidence remain in Help/manual, main fields remain concise. Feature UX task/reference/focus/authority/states are recorded in the existing Issue under commercial contract005d389; official Onshape Feature Basics was reviewed as documentation only, not observed browser compatibility.

Affected package-first/app-first/app-ux builds passed. Exact clean source-attempt-003.json and compiled-attempt-001.json passed, no page errors. Compiled public root/React/CSS, actual transitive native JS/types/declaration consumer and browser host passed without source fallback. Pure actual native guards include private request/result, zero getter execution, duplicate/remove-recreate, identity/type/cycle/missing parameter, invalid height, exact revision, final9/empty budget, active/draft/stale/history/capture. Missing references and dependent invalid heights are actual native PARAMETER, not invented DEPENDENCY.

Actual inclined four-leaf workflow adds length3, refuses raw4 through GPU scale0 with fresh unchanged pixels/camera/raw modal, accepts Edit4/Edit3, removes referenced base only with explicit dependent length repair, then removes design height only with four explicit authored distance repairs. Native heights2/3/4/5→3/4/5/6; complete feature IDs/order/original Face+Boolean definitions/options/unused signed zero stay exact. Undo/Redo retain four output choice and exact table/definitions. Genuine accepted Download→fresh browser Open→re-edit4 gives4/5/6/7mm, with independent native vector/top-bottom checks and actual non-background RGBA. Browser CDP composition events+isComposing Enter do not commit; Tab, Help focus/raw retention, invalid native height0 range guidance and parent unmount/remount with disposed GPU resources0 passed. No OS-wide IME certificate.

Normal/repair/GPU/native-height/fresh-file screenshots were inspected. Blank-looking geometry behind dialogs is opaque modal occlusion: source normal shell68615 pixels lie entirely inside both dialog rectangles. Fresh WebGL default-frame hash/camera retention is separate actual evidence; the composed screenshot does not prove visibility behind an opaque modal. No transient-cleared-buffer defect was indicated.

Evidence `/Users/user/.barocss-ai/v3/evidence-cad-editor-parameter-lifecycle`; immutable handoff `handoff-1097-ae8e9505.json`. Source001 stopped before new parameter UI because inherited fanout deliberately left a draft; composing runner now clicks real Discard before the separate lifecycle fixture. Source002 passed before final nested Help/fixed-body/range/IME refinements; final source003/compiled001 are distinct clean-head evidence. Owned52012/browser resources closed and checkout clean. No downloads/product push/PR/npm/deploy, broad suite/packing/parity/publication claim. Referenced Face/Boolean structural repair, suppression and reorder remain later independent work.

## Next bounded CE-P02 candidate — referenced Face/Boolean structural repair

Read-only native #922 audit atae8e9505 confirms a ready API for same-transaction authored feature replacement and explicit dependency repair. Actual final graph remains two original affine Face inputs, one coplanar Boolean and1–4 shared-region normal-extrusion leaves; working table≤8/operations≤8/final≤7. No parameter/feature transaction mixing, reorder or suppression. Existing `prepareExtrusionTransaction` intentionally excludes Face/Boolean; do not widen it silently.

A bounded new facade can replace referenced Face A using its actual authored input and fresh logical identity/slot, explicitly repair the sole Boolean operand, then remove old A in one native transaction. A separate transaction can replace the Boolean with fresh logical/native context and an admitted operation, explicitly repair all four extrusion region references, then remove old Boolean. Native original input/Plane/Line coefficients and parameters remain authority; no mesh-derived Face is invented. Current leaf IDs/slots/display choice survive, revision-qualified refs refresh, history/save authority follows actual private full-scene GPU gate. Missing repairs must genuinely refuse. Native area24→4, four inclined vectors, genuine full-file fresh re-edit and actual retained failure state give one runnable candidate. Source-backed readiness is not implementation or execution. New Issue/API/UX/paths/flow freeze and duplicate search must precede code.

CE-P02 referenced structural repair is active as [#1104 — replace referenced Face and Boolean features with explicit repairs](https://github.com/barocss/barocss/issues/1104), exact clean native parentae8e9505. Pre-code Issue freezes additive prepareReferencedFeatureTransaction/structure candidate, native #922 bounded original-input Face/Boolean replacement, explicit dependent operand/four region repairs, separate parameter/extrusion lifecycle, actual full GPU/frame/history/file authority, owned paths and one focused source/compiled flow. Main app replaces Face identity with its current authored input; no new coordinate editor/general solid Boolean is implied. Feature-level UX task/Help/keyboard/limits/reference and native/merged/integrated stages are recorded in the same Issue. No acceptance is inferred from dispatch.

## Merge-first availability — #1097 (2026-10-10)

Sole Integration reports once-only native6aaefb79→ae8e9505 adoption at local develop `bf8114e4be163050e9d44f9eed1ae729fcb09478`, ten owned editor/app paths, no conflict/provider/root/lock/dependency change. Actual native #915 length lifecycle/private GPU gate/explicit repairs/Help/focus code is merged. Status: merged; Integration screen/save/recovery validation pending. No new root build/browser/file/recovery execution is inferred from the merge notice; native source003/compiled001 remain separate evidence. #1104 continues from actual available native/provider code without waiting solely for the later integrated UI gate. Publication remains separate.

## Native delivery checkpoint — CE-P02 referenced structural repair / #1104 (2026-10-10)

Native authoring complete at clean child `a66965e609fc86345168cb5ffefed5124b1af1bd`, parent `ae8e9505fbe9cbbb58806b46ed615894343e5708`, branch `codex/cad-editor-referenced-repair`, ten owned editor/app paths. Native #1097 is merged separately atbf8114e4 with integrated screen/save/recovery pending. Actual CAD/interop/GPU/Viewer provider trees remain unchanged; no shared/root/lock/dependency edits. #1104 adoption, integrated screen/save/recovery and publication are separate pending stages.

Pure public `prepareReferencedFeatureTransaction(actual BooleanExtrusionFeatureTransaction)` adds structure candidate and consumes actual #922 once. Descriptor-safe copying, unresolved-draft/active guards and scope enforce at least one Face/Boolean operation. Existing extrusion upserts may change only regionFeatureId; creation/removal/distance/options mutation stays outside this facade. Native owns complete revision/identity/stable-option/working<=8/final two-Face/one-Boolean/1..4-leaf admission. Every current native mesh/revision-qualified ref is rebuilt and actual full GPU scene/fresh RGBA precedes acceptance. One authored history/generation/dirty/save capture update; logical leaf display choice/displayGeneration retained, removed selection clears. Separate actual pure surviving leaf selection/qualified revision refresh passed at the same final head. Existing #915 parameter and #1088 extrusion lifecycle remain separate.

Feature sidebar Face/Combine faces row Replace actions use existing shadcn modal controls and friendly generated names. Face replacement keeps its actual authored Plane/ordered Line input with fresh logical identity; this bounded UI does not add a coordinate editor. Combination replacement copies operands/budgets and chooses a real operation with fresh logical/native context. All direct dependent Boolean operand/extrusion region checkboxes start unchecked; only checked repairs enter the transaction before the old target removal. Missing/partial repairs reach actual DEPENDENCY. Native/GPU failure keeps modal operation/check choices/error/graph/history/view/camera/fresh frame. Nested Referenced feature replacement Help returns to its trigger without losing choices/error; fixed header/footer remain visible. Cancel/Escape restores old Replace focus; acceptance focuses the new row without selecting it. Manual topics: Referenced feature transactions / Replace referenced features. Feature-level task/states/authority/Help/reference/limits/keyboard record lives in the same Issue under commercial UX contract005d389, without extra campaign/gate.

Affected package/app final builds passed. Exact clean source-attempt-002.json and compiled-attempt-001.json passed, pageErrors[]. Actual published compiled root/React/CSS/transitive native JS/types/declaration consumer passed without source-runtime fallback. Pure guards check native GraphError revision/dependency/identity/request budgets, exact CONTACT and actual mesh BUDGET cause, private caller/candidate mutation, getter0/symbol/cycle, active/draft/stale/save/history and restricted existing-leaf region-only scope. Complete authored Boolean operands/slot/operation/budgets/fresh evaluation/prefix and feature order are explicitly compared, not inferred from commutative area. Original Face input/options/remaining parameters/leaf IDs/slots/options/distance definitions/-0 remain exact.

Actual four-leaf workflow replaces referenced Face with explicit Boolean operand repair and unchanged native core/real pixel hash/camera. Fresh Boolean replacement with explicit four leaf region repairs changes UV material area24→4 while native heights2/3/4/5 remain. Genuine GPU scale0 refusal preserves choices/source/history/camera/fresh RGBA; retry accepts. Undo/Redo restore exact complete feature arrays and keep four outputs. Genuine Download→fresh browser Open→shared length3 edit gives3/4/5/6mm on intersection, with independent inclined native vectors/top-bottom vertices and actual non-background pixels. Browser checkbox Space, closed-select typeahead i choosing Intersection, Tab/no auto commit, Help focus/choice preservation, Cancel/Escape, accepted new-row focus and parent unmount/remount/disposal0 passed. No OS-wide keyboard/IME certificate. Normal/full-repair/GPU-refusal/fresh-file screenshots inspected; opaque modal occlusion is separate from actual retained RGBA.

Evidence `/Users/user/.barocss-ai/v3/evidence-cad-editor-referenced-repair`, immutable handoff `handoff-1104-a66965e6.json`. First source001 at05243 passed Face/native/GPU stages then failed the assumption that ArrowDown immediately changes a headed macOS native select. Native menu close stalled; only verified own browser49676/direct child of flow49535 was terminated, own server closed, unrelated browsers untouched. Bounded actual select probes showed closed-select i/Tab works; final focused flow uses it. Two concrete Help scope corrections precede final a669 source002/compiled001. Existing use-client/chunk-size build warnings retained; no RSC certificate. Source was never edited while a Vite flow ran. Own52012/browser closed and checkout clean. No provider changes/downloads/product push/PR/npm/deploy, broad suite/packing/parity/release claim. Suppression/reorder and new Face coordinate/import workflows remain separate unsupported work.

## 2026-10-10 — #1104 local code availability and #1110 selection

Integration reported #1104 merged as `255fb8cc903e91abf09506f5c02ee5dd32ba4a52`, native `ae8e9505fbe9cbbb58806b46ed615894343e5708` to `a66965e609fc86345168cb5ffefed5124b1af1bd` (two commits, ten CAD Editor package/app paths). Parent/content/overlap/diff checks passed; no provider, root, lock or dependency changes. Native final builds, source002 and compiled001 receipts remain preserved. Status: **merged; integration validation pending**. No new integrated root build, screen, Save/Open or recovery pass is claimed. Immutable handoff and later merge notice remain separate records.

Next ready owned CE-N01 subset is [#1110](https://github.com/barocss/barocss/issues/1110), **feat(cad-editor): edit coupled native Face corner poles**. Freeze before code: accepted graph/revision/Face/slot/adjacent Line IDs and endpoint indices; one explicit XYZ/mm point changes exactly two native degree1 endpoints on the existing Face. Reuse actual #922 and #1104 transaction/full1–4 GPU gate. Native graph owns Save/Open; no projection, mesh authoring, general Curve-source scope, topology or paused629 expansion. The focused flow edits inclined corner `[.5,-3,.5]` to `[1,-3,1]`, observes actual intersection areaUV4→4.75/four original extrusion vectors and real RGBA, retains native/GPU refusals and runs genuine Download/fresh Open/re-edit. Package/app only; Integration remains sole adopter. Native parent is a66965e6; all provider trees are frozen in the external parent receipt.

## 2026-10-10 — #1110 native coupled Face corner completion

[#1110](https://github.com/barocss/barocss/issues/1110) completed in the native author checkout: `a66965e609fc86345168cb5ffefed5124b1af1bd` → `4601d947403e1fe13abafcdca791fc55f3d4b7bb`, two commits and twelve owned CAD Editor package/app paths. Public `getFaceCorners` binds current graph/revision/Face/slot/ordered adjacent Line/pole indices. `prepareFaceCornerEdit` copies two native endpoint triples on the existing Face, uses one real #922 upsert and the existing full current1–4 mesh/GPU scene/fresh RGBA gate. Native IDs/order/Plane/other coefficients/knots/weights/options/sibling/Boolean/parameters including-0/leaves/view/camera/surviving Face selection remain intact. Exact endpoint-bit closure is already required by native admission; no displayable near-closure route is claimed. Finite authored Plane-domain support is explicit.

Affected package build passed at16c9ef1b; its complete package tree is identical at4601d947. Final app build passed with4601d947 code. Clean source002 and compiled001 at4601d947 both passed20 stages/pageErrors[]; public root/React/CSS/native JS/types and declaration consumer passed without source runtime fallback. The compiled preparation receipt remains `prepared-not-consumer-executed`; actual compiled consumer PASS is recorded separately. Genuine inclined FaceA corner `[.5,-3,.5]` → `[1,-3,1]` changes intersection areaUV4→4.75. All four native extrusions preserve heights2/3/4/5 and original inclined vectors/top-bottom coordinates; all four accepted mesh evaluations and GPU scene entries match independent native results/current refs, with changed real RGBA at retained camera. Genuine Download/fresh Open/re-edit `[.75,-3,.75]` produces areaUV4.375 and four current references. Native files exclude camera; fresh-context image size can differ. Undo/Redo, raw/native/history/frame retention for actual coplanarity/domain/concave/CONTACT/GPUscale0, stale/private/getter0/draft/active/capture guards, Tab/Enter/CDP composition plus DOMisComposing, Help/Cancel/Escape/focus and actual zero-resource disposal/remount passed. Local browser composition evidence is not OS-wide IME certification.

First clean source001 at16c9ef1b failed at incorrect Download accessible-name/event Promise handling before normal receipt save. Original logs/screenshots and a recovered partial failed receipt remain; no final acceptance or disposal0 claim is attached to that attempt. Primary screenshot review also found CONTACT wrongly routed to plane guidance; minimal precedence/pattern fix and a real CONTACT guidance assertion passed in source002/compiled001. First-failure amendment: [6088496840](https://github.com/barocss/barocss/issues/1110#issuecomment-6088496840).

Evidence `/Users/user/.barocss-ai/v3/evidence-cad-editor-face-corner`; source002 SHA256 `659e7f1abed86903c7197e224a4ff7b5df07754b756aaf0f80cb56530d82b6a6`; compiled001 SHA256 `a60f6ebd38a58a9399852b1ed0b0bca8580146a3f3458fd54d824ce2375fdb79`; handoff `handoff-1110-4601d947.json` SHA256 `ce1bd9e89dfe9e65f0a24b1492f475cafea6622e1b82c55cbbe5e8da439d737d`. Provider/root/lock/dependency trees remain unchanged. **Native complete; integration merge/validation pending; unpublished.** Sole Integration will reconcile the exact aggregate once; no new integrated root screen/Save/Open/recovery claim.

Next ready owned CE-E01 candidate is a selected native extrusion properties consumer: original section area, construction volume estimate and centroid with actual qualified binding, units/empty/null/budget semantics and no certified Solid/mass claim. Existing native/interop provider is source-backed ready; read-only audit found no dedicated open editor consumer. No properties code or new Issue was started before #1110 completion.

## 2026-10-10 — #1110 merged availability and #1116 native properties selection

Integration reported #1110 merged as `0881bdeef88092026713e041a609160e432c554b`, native `a66965e609fc86345168cb5ffefed5124b1af1bd`→`4601d947403e1fe13abafcdca791fc55f3d4b7bb` (two commits/twelve CAD Editor package/app paths). Ancestry/base/overlap/diff checks passed without conflicts; actual #1104/#922 are available. Provider/root/lock/dependency changes remain absent. Native source002/compiled001 and first-failure evidence remain separate from the later notice. Status **merged; integration validation pending**. No new integrated root/screen/file/recovery/new-GPU acceptance is claimed.

Next [#1116](https://github.com/barocss/barocss/issues/1116), **feat(cad-editor): inspect qualified native extrusion construction properties**, freezes the CE-E01 selected-output consumer. Public `inspectExtrusionProperties` uses the private accepted graph and actual qualified interop937/CAD931 property bridge; no mesh/bounds/pose measure and no source/history mutation. Explicit native area/construction volume estimate/geometric centroid, units, current binding, empty0/null and budget semantics stay visible. No density/mass/inertia/Solid/manufacturing certificate. A synchronous explicit inspector query invalidates on accepted native revision/selection changes and retains valid reports across camera/display-only actions. One source/compiled flow observes actual corner/shared-length edits, per-leaf independent native/physical loop-moment comparisons, read/refusal retention and genuine Save/Open/re-edit. Native parent4601d947/provider trees are frozen before code; sole Integration remains adopter.


## 2026-10-10 — #1116 native selected extrusion properties completion

[#1116](https://github.com/barocss/barocss/issues/1116) is native complete at clean `4601d947403e1fe13abafcdca791fc55f3d4b7bb` → `76e7bf79609b524db62329d9b9f8d99acfbdf636`, one commit/eleven owned package/app paths, branch `codex/cad-editor-extrusion-properties`. Public `inspectExtrusionProperties` and typed optional React propertiesOptions/onProperties use the private accepted graph and actual interop937/CAD931. Explicit accepted-revision area(mm2), construction volume estimate(mm3) and geometric centroid(mm) preserve full native result/qualified binding through a private copied callback. Reads do not emit or change source/history/drafts/capture/native or display generation. Session plus accepted native generation guards stale cache even when Open keeps native ID/revision; selection/unmount invalidates, camera/display-only actions retain. Actual same-ID/revision Open also clears selection, so that test does not isolate generation guard necessity. Refusal keeps a still-current report; retry clears only its corresponding query error.

Affected package/app builds passed at exact source tree76e7. Clean headed source001 and final unattended headless compiled002 each passed18 stages/pageErrors[]. Actual public root/React/CSS/native JS/types and declaration consumer passed with no source runtime fallback. Prepared compiled receipt stays prepared-not-consumer-executed; consumer PASS is separate. Initial area4*sqrt2/heights2–5, edited corner area4.75*sqrt2, shared base3/heights3–6 and fresh file base4/top7 measures match both native provider and independent physical XY moments on original X=Z support geometry. This independent calculation is fixture-specific. Query readback preserves real RGBA/camera, pending/active queries remain accepted-only, private getter/caller ownership/stale/range/native budget guards retain snapshots/capture. Actual compiled TypeError/options getter0 probe passed. Real BUDGET0 refusal/retry, Space/Tab/Help/focus, genuine Download/fresh Open/re-edit/full authored/-0 preservation, same-ID/revision changed-content Open, empty0/null/background and GPU resources0/remount passed. No query report is serialized.

There was no failed acceptance attempt. Headed compiled001 passed but primary briefly opened/closed DevTools while inspecting slow, still-progressing execution. Its viewport perturbation is recorded, and unchanged-head compiled002 ran without UI intervention. Source normal/refusal/empty and final compiled normal/refusal/empty/fresh screenshots were inspected. No source edit occurred during a live flow. Evidence `/Users/user/.barocss-ai/v3/evidence-cad-editor-extrusion-properties`; source001 SHA256 `2a3d95d92d7a77bdcb11fc00b0943e7944079e7c90e2fb8aed28a8fc8a3e2877`; compiled002 SHA256 `f3c4c92f01461ce11502f072e9e989900d44b418c2b8543e9cc5ad351d5714a7`; immutable handoff `handoff-1116-76e7bf79.json` SHA256 `d536b3c9265b7017336061f9c783dc806dd1b2614c9b9af85d12d882310a74c4`.

Provider/root/lock/dependency trees are unchanged. **Native complete; integration merge/validation pending; unpublished.** Native properties are construction estimates for one output, with no topology/Solid/mass/inertia/manufacturing certification or overlap union/total. New integrated Root/screen/file/recovery acceptance is not claimed; #1110 merge0881bdee and its pending checks stay separate.

Next source-backed ready owned CE-X01 candidate is native canonical-document export review/download through existing CAD715: qualified original bodies, actual IGES126/128 writer/loss report, explicit derived IDs, -0 normalization and full-ID sidecar. Native JSON save identity must remain unchanged; feature-graph export/STEP/IGES reimport are unsupported. The audit found no editor export facade or duplicate editor export Issue. Freeze one bounded Issue/API/paths/source+compiled flow before implementation; actual provider availability remains distinct from a new consumer proof.


## 2026-10-10 — #1116 merged availability and #1121 native IGES selection

Integration reported once-only adoption of #1116 at `7ff00c2b9d59ff089f06916474bfe8e258bd9446`, exact4601d947→76e7bf79/one commit/eleven owned editor package/app paths. Parent ancestry/base/overlap/diff checks passed without conflicts; actual interop937/CAD931 are present and provider/root/lock/dependency trees unchanged. Native builds/source001/finalcompiled002 and headed DevTools observation remain separate preserved evidence. **Merged; integration validation pending.** No new integrated Root/screen/file/recovery/new-GPU pass is claimed by the notice.

Next [#1121](https://github.com/barocss/barocss/issues/1121), **feat(cad-editor): review qualified native IGES exports**, freezes CE-X01 against native parent76e7bf79. Pure accepted getExportCapabilities/inspectExport/exportAccepted use actual CAD715 original Source0 Curve126/Surface128 writer and complete loss/identity report; no source/history/native save-state mutation. Reusable explicit review modal selects qualified original bodies independently of display, shows derived IDs/units/original-frame/-0 normalization/8-character truncation-collision and full-ID sidecar, then downloads actual .igs/report as separate actions. Feature-graph/STEP/GLB writer adoption and IGES reimport/certification remain unsupported. One source/compiled focused native body/edit/export/file/recovery flow is frozen before code; native availability is not new consumer acceptance. Official Onshape [Exporting Files](https://cad.onshape.com/help/Content/File/exporting_files.htm), reviewed2026-10-10, supplies selection/options/explicit-export and parametric-history-exclusion UX patterns only; it is not native provider evidence. Planner was notified once only of the new Issue number/title.
