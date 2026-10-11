> 준비 문서다. [Root 선택 계약](Physics-Public-Disjoint-Hinge-Selected-Preparation)이 아래 초안보다 우선한다. 구현·새 모델 실행·공개 GO는 아직 없다.

# #1489 proposed public HINGE2 admission and ABI

Status: SOURCE-ONLY proposal. Integration38e3dc has no f401 ancestry. No implementation, parser, build, model, reference or browser execution was performed. Physical law authority is immutable native f40123da0eedb19245688557f865e1beb09d47ef. Original input GO, renamed-ID GO and input-permutation GO are separate acceptance claims; the latter two are UNMEASURED.

Source root below: `/Users/user/.codex/worktrees/physics-hinge-world-1179/barocss`.

## 1. Public ABI remains renderer-neutral

Retain `createPhysicsWorld(config: PhysicsWorldConfig): PhysicsWorld` exported by `packages/barocss-physics/src/index.ts`. Methods remain `getState()`, `step(dt, commands=[])`, `overlapSphere(query)`, `raycast(query)`, `dispose()`. No Viewer imports, rendering units, special fixture constructor, public observer, diagnostic getter or snapshot setter is required.

`PhysicsState` stays exactly `{stepIndex,timeSeconds,bodies,contacts,events,joints,ccdHits,pairStats}`. Copy all nested vectors, shapes and reports as current `world.ts:19-39`. Bodies remain in caller body order; joints remain in caller joint order. ID strings are caller identity. Do not rewrite them to archived fixture names. Initial reports retain angle0, motorImpulse0 and zero impulse vectors. Accepted report angle is motor memory; raw quaternion angle never replaces it.

Existing public ceilings are unchanged: default bodies1..32, large mode1..64, joints0..8, commands0..64, maximum3600 accepted steps, configured dt[1/240,1/30]. These ceilings do not imply general multi-hinge support. The new branch below has exactly4 bodies and2 joints and dt1/120. Its planned quality qualification is1200 accepted empty-command steps per graph. Refusal controls do not prove all admitted commands succeed.

## 2. Proposed structural branch

Select by validated structure and values, NEVER by string IDs. Exactly4 dynamic spheres and2 hinge joints must form two disjoint edges covering every body once. Each edge has configured A at x=-.1 and B at x=.1; reversing A/B is unsupported. One component occupies z=0 and one z=1. There is no arbitrary translation, rotation, reflection, scaling, added body or connected joint graph.

Required numeric values (exact binary64 equality, not new near thresholds):

| Field | Required value |
|---|---|
| fixedStepSeconds / gravityMps2 | 1/120 / [0,0,0] |
| positions | A[-.1,0,z], B[.1,0,z], z in {0,1}, one component each |
| kind / sphere radiusM / massKg | dynamic / .1 / 1 |
| restitution / friction | 0 / {static:1,dynamic:.7} |
| initial velocity / angular velocity | [0,0,0] / [0,0,0] |
| initial orientation | identity [0,0,0,1] after original body parser |
| anchorALocalM / anchorBLocalM | [.1,0,0] / [-.1,0,0] |
| axisWorld / limitRad | [0,0,1] / [-.8,.8] |
| motor | {targetSpeedRadps:.5,maxImpulseNms:.0001,maxReactionNms:.01} |

Native `profile.ts:15-25,28-54,96-100` supplies these physical values. It currently also fixes fixture IDs/order; replacing only identity/order admission is the proposed #1489 change. Signed zero passes original numeric equality, retains its raw input bits where the original operations preserve them, and must not be silently string-normalized.

Allowed public world keys remain the existing type keys. For the new branch, `broadPhase`, `contactMode`, `sceneMode` must be ABSENT, including otherwise valid public modes. Bodies use original dynamic allowed fields: id,kind,shape,positionM,velocityMps,massKg,restitution,orientation,angularVelocityRadps,inertiaKgM2,friction,ccd. For this branch inertiaKgM2 and ccd must be ABSENT; collisionFilter/sensor are already rejected by original default dynamic parsing. No new inertiaDiagonal field. Friction is required to obtain1/.7; omission originally gives0/0 and fails this branch. Orientation may be omitted (original identity default); angularVelocity may be omitted (original zero default). Explicit orientation is parsed/normalized by the unchanged original quaternion parser and must yield exact identity. This representation allowance is inherited native parsed-value behavior, not a new rotation allowance. Explicit angularVelocity must parse to zero. Required velocityMps remains present. Dense body/joint arrays and dense joint vectors stay mandatory. IDs satisfy existing valid identifier rule and original uniqueness/reference rules, but there is no fixture-name whitelist.

Unsupported4/2 inputs fall back to the original joint rejection unless an earlier original config/body error already applies. Proposed retained error: `INVALID_CONFIG / dynamic pair supports one joint between two dynamic spheres`. No automatic repair, recentering, body sort in returned state, q normalization beyond the original parser, or parameter substitution.

## 3. Component and index mapping

After validating shape/values, form immutable descriptors sorted by geometric z, not IDs or submitted order:

`Component = {ordinal:0|1, z:0|1, aGlobalIndex,bGlobalIndex,jointInputIndex}`.

Ordinal0 is Z0, ordinal1 is Z1; A/B follows validated configured endpoints. Local provider slots are A=0,B=1. Keep inverse mapping for every writeback, joint report, command target and accepted-angle lookup. Configuration references, caller arrays and vectors are not retained as mutable aliases.

