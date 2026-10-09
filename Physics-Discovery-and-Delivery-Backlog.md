# Physics discovery and delivery backlog

Updated 2026-10-09. Canonical order and accepted receipts: [Physics Product Roadmap](Physics-Product-Roadmap). This page records advance specification work requested by the owner. Every numerical threshold below is a proposed product/test target unless an executed receipt is linked. No new solver/API or real display is claimed by this page.

## Work states and ownership

- **Ready discovery preparation:** an existing parent can define references, fixtures and the current-capability test while a display dependency awaits. Freeze exact experiment parameters and norms before code.
- **Planned delivery:** a future Issue exists, with a consumer and start gate. It is not an implementation claim. A GO selects one measured profile; a no-go cancels or revises conditional cards.
- **Native complete:** isolated code and executed evidence exist at an exact commit.
- **Integrated/accepted:** sole Integration records adoption plus affected build/consumer. Numeric acceptance does not certify display or material accuracy.
- **Publication:** separate owner authority; no package/product push, PR or release follows from these plans.

Physics owns SI simulation state and fixed steps; CAD owns original geometry/revisions; GPU owns validated derived drawing; Viewer owns copied frame mapping/composition; the host owns wall time/playback. Keep typed admission, topology, constraints/solver, metrics, lifecycle and host display mapping in separate modules. Planning can continue across an unavailable display; author claims and actual implementation dependencies remain intact.

## Granular: next independent preparation

