# Physics upright capsule query contract

Updated: 2026-10-10. Owner: Physics. Delivery: [CHARACTER-01 #1062](https://github.com/barocss/barocss/issues/1062), parent [#830](https://github.com/barocss/barocss/issues/830). **Stage: code adopted; merged; integration validation pending.** [Exact merge49372f48](https://github.com/barocss/barocss/issues/1062#issuecomment-6092454328) adopts native dd8ff339 once, with all82changed blobs exact. Native public acceptance is retained; current merged-head checks are pending, and no publication is claimed.

## Outcome and start condition

A developer copies a small static box scene, then asks whether the fixed upright capsule meets a box during one requested displacement. The query returns a contact estimate or no hit. It never moves a Physics body. This supplies the missing geometry needed by later [controller #1064](https://github.com/barocss/barocss/issues/1064); that controller must establish its own movement, grounding and step policy. [Actual Viewer host #1065](https://github.com/barocss/barocss/issues/1065) follows adopted controller fields.

The selected private reference has passed [original22 exact-query cases](https://github.com/barocss/barocss/issues/830#issuecomment-6087042633) and [nine distinct translation cases](https://github.com/barocss/barocss/issues/830#issuecomment-6087433805). Required actual code adoption ends at `800f77f1fe0b00c5b957753caf9212ec00e10e54`, retaining its exact source and native receipts. [#1022](https://github.com/barocss/barocss/issues/1022) compiled PhysicsError identity at `37ab94e0cc60b57bcdae2ad016b9507ad5dd4336` must also be present before the public compiled consumer qualifies. Pending current Integration screen/Save/Open/recovery alone is a follow-up under latest [#674](https://github.com/barocss/barocss/issues/674), not a code dependency. Actual code, model and ownership remain required.

Both dependencies are now available: #1022 native37ab was merged at2f3fca83, then the unadopted #830 bc38→800f aggregate once at8a751f55. All17 and117 native changed blobs respectively match their exact merge trees. Current integrated validation is pending. [Implementation start6090890555](https://github.com/barocss/barocss/issues/1062#issuecomment-6090890555) records isolated branch codex/physics-capsule-query-1062 and exact parent8a751f55 before code. Do not substitute an OPEN/CLOSED label, a planned export or an unrun browser driver for actual adoption. The first implementation must state its exact Integration parent and isolated candidate branch before code.

## First profile and units

Profile `upright-capsule-box-v1`, version 1:

| Quantity | Contract |
|---|---|
| Coordinates | Right-handed XYZ, capsule upright along world Y; no CAD/Viewer conversion inside query |
| Capsule | Radius 0.15 m; centreline half-length 0.35 m; total height 1 m; fixed by profile |
| Static scene | 0..32 boxes, unique stable IDs, immutable copied geometry |
| Box centre | Each original component within [-10,10] m |
| Box half extents | Each original component within [0.0001,5] m |
| Box rotation | Original XYZW, each component within [-1,1], norm differs from1 by at most1e-12; do not normalize stored values |
| Query centre | Each component within [-5,5] m at start |
| Displacement | Euclidean norm at most2 m, including exactly zero; no velocity or elapsed time implied |
| Normal | Dimensionless unit world vector from box to capsule |
| Contact fraction | Dimensionless estimate in [0,1] of requested displacement |
| Points | World metres; capsule segment point and box witness point |
| Iteration cap | 64 advancement iterations per eligible geometry group |

All values are finite original JavaScript numbers. Retain original Float64 values and signed zero in scene snapshots, input copies and returned numeric fields. No mesh, arbitrary capsule orientation, variable radius, dynamic obstacle, CAD surface collision or collision filter is admitted by this profile. A rotated box is permitted by the numeric bounds; the measured capacity cases use identity quaternions. Geometric admission is not a universal performance or certified CCD claim.

## Selected root API

Use the existing `@barocss/physics` root entry. A new manifest subpath is unnecessary for this first consumer. Root source defaults and full published compiled/type maps remain unchanged. Normal workspace use still needs a TypeScript transformer; this does not promise bare Node can load raw TypeScript.

```ts
import type { Vec3, Quat } from '@barocss/physics';
// Planned root exports are createUprightCapsuleQuery and the interfaces below.

export interface CapsuleQueryBoxV1 {
  id: string;
  centerM: Vec3;
  halfExtentsM: Vec3;
  orientationXYZW: Quat;
}
export interface CapsuleQuerySceneV1 {
  version: 1;
  profile: 'upright-capsule-box-v1';
  revision: string;
  boxes: CapsuleQueryBoxV1[];
}
export interface CapsuleSweepInputV1 {
  revision: string;
  centerM: Vec3;
  displacementM: Vec3;
  excludeId: string | null;
}
export interface CapsuleSweepHitV1 {
  bodyId: string;
  toiFraction: number;
  normalFixtureToCapsule: Vec3;
  pointM: Vec3;
  segmentPointM: Vec3;
  iterations: number;
}
export interface UprightCapsuleQuery {
  sweep(input: CapsuleSweepInputV1): CapsuleSweepHitV1 | null;
  getSnapshot(): CapsuleQuerySceneV1;
  dispose(): void;
}
// Selected factory signature, not an existing export:
export declare function createUprightCapsuleQuery(scene: CapsuleQuerySceneV1): UprightCapsuleQuery;
```

`Vec3` and `Quat` are the existing Physics number tuples. All record fields shown are mandatory own data properties, with no extra or symbol fields. Accept ordinary same-realm Object.prototype records and dense ordinary Array.prototype arrays with data indices; refuse typed arrays, sparse arrays, subclasses and accessors. Ordinary getter values are never evaluated. Reflective proxy traps cannot be promised absent; malformed reflection failures must become the stated PhysicsError and retain this object's copied data. Caller-side trap effects are not query state.

IDs and revision use the existing private reference token grammar: ASCII `[A-Za-z0-9_][A-Za-z0-9_.:-]{0,63}`. Revision is opaque exact equality, not a timestamp, hash or global registry. The scene producer assigns a new revision when geometry changes; a new query object owns each copied scene. No update/replace/import-state method is added. `excludeId` is null or one known box ID. The capsule is not silently inserted into the box scene; a nonexistent actor ID is not a valid exclusion.

The returned `bodyId` is the original static source ID, not a new native CAD identity. `iterations` counts only the selected scalar hit's advancement iterations, not all query work or a cost estimate. Contact points are tolerance-qualified witnesses; `segmentPointM` is a point on the capsule centreline, not its surface. No private callback, grouping key or work-count diagnostics are public API.

## Query behavior and copies

1. Validate and copy the complete scene before a factory succeeds. No world state or external source is changed.
2. Each sweep validates and copies the complete query. Revision must equal this scene. It reads the immutable scene and leaves it unchanged on success or refusal.
3. Exact original 10-value centre/extent/XYZW geometry may share one calculation. Preserve every original box, source order, ID and numeric bit. Different original bits stay distinct; different world poses are not interchangeable.
4. Evaluate every eligible group before returning a hit. No earlier hit may hide an initial overlap in a later box. A numeric or iteration refusal aborts the whole query. Do not return partial hits.
5. Choose the minimum fraction over all eligible hits. Select lexicographically smallest eligible original ID among hits within1e-9 of that global minimum. Return that selected hit's own fraction, normal and witnesses; do not mix fields from different hits.
6. Return `null` only if every eligible group resolves to clear. An empty scene, or excluding the only box, is clear.
7. Touch within the original1e-12 m initial tolerance returns fraction0, even for zero, parallel or away displacement. Initial penetration deeper than1e-12 m refuses; it is not a depenetration result. Later controller code must handle touch behavior explicitly.
8. Keep the selected native scalar terminal gap1e-14 m, 100 segment minimization passes and cap64. Port the demonstrated arithmetic without normalizing stored quaternions or changing these values. Any future kernel change needs its own reference proof.
9. Return fresh copies of every numeric tuple and scene array. Input mutation, output mutation or another query object cannot change this object's future outputs. Do not cache prior query hits across calls or revisions.
10. Dispose is idempotent. After dispose, sweep/getSnapshot throw DISPOSED before inspecting inputs. Separate objects continue to work; no global state is shared.

No stepping, clock, GPU state, movement command, wall-slide, grounding, slope refusal, headroom, step-up or save format is added here. The controller and Viewer Issues own those later contracts.

## Typed errors and precedence

Use the existing canonical `PhysicsError`; do not create another bundled constructor or export the research SweepRefusal. Add only `INITIAL_OVERLAP` and `ITERATION_LIMIT` to its existing code union. Existing callers' codes and rigid behavior stay intact.

| Failure | PhysicsError.code |
|---|---|
| Invalid factory record/version/profile/scene/limits/IDs | INVALID_CONFIG |
| Invalid sweep record/tuples/limits/unknown exclusion | INVALID_QUERY |
| Well-formed revision differs from copied scene | STALE_SNAPSHOT |
| Initial overlap in an eligible box | INITIAL_OVERLAP |
| Scalar cap exhausted or cannot make progress | ITERATION_LIMIT |
| Nonfinite/crossed-contact/unresolved-normal calculation | NUMERIC_LIMIT |
| Sweep/getSnapshot after dispose | DISPOSED |

Message text helps diagnosis; `name` is PhysicsError and `code` is the stable decision field. Preserve private first-failure messages in evidence; public error class/name/code mapping is explicit and need not equal the old research class. After dispose, DISPOSED wins. Otherwise perform complete structural and numeric admission before semantic revision/exclusion checks, then geometry in original group order. Invalid data cannot be hidden by an otherwise stale revision. After well-formed admission, check revision first, then known exclusion: a stale revision plus a well-formed but unknown excludeId yields STALE_SNAPSHOT. A malformed excludeId or invalid numeric tuple yields INVALID_QUERY before that semantic check. If multiple geometry refusals exist, report the first encountered refusal; no successful prefix is committed.

Actual caller refusals must test the public factory/query. Internal small-cap or fault controls may verify numeric guards, but must be labelled internal. Do not claim a genuine public cap64 failure was observed merely because a research cap1 control passed. No public cap override is exposed.

## Ownership and modules

Only Physics-owned paths:

| Path | Responsibility |
|---|---|
| src/capsule-query.ts | Small public facade/factory export |
| src/capsule-query-error.ts | Internal canonical root error bridge, frozen in [addendum6091979050](https://github.com/barocss/barocss/issues/1062#issuecomment-6091979050); preserves existing literal build external |
| src/capsule-query/types.ts | New DTOs and interface |
| src/capsule-query/profile.ts | Fixed profile limits and constants |
| src/capsule-query/admission.ts | Record/array/value checks and copies |
| src/capsule-query/geometry.ts | Ported segment/box witness and rotations |
| src/capsule-query/sweep.ts | Scalar advancement and error mapping |
| src/capsule-query/snapshot.ts | Copied groups, all-group selection, lifecycle |
| src/types.ts and src/index.ts | Two error codes and root API/type exports |
| Physics README | Public units/support/error/example contract |
| NEW examples/physics-capsule-query-scene/** | Public source/compiled short consumer and independent verification artifacts |

All src paths are under packages/barocss-physics. Product modules never import examples or copy the independent oracle into the candidate. Use functions for stateless math and admission; keep lifecycle state small. No root/lock/package manifest/build command/GPU/Viewer/CAD/shared Integration edits. If a provider or build change is actually required, record that concrete dependency before changing scope. #1022 already provides the required root canonical-error build behavior.

## Executed evidence versus delivery gates

**Executed private proof:** selected original22 and distinct9 query profiles; unchanged grouped scalar, original bits/IDs/error/repeat/copy controls, independent Hamilton/piecewise/analytic references and actual numerical browser table. Distinct32 Node p95 max1.130709 ms; Chrome named-profile max1.599999994 ms. Earlier ungrouped3.506584 ms failure remains recorded. This evidence does not execute the proposed public wrapper, typed admission or source/compiled exports.

**Native delivery acceptance qualified in receipt6092219861; final query adoption remains pending:**

- [x] Exact adopted parents, isolated Physics branch and owned paths recorded before code.
- [x] Original affected Physics build succeeds. Emitted root declarations export the new API/types. Existing public entries retain their source defaults and compiled/type maps.
- [x] Actual ordinary workspace source consumer and explicit full compiled public consumer import by package name. Audit source/dist resolution; no source aliases, custom condition or half-source compiled graph.
- [x] Actual public short flow: construct scene, read copied snapshot, sweep, mutate caller input/output, repeat, reject stale/malformed/initial overlap, dispose twice, reject disposed query, create a fresh equivalent object. Two objects remain independent.
- [x] All31 named native fixtures:20 hits,8 clear,3 initial-overlap refusals. Compare explicitly mapped public fields with selected private original bytes/IDs and independent analytic/reference outputs. For errors verify the public mapping above; do not compare public class names to research names.
- [x] Complete first/final observation and raw LE manifests retain source/query/output numeric bits, exact ID/version/profile/revision/error sidecars, SHA256, independent complete decode and repeats. Preserve first failures; no input or acceptance retune after a failure.
- [x] Original copy/refusal/signed-zero/quaternion/global-minimum/exclusion/last-overlap controls port to the public entry, with complete accepted-source retention. New strict DTO fields/array prototypes are explicitly tested.
- [x] Canonical Node and actual Chromium public query cost:28 accepted named cases, one full warmup each, then three serial100-query trials/case, every p95 <=2 ms. Include complete public admission/group/scalar/output mapping/copies. Save samples, median/spread and clock resolution; construction/oracle/hash/IO separately. No arbitrary32 latency promise or GPU/FPS claim.
- [x] In each separately loaded source or compiled provider graph, genuine public caller errors are instanceof that graph's root PhysicsError export and use its canonical constructor. Cross-entry identity holds within the graph. Source and compiled constructors from separate module graphs need not be the same object. Record actual numeric/cap guard coverage and any unexecuted branch separately.
- [x] Compound failures confirm precedence and retention: disposed plus malformed input gives DISPOSED without input inspection; malformed numeric/exclusion data plus stale revision gives INVALID_QUERY; well-formed stale revision plus unknown known-format ID gives STALE_SNAPSHOT; current revision plus that unknown ID gives INVALID_QUERY. No rejected call changes copied scene or later valid results.
- [x] Actual browser numerical table and complete original data/IDs/errors agree with Node. Console errors/warnings zero; own server/browser cleanup. Label it a query table, not a Viewer scene or controller demo.
- [ ] Native parent8a → measured4c1 → childdd8 is recorded; final query Integration merge is still pending. Later current integrated screen/Save/Open/recovery checks are tracked explicitly under latest674.

If a public gate fails, retain the first data and repair the demonstrated cause in this Issue. A new numerical model, parameter search or wider profile requires its own pre-code parent question. Do not claim the public API, controller, actual Viewer acceptance or publication from this planning page. Actual adopted Viewer980 gives cloth host981 product priority before this delivery.

Planning review verified the 31-case counts, 28 cost cases and two added error codes. Before any package implementation, it clarified compound failure precedence and per-provider-graph constructor identity. This is a reviewed contract, not executed public behavior.

The first new compiled invalid-factory flow exposed a duplicate constructor from nested runtime types imports (ownsrc0/dist2, root instanceoffalse). Its actual result is retained. The narrow pre-edit addendum adds only the root error bridge; no build command or manifest change. Native public source/compiled/browser gates must still qualify this repair; no completed implementation claim follows from the planning page.


## Executed native public acceptance

[Native receipt6092219861](https://github.com/barocss/barocss/issues/1062#issuecomment-6092219861): exact isolated `8a751f550e67bb251e717537cb1a160e112eba0f` → `dd8ff3399c280a5e4db44daa561ccaddc269ab74`, three commits/82owned paths (11Physics package/71newexample). Clean measured library source `4c1f74125028d53faee787254df904e9d3274f35`; all later package src blobs remain identical. Existing build/manifest/maps/dependencies/root/lock/providers unchanged. Internal root error bridge follows its explicit pre-edit addendum.

Original affected Physics build and actual source/explicit emitted declaration consumers pass. Existing six compiled JS/type pairs are audited; runtime published-map consumer is separate. Source own206src/0dist, compiled0src/173dist. Node22.22.0 and actual Chrome155 source/compiled graphs each pass31named numerical cases (20hits/8clear/3overlap refusals),34actual caller refusals, per-graph canonical error identity, original copies/precedence/signedzero/quaternion/tie/exclusion/dispose/fresh flows and two complete repeats. No wrong-family own input or source alias/custom condition.

All28accepted public cost cases use one full warmup then3serial100query trials; everyp95<=2ms in all four environments. Overall maxima: Node source1.108208ms/compiled1.113958ms, Chrome source0.799999997ms/compiled0.800000012ms. Browser positive clock incrementabout0.1ms, so small values are quantized. Full public admission/scalar/copied output and reference field adapter are included; constructor/oracle/hash/IO excluded. Named crowded translations do not promise arbitrary32geometry latency or GPU/FPS.

Original25,672LEbytes match selected private22+9data exactly across all environments. SHA input23,416bytes `48345c9f5512d61f97468f1d31e58a8566b27150299df4d5f25a1faf87886ec6`; output2,256bytes `d750103a0f45f47a0c9f9d4b2714474bd9d4b06aa6bb8ef2625ad8c9c39457b1`. Independent full31case decoder verifies names/scenes/queries/hits/actual public error mapping/SHA/repeat/complete consumption; four environment runs and two saved-path replays pass. Actual browser31row tables were inspected with console errors/warnings0 and Node observation/byte equality. Own pages/server/browser close with exit0. This is a query table, not a Viewer/controller scene.

First prototype defects and controls are retained: caller-thrown error reflection mapping, tuple-edit TS failure, actual compiled duplicate constructor, wrong near-unit test w>1 and its correct input refusal. Public fields/kernel/input31/gates remained unchanged. First duplicate result/resolution/buildlogs are saved; first emitted bundle text was not saved. Final bridge/class gates pass. Optional-tool import cleanup was repaired after the normal measured browser flow; actual missing-tool path exits1 promptly before server bind, without mathematical changes or unnecessary numeric replay. Genuine public NUMERIC_LIMIT/cap64ITERATION_LIMIT were not observed; guard source and original private small-cap evidence are explicitly separate.

Current Integration1713840d does not contain this native query child or Viewer980. #1062 stays OPEN until sole Integration adopts exact8a→dd8once. Native proof is complete for the selected contract, not a current Root check/publication claim. After actual merge, #1064 can use these fields with its own movement/ground/step model GO; #1065actual host later. Latest674 pending integrated screen/Save/Open/recovery alone is not a code or CLOSED gate.


## Exact actual code availability

[Scoped closure6092454328](https://github.com/barocss/barocss/issues/1062#issuecomment-6092454328): verified local merge `49372f4885ebe95f381dfb8e039be76a356b1399`, parents1b8707a8/dd8ff339. All82native changed blobs match the merge tree. #1062 is CLOSED for scoped native delivery plus actual adoption. Current affected build/complete source+compiled/numeric/raw/cost/browser and applicable consumer screen/Save/Open/recovery remain explicit follow-ups under open #674. They were not executed by the acknowledgement. Stage is **merged; integration validation pending**, not fully validated or published.

Actual public code can now be used by next existing1064; its independent movement/ground/step model GO is still required. Query numeric GO does not itself prove controller behavior. Viewer980 remains absent at49372f48. Existing reference/code/kernel/type guarantees and first failures remain unchanged.
