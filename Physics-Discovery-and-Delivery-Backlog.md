# Physics discovery and delivery backlog

Updated 2026-10-10. Canonical order and accepted receipts: [Physics Product Roadmap](Physics-Product-Roadmap). This page records advance specification work requested by the owner. Every numerical threshold below is a proposed product/test target unless an executed receipt is linked. No new solver/API or real display is claimed by this page.

## Current core delivery checkpoint

#1234/#1252/#1263 scoped native tasks are CLOSED after exactlocaladoptionsf2c96057/98010f83/20168168. #1264 privatecoupledworld is nativecomplete atd2e6f59a, build/types/oneconsumerexit0, physical2mmNO-GO atsteps5/3/4. [CONTACT-13 #1308](Physics-Rigid-Coupled-Position-Diagnostic) plans archivedpre/finalrowcoverage diagnosis, with [parallel implementation ownership](Physics-Coupled-Diagnostic-Parallel-Plan). #1294 native4e4f3070diagnosticGO authenticates24one-callrecords; freshoriginalprojectionstillmisses1e-9angle gate, so1279physicalNO-GO remains. [#1309](Physics-Rigid-Coupled-Hinge-Reference) plans one explicit detached replacement law before any new worldconsumer. #1280 selected-faceGO isdetachedonly; [#1298](Physics-Rigid-Capsule-Face-World-Reference) has a [stagedworlddifferenceledger](Physics-Capsule-Face-World-Difference-Ledger). Actual1264/1294/1279/1280soleadoptionpending at12a9b264. No broaderworld/10s/cost/browser/publicengineGO. #1179/#660stayOPEN; integratedscreen/Save/Open/recovery are674/1254follow-ups. Nativecompletion,actualadoption,andfullproductqualityremainseparate.


## Work states and ownership

- **Ready discovery preparation:** an existing parent can define references, fixtures and the current-capability test while a display dependency awaits. Freeze exact experiment parameters and norms before code.
- **Planned delivery:** a future Issue exists, with a consumer and start gate. It is not an implementation claim. A GO selects one measured profile; a no-go cancels or revises conditional cards.
- **Native complete:** isolated code and executed evidence exist at an exact commit.
- **Integrated:** sole Integration records the exact actual merge. Retained native proof makes that code available under latest #674; current screen/Save/Open/recovery remains **merged; integration validation pending** until executed. Native build/flow and API/model GO still apply. Numeric acceptance does not certify display or material accuracy.
- **Publication:** separate owner authority; no package/product push, PR or release follows from these plans.

Physics owns SI simulation state and fixed steps; CAD owns original geometry/revisions; GPU owns validated derived drawing; Viewer owns copied frame mapping/composition; the host owns wall time/playback. Keep typed admission, topology, constraints/solver, metrics, lifecycle and host display mapping in separate modules. Planning can continue across an unavailable display; author claims and actual implementation dependencies remain intact.

## Granular: native numerical discovery complete; Integration pending