Parent [#827](https://github.com/barocss/barocss/issues/827), [current first-scene contract proposal](https://github.com/barocss/barocss/issues/827#issuecomment-6080491950). Consumer: our developer grain-pile preview. This is an owned demonstration, not external market evidence.

- 256 spheres in an 8×8×4 pack, spacing 0.033 m; X/Z centred; Y=0.35+0.033×layer m. Radius 0.015 m, mass 0.005 kg, zero velocity, gravity [0,-9.81,0] m/s².
- Finite 1×1 m ground footprint at Y=0; no hidden walls. Caller 1/120 s, 480 steps. Freeze ground/escape semantics and deterministic pack bytes before experiment.
- First compare the admitted rigid 64-grain subset; then evaluate a narrow DEM/contact or position-based-friction hypothesis for 256. Record contact-pair count and broad-phase cost. Select friction, restitution, rotation/spin and schedule only from the parent experiment. Water density constraints do not establish grain contacts.
- Proposed targets: finite state and stable indices; floor/grain overlap ≤0.003 m; measured footprint escapes, height/spread and kinetic settling. Freeze settling norm/window before code. Warm CPU p95 target ≤8.33 ms; actual browser playback target ≥0.90 simulated/wall.
- Independent two-sphere and plane-contact checks plus the existing rigid subset are references. Repeat hashes and selected snapshots are reproducibility evidence, not calibrated sand/angle of repose.

| Planned delivery | Owner / minimum contract | Start gate and acceptance |
| --- | --- | --- |
| [GRANULAR-01: Provide the bounded grain-pile CPU Physics world](https://github.com/barocss/barocss/issues/999) | Physics | PLANNED; #827 GO; copied public state/lifecycle/refusal, compiled/source imports and frozen numerical profile |
| [GRANULAR-02: Render a derived grain-sphere layer in the shared-depth GPU scene](https://github.com/barocss/barocss/issues/1000) | GPU | PLANNED; adopted #999 plus exact agreed DTO; actual shared-depth physical-radius display, copies/refusals/resources |
| [GRANULAR-03: Apply caller-owned grain-pile frames through Viewer](https://github.com/barocss/barocss/issues/1001) | Viewer | PLANNED; adopted #999/#1000; one metre conversion, complete frame retention and actual Viewer flow |
| [GRANULAR-04: Deliver and gate the real 3D grain-pile Viewer host](https://github.com/barocss/barocss/issues/1002) | Physics example | PLANNED; adopted #999/#1000/#1001; public live producer, 0/120/240/480 screenshots/numerics, controls and browser budget |

## Volumetric soft body: independent topology/reference preparation

Parent [#826](https://github.com/barocss/barocss/issues/826), [first-scene proposal](https://github.com/barocss/barocss/issues/826#issuecomment-6080492315). Consumer: our developer soft-block compression preview.

- 0.4 m cube: X/Z [-0.2,0.2], Y [0,0.4]. Four cells per axis yield 125 vertices, 384 consistently oriented tetrahedra and 192 outward boundary triangles (576 display indices).
- Total visual mass 0.2 kg distributed by rest volume; lower face fixed, gravity/initial velocity 0. Caller 1/120 s for 480 steps.
- Top-plane proxy compresses from Y=0.4 to 0.32 m over 1..120, holds through 240, returns by 360, recovers through 480. This motion is a visual fixture, not a measured material test.
- Compare shape matching and an XPBD volume/edge hypothesis. Freeze model energy/constraint definitions and compliance units in #826; cloth distance compliance cannot simply be copied into a volume constraint.
- Proposed gates: positive signed volumes, relative per-tetrahedron volume error ≤0.20, maximum edge extension ≤0.25, fixed-face drift 0 and plane penetration ≤0.002 m. Freeze recovery bounds and norms before experiment. Independent scalar tetrahedral/affine/boundary checks, time-step refinement and repeat states are required; CPU p95 target ≤8.33 ms, later live playback ≥0.90.
- Tetrahedra are simulation authority. Boundary triangles are derived display geometry. #979's fixed 17×17 cloth layer is not this boundary contract; no native CAD Surface ID is invented.

| Planned delivery | Owner / minimum contract | Start gate and acceptance |
| --- | --- | --- |
| [SOFT-02: Provide the bounded soft-block CPU Physics world](https://github.com/barocss/barocss/issues/1003) | Physics | PLANNED; #826 GO; selected volume/edge model, copied tetra/boundary state, lifecycle/refusal and numerical reference |
| [SOFT-03: Render a derived soft-block boundary layer in the shared-depth GPU scene](https://github.com/barocss/barocss/issues/1004) | GPU | PLANNED; adopted #1003 plus agreed boundary DTO; correct topology/normals/shared depth/resources, no cloth DTO shortcut |
| [SOFT-04: Apply caller-owned soft-block frames through Viewer](https://github.com/barocss/barocss/issues/1005) | Viewer | PLANNED; adopted #1003/#1004; one metre conversion, original tetra-derived identity and retained complete display |
| [SOFT-05: Deliver and gate the real 3D soft-block compression Viewer host](https://github.com/barocss/barocss/issues/1006) | Physics example | PLANNED; adopted #1003/#1004/#1005; public compression/recovery producer, paired 0/120/240/480 state/screenshots and browser budget |

## Other existing discovery parents

These eight Issues already exist. Their first-scene addenda below prepare actual bounded work instead of duplicating generic family cards. Detailed child contracts are split when a concrete output boundary is ready. No scientific performance has been measured for these plans.

### FRACTURE-00 — Developer pre-fragmented block release preview

Existing [#828 planning addendum](https://github.com/barocss/barocss/issues/828#issuecomment-6080492680).

**First scene:** Eight authored 0.1 m cubes form a 0.2 m block. Each fragment has mass 0.125 kg; gravity [0,-9.81,0] m/s²; ground Y=0. Host step 1/120 s, 480 steps, one explicit release command at step 60. Original source revision and fragment lineage are fixed.

**Comparison / gate:** First test a host replacing one whole-block proxy with eight existing rigid bodies. Require total mass 1 kg, stable IDs and event step, unchanged CAD bytes, reported momentum/energy before and after release, deterministic repeat and invalid/stale release retention. Pair numerical lineage with real snapshots at 0/60/61/480. An injected separation impulse must report its energy.

**Boundary:** Precut visual release does not model measured material strength. No automatic fracture geometry, arbitrary cuts or new bond network. Reaction caps remain refusal limits, not failure strength.

### GAS-00 — Developer bounded smoke-plume preview

Existing [#829 planning addendum](https://github.com/barocss/barocss/issues/829#issuecomment-6080493116).

**First scene:** Proposed 1 m cube and 32³ cells, SI XYZ. One labelled density source near Y=0.1 m; caller 1/60 s for 240 steps. Freeze emitter, velocity, density and boundary conditions before choosing an advection/projection method.

**Comparison / gate:** Separate source-free transport and pressure-projection tests from visible smoke. Proposed targets: finite/nonnegative density; source-free transported mass loss ≤5%; normalized divergence reduction ≥90% for the frozen projection input; CPU p95 ≤16.67 ms. These targets are unmeasured. A copied volume-frame contract is needed before actual shared-depth smoke rendering, invalid/stale retention and clear/disposal gates.

**Boundary:** No combustion, calibrated temperature/buoyancy, compressible flow or turbulence certification. Water particles cannot silently become a gas model.

### CHARACTER-00 — Developer capsule walk/step preview

Existing [#830 planning addendum](https://github.com/barocss/barocss/issues/830#issuecomment-6080493520).

**First scene:** Proposed capsule radius 0.15 m and half length 0.35 m; flat ground, one 0.10 m step and a separate 15° slope. Caller velocity request 1 m/s, 1/120 s, 240 steps. Freeze walkable-slope and collision/query assumptions.

**Comparison / gate:** First inspect and execute existing contact/query plus host-controlled movement. Compare rest, flat walk, accepted step and rejected slope; record grounded state, gap, displacement and maximum penetration (proposed ≤0.005 m). Check invalid input retention and actual labelled proxy/native-floor display. Add a controller only if existing composition fails.

**Boundary:** No ragdoll, retargeting, arbitrary capsule sweep, stair guarantee or dynamic pushing.

### VEHICLE-00 — Developer quarter-car suspension preview

Existing [#831 planning addendum](https://github.com/barocss/barocss/issues/831#issuecomment-6080493946).

**First scene:** One vertical sprung mass above a prescribed road-height input. Proposed mass 1 kg, spring 100 N/m, damping 2 N·s/m, road pulse 0.02 m; 1/120 s for 480 steps. All are explicit educational parameters.

**Comparison / gate:** Compare a host applying existing forces with a separately solved linear oscillator. Freeze sampling and normalization before code; proposed displacement reference error ≤5%, with time-step refinement and finite/force-limit/refusal checks. Pair road/chassis state with actual Viewer frames. A full four-wheel model requires a separate admitted contact/joint contract.

**Boundary:** No calibrated tire/traction, steering, drivetrain, general wheel network or full vehicle promise.

### ROBOT-00 — Developer driven-hinge endpoint preview

Existing [#832 planning addendum](https://github.com/barocss/barocss/issues/832#issuecomment-6080494467).

**First scene:** Use the already admitted two-sphere dynamic-hinge motor profile as the baseline. Pin its axis, local anchors, motor speed/torque limits, host fixed step and 240-step input. A multi-link requirement is separately specified.

**Comparison / gate:** Compare commanded and observed motion, hinge/anchor error, endpoint/orientation snapshots and repeat command inputs. Freeze exact tolerance against current receipts before extending anything. Invalid axis/network requests retain accepted state. Native CAD constraints remain separate from simulated links.

**Boundary:** No general robot tree, inverse dynamics, hardware control, calibrated torque sensor or safety certification.

### CFD-00 — Educational laminar-flow verification before engineering scope

Existing [#833 planning addendum](https://github.com/barocss/barocss/issues/833#issuecomment-6080494893).

**First scene:** A straight 3D channel with explicit geometry, density, viscosity, pressure gradient and wall/inlet/outlet conditions. Freeze at least three grid sizes and time/refinement sequences. Choose an independently coded analytic benchmark or primary reference data before implementation.

**Comparison / gate:** Record all units, boundary/pressure conventions, velocity/flux reference error, mass residual, convergence and hardware cost. Proposed finest-grid targets are normalized velocity/flux error ≤5% and mass residual ≤1%, subject to a frozen reference and applicability review. Physics must name the model/reference owner before numerical work; visual water is not this solver.

**Boundary:** No industrial CFD, arbitrary CAD meshing, turbulence or certified pressure/loading. Keep educational verification, engineering validation and display as separate stages.

### FEM-00 — Educational small-deflection cantilever verification

Existing [#834 planning addendum](https://github.com/barocss/barocss/issues/834#issuecomment-6080495221).

**First scene:** Proposed cantilever L=0.2 m, width=0.02 m, thickness=0.01 m; E=1 MPa, Poisson ratio 0.3, end transverse force 0.001 N. Fix one end. These are benchmark parameters, not measured material properties. Freeze three mesh refinements and an independent small-deflection reference before solver choice.

**Comparison / gate:** Record displacement/stress conventions, equilibrium residual, mesh/BC/material provenance and the small-deformation range. Proposed targets: normalized tip displacement error ≤5%, equilibrium residual ≤1%; freeze exact reference/norm and stress admission before code. First assess existing solver composition. #826 visual soft body is not FEM stress.

**Boundary:** No nonlinear fracture, generic mesher, calibrated material or engineering certification.

### GEOM-00 — One native Surface proxy-loss comparison

Existing [#835 planning addendum](https://github.com/barocss/barocss/issues/835#issuecomment-6080495531).

**First scene:** A source-pinned native planar patch and one sphere query in SI units, with explicit CAD domains/trims and native revision. Compare the existing conservative proxy with CAD-owned closest-point/normal evaluation only when a specific loss requires it.

**Comparison / gate:** Independently check analytic plane/sphere distance. Proposed distance tolerance 1e-6 m for this analytic case; freeze exact normal/contact/trim policy before code. Test stale source and unsupported trims, stable native identity, one conversion, and real side-by-side proxy/native views. CAD owns geometric authority; Physics owns response.

**Boundary:** No arbitrary trimmed NURBS pair, sampled-mesh exactness, swept CCD or reversal of #822 without measured consumer need.

## Progression and maintenance

On each run, select a changed or ready requirement using current local Git and Issue evidence. If the next implementation is blocked, complete useful independent fixture/reference/specification work and precreate missing bounded delivery cards. Keep dependency IDs and conditions explicit; refresh provisional targets from actual failed/successful experiments before selecting a solver. Do not weaken a gate silently or claim a drafted threshold passed.

After a completion, update the parent, child stage and next step with exact native/integrated receipts. Planner receives only new Issue numbers/titles; no reply gate. Avoid repeating unchanged updates or expanding a scientific lane without a concrete reference/consumer. Canvas2D #776 remains deferred by the 3D priority.

Model references: [XPBD](https://matthias-research.github.io/pages/publications/XPBD.pdf) for a compliant-constraint hypothesis; [Stam, Stable Fluids](https://www.dgp.toronto.edu/people/stam/reality/Research/pdf/ns.pdf) for a grid-advection/projection hypothesis. These sources do not validate the proposed local scenes, budgets or materials.
