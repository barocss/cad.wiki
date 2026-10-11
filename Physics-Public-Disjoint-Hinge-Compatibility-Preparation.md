> 준비 문서다. [Root 선택 계약](Physics-Public-Disjoint-Hinge-Selected-Preparation)이 아래 초안보다 우선한다. 구현·새 모델 실행·공개 GO는 아직 없다.

# #1489 bounded compatibility and refusal contract draft

Source-only proposal for Root selection. No implementation, import, parser, build, model, reference, World or trial ran. Only this file was written. Authority is immutable `f40123da0eedb19245688557f865e1beb09d47ef`; public promotion starts only after its exact adoption and the final public ABI/phase/reference freeze.

## 1. Authorities and comparison meaning

All paths below are at f401, not the mutable Integration working tree:

- `packages/barocss-physics/src/world.ts`: original public state copy/constructor/step/query/dispose; step priority disposed→dt→MAX_STEPS→parseCommands→single dynamic-hinge command admission; original8-pass contact/projectJoint branch and late reaction checks.
- `src/joints.ts:15–92`: original dense/ID/endpoint/anchor/axis/motor parsing; first endpoint error `joint needs a distinct A and unique dynamic B`; old dynamic count refusal at37; static/fixed and dynamic/fixed dispatch at93 onward.
- `src/dynamic-hinge-joint.ts:24–47`: centred/offset resting admission and axis-only command rule. The offset fixture is absolute Z0; no translation generalization.
- `src/validation.ts:164–201,205–235`: original command and query errors; `src/limits.ts`: dt bounds, MAX_STEPS3600, commands64/angularImpulse100000.
- `examples/physics-scene/dynamic-hinge-motor-probe.mjs`: centred fixture and existing120→command121→strict-cap122 refusal control.
- `examples/physics-scene/joints-probe.mjs`: static fixed, kinematic fixed, static hinge/orbit fixtures and original typed refusal/copy checks.
- `examples/physics-viewer-scene/offset-hinge-demo.js:createWorld`: original offset2/1 fixture, with friction omitted.
- `examples/physics-rigid-hinge-velocity-world-reference/fixture.mjs` and `native-controls.mjs`: original4/2 literal, commands/query/data recipes and already measured private controls. Their private observer/getDiagnostics/hidden snapshot are NOT new public APIs.

For each selected legacy case, compare a separately bundled immutable original public factory against the new public factory, under one named runtime/graph. This is implementation compatibility, not an independent physical oracle. Compare full accepted public fields/raw bits in submitted order and exact known code/message at the first refusal. Each factory's error is checked against its own PhysicsError constructor. Do not demand constructor equality across independent bundles. Freeze original transitive blobs/compiled identities and the comparator before calls; no imports from a missing archived1279 prefix.

## 2. Exact legacy fixtures (no broad old campaign)

Shorthand S(id,kind,r,p): sphere radius r, position p, restitution0. Dynamic adds mass1/velocity[0,0,0]; orientation/omega/friction OMITTED as in original probes (parser defaults apply). Static/kinematic has no mass/velocity. All constructors are fresh, with no optional scene/contact/broadphase/CCD/filter fields.

