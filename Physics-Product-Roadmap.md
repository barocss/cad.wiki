# Physics product roadmap

Updated: 2026-10-08. Scope: BaroCSS's own 3D simulation product, starting from the bounded rigid-body candidate and expanding to visible water particles. [Product family goal #660](https://github.com/barocss/barocss/issues/660) remains active. This is the canonical product roadmap; [Physics Manual](Physics-Manual) records implemented APIs and evidence. An open Issue describes work; it does not mean the API exists. Later research Issues establish a consumer and acceptance gate before any implementation Issue is split from them.

## Product outcome

A developer loads a real native BaroCAD part, assigns an explicit collision proxy and mass, steps a Physics world, and sees the returned pose and contact in Viewer. A small assembly can later receive forces, rotate, touch, rest, and move through a limited joint. The developer can inspect why a contact occurred and reproduce an accepted simulation from a versioned input. The CAD model remains authoritative and unchanged; the collision proxy and simulated pose are derived data.

The completed first target is **bounded interactive assembly preview**, not engineering certification. The next chosen outcome is **visual water/particle simulation in a real 3D Viewer scene**. A visible demo must say when a box or sphere proxy differs from the CAD surface. We will not call mesh triangles exact NURBS contact, a simulation joint an authored CAD constraint, or a Viewer pose a native model edit. The host owns the wall clock and rendering. Physics owns admitted simulation state and its fixed steps. The host declares XYZ mapping and converts CAD/Viewer mm to Physics metres once at the boundary.

## Actual starting point

