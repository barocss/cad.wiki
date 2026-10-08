# Physics product roadmap

Updated: 2026-10-08. Scope: the first independently usable **own 3D rigid-body simulation product** in `@barocss/physics`. [Product family goal #660](https://github.com/barocss/barocss/issues/660) remains active. This page is the ordered product plan; [Physics Manual](Physics-Manual) records the implemented API and evidence. Each roadmap row has a separate GitHub Issue. An open Issue is planned work, not a supported API.

## Product outcome

A developer loads a real native BaroCAD part, assigns an explicit collision proxy and mass, steps a Physics world, and sees the returned pose and contact in Viewer. A small assembly can later receive forces, rotate, touch, rest, and move through a limited joint. The developer can inspect why a contact occurred and reproduce an accepted simulation from a versioned input. The CAD model remains authoritative and unchanged; the collision proxy and simulated pose are derived data.

The first target is **bounded interactive assembly preview**, not engineering certification. A visible demo must say when a box or sphere proxy differs from the CAD surface. We will not call mesh triangles exact NURBS contact, a simulation joint an authored CAD constraint, or a Viewer pose a native model edit. The host owns the wall clock and rendering. Physics owns admitted simulation state and its fixed steps. The host declares XYZ mapping and converts CAD/Viewer mm to Physics metres once at the boundary.

## Actual starting point

- Viewer owns its direct pose frame after [#749](https://github.com/barocss/barocss/issues/749), locally integrated at `ec424fbcabd35275f6a64377eb8b96d2fe9b587e` with a Surface/Curve browser flow.
- The old independent Motion package and examples were retired in [#750](https://github.com/barocss/barocss/issues/750), locally integrated at `d57b2c23677d0e8f3a109873f4c070658eb3bf80`. Historical Motion Issues and Git history remain evidence.
- Physics v0 [#751](https://github.com/barocss/barocss/issues/751) is locally integrated at `30e0aeab7a366105a68274833c90c12d15c07ef2`. It handles caller-driven fixed steps, translating dynamic spheres, static spheres/axis-aligned boxes, gravity, normal contact and restitution. Its host SVG scene and compiled probe passed. The named Viewer consumer [#764](https://github.com/barocss/barocss/issues/764#issuecomment-6058767629) is locally integrated at `5228ccae98942057b1945ef8e4e65dc4bf2900f9` with actual WebGL2 and contact proof. See the [exact v0 contract](https://github.com/barocss/barocss/issues/751#issuecomment-6057569679) and [10 m safety addendum](https://github.com/barocss/barocss/issues/751#issuecomment-6057697372).
- None of these local results is npm publication, full 3D rigid-body coverage, CAD-shape collision certification, measured industrial accuracy or release acceptance.

## Ordered Issues

**PHYS-01..11** have separate local Integration receipts. PHYS-10 also has an actual merged-head Viewer proof. **PHYS-12** has a locally integrated bounded prototype checkpoint. The complete full gate and actual Viewer flow then passed at pinned local Integration commit `0a5a154696b324a400ad6d3a84a245771f8171d3`, accepting this bounded 3D profile as a local release candidate. This is not npm publication. Each Issue freezes its API and numeric thresholds before code using real consumer fixtures. The owner may refine or split an Issue when evidence requires it; preserve its original requirement and links.

| Order | Product result and boundary | Depends on | Issue / stage |
| --- | --- | --- | --- |
| PHYS-00 | Independent fixed-step sphere/contact v0, SVG host proof | — | [#751](https://github.com/barocss/barocss/issues/751) locally integrated |
| PHYS-01 | A real native Surface follows a Physics pose in Viewer; contact and proxy are visible without CAD source edits | #749, #751 | [#764 Integration receipt](https://github.com/barocss/barocss/issues/764#issuecomment-6058767629); locally integrated |
| PHYS-02 | The host can apply a bounded linear force/impulse and control a kinematic target at a declared step | PHYS-01 consumer | [#765 Integration receipt](https://github.com/barocss/barocss/issues/765#issuecomment-6058835499); locally integrated |
| PHYS-03 | Begin/stay/end contact events, bounded sensors and simple overlap/ray queries let a host react to the simulation | PHYS-02 state rules | [#766 Integration receipt](https://github.com/barocss/barocss/issues/766#issuecomment-6058871782); locally integrated |
| PHYS-04 | Dynamic spheres have unit orientation, angular velocity, inertia and torque with explicit frame/units | PHYS-02 | [#767 Integration receipt](https://github.com/barocss/barocss/issues/767#issuecomment-6058980729); locally integrated |
| PHYS-05 | Moving oriented boxes and capsules collide with admitted primitives and exchange linear/angular normal impulse at one point | PHYS-04 | [#768 Integration receipt](https://github.com/barocss/barocss/issues/768#issuecomment-6059052524); locally integrated |
| PHYS-06 | Tangential friction changes a measured sliding sphere and two dynamic spheres remain within declared 240-step stack bounds | PHYS-05 | [#769 Integration receipt](https://github.com/barocss/barocss/issues/769#issuecomment-6060480929); locally integrated |
| PHYS-07 | Bounded fixed/hinge joints connect static or kinematic A to dynamic B with anchors, hinge limit and copied reaction output | PHYS-06 | [#770 Integration receipt](https://github.com/barocss/barocss/issues/770#issuecomment-6060490163); locally integrated |
| PHYS-08 | An opt-in fast-body collision path prevents a specified sphere/fixture tunneling case | PHYS-05 | [#771 Integration receipt](https://github.com/barocss/barocss/issues/771#issuecomment-6060499687); locally integrated |
| PHYS-09 | A bounded broad-phase limits unnecessary pair checks without changing accepted contact semantics | PHYS-05, PHYS-08 | [#772 Integration receipt](https://github.com/barocss/barocss/issues/772#issuecomment-6060511024); locally integrated |
| PHYS-10 | A CAD-to-Physics adapter creates explicitly labelled supported proxies with qualified IDs and one unit/frame mapping | PHYS-01, PHYS-05 | [#773 Integration receipt](https://github.com/barocss/barocss/issues/773#issuecomment-6060710173); locally integrated |
| PHYS-11 | Versioned scene/snapshot replay reproduces accepted state and refuses unsupported or stale inputs | PHYS-03, PHYS-07 | [#774 Integration receipt](https://github.com/barocss/barocss/issues/774#issuecomment-6060720887); locally integrated |
| PHYS-12 | Accuracy, stability, scale, compatibility and independent-consumer gates define a release candidate | PHYS-01..11 as supported | [#775 pinned candidate decision](https://github.com/barocss/barocss/issues/775#issuecomment-6061577605); local candidate accepted for `0a5a1546` |

## Deferred Canvas2D consumer

[PHYS-13 #776](https://github.com/barocss/barocss/issues/776#issuecomment-6058851869) is deferred by the product owner until the 3D Physics engine and its release gates are complete. No Canvas2D bridge has been committed. Canvas2D already owns a WebGL2 scene, public display tree and caller-controlled ticker. Later, a host can map a bounded Physics XY plane to Canvas2D logical pixels: choose an origin and pixels-per-metre scale, keep Z fixed, and reverse the Y direction once. The host applies Physics state to display objects; it does not change the authored Canvas2D document or CAD source. A labelled proxy and contact readout must match the physics IDs and numeric state in a real Canvas2D browser flow.

The first 2D bridge admits only the existing sphere/static-box Physics profile. It does not imply arbitrary 2D shape collision or rotation. A dedicated 2D dynamics profile and a separate 2D Viewer require an observed consumer and their own contract. The current Canvas2D renderer is enough for the first bridge.

## Product checks by phase

**A. Useful consumer (PHYS-01..03).** The first example must load an actual BaroCAD source with Viewer, show one moving part and one fixed fixture, report the Physics contact pair and numeric state, and preserve the accepted Viewer/CAD state on invalid input. The example binds exact qualified IDs and converts mm↔m at one visible boundary. A host-supplied force/impulse and a contact event must be observable through a compiled consumer. These rows do not imply CAD collision geometry or a general event bus.

**B. Rigid bodies (PHYS-04..07).** Add rotation/inertia before claiming a box is a dynamic rigid body. Check angular momentum/impulse direction with bounded analytic fixtures. Then admit oriented primitive colliders, frictional rest and limited joints. A joint connects simulation bodies; it does not author or solve a CAD feature constraint. Each row must state initial overlap, invalid candidate retention, body disposal and supported shape pairs.

**C. Robustness and bridge (PHYS-08..11).** Measure the fast-body case before choosing a continuous-collision method. Compare broad-phase candidate pairs with a direct enumeration baseline; report wall time and allocation for a fixed workload without promising general speed. CAD proxy admission must state source revision, source-to-proxy loss, transform and identity; a source update requires explicit re-admission. Snapshot replay must bind format/version and the exact fixed-step contract.

**D. Quality gate (PHYS-12).** Run representative falls, impacts, rest, stacks, joints, CCD and save/replay fixtures on the compiled package and one independent host. Record quantitative tolerances, regressions, resource limits and unsupported cases. Decide publication in a separate release action; passing this Issue alone does not publish npm artifacts.

The [PHYS-12 native evidence](https://github.com/barocss/barocss/issues/775#issuecomment-6060780056) records a frozen offline build, eleven compiled probes and an independent offline tarball consumer on macOS 15.6.1 arm64 with Node 22.22.0. The fixed broad-phase workload measured 29,760 direct versus 960 AABB candidate calls with equal accepted contacts. A [separate merged-base preflight](https://github.com/barocss/barocss/issues/775#issuecomment-6060906237) applied the native range cleanly to a scratch clone of local Integration `develop` and repeated the gate plus actual WebGL Viewer revision flow. The [local Integration prototype receipt](https://github.com/barocss/barocss/issues/775#issuecomment-6061178822) confirmed the default bounded checkpoint and actual WebGL Viewer flow at merge `05dd6fba2dec54d0783ad562fe4542ac9a339941`.

The [full candidate decision](https://github.com/barocss/barocss/issues/775#issuecomment-6061577605) pins later Integration head `0a5a154696b324a400ad6d3a84a245771f8171d3`. An isolated clone of that committed head passed frozen offline setup, five library builds, eleven compiled probes, numeric and 32-body workload thresholds, and an independent offline tarball consumer. The actual Chromium WebGL Viewer at the same head showed native Surfaces, labelled proxies, contact and mm↔m pose agreement; rev1→rev2 refusal retained Physics and Viewer state, and re-admission reset the scene. Errors and warnings were zero. The automated JSON kept `releaseCandidate:false` because it preceded the browser result; the combined decision artifact records `releaseCandidate:true` for this exact head and declared profile. A different commit needs its own gate run. Other operating systems, browsers, exact CAD collision and professional load certification remain outside this candidate. Publication remains a separate action.

## Shared contract for every Issue

Before code, record one user/API scenario, owner and exact touched paths; input/output version, shape authority, units/frame, qualified IDs, body/step ownership and lifecycle; numeric and work limits; copy/borrow rules; initial overlap and invalid/stale candidate behavior; a real valid and invalid acceptance flow. The author produces a clean native parent→child delta. Execute Integration alone updates shared root/lock/policy, adopts one delta at a time and records merged-head build and consumer evidence. Keep source, test existence, executed test, local integration, external publication and professional validation as different states.

The sequence is a product plan. Deformable bodies, fluid simulation, exact CAD/NURBS collision, GPU/parallel solvers, robotics-grade dynamics and finite-element analysis are outside this first track. They need their own observed consumer, contract and Issue.

## Reference baselines

These official references explain common product concerns; this roadmap does not adopt their engines or promise parity: [Rapier rigid bodies](https://rapier.rs/docs/user_guides/javascript/rigid_bodies/), [colliders](https://rapier.rs/docs/user_guides/javascript/colliders/), [forces and impulses](https://rapier.rs/docs/user_guides/javascript/rigid_body_forces_and_impulses/), and [Box2D world stepping, contacts, joints and CCD](https://box2d.org/documentation/md_simulation.html) (Box2D is 2D).
