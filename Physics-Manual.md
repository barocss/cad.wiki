# Own Physics manual — prototype v0

Owner decision and task: [#751](https://github.com/barocss/barocss/issues/751). [Frozen contract](https://github.com/barocss/barocss/issues/751#issuecomment-6057569679). [Native receipt](https://github.com/barocss/barocss/issues/751#issuecomment-6057733827). [Ordered product roadmap](Physics-Product-Roadmap).

## Current stage and purpose

Native `42a9c3bab20fab66039e9d8d9d48e82e51dcfa31` on immutable parent `8161b222e21bb0fc47f92a60d39ba47ca45d35ff` provides an independent `@barocss/physics` compiled JS/types prototype. The affected build, compiled probe and short headed fall/contact/pause/step/reset flow passed. Local Integration is complete at `30e0aeab7a366105a68274833c90c12d15c07ef2` ([receipt](https://github.com/barocss/barocss/issues/751#issuecomment-6057901031)): affected build, compiled consumer probe and actual Chromium proxy-host flow passed. The named Viewer consumer [PHYS-01 #764](https://github.com/barocss/barocss/issues/764#issuecomment-6058767629) is locally integrated at `5228ccae98942057b1945ef8e4e65dc4bf2900f9` with actual WebGL and proxy/contact proof. Viewer pose migration #749 is integrated at `ec424fbcabd35275f6a64377eb8b96d2fe9b587e` with direct Surface/Curve browser proof. Motion retirement #750 is locally integrated at `d57b2c23677d0e8f3a109873f4c070658eb3bf80`; the independent package and examples were removed. Historical Motion evidence remains in Git and the Wiki.

The first engine models translational spheres against supported spheres/static axis-aligned boxes. It uses own integration/contact code, not clip playback or a vendor Physics runtime. Rendering shapes are host proxies; native CAD source/coefficients/topology remain authoritative and unchanged.

## 3D extension stages

[PHYS-02 #765](https://github.com/barocss/barocss/issues/765#issuecomment-6058706829) has a clean native package commit `0d8b93b74d3be310af02c2878a240aed0f5a9e78` and compiled probe. It adds optional one-step `force`, `impulse` and `kinematicTarget` commands to `step(dt, commands)`. A kinematic sphere or axis-aligned box has no mass, follows an absolute target for that step, and can contact a dynamic sphere. Force/impulse commands act only on dynamic bodies. The command limit is 64; input bounds are ±1,000,000 N for force and ±100,000 N·s for impulse. Invalid commands use `INVALID_COMMAND` and retain the accepted world. The exact [frozen contract](https://github.com/barocss/barocss/issues/765#issuecomment-6058662978) defines step order, target velocity and exclusions.

PHYS-02 is locally integrated at `019ccae382b010c5321f4a54be1f5139cf3ffc71` ([receipt](https://github.com/barocss/barocss/issues/765#issuecomment-6058835499)). The v0 API and limits below describe the original checkpoint; see the package README and frozen contracts for extension details.

[PHYS-03 #766](https://github.com/barocss/barocss/issues/766#issuecomment-6058871782) is locally integrated at `0698a58831fe21bbcfb83ea9d6fd3957fc4c87fe`. It adds last-step begin/stay/end `events`, static/kinematic `sensor:true` overlap without response, and bounded `overlapSphere`/`raycast` queries against current sphere/axis-aligned-box bodies. A compiled probe checked sensor pass-through, physical contact transitions, 0.8 m ray hit, copied events and invalid-query retention. See its [frozen contract](https://github.com/barocss/barocss/issues/766#issuecomment-6058738723).

[PHYS-04 #767](https://github.com/barocss/barocss/issues/767#issuecomment-6058980729) is locally integrated at `11ddf9063b70fdac52d741cf214a52907b439090`. Dynamic spheres gained a copied local-to-world `[x,y,z,w]` quaternion, angular velocity, isotropic inertia, torque and angular impulse. The compiled analytic fixture produced 1 rad/s after a 0.4 N·m·s impulse to a 1 kg/1 m sphere and `[0,0,sin(0.5),cos(0.5)]` after one second. Input refusal and old compiled probes passed.

[PHYS-05 #768](https://github.com/barocss/barocss/issues/768#issuecomment-6059052524) is locally integrated at `76a405b1c652528dfd549ccf27318ccfd5db8cc5`. Dynamic oriented boxes and capsules, fixed-oriented primitives, copied world contact points and a one-point normal angular impulse response are implemented for sphere/sphere, sphere/oriented-box, sphere/capsule and box/box. Capsule/box and capsule/capsule pairs refuse at creation. The compiled fixture measured a nonzero box angular response, rotated-capsule/sphere contact at X=0.34 m, box/box contact, oriented queries and invalid-state retention. The single-point box manifold is not a stable box-stack or broad accuracy claim.

[PHYS-06 #769](https://github.com/barocss/barocss/issues/769#issuecomment-6059094224) has a clean native child `841f3f14dc447f93a9c71ff54f397b953839e9bf`, based on PHYS-05. Optional body `{static,dynamic}` friction uses a geometric-mean pair rule and reports a copied world tangential impulse. A compiled 120-step slide kept X speed 1 m/s with zero friction and gave 0.7142857142857143 m/s with the declared coefficients. Two dynamic spheres remained at Y≈0.249997/0.749997 m on a fixed box after 240 steps with maximum reported penetration ≈0.000687 m. Invalid material/step refusal and all earlier compiled probes passed. This stage is **locally integrated** at `4b6b857445d8886c6217f88b0da2044bc02630e5` ([Integration receipt](https://github.com/barocss/barocss/issues/769#issuecomment-6060480929)). The fixture does not establish arbitrary pile or box-face stability.

[PHYS-07 #770](https://github.com/barocss/barocss/issues/770#issuecomment-6059207656) has a clean native child `f096646e0de063d1e6ebc4e8c4f4279f5ac95977`, based on PHYS-06. A bounded fixed/hinge profile joins static/kinematic A to a uniquely jointed dynamic B. The compiled fixture kept a fixed sphere at Y=0 for 120 gravity steps with +Y reaction impulse 0.08175 N·s, and stopped a Z hinge at +0.5 rad on step31 with -0.4 N·m·s angular reaction. Offset and kinematic anchors, copied reaction and invalid-state retention passed. The Physics source was split from one 883-line entry into `types`, `validation`, `math`, `collision`, `joints`, `world` and shared `limits`, with a three-line public entry. All seven compiled probes passed after the split. This stage is **locally integrated** at `9ee0e6b1e26e66f4f583d6b8fcad00b65262b719` ([Integration receipt](https://github.com/barocss/barocss/issues/770#issuecomment-6060490163)). Dynamic/dynamic joints, motors and certified reaction loads remain unsupported.

[PHYS-08 #771](https://github.com/barocss/barocss/issues/771#issuecomment-6059286351) has clean native child `a580d99b34e51c86a580d3e1b8c43f5cf9c43081`, based on PHYS-07. Optional `ccd:true` admits one dynamic sphere, 1–8 static nonsensor oriented boxes and no joints. A box-local radius-expanded sweep reports the earliest entry fraction and stops the sphere at impact; `ccdHits` records a copied fixture ID, fraction and fixture-to-body normal. The compiled fixture reproduced Y=-2.3333333333333335 m tunneling without CCD and stopped at Y≈0.06 m with entry fraction 0.282 and contact. An oriented box, no-hit result, invalid configuration and atomic failed step passed. Eight compiled Physics probes passed. The sweep is conservative at expanded-box corners and does not simulate the remaining step time. This stage is **locally integrated** at `4c76c00e943d9bd8b9dda4c30712281b3851c628` ([Integration receipt](https://github.com/barocss/barocss/issues/771#issuecomment-6060499687)).

[PHYS-09 #772](https://github.com/barocss/barocss/issues/772#issuecomment-6060354815) has clean native child `e2750dea93548c21c37276eb3d7c6583e66c07d8`, based on PHYS-08. Optional `broadPhase:'aabb'` filters the existing ordered eligible pair list with conservative bounds for spheres, oriented boxes and capsules. Direct enumeration remains the default. Copied `pairStats` reports eligible pairs, candidate pairs and AABB tests per step. In the compiled 32-body/120-step fixture, narrow-phase candidate calls fell from 29,760 to 960, while every accepted contact and body pose matched direct enumeration. A same-pass contact cascade, kinematic target, CCD and input/state refusal passed. One darwin/arm64/Node 22.22.0 run measured direct 40.436625 ms versus AABB 25.213625 ms; heap-use changes included garbage collection and are not allocation totals. This is a fixed-fixture observation, not a general speed claim. Nine compiled Physics probes passed. This stage is **locally integrated** at `c3946d9b41090451dc400ac9c22c068fc7c820f5` ([Integration receipt](https://github.com/barocss/barocss/issues/772#issuecomment-6060511024)).

[PHYS-10 #773](https://github.com/barocss/barocss/issues/773#issuecomment-6060563877) has clean native child `e97bb8fb667e4dc45924cc16a38d3f3ca576cdda`, based on PHYS-09. The optional `@barocss/physics/cad-proxy` subpath recompiles a selected sourceVersion 0 BaroCAD source, binds original model/Surface identity and revision, and creates labelled control-net sphere or box proxies in metres. `cadProxyPose` returns the corresponding Viewer millimetre pose. The actual WebGL Viewer consumer showed two original weighted Surfaces beside their separate SVG collision proxies. The compiled probe measured first contact at step 21. Browser revision change refused the old binding while Physics and Viewer retained their accepted states; explicit re-admission restarted at step 0. CAD, GPU, interop, Viewer and Physics builds and ten compiled probes passed. The control-net proxy is a conservative approximation, not exact NURBS collision. This stage is **native implemented, not locally integrated**.

[PHYS-11 #774](https://github.com/barocss/barocss/issues/774#issuecomment-6060670369) has clean native child `307650f4519fe01b5eb48cdd4312f996d30effc4`, based on PHYS-10. The optional `@barocss/physics/replay` subpath admits version 1 scenes with scene/source revision pins, records successful fixed-step command frames, and saves a final state. Restore checks exact scene identity, replays in a fresh world and compares all final state fields within a 1e-12 numeric tolerance. The compiled 150-step fixture had 103 contact-reporting steps and replayed to Y=0.6 m; a fixed-joint fixture reproduced +Y reaction 0.08175 N·s. JSON round-trip and a subsequent step matched. Stale scene/source revisions, damaged command or state, sparse frames, unsupported version and the 512-step recording limit refused without changing an accepted session. Eleven compiled Physics/CAD probes passed. This is command-log reconstruction, not arbitrary state import or bitwise cross-platform determinism. This stage is **native implemented, not locally integrated**.

## API and data ownership

`createPhysicsWorld(config)` returns `getState()`, `step(fixedStepSeconds)` and `dispose()`. Config has `fixedStepSeconds`, `gravityMps2:[x,y,z]` and `bodies`.

- Dynamic body: `{id,kind:'dynamic',shape:{kind:'sphere',radiusM},positionM,velocityMps,massKg,restitution}`.
- Static body: `{id,kind:'static',shape:{kind:'sphere',radiusM} | {kind:'box',halfExtentsM},positionM,restitution}`. Static mass/velocity fields are not accepted.
- State: `{stepIndex,timeSeconds,bodies,contacts}`. Bodies stay in input order and static velocity is zero. Contact fields are `{aId,bId,normalAtoB,penetrationM,impulseNs}`; pairs are sorted lexicographically and the normal points A to B. Static/static pairs are omitted.

The engine owns simulation state, step index/time and last-step contacts. Config/state/result copies are independent. The host owns clock, rendering and reset (create a new world). No hidden timer or runtime body insertion/removal exists. Idempotent disposal makes later state/step calls refuse.

## Units, frame and admission

Use SI metres, kilograms and seconds. The host explicitly maps its XYZ basis and converts CAD/Viewer mm to m and back once. The example's downward gravity is a fixture choice, not an implicit universal CAD frame.

| Input | Actual bound |
| --- | --- |
| Step | Finite `1/240..1/30` seconds; each call equals the configured number |
| Bodies | 1..32 total and at least one dynamic body |
| Steps | At most3600 accepted steps per world |
| IDs | `[A-Za-z][A-Za-z0-9._:-]{0,63}`, unique host-qualified IDs |
| Position / velocity | Each component magnitude at most10000 m /1000 m/s |
| Gravity | Each component magnitude at most1000 m/s² |
| Radius / box half extent | 0.0001..1000 m |
| Dynamic mass | 0.000001..1000000 kg |
| Restitution | 0..1 |
| Integrated movement per body per step | At most 10 m |

These are numerical/work admission limits, not realistic or accurate results at every extreme. `PhysicsError` codes are `INVALID_CONFIG`, `INVALID_STEP`, `WORLD_LIMIT`, `NUMERIC_LIMIT`, `DISPOSED`. Failed steps retain positions, velocities, contacts, time and index. Unsupported shape/field/ID or unsafe values refuse.

## Step and contact semantics

Each fixed step uses semi-implicit Euler: velocity receives gravity times step, then position receives the updated velocity times step. Eligible pairs are processed in ID order with eight sequential solver passes. Sphere/sphere uses center distance; sphere/box uses closest point on the static AABB. Touching is a contact with zero penetration. Initial overlap is resolved on the first step within numerical limits. Box-inside ties use X/Y/Z then negative/positive face order; coincident sphere centers use positive X.

Normal impulses use inverse masses, with static inverse mass zero. Closing speed above0.5 m/s uses the smaller restitution of the two bodies; slower closing uses zero restitution for rest. Position correction distributes measured penetration by inverse-mass ratio. Contacts retain maximum observed penetration and accumulated normal impulse across passes.

Rotation, torque, friction, joints, deformables, mesh/convex CAD collision, continuous collision detection and exact conservation are unsupported. Fast objects can tunnel. The valid demo fixture avoids that case; no arbitrary-step frame-rate independence, global physical accuracy or cross-platform bitwise guarantee is claimed.

## Actual native evidence

The probe observed first-step free-fall Y1.99931875 m, static-box first contact at step62,120 further stable contacts at rest height0.7 m, and equal-mass sphere collision impulse2 N·s. It checked repeated fixed-step results, copied outputs, overlap, invalid config/step/numerical retention and disposal. The separate headed fixture reached height0.560 m/zero vertical speed, paused, single-stepped1407→1408 and reset to2.200 m/time0/index0. Final reload console errors/warnings were zero.

First server-parenthesis and wrong overlap-fixture-axis failures were retained and repaired. These are bounded native consumer results, not Integration, general rigid-body quality or native CAD collision certification. Exact commands and evidence remain in the linked receipt and `examples/physics-scene/evidence/`. Publication remains separately authorized.