- Viewer owns its direct pose frame after [#749](https://github.com/barocss/barocss/issues/749), locally integrated at `ec424fbcabd35275f6a64377eb8b96d2fe9b587e` with a Surface/Curve browser flow.
- The old independent Motion package and examples were retired in [#750](https://github.com/barocss/barocss/issues/750), locally integrated at `d57b2c23677d0e8f3a109873f4c070658eb3bf80`. Historical Motion Issues and Git history remain evidence.
- Physics v0 [#751](https://github.com/barocss/barocss/issues/751) is locally integrated at `30e0aeab7a366105a68274833c90c12d15c07ef2`. It handles caller-driven fixed steps, translating dynamic spheres, static spheres/axis-aligned boxes, gravity, normal contact and restitution. Its host SVG scene and compiled probe passed. The named Viewer consumer [#764](https://github.com/barocss/barocss/issues/764#issuecomment-6058767629) is locally integrated at `5228ccae98942057b1945ef8e4e65dc4bf2900f9` with actual WebGL2 and contact proof. See the [exact v0 contract](https://github.com/barocss/barocss/issues/751#issuecomment-6057569679) and [10 m safety addendum](https://github.com/barocss/barocss/issues/751#issuecomment-6057697372).
- Those v0 results alone did not establish release acceptance. PHYS-12 below later accepted a **bounded local candidate at one pinned commit**. Neither milestone is npm publication, full 3D rigid-body coverage, exact CAD collision or industrial accuracy.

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

## Workspace source workflow

| Order | Product result and boundary | Depends on | Status |
| --- | --- | --- | --- |
| DEV-00 | Physics examples read `src` through a bundler without a manual Physics build; normal Node imports and published package exports still read `dist`. Verify root, CAD proxy and replay subpaths plus one independent built-package consumer. | PHYS-12 package contract | [#811 local Integration receipt](https://github.com/barocss/barocss/issues/811#issuecomment-6062065073); completed at `e8d1b8e1` |

The current examples import or serve `packages/barocss-physics/dist` directly. Changing `package.json` exports alone will not remove their build step. DEV-00 adds an **opt-in workspace source condition** before the normal `dist` conditions and updates the example bundlers/imports to use it. Keep the public default compiled path and release gate. Do not silently require all package consumers to load TypeScript. [Node conditional exports](https://nodejs.org/download/release/latest-jod/docs/api/packages.html) and [esbuild conditions](https://esbuild.github.io/api/#conditions) document this resolution pattern.

## Next product result: visible water particles

The first fluid consumer is a developer who starts a small water release, sees particles fall, hit a basin and settle in the **actual WebGL Viewer**, then pauses, advances one fixed step and resets the same scene. The host can read particle positions and numeric diagnostics. This is a visual simulation target. It is **not** validated computational fluid dynamics (CFD), water pressure for engineering loads, or a promise of photorealistic surfaces. The initial basin is a declared static boundary; two-way force exchange with moving rigid bodies comes later.

The first implementation decision is a measured solver spike. Compare a small CPU particle approach such as SPH and a position-based approach such as PBF against the same basin fixture. Record density behavior, boundary leaks, step cost and memory use before choosing the v0 solver. Rendering particles in WebGL does not require running the solver on the GPU. A GPU solver is a later decision supported by measured need and a browser compatibility plan.

| Order | Deliverable and acceptance boundary | Depends on | Status |
| --- | --- | --- | --- |
| FLUID-00 | Freeze the water-release fixture, units, fixed step, particle limits, host API and source-to-boundary contract. Compare candidate solvers and record a decision using 256, 1,024 and 4,096 particle workloads. Measure median/p95 step time, memory change, density error, boundary escapes and non-finite state. Choose a render data contract with the GPU owner. | PHYS-12 candidate; one actual Viewer consumer | [#812 decision receipt](https://github.com/barocss/barocss/issues/812#issuecomment-6062370207); completed at `485f2eda` |
| FLUID-01 | A bounded CPU particle world accepts a versioned scene, advances one host-requested step, returns copied state, reports diagnostics, resets and disposes. Include neighbor search, gravity and static basin boundaries. Invalid input leaves the accepted world unchanged. | FLUID-00 solver and limits | [#813 native receipt](https://github.com/barocss/barocss/issues/813#issuecomment-6062554672); isolated commit `5861b9de`, awaiting serial Integration |
| FLUID-02 | GPU provides a particle draw path; Viewer composes it with a real 3D scene and exposes play, pause, single-step, reset, particle count and bounds. A browser capture and numeric state refer to the same step. The renderer does not own simulation time. | FLUID-01 state; GPU render contract | Open [#814 frozen result and handoff](https://github.com/barocss/barocss/issues/814); GPU/Viewer API agreement pending |
| FLUID-03 | Improve the chosen water solver's visible behavior on frozen release, splash and settling fixtures. Add viscosity or surface effects only as separate measured changes. Record density drift, leaks and frame/step costs before and after. | FLUID-02 actual display | Open [#815](https://github.com/barocss/barocss/issues/815); planned |
| FLUID-04 | Admit one static CAD-derived obstacle through an explicit collision proxy with source revision, ID, units, transform and proxy-loss label. A changed CAD source requires explicit re-admission. The simulation does not edit CAD. | FLUID-02; existing CAD proxy boundary | Open [#816](https://github.com/barocss/barocss/issues/816); planned |
| FLUID-05 | If a consumer needs it, exchange bounded forces between particles and one moving rigid body. Test momentum direction, stability, rejected candidates and cost against a one-way baseline. | FLUID-04; rigid-contact stability evidence | Open [#817](https://github.com/barocss/barocss/issues/817); conditional gate |
| FLUID-06 | Run frozen numeric, visual, resource and browser gates on a built package and an independent consumer. Pin the accepted commit, profile and limits. Decide any package publication separately. | Admitted FLUID rows | Open [#818](https://github.com/barocss/barocss/issues/818); planned |

FLUID-00 selected a **CPU PBF-style density solver with fixed floor samples** for the first 256-particle, 0.7 × 1.3 × 0.5 m visual basin. Two wide-basin stress runs covered 256, 1,024 and 4,096 particles. A separate compact-basin 60/240-step fixture and state-derived projections checked release and settling. The saved states were reproducible at the merged local commit. The 1,024- and 4,096-particle results are measurements, not supported limits. The decision and exact local gates are in [#812](https://github.com/barocss/barocss/issues/812#issuecomment-6062370207). FLUID-01 now has an isolated source commit and native receipt; serial Integration is pending. No actual Viewer particle rendering exists yet.

FLUID-00 must set numeric pass thresholds from the measured fixture **before** FLUID-01 implementation. The particle counts above are measurement bands, not supported limits or performance promises. Every later FLUID Issue must state the exact supported count, boundary type, material parameters, time step and failure behavior. A visual check needs a captured browser frame *and* matching numeric diagnostics; either alone is insufficient.

### Ownership and package boundary

- **Physics** owns particle state, neighbor search, solver, static boundaries, validation, snapshots and numeric diagnostics. Keep these in separate modules; do not append the fluid solver to the rigid `world` file.
- **GPU** owns particle drawing and browser capability handling. **Viewer** owns scene composition, controls and the host clock. Both read admitted Physics output; neither silently changes solver state.
- **CAD** remains the source of geometry and revision. A sampled or primitive fluid obstacle is a labelled derived proxy, never exact NURBS collision.
- FLUID-00 decides whether this solver belongs behind a `@barocss/physics` subpath or a separate package. Record bundle size, dependencies, consumer imports and lifecycle before choosing. Do not expose an unstable fluid API through the current rigid root export by accident.
- Simulation uses metres, kilograms, seconds, declared XYZ axes and caller-controlled fixed steps. Convert Viewer/CAD millimetres at one boundary. A change of source revision, units or frame invalidates prior admission.

## Rigid-body expansion after the bounded candidate

The candidate only supports its declared primitive pairs, small scene limit, limited joints and a narrow fast-sphere path. These rows address real gaps without changing what PHYS-12 accepted. Each RIGID row has an open Issue. Its status below distinguishes native work from local Integration.

| Priority | Proposed result | Acceptance focus | Status |
| --- | --- | --- | --- |
| RIGID-00 | Complete needed primitive collision pairs | Reproduce capsule/box and capsule/capsule cases, define pair matrix, contact normal and penetration bounds, and reject unsupported pairs explicitly | [#819 native receipt](https://github.com/barocss/barocss/issues/819#issuecomment-6062751551); isolated commit `b5f1a5e1`, awaiting serial Integration |
| RIGID-01 | Persistent contacts and stable rest | Multi-point contact and warm-start behavior on frozen box stacks; contact IDs and replay remain deterministic within a declared runtime | Open [#820](https://github.com/barocss/barocss/issues/820); planned |
| RIGID-02 | Larger admitted scenes | Sleeping, islands and collision layers with explicit wake rules; compare candidate pairs, p95 step time and memory with the PHYS-12 baseline | Open [#821](https://github.com/barocss/barocss/issues/821); planned |
| RIGID-03 | More practical collision proxies | Compound/convex shapes and bounded static triangle mesh where needed; define pair matrix, thin-feature limits, proxy loss and invalid mesh rejection | Open [#822](https://github.com/barocss/barocss/issues/822); conditional gate |
| RIGID-04 | More complete assemblies | Dynamic-to-dynamic joints, motors and reaction limits; test anchors, constraints, break/failure behavior and energy drift | Open [#823](https://github.com/barocss/barocss/issues/823); conditional gate |
| RIGID-05 | Fast-body coverage | Extend CCD only for measured tunneling fixtures and named shape pairs; define initial overlap and fallback behavior | Open [#824](https://github.com/barocss/barocss/issues/824); conditional gate |

Do not claim these rows are supported because an API name or test file exists. Each Issue needs an observed 3D consumer, frozen input/output contract, numeric threshold and a built-package plus browser check where visible behavior is part of the result.

## Other physics families: research gates first

These are separate **discovery Issues**. Each must identify an actual CAD/Viewer or independent consumer, a frozen fixture, units, numeric and visual checks, an owner, and a supported environment. A discovery Issue closes with a go/no-go decision and a set of narrow implementation Issues if justified. It does not deliver a solver. Work starts after the water v0 path unless a user need changes the order.

| Research ID | Question and first observable fixture | Prerequisite | Status |
| --- | --- | --- | --- |
| SOFT-00 | Cloth: can a bounded sheet drape over one static proxy with stable topology, constraints and a real 3D display? | FLUID render path; collision boundary | Open [#825](https://github.com/barocss/barocss/issues/825); discovery |
| SOFT-01 | Volumetric soft body: what tetrahedral/material model and compression fixture would a consumer need? | SOFT-00 learnings; rigid contacts | Open [#826](https://github.com/barocss/barocss/issues/826); discovery |
| GRANULAR-00 | Sand or grains: what pile, friction and contact workload gives a useful visual result within browser limits? | FLUID particle data/render path | Open [#827](https://github.com/barocss/barocss/issues/827); discovery |
| FRACTURE-00 | Breakable solids: how are authored geometry, fragments, IDs and energy limits represented without editing CAD source? | Rigid proxy and replay rules | Open [#828](https://github.com/barocss/barocss/issues/828); discovery |
| GAS-00 | Smoke or gas: what flow fixture, volume representation and renderer are needed? Water particles do not define a gas solver. | Viewer/GPU volume display assessment | Open [#829](https://github.com/barocss/barocss/issues/829); discovery |
| CHARACTER-00 | Character motion: what capsule, ground and step fixtures need a controller instead of a new dynamics solver? | RIGID contact/query stability | Open [#830](https://github.com/barocss/barocss/issues/830); discovery |
| VEHICLE-00 | Vehicle motion: what wheel, suspension, traction and steering fixture is required? | RIGID contacts and joints | Open [#831](https://github.com/barocss/barocss/issues/831); discovery |
| ROBOT-00 | Articulated robotics: what motor, joint, reaction and control accuracy does a named consumer require? | RIGID-04; replay | Open [#832](https://github.com/barocss/barocss/issues/832); discovery |
| CFD-00 | Engineering fluid analysis: what quantitative flow/pressure use case and independent reference data justify a validated CFD product? | Separate scientific validation owner | Open [#833](https://github.com/barocss/barocss/issues/833); discovery |
| FEM-00 | Finite-element solids: what stress/deformation case, material data and independent reference justify engineering claims? | Separate scientific validation owner | Open [#834](https://github.com/barocss/barocss/issues/834); discovery |
| GEOM-00 | Exact CAD collision: which native surface pair and geometric tolerance would need more than a labelled proxy? | CAD geometry authority; RIGID-03 | Open [#835](https://github.com/barocss/barocss/issues/835); discovery |
| COMPUTE-00 | GPU or parallel solver: does a frozen workload exceed CPU limits enough to justify a new backend, and can outputs match the reference within a declared tolerance? | FLUID-06 or measured RIGID workload | Open [#836](https://github.com/barocss/barocss/issues/836); discovery |

Other physical domains such as thermal, acoustic, optical and electromagnetic simulation remain unscoped. A consumer request must first define the product need, authoritative data and validation method; then add a discovery row and Issue here. This roadmap does not claim that one engine can provide all scientific simulation. None of the discovery rows is included in the current release candidate or initial water demo.

## Deferred Canvas2D consumer

[PHYS-13 #776](https://github.com/barocss/barocss/issues/776#issuecomment-6058851869) remains open and deferred while the product owner prioritizes 3D Physics, now including the water path above. The bounded PHYS-12 candidate does not itself resume this Issue. No Canvas2D bridge has been committed. Canvas2D already owns a WebGL2 scene, public display tree and caller-controlled ticker. Later, a host can map a bounded Physics XY plane to Canvas2D logical pixels: choose an origin and pixels-per-metre scale, keep Z fixed, and reverse the Y direction once. The host applies Physics state to display objects; it does not change the authored Canvas2D document or CAD source. A labelled proxy and contact readout must match the physics IDs and numeric state in a real Canvas2D browser flow.

The first 2D bridge admits only the existing sphere/static-box Physics profile. It does not imply arbitrary 2D shape collision or rotation. A dedicated 2D dynamics profile and a separate 2D Viewer require an observed consumer and their own contract. The current Canvas2D renderer is enough for the first bridge.

## Evidence and acceptance for the completed rigid stage

**A. Useful consumer (PHYS-01..03).** The first example must load an actual BaroCAD source with Viewer, show one moving part and one fixed fixture, report the Physics contact pair and numeric state, and preserve the accepted Viewer/CAD state on invalid input. The example binds exact qualified IDs and converts mm↔m at one visible boundary. A host-supplied force/impulse and a contact event must be observable through a compiled consumer. These rows do not imply CAD collision geometry or a general event bus.

**B. Rigid bodies (PHYS-04..07).** Add rotation/inertia before claiming a box is a dynamic rigid body. Check angular momentum/impulse direction with bounded analytic fixtures. Then admit oriented primitive colliders, frictional rest and limited joints. A joint connects simulation bodies; it does not author or solve a CAD feature constraint. Each row must state initial overlap, invalid candidate retention, body disposal and supported shape pairs.

**C. Robustness and bridge (PHYS-08..11).** Measure the fast-body case before choosing a continuous-collision method. Compare broad-phase candidate pairs with a direct enumeration baseline; report wall time and allocation for a fixed workload without promising general speed. CAD proxy admission must state source revision, source-to-proxy loss, transform and identity; a source update requires explicit re-admission. Snapshot replay must bind format/version and the exact fixed-step contract.

**D. Quality gate (PHYS-12).** Run representative falls, impacts, rest, stacks, joints, CCD and save/replay fixtures on the compiled package and one independent host. Record quantitative tolerances, regressions, resource limits and unsupported cases. Decide publication in a separate release action; passing this Issue alone does not publish npm artifacts.

The [PHYS-12 native evidence](https://github.com/barocss/barocss/issues/775#issuecomment-6060780056) records a frozen offline build, eleven compiled probes and an independent offline tarball consumer on macOS 15.6.1 arm64 with Node 22.22.0. The fixed broad-phase workload measured 29,760 direct versus 960 AABB candidate calls with equal accepted contacts. A [separate merged-base preflight](https://github.com/barocss/barocss/issues/775#issuecomment-6060906237) applied the native range cleanly to a scratch clone of local Integration `develop` and repeated the gate plus actual WebGL Viewer revision flow. The [local Integration prototype receipt](https://github.com/barocss/barocss/issues/775#issuecomment-6061178822) confirmed the default bounded checkpoint and actual WebGL Viewer flow at merge `05dd6fba2dec54d0783ad562fe4542ac9a339941`.

The [full candidate decision](https://github.com/barocss/barocss/issues/775#issuecomment-6061577605) pins later Integration head `0a5a154696b324a400ad6d3a84a245771f8171d3`. An isolated clone of that committed head passed frozen offline setup, five library builds, eleven compiled probes, numeric and 32-body workload thresholds, and an independent offline tarball consumer. The actual Chromium WebGL Viewer at the same head showed native Surfaces, labelled proxies, contact and mm↔m pose agreement; rev1→rev2 refusal retained Physics and Viewer state, and re-admission reset the scene. Errors and warnings were zero. The automated JSON kept `releaseCandidate:false` because it preceded the browser result; the combined decision artifact records `releaseCandidate:true` for this exact head and declared profile. A different commit needs its own gate run. Other operating systems, browsers, exact CAD collision and professional load certification remain outside this candidate. Publication remains a separate action.

## Shared contract for every Issue

Before code, record one user/API scenario, owner and exact touched paths; input/output version, shape authority, units/frame, qualified IDs, body/step ownership and lifecycle; numeric and work limits; copy/borrow rules; initial overlap and invalid/stale candidate behavior; a real valid and invalid acceptance flow. The author produces a clean native parent→child delta. Execute Integration alone updates shared root/lock/policy, adopts one delta at a time and records merged-head build and consumer evidence. Keep source, test existence, executed test, local integration, external publication and professional validation as different states.

The completed PHYS-00..12 track supports only its declared bounded profile. FLUID and RIGID rows expand that profile through separate Issues and gates. Later discovery Issues still need an observed consumer and contract before implementation scope is accepted.

## Reference baselines

These primary references explain the scope and choices. They do not imply adoption or feature parity: [Rapier rigid bodies](https://rapier.rs/docs/user_guides/javascript/rigid_bodies/), [joints](https://rapier.rs/docs/user_guides/javascript/joints/), [sleeping](https://rapier.rs/docs/user_guides/javascript/rigid_body_sleeping/) and [collision groups](https://rapier.rs/docs/user_guides/javascript/collider_collision_groups/); [Box2D world stepping, contacts, joints and CCD](https://box2d.org/documentation/md_simulation.html) (2D); the original [Position Based Fluids paper](https://mmacklin.com/pbf_sig_preprint.pdf); [SPlisHSPlasH feature taxonomy](https://splishsplash.physics-simulation.org/features/); and the [XPBD paper](https://matthias-research.github.io/pages/publications/XPBD.pdf) for a possible deformable lane. [PhysX particles](https://nvidia-omniverse.github.io/PhysX/physx/5.1.3/docs/ParticleSystem.html) show one PBD-based product design, but its CUDA implementation is not a browser implementation plan.