| Case | Exact input and bounded sequence | Required expected meaning |
|---|---|---|
| LC centred dynamic hinge | dt1/120,gravity0; S(part:a,dynamic,.1,0),S(part:b,dynamic,.1,0); joint:pair hinge A/B, anchors0/0,+Z,limits[-.51,.51], motor{speed.5,impulse.0001,reaction.0005}.120 empty steps; step121 B angularImpulse[0,0,.01]; step122 empty. | Original source probe expects121accepted then NUMERIC_LIMIT/`joint:pair exceeded motor reaction limit`, accepted121 retained. Compare all legacy/new states0..121 and refusal; do not substitute the new paired law here. This existing command/cap recipe is a compatibility control, not new4/2 angular GO. |
| LO offset dynamic hinge | dt1/120,gravity0; S(part:a,dynamic,.1,[-.1,0,0]),S(part:b,dynamic,.1,[.1,0,0]); joint:hinge anchors[.1,0,0]/[-.1,0,0],+Z,limits[-.8,.8],motor{.5,.0001,.01}.2 empty steps. | Compare original8-pass projection/motor/report/raw output. No translatedZ1 single-pair admission, new coupling or angular-command inference. |
| LDF centred dynamic fixed | dt1/120,gravity0; same centred two spheres; joint:fixed dynamic A/B, anchors0/0. Step1 B angularImpulse[0,.0001,0], step2 empty. | Compare actual original/new first outcome and complete returned/refused prefix. Source admits the command domain; a physical RETURN is not preclaimed here. If original refuses, preserve/classify that exact refusal and stop both prefixes. No new hinge axis filter may intercept the old fixed branch. |
| LSF static fixed | dt1/120,gravity[0,-9.81,0]; S(fixture:anchor,static,.1,0),S(part:held,dynamic,.1,0); joint:fixed A/B, anchors0/0.2 empty steps. | Same original/new support/reaction state and connected-pair collision exclusion; all output/clock bits compared. No independent calibrated force claim. |
| LSH static offset hinge | dt1/60,gravity0; S(fixture:anchor,static,.1,0),S(part:held,dynamic,1,[1,0,0]); joint:hinge A/B,anchors0/[-1,0,0],+Z,limits[-.5,.5],motor omitted. Step1 B angularImpulse[0,0,.4], step2 empty. | Original source probe supplies this admitted orbit recipe. Compare complete old/new output, not a new numerical prediction or40-step stop campaign. |
| LKF kinematic fixed | dt1/60,gravity0; S(fixture:anchor,kinematic,.1,0),S(part:held,dynamic,.1,0); same fixed joint.1 step with kinematicTarget A.positionM[.1,0,0]. | Preserve old target-command routing and projection/free ordering. Do not extend kinematic input to new4/2. |

Maximum per factory: six constructors,131 step attempts (122+2+2+2+2+1). Original+new comparison therefore12constructors/262step attempts per graph; prefixes stop at their first unexpected outcome. No extra warm/timing/full old1200 replay. Ordinary source and genuine compiled new graphs repeat this SAME fixed population; graph counts remain separate. Existing120/40/30-step probes are not run wholesale.

## 3. NEW4/2 command policy and checkpoint

Select original HINGE2 literal only for this control World: four IDs/order pairA0,pairB0,pairA1,pairB1; hinges0/1; all exact f401fixture values. One empty setup step must independently qualify and establish accepted checkpoint S1. If it does not return/qualify, stop the controls; do not fall back to cursor0.

Root-selected priority: original global parseCommands → original axis-only admission for each component in the frozen component order → reject any nonempty admitted action map → no staged motor/free/contact/projection/report work. Thus force/impulse/off-axis use the existing INVALID_COMMAND message; valid axis torque/angularImpulse (even a zero vector) use the selected NEW literal `disjoint hinge profile supports empty commands only` with INVALID_COMMAND. This is a new branch contract, not an existing public error. No angular support follows from the private f401 controls or the parser domain.

Per-pair cases, all on S1 (12 attempts):

| Command for each i=0,1 | Exact expected error |
|---|---|
| force A_i,forceN[0,0,0] |INVALID_COMMAND / `dynamic hinge admits axis-aligned angular commands only`|
| impulse B_i,impulseNs[0,0,0] |same|
| torque A_i,torqueNm[.001,0,0] |same|
| angularImpulse B_i,angularImpulseNms[.001,0,0] |same|
| torque A_i,torqueNm[0,0,.001] |INVALID_COMMAND / selected NEW_EMPTY_COMMAND literal|
| angularImpulse B_i,angularImpulseNms[0,0,.001] |same new literal|

Eight structural/precedence attempts, also on S1:

1. step(1/100,null): INVALID_STEP / `step must equal configured fixedStepSeconds`.
2. step(dt,null): INVALID_COMMAND / `commands must be a dense array of at most 64`.
3. step(dt,Array(1) hole): same dense-array error.
4. angularImpulse record missing bodyId: INVALID_COMMAND / `command 0 has unsupported fields`.
5. two angularImpulse records B1,[0,0,.001]: INVALID_COMMAND / `duplicate angularImpulse command for pairB1`.
6. force missing,[0,0,0]: INVALID_COMMAND / `command 0 targets an unknown or unsupported body`.
7. angularImpulse B1,[0,0,NaN]: INVALID_COMMAND / `command 0.angularImpulseNms must have finite components within ±100000`.
8. valid axis angularImpulse B0,[0,0,.001] THEN force missing,[0,0,0]: INVALID_COMMAND / `command 1 targets an unknown or unsupported body`. Parse-all failure precedes the new empty-command rule and any mutation.

