# Two separated dynamic hinge pairs

Issue [#1279](https://github.com/barocss/barocss/issues/1279). Current status: native complete with 197-step physical NO-GO; exact adoption pending. Historical preparation remains below.

# RIGID ENGINE-03: bounded reference for two separated dynamic hinge pairs

## Status and question

READY for isolated private implementation; complete source, error, fixture and gate freeze precedes any trial. Parents: engine #1179 / family #660. Existing public HINGE2 construction refuses four bodies and two dynamic hinges. That refusal is preserved. No contact #1264 adoption is a start dependency.

Question: Can the unchanged admitted single-pair hinge algorithm advance the original HINGE2 scene as two disjoint groups for 10 seconds, with correct per-joint admission, motor/state routing, independent constraint checks and retained step transactions? This is a private composition reference. It does not establish general joint networks or a public engine capability.

## Ownership and start dependencies

Managed lane: `/Users/user/.codex/worktrees/physics-multi-hinge/barocss`, exact base `6bd3376d6943a8d84b83ca62b0031a9ec8927bea`. Only NEW `examples/physics-rigid-multi-hinge-reference/**`. Root owns Issue/Wiki and scope approval. Do not edit original packages, engine fixtures/evidence, Integration, root files, lockfiles, other managed lanes or previews. Original CAD/Physics/API sources at this base are adopted. Each lane owns its ignored dependency leases and dist outputs.

Before trials freeze original source/import hashes, original engine fixture/evidence hashes, reused `examples/physics-rigid-engine-reference/build-local.mjs`, all private sources, analytical controls, errors and consumer rules. Verify the original HINGE2 literal against the retained #1179 fixture. Build actual original CAD and Physics in this lane, using the unchanged local build helper and its declared dependency lease. Type-check the private adapter. Use Node 22.22.0. Missing source/archive/build proof prevents execution; unrun Integration UI does not prevent this private lane.

## Exact fixture and private admission

Reuse original `fixtures().find(id === 'HINGE2').input` without changing its values. Fixed step 1/120 s; gravity `[0,0,0]`; bodies `pairA0`, `pairB0`, `pairA1`, `pairB1`; four dynamic 1 kg spheres of radius 0.1 m. Centres are `[-0.1,0,0]`, `[0.1,0,0]`, `[-0.1,0,1]`, `[0.1,0,1]`. Initial motion is zero and orientation is identity. Original restitution 0 and friction `{static:1,dynamic:0.7}` remain.

Two joints `hinge0` and `hinge1` connect their own A/B pair. Local anchors `[0.1,0,0]` / `[-0.1,0,0]`; axis `[0,0,1]`; limits `[-0.8,0.8]` rad; motor target 0.5 rad/s, maximum motor impulse 0.0001 N*m*s and maximum reaction 0.01 N*m*s. Each body belongs to exactly one hinge. Reject shared endpoints, chains/cycles, mixed kinds, extra bodies/joints, arbitrary offset axes/positions, nonzero gravity or motion, sensors, CCD, filters and optional scene/contact/broad-phase modes. Constructor admission cannot silently repair inputs.

Original offset admission fixes the public pair at Z=0. Private admission may inspect an exact copied group in its canonical Z=0 frame to reuse original validation. This coordinate check never changes simulation bodies or caller data. Freeze the exact private profile refusal message with original PhysicsError INVALID_CONFIG before trials.

## Minimum private implementation

Copy original world.ts as a private reference world. Replace the single dynamic-hinge `find` with a list and run original scene/command admission for every group. Preserve free integration, 8 solver passes, motor drive, joint projection, reaction accumulation/caps, contacts/queries, events, limits, public state copies and disposal. No solver coefficient, iteration, time-step, motor, damping or force change.

A private group parser calls original `parseJoints` on each two-body/one-joint group, then remaps the resulting indices into the four-body world. Validate disjoint membership explicitly. Keep original dynamic hinge projection, pair anchor solve, motor and math helpers unchanged and imported. No private copy of the physical solver is needed. Both connected pairs remain collision-disabled by the original rule; the four cross-group eligible pairs remain genuine original collision checks. They must never contact during the accepted profile.

## Public implementation isolation parity

For each graph, advance two actual public single-pair worlds alongside the private world. Pair 0 uses the original Z=0 input. Pair 1 uses its original IDs/material/joint values with centres copied into canonical Z=0, because public offset admission does not admit Z=1. Translate only copied pair-1 comparison positions by +1 m in Z. Label this result `public single-pair implementation isolation parity`; it is the same physical algorithm and is not an independent physical oracle.

Compare each body's pose/velocities/inertia and each joint's angle, motor impulse and reaction state by stable ID on every accepted step. Cursor/time must agree exactly. Preserve original raw 13 Float64LE fields, including signed zero; declare coordinate-frame and JSON zero-loss comparison rules before trials. Private pairStats differ from separate worlds: 4 cross-group pairs * 8 passes = 32 eligible/candidate checks, zero AABB tests. Do not compare those counters as identical whole-world state.

## Independent physical reference and gates

Use an independent scalar Python observer that imports no Physics/world/joint implementation. Decode binary inputs using Decimal.from_float; evaluate at precision 80 and 120. Derive solid-sphere inertia independently as `2/5*m*r^2`. Compute rotated local anchors from raw quaternions, world-Z axis deviation, relative planar orientation, pair centre of mass, linear momentum, total angular momentum about the pair's initial centre including orbital and spin terms, and kinetic energy. The observer is separate from the public isolation comparator.

Freeze literal observer controls before execution: exact resting pair; matching and deliberately mismatched anchors; common translation by Z=1; sign-equivalent quaternion; valid planar twist; deliberately tilted/off-axis orientation; equal/opposite linear and angular velocities with known momentum/energy; common velocity with nonzero linear momentum; pure spin/orbital contributions; invalid/nonfinite fields and IDs. Assert exact analytical values or named tolerances independently of the candidate.

For initial state plus 1200 accepted steps (10 s), check both groups every step: finite state; unit quaternion norm error <=1e-9; anchor gap <=0.002 m; axis deviation <=1 degree; relative hinge angle inside original limits within 1e-9 rad and consistent with reported angle within 1e-9 rad; centre-of-mass drift <=1e-5 m; linear momentum drift <=1e-7 kg*m/s; total angular momentum drift <=1e-7 kg*m^2/s; original motor/reaction caps; no cross-group contact and no cross-plane position drift beyond 1e-12 m. Decimal 80/120 scalar metric repeat difference <=1e-25 in each metric's stated units. Angle extraction may use separately declared independent scalar atan2 with 1e-9 rad comparison; do not claim Decimal transcendental certification.

Energy is finite and nonnegative and is recorded in joules. Active motors perform work and limit/projection corrections can change energy. No energy-conservation gate is claimed for the driven scene. Record reported motor impulses separately; they are not certified loads.

## Errors, transactions and bounded consumer

Reuse original canonical PhysicsError class and original limits/messages for existing typed failures. Verify public HINGE2 still refuses; private literal creation succeeds only within this scope. Check input/output copy isolation; invalid step; unknown command body; linear/off-axis angular commands on EACH pair; an existing bounded axis impulse that overloads EACH pair's reaction cap; both motor/joint records; queries for both groups; repeat disposal; all world methods refuse after disposal. Every typed step refusal retains the entire prior accepted state, cursor, contacts/events/joint motor/reaction state and pairStats. Never convert unexpected harness/protocol errors into physical refusal.

One root-owned native consumer uses source, a distinct source-repeat module file and genuine compiled original helpers. Private world/group adapter and observer remain source. Record dependency graphs and hashes, original build/type proof, fixture hash, 1201 raw states per completed case, both public comparator traces, every independent metric, all refusal controls and first failure. Require exact source-repeat-compiled equality of accepted raw state, errors and per-joint outputs under the frozen comparison conventions.

Stop each case on its first physical or typed-step failure; persist it as NO-GO. No tuning, new sweeps, topology expansion, cost/refinement/Chrome/Viewer or additional model campaign follows. GO is only the two-group 10-second private reference plus bounded controls. General networks, shared bodies, mixed contact/joint scenes, public API/cap expansion, release and Integration acceptance remain separate. Keep #1179/#660 OPEN. No product push, GH PR, deploy or package publication.


## #1279 immutable native completion — physical NO-GO

Base6bd3376d6943a8d84b83ca62b0031a9ec8927bea → measured82c24a21e63e7e246c91e013f5be38f763c373ee → native0de27c51574e2da6b09966c7ef0c28435d9c9592. Branchcodex/physics-multi-hinge-1279, clean managed checkout `/Users/user/.codex/worktrees/physics-multi-hinge/barocss`. Two local commits /41 ONLY NEW `examples/physics-rigid-multi-hinge-reference/**` paths. No original package/API/fixture/helper edit.

Actual original CAD/Physics build0; strict adapter types0; ONE source/repeat/genuinecompiled consumer0 at Node22.22.0. All three graphs stop at accepted197 /1.6416666666666666s with198snapshots each. Both independent true angles0.8000000413549193rad versus reported0.8rad: difference4.135491926237744e-8rad exceeds original1e-9 gate. Source/repeat/compiled raw/state/reference/error equality passes. Two actual public single-pair worlds match through first failure; this is same-algorithm isolation parity, not an independent physics oracle. Physical10s qualification is NO-GO, not1200steps complete.

Through measured interval maxanchor gap4.590312944188769e-17m; axis/COM/P/L/Zdrift0; driven energy max0.0003423982280356209J (no conservation claim). Everygraph13 independent oraclecontrols,7constructorrefusals,8typedsteprefusals pluscopy/query/disposal pass. Transactioncontrols use realcursor1 andcounter32. Source21src0dist;compiled0src21dist.

Evidence27files/26manifesthashes; manifest45175603c18bd1417f2bcd58a6af49b201c4c2da02dc8b9cedf19e0ab9bf9e2f. All275sourcepins/26artifacthashes and private/raw/publictracecomparison independentlyverified. Privatebytes198×416=82368, SHA847ac635dbf170dc421e7acfaceb700b1df7dbc4fba67122caef003decfe6f6b; eachpublictrace198×208=41184. Freeze6097200888 preserved. No tuning/additional model/world/refinement/cost/Chrome/Viewer campaign.

Native complete; exact sole Integration adoption pending. Keep #1179/#660 OPEN. After exact adoption scoped discovery may close with physicalNO-GO retained; unrun current integrated screen/file/recovery stays `merged; integration validation pending` under#674. No public cap/joint-network/full-engine/release claim.

Next [#1294 archived angle/anchor residual diagnostic](Physics-Rigid-Hinge-Limit-Diagnostic).