Motor/projection/report run ordinal0 then1. Each pair's prior joint report is copied from `source.joints[jointInputIndex]`; its accepted angle is the same report memory. The pair carrier uses copied POSTCONTACT bodies and actual prior accepted report, source step/time, empty contacts/events/CCD and zero pairStats as declared provider-envelope metadata. It does not invent previous J/K/motor values. Outputs write into matching global body and joint indices. Product core must accept slot-based parameters; do not import example helpers that require literal IDs or embed fixture strings in production code.

Canonical body operation sequence is role order A0,B0,A1,B1, mapped to globals. Canonical cross-pair traversal reproduces measured native ordering `(A0,A1),(A0,B1),(A1,B0),(B0,B1)` each of8 passes. These are role labels only. Connected pairs are excluded. This avoids IDs changing traversal. Actual public IDs label contact/query/event results; existing query sorting and ray equal-distance ID tie behavior remain unchanged. Contacts/events are empty on the qualified trajectory; do not claim arbitrary contact ordering parity from it.

## 4. Phase and transaction contract

Source → angular commands once per body → original motor once per component from accepted report angle → original FREE once per body → original contact passes8 → #1349 pose/velocity projection once per component → report once per component → validate → strict cap → one atomic commit.

Do not run the detached advance API that repeats motor/FREE. POSTCONTACT is projection/report baseline; FREE remains a separate energy/work frame. Public legacy `world.ts:258-263` projects inside each contact pass; merely widening its parser would NOT adopt the measured law.

Critical native result domain: `stages.ts:126-131` refuses after contact stage if ANY cross-pair detector hit occurred. Keep this no-cross-contact refusal domain in the new public branch. Accepting a solved cross-contact result would add unqualified coupling. Root must freeze a public message for this NEW result refusal before code; do not leak a message claiming a private API or claim this domain is a generic rigid solver. Suggested literal: `NUMERIC_LIMIT / disjoint hinge contact profile is unsupported` (PROPOSED, not existing public error).

Keep original full-body bounds/quaternion/finite result validation, parent physical gates and strict reaction norm>.01 refusal. Cap is report correction magnitude, not a force-load calibration. Signed motor midpoint work may be negative; KE and projection objective stay nonnegative. No cap/fixture/tolerance retuning.

Every refusal retains bodies, joint memory, contacts/events/CCD, pairStats, active-pair cache, persistent-point cache, sleep counters, step cursor and all accepted diagnostics if internally retained. Commands are per step, not queued. Unknown thrown values propagate unchanged; do not inspect arbitrary payloads or map them to a safe PhysicsError. Known PhysicsErrors retain actual identity/code/message. Dispose is idempotent; all other methods then throw existing `DISPOSED / world is disposed`.

Private qualification hooks hold SOURCE/ANGULAR/MOTOR/FREE/POSTCONTACT/PROJECTED frames, pair progress/counters/report/work/certificates, and complete transaction snapshots. They do not enlarge `PhysicsState` or become a renderer dependency. Public getState/step results contain only accepted data.

## 5. Admission and failure priority; legacy compatibility

1. Preserve original world object/allowed-field/mode checks, dt/gravity/body cap and original parseBody errors in caller order.
2. Preserve at-least-one-dynamic and duplicate-body-ID checks.
3. Retain original joint checks that PRECEDE the2/1 restriction: dense joint array, kind/allowed fields, joint ID and A/B references. For an eligible structural4/2 extension, validate the remaining original anchor/vector/axis/limit/motor rules and exact selected physical values. For unsupported structural4/2 variants, retain the old restriction error; the original parser rejected them BEFORE anchor/vector/motor checks. Do not claim old malformed-anchor errors existed for4/2 inputs. Root must pin the extension's negative-input priority table before implementation because bypassing parseJoints can otherwise shift this boundary.
4. Exact qualifying4/2 uses new canonical branch. All other configs use original parseJoints/admitDynamicHingeScene and legacy world law unchanged.
5. step: disposed → exact configured dt → maximum steps → original parseCommands once → per-component axis command admission ordinal0then1 → calculation → original/parent result checks → cap ordinal0then1 → commit.

Existing2/1 support must NOT be narrowed: both spheres with coincident transformed anchors<=1e-6, centered resting pair with local anchors exactly zero and positions within1e-9 OR existing specific offset Z0 pair; zero gravity/initial v/omega and near-identity q; original unit-axis/limit/motor bounds. Preserve old centered mass/radius/material ranges, original repeated projector semantics, error messages and fixed/static/kinematic modes. New branch must not silently reroute an existing2/1 input through the new law.

New4/2 first applies original parser limits and axis-only checks for BOTH components, then refuses every nonempty command with INVALID_COMMAND / `disjoint hinge profile supports empty commands only`. Any force/impulse presence is rejected, even a zero vector. Invalid body target, duplicate command, sparse/nonfinite command and original bounds retain errors before calculation. Endpoint command acceptance can be followed by numerical movement/cap refusal; admission is not GO.

## 6. Required acceptance, not measured yet

Baseline exact original input; same physical input with valid renamed IDs; same input with body/joint permutation. Compare by immutable geometric-role mapping while separately proving public output caller order, actual labels, command targeting, prior-report mapping, copy/rollback/query semantics and complete reached-stage call counts. Native/archive evidence is input-only reference authority, not an execution of the proposed public branch. Reuse original physical values/law/gates without tuning. Preserve original single-pair acceptance and refusal cases through unchanged public path. No arbitrary translation/rotation/mass/material, connected graphs, cross-contact, extra shapes, gravity, CCD, large-mode or general load guarantee follows from these cases.
