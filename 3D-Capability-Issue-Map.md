# Capability-to-Issue map

Specification revision2 /845 reconciliation — 2026-10-08, [#699](https://github.com/barocss/barocss/issues/699). This inventory has **129 stable CAD product requirement IDs** from #528–#542. Targets are copied from their actual tracker bodies; partial child links do not complete a broad target. Issue state and implementation/integration/consumer stages remain distinct.

[Audit845](https://github.com/barocss/barocss/issues/845) preserved all129 IDs. Epic-only mapping means missing explicit child links, not proof of no implementation. [Prior map](3D-Capability-Issue-Map-Pre845-History) is retained. Native/integrated/display subsets below do not complete broad targets. Integration alone owns shared product/root/lock; modules choose their own Issues.

The map is complete as a requirement inventory. A row labelled **no bounded implementation child frozen yet** is a planning gap, not an executable task. Its linked existing epic owns preparation of the smallest valid child when selected. Do not start code from the broad row or mark it done from an adjacent prototype. This prevents speculative duplicate feature cards and records the remaining detailed-contract work explicitly.

Current subsets712–717 have their own actual receipts;714 is current-format inspection/identity or explicit source0 wrapping, not historical document migration. Viewer-owned pose and Motion retirement supersede the earlier Motion role. Reuse current module Issues/manuals; no duplicate native APIs or fixed order.

Each selected implementation child must freeze exact DTO/API/version/frame/units/limits/ownership, valid/invalid examples, real dependencies and one observed acceptance flow. Canonical and NURBS details are in [document requirements](CAD-Document-Contract), [NURBS authoring](CAD-NURBS-Authoring-Contract) and [module contracts](3D-Library-Module-Contracts).

## canonical native modelling specification — [#528](https://github.com/barocss/barocss/issues/528)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| CAN-01 | Current original geometry/construction/topology contract and exporter boundary | [#544](https://github.com/barocss/barocss/issues/544) | Baseline contract documented |
| CAN-02 | Versioned product document with bodies, features and stable IDs | [#557](https://github.com/barocss/barocss/issues/557), [#712](https://github.com/barocss/barocss/issues/712) | Bounded feature document and integrated direct-geometry document1; broader product domains remain planned |
| CAN-03 | Explicit units, coordinate frames and transform semantics | [#506](https://github.com/barocss/barocss/issues/506), [#643](https://github.com/barocss/barocss/issues/643), [#670](https://github.com/barocss/barocss/issues/670), [#713](https://github.com/barocss/barocss/issues/713) | Integrated713 source-qualified revisions and explicit identity/known-axis unit mapping; general frame graphs remain open. |
| CAN-04 | Owned native geometry/topology references and persistent identity | [#634](https://github.com/barocss/barocss/issues/634), [#713](https://github.com/barocss/barocss/issues/713) | Integrated713 native source/asset/body/geometry references and stale revision checks; general persistent topology naming remains open. |
| CAN-05 | Feature/constraint/parameter records separate from derived caches | [#557](https://github.com/barocss/barocss/issues/557), [#558](https://github.com/barocss/barocss/issues/558), [#559](https://github.com/barocss/barocss/issues/559), [#712](https://github.com/barocss/barocss/issues/712) | Bounded authored graphs and document1 source-versus-derived roles exist; feature/constraint/cache integration remains planned |
| CAN-06 | Schema validation, migration and backward compatibility | [#522](https://github.com/barocss/barocss/issues/522), [#642](https://github.com/barocss/barocss/issues/642), [#714](https://github.com/barocss/barocss/issues/714) | Current document1 validation/identity and explicit source0 wrapping integrated714. Early canonical schema/API/examples evolve together; historical canonical readers/migration are not required. Later release compatibility is a separate owner decision. |
| CAN-07 | Exporter capability/loss/diagnostic and source-ID mapping contract | [#544](https://github.com/barocss/barocss/issues/544), [#527](https://github.com/barocss/barocss/issues/527), [#685](https://github.com/barocss/barocss/issues/685), [#715](https://github.com/barocss/barocss/issues/715)  [#786](https://github.com/barocss/barocss/issues/786) | Integrated715 current IGES capability/loss/ref-to-output report; Loader786 separately exports derived document GLB. No general STEP or native roundtrip claim. |
| CAN-08 | Canonical saved source versus computed geometry versus preview distinction | [#544](https://github.com/barocss/barocss/issues/544), [#642](https://github.com/barocss/barocss/issues/642) | Source/native/display roles documented |

## workspace, view and selection — [#529](https://github.com/barocss/barocss/issues/529)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| UI-01 | Viewport-first workspace and accepted versus staged state | [#646](https://github.com/barocss/barocss/issues/646) | Current Part accepted/draft profile |
| UI-02 | Orbit, pan, zoom and explicit frame selection | [#506](https://github.com/barocss/barocss/issues/506), [#643](https://github.com/barocss/barocss/issues/643), [#665](https://github.com/barocss/barocss/issues/665) | Current camera/transform profiles; Viewer [#906](https://github.com/barocss/barocss/issues/906#issuecomment-6072059594) and [#912](https://github.com/barocss/barocss/issues/912#issuecomment-6072183088) have actual locally integrated original control-hull one-body/2–4-body fit; general frame/assembly/tight-extrema requirements remain separate. |
| UI-03 | Screen picking and body/face/edge/vertex selection | [#647](https://github.com/barocss/barocss/issues/647), [#665](https://github.com/barocss/barocss/issues/665), [#688](https://github.com/barocss/barocss/issues/688) | Surface/pole subsets; mixed geometry picking planned |
| UI-04 | Multi-selection and selection filters | [#716](https://github.com/barocss/barocss/issues/716) | Explicit pole selection set planned |
| UI-05 | Object/part/feature tree and properties | [#646](https://github.com/barocss/barocss/issues/646), [#557](https://github.com/barocss/barocss/issues/557) | Current object tree and bounded feature doc |
| UI-06 | Workplane/grid/axes and snapping feedback | [#529](https://github.com/barocss/barocss/issues/529) | Planned group; no bounded implementation child frozen yet |
| UI-07 | Direct manipulation handles and precise numerical input | [#643](https://github.com/barocss/barocss/issues/643), [#647](https://github.com/barocss/barocss/issues/647), [#716](https://github.com/barocss/barocss/issues/716) | Object/single-pole XYZ; group translation planned |
| UI-08 | Keyboard shortcuts, contextual tools and readable errors | [#643](https://github.com/barocss/barocss/issues/643), [#647](https://github.com/barocss/barocss/issues/647) | Current tool/cancel subset |

## documents and modelling history — [#530](https://github.com/barocss/barocss/issues/530)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| DOC-01 | New/open/save and accepted local project round trip | [#522](https://github.com/barocss/barocss/issues/522), [#642](https://github.com/barocss/barocss/issues/642), [#712](https://github.com/barocss/barocss/issues/712) | Current project/scene profiles; product envelope planned |
| DOC-02 | Atomic modelling Undo/Redo with primitive editability | [#557](https://github.com/barocss/barocss/issues/557), [#642](https://github.com/barocss/barocss/issues/642) | Scoped atomic authoring/history |
| DOC-03 | Multiple bodies and named objects with stable references | [#642](https://github.com/barocss/barocss/issues/642), [#712](https://github.com/barocss/barocss/issues/712), [#713](https://github.com/barocss/barocss/issues/713) | Named objects exist; product refs planned |
| DOC-04 | Whole-box and later multi-part document encoding | [#557](https://github.com/barocss/barocss/issues/557), [#642](https://github.com/barocss/barocss/issues/642), [#712](https://github.com/barocss/barocss/issues/712) | Bounded part/scene files |
| DOC-05 | Autosave, crash recovery and explicit unsaved changes | [#530](https://github.com/barocss/barocss/issues/530) | Planned group; no bounded implementation child frozen yet |
| DOC-06 | Copy/duplicate/delete and dependent-feature diagnostics | [#530](https://github.com/barocss/barocss/issues/530) | Planned group; no bounded implementation child frozen yet |
| DOC-07 | Document version migration and imported-data provenance | [#714](https://github.com/barocss/barocss/issues/714) | Product migration/provenance planned |
| DOC-08 | Reusable templates and repeatable example/gallery files | [#530](https://github.com/barocss/barocss/issues/530) | Planned group; no bounded implementation child frozen yet |

## planar sketch and profile tools — [#531](https://github.com/barocss/barocss/issues/531)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| SK-01 | XY workplane sketch document and native curve identity | [#531](https://github.com/barocss/barocss/issues/531)  [#583](https://github.com/barocss/barocss/issues/583), [#783](https://github.com/barocss/barocss/issues/783), [#805](https://github.com/barocss/barocss/issues/805) | Native Sketch0 intent/evaluate/update/serde integrated583; one-Line UI783 and actual polyline/rectangle UI805 are integrated.805 merged `db74ab1750a77b2bad294b4a3097f42835798807`, final browser repair `1f0f9b7355f77f74044ac2efde1cf651f1a5c03c`: real pointer/numeric/UndoRedo/434-byte Save/cold chooser-Open flow passed. Host admits two profiles; general sketch/dimension/constraint scope remains open. |
| SK-02 | Line, polyline and rectangle profile tools | [#547](https://github.com/barocss/barocss/issues/547), [#553](https://github.com/barocss/barocss/issues/553), [#561](https://github.com/barocss/barocss/issues/561) | Bounded native profiles; host tracker remains |
| SK-03 | Circle and arc profile tools | [#548](https://github.com/barocss/barocss/issues/548), [#554](https://github.com/barocss/barocss/issues/554) | Native arc/circle subsets; full host tracker remains |
| SK-04 | Bezier/NURBS sketch curve tool | [#625](https://github.com/barocss/barocss/issues/625), [#629](https://github.com/barocss/barocss/issues/629) | Native Curve edit; paused host claim |
| SK-05 | Endpoint/midpoint/centre/grid snapping | [#531](https://github.com/barocss/barocss/issues/531) | Planned group; no bounded implementation child frozen yet |
| SK-06 | Trim/extend/split and closed-profile detection | [#531](https://github.com/barocss/barocss/issues/531) | Planned group; no bounded implementation child frozen yet |
| SK-07 | Construction geometry and sketch layers | [#531](https://github.com/barocss/barocss/issues/531) | Planned group; no bounded implementation child frozen yet |
| SK-08 | Profile selection, edit/commit and part-feature handoff | [#531](https://github.com/barocss/barocss/issues/531) | Planned group; no bounded implementation child frozen yet |

## sketch dimensions and geometric constraints — [#532](https://github.com/barocss/barocss/issues/532)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| CON-01 | Driving linear dimensions | [#549](https://github.com/barocss/barocss/issues/549), [#559](https://github.com/barocss/barocss/issues/559) | Anchored driving-axis subset |
| CON-02 | Radius/diameter and angular dimensions | [#532](https://github.com/barocss/barocss/issues/532)  [#606](https://github.com/barocss/barocss/issues/606), [#608](https://github.com/barocss/barocss/issues/608), [#609](https://github.com/barocss/barocss/issues/609) | Integrated radius-driven circle and parameter/profile lifecycle subsets606/608/609; general diameter/angular dimension solver remains open. |
| CON-03 | Coincident, horizontal, vertical and fixed constraints | [#550](https://github.com/barocss/barocss/issues/550), [#558](https://github.com/barocss/barocss/issues/558) | Bounded XY equality subset |
| CON-04 | Parallel/perpendicular and equal-length constraints | [#532](https://github.com/barocss/barocss/issues/532) | Planned group; no bounded implementation child frozen yet |
| CON-05 | Tangent, concentric and symmetry constraints | [#532](https://github.com/barocss/barocss/issues/532) | Planned group; no bounded implementation child frozen yet |
| CON-06 | Under/over/fully constrained diagnostics | [#558](https://github.com/barocss/barocss/issues/558) | Scoped solver degrees-of-freedom diagnostics |
| CON-07 | Bounded solve, degeneracy and contradiction detection | [#558](https://github.com/barocss/barocss/issues/558) | Scoped native solve/refusal |
| CON-08 | Interactive drag with accepted-state rollback | [#532](https://github.com/barocss/barocss/issues/532) | Planned group; no bounded implementation child frozen yet |
| CON-09 | Constraint selection/edit/delete and source provenance | [#532](https://github.com/barocss/barocss/issues/532) | Planned group; no bounded implementation child frozen yet |
| CON-10 | Solver tolerances, residuals and deterministic regression corpus | [#532](https://github.com/barocss/barocss/issues/532) | Planned group; no bounded implementation child frozen yet |

## parameters and editable feature graph — [#533](https://github.com/barocss/barocss/issues/533)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| PAR-01 | Named parameter table and dimensional units | [#545](https://github.com/barocss/barocss/issues/545), [#559](https://github.com/barocss/barocss/issues/559) | Typed source and driving subset; [915 actual lifecycle](https://github.com/barocss/barocss/issues/915#issuecomment-6072462999) integrates native graph0 parameter create/upsert/remove with explicit reference repair. General expression/feature families remain open. |
| PAR-02 | Bounded original expression parser with no eval | [#545](https://github.com/barocss/barocss/issues/545) | Bounded expression compiler |
| PAR-03 | Dependency/cycle detection and deterministic recomputation | [#543](https://github.com/barocss/barocss/issues/543), [#545](https://github.com/barocss/barocss/issues/545), [#557](https://github.com/barocss/barocss/issues/557), [#903](https://github.com/barocss/barocss/issues/903) | Source/feature dependency subsets #903 is prototype-integrated at `558dfbf3286609684c2dde40b18361efa036bcca` ([receipt6072171540](https://github.com/barocss/barocss/issues/903#issuecomment-6072171540)): four typed native features/eight parameters/qualified revisions, seven actual states and30 refusals. General graph/lifecycle and planned Loader914 consumption remain separate. |
| PAR-04 | Editable feature tree and construction provenance | [#551](https://github.com/barocss/barocss/issues/551), [#557](https://github.com/barocss/barocss/issues/557), [#585](https://github.com/barocss/barocss/issues/585), [#601](https://github.com/barocss/barocss/issues/601), [#608](https://github.com/barocss/barocss/issues/608), [#903](https://github.com/barocss/barocss/issues/903) | [Actual specialized graph APIs/receipts/limits](CAD-Manual-Feature-Graphs): typed dependencies and native extrusion outputs integrated. General mixed-operation part graph stays open. #903 is prototype-integrated at `558dfbf3286609684c2dde40b18361efa036bcca` ([receipt6072171540](https://github.com/barocss/barocss/issues/903#issuecomment-6072171540)): four typed native features/eight parameters/qualified revisions, seven actual states and30 refusals. General graph/lifecycle and planned Loader914 consumption remain separate. |
| PAR-05 | Suppression, reorder and dependent-feature handling | [#533](https://github.com/barocss/barocss/issues/533), [#585](https://github.com/barocss/barocss/issues/585), [#601](https://github.com/barocss/barocss/issues/601), [#603](https://github.com/barocss/barocss/issues/603), [#608](https://github.com/barocss/barocss/issues/608) | Bounded suppression/add/remove/rebind and explicit dependency repair are integrated. General operation ordering/reorder/selective rebuild remains open. |
| PAR-06 | Stable topology references after parameter changes | [#533](https://github.com/barocss/barocss/issues/533), [#585](https://github.com/barocss/barocss/issues/585), [#608](https://github.com/barocss/barocss/issues/608) | Specialized authored/generated role identities and reserved-ID repair exist. General persistent topology naming after arbitrary construction/Boolean edits remains open. |
| PAR-07 | Configuration/parameter sets and selective rebuild | [#533](https://github.com/barocss/barocss/issues/533) | Planned group; no bounded implementation child frozen yet |
| PAR-08 | Atomic failed-feature recovery with Undo/project compatibility | [#557](https://github.com/barocss/barocss/issues/557), [#642](https://github.com/barocss/barocss/issues/642) | Scoped atomic recovery/history |

## core parametric part features — [#534](https://github.com/barocss/barocss/issues/534)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| PART-01 | Practical closed-box create/update and native preview | [#546](https://github.com/barocss/barocss/issues/546), [#555](https://github.com/barocss/barocss/issues/555) | Practical bounded box profile |
| PART-02 | Solid profile extrusion with explicit cap/validity subset | [#555](https://github.com/barocss/barocss/issues/555), [#563](https://github.com/barocss/barocss/issues/563), [#888](https://github.com/barocss/barocss/issues/888) | Restricted box/polygon prism profiles [#888](https://github.com/barocss/barocss/issues/888#issuecomment-6069768007) integrates capped native Shell construction from #881 regions/all components/holes along actual support normal at `4ffea1a801be8de3e1ef574ff84a629858af1a1a`; six file results and 21 refusals passed. Solid/sewing/manifold certification stays open; filled Shell mesh [#896 receipt](https://github.com/barocss/barocss/issues/896#issuecomment-6071540191) is locally integrated at `a19ff754d9d4852f5eaad6a28fccaa8604873f1e`, with six actual saved-file results and 18 refusals. GPU #904 CPU preparation is separately integrated, while own renderer #908 and Loader #905 target adoption remain separate. |
| PART-03 | Revolve feature | [#610](https://github.com/barocss/barocss/issues/610), [#612](https://github.com/barocss/barocss/issues/612), [#613](https://github.com/barocss/barocss/issues/613), [#623](https://github.com/barocss/barocss/issues/623) | Bounded revolve family |
| PART-04 | Sweep feature | [#534](https://github.com/barocss/barocss/issues/534), [#934](https://github.com/barocss/barocss/issues/934) | 934frozen active fixed-orientation rational Curve profile×rail tensor translation Surface. No native completion yet; transported frame/feature/caps/B-Rep/Solid/general sweep remains open |
| PART-05 | Loft feature | [#534](https://github.com/barocss/barocss/issues/534)  [#616](https://github.com/barocss/barocss/issues/616), [#630](https://github.com/barocss/barocss/issues/630), [#631](https://github.com/barocss/barocss/issues/631)  [#847](https://github.com/barocss/barocss/issues/847) | Integrated two-section ruled616/630/631 and same-basis THREE-section degreeV2 loft847 at615a0b302aca445fa3043412d983bd25f6fc77f9 (actual receipt6063133624). General arbitrary-section/guide/sweep/solid remains open; GPU853 and Loader855/edited-middle854 adoption are distinct. |
| PART-06 | Additive/subtractive profile operations | [#642](https://github.com/barocss/barocss/issues/642), [#650](https://github.com/barocss/barocss/issues/650) | Bounded holes/material faces; general operations remain |
| PART-07 | Linear/circular feature patterns | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |
| PART-08 | Mirror and transformed feature copies | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |
| PART-09 | Reusable primitive/feature presets | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |
| PART-10 | Multi-body feature results with identity and rebuild | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |

## intersections, trims and solid boolean operations — [#535](https://github.com/barocss/barocss/issues/535)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| BREP-01 | General native edge/face/loop/shell/body representation | [#634](https://github.com/barocss/barocss/issues/634), [#648](https://github.com/barocss/barocss/issues/648), [#650](https://github.com/barocss/barocss/issues/650), [#888](https://github.com/barocss/barocss/issues/888) | Qualified bounded topology families [#888](https://github.com/barocss/barocss/issues/888#issuecomment-6069768007) integrates capped native Shell construction from #881 regions/all components/holes along actual support normal at `4ffea1a801be8de3e1ef574ff84a629858af1a1a`; six file results and 21 refusals passed. Solid/sewing/manifold certification stays open; filled Shell mesh [#896 receipt](https://github.com/barocss/barocss/issues/896#issuecomment-6071540191) is locally integrated at `a19ff754d9d4852f5eaad6a28fccaa8604873f1e`, with six actual saved-file results and 18 refusals. GPU #904 CPU preparation is separately integrated, while own renderer #908 and Loader #905 target adoption remain separate. |
| BREP-02 | Curve-curve and curve-surface intersections | [#639](https://github.com/barocss/barocss/issues/639), [#640](https://github.com/barocss/barocss/issues/640), [#641](https://github.com/barocss/barocss/issues/641), [#727](https://github.com/barocss/barocss/issues/727)  [#781](https://github.com/barocss/barocss/issues/781), [#793](https://github.com/barocss/barocss/issues/793), [#644](https://github.com/barocss/barocss/issues/644), [#881](https://github.com/barocss/barocss/issues/881), [#887](https://github.com/barocss/barocss/issues/887) | Integrated wide degree1/2 Curve-affine Plane727 and single/wide cubic781/793 subsets.644 actual coplanar degree1/2 Curve versus a native finite two-pole Line includes bounded overlap, original parameters and owned bindings; integrated `5918bcdd785f03234929ee9a3b1edbdd3bc69b31` ([receipt](https://github.com/barocss/barocss/issues/644#issuecomment-6040941282)). Coincident support/UV/ambiguity policies are explicit; general Curve-Curve/curved Surface intersections remain open. #881 integrated native coplanar linear-face arrangement/union/intersection/difference with original source/parameter/pcurve lineage and explicit contact/uncertainty refusal.887 dedicated raw XYZ/mm filled mesh and true-boundary preview is integrated ab886bc0acbb61fe5cf5234caf775c609e1e3075; target adoption remains separate. |
| BREP-03 | Surface-surface intersection and trim curves | [#649](https://github.com/barocss/barocss/issues/649), [#651](https://github.com/barocss/barocss/issues/651) | Supported surface/affine material interval families |
| BREP-04 | Trimmed-face/pcurve ownership and orientation | [#645](https://github.com/barocss/barocss/issues/645), [#648](https://github.com/barocss/barocss/issues/648), [#650](https://github.com/barocss/barocss/issues/650), [#881](https://github.com/barocss/barocss/issues/881), [#887](https://github.com/barocss/barocss/issues/887) | Bounded trims/pcurves/orientation #881 integrated native coplanar linear-face arrangement/union/intersection/difference with original source/parameter/pcurve lineage and explicit contact/uncertainty refusal.887 dedicated raw XYZ/mm filled mesh and true-boundary preview is integrated ab886bc0acbb61fe5cf5234caf775c609e1e3075; target adoption remains separate. |
| BREP-05 | Solid union/subtraction/intersection | [#535](https://github.com/barocss/barocss/issues/535), [#881](https://github.com/barocss/barocss/issues/881), [#887](https://github.com/barocss/barocss/issues/887) | Native881 planar-region union/intersection/difference is integrated59c1c02b095c6b3ddbf5bd9f9b14754589b9f3f9 with actual source/file/public flow.887 filled preview is integrated ab886bc0acbb61fe5cf5234caf775c609e1e3075; it is not solid certification. Solid Boolean remains open; no sewing/global quality claim. |
| BREP-06 | Topology sewing/join with explicit policy | [#535](https://github.com/barocss/barocss/issues/535) | Planned group; no bounded implementation child frozen yet |
| BREP-07 | Manifold, self-intersection and degeneracy validation | [#535](https://github.com/barocss/barocss/issues/535) | Planned group; no bounded implementation child frozen yet |
| BREP-08 | Persistent edge/face naming and geometric matching | [#535](https://github.com/barocss/barocss/issues/535) | Planned group; no bounded implementation child frozen yet |
| BREP-09 | Tolerance policy and hard failure/unsupported diagnostics | [#634](https://github.com/barocss/barocss/issues/634), [#648](https://github.com/barocss/barocss/issues/648), [#651](https://github.com/barocss/barocss/issues/651) | Per-operation tolerance/refusal profiles |

## detailed solid modelling operations — [#536](https://github.com/barocss/barocss/issues/536)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| DETAIL-01 | Fillet on supported edges | [#536](https://github.com/barocss/barocss/issues/536) | Planned group; no bounded implementation child frozen yet |
| DETAIL-02 | Chamfer | [#536](https://github.com/barocss/barocss/issues/536) | Planned group; no bounded implementation child frozen yet |
| DETAIL-03 | Holes and bounded countersink/counterbore features | [#642](https://github.com/barocss/barocss/issues/642), [#650](https://github.com/barocss/barocss/issues/650) | Hole/material subsets; general details remain |
| DETAIL-04 | Shell/thickness/offset | [#536](https://github.com/barocss/barocss/issues/536) | Planned group; no bounded implementation child frozen yet |
| DETAIL-05 | Draft on supported faces | [#536](https://github.com/barocss/barocss/issues/536) | Planned group; no bounded implementation child frozen yet |
| DETAIL-06 | Face move/offset and direct-edit semantics | [#536](https://github.com/barocss/barocss/issues/536) | Planned group; no bounded implementation child frozen yet |
| DETAIL-07 | Split body and section-derived features | [#536](https://github.com/barocss/barocss/issues/536) | Planned group; no bounded implementation child frozen yet |
| DETAIL-08 | Feature failure limits and editable dimension history | [#536](https://github.com/barocss/barocss/issues/536) | Planned group; no bounded implementation child frozen yet |

## nurbs curve and surface authoring — [#537](https://github.com/barocss/barocss/issues/537)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| SURF-01 | Control-point and rational-weight editing | [#619](https://github.com/barocss/barocss/issues/619), [#625](https://github.com/barocss/barocss/issues/625), [#646](https://github.com/barocss/barocss/issues/646), [#647](https://github.com/barocss/barocss/issues/647), [#629](https://github.com/barocss/barocss/issues/629)  [#804](https://github.com/barocss/barocss/issues/804), [#810](https://github.com/barocss/barocss/issues/810) | Integrated804 64-pole absolute coordinate/weight edits and unchanged old profile; actual Loader810 consumer integrated. Unified Curve editor629 remains paused; general freeform authoring not complete. |
| SURF-02 | Knot insertion/removal and degree operations | [#617](https://github.com/barocss/barocss/issues/617), [#620](https://github.com/barocss/barocss/issues/620), [#627](https://github.com/barocss/barocss/issues/627), [#652](https://github.com/barocss/barocss/issues/652), [#686](https://github.com/barocss/barocss/issues/686), [#696](https://github.com/barocss/barocss/issues/696) | Refinement/degree subsets; wider reader planned |
| SURF-03 | Curve interpolation/fit with explicit error controls | [#537](https://github.com/barocss/barocss/issues/537) | Planned group; no bounded implementation child frozen yet |
| SURF-04 | Ruled/lofted/swept/revolved surfaces | [#505](https://github.com/barocss/barocss/issues/505), [#610](https://github.com/barocss/barocss/issues/610), [#612](https://github.com/barocss/barocss/issues/612), [#613](https://github.com/barocss/barocss/issues/613), [#623](https://github.com/barocss/barocss/issues/623)  [#616](https://github.com/barocss/barocss/issues/616), [#630](https://github.com/barocss/barocss/issues/630), [#631](https://github.com/barocss/barocss/issues/631)  [#847](https://github.com/barocss/barocss/issues/847) | Integrated two-section ruled616/630/631 and same-basis THREE-section degreeV2 loft847 at615a0b302aca445fa3043412d983bd25f6fc77f9 (actual receipt6063133624). General arbitrary-section/guide/sweep/solid remains open; GPU853 and Loader855/edited-middle854 adoption are distinct. [#934](https://github.com/barocss/barocss/issues/934) now freezes the independent rational-profile/path translation-sweep Surface; fixed orientation only, actual native evidence pending. |
| SURF-05 | Surface control net editing and local selection | [#646](https://github.com/barocss/barocss/issues/646), [#647](https://github.com/barocss/barocss/issues/647), [#716](https://github.com/barocss/barocss/issues/716) | Single-pole host; selection set planned |
| SURF-06 | G0/G1/G2 continuity and derivative inspection | [#507](https://github.com/barocss/barocss/issues/507) | Native D1 guards; G0/G1/G2 product work remains |
| SURF-07 | Trim/join/extend/fill supported surface boundaries | [#622](https://github.com/barocss/barocss/issues/622), [#667](https://github.com/barocss/barocss/issues/667), [#676](https://github.com/barocss/barocss/issues/676), [#680](https://github.com/barocss/barocss/issues/680)  [#672](https://github.com/barocss/barocss/issues/672), [#694](https://github.com/barocss/barocss/issues/694), [#839](https://github.com/barocss/barocss/issues/839) | Integrated Curve reversal672, Surface-axis reversal694 and wide Curve reversal839 plus split/join/region subsets; general trimmed boundaries/extend/fill/sewing remain open. |
| SURF-08 | Iso-curves, curvature and surface-analysis displays | [#621](https://github.com/barocss/barocss/issues/621), [#654](https://github.com/barocss/barocss/issues/654) | Parameter curves; curvature/analysis remains |
| SURF-09 | Freeform surface to supported closed body | [#537](https://github.com/barocss/barocss/issues/537) | Planned group; no bounded implementation child frozen yet |
| SURF-10 | Native accuracy/continuity/singularity and exchange regression | [#537](https://github.com/barocss/barocss/issues/537) | Planned group; no bounded implementation child frozen yet |

## parts, instances and assemblies — [#538](https://github.com/barocss/barocss/issues/538)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| ASM-01 | Part instances and shared versus copied geometry | [#643](https://github.com/barocss/barocss/issues/643), [#670](https://github.com/barocss/barocss/issues/670), [#693](https://github.com/barocss/barocss/issues/693), [#863](https://github.com/barocss/barocss/issues/863), [#876](https://github.com/barocss/barocss/issues/876) | Native #863 integrated46f3b6a4d559b7633b92d135c571baac52478ac2: shared complete native refs/distinct instance IDs, actual source/file/compiled proof. Copy/source replacement/topology and renderer adoption remain separate. Native member add/remove is planned876; new source copying/replacement remains open. |
| ASM-02 | Transform and coordinate-frame hierarchy | [#643](https://github.com/barocss/barocss/issues/643), [#670](https://github.com/barocss/barocss/issues/670), [#713](https://github.com/barocss/barocss/issues/713), [#863](https://github.com/barocss/barocss/issues/863) | Native #863 integrated bounded rigid parentWorld*local hierarchy and explicit local-vs-instance mm query; actual edit/reparent/three-axis-order and refusal flow passed. Not global rigidity certification. |
| ASM-03 | Assembly document save/reopen and external part references | [#712](https://github.com/barocss/barocss/issues/712), [#713](https://github.com/barocss/barocss/issues/713), [#693](https://github.com/barocss/barocss/issues/693), [#863](https://github.com/barocss/barocss/issues/863) | Native #863 integrated assembly0 embedding unchanged canonical parts with strict Save/Open/revision updates. External parts/registry/hash pinning/refresh remain open. |
| ASM-04 | Bounded align/coincident/concentric mates | [#538](https://github.com/barocss/barocss/issues/538) | Planned group; no bounded implementation child frozen yet |
| ASM-05 | Mate degrees-of-freedom and contradiction diagnostics | [#538](https://github.com/barocss/barocss/issues/538) | Planned group; no bounded implementation child frozen yet |
| ASM-06 | Multi-part selection/edit and dependency refresh | [#538](https://github.com/barocss/barocss/issues/538), [#876](https://github.com/barocss/barocss/issues/876) | #876 plans revision-checked native instance add/remove with explicit ref/order/parent semantics, reusing integrated863. General multi-part editing and dependency/source refresh remain open; no new structural API implemented. |
| ASM-07 | Exploded/section views and visibility controls | [#538](https://github.com/barocss/barocss/issues/538)  [#800](https://github.com/barocss/barocss/issues/800) | Integrated Viewer800 display visibility/isolation subset only; authored assembly/mates/exploded/section product remains open. |
| ASM-08 | Assembly scale/performance and identity regression | [#538](https://github.com/barocss/barocss/issues/538) | Planned group; no bounded implementation child frozen yet |

## interchange and format adapters — [#539](https://github.com/barocss/barocss/issues/539)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| XCHG-01 | Select export target independently of native modelling spec | [#544](https://github.com/barocss/barocss/issues/544), [#715](https://github.com/barocss/barocss/issues/715)  [#786](https://github.com/barocss/barocss/issues/786) | Integrated715 actual current native IGES report and separate Loader786 derived GLB selection; general target/native interchange remains open. |
| XCHG-02 | Original bounded solid STEP export | [#527](https://github.com/barocss/barocss/issues/527) | Bounded STEP research; product support not claimed |
| XCHG-03 | Supported STEP geometry/topology import | [#539](https://github.com/barocss/barocss/issues/539) | Planned group; no bounded implementation child frozen yet |
| XCHG-04 | Retained NURBS curve/surface IGES export | [#500](https://github.com/barocss/barocss/issues/500), [#544](https://github.com/barocss/barocss/issues/544) | Supported original IGES geometry |
| XCHG-05 | Supported IGES import | [#539](https://github.com/barocss/barocss/issues/539) | Planned group; no bounded implementation child frozen yet |
| XCHG-06 | Mesh export such as STL with approximation reporting | [#656](https://github.com/barocss/barocss/issues/656), [#685](https://github.com/barocss/barocss/issues/685) | GLB display support; STL remains a separate requirement |
| XCHG-07 | Planar drawing/profile export such as DXF/SVG | [#539](https://github.com/barocss/barocss/issues/539) | Planned group; no bounded implementation child frozen yet |
| XCHG-08 | Per-format capability, loss, unit and entity-ID reports | [#685](https://github.com/barocss/barocss/issues/685), [#715](https://github.com/barocss/barocss/issues/715)  [#786](https://github.com/barocss/barocss/issues/786) | Integrated715 IGES capability/loss/unit/native-ref/entity sidecar and Loader786 derived GLB report; no general per-format/native roundtrip certification. |
| XCHG-09 | Round-trip, corrupt-file and schema/reader regression | [#539](https://github.com/barocss/barocss/issues/539) | Planned group; no bounded implementation child frozen yet |

## measurement, properties and engineering drawings — [#540](https://github.com/barocss/barocss/issues/540)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| ENG-01 | Native distance/angle/radius measurements | [#683](https://github.com/barocss/barocss/issues/683), [#689](https://github.com/barocss/barocss/issues/689), [#695](https://github.com/barocss/barocss/issues/695), [#700](https://github.com/barocss/barocss/issues/700)  [#857](https://github.com/barocss/barocss/issues/857) | Native point-distance subsets/typed pair contract integrated;857 is locally integrated at `c1669d371ec2ab81b78faa6a19294988af5b52ed`: source-qualified native derivative-integrated Curve arc-length ESTIMATE, actual seven accepted results/fifteen refusals ([receipt](https://github.com/barocss/barocss/issues/857#issuecomment-6064146827)). It is not display chord length or a certified global error bound. General angle/radius/engineering accuracy remains open. |
| ENG-02 | Area, volume, bounds and centre-of-mass properties | [#540](https://github.com/barocss/barocss/issues/540)  [#852](https://github.com/barocss/barocss/issues/852), [#859](https://github.com/barocss/barocss/issues/859) | Native852 original positive control-hull AABB/extent/boxCenter is integratedb90a9de621ed06ad1900779c8288f65fbb7fbde0. Conservative hull only. [#859](https://github.com/barocss/barocss/issues/859#issuecomment-6064969573) is locally integrated at `616b4b352b2a3776ad8e7955b05aefc489426e91`: actual native-Jacobian parameterized area estimate/source/file/compiled flow, eight accepted results/fifteen refusals. Heuristic estimate only; no certified global area or consumer adoption. Tight extrema/trimmed B-Rep area/volume/centre of mass/pose/display bounds remain open. [#931](https://github.com/barocss/barocss/issues/931) is prototype-integrated at `6288af61eed5d2d634ececeeaf3b4523a7755e57` ([receipt6074144289](https://github.com/barocss/barocss/issues/931#issuecomment-6074144289)), with seven actual measures/seventeen refusals from original trims/supportD1; bounded construction property only. Density/mass/inertia/generalSolid/global certification remain open. |
| ENG-03 | Material density and mass/inertia with unit semantics | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-04 | Section planes and native section curves | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-05 | Orthographic and isometric drawing views | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-06 | Dimensions, annotations and drawing sheets | [#540](https://github.com/barocss/barocss/issues/540)  [#807](https://github.com/barocss/barocss/issues/807) | Integrated Viewer807 native parameter-point projection for host-owned labels only; dimensions/drawing sheets and authored annotation product remain open. |
| ENG-07 | Supported PDF/SVG/drawing export | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-08 | Measurement accuracy and source-geometry identity checks | [#683](https://github.com/barocss/barocss/issues/683), [#700](https://github.com/barocss/barocss/issues/700) | Original-point authority; full accuracy remains |

## product reliability and measured performance — [#541](https://github.com/barocss/barocss/issues/541)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| QA-01 | Explicit supported/unsupported capability matrix | [#699](https://github.com/barocss/barocss/issues/699) | Current supported/profile map; full product matrix evolves |
| QA-02 | Native math/solver/topology regression and negative controls | [#541](https://github.com/barocss/barocss/issues/541) | Planned group; no bounded implementation child frozen yet |
| QA-03 | Real user-task UI/project/export regression corpus | [#541](https://github.com/barocss/barocss/issues/541) | Planned group; no bounded implementation child frozen yet |
| QA-04 | Accepted-state failure recovery and resource lifetime | [#665](https://github.com/barocss/barocss/issues/665), [#670](https://github.com/barocss/barocss/issues/670), [#679](https://github.com/barocss/barocss/issues/679) | Scoped refusal/resources; mixed browser proof pending |
| QA-05 | File migration and long-session recovery | [#714](https://github.com/barocss/barocss/issues/714)  [#530](https://github.com/barocss/barocss/issues/530), [#541](https://github.com/barocss/barocss/issues/541) | Current-only canonical format714 is integrated; no early historical document migration layer. Autosave/recovery/long-session reliability remains separate open530/541 work; later release compatibility requires a declared policy. |
| QA-06 | Adaptive preview/LOD with honest approximation bounds | [#661](https://github.com/barocss/barocss/issues/661), [#696](https://github.com/barocss/barocss/issues/696) | Bounded adaptive observations; wide consumer planned |
| QA-07 | Large-part/assembly timing and memory comparisons | [#541](https://github.com/barocss/barocss/issues/541) | Planned group; no bounded implementation child frozen yet |
| QA-08 | Desktop/mobile/keyboard usability and accessible labels | [#541](https://github.com/barocss/barocss/issues/541) | Planned group; no bounded implementation child frozen yet |
| QA-09 | Packed consumers, docs and separately authorized release gates | [#657](https://github.com/barocss/barocss/issues/657) | Public compiled config; publication is separate |

## compiler front end, semantic model IR and lowering — [#542](https://github.com/barocss/barocss/issues/542)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| COMP-01 | Reusable lexical/parser AST with source ranges | [#543](https://github.com/barocss/barocss/issues/543) | Actual ranged own front end |
| COMP-02 | Explicit semantic symbol, kind and unit checking | [#543](https://github.com/barocss/barocss/issues/543), [#545](https://github.com/barocss/barocss/issues/545) | Names/types/units checking |
| COMP-03 | Versioned own model IR and original native lowering | [#543](https://github.com/barocss/barocss/issues/543), [#545](https://github.com/barocss/barocss/issues/545) | Versioned IR/native lowering |
| COMP-04 | Compatible legacy source-v0/v1 front ends | [#543](https://github.com/barocss/barocss/issues/543) | Explicit source0/1 fronts |
| COMP-05 | Typed parameters and bounded expression language | [#545](https://github.com/barocss/barocss/issues/545) | Typed bounded expressions |
| COMP-06 | Feature-node registry and dependency diagnostics | [#557](https://github.com/barocss/barocss/issues/557) | Bounded feature dependency profile |
| COMP-07 | Structured diagnostic/source-map/compiler tooling | [#543](https://github.com/barocss/barocss/issues/543), [#545](https://github.com/barocss/barocss/issues/545) | Structured ranged diagnostics |
| COMP-08 | Document/module version and deterministic compile caching policy | [#542](https://github.com/barocss/barocss/issues/542) | Planned group; no bounded implementation child frozen yet |

## Exact partial Integration and consumer evidence —845

Each row proves only its named native or display subset. These are existing executed receipts; no build/browser/reader was rerun for this mapping transaction. General product requirements above remain open.

| Subset Issue | Exact local Integration SHA | Actual receipt |
|---|---|---|
| #583 | `c435dc921034eb32ffde083b2dfbe4d3b44362ea` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/583#issuecomment-6022190456) |
| #606 | `f0245ccadb401389149b4002447d527bba33b030` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/606#issuecomment-6028756326) |
| #608 | `56bc541ebb7f0eae1dfed01d78832ee57d616e61` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/608#issuecomment-6028945377) |
| #609 | `5b305b08a9c0a9600daf2b99f3262a119e9ad80f` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/609#issuecomment-6028973666) |
| #616 | `f4d836ab00d57d15d44bdcc82f60648189ffa2b0` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/616#issuecomment-6030258127) |
| #630 | `b5e49c580b1bdf48c4bcf84b8d4d2b8f7f4775cb` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/630#issuecomment-6031647300) |
| #631 | `6e21c6ab711bb7d89899352924b2fa72c0d41638` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/631#issuecomment-6031648238) |
| #713 | `bb4c3cca91aa570da15a8c4c39fa73e5a4659a27` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/713#issuecomment-6057124606) |
| #714 | `8161b222e21bb0fc47f92a60d39ba47ca45d35ff` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/714#issuecomment-6057491150) |
| #715 | `203d61049d764281217be351d459be7c5d566888` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/715#issuecomment-6058784960) |
| #727 | `576a8c6575867acf2dea72a7688d417f4daf83f7` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/727#issuecomment-6057790286) |
| #781 | `a36553d43fda59babc993741ece59362bb62e582` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/781#issuecomment-6060466555) |
| #793 | `d664677990b13d904046d63e269cbb490e5bffa6` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/793#issuecomment-6060893061) |
| #804 | `579b09ae7f6603d29106505792046a2533632b8a` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/804#issuecomment-6061847291) |
| #839 | `7cbb66ecdc37dc57504431050f7bc4a26f506821` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/839#issuecomment-6062488463) |
| #783 | `2f012a1a68ad8190669972904c2648f31a0713c2` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/783#issuecomment-6060679747) |
| #800 | `8b54a33b6cb5f70f54aee51658bc876c1fd196b8` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/800#issuecomment-6061378465) |
| #807 | `bcf1f581130338c4ed4c27a2e14e04b1bdadc252` | [build/actual scoped flow](https://github.com/barocss/barocss/issues/807#issuecomment-6062101037) |

#805 remains active at this snapshot; its future completion does not establish general sketch constraints. Viewer800/807 are display-only subsets, not assembly/drawing authorship. Canonical714 is current-only validation/identity/wrapping, not a recovery or historical migration system.