Three unknown identity attempts: angularImpulse B1 with an ordinary three-element vector whose own enumerable index0 getter throws respectively Error('1489-vector-marker'), object{marker:'1489-vector-marker'}, or null. Original commandVector reads indices after its shape check. Preserve the actual emerged value by identity, with S1/raw/cursor retained and no model call. Record safe marker kind/identity boolean only; do not serialize arbitrary thrown payload. This tests the existing public input boundary, not a new observer/solver injection. Do not claim getter-free vector reads or cure inherited typed-Proxy reflection behavior.

All23 refusals retain S1. One subsequent empty recovery step must independently qualify from S1 and advance to2. No command queue/replay. NEW4/2 small-control counts:1constructor;1setup+23refusals+1recovery=25pre-dispose step attempts; one disposed step below makes26. Required setup/recovery are2successful numerical calls, not23command-model tests. Actual prefix counts are preserved if any gate stops early.

## 4. Copies, queries, event domain and disposal

On the same NEW4/2 World:

- Constructor copy: after construction mutate caller body0 position and caller hinge0 motor speed to99; keep an independent original config for reference. Initial getState stays unchanged.
- On S1 mutate a getState result and setup step result: body shape/position/velocity/q/omega/inertia, both joint vectors/angles/motor report, pairStats, and append caller-only contacts/events/ccdHits. Fresh public state/raw is unchanged; independently copied branches do not alias. No public diagnostics/observer/hidden snapshot is added.
- Positive queries4: overlapSphere([0,0,i],radius.2) for i0/1 yields sorted own pair IDs; rays origin[-2,0,i],direction[1,0,0],maxDistance4 yield nearest A_i. Distance is checked from actual accepted sphere state/unchanged query definition, not hardcoded1.8.
- Negative queries3: overlap(null)→INVALID_QUERY/`query must be a plain object`; overlap radius0→`radiusM must be finite and in [0.0001, 1000]`; ray direction[1,1,0]→`direction must be a unit 3-vector`. Each retains S1 and invokes no physical phase.
- Empty contacts/events/ccdHits and original32/32/0 pairStats are recorded on accepted NEW4/2 steps. Connected pairs remain excluded. Actual cross-pair hit/touch after the original8contact passes must refuse with the Root-selected NUMERIC_LIMIT/`disjoint hinge contact profile is unsupported`, separately from the private f401message. Do not promote resolved joint/contact interaction.
- Dispose twice (2calls). Then getState, step(1/100,null), overlap(null),raycast(null) each throw DISPOSED/`world is disposed`, before any argument validation or phase. Counts: getter1,step1,queries2 post-disposal. No submissions/setters or resurrected state.

Total NEW4/2 queries9; disposal2; other getter/copy calls are counted at actual invocation in the ledger, not converted to physical steps. This no-contact profile has empty activePairs/persistentPoints and zero sleep counters. Public getState equality proves public rollback only; it does not prove nonempty hidden-cache rollback. Static/fixed/connected legacy events are also empty. No extra interacting-contact fixture is added here.

## 5. Strict cap proof boundary

There is no honest known public NEW4/2 cap-trigger with the original reaction.01 and emptycommands-only fixture. Do not lower reaction caps, mutate internal accepted state, enable rejected angular commands, add public hooks or relabel private phase faults as a public World failure.

- Genuine public strict-cap rollback: the LC legacy121→122 recipe above, exact NUMERIC_LIMIT/`joint:pair exceeded motor reaction limit` and complete accepted121 public/raw retention.
- Direct OWNED-INTERNAL guard controls only: per hinge0/hinge1 a report vector[0,0,.01] at cap.01 must pass; vector[0,0,.010000000000000002] must reject with NUMERIC_LIMIT/`<jointId> exceeded motor reaction limit` (4guard invocations). Two ordered report-array cases: both above cap rejects hinge0 first; hinge0 exactly equal/hinge1 above rejects hinge1 (2invocations). Total6internal cap guards, World constructors/steps0. Exact helper entry/compiled path is still a Root before-code selection; no new package public export is implied.
- Synthetic late phase failure/application/transaction checks may use only explicitly owned internal functions and caller-owned copied working data. They prove that internal seam, not an executed public rollback branch. Public numeric rollback evidence here is LC. Source must show NEW4/2 commit remains after original result/new validation/both caps; unseen numeric failure branches remain unmeasured.

