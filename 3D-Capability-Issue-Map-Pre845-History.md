# Capability map before845 reconciliation

Complete previous text preserved. Use [current map](3D-Capability-Issue-Map).

# Capability-to-Issue map

Specification revision1 — 2026-10-08, [#699](https://github.com/barocss/barocss/issues/699). This inventory has **129 stable CAD product requirement IDs** from #528–#542. Targets are copied from their actual tracker bodies; partial child links do not complete a broad target. Issue state and implementation/integration/consumer stages remain distinct.

The map is complete as a requirement inventory. A row labelled **no bounded implementation child frozen yet** is a planning gap, not an executable task. Its linked existing epic owns preparation of the smallest valid child when selected. Do not start code from the broad row or mark it done from an adjacent prototype. This prevents speculative duplicate feature cards and records the remaining detailed-contract work explicitly.

Six new missing cards under this revision: #712 authored envelope/data roles, #713 qualified references/frames, #714 document migration, #715 export capability/loss mappings, #716 NURBS visual selection sets, #717 explicit mesh lighting. Reuse #697/#700 Viewer, #701 Motion and current Canvas2D cards; no duplicates.

Each selected implementation child must freeze exact DTO/API/version/frame/units/limits/ownership, valid/invalid examples, real dependencies and one observed acceptance flow. Canonical and NURBS details are in [document requirements](CAD-Document-Contract), [NURBS authoring](CAD-NURBS-Authoring-Contract) and [module contracts](3D-Library-Module-Contracts).

## canonical native modelling specification — [#528](https://github.com/barocss/barocss/issues/528)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| CAN-01 | Current original geometry/construction/topology contract and exporter boundary | [#544](https://github.com/barocss/barocss/issues/544) | Baseline contract documented |
| CAN-02 | Versioned product document with bodies, features and stable IDs | [#557](https://github.com/barocss/barocss/issues/557), [#712](https://github.com/barocss/barocss/issues/712) | Bounded feature document and integrated direct-geometry document1; broader product domains remain planned |
| CAN-03 | Explicit units, coordinate frames and transform semantics | [#506](https://github.com/barocss/barocss/issues/506), [#643](https://github.com/barocss/barocss/issues/643), [#670](https://github.com/barocss/barocss/issues/670), [#713](https://github.com/barocss/barocss/issues/713) | Per-format frames/poses exist; common binding planned |
| CAN-04 | Owned native geometry/topology references and persistent identity | [#634](https://github.com/barocss/barocss/issues/634), [#713](https://github.com/barocss/barocss/issues/713) | Bounded refs exist; persistent product binding planned |
| CAN-05 | Feature/constraint/parameter records separate from derived caches | [#557](https://github.com/barocss/barocss/issues/557), [#558](https://github.com/barocss/barocss/issues/558), [#559](https://github.com/barocss/barocss/issues/559), [#712](https://github.com/barocss/barocss/issues/712) | Bounded authored graphs and document1 source-versus-derived roles exist; feature/constraint/cache integration remains planned |
| CAN-06 | Schema validation, migration and backward compatibility | [#522](https://github.com/barocss/barocss/issues/522), [#642](https://github.com/barocss/barocss/issues/642), [#714](https://github.com/barocss/barocss/issues/714) | Per-file profiles exist; product migration planned |
| CAN-07 | Exporter capability/loss/diagnostic and source-ID mapping contract | [#544](https://github.com/barocss/barocss/issues/544), [#527](https://github.com/barocss/barocss/issues/527), [#685](https://github.com/barocss/barocss/issues/685), [#715](https://github.com/barocss/barocss/issues/715) | Actual writer subsets; common report planned |
| CAN-08 | Canonical saved source versus computed geometry versus preview distinction | [#544](https://github.com/barocss/barocss/issues/544), [#642](https://github.com/barocss/barocss/issues/642) | Source/native/display roles documented |

## workspace, view and selection — [#529](https://github.com/barocss/barocss/issues/529)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| UI-01 | Viewport-first workspace and accepted versus staged state | [#646](https://github.com/barocss/barocss/issues/646) | Current Part accepted/draft profile |
| UI-02 | Orbit, pan, zoom and explicit frame selection | [#506](https://github.com/barocss/barocss/issues/506), [#643](https://github.com/barocss/barocss/issues/643), [#665](https://github.com/barocss/barocss/issues/665) | Current camera/transform profiles |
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
| SK-01 | XY workplane sketch document and native curve identity | [#531](https://github.com/barocss/barocss/issues/531) | Planned group; no bounded implementation child frozen yet |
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
| CON-02 | Radius/diameter and angular dimensions | [#532](https://github.com/barocss/barocss/issues/532) | Planned group; no bounded implementation child frozen yet |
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
| PAR-01 | Named parameter table and dimensional units | [#545](https://github.com/barocss/barocss/issues/545), [#559](https://github.com/barocss/barocss/issues/559) | Typed source and driving subset |
| PAR-02 | Bounded original expression parser with no eval | [#545](https://github.com/barocss/barocss/issues/545) | Bounded expression compiler |
| PAR-03 | Dependency/cycle detection and deterministic recomputation | [#543](https://github.com/barocss/barocss/issues/543), [#545](https://github.com/barocss/barocss/issues/545), [#557](https://github.com/barocss/barocss/issues/557) | Source/feature dependency subsets |
| PAR-04 | Editable feature tree and construction provenance | [#551](https://github.com/barocss/barocss/issues/551), [#557](https://github.com/barocss/barocss/issues/557) | Bounded feature document; full host tracker remains |
| PAR-05 | Suppression, reorder and dependent-feature handling | [#533](https://github.com/barocss/barocss/issues/533) | Planned group; no bounded implementation child frozen yet |
| PAR-06 | Stable topology references after parameter changes | [#533](https://github.com/barocss/barocss/issues/533) | Planned group; no bounded implementation child frozen yet |
| PAR-07 | Configuration/parameter sets and selective rebuild | [#533](https://github.com/barocss/barocss/issues/533) | Planned group; no bounded implementation child frozen yet |
| PAR-08 | Atomic failed-feature recovery with Undo/project compatibility | [#557](https://github.com/barocss/barocss/issues/557), [#642](https://github.com/barocss/barocss/issues/642) | Scoped atomic recovery/history |

## core parametric part features — [#534](https://github.com/barocss/barocss/issues/534)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| PART-01 | Practical closed-box create/update and native preview | [#546](https://github.com/barocss/barocss/issues/546), [#555](https://github.com/barocss/barocss/issues/555) | Practical bounded box profile |
| PART-02 | Solid profile extrusion with explicit cap/validity subset | [#555](https://github.com/barocss/barocss/issues/555), [#563](https://github.com/barocss/barocss/issues/563) | Restricted box/polygon prism profiles |
| PART-03 | Revolve feature | [#610](https://github.com/barocss/barocss/issues/610), [#612](https://github.com/barocss/barocss/issues/612), [#613](https://github.com/barocss/barocss/issues/613), [#623](https://github.com/barocss/barocss/issues/623) | Bounded revolve family |
| PART-04 | Sweep feature | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |
| PART-05 | Loft feature | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |
| PART-06 | Additive/subtractive profile operations | [#642](https://github.com/barocss/barocss/issues/642), [#650](https://github.com/barocss/barocss/issues/650) | Bounded holes/material faces; general operations remain |
| PART-07 | Linear/circular feature patterns | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |
| PART-08 | Mirror and transformed feature copies | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |
| PART-09 | Reusable primitive/feature presets | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |
| PART-10 | Multi-body feature results with identity and rebuild | [#534](https://github.com/barocss/barocss/issues/534) | Planned group; no bounded implementation child frozen yet |

## intersections, trims and solid boolean operations — [#535](https://github.com/barocss/barocss/issues/535)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| BREP-01 | General native edge/face/loop/shell/body representation | [#634](https://github.com/barocss/barocss/issues/634), [#648](https://github.com/barocss/barocss/issues/648), [#650](https://github.com/barocss/barocss/issues/650) | Qualified bounded topology families |
| BREP-02 | Curve-curve and curve-surface intersections | [#639](https://github.com/barocss/barocss/issues/639), [#640](https://github.com/barocss/barocss/issues/640), [#641](https://github.com/barocss/barocss/issues/641), [#727](https://github.com/barocss/barocss/issues/727) | Existing degree1/2 Curve/affine Plane and coincident rectangular clipping subsets; wide native span consumer planned. General Curve–Curve/curved-Surface intersections remain open. |
| BREP-03 | Surface-surface intersection and trim curves | [#649](https://github.com/barocss/barocss/issues/649), [#651](https://github.com/barocss/barocss/issues/651) | Supported surface/affine material interval families |
| BREP-04 | Trimmed-face/pcurve ownership and orientation | [#645](https://github.com/barocss/barocss/issues/645), [#648](https://github.com/barocss/barocss/issues/648), [#650](https://github.com/barocss/barocss/issues/650) | Bounded trims/pcurves/orientation |
| BREP-05 | Solid union/subtraction/intersection | [#535](https://github.com/barocss/barocss/issues/535) | Planned group; no bounded implementation child frozen yet |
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
| SURF-01 | Control-point and rational-weight editing | [#619](https://github.com/barocss/barocss/issues/619), [#625](https://github.com/barocss/barocss/issues/625), [#646](https://github.com/barocss/barocss/issues/646), [#647](https://github.com/barocss/barocss/issues/647), [#629](https://github.com/barocss/barocss/issues/629) | Native edit and Surface host; Curve host paused |
| SURF-02 | Knot insertion/removal and degree operations | [#617](https://github.com/barocss/barocss/issues/617), [#620](https://github.com/barocss/barocss/issues/620), [#627](https://github.com/barocss/barocss/issues/627), [#652](https://github.com/barocss/barocss/issues/652), [#686](https://github.com/barocss/barocss/issues/686), [#696](https://github.com/barocss/barocss/issues/696) | Refinement/degree subsets; wider reader planned |
| SURF-03 | Curve interpolation/fit with explicit error controls | [#537](https://github.com/barocss/barocss/issues/537) | Planned group; no bounded implementation child frozen yet |
| SURF-04 | Ruled/lofted/swept/revolved surfaces | [#505](https://github.com/barocss/barocss/issues/505), [#610](https://github.com/barocss/barocss/issues/610), [#612](https://github.com/barocss/barocss/issues/612), [#613](https://github.com/barocss/barocss/issues/613), [#623](https://github.com/barocss/barocss/issues/623) | Open extrusion/revolve subsets |
| SURF-05 | Surface control net editing and local selection | [#646](https://github.com/barocss/barocss/issues/646), [#647](https://github.com/barocss/barocss/issues/647), [#716](https://github.com/barocss/barocss/issues/716) | Single-pole host; selection set planned |
| SURF-06 | G0/G1/G2 continuity and derivative inspection | [#507](https://github.com/barocss/barocss/issues/507) | Native D1 guards; G0/G1/G2 product work remains |
| SURF-07 | Trim/join/extend/fill supported surface boundaries | [#622](https://github.com/barocss/barocss/issues/622), [#667](https://github.com/barocss/barocss/issues/667), [#676](https://github.com/barocss/barocss/issues/676), [#680](https://github.com/barocss/barocss/issues/680) | Native split/join/region subsets; general freeform trim remains |
| SURF-08 | Iso-curves, curvature and surface-analysis displays | [#621](https://github.com/barocss/barocss/issues/621), [#654](https://github.com/barocss/barocss/issues/654) | Parameter curves; curvature/analysis remains |
| SURF-09 | Freeform surface to supported closed body | [#537](https://github.com/barocss/barocss/issues/537) | Planned group; no bounded implementation child frozen yet |
| SURF-10 | Native accuracy/continuity/singularity and exchange regression | [#537](https://github.com/barocss/barocss/issues/537) | Planned group; no bounded implementation child frozen yet |

## parts, instances and assemblies — [#538](https://github.com/barocss/barocss/issues/538)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| ASM-01 | Part instances and shared versus copied geometry | [#643](https://github.com/barocss/barocss/issues/643), [#670](https://github.com/barocss/barocss/issues/670), [#693](https://github.com/barocss/barocss/issues/693) | Display/native placement subsets; model-set planned |
| ASM-02 | Transform and coordinate-frame hierarchy | [#643](https://github.com/barocss/barocss/issues/643), [#670](https://github.com/barocss/barocss/issues/670), [#713](https://github.com/barocss/barocss/issues/713) | Per-format poses; common frame binding planned |
| ASM-03 | Assembly document save/reopen and external part references | [#712](https://github.com/barocss/barocss/issues/712), [#713](https://github.com/barocss/barocss/issues/713), [#693](https://github.com/barocss/barocss/issues/693) | Qualified product documents/sets planned |
| ASM-04 | Bounded align/coincident/concentric mates | [#538](https://github.com/barocss/barocss/issues/538) | Planned group; no bounded implementation child frozen yet |
| ASM-05 | Mate degrees-of-freedom and contradiction diagnostics | [#538](https://github.com/barocss/barocss/issues/538) | Planned group; no bounded implementation child frozen yet |
| ASM-06 | Multi-part selection/edit and dependency refresh | [#538](https://github.com/barocss/barocss/issues/538) | Planned group; no bounded implementation child frozen yet |
| ASM-07 | Exploded/section views and visibility controls | [#538](https://github.com/barocss/barocss/issues/538) | Planned group; no bounded implementation child frozen yet |
| ASM-08 | Assembly scale/performance and identity regression | [#538](https://github.com/barocss/barocss/issues/538) | Planned group; no bounded implementation child frozen yet |

## interchange and format adapters — [#539](https://github.com/barocss/barocss/issues/539)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| XCHG-01 | Select export target independently of native modelling spec | [#544](https://github.com/barocss/barocss/issues/544), [#715](https://github.com/barocss/barocss/issues/715) | Adapter boundary; common report planned |
| XCHG-02 | Original bounded solid STEP export | [#527](https://github.com/barocss/barocss/issues/527) | Bounded STEP research; product support not claimed |
| XCHG-03 | Supported STEP geometry/topology import | [#539](https://github.com/barocss/barocss/issues/539) | Planned group; no bounded implementation child frozen yet |
| XCHG-04 | Retained NURBS curve/surface IGES export | [#500](https://github.com/barocss/barocss/issues/500), [#544](https://github.com/barocss/barocss/issues/544) | Supported original IGES geometry |
| XCHG-05 | Supported IGES import | [#539](https://github.com/barocss/barocss/issues/539) | Planned group; no bounded implementation child frozen yet |
| XCHG-06 | Mesh export such as STL with approximation reporting | [#656](https://github.com/barocss/barocss/issues/656), [#685](https://github.com/barocss/barocss/issues/685) | GLB display support; STL remains a separate requirement |
| XCHG-07 | Planar drawing/profile export such as DXF/SVG | [#539](https://github.com/barocss/barocss/issues/539) | Planned group; no bounded implementation child frozen yet |
| XCHG-08 | Per-format capability, loss, unit and entity-ID reports | [#685](https://github.com/barocss/barocss/issues/685), [#715](https://github.com/barocss/barocss/issues/715) | Scoped asset mappings; common capability/loss report planned |
| XCHG-09 | Round-trip, corrupt-file and schema/reader regression | [#539](https://github.com/barocss/barocss/issues/539) | Planned group; no bounded implementation child frozen yet |

## measurement, properties and engineering drawings — [#540](https://github.com/barocss/barocss/issues/540)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| ENG-01 | Native distance/angle/radius measurements | [#683](https://github.com/barocss/barocss/issues/683), [#689](https://github.com/barocss/barocss/issues/689), [#695](https://github.com/barocss/barocss/issues/695), [#700](https://github.com/barocss/barocss/issues/700) | Native point-distance subsets and typed point-pair contract are locally integrated; angle/radius and certified accuracy remain open |
| ENG-02 | Area, volume, bounds and centre-of-mass properties | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-03 | Material density and mass/inertia with unit semantics | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-04 | Section planes and native section curves | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-05 | Orthographic and isometric drawing views | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-06 | Dimensions, annotations and drawing sheets | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-07 | Supported PDF/SVG/drawing export | [#540](https://github.com/barocss/barocss/issues/540) | Planned group; no bounded implementation child frozen yet |
| ENG-08 | Measurement accuracy and source-geometry identity checks | [#683](https://github.com/barocss/barocss/issues/683), [#700](https://github.com/barocss/barocss/issues/700) | Original-point authority; full accuracy remains |

## product reliability and measured performance — [#541](https://github.com/barocss/barocss/issues/541)

| Requirement | Product target | Current partial child / planned card | Coverage |
|---|---|---|---|
| QA-01 | Explicit supported/unsupported capability matrix | [#699](https://github.com/barocss/barocss/issues/699) | Current supported/profile map; full product matrix evolves |
| QA-02 | Native math/solver/topology regression and negative controls | [#541](https://github.com/barocss/barocss/issues/541) | Planned group; no bounded implementation child frozen yet |
| QA-03 | Real user-task UI/project/export regression corpus | [#541](https://github.com/barocss/barocss/issues/541) | Planned group; no bounded implementation child frozen yet |
| QA-04 | Accepted-state failure recovery and resource lifetime | [#665](https://github.com/barocss/barocss/issues/665), [#670](https://github.com/barocss/barocss/issues/670), [#679](https://github.com/barocss/barocss/issues/679) | Scoped refusal/resources; mixed browser proof pending |
| QA-05 | File migration and long-session recovery | [#714](https://github.com/barocss/barocss/issues/714) | Product migration/recovery planned |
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
