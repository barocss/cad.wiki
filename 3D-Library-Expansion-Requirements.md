## Latest confirmed owner decision — Motion retirement and own Physics

The human approved moving Viewer's required display-pose contract into Viewer [#749](https://github.com/barocss/barocss/issues/749), then retiring the independent Motion package [#750](https://github.com/barocss/barocss/issues/750), and implementing an independent own Physics prototype [#751](https://github.com/barocss/barocss/issues/751). This supersedes the earlier Physics-deferred/Motion-core product direction. Motion remains present until #749's actual integrated verification permits the separately tracked retirement; historical Motion manuals/receipts remain preserved.

The existing owner Work currently implements `packages/barocss-physics` and `examples/physics-scene`. First profile: caller-driven fixed-step translational 3D sphere dynamics with gravity and supported sphere/static-box contacts, SI metres/kg/seconds. Host rendering and collision proxies are separate from native CAD geometry; conversions to CAD/Viewer mm are explicit. Rotation, friction, joints, CCD, general CAD collision and numerical/commercial quality are not claimed by this first Issue. Planned, native, integrated, consumer and published stages remain distinct.

Spatial/Interaction remain demand-based candidates. Shader [#744](https://github.com/barocss/barocss/issues/744) is a separate language/compiler assessment; existing GPU shader execution is retained. No Shader Work was created by that assessment.

---

# Spatial, Interaction and Physics requirements

Planning revision: 2026-10-08. Owner: Planner. [Task #720](https://github.com/barocss/barocss/issues/720), [family goal #660](https://github.com/barocss/barocss/issues/660). This page records current consumer evidence and proposed extraction criteria. It does not establish a new package, completed runtime or fixed module order.

## Earlier planning decision — retained history

Continue the six existing library modules. Spatial, Interaction and Physics remain expansion candidates. The inspected consumer Issues do not yet establish a complete independent contract for these modules. No current inspected prototype requires a Physics engine. That is a bounded planning finding, not a claim that future products will never require simulation.

Each module chooses its own next Issue. Integration alone serially adopts product deltas and owns shared/root/lock/static/policy changes. A future new Execute requires an actual module contract and the applicable owner authorization. This planning task creates no Work or schedule.

## Consumer evidence and responsibility map

| Real scenario and Issue | Current owner and evidence | Possible shared responsibility | Evidence needed before extraction |
| --- | --- | --- | --- |
| Viewer original Surface/Curve point distance, [#700](https://github.com/barocss/barocss/issues/700#issuecomment-6055749526) | Viewer calls public CAD evaluation. Locally integrated at `73e94266789ffe940946f8827d67455c87104ccb`; affected build and actual tagged-distance browser flow passed. | None established. Native point evaluation remains CAD authority. | A separate reusable query need; do not relabel this API as a display index or posed physical distance. |
| Mixed native Curve display and projected picking, [#688](https://github.com/barocss/barocss/issues/688) | Viewer owns a proposed CSS-pixel/depth/tolerance contract. Actual GPU [#679](https://github.com/barocss/barocss/issues/679) is its dependency. Implementation is not proved by a frozen spec. | Spatial could supply display bounds/index/candidate queries, with Viewer retaining projection, visibility and selection semantics. | An actual accepted query caller and representative workload, qualified result/approximation semantics, lifecycle and rebuild rules. No BVH speed benefit has been measured. |
| Canvas command history and selection/transform flows, [#702](https://github.com/barocss/barocss/issues/702), [#703](https://github.com/barocss/barocss/issues/703) | Canvas host owns proposed transactions, undo/redo and selection. These Issues explicitly do not authorize another core package. | Interaction could supply reusable input/session arbitration. It would not own authored Scene history or CAD feature edits. | Two actual consumers with compatible event/cancellation/commit semantics, or another concrete standalone use that justifies the module. Current proposed Canvas and Viewer behaviors alone do not prove a common API. |
| Caller-driven display clip changes, [#692](https://github.com/barocss/barocss/issues/692#issuecomment-6055596260), [#719](https://github.com/barocss/barocss/issues/719) | Motion owns clip clocks/interpolation; Viewer accepts external poses. #692 is integrated; #719 is a planned own-GPU consumer. | None requires Physics. A host input session may later use Interaction. | A real force/contact/dynamics requirement, rather than a timed display pose. |
| Qualified native source composition, [#693](https://github.com/barocss/barocss/issues/693) | Loader owns explicit model aliases and native source loading. Its contract excludes implicit placement and assembly solving. | Spatial could later query explicitly placed display results. Physics could later consume admitted collision geometry. Neither is supplied by a model-set manifest. | A real placement/query or collision use case and an explicit transform, authority and ownership contract. |
| Authoritative intersections, topology, constraints and assemblies, [#503](https://github.com/barocss/barocss/issues/503) | CAD retains the full commercial roadmap. Bounded child prototypes do not complete it. | A future simulation may consume CAD-derived data with declared loss, but does not replace CAD topology or parametric constraints. | A separately tracked consumer with collision/dynamics requirements and accepted source-to-simulation representation. |

## Proposed Spatial boundary

Spatial is a potential renderer-neutral display query/index library. Candidate inputs would declare version, finite bounds, explicit coordinate space/unit and exact qualified object references. Inputs are owned snapshots or a declared immutable handle, not mutable aliases to another module's GPU buffers.

A result must state whether it is a bound candidate, approximate triangle/segment hit or exact native operation. Original model/geometry IDs and derived primitive IDs remain distinct. Native CAD intersections, Surface parameters and B-Rep edge certificates stay with CAD. Viewer retains camera/projection/visible-pixel policy.

Before implementation, freeze static versus dynamic updates, accepted capacity, refit/rebuild behavior, stale-reference refusal and disposal/GC ownership in an Issue. One useful first flow would compare accepted candidates from one real mixed-scene fixture with a directly enumerated baseline, then update one object and reject invalid bounds without replacing the accepted index. The exact fixture, API and commands remain to be selected by an actual consumer. No index algorithm or performance result is claimed here.

## Proposed Interaction boundary

Interaction is a potential input/session layer for pointer, keyboard and camera/object gestures. It would own only its declared listeners/session data. The host would own geometry, authored commands, selection history and committed state.

Canvas logical pixels/X-right/Y-down and Viewer CSS pixels plus authored 3D coordinates are separate spaces. A common session cannot silently translate pixels to native millimetres. Pick/coordinate adapters must be supplied explicitly; exact node IDs and qualified model/geometry references remain distinct.

Before extraction, define start/update/commit/cancel, capture loss, disposal, re-entry, invalid candidate retention and keyboard routing using real consumers. A useful acceptance flow would exercise the same session contract in both Canvas and Viewer while each host admits its own edits. Canvas history #702 and selection #703 remain module-owned; this page does not move or gate them.

## Earlier Physics candidate boundary — now implemented through #751's separate contract

Physics means collision/contact handling and motion from force/dynamics under explicit assumptions. It is separate from authored CAD constraints and Motion's deterministic clips. Existing display transitions and source composition are not evidence for a simulation dependency.

Start a Physics implementation Issue when a real consumer requests collision response, gravity, contact or another specific simulation behavior. That Issue must define input collision shapes and their authority, units and frame, body/reference IDs, mass/inertia, time step, initial state, ownership, contact/error outputs and actual limits. Mesh-derived collision geometry must be labelled as derived; animation poses must not mutate native CAD source.

A first demonstrable flow could use one requested collision or rigid-body scenario, but no hypothetical scenario is selected as current work. Numerical accuracy, stability, determinism, CCD, joints and performance need separately scoped evidence. No Physics runtime, simulation quality or external engine adoption is claimed.

## How to act on this result

1. Add a concrete consumer need to an existing module Issue or create a matching bounded Issue after a duplicate check.
2. Decide whether that module can meet the need through its current public APIs. A new package needs a reusable boundary and a named caller, not just an extracted helper.
3. Freeze the actual API/data/authority/lifecycle and one executable flow before dispatch. Module order remains autonomous and real dependencies remain explicit.
4. Verify implementation with its affected build and short real flow. Track native, integrated, actual consumer, full validation and publication separately.

This task used Issue contracts and actual linked receipts. It ran no runtime, model/download experiment, broad test or benchmark. Search results did not find a matching library expansion Issue; unrelated Interaction #491/#37 were not reused. This page is a planning inference from the listed consumers and must be revised when new requirements arrive. Canonical family pages remain under [#699](https://github.com/barocss/barocss/issues/699).