Parent [#827](https://github.com/barocss/barocss/issues/827). Consumer: our owned developer grain-pile preview. This is an owned demonstration, not external market evidence. [Pre-code experiment contract](https://github.com/barocss/barocss/issues/827#issuecomment-6080606422); [executed native receipt](https://github.com/barocss/barocss/issues/827#issuecomment-6080820227).

Native aggregate `7a05da10f71fee42a6a8d08251b2976fc35112c3` → `9a945bf3be69a377c9b2086bb2b408352708d9a9`, branch `codex/physics-granular-827`. Measured clean source `23bb35b95fe18057069b464724c95000e49b6621`; final child adds only receipts. Only `examples/physics-granular-spike/**`. #827 is OPEN until Integration adopts and runs the focused acceptance. No supported granular API or actual grain renderer/Viewer host exists from this receipt.

### Frozen input and selected model

- 256 spheres in an aligned 8×8×4 pack. Index=layer×64+z×8+x; spacing 0.033 m; X/Z=(coordinate−3.5)×0.033m; Y=0.35+0.033×layer m. Radius 0.015 m, mass 0.005 kg, zero velocity, gravity[0,−9.81,0]m/s².
- Finite 1×1 m floor at Y=0; no walls or floor-edge solver. Accepted centres must stay within |X/Z|≤0.485m. Caller dt1/120s,480host steps.
- Selected numerical visual rule: equal-mass centre projection, static 0.6 / dynamic 0.4 positional tangent correction, no angular state, decay exp(−innerDt), four substeps/four iterations, stable exhaustive i<j visits. This is not calibrated Coulomb/rolling friction or DEM material.
- Existing rigid large-v1 refuses 256 grains + floor and 64 grains + floor with INVALID_CONFIG. Its cap is 64 **total bodies**. Correct comparison is 63 grains + one floor; this corrects the earlier “64-grain baseline” shorthand. That independent angular model is a capability baseline, not quantitative truth for 256-centre projection.

### Executed numerical/browser CPU gates

Independent scalar two-sphere/floor/static-dynamic tangent controls, affected Physics build, module syntax and scoped review passed. Every-host-step independent pair scan checked finite and stable state, max|position|≤2m, max|velocity|≤100m/s, grain/floor overlap≤0.003m, escapes 0 and mean translational KE at 421..480 / mean KE at 31..90 ≤0.01. Raw snapshots at 0/120/240/480 include positions, velocities, height/spread, near-contact pairs and separate solver projection counts. Repeat positions and velocities SHA matched in Node 22.22.0 / macOS 15.6.1 arm64.

| Frozen schedule | Peak grain overlap (m) | Floor overlap / escapes | KE ratio | Clean Node solver p95 (ms) |
| --- | --- | --- | --- | --- |
| Friction off 4×4 | 0.000682410874060832 | 0 / 0 | 0 | 3.410708 |
| Friction on 4×4, selected | 0.000682410874060832 | 0 / 0 | 0 | 3.632375 |
| Friction on 8×4 | 0.0001496221117592983 | 0 / 0 | 0 | 7.242459 |

Actual Chromium button trial of selected 4×4: numerical/repeat/CPU gates passed, same final position AND velocity SHA as Node, solver p95 3.200000003 ms, console messages/errors/warnings 0. The report is visible in the browser; no 3D grain scene was rendered. Solver timings exclude independent metrics/snapshots/hash and public granular copies. GPU execution time, heap and full rendered playback are unmeasured.

63 grains + floor existing rigid comparison passed 480 steps: peak grain overlap 0.001768945312500006 m, floor overlap 0.0025016845703125044 m, escapes 0, KE ratio 0.008622394183263457, warm public step p95 4.121667 ms including public copies/diagnostics. It does not admit 256 grains.

Selected raw pair visits 250,675,200; repeated sphere projections 1,329,088; floor projections 448,448. These are solver visits, not unique physical contacts. Selected final position SHA `493adc3ec9cebc4606b2944fc1af8661da3f9f6e3c333f34d108f54ab6341bcd`; velocity SHA `fd9243e1ba57263ed469c3bdbd7ade6ec5254e7ed924a9f5737fa44749933cc0`.

### Bounded GO and remaining evidence

GO covers only this frozen aligned-column numerical visual profile. X/Z spread remains 0.231 m; 192 near-contact pairs remain at 120/240/480. Friction on/off 4×4 gives identical position and velocity hashes because this scene does not excite tangent motion. Scalar controls validate only the declared tangent rule. Rotation, rolling, asymmetric piles, calibrated sand, angle of repose, continuous inner-step overlap and floor edges are unproven. An asymmetric grain consumer must freeze its own experiment before stronger pile claims.

First uncommitted observations remain labelled dirty/baseHEAD. An intermediate Node run saw only two generated CLI YAML files; its dirty=true report is retained. After removing only those owned temporary artifacts, clean-source Node/baseline were rerun. Browser bundle metadata captured the same clean source. Saved reports and UI snapshots are under `examples/physics-granular-spike/evidence/`; no product push/publication followed.

| Planned delivery | Owner / minimum contract | Start gate and acceptance |
| --- | --- | --- |
| [GRANULAR-01: Provide the bounded grain-pile CPU Physics world](https://github.com/barocss/barocss/issues/999) | Physics | PLANNED; adopt #827 bounded GO first; freeze exact public profile/fields/errors; copied state/lifecycle/refusal, source/dist imports and independent raw-reference parity. Public copy/diagnostic CPU p95 ≤8.33 ms still needs measurement. |
| [GRANULAR-02: Render a derived grain-sphere layer in the shared-depth GPU scene](https://github.com/barocss/barocss/issues/1000) | GPU | PLANNED; adopted #999 plus agreed DTO; actual shared-depth physical-radius display, copies/refusals/resources. Existing water POINTS are not physical spheres. |
| [GRANULAR-03: Apply caller-owned grain-pile frames through Viewer](https://github.com/barocss/barocss/issues/1001) | Viewer | PLANNED; adopted #999/#1000; one metre conversion, complete frame retention and actual Viewer flow. |
| [GRANULAR-04: Deliver and gate the real 3D grain-pile Viewer host](https://github.com/barocss/barocss/issues/1002) | Physics example | PLANNED; adopted #999/#1000/#1001; public live producer, paired 0/120/240/480 screenshots/numerics, controls, solver budget and actual playback ≥0.90 simulated/wall. No current rendered acceptance. |

## Volumetric soft body: frozen dynamic NO-GO; Integration pending

Parent [#826](https://github.com/barocss/barocss/issues/826), [first-scene proposal](https://github.com/barocss/barocss/issues/826#issuecomment-6080492315). Consumer: our developer soft-block compression preview.

- 0.4 m cube: X/Z [-0.2,0.2], Y [0,0.4]. Four cells per axis yield 125 vertices, 384 consistently oriented tetrahedra and 192 outward boundary triangles (576 display indices).
- Total visual mass 0.2 kg distributed by rest volume; lower face fixed, gravity/initial velocity 0. Caller 1/120 s for 480 steps.
- Top-plane proxy compresses from Y=0.4 to 0.32 m over 1..120, holds through 240, returns by 360, recovers through 480. This motion is a visual fixture, not a measured material test.
- Compare shape matching and an XPBD volume/edge hypothesis. Freeze model energy/constraint definitions and compliance units in #826; cloth distance compliance cannot simply be copied into a volume constraint.
- Proposed gates: positive signed volumes, relative per-tetrahedron volume error ≤0.20, maximum edge extension ≤0.25, fixed-face drift 0 and plane penetration ≤0.002 m. Freeze recovery bounds and norms before experiment. Independent scalar tetrahedral/affine/boundary checks, time-step refinement and repeat states are required; CPU p95 target ≤8.33 ms, later live playback ≥0.90.
- Tetrahedra are simulation authority. Boundary triangles are derived display geometry. #979's fixed 17×17 cloth layer is not this boundary contract; no native CAD Surface ID is invented.

### Executed reference preparation; not a solver GO

[Pre-code reference contract](https://github.com/barocss/barocss/issues/826#issuecomment-6080968602); [native executed reference receipt](https://github.com/barocss/barocss/issues/826#issuecomment-6081114729). Aggregate `574cd2496b2444533f54378ca04029f04094d74d` → `4519e54da7ae7f3b83ff8bc84d20139388b14518`, branch `codex/physics-soft-reference-826`. Measured clean source `ab0b0648cd7c70b403baf69f3c7846bd18980ede`; final child adds only saved receipts. Only new `examples/physics-soft-spike/**`. This is a static reference handoff; no Integration adoption or full #826 acceptance is claimed.

| Verified reference | Result |
| --- | --- |
| Vertex / positive tet / outward boundary triangle count | 125 / 384 / 192 |
| Unique tet edges / paired internal faces / lower fixed vertices | 604 / 672 / 25 |
| Total signed rest volume | 0.06400000000000035 m³; target 0.064 within 1e−12 m³ |
| External area | 0.9600000000000007 m²; target 0.96 within 1e−12 m² |
| Total positive lumped mass | 0.19999999999999976 kg; target 0.2 within 1e−12 kg |
| Min / max vertex mass, including future pins | 0.00026041666666666655 / 0.0031250000000000006 kg |
| Independent finite-difference volume-gradient error | 2.4932035602720504e−12 m²; target ≤1e−9 m² |
| Rigid/scale/affine determinant ratio error | 2.6645352591003757e−15; target ≤1e−12 |

Node 22.22.0 affected existing Physics build, module syntax, scoped diff and read-only review passed. Independently expanded determinants, geometric face incidence/normals, closed boundary edges, lumped masses and scalar gradient controls passed. Rigid translate/rotate preserves volume; scale 1.5 gives volume factor 3.375; prescribed Y compression 0.8 gives factor 0.8. This last transform is algebra input, not solved compression. Prospective plane at 0/120/240/360/480 and invalid-index RangeError controls passed. Every returned reference array has a fresh buffer and stable repeated raw hash.

Four actual compiled existing-capability refusals returned INVALID_CONFIG: unsupported rigid soft shape, unsupported rigid soft scene, fixed cloth's unknown soft profile and extra tetrahedral field. Caller inputs and both valid live worlds stayed unchanged. This proves only that current constructors do not admit the volumetric fixture. It does not prove material behavior or a new soft solver.

First harness failures remain in evidence: missing required AABB, then missing restitution; source inspection also found omitted velocity. Repairs add explicit research control fields only. First uncommitted passing report stays dirty=true/baseHEAD; clean receipt pins the actual source commit. No product source/config was modified.

### Executed frozen dynamic discovery: NO-GO for this set

[Pre-code dynamic contract](https://github.com/barocss/barocss/issues/826#issuecomment-6081358214), [pre-trial clarification](https://github.com/barocss/barocss/issues/826#issuecomment-6081434249), [native dynamic receipt](https://github.com/barocss/barocss/issues/826#issuecomment-6081761362). Exact aggregate `4519e54da7ae7f3b83ff8bc84d20139388b14518` → `383f5761ad802f8c072a7f0602e4effa48812d8a`; clean measured source `378f6b2151cc50251e77f7e1d6d9c497f01358e3`, branch `codex/physics-soft-dynamic-826`. The final child adds reports/results only. The static parent above remains an explicit prerequisite. Only Physics-owned `examples/physics-soft-spike/**` changed. No Integration adoption is claimed.

Frozen motion: four seconds at dt1/120, 480 host steps; zero gravity, lower25 nodes fixed, scheduled upper-plane compression/hold/release/recovery. Shape matching uses one global mass-weighted rigid cluster, rate100s−1, proper polar rotation,4×4. XPBD uses edge C in metres with alpha1e−3m/N and signed-volume C in m³ with alpha1e−10m⁵/N, reset lambdas per inner step and stable edges-before-tets order. Three fixed schedules4×4,8×4,8×8. These are visual parameters, not calibrated elastic/FEM material data. No hidden plane/spring or threshold tuning.

Metrics independently inspect every accepted host step. Volume-error limit0.20; edge-extension limit0.25; CPU p95 limit8.33ms.

| Frozen case | Peak relative per-tet volume error | Peak edge extension | First failed accepted host step | Canonical CPU step p95 ms |
| --- | --- | --- | --- | --- |
| shape 4×4 | 0.709133135814 | 0.004837919551 | volumeError@41 | 0.540375 |
| xpbd 4×4 | 0.497085090201 | 0.271747528433 | volumeError@71, edgeExtension@116 | 1.025917 |
| xpbd 8×4 | 0.361056485978 | 0.296060559934 | volumeError@97, edgeExtension@109 | 1.929750 |
| xpbd 8×8 | 0.209118701181 | 0.317583141517 | edgeExtension@103, volumeError@119 | 3.160750 |

All four cases complete480steps, retain finite/bounded state and positive volumes, exact pin position/velocity and admitted plane contact, and recover by4s. Across cases final maxrest-distance1.506253e−6m≤.005m and final maxrelativevolumeerror1.284322e−5≤.02. Passing recovery and CPU does not remove the failed compression norms. XPBD8×8 has lower peak volume error than4×4 but higher edge extension in this observed scene; no cause or material claim follows.

Independent scalar/control result:72actual refusals; FD volume-projection positionerror5.222e−12m; rigid90°+translation shape residual9.434e−13m; proper-polar/singular/reflected/nonfinite controls; plane times; exact p/v/step/time/counts retention for seven numerical faults; unchanged subsequent valid step; and step481 refused after480. Module syntax, scoped diff and read-only review passed. Each case's warmup/final positions AND velocities repeat exactly. Twenty raw snapshots0/120/240/360/480 carry independent norms/counters and40Float64 hashes; decoded JSON reproduces all snapshot hashes for these states.

First observation remains dirty=true/parentHEAD, unchanged. Review found missing per-snapshot hashes; repair adds report fields only and records phaseBreakdownMeasured=false. Intermediate clean-source run overlapped helper/control work and is not canonical for CPU. Canonical `dynamic-clean.json` ran serially after helpers/controls finished, dirty=false. Combined world.step timing includes candidate copies/prediction/model/contact/internal validation/commit/returned copies, excluding independent norms/snapshots/hashes. Copy/solver/validation phase costs are not separated. No public API/render/GPU cost was measured. No new package source/build configuration changed; these plain JS experiments need no compilation. Earlier static package build is a separate checkpoint.

**NO-GO only for these four frozen model/parameter/schedule cases.** No base qualifies for dt1/240 refinement or actual Chromium CPU trial; neither ran. No public soft-body world, actual GPU/Viewer display/playback, calibrated material/FEM/stress or publication claim. #826 stays OPEN until sole Integration adopts exact static prerequisite and dynamic delta with a focused executed receipt.

### Next measured question and conditional start gates

This proposed order question is now executed under a separate [frozencontract](https://github.com/barocss/barocss/issues/826#issuecomment-6085909540) and [nativeboundedNO-GO](https://github.com/barocss/barocss/issues/826#issuecomment-6086063454): volume-first0.133325passes0.20 but edgeextension0.302261fails0.25. The exact original8×8 result and four priorfailuresremainunchanged. No refinement/browser/publiccodeGO follows. Other independent roadmap work can advance now: #828 tests a precut block release using existing rigid worlds. #981 becomes the product priority when Viewer#980 is adopted; #999 can start its public contract after granular#827 adoption.

#1003–#1006 remain PLANNED, with dynamic GO currently unmet. [#1003's revised blocker](https://github.com/barocss/barocss/issues/1003) links the actual negative result. A future validated/adopted GO and exact new profile are required before CPU implementation. Each later GPU/Viewer/host interface has its own adoption gate. No unavailable soft-body API is promised by a planning card.

| Planned delivery | Owner / minimum contract | Start gate and acceptance |
| --- | --- | --- |
| [SOFT-02: Provide the bounded soft-block CPU Physics world](https://github.com/barocss/barocss/issues/1003) | Physics | PLANNED; current dynamic trial NO-GO. A later adopted #826 GO is required; static reference/recovery is not GO. Freeze selected volume/edge model and exact units/public fields; copied tetra/boundary state, lifecycle/refusal and numerical reference |
| [SOFT-03: Render a derived soft-block boundary layer in the shared-depth GPU scene](https://github.com/barocss/barocss/issues/1004) | GPU | PLANNED; adopted #1003 plus agreed boundary DTO; correct topology/normals/shared depth/resources, no cloth DTO shortcut |
| [SOFT-04: Apply caller-owned soft-block frames through Viewer](https://github.com/barocss/barocss/issues/1005) | Viewer | PLANNED; adopted #1003/#1004; one metre conversion, original tetra-derived identity and retained complete display |
| [SOFT-05: Deliver and gate the real 3D soft-block compression Viewer host](https://github.com/barocss/barocss/issues/1006) | Physics example | PLANNED; adopted #1003/#1004/#1005; public compression/recovery producer, paired 0/120/240/480 state/screenshots and browser budget |

## New public-entry consistency: #1022 native complete, adoption pending

[#1010](https://github.com/barocss/barocss/issues/1010) is CLOSED/accepted at `ab81aacade3def44e1736ab0b935a8f6b72278ae`, [receipt](https://github.com/barocss/barocss/issues/1010#issuecomment-6081921614). Its temporary manifest/build-path lease ended. [#1022 frozen implementation](https://github.com/barocss/barocss/issues/1022#issuecomment-6082089711) is a NEW consistency contract, not a previously promised identity failure or a new #1010 gate. Original source=true/compiled=false and strict assertion history remain unchanged.

Exact [native result](https://github.com/barocss/barocss/issues/1022#issuecomment-6082349684): `ab81aacade3def44e1736ab0b935a8f6b72278ae` → `37ab94e0cc60b57bcdae2ad016b9507ad5dd4336`. Baseline harness31b0e35f; clean measured fixed source38072294. Only package build:library adds `--external:./types.js`, scoped README and new Physics-owned examples/physics-error-entry. No kernel/type-class/API source, src/publish export-map, root/lock or other module changes. Root ESM bundle now imports sibling dist/types.js shared with existing cloth/fluid/fluid-cad.

| Actual proof at clean source | Result |
| --- | --- |
| Ordinary public source imports | 186ownsrc/0owndist; no alias/plugin/custom condition |
| Explicit public compiled imports | 0ownsrc/162owndist; five complete transitive published-map resolutions |
| Four existing exported class constructors | root===cloth===fluid===fluidCad, both modes |
| Six genuine errors | cloth DISPOSED, root INVALID_STEP, four malformed factory INVALID_CONFIG; instanceof every reference |
| Lifecycle/state | one actual cloth step1/289vertices and dispose; rigid invalid dt0 retains complete accepted state |
| Baseline behavior preserved | all codes/names/exact messages/absent-cause state equal before/after; baseline inequality retained |
| Affected build and export artifacts | clean Physics build exit0;12published JS/declaration files exist; all other manifest fields unchanged |
| Existing browser dependency | one joint-demo browser bundle consumes actual Physics dist root and sibling types.js |

Syntax/diff/semantic manifest comparison and read-only review passed. First fixed working build and original baseline are separate from clean-source receipts. Four known raw-dist Physics browser app entries are bundled before HTTP; no raw-root-only server route was found. Direct compiled-root serving needs sibling types.js. This is bundle resolution proof, not new Viewer pixels, numerical accuracy or GPU time. Compiled CAD is a transitive input, with no CAD operation/fluid simulation executed.

#1022 remains OPEN for sole Integration exact adoption, affected build and short public source/compiled consumer receipt. No identity guarantee across versions/realms/independent consumer bundles, packed/archive/registry release, gallery or numerical performance campaign. #828 stays the next independent reference task.

## Other existing discovery parents

These eight Issues already exist. Their first-scene addenda below prepare actual bounded work instead of duplicating generic family cards. Detailed child contracts are split when a concrete output boundary is ready. Only #828–#830 below now have actual bounded Node numerical evidence; the remaining first-scene plans are unmeasured.

### FRACTURE-00 — Developer pre-fragmented block release preview

Existing [#828 planning addendum](https://github.com/barocss/barocss/issues/828#issuecomment-6080492680).

**First scene:** Eight authored 0.1 m cubes form a 0.2 m block. Each fragment has mass 0.125 kg; gravity [0,-9.81,0] m/s²; ground Y=0. Host step 1/120 s, 480 steps, one explicit release command at step 60. Original source revision and fragment lineage are fixed.

**Comparison / gate:** First test a host replacing one whole-block proxy with eight existing rigid bodies. Require total mass 1 kg, stable IDs and event step, unchanged CAD bytes, reported momentum/energy before and after release, deterministic repeat and invalid/stale release retention. Pair numerical lineage with real snapshots at 0/60/61/480. An injected separation impulse must report its energy.

**Boundary:** Precut visual release does not model measured material strength. No automatic fracture geometry, arbitrary cuts or new bond network. Reaction caps remain refusal limits, not failure strength.

**New source-only capability preparation:** [#828 prepared consumer](https://github.com/barocss/barocss/issues/828#issuecomment-6082413159), fixed ab81aac source. Default Physics32body profile admits8dynamic boxes+floor; persistent-box-v1 and boxCCD profiles do not. Replacement seeds explicit p/v/quaternion/angular velocity but startslocal0; host maps local0→absolute60, local1→61 and emits one explicit release event. Freeze fields, source/order, contact coefficients/floor bounds and refusal/retention before the first experiment. No new fracture kernel is inferred.

Native Viewer accepts at most4objects, so55selected original faces exceed that path. Existing public CAD whole-box tessellation and Viewer.setPackets accept a plausible derived composition: intact24vertices/12triangles, merged8fragment192vertices/96triangles, floor4vertices/2triangles, total220vertices/110triangles/330indices, or only2activepackets. These counts are algebra/source facts, not rendered proof. Keep original source/face/UV/index lineage host-owned; packet IDs/hits are derived, not original CAD Surface authority. setPackets refits camera and clears native/visibility/motion/material state; restore explicit fixedcamera after each replacement. CPU+packet+camera calls are not an atomic transaction. The actual #828 numerical reference has now run with a bounded trajectory NO-GO (see below); transformed-packet/F32 validation, pixels/resources and browser timing remain unrun.

**Precreated real host:** [#1028 — FRACTURE-01: Gate a precut cube release in the actual 3D Viewer host](https://github.com/barocss/barocss/issues/1028). PLANNED after #828 freezes/executes its bounded numerical+lineage GO and Integration adopts it. Physics owns only new examples/physics-fracture-viewer; reuse existing public source-default CAD/Physics/Viewer. No separate CPU/GPU/Viewer package extension card is justified before the existing composition is actually tried. If discovery fails, revise/cancel this host card with its receipt.

The card proposes step0/60-before/60-after/61/480 rawstate+realViewer pairing, source/fragment identity, absolute/local clock, release/reset/stale/failed-display handling, repeat/resource/GL/console gates and later warm main-thread p95≤8.33ms/playback≥.90. The host performance targets remain unmeasured. The separately frozen/executed #828 zero-spin reference now measures0.05999999999999872J injection and preserves release momentum/inertia within1e-12SI; the finite-floor trajectory fails. This is no calibrated break energy or host GO.


**Actual #828 numerical/lineage result:** [pre-code contract](https://github.com/barocss/barocss/issues/828#issuecomment-6082647531), [native NO-GO](https://github.com/barocss/barocss/issues/828#issuecomment-6082893889). Exact397ac1e5→a099dbe1, clean sourceaa4e45ac; new examples/physics-fracture-spike only. Actual CAD/Physics builds and ordinary source163src/0dist pass.21actual refusal/copy/source-ID/candidate disposal/cap/disposed controls pass. Independent reference captures actual masses/configs, free-fall, full inertia and release P/L/KE; mass error0, P/L6.938893903907228e-18SI, inertia8.673617379884035e-19kg m2, injected energy0.05999999999999872J. Original sources and authored precursor lineage remain unchanged.

Frozen trajectory fails: floor corner exit129(1.013221666960664m), lowerY0 gate132(.02060596674292412m), position165(2.0046975986963234m); final KE582.3610038179481J. Below-ground depth follows finite-floor escape and is not proof of tunneling through a covered floor; late falling KE is not by itself a contact-energy defect. All480finite/exactrepeat, unitq and pair-overlap pass. No parameter/threshold/solver change. Seven raw snapshots and F64/fullSHA are saved, not screenshots. Canonical Node p95 1.239458/1.194250/1.191667ms; no browser/GPU/playback claim. Native adoption still pending, so #828 stays OPEN.

**Prepared corrective discovery:** [#1035 — RIGID-06: Discover the precut box impact and floor-escape boundary](https://github.com/barocss/barocss/issues/1035). PLANNED after accepted exact negative receipt and a frozen diagnostic GO. Reuse saved whole/single-fragment seeds with default versus existing persistent≤4 and an explicitly larger-floor diagnostic; define covered-floor geometry/discrete work before code. This does not erase the failed9body profile or extend an API. #1028 remains planned behind a future selected admitted numerical GO. No actual packet/F32/screen/resource proof and no new GPU/Viewer/kernel claim.


### GAS-00 — Developer bounded smoke-plume preview

Existing [#829 planning addendum](https://github.com/barocss/barocss/issues/829#issuecomment-6080493116).

**First scene:** Proposed 1 m cube and 32³ cells, SI XYZ. One labelled density source near Y=0.1 m; caller 1/60 s for 240 steps. Freeze emitter, velocity, density and boundary conditions before choosing an advection/projection method.

**Comparison / gate:** Separate source-free transport and pressure-projection tests from visible smoke. Proposed targets: finite/nonnegative density; source-free transported mass loss ≤5%; normalized divergence reduction ≥90% for the frozen projection input; CPU p95 ≤16.67 ms. These targets are unmeasured. A copied volume-frame contract is needed before actual shared-depth smoke rendering, invalid/stale retention and clear/disposal gates.

**Boundary:** No combustion, calibrated temperature/buoyancy, compressible flow or turbulence certification. Water particles cannot silently become a gas model.


**Executed reference phase:** [#829 frozen contract](https://github.com/barocss/barocss/issues/829#issuecomment-6083045559), [actual receipt](https://github.com/barocss/barocss/issues/829#issuecomment-6083214252). Exact397ac1e5→2d92e071, clean source73d7c95a; standalone example-local Node/esbuild modules only, no public gas API or package change. Periodic32³source-free upwind tracer240steps conserves mass within8.43769498715119e-15 relative and matches all accepted-step discrete Fourier within7.327471962526033e-15. Continuous-field error.09957540955929978kg/m3 reveals dissipation. Input/output/refusals/cap/disposal and exactrepeat pass.

Exactly64Jacobi MAC projection matches discrete references but k1divergence reduction33.7% fails90%, k4reduces99.86%; preserve low-mode NO-GO.26rawlossless F64payloads verified including actual zero initial pressure. Node transport p95≤.398ms, projection fulltrials≤10.794ms; separate costs, not coupled plume/browser/GPU/FPS. No emitter/buoyancy/walls/outflow or actual display. Native adoption remains pending.

**Actual source-only renderer gap:** GPU/Viewer have no scalar-volume/3Dtexture frame. Existing256opaque particles and unsampled native depth renderbuffer cannot supply density integration or native-ray occlusion. Copied original SIgrid/revision/step, explicit density→extinction/colour, physical raydistance, depth access, finite sampling and complete-frame carry/clear/lifecycle must be frozen. Proposed constant-density alpha1−exp(−2) is a reference, not an observed pixel.

**Precreated delivery chain:** [CPU GAS-01 #1039](https://github.com/barocss/barocss/issues/1039) → [GPU GAS-02 #1040](https://github.com/barocss/barocss/issues/1040) → [Viewer GAS-03 #1041](https://github.com/barocss/barocss/issues/1041) → [actualhost GAS-04 #1042](https://github.com/barocss/barocss/issues/1042). All PLANNED after selected parent numerical GO/adoption and required actual public interfaces. The original64Jacobi k1failure does not qualify; the CG successor below advances only the smooth periodic pressure reference, not a coupled public gas model. Each card names consumer, ownerpaths,units,input/output/refusal/copies,numeric/realpixels/resources/cost, exact pre-code freeze and native→Integration gates. Producer owns solver/clock, GPU owns optical/depth implementation, Viewer owns preservation/facade, Physics example owns controls/full playback. Proposed emitter nearY.1 and p95/playback targets remain unmeasured. No code/available API or newownerassignment inferred.



**CG successor now executed:** [freeze](https://github.com/barocss/barocss/issues/829#issuecomment-6083364134), [bounded pressure GO](https://github.com/barocss/barocss/issues/829#issuecomment-6083537358). Exact2d92e071→d3c8885c, clean source6b144bce,12new example/report paths only. Prior transport/Jacobi code/result unchanged. The sameperiodic32³negative Laplacian uses CG64cap with compatiblemean-zero/gauge, recursive1e-12 and actualtrue1e-10residual. k1/k4/mixed3D/mixed+constant pass≥90%reduction and independent pressure/velocity/matrix/gauge bounds in2/1/15/15iterations; constantcomponent retained, purezero/constant0iterations originalbits. k1/k4 actualinput hashes match predecessor.

Canonical one-warm/3serialfullsolve trials each≤8.374ms (16.67ms target), not coupled gas/browser/GPU cost.48full losslessF64arrays independently decoded/SHA verified; repeats/copies/11controls pass. Actual roughLCG31 input refuses64cap with WORLD_LIMIT/originalretention. This is a smooth-periodic pressure reference GO, not arbitrary fields or wall/outflow/emitter/coupled gas. Nativeadoption pending; no oldfailure erased or threshold retuned.

#1039reference blocker advances to nativeGO/adoptionpending, with bounded coupled-model/producer definition stillrequired. #1040–#1042 await actualCPU/GPU/Viewer interfaces. Parent #829 remainsOPEN; next parentreference can freeze density/velocity coupling before code, while all realvolume/depth/pixel/resource/playback targets remainunrun.

### CHARACTER-00 — Developer capsule walk/step preview

Existing [#830 planning addendum](https://github.com/barocss/barocss/issues/830#issuecomment-6080493520).

**First scene:** Proposed capsule radius 0.15 m and half length 0.35 m; flat ground, one 0.10 m step and a separate 15° slope. Caller velocity request 1 m/s, 1/120 s, 240 steps. Freeze walkable-slope and collision/query assumptions.

**Comparison / gate:** First inspect and execute existing contact/query plus host-controlled movement. Compare rest, flat walk, accepted step and rejected slope; record grounded state, gap, displacement and maximum penetration (proposed ≤0.005 m). Check invalid input retention and actual labelled proxy/native-floor display. Add a controller only if existing composition fails.

**Boundary:** No ragdoll, retargeting, arbitrary capsule sweep, stair guarantee or dynamic pushing.

**Actual #830 raw experiment:** [freeze](https://github.com/barocss/barocss/issues/830#issuecomment-6083722973), [native result](https://github.com/barocss/barocss/issues/830#issuecomment-6083990501). Exactbc38df4c→e2965acb, clean source48cd4f65, newPhysics examples only. Original Physics build and actual ordinary source22src/0dist pass, no package/controller/API edit. r.15/half.35capsule is1m tall, dt1/120/240, mass1/public approximateinertia. Rest/flat pass (flatprogress2m,tilt0), stepcrosses1.98058m buttilts89.95deg(first5deg139), slope15advances1.92931m despite10deglimit(first.02advance3;tiltfirst15). Allfinite/unitq/overlaplowerbound gates pass; raw character composition NO-GO is intended controller gap, not priorphysicsfailure.

Independent capsule–OBB/plane/quaternion/knowncorner+rotation references; conservative overlap lowerbound clearly separated from exactMTD/preprojectioncontactdepth.13copy/refusal/query/kinematic/disposal controls; selfrayhitsactor0 withno normal/exclusion, overlapsIDs only. CapsuleCCD/inertiaoverride reject. Kinematicstaticonly rejects; with farsentinel one targetcrossesstaticfloor≥.15m lowerbound, so it cannot silently become a controller.20rawfullstate/query/F64SHA samples verify;2exact240runs/case. SerialNodep95≤.133ms, not controller/Viewer cost. Firstreferencefailures and proof fixes retained; no primaryinput/gate retune. Nativeadoption pending, #830OPEN.

**Prepared dependencies:** [query CHARACTER-01 #1062](https://github.com/barocss/barocss/issues/1062) → [controller CHARACTER-02 #1064](https://github.com/barocss/barocss/issues/1064) → [realViewerhost CHARACTER-03 #1065](https://github.com/barocss/barocss/issues/1065). All PLANNED after independently selected query/controller GO and actual public interface adoption. Exact copiedstaticOBB/sweepTOI+normal limits, uprightground/step/headroom/slope rules and realderivedcapsule+authoredfloor/clock/pose/pixels/resources/playback criteria are proposed, unmeasured. Current Viewer packet/pose reuse is source-only; no new GPU/Viewer package card justified. No capsule rendered/shape-sweep/controller API, no arbitraryterrain/dynamicpush/stair promise.

### VEHICLE-00 — Developer single sprung-mass suspension preview

[#831](https://github.com/barocss/barocss/issues/831), [pre-code freeze](https://github.com/barocss/barocss/issues/831#issuecomment-6084277839), [actual native CPU receipt](https://github.com/barocss/barocss/issues/831#issuecomment-6084420450). Native bounded GO, **Integration pending; parent OPEN**. Exact clean aggregate `7ba424b6cf2657a5c69db09acc716c71d104812a` → `48ee3efa96c70dae4d23689abda6effc6be5ea22`, measured source `a3f8cb311544cb44c9dad1c2b985cee3e7c416a1`. Only new Physics example paths; no package vehicle/GPU/Viewer API or Integration edits.

**Actually selected model:** one1kg dynamic sphere radius.05m, y=1+x, m1/k100N/m/c2Ns/m. x is displacement from STATIC loaded equilibrium, gravity0 in the reduced-coordinate equation. It is not an un-preloaded floating body or a two-mass tire model. Existing public force commands, recomputed at accepted interval start, implement Fy=-k(x-r)-c(v-r'). Host owns road/force/wall clock; Physics owns accepted rigid state/step. FREE starts x.02m/v0 with road0. ROAD starts0 with prescribed .02sin² pulse1..2s and exact road velocity; zero endpoints. No collider/contact/joint, no clipping/tuning.

| Actual continuous-reference case | dt(s),4s | Max all-step x error(m) | Error/.02m | Max v error(m/s) | Clean Node p95(ms),three serial trials |
| --- | --- | --- | --- | --- | --- |
| FREE |1/120,480|.0008307799423876144|4.15389971194%|.003275165292364153|.009375/.008125/.008334|
| FREE |1/240,960|.00041298244106346537|2.06491220532%|.0015787769859588194|.008834/.006709/.008500|
| ROAD |1/120,480|.00021482395749965275|1.07411978750%|.002754316520598994|.005584/.005125/.006208|
| ROAD |1/240,960|.00010460548453151844|.523027422658%|.001395797496944684|.004500/.004708/.004833|

All frozen5% position/.02m and velocity/.2m/s gates pass. Refinement ratios FREE.49710208442993614/ROAD.4869358415561613≤.65. Finite position/speed/force limits pass; maxforce2.0000000000000018N, zeroX/Z/spin/identityq. FREE final-energy errors normalized by initial.02J are1.1430325616192672e-5/6.507297049916373e-6. No per-tick energy or work certification inferred.

Independent continuous damped/harmonic solution imports no Physics math/integrator. Initial/undamped/zero/endpoint/ODE residual/derivative controls pass. Separate road sin² versus1−cos differs at most6.94e-18m. Two exact full repeats/case. Four losslessF64arrays2884rows/184576bytes plus28selected fullstate/body/command/SHA samples verify through a decoder with no Physics/fixture/oracle imports; max scalar discrete residual1.1094098729957924e-16.20actual copies/refusals/force-lifetime/disposal/host-profile/cap controls; invalid command list retains complete world/clock. Example-host profile/accessor/4s limits are not new public Physics promises. First complete dirty run preserved; no execution failure. Proof expanded before canonical clean source, no physical/gate retune.

Original Physics build and actual ordinary source22src/0dist pass under Node22, one normal declared workspace link/standard esbuild, no alias/plugin/condition. One warm/case+3serial runs after helpers finished; timed host getState/force/guards+publicstep/copiedoutput, oracle/metrics/hash excluded and setup separate.8.33ms/4.17ms Node budgets pass. No actual browser/Viewer/GPU/CAD/compiled-parity/packed consumer or playback run.

**Prepared actual host:** [VEHICLE-01 #1068](https://github.com/barocss/barocss/issues/1068), **PLANNED** after exact parent GO adoption plus frozen display/clock contract. Physics owns only new browser-safe host modules; reuse existing force commands and Viewer fixed packet/complete pose/view interfaces. Two physically scaled derived sphere/road packets, explicit generic picking/no native tire authority, original profile/copies, one metres→mm→scene conversion, fixed camera/complete bindings. Display accepted output y/road with correct interval-start force timestamp. Play/Pause/OneStep/Reset, four-second cap, truthful late Viewer failure unsynchronized state/reset; no unproved CPU+GPU rollback. Paired actual public numeric/F32/pose/pixels0/60/120/180/240/360/480 both cases, same-input repeats, copy/refusal/contextloss/disposal/resource0/console0. Proposed full-host p95≤8.33ms/playbackratio≥.90 in3warm4s trials remain **UNMEASURED**. Existing generic packet/pose source is a reuse candidate, not actual display evidence. Node-only crypto/report modules must not enter the browser. No new GPU/Viewer package card or suspension world is justified by the numeric result.

**Remaining parent discovery:** unsprung mass, unilateral tire/road contact, gravity/preload, wheel spin/slip/traction, steering/drivetrain/antiroll. Select and freeze distinct scenes/independent references before code; do not extrapolate this one-coordinate result. No calibrated vehicle or engineering certification. Sole Integration adopts exact7ba→48ee once plus actual affected build/short consumer; native source and final reports are not duplicate adoption deltas. No product push/PR/deploy/publish/release.

### ROBOT-00 — Developer driven-hinge natural stop/derived marker preview

[#832](https://github.com/barocss/barocss/issues/832), [pre-code freeze](https://github.com/barocss/barocss/issues/832#issuecomment-6084592473), [actual native receipt](https://github.com/barocss/barocss/issues/832#issuecomment-6084713417). Exact clean aggregate `84ee44ea9e045aff4199a4ff2ec047fbf8e48bc4` → `e85420276a3a039258a93441c2353e9d740cacf9`, measured source `f109d5e79c6f6d9e405a6b5758d61db8ad7f4960`. Only new Physics example paths; no package/API/CAD/GPU/Viewer/Integration edits. **Native complete, Integration pending; parent OPEN.**

**New question after accepted baseline:** [#823](https://github.com/barocss/barocss/issues/823#issuecomment-6077035916) covered120steps below the limit plus external overload; it did not measure natural stop/240step hold or every-step marker accuracy. No old baseline suite rerun or expanded guarantee. Two1kg spheres/.1m radius/Iapproximately.004kgm2 atorigin, zeroanchors/gravity/motion/identity, +Z hinge, anglelimits±.51, targetrelativeω.5rad/s, motorcap.0001Nms/step, dt1/120, request240steps/2s. Freeze PRIMARYreactioncap.0005Nms and separate DIAGNOSTICcap.0011Nms before either run; no other physical input or gate changes.

| Actual frozen case | Reactioncap(Nms) | Accepted/first refusal | Natural stop decision | Three serial accepted-step Node p95(ms) |
| --- | --- | --- | --- | --- |
| PRIMARY |.0005|126accepted;127NUMERIC_LIMIT|NO-GO for240stepstop/hold|.183500/.158917/.143875|
| DIAGNOSTIC |.0011|240accepted;no refusal|GO only for this one-hinge numerical profile|.142292/.146583/.127333|

PRIMARY retains126fullstate/clock, t1.05s, angle.50625rad, A/Bω−.25/+.25. RetainedSHA60a696c656cdb9a4083f5f1eee65d92b6acaaf9a908d7cd49db8f7ad36bd948b. No actualPRIMARY127stop or240hold. Failed candidate reaction is unavailable; approximately.001Nms was a source/independent estimate. DIAGNOSTIC reaches.51at127, actual signed B reaction−.0010000000000000002Nms and holds zeroω through240. That different profile does not replace PRIMARYfailure. Afterstop motor0 observed, no general exact0guarantee. Reaction is B projection correction, not calibrated torque/materialstrength/break law.

Independent impulse-at-interval-start phase/ramp versus actual bodyquaternion matrix and sin/cos endpoint: all accepted angleerror≤2.77556e-16rad, markererror≤4.85722573273506e-17m, speederror≤5.55112e-17, unitq≤1.11023e-16, centre/anchor/momentum0. Markerlocal[.2,0,0]m is a derived test/display point OUTSIDE.1m sphereproxy, not nativeCADendpoint/link/collisionauthority. Eachcase2exactfull repeats; every accepted fullstateSHA; two rawF64arrays368rows/58880bytes plus13selectedfullstates. Decoder imports noPhysics/fixture/oracle and verifies rawbytes/SHA/clock/marker/momentum/energy and selected body/quaternion/fullSHA.13actualcopy/admission/command/retention/disposal/reference controls pass. Decoderfirstfailure n/120 versus frozen n*(1/120) differed2.78e-17s at23; repaired arithmetic only, no scene/gate/hash retune. Firstdirty/report/failure preserved; canonicalclean repeats both outcomes.

OriginalPhysicsbuild and ordinarypublicsource22src/0dist pass underNode22, one normaldeclaredlink/standardesbuild/noalias/plugin/condition. Warm+3serial attempts afterhelpersdone. Timing includes hostcapgetState+publicstep/copiedoutput (moreinclusive than initialshorthand); construction/reference/geometry/hash excluded. PRIMARYfailedstep costs.133208/.110709/.107834ms separate from accepted p95.8.33msCPUbudgetpass, no actualbrowser/Viewer/GPU/CAD/compiledparity/playback orpublication.

**Prepared actual display:** [ROBOT-01 #1073](https://github.com/barocss/barocss/issues/1073), **PLANNED** after exact selectedDIAGNOSTICGO/adoption and pre-code source/packet/clock freeze, retaining PRIMARYrefusal. Physics owns only new browser-safe examples. Try existingViewerpacket/completepose/view APIs: two actual authored immutable CADSurfaces tessellated into derived generic display plus two explicit toolmarkermeshes, atmost4packets/4096vertices/24576indices. Exact actualtessellation/normal/winding/count/camera/IDs/marker size still requires freeze, composition UNRUN. OriginalCADbits/revision/sourceIDs unchanged; genericpicking/markers not native endpoint authority. One metres→mm→scene conversion, bothbodyposes and independentmarkers, loadonce/fixedcamera/fullbindings. Play/Pause/Step/Reset, modechangeonlyexplicitreset; PRIMARYpausedatretained126, DIAGNOSTICstopped127..240. Paired actualnumeric/F32/pose/pixels/checkpoints, copy/latefailure/unsyncreset/contextloss/cleanup/console0. Proposed fullhostp95≤8.33ms/playratio≥.90 in3warm2s DIAGNOSTICtrials remain UNMEASURED. No new publicrobot/GPU/Viewercapacity API justified by reference.

**Remaining parent:** multi-joint mechanism, generaloffsetarm/gravity, runtime target/positioncontrol, inverse dynamics, calibrated loads/hardware. Each needs a named consumer/profile/reference before code; centred onejointstop is not a general robot. SoleIntegration adopts exact84ee→e854 once/build/shortflow; measuredsource+aggregate not duplicate deltas. No productpush/PR/deploy/publish/release.

### CFD-00 — Educational viscous start-up reference; engineering gate remains open

[#833](https://github.com/barocss/barocss/issues/833) now has a [frozen reference](https://github.com/barocss/barocss/issues/833#issuecomment-6084875212), [momentum clarification](https://github.com/barocss/barocss/issues/833#issuecomment-6084888350), [explicit oracle correction](https://github.com/barocss/barocss/issues/833#issuecomment-6085000145), and [actual native receipt](https://github.com/barocss/barocss/issues/833#issuecomment-6085061255).

Exact clean aggregate: `84ee44ea9e045aff4199a4ff2ec047fbf8e48bc4` → `271b27aafd2ae1dc536c0cb7673ae988500f091e`. Clean measured source: `e54e49970f39e9839fd34f550497cd24e2ca791e`, branch `codex/physics-channel-833`. Only new Physics-owned example paths changed. No public CFD API or other package was changed. Native educational numerical GO is separate from **pending Integration and unassigned engineering scientific validation**. Parent #833 remains OPEN.

**First consumer and exact model:** a developer checks viscous start-up between parallel walls against a continuous solution. The model solves one-coordinate shear and repeats it into a 3D velocity array. It does not solve general 3D flow. Density is 1 kg/m³; dynamic viscosity is 0.01 Pa·s; kinematic viscosity is 0.01 m²/s. The pressure gradient magnitude is 0.02 Pa/m. Its constant body acceleration is 0.02 m/s². Domain lengths are 1 m × 1 m × 0.5 m. X/Z are periodic. The Y faces at 0/1 m are stationary with no slip. Initial velocity and gravity are zero. A 0.02 Pa pressure DROP is represented by forcing; an absolute pressure field is not solved or made periodic.

The [MIT stationary parallel-plate benchmark](https://ocw.mit.edu/courses/2-25-advanced-fluid-mechanics-fall-2013/1a114d602956fa0dd328155f9b45f93d_MIT2_25F13_Couet_and_Pois.pdf) provides the steady parabolic velocity and flux reference. [NETL MFiX FLD01](https://mfix.netl.doe.gov/doc/vvuq-manual/main/html/fluid/fld-01.html) documents cyclic pressure-gradient and no-slip verification conditions. Our educational parameters, transient derivation and implementation are separate. No imported solver or external measured validation data was used.

**Frozen discretization:** cell-centre scalar `u(y)`; explicit Euler uses the entire old profile and reflected ghost values. `nu*dt/h²=0.25`. The complete field has X-fast cell order and interleaved XYZ Float64 components. The transverse components are exactly +0. Each update returns copied original profile, full field, grid, coefficients and accepted clock.

| Grid | Stored cell count | dt (s) / steps | Max all-step velocity error (m/s) | Error / steady 0.25 m/s | Flux error / steady 1/12 m³/s | Three clean Node p95 trials (ms) |
| --- | --- | --- | --- | --- | --- | --- |
| 8×16×4 | 512 | 0.09765625 / 128 | 0.0009556677377176963 | 0.382267095087% | 0.653520565620% | 0.018708 / 0.018083 / 0.018250 |
| 16×32×8 | 4096 | 0.0244140625 / 512 | 0.00024152596307443382 | 0.096610385230% | 0.163416892908% | 0.117833 / 0.119334 / 0.118166 |
| 32×64×16 | 32768 | 0.006103515625 / 2048 | 0.00006070823587169677 | 0.024283294349% | 0.040856524161% | 0.728042 / 0.688750 / 0.720167 |

All grids end at 12.5 s. The finest velocity/flux errors pass the frozen 5% targets. Coupled space/time refinement ratios are 0.25273005830587164 and 0.2513528363531983, below 0.65. Every accepted field is finite and inside [0, 0.26] m/s. These are transient results; final peak velocity 0.174872940254 m/s is not labelled steady. No separate steady convergence or arbitrary boundary condition is qualified.

**Independent proof:** corrected continuous Fourier coefficients are `4G H²/(mu*pi³)` for velocity and `8W G H³/(mu*pi⁴)` for flux, with odd modes. The root authored this oracle separately from the worker's stencil/state modules. Checks include 128 versus 256 terms at each earliest accepted time, walls, symmetry, long time, PDE derivatives, a Simpson integral of the first sine coefficient, and the early centre acceleration. The original 8/16 coefficients were wrong. Independent review caught the error: the original time-zero branch hid a negative initial limit. The first report and wrong source are preserved as **unqualified oracle evidence**. The numeric stencil, inputs, grids, clock and quality gates did not change. All actual numerical field hashes are identical across the original, corrected and clean campaigns. This was a reference repair, not a solver parameter retune.

The independent OLD-field momentum audit compares actual momentum change with the pressure body force and both viscous wall forces. Peak residual is 8.248610128269718e-15 N, below 1e-10 N. Dense-field versus scalar momentum difference is at most 1.44398e-14 kg·m/s. No slip is at wall FACES; the first cell-centre value need not be zero. Independent steady quadratic controls expose the known cell-centre discretization bias `G*h²/(8*mu)`. They do not call the discrete field exact continuum flow.

Two exact full repeats per grid; all 2691 accepted field hashes verify from complete lossless scalar trajectories. Fifteen selected full 3D fields, profiles and continuous references at 0 / 1.5625 / 3.125 / 6.25 / 12.5 s verify bytes, ordering, metadata and flux. The decoder imports no stencil/channel/oracle. Fine final field SHA: `8f154987ece42118405501b5507c3119c22b18060c922e4434c93cb67c5231e9`. Twenty-one private copy, input/step/cap/metadata/disposal/reference controls pass. Their RangeError rules are not public PhysicsError promises.

**Mass and scientific limits:** constant density, X invariance and zero transverse velocity prescribe equal inflow/outflow and 0.5 kg volume mass. This special invariant cannot validate a general incompressibility, pressure or mass-advection solver. The general proposed 1% mass target is therefore still unqualified. Root owns the educational reference; a separate engineering scientific-validation owner remains unassigned. No industrial CFD, material calibration, turbulence, CAD mesh, pressure load or certification claim follows.

**Actual execution:** plain Node 22 ESM syntax/load and numerical run pass. There is no public library import, bundler or affected product build. No browser, Viewer/GPU, CAD operation, compiled package parity or publication run. One warm run then three serial trials per grid after helpers finished. Timing includes private update, full 3D replication/check and returned state copies. Construction, reference/cache, metrics and hashes are separate. Budgets `min(16.67 ms, dt*1000)` pass; the fine budget is 6.103515625 ms. Node cost is not actual frame/playback cost.

**Prepared conditional delivery:** [CPU CFD-01 #1077](https://github.com/barocss/barocss/issues/1077) → [actual 3D host CFD-02 #1079](https://github.com/barocss/barocss/issues/1079). Both are **PLANNED**. CPU requires exact parent GO adoption, named model/independent validation owner and an explicit educational applicability decision, then a frozen public contract. It must split grid/admission, scalar operator, field copies, clock, diagnostics and lifecycle. Strict units/counts/original Float64 data, shared public errors, source/compiled consumers and public CPU cost remain unmeasured. General engineering validation stays separate.

The host requires the adopted public producer and an actual frame contract. Source-only reuse is 64 arrows combined into one packet plus two wall quads, three of the existing four packet slots. Proposed arrow slice: X=0.45 m, Z=0.25 m and Y cell centres; length is velocity times an explicitly labelled 0.2 s display interval. Exact zero arrows are omitted; the initial field has walls only. Updated vertices require packet replacement and fixed camera restoration, so pose-only samples do not prove this flow. Original Float64 authority, one units conversion, generic derived picking, nonzero Float32 triangles, UI clock/batched steps/reset and genuine late-display failure must be frozen and observed. Paired numeric/upload/pixels, copy/refusal/context/disposal/resources and three warm 12.5 s playback/frame trials remain unrun. No new GPU/Viewer capacity API is justified before trying this path.

Sole Integration adopts exact `84ee44ea` → `271b27aa` once, then the private load/reference/byte flow. The measured source and aggregate are not separate adoption deltas. Keep source/dirty/native/adopted and public/released states distinct. No product push, PR, deploy, pack, publish or release.

### FEM-00 — Independent cantilever reference preparation

Existing [#834](https://github.com/barocss/barocss/issues/834) remains OPEN. Its [pre-code contract](https://github.com/barocss/barocss/issues/834#issuecomment-6085278481) and [arithmetic clarification](https://github.com/barocss/barocss/issues/834#issuecomment-6085336861) preceded actual reference execution. [Native receipt](https://github.com/barocss/barocss/issues/834#issuecomment-6085410107): exact `c33dbc88ae1e783902221ebd341fba237689a463` → `8b71dc1a364344c59dfb6ba28b560af1d2775752`, clean executed source `17851b39f6cc7bf72510be2cf050f4b8d7b9073a`. Only new `examples/physics-cantilever-reference/**`; no public solver or package edits. Local Integration adoption is pending.

**First consumer:** Educational developer verification of a small-deflection cantilever. The authored benchmark has X length 0.2 m, Y thickness 0.01 m, Z width 0.02 m, E = 1 MPa, recorded ν = 0.3, and downward tip Fy = −0.001 N. Material properties are benchmark inputs, not measured calibration. Gravity, dynamics, mass, contacts and thermal effects are absent.

**Actual reference model:** Euler–Bernoulli continuous beam data sampled in 3D storage. `v = Fy*x²*(3L−x)/(6EI)`, `theta = v'`, `Mz = Fy*(L−x)`, `sigmaXX = −Mz*y/I`, `ux = −y*theta`, `uz = 0`. Tensile stress is positive. Expected tip −0.0016 m, rotation −0.012 rad, maximum beam fibre 600 Pa, energy 8×10⁻⁷ J, clamp reaction +0.001 N/+0.0002 N·m were verified independently. Energy matches gradual-load work `Fy*v(L)/2`.

| Reference sampling grid | Vertices | Positive tetrahedra | Outward boundary triangles |
| --- | ---: | ---: | ---: |
| 8×1×2 | 54 | 96 | 104 |
| 16×2×4 | 255 | 768 | 416 |
| 32×4×8 | 1485 | 6144 | 1664 |

Every original reference row, paired internal face orientation, closed boundary edge, original clamp/tip index, volume 4×10⁻⁵ m³ and area 0.0124 m² passed. An independent decoder imports none of the producer/mesh/reference modules; it integrates curvature, section stress and energy and checks derivatives/reactions. All 23 profile/copy/refusal/repeat controls and 12 corrupt-data controls passed. Some corrupt inputs had recomputed hashes, so semantic errors were checked separately from byte integrity. The per-column tolerances passed; maximum absolute row difference 1.1369×10⁻¹³ occurred in stress Pa and is not a mixed-unit FEM error norm.

**Retained evidence:** 18 portable original little-endian F64/U32 files, 339792 bytes, exact schema/lengths/hashes and a relative-path manifest. Fine row SHA256 `2d907ec73b4c4dc72427edc3063c5778ac52c4615cad901377b1c2b422156652`. Initial dirty and clean canonical field/connectivity hashes match. The first run passed; read-only review found Git provenance depended on caller cwd and was captured after outputs. Source now pins the repository through `import.meta.url` and captures provenance before output. The clean Node 22.22.0 run from `/tmp` verified this correction. The third-derivative cancellation risk was corrected explicitly before any run, with physical values, h and gates unchanged. No failed solver run or physical retune is claimed.

**Verified stage:** REFERENCE PREPARATION READY; **FEM/public implementation NOT GO**. Six ESM syntax checks and actual reference execution passed. No affected product build, public source/dist import, browser, GPU, Viewer or solver performance ran. This is not a volumetric stiffness solve, full locally equilibrated 3D stress tensor or FEM refinement result. Poisson/shear deformation and clamp/end boundary layers are omitted. Proposed tip/length 0.008 and rotation 0.012 fit the small-deflection bounds but do not qualify scientific applicability. A rectangular Timoshenko estimate adds −3.12 μm (0.195%); that is an unvalidated sensitivity, not a 3D reference.

**Next parent discovery:** Current public Physics has rigid shapes/joints, visual sheet constraints and visual particles; no volumetric constitutive/stiffness/stress solve. A named model owner and separate scientific applicability validator must admit a private 3D small-strain experiment in #834. Freeze element/locking comparison, rigid-motion and constant-strain patch controls, full-face clamp, consistent end-face traction/nodal weights, solve residual and section norms outside the singular boundaries. A point force on a corner and a distributed traction are different contracts. Proposed FEM tip error ≤5% and force equilibrium residual ≤1% remain UNMEASURED. A cubic Hermite beam can produce the EB tip exactly on one element and cannot prove volumetric mesh convergence. No clamp/corner maximum-stress accuracy gate is admitted.

**Prepared delivery:** [CPU FEM-01 #1085](https://github.com/barocss/barocss/issues/1085) → [actual 3D Viewer FEM-02 #1086](https://github.com/barocss/barocss/issues/1086), both PLANNED. CPU requires an actual selected 3D numerical GO, validation/model ownership and exact parent adoption before a frozen public static-solve contract. Split admission, topology, material, operator, solve, load/BC, diagnostics and copies/lifecycle. Source-default/compiled/error identity, original F64/U32 data, stress location/units/Voigt ordering, residual/retention and cost must be measured; #1022 adoption is a separate compiled error-identity gate. Proposed finest static request budget ≤250 ms includes admission, assembly/operator, solve, reactions/stress and copies. No time-step/RAF or calibrated material claim.

The actual host requires that public producer adopted and an exact display freeze. Try existing generic Viewer packets: one shared-vertex deformed boundary (1485 vertices/4992 indices) plus a 4-vertex clamp indicator fits current static limits. It is not yet a rendered/accepted result; 3 vertices per boundary triangle would exceed the 4096 total vertex cap. Actual F64 authority, copied field, U32 mapping, derived normals, one metre conversion, F32 upload, pixels and stable camera must agree. True scale is default; any proposed 10× displacement magnification is visibly labelled and changes only derived display. Load/Solve/Reset represents static load cases, not dynamics or interpolated solver output. Proposed post-solve host CPU ≤16.67 ms, actual end-to-end latency, faults/unsynchronized state/context/resources remain unmeasured. No new GPU/Viewer API is justified before this existing path is tried.

**Boundary:** No nonlinear solid/fracture, generic CAD mesher, calibrated material, exact 3D EB stress or engineering certification. Scientific validation owner remains unassigned. #826 visual XPBD is a separate lane. Keep #834 open and preserve reference preparation, actual solver GO, Integration and publication as separate stages.

### GEOM-00 — Actual native rectangle and labelled proxy loss

Existing [#835](https://github.com/barocss/barocss/issues/835) remains OPEN. [Pre-code contract](https://github.com/barocss/barocss/issues/835#issuecomment-6085577817) → [native receipt](https://github.com/barocss/barocss/issues/835#issuecomment-6085732768): exact `d7665217c4a7ec5f9f85f7e96d239ba8594e4981` → `4571f46675d14ae58d18dfd4344f5bee024df875`, clean measured source `57afa62ccb6806a9c7a3a378f09c295b43e09946`. Only new `examples/physics-proxy-loss-reference/**`; no public collider/query or package edits. Exact merge and actual 3D host remain pending.

**First consumer:** Developer compares a real Source0 finite affine Surface with its labelled collision proxies. This authored benchmark is not external engineering demand. Original model `proxy_loss`, Surface `tilted_patch`, rectangle 2 m × 1 m tilted 30 degrees, millimetre poles, degree 1/weights 1, UV U[2,4]/V[−1,3], no trims. Source SHA256 `9308f27b68fac70441af29fe40c27f36096b85e04516d7745117cc60055cb1f4`; exact source text and opaque revision `proxyLossRev1` remain separate. Known-UV public point/D1 evaluation is not generic native closest-point authority.

**Actual existing providers:** Public CAD compile/point/D1/domain and Physics CAD-proxy admission/current-source check, primitive world/query/one-step response. Existing control-net box is a world-axis AABB. A separately authored oriented box uses existing public primitive orientation and half-extents [1,0.0001,0.5] m. It is a labelled slab, not a new native Surface collider. Public minimum half-extent 100 μm is retained. Independent two-sided finite-rectangle reference clamps tangent/depth projection; normal at a zero-distance point is ambiguous. No halfspace, arbitrary NURBS/trim/CCD semantics.

| Actual 8-case profile | Native false positives | False negatives | Interior/below clear movement | Near-clear movement |
| --- | ---: | ---: | ---: | ---: |
| Source-pinned control-net AABB | 3 | 0 | 0.2901923788646685 m | 0.5066554285405889 m |
| Authored oriented 100 μm half-thick box | 1 | 0 | 0 m | 0.00005000000000001482 m |

Interior/below native gap is +0.25 m. Face-contact starts at −0.025 m gap: AABB moves 0.5283493649053891 m and leaves +0.4325639720814413 m native gap; OBB moves 0.025100000000000008 m and leaves +100 μm. Near-clear starts at +50 μm native gap, yet OBB contacts and moves 50 μm to +100 μm. Finite edge/corner OBB post-response gaps are 55.3469/57.6089 μm; normal differences 0.002311/0.002361 reflect thickness. These are measured proxy losses, not exact native accuracy. Contact normal is first detection, point last detection and penetration maximum across projection passes; analytic post-gap uses the actual accepted position after timing.

**Actual proof and cost:** Original CAD/Physics builds and genuine ordinary public source consumer passed under Node 22.22.0; 170 own src/0 own dist, standard esbuild, two explicitly declared normal package links. The example is not added to the shared importer list; README states fresh link setup. No aliases/plugins/custom conditions/root/lock edits or compiled/browser/GPU/Viewer claim. Independent decoder imports no producer/CAD/Physics/reference modules. Four original F64 raw files/4144 bytes, lengths/schema/SHA, original public position/normal/native-D1 bit checks and portable manifest passed. Negative zero is retained in 12 tagged JSON numbers before raw encoding. Two complete exact repeats/profile and initial/canonical raw hashes match. AABB raw SHA `17ff42205fcfdce5df809fe6f9e905a81a5defd375e23b92b94dd0c19105ff8f`; OBB `540ccaecd38d56ebd12ee48a717a61f0450c51f31e453233f6912256bea31113`.

Sixteen source/config/query/copy/refusal/disposal controls pass. Stale exact text/revision refuses; Source1, unknown trims, selection, minimum extent and static mass refuse. Query input is synchronously unmodified, not an asynchronously retained DTO. Initial dirty and clean canonical runs passed; read-only pre-execution evidence gaps were repaired before any run without solver/parameter/gate retuning. Original poles/known-UV corners/D1 magnitude/normal and independent own-box query/response gates passed. Warm full eight-case campaign then three serial per-profile campaigns: per-case AABB p95 0.113791/0.113042/0.118334 ms, OBB 0.156375/0.246583/0.117083 ms. Includes two public world constructions, query/state copies, one response, disposal and instrumented retention assertion; reference/setup/hash outside. Proposed Node 8.33 ms gate passes, not browser/GPU/FPS or long-run dynamics.

**Decision:** Bounded labelled-comparison numerical reuse is admitted; exact zero-thickness native 1 μm collision is **NOT GO**. Existing oriented primitives reduce the large AABB loss without a new API. This authored benchmark does not establish a need for a geometric kernel or arbitrary closest/trim query. Preserve #822 NO-GO. No new speculative CPU/CAD/GPU/Viewer backend card is justified.

**Prepared actual host:** [GEOM-01 #1091](https://github.com/barocss/barocss/issues/1091), PLANNED after exact reference merge and actual source/display contract freeze. It uses original native mode independently and a clearly labelled derived plane/box/sphere comparison via current generic packets. Preserve original source/UV/bits/revision; generic boxes or sampled plane triangles do not acquire native identity. One metre conversion and fixed camera must agree with original F64, actual F32 upload and pixels. Case/mode/profile/Before/OneStep/Reset must perform genuine one-step state changes; no long-run or fabricated native response. Actual geometry/pole degeneracy limits, source/refusal/copies/context/resources and proposed full host CPU p95 ≤16.67 ms remain unmeasured. Selected near-clear/face/edge/corner scenes must visibly expose the measured loss.

Under [latest owner #674 merge-first policy](https://github.com/barocss/barocss/issues/674#issuecomment-6085589830), exact merged code plus retained native proof supplies downstream dependencies. Do not wait solely for pending Integration screen/Save/Open/recovery checks; track them explicitly as `merged; integration validation pending`. Actual author build/own flow and real model/interface gates remain mandatory. Never label merge fully validated or published. #835 remains open for its actual visual requirement and exact adoption, with exact CAD collision extension unqualified.

## Progression and maintenance

On each run, select a changed or ready requirement using current local Git and Issue evidence. If the next implementation is blocked, complete useful independent fixture/reference/specification work and precreate missing bounded delivery cards. Keep dependency IDs and conditions explicit; refresh provisional targets from actual failed/successful experiments before selecting a solver. Do not weaken a gate silently or claim a drafted threshold passed.

After a completion, update the parent, child stage and next step with exact native/merged receipts. Latest owner #674 separates code availability from later integrated screen/file/recovery validation; track pending checks explicitly and do not hold downstream code solely for those checks. Planner receives only new Issue numbers/titles; no reply gate. Avoid repeating unchanged updates or expanding a scientific lane without a concrete reference/consumer. Canvas2D #776 remains deferred by the 3D priority.

Model references: [XPBD](https://matthias-research.github.io/pages/publications/XPBD.pdf) for a compliant-constraint hypothesis; [Stam, Stable Fluids](https://www.dgp.toronto.edu/people/stam/reality/Research/pdf/ns.pdf) for a grid-advection/projection hypothesis. These sources do not validate the proposed local scenes, budgets or materials.


## SOFT-01 projection-order successor — executed, bounded NO-GO

[Pre-code contract](https://github.com/barocss/barocss/issues/826#issuecomment-6085909540); [native receipt](https://github.com/barocss/barocss/issues/826#issuecomment-6086063454). Exact additive native delta: `383f5761ad802f8c072a7f0602e4effa48812d8a` → `1c37c16082d12f984039a2f3fc5f4769b817ff34`. Clean measured source: `416f7088c73f6fdf2037e422762e7d1f8411960e`, branch `codex/physics-soft-order-826`. Only 51 new Physics-owned paths under `examples/physics-soft-order-reference` changed. The original soft-spike files, reports and four failed cases remain unchanged. No package, root, lockfile, CAD, GPU, Viewer or Integration edit.

### Consumer, fixed inputs and authority

The first consumer is the developer 3D soft-block compression reference. It is an authored visual experiment, not measured external demand or a calibrated material model.

- Geometry: 125 nodes, 384 positive tetrahedra, 604 edges; lower 25 nodes fixed. Total mass 0.2 kg, zero gravity, SI units, right-handed XYZ, Y up.
- Clock: dt 1/120 s, 480 host steps over four seconds. The upper plane moves from 0.4 to 0.32 m, holds, releases and returns to 0.4 m. Both cases use the original end-of-prediction inner-step sampling.
- Solver: 8 substeps × 8 iterations; edge compliance 1e−3 m/N, volume compliance 1e−10 m⁵/N and damping exp(−4 × innerDt). Lambdas reset each inner step.
- Only the constraint-family order changes. Edge order, tet order, pins, plane clamp, admission, state bounds, parameters and numerical gates do not change.
- Returned states are copied. Invalid dt/order and injected nonfinite, component-bound or inverted-tet candidates refuse and retain accepted positions, velocities, clock and counts. These research errors are not public PhysicsError promises.

### Executed numerical result

| Order | Peak relative volume error, limit 0.20 | Peak edge extension, limit 0.25 | First failed accepted step | Decision |
|---|---:|---:|---|---|
| Edges then volumes | 0.209118701181 | 0.317583141517 | Edge 103; volume 119 | NO-GO; exact original result |
| Volumes then edges | 0.133324692328 | 0.302261052247 | Edge 106 | Volume passes; edge fails; NO-GO |

Both complete all 480 steps. Positive volumes, finite/component bounds, exact fixed-node position and velocity, and zero upper-plane penetration pass. Maximum final rest displacement is at most 1.428e−11 m; final relative volume error is at most 4.002e−12. Each run processes 18,554,880 edges and 11,796,480 tets. Passing recovery does not override failed compression.

### Actual CPU cost

Node 22.22.0, clean source 416f7088, invoked from `/tmp`. Repository provenance comes from module location. Helpers stopped numerical work before one complete untimed warmup per order and three serial 480-step trials per order.

| Order | Three step p95 values, ms | Median of p95, ms | Min–max, ms |
|---|---|---:|---|
| Edges then volumes | 3.222000 / 3.086542 / 3.063583 | 3.086542 | 3.063583–3.222000 |
| Volumes then edges | 3.046584 / 3.032333 / 2.984833 | 3.032333 | 2.984833–3.046584 |

Every trial meets 8.33 ms. Timing includes candidate, accepted and returned copies, projection, contact and internal candidate validation. Construction, the pre-step diagnostic copy, independent metrics, snapshots, hashes and output writes are excluded. No separate phase, GPU time, browser FPS or public host cost was measured. The prior session is not this timing comparison's baseline.

### Independent controls and raw evidence

- The unchanged original 72 controls and 59 new refusals pass at clean source. Single-family results and lambdas match the original for eight iterations under both orders.
- Separate expanded-determinant finite differences and edge algebra give a joint projection error ≤6.176e−12 m. A synthetic order difference of 2.631335e−5 m proves that dispatch changes the order.
- Seven injected numeric faults per order retain complete accepted state. The next accepted step matches a fresh world exactly. All 481 baseline states, the five selected position/velocity hashes and projection counts match the immutable original.
- Warmup and all three trials repeat selected and final position/velocity hashes exactly. All 29 first-dirty and clean raw hashes also agree.
- The portable manifest contains 29 explicit little-endian files, 81,538 bytes: rest geometry/masses/tets/edges/pins, ten selected F64 position/velocity pairs at steps 0/120/240/360/480, and both final accepted states. The decoder imports no projector, world or fixture. It verifies all byte hashes, exact order/dt/final/snapshot sets, and independently rescans selected and final geometric metrics. Codec scalar controls preserve signed zero and explicit U16 byte order.
- Successor final position SHA: `3454102781b00f7e2a81a9614e60a8205c1e157173ceb940c9ed2541722b6229`. Velocity SHA: `26f55dc27fddafb29de68732ee7df80cec5ffb7cc85dac1b475ad1586e925405`.

The first full campaign had no numerical or harness failure. Read-only review repaired proof-storage gaps before that run. After it, only unexecuted refinement-failure persistence and final-set checks changed. The first decoder call on copied evidence failed ENOENT because the copied report name was `clean-campaign.json` and the decoder requires `report.json`. That failure remains saved. Renaming the unchanged report repaired portability, and the saved-evidence decoder passed. No solver, scene or gate changed. These plain ESM research modules require no affected product build.

### Delivery gates and next work

Neither order satisfies all base gates. Conditional dt 1/240 refinement and Chromium numerical repeat did not run. No public soft world, calibrated material, FEM/stress, actual Viewer display/playback, integration or publication GO follows. #826 stays OPEN; #1003–#1006 stay PLANNED.

The order question is answered: local volume error falls, but local stretch still fails. Another soft trial needs a new frozen question. Existing #830 upright static-box sweep and #829 coupled model discovery remain independent candidates. Actual Viewer #980 adoption makes cloth host #981 the product priority.

Sole Integration may adopt static 574cd→4519, dynamic 4519→383f and order 383f→1c37 once, or one aggregate if all remain unadopted; never both. Local Integration `bbfd8b6d6823f824a23a69d9285ec8e7197ae4e4` lacks 383f, 1c37 and Viewer 980/049a as ancestors. Shared render manifest and recordings WIP remain untouched. Under latest #674, an actual merge with native proof makes code available; unrun current UI, Save/Open and recovery checks remain **merged; integration validation pending**. That pending validation does not supply the missing soft-model GO. No product push, PR, pack, deployment, publication or release occurred.


## CHARACTER-00 sweep reference — numerical pass, cost NO-GO

[Pre-code contract](https://github.com/barocss/barocss/issues/830#issuecomment-6086223382), [tangent stop clarification](https://github.com/barocss/barocss/issues/830#issuecomment-6086237265), [oracle ambiguity policy](https://github.com/barocss/barocss/issues/830#issuecomment-6086300166), [native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6086588593). Exact delta: `e2965acb5af01383e0f9441f6f7c41f0449358d7` → `1817567e02432916295f3d517849a5947f3108d0`. Clean measured source: `540c9a06cdbf2e7a779b45a2d6a334ac72831212`, branch codex/physics-character-sweep-830. Only 31 new Physics-owned research paths; the original character files/results stay unchanged. No package, root, lockfile, CAD, GPU, Viewer or Integration edit.

### First consumer and geometric contract

The first consumer is an authored developer capsule-movement reference. The private query does not move a body. It supplies possible pre-movement hit information; no controller, step-up, grounding or 10° slope-rejection policy follows.

- Capsule: world-Y upright, radius 0.15 m, half centreline length 0.35 m, no rotation during translation.
- Copied scene: opaque revision and 0..32 static OBBs with stable unique IDs, SI centres/extents and near-unit XYZW orientation. Source quaternions remain byte-preserved; evaluation uses the same pure rotation as the independent Hamilton transform.
- Query: copied centre/displacement in metres, displacement norm ≤2 m, exact revision and explicit known exclusion ID or null. Strict own data fields; invalid/stale/cap/accessor requests refuse with accepted geometry retained.
- Result: clear or body ID, fraction 0..1, unit world normal and box/centreline witnesses. Fraction and normal are dimensionless; point/segment values are metres. These research field names are not a public ABI.
- Initial overlap refuses the whole query. Initial touching returns hit0 even for zero or separating motion; a future controller chooses its movement policy. No penetration depth or depenetration is invented.
- Candidate: 100-pass segment minimization plus separating-plane advancement, terminal gap 1e−14 m, cap 64 per box. Earliest fraction anchors the tie interval; lexicographic ID resolves hits within 1e−9 of that global minimum.
- Independent reference: Hamilton products, exact piecewise quadratic segment minimum,120-pass convex fraction minimum and80-pass earliest root. Minimum gaps between 1e−14 and 1e−13 m refuse as unresolved. A first hit never skips another nonexcluded box's initial overlap.

### Actual numerical and retention result

All 22 frozen  cases pass:13hits,7clear travels and2complete overlap refusals. Cases include wall/floor, flat parallel movement, initial touch/away, step top/three-axis corners, true grazing versus +1 µm clear, Z15° floor/Y30° wall, ID ties in both orders, physically earliest hit, exclusion and 32 grazing fixtures.

Maximum candidate versus independent fraction discrepancy is 3.764e−9; normal discrepancy 3.764e−8. Against the analytic tangent, fraction error 3.270458e−8 and normal error 3.270458e−7 satisfy the 1e−6 gates. Unique corner points match exactly. Witness gap≤8.022e−15 m, independently measured gap≤8.050e−15 m, normal-unit error≤1.111e−16. Maximum 23 advancement  iterations, below 64.

Independent scalar/reference controls pass. Eighteen actual refusals plus copied input/state/output, unchanged query, getters 0, original near-unit and signed-zero quaternion state, cap1 diagnostic, complete all-box overlap retention and three near-tie permutations pass. Error codes belong to the private helper, not public PhysicsError. Two full campaigns repeat all numeric bytes, IDs, errors and sidecar fields exactly.

### Actual canonical cost — failed first trial remains authoritative

Node 22.22.0, clean 540c9a06, invoked from /tmp. Repository provenance comes from module location. Helpers stopped all numerical work. One full campaign warmup precedes three serial trials of 100 queries per 20 accepted cases. Full snapshot.query validation, geometry and returned copies are timed; scene construction, independent reference, hashes and output writes are excluded.

| 32 identical grazing boxes | N | Whole-query p95, ms | Limit 2 ms |
|---|---:|---:|---|
| Trial1 |100|3.506584|FAIL|
| Trial2 |100|1.102958|pass|
| Trial3 |100|1.070167|pass|

Median 1.102958 ms, min–max 1.070167–3.506584 ms. Every other case/trial meets 2 ms. ALLthree must pass; this is **bounded NO-GO**. Later warm values cannot replace the failing trial. JIT, allocation and repeated geometry are unmeasured hypotheses, not established causes or separated cost phases. No GPU/FPS claim. The conditional actual Chromium flow did NOT start; its prepared driver is unexecuted source.

### Raw evidence and first failures

Two explicit little-endian F64 files total 7048 bytes. They preserve original geometry/query inputs and numeric output bits; IDs/revision/exclusion/errors have explicit JSON metadata. The decoder imports no candidate, snapshot or fixture and independently recomputes all 22 chosen outputs, global earliest/ties, memberships, witnesses, fractions/normals and SHA. Saved-evidence decode passes. First-dirty and clean raw hashes agree. These captured primary buffers contain zero negative-zero values; the separate original signed-zero snapshot control passes.

The first dirty campaign passed 22 cases but used 100 warmup campaigns, so that cost is not the frozen canonical result. Read-only review found a three-hit pairwise tie chain: reordered inputs could choose different IDs and a hit 1.6e−9 beyond the true earliest. Exact counterexample inputs/results remain saved. The repair anchors ties to global minimum, with a three-order regression control. Other repairs align near-unit evaluation with Hamilton rotation while preserving original q, require analytic-hit presence, compare complete ID/error/metadata repeats and restore the single warmup. No scene, cap, tolerance or acceptance target was retuned. Original primary F64 bytes stayed the same. Pre-code clarifications and a file-generation path failure are recorded. Final read-only review found no further material defect and confirms NO-GO.

### Delivery and next experiment

#830 stays OPEN. Public query #1062, controller #1064 and actual Viewer #1065 stay PLANNED. The original raw step tilt/slope-policy failure remains unchanged. Numeric-only success does not meet selected-query GO because one Node cost trial failed and the conditional Chromium gate is unrun. No public API, actual Viewer display or publication is admitted.

Next private question: can EXACT identical copied geometry reuse work while preserving every original ID, exclusion, original bits, all-box initial overlap and global-minimum ties under the same single-warmup/2 ms gates? It is unfrozen and unimplemented. Do not discard duplicate fixtures or claim a measured cause/fix. A new contract within existing #830 is required; #1062 already covers later public delivery.

Local Integration `7c8a1446139b02df52c56628da488056d8b3839f` lacks raw e296, new 1817 and Viewer 980/049a as ancestors. Shared render/recording WIP remains untouched. Sole Integration can adopt bc38→e296 and e296→1817 once, or an unadopted aggregate once; never both. Latest #674 permits downstream code after an exact actual merge retaining native proof and the necessary model/API GO. Current Integration UI/Save/Open/recovery remains separately tracked as **merged; integration validation pending** after such a merge. That pending validation does not supply missing query GO. No product push, PR, pack, deployment, publication or release.


## CHARACTER-00 exact geometry reuse — bounded native reference GO

[Pre-code contract](https://github.com/barocss/barocss/issues/830#issuecomment-6086709289); [actual native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6087042633). Exact additive native `1817567e02432916295f3d517849a5947f3108d0` → `024442d839eac343076aa336c5525b89d2934bbb`. Clean measured source `69de9359d220699287fa77d3fe832bca09eb40bb`, branch codex/physics-capsule-reuse-830. Only 26 new Physics-owned research paths. Baseline sweep and raw character files are byte-identical; the prior failing trial remains saved. No package, root, lockfile, CAD, GPU, Viewer or Integration edit.

### Consumer, authority and change

The first consumer remains the authored developer upright capsule query reference. The same 22 scenes, SI geometry, fixed radius/height, query limits, contact/initial tolerances, cap64, output fields and independent references remain frozen. No movement, step-up, slope rejection or source-ID deletion is introduced.

At construction, exactly identical ORIGINAL centre/half-extents/XYZW values share a group using explicit 80-byte little-endian binary64 /160-hex keys. Negative zero and different original near-unit quaternions remain distinct keys. Original boxes, order, IDs, revision and numeric bits remain stored and copied. Each eligible group calls the unchanged scalar sweep once, chooses an eligible original ID, visits all active groups before returning and anchors ties to the global minimum fraction. Excluding the representative does not exclude its other members. No previous-query cache or cross-pose shape equivalence is inferred.

Private diagnostics are copied source/group/member/key counts. A diagnostic callback counts actual scalar calls in controls; it is absent from all measured queries. Serialized key bytes are counts, not measured heap. Query output fields are unchanged.

### Actual numerical, copy and work-count proof

All 22 fixed cases pass in clean Node 22.22.0 and actual Chrome 155.0.8059.39: 13 hits, seven clear queries and two complete initial-overlap refusals. Original input/output bytes, IDs, errors and complete sidecar fields match the immutable baseline. Two full repeats per environment are exact. The independent Hamilton/piecewise/analytic geometry and the unchanged decoder pass.

Nineteen actual refusals plus source/state/output/diagnostic copies, query unchanged, getters0, original signed-zero/near-unit key distinction, representative exclusion, all-box overlap, global-minimum near-tie permutations, stale revision and dispose pass. Actual callback counts show:

| Authored control | Source boxes | Unique exact groups | Scalar calls |
|---|---:|---:|---:|
| Identical geometry |32|1|1|
| Distinct geometry |32|32|32|
| Excluded singleton |1|1|0|

These counts establish performed work. They do not establish which runtime phase caused the old cold-cost failure.

### Actual serial CPU and constructor observations

Clean69de sourceTreeDirtyfalse, Node invoked from `/tmp`; provenance comes from module location. Helpers stopped numerical work. One full warmup precedes three serial trials of 100 queries per each of 20 accepted named cases. Full query admission/group loop/scalar calculation/returned copies are timed; constructor, independent references, hashes and writes are excluded.

| Environment | Identical32 trial1 p95, ms | Trial2 | Trial3 | Median | Min–max, ms |
|---|---:|---:|---:|---:|---|
| Node 22.22.0 |0.205792|0.043709|0.034125|0.043709|0.034125–0.205792|
| Actual Chrome155 |0.100000009|0.199999988|0.100000009|0.100000009|0.100000009–0.199999988|

Every case/trial meets 2 ms. Node overall maximum is 0.263875 ms, STEP_GRAZE trial1. Chrome maximum is 0.200000003 ms. The observed minimum positive Chrome clock increment is 0.099999994 ms, measured after timing. Small browser values are quantized observations. Node/browser costs are separate; no GPU/FPS or cross-session speedup factor is claimed.

Construction is separately observed after query timing, one observation per fixture. Identical32 source/group1 takes 0.193875 ms; maximum across 22 constructors is 0.346459 ms. The retained serialized geometry count is 80 bytes/group. No constructor budget, heap, allocation/GC or phase attribution is claimed.

### Actual Chromium and portable raw data

The driver launches its own Chrome and ephemeral loopback server serving only the two Physics reference folders. All cases, repeats, refusals, per-case three-trial cost and exact Node/baseline raw/identity checks pass. Errors and warnings are zero. The inspected screenshot is explicitly a labelled numerical table, not a rendered Physics world or Viewer scene. Its own browser and server close in finally; process exits0. Existing user tabs are untouched. No GPU, world motion or playback acceptance.

Original input5552bytes SHA `198ab5023230c8ab84ffc65aa48ec3064a507489fce9641c10d4854a880806db`; output1496bytes SHA `63e359a7386ff9b1b83d2b79a9f97cf8786efe85c1134b6b527c7ea062c29b8f`. Total7048bytes in the same explicit LE format. The unchanged decoder imports no new candidate/snapshot/fixture and independently verifies all22responses, memberships, norms, fractions and SHA. Saved-evidence decode passes. Firstdirty, clean, browser and original baseline bytes agree. Captured primary buffers contain no negative-zero values; separate signed-zero source controls pass.

First controls/campaign had no failure. Read-only review repaired browser final-gate composition and clock reporting before browser execution, with no numerical behavior change. Final review found no remaining material defect. Plain ESM syntax/module loading and actual query flow were executed; no affected product package build or compiled public query is claimed.

### Admission limits and next public work

This is **bounded native geometric-reference GO** for the selected fixed inputs and checks. The timed32 case has exactly coincident world geometry. Different poses do not group. The distinct32 control proves32calls and copies, but its cost is UNMEASURED. No generic32distinct latency or ordinary asset-instance reuse across poses follows. Public #1062 must freeze the actual demonstrated capacity/cost envelope, or qualify a broader one before claiming it.

#830 stays OPEN for exact adoption and remaining controller/display discovery. #1062 stays PLANNED until actual reference adoption and public profile/API/modules/errors/source+compiled lease; #1064 and #1065 remain later. Physics #1022 typed compiled error identity remains a separate public-consumer gate. No actual Viewer/CAD collision authority or publication GO.

Local Integration `bf8114e4be163050e9d44f9eed1ae729fcb09478` lacks baseline1817, Viewer980/049a and Physics1022 as ancestors. Shared render manifest/recordings WIP is preserved. Sole Integration adopts bc38→e296 raw, e296→1817 sweep and1817→0244reuse once, or one aggregate if unadopted; never both. Latest#674 makes exact merged code with retained native proof available while current Integration UI/Save/Open/recovery remains **merged; integration validation pending**. Native GO is not integrated/fully validated/published status. No product push, PR, pack, deployment, publication or release.


## CHARACTER-00 distinct world translations — native profile GO

[Freeze6087277600](https://github.com/barocss/barocss/issues/830#issuecomment-6087277600) → [native6087433805](https://github.com/barocss/barocss/issues/830#issuecomment-6087433805). Exact `024442d839eac343076aa336c5525b89d2934bbb` → `800f77f1fe0b00c5b957753caf9212ec00e10e54`; clean source `a8c24355bed171f7784f941ac329fbfb6aba10f8`, branch codex/physics-capsule-distinct-830. Only new examples/physics-capsule-distinct-reference. Earlier reference/reuse/character files, including the original 3.506584 ms failing trial, are immutable. This new result supersedes the prior **unmeasured** status only for the nine named distinct-translation profiles.

### Consumer, inputs and outputs

First intended consumer remains the upright capsule's pre-movement geometric query. No body moves in this experiment. Radius 0.15 m, centreline half-length 0.35 m, world Y; original source/revision/cap64/termination tolerances remain. Step boxes have centre[0.5+i/1000,0.05,0], half[0.25,0.05,0.75], XYZW[0,0,0,1]. Query[-0.5,0.6,0]+[1.5,0,0]. Analytic grazing fraction(0.75+i/1000)/1.5, dimensionless normal[0,1,0], metre point[0.25+i/1000,0.1,0]. Deliberately crowded translations force distinct world geometry; no separate asset-instance or disjoint-terrain claim.

Nine cases: counts1/8/16/32; reverse32; exclude box00 and return box01; Y0.600001 clear; 32 walls with analytic first fraction0.4; and a last initial-overlap box. Independent Hamilton/piecewise reference checks every eligible box and selects global minimum then lex ID within1e-9. Seven hits, one clear, one full overlap refusal pass. Maximum independent fraction3.764e-9/normal3.764e-8; analytic fraction3.272e-8/normal3.272e-7; witness gaps <=8.05e-15 m. Original geometry1e-6 and unit1e-10 gates pass.

### Work, identity and cost proof

Actual hook controls outside timing show sourceCount=groupCount and calls1/8/16/32. Reverse/clear/wall call32; exclusion31; last-overlap32 then complete refusal. Original baseline output bytes, ID/order, error code/name/message/String, copied source/state/diagnostics, disposal and retained refused state pass. The hook is absent during measurements. Original reference controls and all19 reuse refusals pass.

Clean Node22 from /tmp, helper numerical work stopped. One untimed full warmup per eight accepted cases, then three serial100-query trials; all individual samples saved. Full query admission/group loop/scalar/output copies timed. Constructor/oracle/hash/IO outside timing. Every case/trial <=2 ms.

| Case/environment | Three trial p95 values, ms | Median | Min–max |
|---|---|---:|---|
|32 graze / Node|1.063584 / 1.130709 / 1.043792|1.063584|1.043792–1.130709|
|32 graze / Chrome155|1.500000 / 0.700000003 / 0.800000012|0.800000012|0.700000003–1.500000|
|32 reverse / Chrome155|1.599999994 / 0.799999997 / 0.799999997|0.799999997|0.799999997–1.599999994|

Node maximum1.130709 ms; Chrome maximum1.599999994 ms. Observed positive Chrome clock increment0.099999994 ms. These are quantized CPU query observations, not arbitrary geometry latency, GPU time or FPS. Separate post-query constructor32graze0.116041 ms, maximum all9constructors0.280667 ms, one observation each.32groups retain2560 serialized key bytes, not a heap estimate or constructor budget.

### Actual browser, raw data and first repair

Actual Chrome155 numerical table has nine passing rows, known exclusion box01 and full last-overlap refusal. Browser original input/output bytes and complete ID/error observation equal Node; full repeats exact; console errors/warnings0. Own server/browser close with exit0, user tabs untouched. No rendered Physics world, actual Viewer or playback.

Input17,864bytes SHA256 `914aa11c70bb7e9c6e17d15ae7b31da5a4625070015ea8cc6402f60873ba7274`; output760bytes SHA256 `9e339978c6a513ad1d05c0480ab8137fb57c78bcdf9bd953f74b04761e88f1b2`. Total18,624 explicit little-endian bytes. Decoder imports only original reference/codec, independently checks exact9names/counts/frozen geometry/query, every result/refusal and analytic field, full consumption/SHA/repeat. Saved-path replay passes. Actual browser bytes match these independently checked bytes.

First dirty and first clean/browser runs passed numeric and cost checks. Static review found that controls proved only error code, despite the intended exact error gate. Evidence/first and evidence/pre-error-proof preserve them. A separate proof change adds error name/message/String parity; final clean sourcea8c24355 Node/browser reruns pass. No scene, scalar algorithm, original module, output, tolerance, cap or budget changes; all saved raw data matches. Final static review verifies the repair. One native Issue transcription error in constructor cost was corrected explicitly against the unchanged report; no run changed.

Final evidence/node, evidence/browser and evidence/receipt.json retain replay/report/raw/screenshot. Plain ESM query flow was executed; no changed product package build or public API availability is claimed.

### Next public delivery and exact availability

[#1062 prepared contract boundaries](https://github.com/barocss/barocss/issues/1062#issuecomment-6087444569) remain PLANNED. Select actual public version/profile/API/modules/errors before code: copied own scene/query records, original XYZW bits and IDs, opaque revision/known exclusion, no-hit or stableID/fraction/dimensionless normal/metre point, touch0, complete initial-overlap/cap/numeric refusal, global-minimum tie, stale/disposed/source/output copies. Private hook/group-key diagnostics are not public ABI. Separate admission, geometry, sweep, state and typed errors. Require affected Physics build plus actual ordinary source/compiled public consumer, original export/type maps and #1022 error identity adoption.

Capacity up to32 sources is a proposed public envelope; measured named-profile cost does not prove every arbitrary rotated32 input takes2 ms. Current distinct translations resolve one concrete unknown without automatically selecting a public unique-geometry limit. Controller1064 and actual host1065 require actual adopted public fields/model GO. Exact adopted Viewer980 makes actual cloth981 the product-host priority.

Observed Integrationd547b44a lacks reuse0244/distinct800f/Viewer980/Physics1022. #830 remains OPEN. Adopt additive1817→0244→800f once, or an aggregate only if those deltas are absent, never both. Latest674 makes actual merged code with retained native proof available immediately; screen/Save/Open/recovery is separately **merged; integration validation pending**. No new Issue or Planner message, product push, PR, pack, deploy, publication or release.


## CHARACTER-01 contract prepared before code

See [Physics Upright Capsule Query](Physics-Upright-Capsule-Query) for the complete selected contract under existing [#1062](https://github.com/barocss/barocss/issues/1062). This resolves the earlier unfrozen API/fields/module/error planning work; implementation remains PLANNED behind exact reference800f and error1022/37ab adoption. No package source, manifest, old reference or shared Integration file changed during this planning step.

| Boundary | Selected first delivery |
|---|---|
| Consumer | Upright capsule pre-movement geometric query; no body movement |
| Root API | createUprightCapsuleQuery; sweep/getSnapshot/dispose; no new export subpath |
| Units/profile | Fixed0.15 m radius/0.35 m half-length; world Y; version1/upright-capsule-box-v1; copied0..32static boxes |
| Input authority | Original own fields/Float64/XYZW/IDs/revision, known exclusion, dense ordinary tuples; no normalization or inferred CAD identity |
| Output | Null or sourceID, own fraction, dimensionless box-to-capsule normal, metre box/segment witnesses, selected scalar iteration count |
| Refusal | Canonical PhysicsError, explicit invalid/stale/initial-overlap/cap/numeric/disposed mapping; whole-query failure, no successful prefix |
| State | Immutable copied scene, fresh returned arrays, independent objects, no hit cache/replacement method; dispose idempotent |
| Modules | Separate types/profile/admission/geometry/sweep/snapshot plus small facade; package root/error/README and new Physics example only |
| Native validation |31fixed source/compiled public cases:20hit/8clear/3refusal; exact mapped numeric/identity/error sidecars and raw decoder; real copy/refusal/dispose flow |
| Cost/browser |28accepted public profiles, one warmup plus3serial100queries/case, p95<=2ms; overhead currently unmeasured; actual numeric table/source+compiled audits/console0/cleanup |

The detailed page distinguishes ordinary getters from reflective proxy traps, opaque revision from global freshness, touch0 from movement policy, selected scalar iteration count from total work, and genuine public guard evidence from internal small-cap/fault controls. Those are explicit contracts, not claims that the proposed wrapper has run.

After exact adoption, implement and run the native source/compiled flow in the isolated Physics lane. If a public gate fails, preserve the first data and fix the demonstrated cause; do not retune profile or copy the independent oracle into the candidate. Controller1064 and actual Viewer1065 depend on adopted public fields and their own model/display GO. Latest674 deferred Integration UI/file/recovery alone is not a code gate. Actual merged Viewer980prioritizes981clothhost. Existing Issues cover this work; no duplicate card or routine Planner message.


## CHARACTER-01 dependencies available; isolated native work in progress

Exact canonical error1022merge2f3fca83 and full reference830merge8a751f55 are verified locally with unchanged17/117native blobs. Stage **merged; integration validation pending** preserves native build/numeric/browser proof separately from unrun Root checks. Existing [#1062](https://github.com/barocss/barocss/issues/1062#issuecomment-6090890555) starts its reviewed public contract on isolated codex/physics-capsule-query-1062 at8a751f55. This replaces the earlier two-code wait; no pending UI or CLOSED gate is imposed.

New actual compiled invalid-factory proof showed the nested runtime error constructor duplicate, despite #1022's preserved prior native entry contract. [Pre-edit addendum6091979050](https://github.com/barocss/barocss/issues/1062#issuecomment-6091979050) adds one tiny Physics-owned root error bridge, using literal './types.js', and leaves build/manifest/dependencies/public entry maps unchanged. The full public31numeric/28cost/source+compiled/error/copy/real browser gates still have to complete. Root shared render WIP and recordings are untouched. No public/controller/Viewer success or publication follows from this in-progress status.


## CHARACTER-01 public query native proof ready

[Native1062receipt6092219861](https://github.com/barocss/barocss/issues/1062#issuecomment-6092219861) replaces the prior in-progress stage:8a751f55→dd8ff339, measured4c1f7412,82owned paths. Complete selected root API/DTO/error/ordinary-record/immutable copy/lifecycle plus modular kernel port, without manifest/build/root/provider changes. Source and compiled constructor identity fixes include one pre-frozen internal root bridge; first failures remain evidence.

Node22source206/0dist and fullcompiled0/173, plus actual Chrome155 in each corresponding graph, pass31fixed numeric cases (20hit/8clear/3overlap),34actual caller refusals, private-original25,672LEbytes, per-graph root error identity/copies/getters0/compound precedence/dispose/fresh repeat, and independent decoder. Actual browser numeric tables/Node data/console0/owned cleanup qualify. All28named accepted profiles pass one-warmup3x100query p95<=2ms; public overhead is now measured for these cases. No universal32geometry latency, exactCAD, controller, Viewer or GPU promise. Genuine public numeric/cap64failure remains unobserved and explicitly separated from source/private internal guards.

See [the detailed contract](Physics-Upright-Capsule-Query#executed-native-public-acceptance) for original hashes, first compiled identity/source test/build failure repairs and the later optional-tool cleanup proof. Measured package src is unchanged after4c1. Exact sole Integration adoption of8a→dd8is still pending at observed1713840d; #1062 remains OPEN. Actual adopted query fields unblock existing1064's own frozen movement/ground/step discovery, then1065actual scene. The present contract is query-only: initial touch0 evenaway/parallel is intentional and must be handled explicitly by the later controller model. No duplicate delivery card or routine Planner message.


## Query code available; next movement model requires proof

[1062actualclosure6092454328](https://github.com/barocss/barocss/issues/1062#issuecomment-6092454328): exact49372f48adopts8a→dd8once,82native blobs preserved. Code is actually available and IssueCLOSED, with retained native31/34/28/source+compiled/browser proof. Current merged-head validation is separately pending in674; closure is not a current integrated/full product/publication claim.

Existing1064can consume actual query fields, but movement/ground/slope/step policy needs its own parent830pre-code model and independent behavioral/numeric proof. No public controller begins on query GO alone. No new Issue is needed;1064/1065already describe delivery/actual host. Viewer980stillabsent at49372f48. Shared render/kiosk WIP unchanged.


## Next first movement model — draft, no GO

The [private first movement model](Physics-Character-Movement-Model) details the next existing parent830question before public1064code: reuse all four original rest/flat/step/slope scenes, plus blocked headroom/0.15mstep/wallslide/spawnoverlap. Actual adopted query49372f48 is available; motion policy is still **UNMEASURED**. All7accepted scenes must complete240steps and independent geometry/copy/repeat/CPU gates; passing a subset cannot authorize publiccontrollerGO.

The candidate uses explicit gameplay skin/snap/normal-based walkability and a bounded up-forward-down preview. Previewforward distance is inspected only; committed horizontal travel remains within requested velocity×dt. Temporary assist is explicit, bounded and stops only on actual current-pose walkable support. Invalid or expired assist refuses the whole candidate and retains state. No hidden rigid actor, authored-plane projection, untested teleport or rigid-force accuracy is implied. Exact profile/fixtures/policy/refusal/state/hash/metric/helper ownership require a pre-code parent freeze before any example implementation. No package/public controller change or new Issue/Planner message occurred in this planning step.

## Current CHARACTER movement discovery — first model NO-GO

[Parent830 clean native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6092917982) supersedes the prior draft status: exact dc6f5006 → 0d8c5804, clean measured923828e3, only29 new private reference paths. Actual source query29/0dist, two-run/raw repeat,12 refusal controls and independent1687state/2364hit-witness/819000byte replay qualify. Six movement scenes pass and expected spawn overlap refuses. WALL_SLIDEfirstfails frame180 X0.29903810567665556m >0.298001m, so the complete model is **NO-GO**. Preserve original inputs/targets/first dirty failure; costUNMEASURED, conditionalbrowserNOTRUN, actualViewerNOTRUN. Query1062is actually adopted; public1064remainsPLANNED because movementmodelGOis unmet, not because integrated UI follow-ups are pending.

[Detailed movement plan](Physics-Character-Movement-Model#next-question--bounded-lookahead-planned-and-unmeasured) prepares the next bounded existing830 question: same-ray lookahead with inspection-only distance, committed original-request prefix, normal-basedskin and full unchanged8scene gates. Distinct pre-code freeze and additive owned path are required before code. No duplicate Issue/Planner routine message. Latest observed Integration b92dae929e687db4cbbdb620e680fe5ca16d8b98 retains querydd8 but lacks movement0d8/Viewer049a; preserve shared render/kiosk WIP. Existing1065actualhost follows controllerGO/adoption;981clothhost remains prioritized when its Viewer980code is actually available. No full Root/publication claim.

## Current CHARACTER successor model GO; public delivery planning next

[830native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6093024441):0d8c5804→a102d9ee, clean8d72af1f,33newprivatepaths. All original8scenes/12refusals/two-run/fullraw pass in actualNode22andChrome155; wall2mmskin nowmaintained withoutaddingrequestedtravel. Firstreactive-onlymodelNO-GO remainsimmutable. Independent1687state/2489hit-witness/852432LEbyte replay and Node↔Chrome exactparity pass. All21combinedp95s perruntime≤8.33ms (Nodeworst.116375ms, Chrome.100000009ms/quantizedclock). Actualnumericaltable/console0/ownedcleanup qualify; not3DViewer/GPU/publiccontrollerGO.

[Detailedselectedmodel](Physics-Character-Movement-Model#successor-executed--named-scene-native-model-go) and [public1064draft](Physics-Upright-Capsule-Controller) record exactstart/ownership/config/command/snapshot/errorprecedence/build/source+compiled/raw/cost/browsergates and1065actualhostboundary. Existing830/1064/1065alreadycover discovery/public/host; no duplicateIssue. Native0d8/a102andViewer049astillabsent atobservedIntegration716e8442, querydd8available. SoleIntegrationadopts rangesonce; currentUI/file/recoverydebt is separatemerged; integrationvalidationpendingunder674. Next productivework is exact1064publiccontractfreeze and requiredcodeadoption, thenimplementation;1065actualcapsule/pose/pixels/playbacklater. No rootWIPedit/routinePlannermessage/productpublication.

## CHARACTER-02 contract frozen; implementation start condition explicit

[Public1064freeze6093141372](https://github.com/barocss/barocss/issues/1064#issuecomment-6093141372) resolves the [publiccontrollercontract](Physics-Upright-Capsule-Controller): fixed factory/config/step/copied14-fieldstate, six typeexports, disposed→malformed→fixedtime→stale→stepcap precedence, existingcanonicalerrorcodes and strictcopy/getter/lifecycle rules. All original8selectedmodel gates stay unchanged. Same productioncore drives facade and direct internalquery/commit recording proof; projection rawparity ties bothflows, while standalonequery replay stays reference evidence. Observer OFF for publiccost; no debug ABI/state setter/manifest/build/provider/root change.

Stage **contractfrozen; PLANNED until actualselectedmodelcodeadoption**. LatestcheckedIntegration716e8442 stilllacks0d8/a102/Viewer049a, querydd8available. Native modelGO is retained, firstmodelNO-GO immutable. Record actual adoptedparent/isolatedbranch before code; pendingintegratedscreen/file/recoveryunder674 is not an extra startgate. Public1064native/source+fullcompiled/type/build/raw/cost/actualbrowsertables remain UNEXECUTED. Actual1065 honestcapsule/Viewerposes/pixels/clock/lifecycle/playback remains downstream. No repeatedmodelcampaign, duplicateIssue, routinePlannermessage or productpublication.

## Public controller native GO; actual Viewer host prepared — 2026-10-10

[Public1064 native receipt6093307603](https://github.com/barocss/barocss/issues/1064#issuecomment-6093307603): exact716e8442→92c1f77f, cleanf255b373;162 owned paths, original affected build plus source/emitted types pass. ALL8 unchanged scenes/39 public controls/12 original core controls/1,687states/2,489 independent hitwitnesses qualify in actual Node22 and Chrome155, source39/0dist/fullcompiled0src/18dist. Complete two-run/Node↔Chrome/input/trace/public-state raw parity and canonical error/copy/rollback gates pass. All21 public step p95s per graph≤8.33ms; worst Node.034458/.037334ms, Chrome.100000009ms with≈.1ms clock granularity. Actual numerical tables/console0/cleanup pass; not3DViewer pixels. First verifier failure and old model wall NO-GO retained.

[Detailed public controller status](Physics-Upright-Capsule-Controller): native implemented/verified, **exact Integration adoption pending; Issue1064OPEN**. The [start addendum6093183806](https://github.com/barocss/barocss/issues/1064#issuecomment-6093183806) removed the earlier private-example code-adoption wait; the genuine query runtime dependency was already adopted. Source/default and compiled maps/build rules remain unchanged. No public release claim. Current integrated screen/file/recovery under674 is separate follow-up after actual adoption.

Next existing [1065 preparation6093332192](https://github.com/barocss/barocss/issues/1065#issuecomment-6093332192) is detailed in [Physics-Character-Viewer-Host](Physics-Character-Viewer-Host). Actual Viewer source permits only4 display objects and exact unique target/packet coverage. Plan one derived honest capsule plus one aggregate sampled-authored-CAD terrain packet per box, preserving source/face ledgers; max4packets. Capsule topology/provenance/bindings/metre→mm→scene/clock/pause/reset/late-displayfailure/contextloss and actual numeric+pixel/cost/resource gates are specified as UNMEASURED targets. Freeze first screen masks/thresholds before code after public adoption. Do not implement19 separate face objects or infer a new capacity API. Viewer980/cloth981 retain their prior readiness rule and host priority when adopted. No duplicate/new Issue, routine Planner notification or product publication.

## Independent periodic gas coupling executed; two follow-ups planned — 2026-10-10

[829native receipt](https://github.com/barocss/barocss/issues/829#issuecomment-6093725107): exact6cb37048→62ac8c80, clean measurede2d82e53,491NEWowned example paths/0ownpackage inputs. Same32³/1m/1/60/240 profile; old-scalar authoredforce→retainedCG64projection→conservative projected-new-velocity flux. REST/TRANSLATION/SHEAR240pass; THREE_D_FORCE accepts200 then actual201 CG64WORLD_LIMIT, retains all200th fields. Full coupling subgate **NO-GO**; costsUNMEASURED, conditionalbrowserNOTRUN. Original pressure/reference GO/Jacobi failures unchanged.

All924 accepted-state bit signatures/two-run/full report/first-clean fields repeat;14controls,228lossless arrays/59,768,832rawLEbytes,19acceptedkeyframes,16independentforce and15projectedvelocityflux checks pass. Failedinput independent spectral residual1.19e−13 shows reference feasibility, not replaced candidate or established full failure cause. Saved4s continuous-wave checks expose TRANSLATION relativeRMSerror.500212/amplitude.501015; SHEARerror.058998/amplitude.941122. Conservation/discreteagreement is not continuous accuracy. Detailed [Physics-Periodic-Gas-Coupling](Physics-Periodic-Gas-Coupling) records fields/units/order/ownership/actualproof/limits.

Duplicate search found existing829/1039–1042 delivery chain but no focused diagnostic/accuracy cards. New [#1155 GAS-DIAG-01](https://github.com/barocss/barocss/issues/1155) and [#1156 GAS-TRANSPORT-01](https://github.com/barocss/barocss/issues/1156) are **PLANNED**, after actual62ac evidence/code adoption, retained selected reference subgate GO and their exact pre-code method/proof freeze. One diagnoses unchanged201cap/residual/spectrum; one qualifies positiveconservative lowerdiffusion transport using unchanged4s baseline. Proposed5%RMS/.95amplitude/16.67ms targets remain UNMEASURED. No childimplementation beforestarts; no fullgas/publicAPI/actualvolume/CFD inference. Existing1039→1040→1041→1042 staysPLANNED. Planner received only1155/1156numbers/titles; no responsewait. Public1064 and actual1065 remain a separate native/adoption/host sequence.

## Actual cloth host native GO; public controller scope closed — 2026-10-10

[#981 native real3D receipt6094230974](https://github.com/barocss/barocss/issues/981#issuecomment-6094230974): exactec20329c→20626afe, clean measured a8a4a61f,3293NEWowned example/evidence paths. Adopted978/979/980actualpubliccode consumed. No package/kernel/Root/GPU/Viewer/oldexample edit. [Physics-Cloth-Viewer-Host](Physics-Cloth-Viewer-Host) details actualsamecanvas17×17/512triangle sheet, originalqualifiedCADreference, non-depthprojectedsphere guide, honesttwo-world submission/reset recovery and callerclock.

Node/source9/0dist/fullcompiled0src/9dist all241states/independentraw/repeats qualify; actualChrome source216/0dist/fullcompiled0src/176dist, all241CPU/frame position+velocity bitsmatch. Peak structural extension5.1743%/exactpins/envelopevertexloss≈1.11e−16m/sampletriangleloss1.3841mm meetunchangedtargets. Actual0/60/240buffer/pixel/screens, bothfaces/shareddepth/fullfrustum/native source+material/copy/refusal/real lateallocation/reset-empty/retry/contextloss+restoredreset/lifecycle/console/resource0 allpass; all16RGBAcases source↔compiled exact. Firstclipping/verifier/lifecyclewarnings/staleasyncstatusscreens preserved, finalhealthyUI inspected. Sphereguideisprojected/noGLdepth/nativeidentity; sampledtriangleproofisnotcontinuousfabriccontact.

One warm+3actual240step/2splays pergraph: ALLpairedworldsolverp95≤8.33ms, worst2.5ms both; minimumsim/wall source.988826/compiled.989462≥.90; viewersubmitp95 separately5.5/6.2ms, noGPUcompletion/FPSattribution. Fullsamples/480actualtwinsteps pertrial/RAFdebt/readbackproof/savedreplays recorded. Ownedtestbrowser/serverclosed; native delivery remains **adoptionpending;981OPEN**, notRoot/editor/releaseacceptance.

Existing1064now scoped CLOSED after exactec Rootadoption/currentaffectedbuild+retainedauthornativeGO. Unrun currentRoot runtime/numeric/cost/browser/screen/file/recovery remains separately **merged; integrationvalidationpending** under674. Existing1065actualcapsulehost is the next ready productconsumer, with exactnewhostfreeze required; private830adoption/Viewer049a are not extra waits for its existing4-objectpublicViewer path. Gas829native62acNO-GO and1155/1156plans remaindistinct; no plannedchildcode beforelisteddependencies. No productpublication.

## CHARACTER-03 actual capsule host — native GO, adoption pending

[Author receipt6094492409](https://github.com/barocss/barocss/issues/1065#issuecomment-6094492409): exactactual b097ba52→**c9083c717d15643e2f2a989146cb54b50c4de465**, cleanmeasured **b65b6c750ec90d5c4aa8f4df35664f9890c20712**, supplemental rawreadback **a07a6692dc0ca1a0933fd67305ddcaa04ea651f9**. Sixcommits/955NEWpaths onlyexamples/physics-character-viewer/**. App/controller/clock/frame/geometry/camera/source unchanged throughfinal; supplementalTESTcapture/driver/decoder and finalsavedproof/docs only. Public1064exactec adoption is consumed. Stage **nativecomplete; exact Integration adoptionpending;1065OPEN**. Current Root/editor Save/Open/recovery and publication are separate.

Actual7accepted240-step scenes plusoriginaloverlappingstartterrain-onlyrefusal. Honest386vertex/768triangle/1m capsule, thirteen actualauthoredCADfiles/sixfaces perbox, compiler/tessellator/perfaceledger retained beforederivedaggregate. Maximum458vertices/804triangles/2412indices. Fullbinding/acceptedmetres→mm once/.001mapping/fixedcamera and actualcallerclock. Genericpacket/picking isderived, notnativefaceauthority or exactCADcollision.

Original4librarybuilds0. Node22source202/0dist/fullcompiled0src/165dist; Chrome155source260/0dist/fullcompiled0src/183dist/no fallback. ALL1687CPUstates/reference1064/rawLE/tworepeats/NodeChrome/sourcecompiledexact. Geometrytopology/CCW/normals/corners/sourcecoefficients/bounds pass; capsuleF32error1.33785849e-5mm<=.00005mm, terraincornererror0. Actual35frame/pose/F32U16readback checkpoints and all241statefrusta peracceptedscene/graph; independentPython LE reconstructionqualifiesfrozenidentityposes.106savedRGBAfiles pergraph sourcecompiledbyteexact; preservedpacketcolour/excludedgroupcontrols/minactorwitness1925>=16, progressingpixelschange. Actualfullcapsule/ceiling/stepcrossing/blocked15deg/wallslide/restored0screens inspected.

NineactualUI/copy/canonicalgetter0/refusal/bindingpixels/lateallocation/Resetfailure+retry/resetresource/contextloss+restore+explicitreset/cap gates pass. CPUcommitsbeforeViewer; failure exposes earlierdisplay/newCPU/reset-required. PartialResetdisplayuncertain/readinessfalse/CPUretained, noatomicity. Samecanvas retained; allsevenresources+bytes0/ordinaryrestoredGL0/console0/ownedtestcleanup. Losterrorseparate. ExistingVieweracceptsearliertime; hostacceptsnoexternalposeframes, staleCPUcommandrefusesSTALE_SNAPSHOT.

One warm+3actual2splays for EACH7scene/EACHgraph=42measuredtrials. Fullcallercommand/queries/copies/pose/Viewer/actualprogressUI included; readback/hash/screens/IOOFF, transparentcountersON. Sourceworstp95**6.299999997ms**,compiled**4.5ms**<=8.33; minimumsim/wall**.9897070467/.9900499975**>=.90. Fullsamples/RAF/debt/steps retained; noGPUcompletion/FPS claim. Bothsavedstdlibrereplayers executedPASS.

Firstverifier omitted.001; firstactualHEADROOM0 clipped12/24ceilingvertices/occludeduppercapsule. [Pre-editrepair6094358829](https://github.com/barocss/barocss/issues/1065#issuecomment-6094358829) fixedallscenecamera eye[4.2,.9,6]/target[0,.55,0]/sameotherfields. First2dde wholeattempt invalidated afterrootchangedmandatoryUI/timingduringrun; preservedsuccessreportsareNOTexactcleanacceptance. Finalb65rerancompletegateswithoutedits. No targetlowering/modelrepair/packagechange.

[Serialhandoff6746094502916](https://github.com/barocss/barocss/issues/674#issuecomment-6094502916). SoleIntegrationadoptsaggregateonce,thenlatercurrentchecksremain **merged; integrationvalidationpending** under674. Existing826independentcompressionworkbudgetquestionpreparednext; dependent plannedproductcardsstaygated. No productpush/PR/deploy/pack/publish/release.



## SOFT-01 next independent question — work budget, planned

[8266094502750](https://github.com/barocss/barocss/issues/826#issuecomment-6094502750) prepares unchangedvolume-first8x8 vs16iterations atfixed8substeps, withalloriginal.20volume/.25edge/positive/pins/contact/recovery gates, same-sessionfullstep8.33mscost, rawreference/copy/refusal/saveddecoder andconditional5mmrefinement/actualChromium. Prior1c37NO-GOimmutable. [Detailedplan](Physics-Soft-Compression-Work-Budget). No solverimplementation/GOmeasuredyet or dependentpublic1003–1006start.

## CHARACTER discovery scoped CLOSED — exactactualmerge

[8306094528695](https://github.com/barocss/barocss/issues/830#issuecomment-6094528695): exactdc6→a102fivecommit/62paths adoptedoncecff9ee87, allnativechildblobs independentlyverified. OriginalNO-GO/selectedsame-rayGOretained. ScopeCLOSED; currentRootreferenceflow remainsunrun/merged; integrationvalidationpending674. Public1064available/scopedclosed;1065actual3Dnativec908hasitsownpendingadoption. No arbitraryterrain/dynamics/fullRootvalidation/publication. Next826plan remainsUNMEASURED beforeprecisepre-codefreeze.


## Reusable rigid-engine target — owner steering 2026-10-10

The owner named Box3D and required a clear engine goal. [Physics-3D-Engine-Target](Physics-3D-Engine-Target) distinguishes current bounded profiles from reusable rigid-world milestones. New [PHYS-ENGINE-00 #1179](https://github.com/barocss/barocss/issues/1179) freezes the first configurable drop/stack/joint/fast-body consumer, unit/state/refusal contracts, proposed UNMEASURED quality/cost gates and exact compatibility matrix. No new campaign or solver/API change has run. Next core gaps need measured failure and narrow child Issues; no duplicate implementation claim over existing #820/#821/#823/#824/#864/#939. Existing extension receipts remain intact; proposed #826 8x16 experiment stays planned until core prioritization. Pending host #981/#1065 exact adoption may continue.


## ENGINE-00 actual admission stage; selected next discovery

[Actual1179 result](https://github.com/barocss/barocss/issues/1179#issuecomment-6094677172):9616f178 -> deebb4e5/clean e6e9acb9/12new example-only paths; source39/0dist, compiled0src/2dist, all nine exact inputs agree. Four admitted short API flows and five real INVALID_CONFIG profile/feature refusals. Original affected CAD/Physics builds pass after recorded fresh-checkout dependency-link failure; genuine compiled type dependency lease is documented, runtime source target preserved. No10s/refinement/CPUcost/Viewerquality claim. First reusable combination gate thereforeNO-GO; selected [#1185](https://github.com/barocss/barocss/issues/1185) private eight-box persistent discovery PLANNED until exact parent-reference adoption and candidate/hash/math freeze. Existing820/821 original caps/receipts preserved; no public cap update or solver implementation.1179OPEN/adoptionpending, Planner only1185number/title.


## Cloth/capsule exact host adoption; next core preparation

981scopedCLOSED afterba443963/20626afe/3293native modes+blobs;1065scopedCLOSED afterdeff1d1b/c9083c71/955native modes+blobs. Native own allgates retained; current integrated validationpending674/currentFlowExecutedfalse. No new build/runtime proof from Git audit.1179nativeadoptionpending,1185planned; [independent contact reference preparation](Physics-Rigid-Contact-Reference) states geometry/copy/import/precision boundaries with unmeasured algebraic controls, not a candidate implementation or new modelGO.


## Current rigid-core result — 2026-10-10

The engine target stays a reusable, renderer-neutral 3D rigid-body library. Current public fixed profiles have not met that target. Parent1179 admission reference was actually adopted at **38cab806709d99568ec2b64e70b39ffbe1900ff6** with retained native proof. Local Integration later advanced to405997eb; inherited render/kiosk changes are preserved. The actual parent merge makes code available. Current integrated screens/file/recovery remain **merged; integration validation pending**, tracked in674.

[1185 native evidence](https://github.com/barocss/barocss/issues/1185#issuecomment-6094863704) now answers the first contact question: private admission cap4->9 alone is **model NO-GO**. Exact base38cab -> native4fdb3f1c, measured source9c4192e7, five commits/38NEW example-only paths. Original Physics build passes. Source, unchanged repeat and compiled-dependency runs agree on raw fields and first failure. The private world stays source in both modes; this is not a compiled public candidate export.

| Original frozen scene | First failing accepted step/time | Independent maximum pair penetration | Frozen ceiling |
| --- | --- | --- | --- |
| ALIGNED | 6 /0.05s | 2.110962872mm | 2mm |
| OFFSET | 6 /0.05s | 2.240780274mm | 2mm |
| YAW | 6 /0.05s | 2.246556736mm | 2mm |

All9trials retain7snapshots each. Independent Decimal80/120 geometry resolves all63raw-decoded states;65analytic controls pass and432reported contacts pass finite/ID/unitnormal/nonnegativeimpulse checks. No below-floor escape or footprint loss at the first failure. Contact force accuracy remains unqualified. Ten-second stability, settling, refinement, CPUcost and Chrome/Viewer gates are UNRUN because base-quality failure stops them. This is a measured failure, not a precision refusal or public solver extension.

Native1185 reference/evidence was adopted at **d2ad0f050c302e1d8082aedc48474064b625353b**. Exact38native modes/blobs and second parent4fdb3f1c verified. [Scoped1185closure6094953517](https://github.com/barocss/barocss/issues/1185#issuecomment-6094953517) preserves the numericalNO-GO; full goal1179 and family660 stayOPEN. [Next1188](https://github.com/barocss/barocss/issues/1188), [solver-phase plan](Physics-Rigid-Contact-Diagnostic), is PLANNED: unchanged six-step phase/pair traces must retain exact original final raw fields before any causal conclusion. The cause is not proven yet. Exact1185adoption and [pre-code trace/source freeze6094968071](https://github.com/barocss/barocss/issues/1188#issuecomment-6094968071) are now satisfied for private1188implementation; no public/GPU/Viewer implementation before a separately qualified physical model and interface.


## Actual phase diagnostic and next physical model

[1188 native phase proof](https://github.com/barocss/barocss/issues/1188#issuecomment-6095072079): exactd2ad -> **a43b0a4a84de2fc8b74009a6fd56ae10b39ac18b**,3commits/50NEWowned examplepaths. Producer866f7edf/analyzer80689a7d; actual CAD/Physics build/private strict types and root campaigns pass. All63accepted snapshots match1185raw bytes; all1,134copied phase frames match source/repeat/compiled-dependency graphs. Source uses20originalsrc/0dist; compiled dependencies0src/20dist. The private instrumented world remains source. Independent all36pairs/frame, raw/temporal/endpoint/continuity/Decimal80/120 checks and65+13analytic controls pass. Native diagnosticvalidity is distinct from physical modelGO, which remainsfalse.

At step6/pass7 eachscene detects b0/b1 with4manifold points and removes its own overlap. Floor correction then reopens b0/b1; b1/b2 correction increases that existing residual to the original first failure:

| Scene | Before own b0/b1 correction | After own correction | After b0/floor correction | After b1/b2 / final |
| --- | --- | --- | --- | --- |
| ALIGNED | 2.202602784mm | 0mm | 1.101301392mm | 2.110962872mm |
| OFFSET | 2.336689209mm | 0mm | 1.168344604mm | 2.240780274mm |
| YAW | 2.342667207mm | 2.593e-14mm, within touching band | 1.171333603mm | 2.246556736mm |

Later pair correction reopening a solved contact is a direct bounded causal observation. Only the36recorded detector decisions in this finalpass have missedDetect0/fallback0; this is not complete detection/manifold validation. Eachscene/pass has8neighbor reopen events and6existing-residual increase events. Eight outer passes reduce overlap but end above2mm. General convergence, velocity/force/material quality and10sstability remain unqualified. No solver change/cost/refinement/browser/publicAPI was implemented by1188.

1188native evidence awaits exact sole Integration adoption, remainsOPEN; current integrated validation then stays **merged; integration validation pending** under674. Next [1191 global position relaxation](https://github.com/barocss/barocss/issues/1191), [detailed plan](Physics-Rigid-Position-Relaxation), is PLANNED: one32fixed-sweep additional position stage after unchanged response, no velocity/orientation mutation, same caller3scenes/materials/8responsepasses and original10s/refinement/cost/Chrome gates. The32sweep budget is proposed, UNMEASURED. Exact1188adoption/retainedproof and pre-code module/hash/error/cost freeze required before code. A physical modelGO is still required before any publicCPU/GPU/Viewer delivery; fullgoal1179/family660remainOPEN.


## Exact phase adoption and next private stage

[Scoped1188closure6095156051](https://github.com/barocss/barocss/issues/1188#issuecomment-6095156051): actual merge **8df9b338c9f18e1bb295ef8bf80e5fa7dfcb787a**, firstparent8edacc93/secondnativea43b0a4a; all50owned modes/blobs and current ancestry verified. Original build/phase/raw/reference proof6095072079 retained. Diagnosticvalid=true, physicalModelGO=false. **Merged; integration validation pending** underOPEN674; current integrated reference/source+compiled/screen/file/recovery not run. No public solver/cap/engineGO or publication.

Existing1191private position stage starts from exact8df9 in isolatedcodex/physics-rigid-position-reference-1191. [Freeze6095156451](https://github.com/barocss/barocss/issues/1191#issuecomment-6095156451) records exact orchestration3ac5de63 and module484abee2 hashes,32fixed sorted-pair sweeps after unchanged response, box-only admission/refusal/copy/stat semantics and original quality/refinement/cost/Chrome gates. Onlynewexamples/physics-rigid-position-reference paths; original21helper hashes unchanged. Private model result is UNMEASURED, notGO; full1179/family660stayOPEN.


## Actual position-stage result and next diagnostic

[1191 native NO-GO6095243303](https://github.com/barocss/barocss/issues/1191#issuecomment-6095243303): exact8df9b338 -> clean **768042e2**,2commits/37NEWownedexamplepaths. Measured26a4966a/frozenworld3ac5de63/module484abee2; actual CAD/Physicsbuilds/private strict types0. ONErootcampaign0:9source/repeat/compiled-helpercases and6,087acceptedstates match raw13LEFloat64/signbits/publicmetadata/projectionstats/independentgeometry/firstfailure. Source39src/0dist; compiled0src/21dist, privateworld/module sourceboth. Original65geometry and6two-boxanalyticcontrols plus actualcopy/refusal/disposal/two-boxownflowsPASS.

| Scene | First failed acceptedstep / time | Largest observed pair depth throughfailure | Decision |
| --- | --- | --- | --- |
| ALIGNED | 913 /7.608333333s | 1.711412096mm | finitefloorfootprintNO-GO |
| OFFSET | 495 /4.125s | .710090310mm | finitefloorfootprintNO-GO |
| YAW | 618 /5.15s | 1.064816062mm | finitefloorfootprintNO-GO |

Positioncorrection meets the observed2mmceiling but does notqualify stable10sstacks. Noexact8sbaseline/last2ssettling/refinement/cost/Chrome/Viewer executed; no tuning. Allraw/fullreports/hashes/graphs/logs/controls/manifest retained atnativeevidence/native-26a4966a. 1191isOPEN/nativecomplete; exactsoleadoptionpending, then **merged; integration validation pending** under674. No publicsolver/cap/API/modelGO or publication.

[Next1197 responsevelocitydiagnostic](https://github.com/barocss/barocss/issues/1197), [detailedplan](Physics-Rigid-Velocity-Diagnostic), isPLANNED from savedOFFSETsteps14/15/16: b3angularspeed.017613/.187241/.002257rad/s with Zsignreversal, b3/b4tangentimpulsenorm.002011/.034402/.000703Ns. Independentacceptedstate maximum pairdepth<=.366mm; producerencounteredcontactdepth~1mm has a differentmeaning. These are descriptive pre8sevents, notsettledfailures or proof ofwarmstartdefect/escapeorigin. Trace onlyunchangedcopied warmstart/pointresponse/positionphases, all36pairs/8passes at3selectedsteps and exactoriginal496acceptedOFFSETsnapshot/rawparity; no solverchange. Exact1191adoption/retainedproof and precisehook/hash/count/refusal/precisionfreeze requiredbeforecode. PublicCPU/GPU/Viewer remainconditional on futurephysicalmodelGO/interfaceadoption. Full1179/family660OPEN. Planner sent only1197number/title.


## Current delivery: position reference adopted, velocity diagnostic running

Physics independently verified [#1191 adoption and scoped closure](https://github.com/barocss/barocss/issues/1191#issuecomment-6095298473) at **63aeed09c67ffdbc481756bd727d687007993c2a**. Its second parent is native768042e2; all37owned file modes/blobs and current ancestry match. The original build, own numerical flow, raw parity and three finite-floor failures remain recorded. The private model is **NO-GO**. No public solver, cap or API was added. Current integrated checks remain **merged; integration validation pending** in#674.

The next existing issue[#1197](https://github.com/barocss/barocss/issues/1197) is now running from actual63aeed code. [Pre-code freeze6095298824](https://github.com/barocss/barocss/issues/1197#issuecomment-6095298824) fixes source hashes733a197c/2f7258d1/484abee2, OFFSET steps14–16, copied cache/phase fields and exact3489frames pergraph. Onlynewownedexamples/physics-rigid-velocity-diagnostic paths are used. Original CAD/Physics builds and strict private types pass. Producer and independent offline analysis are separate; no phase result is claimed yet. Pending integrated screens/files do not stop this work.


## Response phase result and next cache model

[#1197 native proof6095511146](https://github.com/barocss/barocss/issues/1197#issuecomment-6095511146) is adopted at **4f6a8ce1cf51b1cd671b4fb8274db4fca7f827e4**. All33native modes/blobs and current ancestry match. The scoped diagnostic is closed. Original build/private types and one rootproducer pass;1,488accepted states and10,467copied phaseframes retain original raw fields and floor failure495 across source/repeat/compiled helpers. Independent raw/order/continuity/endpoint/position-only/Decimal80–120precision pass,12phase controls pass. Initial validator assumed a nonexistent summary.scene; firstINVALID is retained and onlytheactualgraph-schema reader wasfixed. No producer/model/threshold rerun. PhysicalModelGO remainsfalse; current integrated validation pending674.

At OFFSET step15/pass0,b2/b3 has2manifold points against4cachedpoints. Warmstart changes b3angularspeed **.017612644 ->1.261174263rad/s**; originalpointresponse reduces it to~.114964862. Later b3/b4 andotherpasseslead to original accepted.187241262. Allposition-only stages preservevelocity/angular/orientation; nofallback inonly864traceddecisions. Thislocates a coarse update stage; it doesnotprove a cache bug, correctforces or origin ofeventualescape.

Next existing[#1204 complete-patch cache model](https://github.com/barocss/barocss/issues/1204), [detailed plan](Physics-Rigid-Cache-Reference), is running in a separate managed Physics checkoutfromactual1191source63aeed. Its [pre-code freeze6095539010](https://github.com/barocss/barocss/issues/1204#issuecomment-6095539010) sealsworld53d7a3ce/cachemodule3e17801c/unchangedprojection484abee2. Onechange: newcurrentstepentries reuse previousimpulses only whenfullnonempty point-IDsets match. Existingcurrentstepentries,8responsepasses/8pointiterations/32projection/materials/geometry/errorsstayoriginal. Same3callerinputs andfulloriginal quality/refinement/cost/Chrome gates; resultUNMEASURED. No integratedscreen/filewait orpublicsolver/cap/API/physicalGO. Full1179/family660OPEN. Plannerreceivedonly1204number/title.


## Current result: cache model fails; held-row residuals measured

[#1204 native proof6095663431](https://github.com/barocss/barocss/issues/1204#issuecomment-6095663431) is adopted at **584d742dce9f0d1a173a5960740367ea62fe1bdb**. Physics verified all37current bases/final modes/blobs and ancestry. Scoped1204isclosed with physicalNO-GO retained. Actualoriginalbuild/strict-types/9casecampaign pass as executions;5,730acceptedstates/raw/privatecounters/reference/firstfailure parity agrees across source/repeat/compiledhelpers. ALIGNED leaves finitefloor at799/6.658333333s, OFFSET504/4.2s, YAW604/5.033333333s. All observed pairdepths remain<=2mm, but fullstabilityfails before8s. No settling/refinement/cost/Chrome/Viewer or retune. Currentintegratedchecks remain **merged; integration validation pending** under674.

[#1209 independent residual proof6095951061](https://github.com/barocss/barocss/issues/1209#issuecomment-6095951061) isnativecomplete: exact4f6a8ce1 -> **9e7384de**,2commits/10NEWownedpaths. Measured36723a7b; purePythonarchiveconsumer0/51analyticcontrolsPASS. Existing1197data/raw/phase input isrevalidated; no worldrerun/productbuild. All3archivegraphresults agreeatDecimal80/120<=1e-25. Step15,two selectedpairs/8passes give16visits,52localrows and44matchedfreshrows.2,938closing-held-frameobservations are repeatedrowstates, notuniquereopeningevents.

For b2/b3pointb2:1:1:0, response-endu=+9.255459713e-6m/s. Holdthatrow: neighborb3/b4warmstart makesu=-.3645946871; neighborresponse endsu=-.05222741137. Correspondingtranslated-arm terms are~1e-19, so velocitychange is observedbeforefreshrowgeometry. Localcomplementaritymaximum1.356918815e-5m/s means no exactlocalsolve/forcecertificate. Separately b3/b4point1pass5→6 hasvelocityTerm=-.09192187761 andgeometryTerm=+.07518889276m/s, total=-.01673298485, identityerror4e-121. Bothtermsare measurable underrecorded-IDcorrespondence; equalIDdoesnotcertify aphysicalfeature. Original1197only, no guarded1204causaltransfer. FullphysicalmodelGO remainsfalse.1209exactadoption/scopedclosurepending; laterintegratedchecks stay674.

Next existing[#1219 fixedglobalcontactisland](https://github.com/barocss/barocss/issues/1219), [detailedplan](Physics-Rigid-Global-Contact-Reference), isready. SourceAPI alreadyadopted1204at584d; validated1209nativeproof requiresno runtimeAPI. Ownedisolatedbranchcodex/physics-rigid-global-contact-reference-1219 startsat584d. Source/class drafting proceeds now; exacthash/error/stat freeze remainsbeforetrackedimplementation/trials. No integratedUIorPlannerreply wait. Proposed64fixedglobalpoint sweeps withgeometry heldduringvelocitysolve, followedby8originalposition-onlysweeps+unchanged32projection; originalcallers/materials/fullgates retained. This is UNMEASURED. No publicsolver/cap/API or newforce/engineGO. Full1179/family660OPEN. Plannerreceivedonly1219number/title.


## Global contact model: native NO-GO; next manifold discovery

[#1219 native proof6096160981](https://github.com/barocss/barocss/issues/1219#issuecomment-6096160981): exact base584d742d → **a37f0c173ff44387b27bde19b43d81053619ec6a**, three commits/38 NEW owned example paths. Measured580395fc. Original CAD/Physics build0, strict private types0, one nine-case source/repeat/genuinecompiled-helper consumer0. All72 accepted snapshots/raw signbits/public metadata/all three private counter arrays/independent Decimal geometry/first failures agree. Source39src/0dist versus compiled0src/20dist; private four modules stay source. Actual original two-box/copy/profile/restitution/dt-command-NUMERIC retention/disposal controls pass. Prior65+6 analytical controls retained, not rerun.

All original scenes refuse the first detected contact without a face manifold: ALIGNED attempted5/accepted4, OFFSET16/15, YAW3/2, exact NUMERIC_LIMIT / `private global contact island requires face manifolds`. Maximum accepted pair depth0.112629543/0.117035955/0.095726133mm. Accepted transaction remains exact. **Physical model NO-GO**: these short states do not prove the full horizon. No refinement/cost/Chrome/Viewer/retune. Full archive28files/27 checked hashes. Sole Integration handoff6096161190; exact adoption pending, later integrated checks remain674. Full1179/family660 OPEN.

Next [#1226](https://github.com/barocss/barocss/issues/1226), [first refused manifold discovery](Physics-Rigid-Manifold-Refusal): inspect the original pair and null branch from the validated immutable archive, reconstructed command-free working geometry, original helpers and independent Decimal SAT. No world stepping or candidate rerun. Actual code dependencies already adopted; the archive is caller-supplied input, so this bounded read-only discovery can start while1219 adoption is pending. Public contact-model/API/cap work requires a separate measured design GO. Preserve1219 immutable branch and all failed models. Planner receives only1226 number/title. No integrated screen or Planner response wait.


## Exact global-model adoption and next inspector

1219 is scoped CLOSED after actual merge **83bbaba7e74d2bb0615e87583164116a6abc0312**; first parent673ac26f, second nativea37f0c17. Physics verified all38 absent current-base entries, exact native/merge/current modes/blobs and ancestry. [Closure6096203982](https://github.com/barocss/barocss/issues/1219#issuecomment-6096203982). Native6096160981 and all three early non-face refusals remain physicalNO-GO. **Merged; integration validation pending** under674; full1179/family660 OPEN.

1226 original APIs and now the input archive are actually adopted. Independent archive inspector implementation proceeds in codex/physics-rigid-manifold-refusal-1226, isolated physics-engine-1179 checkout, exactbase673ac26f. Archive validation, command-free working-pose reconstruction and copied read-only clipping observer are split. Actual original CAD/Physics build0 and private observertypes0; archive geometry analysis NOT yet executed. Source freeze and independent Decimal inspector are required before actual canonical consumer. Preserve all prior models, no world rerun or public solver/cap/interface GO.


## First manifold refusal proof and geometry follow-up

[#1226 native proof6096283170](https://github.com/barocss/barocss/issues/1226#issuecomment-6096283170): exact673ac26f → **e35c9d76cf0e77df867c8ce205abdd358c97b520**, three commits/38 NEW owned paths; measuredcadfee1a. Original CAD/Physics build0, private types0,11Python analytical controlsPASS,10Nodecontrols pergraphPASS, one nine-case archiveconsumer0. Original1219's27files/72raw accepted states are revalidated. Source7src/0dist versus genuine compiled0src/7dist; raw reconstructed working poses/actual helper points-null/observer/reference results agree. All66non-null encounters resolve; max deptherror1.581624946e-16m, alignmenterror1.764348519e-16.

| Scene/attempt | Pair | Actual null branch | Final polygon | Candidate separation | Independent minimum |
| --- | --- | --- | --- | --- | --- |
| ALIGNED/5 | b4/b5 | no-clipped-candidate |8vertices|10.623611–12.479365µm|A.edge2×B.edge0|
| OFFSET/16 | b6/b7 | no-clipped-candidate |6vertices|137.928483–249.194877µm|A.edge2×B.edge0|
| YAW/3 | b6/b7 | no-clipped-candidate |6vertices|1.087566590–1.087566591µm|B.face1|

Each chooses A.axis1+ reference/B.axis1− incident; all candidate separations exceed unchanged1e-6m. Independent overlap0.0210876863/0.1122105732/0.00021488645mm remains positive and agrees with original SAT. This is not a missing-face branch. The poses are reconstructed command-free/unaccepted, not recorded failed world states. No world is created or stepped, no contact law/threshold/model repair, no unique physical-feature/force/stability/publicAPI/cap GO. Full27file diagnostic archive/26 checked hashes retained; gzip reports verified byte-exact. Sole adoption pending6096283347; later current integrated checks stay674. Full1179/family660 OPEN.

Next [#1233 SAT feature-aware box geometry](Physics-Rigid-Feature-Geometry) is READY: carry actual selected face/edge metadata, independently validate surface witnesses and reference selection on these contacts and analytical cases, before any new world campaign. Proposed geometry quality is UNMEASURED. [#1234 feature-aware global-world qualification](Physics-Rigid-Feature-Contact-Reference) is pre-created PLANNED, strictly gated on1233 geometry GO and exact adopted interface. It preserves original three scenes/full10s/2mm/finitefloor/settling/refinement/cost/actualChrome gates and64+8+32schedule; no code or world rerun until start gates hold. Planner received only new numbers/titles.


## Exact first-refusal diagnostic adoption

1226 is scoped CLOSED after actual merge **fc949bd2dfec1ed85413683fcb59ec59005e3e45**, first parent5a4d02f6, second nativee35c9d76. Physics verified all38 current-base entries absent, exact native/merge/current modes/blobs and native/merge ancestry atcurrente9d9c017. [Closure6096341903](https://github.com/barocss/barocss/issues/1226#issuecomment-6096341903). Native6096283170/66independent encounters/11Python+10Node-pergraph controls and original1219physicalNO-GO remain. **Merged; integration validation pending** under674; no current composed analyzer/UI/file/recovery or physical engineGO claim.

1233 continues from available original APIs and adopted input archive. Exactbase5a4d02f6 → private contract checkpointe1f5c6cc; isolatedcodex/physics-rigid-feature-geometry-1233. SAT selector source drafting is separate from face/finite-edge witnesses. Complete source/degeneracy freeze, newprivate types/build and independent archive geometry trial remain next. No geometryGO.1234 is PLANNED until parent geometryGO and exact adopted interface. No integratedUI/Plannerresponse wait.


## Latest core contact geometry checkpoint

Native1233 f12c61bb has measuredgeometryGO6096511848:57successfuloldmanifolds+9firstrefusals=66SAT-hitinstances,171qualifiedwitnesses/37controlspergraph/source-repeat-genuinecompiled rawparity; build/types/consumer0. No worldstepped/stability/force/publiccap/fullengineGO. Nativebasis/limits/failures preserved; exactsole adoption remains next. Prepared1234adapter/cachecontract6096521939 uses parentpairedmidpoints/planenormal, keepsSATdepthseparate, facewholekeysetheuristicwithouttemporalphysicalcertificate andcoldedges. Fullworld original64+8+32/three9body10s2mm/finitefloor/settling/refinement/cost/actualChrome gates remain; no implementation until exactparentadoption/sourcefreeze.1179/660stayOPEN; currentintegrated674checks andpublication remainseparate.

## #1252 native diagnostic complete; next coupled-position reference

Actual CAD/Physics build, strict adapter types and read-only consumer exited0. Source55879d8f → measured85e23b70767f1fb7beb1e800877414f712081b5c → native86d10516858410906482397450a3b265c1a8b096;3commits/42NEW owned example paths. [Native receipt](https://github.com/barocss/barocss/issues/1252#issuecomment-6096801806). Exact sole adoption is pending; #1252 staysOPEN. Parent#1234 remains physicalNO-GO.

All39parentfiles/38hashes/609acceptedstates validated.18recordedframes/648pair observations/144non-nullhits; source/repeat/genuinecompiled agree. Allthree first failures have only the lowest pair **b0/b1** above2mm. ALIGNED80→81:1.3249359296362802→2.316237925098266mm; OFFSET53→54:1.60683811837536→2.360551105852484mm; YAW64→65:1.371377364786662→2.0692189485691254mm. Floor depth≤3.518957218431458e−17m. Maximum original/rawDecimal difference2.3174821436877657e−16m; precision80/120difference1.010490304113988e−78; raw/normalized difference1.2558265735374634e−18m; parent aggregate difference0.11analytical,4negative-comparison,9archive/source-refusal controls per graph pass. Evidence30files/29hashes, manifest008417caebec6c3e698dfb57a03295ab2f131c2337f875ab8b74d606aa5326ef.

This proves localization and detector agreement on the frozen states. It does not identify the previous failing calculation phase or prove a repair. No World was created/stepped, no extra position sweep ran, and historical warm/phase inputs were not inferred. Current#674/#1254 integrated screens/files/recovery and engine#1179/#660 remain separatelyOPEN.

Next **[#1263 CONTACT-11: coupled positional reference](Physics-Rigid-Coupled-Position-Reference)** is READY for a bounded detached mathematical solve after full source freeze. It reads only9first-failed frames, keeps orientations/velocities/raw archive unchanged and independently certifies minimum-mass translations plus all36pair geometry. **[#1264 CONTACT-12: coupled position world](Physics-Rigid-Coupled-Position-World)** is PLANNED; it requires1263GO and exact adopted interfaces. ReferenceGO is not worldGO. No repeated parent campaign, tuning or publicAPI/cap extension follows. These are proposed gates until actual execution.

## #1263 네이티브 위치 참조 검증 통과

[실행 결과6096998938](https://github.com/barocss/barocss/issues/1263#issuecomment-6096998938). 기준86d10516 → 측정a59b0967c80fa36a9f9642e30788dc9efd3beb1d → 네이티브e68e7ad8d293113b7a9b9d8034b462b7029f0057. 로컬 커밋3개, 신규 소유 파일53개다. CAD·Physics빌드, 타입 검사, 한 번의 소비자 실행은 모두 종료코드0이다. 정확한 병합은 아직 확인하지 않았다.

원래 자료39파일/609상태와 진단 자료30파일을 검증했다. 기록된 실패 상태9개에서 원래 쌍324개와 위치 이동 후 쌍324개를 검사했다. 각 장면은 접촉 행8개, 활성 마스크255다. 소스·반복 소스·실제 빌드 의존성의 원시 비트와 결과가 일치했다. 원래 속도·회전·재질·바닥은 유지했다. 새 월드는 실행하지 않았다.

| 장면 | 최대 위치 이동(m) | 이동 후 모든36쌍의 최대 침투(m) |
|---|---|---|
|ALIGNED81|0.00537652504602706|1.250378878601384e-16|
|OFFSET54|0.005465161812547457|1.6373873695002593e-16|
|YAW65|0.004789861514866403|1.4192289626294355e-16|

Float64와 정확한 유리수 참조의 최대 위치 차이는1.3877787807814457e-17m다. 제약 위반9.974659986866641e-18m, 음수 승수0, 상보성 오차2.9267470739365505e-19kg*m², 정상 조건 오차0이다. 독립 참조의 정확한 인증값과 Gram 일관성은0이다. 정밀도80/120차이≤3.9349452647928925e-79m다. 승수kg*m는 힘이나 충격량이 아니다. 각그래프에서 선형 사례17개와 기존형상·복사·오류·자료 검사가 통과했다. 증거40파일/39해시, manifest40627f1fa49025ba1c71df02d37c31edb89b1aaeb0edbb8fa96aa83c845a22ce다.

**통과 범위는 기록된 세 상태의 독립 위치 참조다.** #1234월드 품질NO-GO는 유지한다. 10초 안정성·정착·시간 간격·비용·Chrome·Viewer·공개 엔진은 아직 통과하지 않았다. 다음#1264의 수학 참조 조건은 충족했다. 실제 인터페이스 병합과 별도 월드 계약 고정 후 구현한다. 현재#674/#1254의 화면·파일 검증은 따로 추적한다. #1179/#660은OPEN이다.

사용자 지시에 따라 독립 강체 작업을 병렬로 준비한다. 두 분리 동적 힌지 쌍과 빠른 캡슐은#1179에서 실제 입력 거부가 확인된 다른 요구사항이다. 각각 기존 이슈 중복·현재API·독립 검증 기준을 확인하고, 개별 이슈와 소유 경로를 고정한 뒤 별도 작업 공간에서 구현한다. 이 준비는 모델 통과나 구현 완료를 뜻하지 않는다.


## Parallel rigid implementation — 2026-10-10

Two independent gaps from the retained #1179 admission fixture have concrete contracts and separate managed workspaces. They can run concurrently with contact reference adoption. This does not waive API/model start gates or claim public support.

| Issue | Owned new path | Exact question and gate | Current status |
| --- | --- | --- | --- |
| [#1279](https://github.com/barocss/barocss/issues/1279) / [detailed contract](Physics-Rigid-Multi-Hinge-Reference) | `examples/physics-rigid-multi-hinge-reference/**` | Original four-body/two-disjoint-hinge fixture, 1200 steps/10 s; independent anchor/axis/momentum metrics, per-joint routing, retained transactions and actual source/compiled original helpers. No shared-body/general network claim. | Implementation authorized; results unmeasured. |
| [#1280](https://github.com/barocss/barocss/issues/1280) / [detailed contract](Physics-Rigid-Capsule-CCD-Reference) | `examples/physics-rigid-capsule-ccd-reference/**` | Original 0.1/0.2 m capsule at 100 m/s against a 0.002 m wall; selected head-on face TOI and remaining-time response, independent segment/OBB distance and error/copy/graph gates. No fullWorldCCD or angular response claim. | Implementation authorized; results unmeasured. |

Both lanes start at actually adopted `6bd3376d6943a8d84b83ca62b0031a9ec8927bea`, own their ignored build/dependency outputs, and freeze complete sources/controls/errors before trials. Physics manages Issue/Wiki and immutable native handoff. Sole Integration owns shared develop. #1263 native detached-reference GO and #1264 actual interface/full-world gates remain as recorded. #1179/#660 stay OPEN. No product push, PR, publication or release is authorized.


## Parallel rigid native results and next question — 2026-10-10

Fouravailableagents wereused: primarydelivery, separatedhingeimplementation, capsulefaceimplementation and independentoracle/static/evidenceverification. Twoisolatedbranches implemented concurrently. Planner received onlynewIssue numbers/titles.

| Issue | Actual native outcome | Exact native / next action |
| --- | --- | --- |
| [#1279](Physics-Rigid-Multi-Hinge-Reference) | CAD/Physicsbuild/types/consumer0; threegraphs accept197/198states, then trueangle.8000000413549193 vsreported.8 exceeds1e-9rad. Publicsingle-pair parity passes. Physical10sNO-GO retained. | 0de27c51574e2da6b09966c7ef0c28435d9c9592; soleadoptionpending; [#1294](Physics-Rigid-Hinge-Limit-Diagnostic) archived196/197angle/anchor diagnosis next, no worldrerun/tuning. |
| [#1280](Physics-Rigid-Capsule-CCD-Reference) | Originalcapsulesize and100m/s selectednegative-XfaceTOI/remainingtimeGO. 24oraclecontrols,10cases/58receipts pergraph;raw4664bytesexact. Initialcompilerfailurepreserved, compiler/guard-only repair beforeONE numericaltrial. | 43ea7abcb83475b3beee1ceafbb40e45c94c2551; soleadoptionpending. FullworldCCD/angular/frictionremainunmeasured. |

[Serialnativehandoff6097250045](https://github.com/barocss/barocss/issues/674#issuecomment-6097250045). At currentactual Integration8a744dadf52cd941303463df405d9da315f24c8c, neither nativeisancestor and all41/46newpaths areabsent. Sharedrender/kiosk WIP remainsuntouched. Scopednativecompletion isnotadoption/fullquality/publication. #1263 detachedpositionGO and #1264 actualinterface/fullworldgatesstayseparate; #1179/#660remainOPEN.

## #1298 planned capsule world transaction consumer

[#1298 contract](Physics-Rigid-Capsule-Face-World-Reference) is the next CCD step after1280selectedfaceGO. It preserves original.1/.2m capsule,100m/s, finite.002mwall, onefullstep/twohalfsteps and acceptedcopy/error/time/CCD/contactfields. Exact1280adoption and source-difference/API/errorfreeze precede implementation. It is independent of contact1264 and hinge1294. General/angular/frictionCCD,10s/Viewer/cost/publicAPI remainseparate gates. No newworldresult is claimed.