Public original MAX_STEPS3600 guard and priority remain unchanged. Do not assert step1201 refuses from a1200-main campaign or claim unmeasured steps1201..3600 are quantitatively qualified. No3600-step limit reach or accepted-cursor setter is added by these controls.

## 6. Structural refusals and variants — first-error caveats

Constructor control input overlap must specify the first structural failure:

- Duplicate B: set hinge1.aId=pairA0 and bId=pairB0 (same endpoints as hinge0); original endpoint rule gives INVALID_CONFIG/`joint needs a distinct A and unique dynamic B` before a new component error.
- Shared A with distinct B: hinge1.aId=pairA0,bId=pairB1 AND anchorBLocalM=[-.1,0,-1], preserving initial anchor coincidence. Root selects unsupported structure/physical profile rejection as INVALID_CONFIG/`dynamic pair supports one joint between two dynamic spheres`. Without that anchor edit, the first new-candidate structural error is `initial joint anchors must coincide`, so do not claim the disjoint guard was reached. Original f4014/2 parsing would have refused earlier at the dynamic-pair restriction; the deeper new-candidate order is a new contract, not legacy error-order parity.

These two constructors create no accepted World. Other new4/2 profile/membership/config errors belong to the sibling admission matrix and must be merged into the final population count once, not duplicated here.

Arbitrary valid IDs/order are NOT GO from native f401. Freeze one rename and one permutation as separately classified variants, preserving physical roles/reports and mapping input-order versus role-order raw streams. Their independent phase/model qualification belongs to the primary qualification contract, outside the control counts above. No general translations/axes/masses/graphs claim.

## 7. Ledger before code

Each graph writes {graph,originalFactorySourcePins,newFactorySourcePins,emittedPins,fixtureId,caseId,inputRecipe,kind,declaredCalls,reachedCalls,outcome,error,acceptedCursorBefore/After,publicStateBefore/After,rawLocators,negativeZeroPaths,copyChecks}. kind is LEGACY_COMPATIBILITY, PUBLIC_ADMISSION_REFUSAL, PUBLIC_UNKNOWN_IDENTITY, PUBLIC_QUALIFIED_EMPTY_STEP, INTERNAL_CAP_GUARD or INTERNAL_PHASE_GUARD. Known errors require exact respective constructor/code/message; unknown records contain no payload. Raw13 is position3/velocity3/q4/omega3 in submitted body order, F64LE. Body/joint maps and full-state hashes accompany raw arrays; JSON alone cannot preserve−0.

Keep logical cases, actual original/new constructors, actual World step attempts, accepted/refused counts, query/getter/dispose calls and internal guard calls separate. Maximum control population per new graph: legacy12constructors/262steps; NEW4/2 1constructor/26steps/9queries/2disposals; structural overlap2constructor refusals; cap6internal invocations. Thus15constructor attempts and288World step attempts (including original compatibility factory), before any primary1200 trace/rename/permutation campaign. If LDF/any setup stops early, persist actual reached prefix and do not fill the counts or replay it to force totals.

No public observer, snapshot restore, hidden state setter, extra physics law, shifted old API domain or material/cap/tolerance change follows from this draft. Root has selected the empty-command/contact/profile literals and existing public clock guard. The internal guard seam and final exact source/reference/call ledger remain before-code pins. This is a bounded regression population, not a full legacy suite, timing campaign or public new-command GO.

## Root cleanup 계수 보완

선택한 SOURCE·compiled 제어의 명시적 dispose4회와 별도로, 두 graph의 legacy24개 World와 세 graph의 main/변형9개 World를 각각 종료한다. 정상 완료시 cleanup33회+명시적4회=37회다. 조기 실패시 실제 생성/종료와 secondary cleanup 오류를 따로 기록한다. 숫자는 계획이며 실행 결과가 아니다.
