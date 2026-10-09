# 3D library backlog and readiness

The 2026-10-09 owner instruction assigns Integration execution roadmap, next-Issue selection, missing-Issue creation and verified completion updates to Execute Integration. See the [current Integration roadmap](3D-Library-Integration-Roadmap). Planner receives only created Issue numbers and titles for this workflow. Module claims and detailed product requirements remain the sources of scoped work.

Current specification revision2 /845 coverage — 2026-10-08, [#699](https://github.com/barocss/barocss/issues/699). [Product contracts](3D-Library-Specification) · [Complete requirement map](3D-Capability-Issue-Map). [Previous backlog](3D-Library-Backlog-History-2026-10-08) is preserved as history, including older assignment order and shared-writer statements.

Current Physics work is tracked in the [ordered Physics product roadmap](Physics-Product-Roadmap). Its PHYS rows supersede the historical Motion candidate row below.

## How work becomes executable

A module selects one task from an actual user/API gap, checks duplicate Issues and ownership, freezes the exact contract and real dependencies in the Issue, implements in its isolated branch, builds the affected code and observes one meaningful actual flow. It records clean native/consumer evidence and hands the immutable delta to Integration. It then selects the next ready owned task. A broad epic or candidate is not a frozen API.

No routine Planner order/permission checkpoint is required. Integration alone selects serial adoption order from actual dependencies and writes shared root/lock/policy. Current claims, paused #629, user scenes/hosts and release work are preserved. Prototype validation, professional validation and publication are separate phases.

## Missing contracts now represented by bounded cards

| Issue | Requirement | Owner / readiness |
|---|---|---|
| #712 | CAN-02/05: authored product document envelope, source/assets/bodies and authored-versus-cache roles | CAD; #712 direct-geometry document1 integrated; broader authored graph/cache profiles remain planned |
| #713 | CAN-03/04: qualified refs, revision/stale policy, units/frames/derived mapping | Integrated713 source refs/known-axis mapping; general frame/topology graphs remain open |
| #714 | CAN-06: current-format inspection/identity and explicit source0 wrapping | Integrated714 current-only codec subset; no early historical canonical reader/migration; recovery separate530/541 |
| #715 | CAN-07: exporter capabilities/loss/source-role mapping | Integrated715 current IGES capability/loss/ref mapping; Loader786 derived GLB separate; no general STEP claim |
| #716 | UI-04/07 + SURF-05: multiple original pole selection and one atomic translation | Explicit editor host owner; existing #619/#646/#647; not a resume of #629 |
| #717 | GPU-06: configurable directional/ambient mesh lighting | GPU; absent option compatibility, geometry authority retained |

These cards specify product scenarios and acceptance, not six simultaneous assignments. Their final public wire/API shape and one actual reproducer are frozen in the author claim.

## Reused current candidates and reconciliation

| Module | Actual candidate / spec Issue | Dependency and limitation |
|---|---|---|
| GPU | #679 native mixed primitives; #717 mesh lighting | #679 and Viewer #688 have native build, real WebGL and local Integration receipts; GPU v1/64-pole Curve samples remain separate |
| CAD | #694 Surface axis reversal; #723 native Bezier spans; #727 wide Curve/Plane intersection candidate; #712–#715 document contracts | Native completion/integration stages require their own receipts; native64 is not sample0/display16 support |
| Loader | [Detailed product roadmap](Loader-Product-Roadmap): #961/#966/#973 locally integrated; #982 capacity CLOSED at `7a05da10f71fee42a6a8d08251b2976fc35112c3`; #988 shared SDK/Three, #1007 Babylon SDK, #1008 Pixi SDK, #990 document capacity and #991 host replacement prepared; #992 metadata repair native-complete | #982 merged Three/contract/file acceptance complete; #992 integration pending. #988 native-complete at15767216/typed+actualThreehost, Integration pending; #1007 native-complete cf7c6bc6/typed+actualBabylonhost, Integration pending; #1008 native-complete a1088c7c/typed+actualPixihost, Integration pending; #990 native-complete2aebe905/sourceCPU+actualThree document/ownership proof, Integration pending; #991 selected next before source-runner freeze; #1017 dependency-ready source/compiled compatibility card. Each has actual files/hashes, owned paths and acceptance. #1007/#1008 are public-export minimal hosts, separate from operation demos; #990/#991 use existing APIs. #992 actual six-file proof at `5a26eda82c582b71ec3dd42fac77193a02b9ab48`. Continue readiness/contract upkeep during waits; #801 held; release separate |
| Viewer | #688 native Curve display/picking; #731 tagged geometry selection; #734 tagged Curve Motion; #737 one-object fit; #738 wide Curve display; #742 optional mesh lighting; #748 source0 URL load; #749 Viewer-owned pose frame; #759 qualified model-set consumer; #782 explicit empty clear; #790 selected document bodies; #800 displayed visibility; #807 native point label anchors; #840 bounded document URL load; #844 pointer camera controls; #851 shared-depth fluid particle consumer integrated; #869 qualified Surface material consumer planned; #719 Motion transition consumer | #697/#700 typed distance, #719 transition example, #688 native Curve display/picking, #731 tagged selection, #734 tagged Curve Motion, #737 one-object fit, #738 wide Curve display, #742 optional lighting and #748 source0 URL load are locally integrated with real WebGL receipts; #749 is closed and locally integrated at `ec424fbcabd35275f6a64377eb8b96d2fe9b587e` with merged-head Surface/Curve WebGL proof; #759 is closed and locally integrated at `80e8eb6e4164d2eab700480058c6be90ddb02fdf` with four-object WebGL proof; #782 is closed and locally integrated at `3667b692a44c2f0063213c8ab0edffc4234d3967` with real blank/native/model-set WebGL proof; #790 is closed and locally integrated at `e14bfa0e94bb583c00605bfe7a7613b5bafdf609` with four selected document objects and merged-head WebGL2 proof; #800 visibility is closed and locally integrated at `8b54a33b6cb5f70f54aee51658bc876c1fd196b8` with merged-head WebGL2 proof; Viewer-only ASM-07 display subset; #807 native point projection is closed and locally integrated at `bcf1f581130338c4ed4c27a2e14e04b1bdadc252` with merged-head WebGL2 labels; Viewer-only ENG-06 display subset; #840 bounded document URL load is closed and locally integrated at `9c439bdd0c7340db916dbc6a5b10a06014eacf7f` with merged-head WebGL2 URL/abort/refusal proof; #844 pointer camera controls are closed and locally integrated at `260d7c3733e89ae90233af08db172b8181898629` with merged-head WebGL2 drag/pan/wheel/cancel/disposal proof; #851 is closed and locally integrated at `7da14ee4fef7537f1aaca206a3111b3d7a4d1b67` with merged-head actual Physics/native Surface WebGL2 proof; #869/#880/#885 are closed and locally integrated with actual Surface material and Curve WebGL2 receipts; #894 is closed and locally integrated at `eb854d5b3844db3b9327b0d266db467e84e01575` with actual two-source HTTP/Chromium WebGL2 proof |
| Motion | #718 glTF TRS import; #721 GLB container; #724 finite cubic bake; #719 actual Viewer transition consumer; #701 closed docs reconciliation | Current clip/timeline/blend/timing/range/transition APIs have their own receipts; actual consumer adoption remains separate |
| Canvas2D | #702–#710 host/history/selection/text, bundles, winding, import/export/Boolean/scale | Existing #684 images/#691 glyphs are distinct source/asset profiles; use Canvas2D-Product-Specification |

The 15 CAD epics #528–#542 remain the commercial product inventory. [The requirement map](3D-Capability-Issue-Map) distinguishes current partial support from rows still needing a bounded contract. Intersections/trims/Boolean/details/assemblies/drawings and representative quality are not complete.

## Completion rule

Before implementation: requirement -> exact spec -> bounded Issue -> observable acceptance. After implementation: clean native commit/build/actual result -> serial integration receipt -> named consumer adoption where claimed. Historical native evidence is retained, not rerun or promoted to another stage. Deferred broad quality work stays tracked; no new test campaign, release or publication gate follows from this documentation cleanup.
