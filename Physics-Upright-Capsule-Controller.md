# Physics upright capsule controller — public delivery contract

Updated2026-10-10. Physics owns existing [CHARACTER-02 #1064](https://github.com/barocss/barocss/issues/1064). **Stage: bounded public implementation and exact code adoption complete; Issue1064 scoped CLOSED. Current integrated validation pending under674.** [Native source/compiled receipt6093307603](https://github.com/barocss/barocss/issues/1064#issuecomment-6093307603) records actual parent716e8442 → final92c1f77f, clean measuredf255b373. The [start addendum6093183806](https://github.com/barocss/barocss/issues/1064#issuecomment-6093183806) removed only the private-reference runtime wait. The [ABI freeze6093141372](https://github.com/barocss/barocss/issues/1064#issuecomment-6093141372) remains, with its private-example start wait superseded. [Selected private model GO](https://github.com/barocss/barocss/issues/830#issuecomment-6093024441) supplies measured policy for eight named scenes. The first reactive-only model remains NO-GO. Actual [Viewer host1065](https://github.com/barocss/barocss/issues/1065) is a separate delivery.

## First consumer and start conditions

A developer creates one upright capsule against a copied static-box query scene, requests horizontal velocity for a fixed step and displays the copied accepted pose. This is explicit gameplay movement, including bounded step assist and stopping gravity at blocked steep contact. It does not apply force/torque to a rigid body or mutate authored CAD.

Actual query1062/dd8 is adopted and Physics source at716e8442 matches the selected model's original product base. Public implementation ports the measured policy into its own production core and calls the adopted query; it does not import private examples. Native0d8/a102 and Viewer049a adoption are NOT runtime prerequisites. Retain the selected model proof and exact ABI/owned-path freeze. SoleIntegration may adopt the separate62-path private aggregate once, preserving both the first NO-GO and selected GO. Current integrated screen/Save/Open/recovery follow-ups remain separate; their absence alone is not a code wait.

## Fixed public surface

Exact fields, error precedence, ownership and production-core proof are frozen in the linked Issue. The earlier draft below remains background where useful; the exact freeze resolves all proposed wording. The runtime API is implemented and natively verified in the isolated Physics branch; it has not been adopted or published.

| Surface | Frozen contract |
|---|---|
| createUprightCapsuleController(config) | Own plain record: version1, profile upright-capsule-controller-v1, scene CapsuleQuerySceneV1, positionM three finite SI components within±5m |
| step(command) | Own plain record: dtSeconds exactly1/120, sceneRevision matching copied scene, desiredVelocityMps three finite numbers with Y0 and horizontalnorm≤1m/s |
| getSnapshot() | Independent complete accepted public state, in metres/metres-per-second/seconds; no live references |
| dispose() | Idempotent; later step/getSnapshot refuse before inspecting input |

Scene restrictions remain actual query version1/profile upright-capsule-box-v1,0..32 static boxes, copied original IDs/quaternions/revision and query bounds. No scene replacement, hidden state setter, automatic clock, variable dimensions, yaw, streaming terrain, depenetration, reset-in-place or save format in the first delivery. Reset creates a new controller from the same unchanged config.

Frozen snapshot fields: version/profile/sceneRevision, stepIndex/timeSeconds, positionM/velocityMps, orientationXYZW identity, fallVelocityYMps, grounded/support, blocked/assist, queryCount. Support is copied bodyId/normal ornull. Assist is copied bodyId/heightM/directionXZ/frames ornull so callers can explain pending step motion/refusal. velocityMps is derived TOTAL accepted pose delta/dt, including explicit lift/snap; fallVelocityYMps is separate internal gravity state. State0 preserves the exact original pose, zero velocities, ungrounded/nullsupport/nullassist/zeroquerycount. This snapshot is not a restorable serialization contract.

Private lastQueries/lastSegments/gravityPrediction/rejectedattempts and diagnostic fault/small-budget hooks are internal verifier instrumentation, not public ABI. Public facade delegates every movement/state transition to the same production core. A private direct-core actual-query recording adapter/commit observer records the internal path; its projected snapshot bits must equal the public facade and selected reference in both provider graphs. Standalone query replay is reference recheck, not observed facade-call evidence. Public cost uses observer OFF. No public debug API/global spy/build rule change. Public rejection preserves every accepted field and all private transition state.

## Selected movement policy

Reuse the [measured same-ray model](Physics-Character-Movement-Model): r0.15m/centrelinehalf0.35m/height1m, worldY,240steps, gravity−9.81m/s², skin0.002m, snap0.02m, walkableslope10degrees, maxstep0.10m, previewforward0.152m/down0.12m, assist20frames, slide4passes/query32perstep. Statecomponents±5m, speed≤20m/s, per-stepYmove≤0.10+1e−6m, requestedhorizontal×dt+1e−9m. Initialoverlap refuses.

Each nonzero slide inspects the original ray plus0.02m, derives actual normal/contactdistance, subtracts normal skin and clamps travel to the ORIGINAL requested distance. A farther probe hit cannot cause a step if the full original requested prefix is safe. Residual contains no lookahead extension. Fresh current-pose touch may exclude one actualID only for departure; a second unresolvedtouch refuses. Step/up/down/assist/snap rules are unchanged; positiveYsnap requires its own clear up-query. Invalid/zero/reversed direction during an unfinished assist refuses and retains prior state. A failed candidate never partially commits.

This GO is for the eight fixed scenes, not a universal glancing-contact clearance guarantee or arbitrary stairs. The public contract must state those limits directly.

## Frozen admission and error precedence

Reuse actual root PhysicsError identity and existing codes when they express the phase; do not change constructor/build/source maps to paper over a duplicate runtime class.

- Disposed refusal first. Factory malformed config/scene/start uses INVALID_CONFIG, valid overlapping spawn uses INITIAL_OVERLAP.
- Validate the entire command's own keys/data descriptors/tuple/nonfinite/speed/dt before revision or limits. Getter calls0; copying never invokes untrusted accessors. Malformed structural/type/nonfinite/request/revision-syntax uses INVALID_COMMAND; otherwise finite wrongfixedtime uses INVALID_STEP before matching revision or checking step240.
- Well-formed mismatched revision uses STALE_SNAPSHOT. Accepted240step limit and controllerquery/slide/assist work limits use WORLD_LIMIT with distinct bounded reason messages; queryscalar ITERATION_LIMIT remains its actual publicquery error. A controllerbudget is not a scalar64-cap.
- Unresolvedfreshcontact/lookahead/assist/snap use INVALID_COMMAND with complete rollback and distinct bounded reason messages. No new error enum. Finite/statebounds use NUMERIC_LIMIT.
- Genuine public query errors propagate the same canonical constructor/code; do not catch arbitrary caller-thrown errors as trusted PhysicsError.

Codes are programmatic; callers must not parse message text as a stable reason enum or locale/serialization schema. Error precedence and same-graph class identity must be tested in ordinary source AND complete compiled consumers. Do not claim cross-graph instanceof.

## Ownership and verification

Frozen owned paths: new packages/barocss-physics/src/character/**, one root-level character entry facade, src/index.ts type/value exports and packageREADME; new examples/physics-character-public-reference/**. Split admission/state, movement/lookahead, grounding/step-assist, lifecycle and facade. Keep actualquery/kernel and priorprivatecandidates immutable. Use the existing root error bridge/type architecture. No manifests/build/root/lock/provider edit is inferred; any necessary lease is recorded before the edit.

Required native gates:

1. Actual affected original Physics build plus source and emitted declaration consumers. Ordinary public source audit and separate complete publishConfig compiled-map audit,0ownsrc in compiled run; no silent source fallback.
2. Full unchanged eight-scene0..240 public snapshot behavior/reference, originalinputbits, requestedprefix, gravity/support/assist, copies/fullrollback/cursor/querybounds,12original actual/private-labelledproofs, and genuine root error identity per graph. Additional malformed factory/command precedence/getters/scene/start/outputmutation/afterdispose/fresh tests cover the newly public boundary. Unobserved guards stay labelled.
3. Two exact repeats, portableLE/signbit sidecars/full independent state/hit/trace replay. The direct instrumented SAME production core must match public facade snapshot projection and selected reference on all named scenes. Internal observed query/commit paths and public outcomes are separately labelled; copied public state fields need their own raw proof.
4. After all numeric/control/raw gates, onefullwarmup then3serial240steptrials peracceptedscene, combined public controller+query/copiedstate p95≤8.33ms. Private model costs do not establish public overhead.
5. Actual source and fully compiled browser numerical table/console/cleanup/input+output parity with respective Node graph. It is still not a3DViewer/GPU/FPS result.
6. Exact native parent→measuredsource→finalchild and actual soleIntegration merge relation. Track current integrated follow-ups as merged; integration validation pending until run. No product push/PR/pack/deploy/publish/release.

## Actual 3D host1065 boundary

Existing adopted Viewer source exports setPackets, applyMotionFrame and setView. applyMotionFrame uses targetId, translation in millimetres and XYZW rotation plus complete fixed bindings; Viewer has no solver clock. This is source feasibility only.

Host reads accepted controller positionM, multiplies by1000 once for the pose translation, and Viewer mmToSceneUnit applies the separate display scaling once. Load an honestly derived full upright capsule mesh once; actual authored CAD source supplies floor/step geometry and immutable lineage. Generic actor packet/picking is derived, not qualified native CAD. Freeze full bindings/context/target IDs, capsule topology/normals/winding and camera before host code. No substitute cube/sphere.

Host owns Play/Pause/OneStep/Reset/fixeddt accumulator/catchup cap. Show simulatedtime, actualgrounded/blocked/support/progress/tilt and pendingassist. Refused controller input keeps the accepted pose. Late Viewer submissionfailure pauses and reports unsynchronized state with reset recovery; do not claim CPU/GPU atomic commit. Existing1065 owns actual pixels/acceptedpose/state pairs at0/60/120/180/240, source/pose/camera retention, threewarm2splays/p95/playbackratio, console/GL/resources/disposal/contextloss. No host code starts before adopted public1064fields and its native GO.

## Exact start and delivery checklist

[Freeze6093141372](https://github.com/barocss/barocss/issues/1064#issuecomment-6093141372) settles six type exports (CapsuleControllerConfigV1/StepV1/StateV1/SupportV1/AssistV1/UprightCapsuleController), exactlythree returned methods, exact14statekeys, own-record/dense-array/getters0/negativezero admission and no extra fields. Full malformedcommand validation precedes fixedtime→stale→stepcap. Genuine query errors remain canonical and controllerbudget is separate fromscalarcap. Sameproductioncore—not a verifier movement reimplementation—owns public transitions and internalpathproof. No publicobserver/debug/fault callback or scene setter.

The exact starting parent is716e84428bd0f5145b6c6aac9c0a63254b14a5fa, branchcodex/physics-character-controller-1064. Querydd8 is available; private0d8/a102/Viewer049a absence does not prevent this public implementation. This resolves the earlier self-imposed sample-adoption wait without changing policy/ABI/metrics/proof gates. Public source/compiled/core-path parity/cost/actual browser numerical acceptance has now executed and passed at cleanf255. Actual public adoption is still required before the downstream host starts. Existing830nativeGO/firstNO-GO and public1064/actual1065 remain distinct. No newIssue needed.

## Executed native public delivery — 2026-10-10

[Native receipt6093307603](https://github.com/barocss/barocss/issues/1064#issuecomment-6093307603) records exact `716e84428bd0f5145b6c6aac9c0a63254b14a5fa` → `92c1f77f81a8edee7a0696454a986ce14fc1a280`, clean measured `f255b3734fe37d5ae8e224bc34b67b6ff2f2c234`, branch `codex/physics-character-controller-1064`.162 owned paths:160 new/2 edited. Package source is unchanged after the measured commit; final child adds saved evidence/exampleREADME only. No query/kernel/types/errorbridge/build/manifest/root/lock edits.

Original affected build and both source/emitted typed consumers pass. Actual Node22.22.0 and Chrome155 source39/0dist and completecompiled0src/18dist pass ALL8 fixed scenes,39 genuine public controls and12 original private-labelled core controls. All1,687states/2,489hitwitnesses/852,432LEtrace bytes independently replay;236,752public-state bytes match the same production core and selected reference. All first/second/control/internal-control records and three raw buffers match Node↔Chrome. Same-graph canonical errors/getter0/copy/rollback/caps/disposal pass. Internal recording is not direct observation of facade calls.

All21 public combined step p95s per graph meet8.33ms after the complete numeric/control/raw gates. Worst Node source0.034458ms/compiled0.037334ms; both Chrome graphs0.100000009ms, with≈0.1ms clock quantization. Actual queries/admission/copied return state included, recording OFF; constructor/oracle/IO/hash outside timing. Both actual numerical tables inspected, warning/error0, owned browser/server closed. Saved artifacts and all first working failures retained. Genuine unresolved-lookahead/public computed numeric/scalar64 guards remain unobserved; labelled internal faults do not claim them.

At the historical native handoff, Issue1064 remained OPEN for adoption. It is now scoped CLOSED after exactec20329c adoption/Root affectedbuild with nativeproof retained; current integrated follow-ups remain pending under674. Current integrated screen/Save/Open/recovery under674 stays separate as merged; integration validation pending after adoption. This is native public Physics acceptance, not actual3DViewer/GPU/FPS/publication. The next existing [1065 host plan6093332192](https://github.com/barocss/barocss/issues/1065#issuecomment-6093332192) and [detailed host page](Physics-Character-Viewer-Host) now specify actual4-object capacity, complete one-to-one bindings, honest capsule/terrain provenance, caller clock and unmeasured screen/lifecycle targets. No new Issue or routine Planner message.

## #1064 public controller code available — 2026-10-10

Exact716e8442→92c1f77f, two commits/162 paths, merged once at **ec20329ce0184530b1e955dc9d0296c890e0fc5e**. All bases and child blobs matched. Public createUprightCapsuleController and six types now exist at the root; the copied14-field state, fixed upright radius.15m/half-line.35m/static0..32 boxes/fixed1/120 step/max240 steps, bounded horizontal movement/step assist and canonical PhysicsError remain. Actual1062 is present. Private830 examples and Viewer980 are not runtime prerequisites. Existing #1065's public-factory code wait is released; its own host clock/3D pixels/play/lifecycle remains separate.

Current Root Node22 library tsc/esbuild passed first0,4.304s/113.1KiB; sibling types.js error bridge remains. Native receipt6093307603 measured eight named scenes/21 trials/Node-Chrome numeric byte parity and bounded p95; it is not a Root cost replay or arbitrary geometry/FPS certificate. First working-verifier SyntaxError and old private NO-GO are preserved. Current Root public runtime/numeric/types/compiled/browser/host flows remain pending. [Root receipt](https://github.com/barocss/barocss/issues/1064#issuecomment-6093851936), [pending scope](https://github.com/barocss/barocss/issues/674#issuecomment-6093851912).

## Scope closure and ready next consumer — 2026-10-10

Issue1064 is scoped CLOSED after actualec20329ce0184530b1e955dc9d0296c890e0fc5e parents24577d90/92c1f77f, exact162 childblobs and currentRoot affectedPhysics buildpass, with the complete author nativeGO retained. [Root receipt](https://github.com/barocss/barocss/issues/1064#issuecomment-6093851936). Status remains **merged; integration validation pending** for unrun currentRoot numeric/raw/cost/browser/editor screen/Save/Open/recovery, explicitly tracked inopen674. Closing native API/codeadoption scope does not report them passed or publish. Existing1065publicdependency is now ready; its actualcapsule mesh/clock/3Dpixels/playback/lifecycle requires its own proof. The previously ready981clothhost was selected first and now has [native real3DhostGO](Physics-Cloth-Viewer-Host), separately awaiting adoption.
