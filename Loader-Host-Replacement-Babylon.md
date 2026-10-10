# Complete native source replacement in a Babylon host

[Issue #1300](https://github.com/barocss/barocss/issues/1300). Planned; private prerequisites underway next. No consumer implementation or runtime result yet.

# Planned complete-source URL replacement in Babylon

**Status: planned only. No private functional proof or product code.**

Suggested title: `example(loader): retain and replace complete native sources in an abortable Babylon host`.

## User result

An external Babylon application can load a complete native CAD file, keep the
accepted file while another file loads, cancel that load after actual progress,
and replace the accepted display only with the current successful request. An
older successful request that finishes late releases its resources without
overwriting the current selection. The host retains complete native source and
Model authority for every result.

This is a composition of existing public APIs. Request generations and winner
selection belong to the caller host. No new Loader manager, transport API,
native operation or renderer API is planned.

## One current duplicate check

On 2026-10-10, one ALL-state check used these narrow GitHub searches:

- `repo:barocss/barocss Babylon loader overlapping latest-request cancellation replacement`
- `repo:barocss/barocss in:title Babylon replace`
- `repo:barocss/barocss in:title Babylon abortable`
- `repo:barocss/barocss in:title Babylon overlap`

Results: the first search returned operational #674 and the matching **Three**
workflow #991; the replace title search returned #1160's selected original
degree1..5 Curve/full-source scalar edit; abortable and overlap title searches
returned no cards. #1007 is the existing fixed five-Surface Babylon SDK host.
None of these contracts covers a complete five-Curve Babylon delayed HTTP load
and independent out-of-order successful requests. Root creates the new card.
This read-only check is not an implementation or a runtime-defect finding.

## Actual current input and code snapshot

Observed local `develop` at **ad392f47a9080770277a06f0636aaf6e9b76237f** in
`/Users/user/.barocss-ai/v3/integration`. Inputs were read from immutable
`git show <SHA>:<path>`, not from a native sibling branch. This is an availability
snapshot, not the future implementation parent; Root must freeze that parent.

| Input | Actual current develop path | Bytes | SHA256 |
|---|---|---:|---|
| A: original2mm copy spacing | `packages/barocss-cad-interop/examples/linear-geometry-pattern-babylon-data/five_quarter_x_copies.barocad` | 819 | `f40feb68dab3f96e30922c82ab4e872d585154fad33f559bb561bdc223a5b8e2` |
| B: native3mm copy spacing | `packages/barocss-cad-interop/examples/linear-geometry-pattern-babylon-data/spacing_edit_same_roles.barocad` | 822 | `e7937871215c3ee5724fef1e8f9b5707d62151389fe22a167d418d0bcb1c2f0d` |

Both exact texts declare `@model quarter_pattern`, version0/mm and five degree2
native Curves in authored order: `quarter_seed`, `quarter_copy_1` through
`quarter_copy_4`. Native domain[-3,7], rational weight
`.7071067811865476` and original negative-zero coefficients remain unchanged.
The second file is also a Curve file. Do not copy the older manifest's erroneous
Surface classification, regenerate source or extract single-object substitutes.

Existing dependencies are available at that snapshot: public
`@barocss/cad-interop/babylon`, neutral native parse/transport, fixed
nativeCapacityv1, Curve displayv1 and Babylon9.29.0. No dependency on exact Face,
volume, new CAD edit, packed consumption or Planner approval is needed.

## Public API and real staging conditions

Current `packages/barocss-cad-interop/src/babylon.ts`:

- Lines30–34: result extends `BaroCadNativeResult`; readonly owned meshes and
  idempotent `dispose()`. It does not own the caller Scene.
- Lines78–87: `new BaroCADBabylonLoader(scene, options)`; parse validates stored
  options, requires a live right-handed Scene and parses the complete native
  source. Constructor options are not advertised as a snapshot.
- Lines118–139: native Curves become actual Babylon LinesMesh objects in the
  supplied Scene. Each carries original curve ID, native parameters, intervals
  and sample report; Scene-generated object names are not native authority.
- Lines147–160: real partial-parse cleanup removes newly created meshes;
  result disposal uses its owned meshes and material, with an idempotence guard.
- Lines172–186: `loadAbortable(url, transport)` uses shared bounded transport,
  checks abort before parse and after its microtask boundary, checks live Scene,
  and disposes the prepared result on a subsequent error.

The current SDK sample `examples/sdk-babylon-host.mjs` lines90–95 disables its
one load button and calls one fixed URL with empty transport. Lines120–132
replace the accepted result and fit the camera. It does not demonstrate this
proposed overlapping workflow.

Unlike a Three detached Group, Babylon parse registers meshes into its caller
Scene. At the first returned-result continuation, disable all candidate meshes
**before any additional await or frame**. The example controls its draw boundary;
it must not let an automatic render loop display an unqualified candidate.
Validate original bytes/native identity and derived buffers while staged. If
the generation is stale, dispose only that result. If current, enable the new
result and dispose the previous accepted result synchronously before draw.
Shader readiness may be awaited only with the candidate disabled. A pending
request must not mutate its stored parse options. No claim of arbitrary caller
render-loop atomicity or interruption of synchronous native parsing follows.

Use actual mesh/material disposal observables and a per-instance Geometry
dispose wrapper where required by Babylon. Do not invent Geometry observables,
detached Groups or shared Surface material ownership for these five LinesMesh
results. Privately determine actual line-material behavior and freeze exact
counter expectations before product implementation.

## Planned exact eight owned paths

All paths are under `packages/barocss-cad-interop/`:

1. `README.md`, append only.
2. `examples/host-replacement-babylon.html`.
3. `examples/host-replacement-babylon.mjs`.
4. `examples/host-replacement-babylon-flow.mjs`.
5. `examples/host-replacement-babylon-server.mjs`.
6. `examples/host-replacement-babylon-verify.mjs`.
7. `examples/host-replacement-babylon-data/five_quarter_x_copies.barocad`.
8. `examples/host-replacement-babylon-data/spacing_edit_same_roles.barocad`.

Server provides the exact original bytes, deterministic real chunk hold/release
and request-event ledger. It can compose existing Vite/esbuild from this single
server file; no ninth config file or new dependency is implied. The verifier
owns its private selected source/emitted/type consumers. New files remain
independent of older host fixtures. No CAD/GPU/Viewer/runtime source, public
exports, manifest, root, lock, policy or shared develop edits.

## Start gates before code

1. Root selects an actual clean integrated parent with the two original blobs,
   public source/emitted maps and supported optional peer. Record clean owned
   baseline, Node22 frozen offline install and absence of own dist.
2. Private source preparation proves real public Babylon NullEngine whole-file
   Curve profile and actual staged mesh/geometry/automatic material ownership.
   Establish native/target counts from execution, not this proposed plan.
3. Private actual headed WebGL2 preparation proves one fixed camera covering both
   complete A/B bounds and unchanged caller marker, all five individually
   visible Curves, correct .001 scale and real changed spacing. Fix real options,
   sample counts, camera, disposal counters and error states from that proof.
4. Publish the final immutable parent, eight paths, original pins, caller staging
   rule, genuine server event sequence and bounded source/emitted commands in
   the new Issue and Wiki **before product edits**. No approval wait follows.

## One actual flow and completion criteria

1. **Load A.** Real HTTP bytes/SHA/headers match819bytes. Public neutral and
   Babylon results preserve whole original source, Model and authored IDs;
   actual line positions/native parameters/intervals and one mm conversion
   match. Each of the five Curves contributes isolated visible pixels.
2. **Cancel B.** Real server writes a bounded first chunk, then holds the body.
   Abort after observed actual progress. Record genuine abort name/code and
   server close event; accepted A source/native/readout/mesh and buffer
   identities, fixed camera and full RGBA remain unchanged.
3. **Replace with B.** Actual whole822byte B succeeds. Current generation enables
   its staged five LinesMesh objects and releases A before draw. Observe native
   spacing2→3 and real frame change; A CPU source/native data remain readable.
4. **Out-of-order success.** Start an older held A request without canceling it.
   Start and accept a newer B request. Then explicitly release A. Record actual
   newer-response-end → older-release → older-response-end server order and
   actual prepared/stale/disposed host events. Late A never becomes accepted and
   its captured owned meshes/geometries/materials release once. Newest B source,
   resource identities, camera and full frame remain unchanged.
5. **Retain and clean up.** One real HTTP404 failure preserves B without a
   candidate allocation. Double final cleanup releases all owned results once;
   all complete native CPU records remain available. Caller Engine/Scene/camera,
   lights/canvas/marker and marker geometry/material survive and render.

Source-first public CPU/server and actual headed source flow precede own library
builds. Then Root runs affected CAD build/type and interop build/type/lint, the
actual published JS/selected strict emitted declaration consumer without own
source fallback, and one headed compiled flow with the same sequence. Measure
the public graphs, actual resource peaks/events, full native signed-zero and
frame comparisons. Record first failures and fixes, actual files/photos,
exact parent→child and one #674 handoff. Do not add a broad optional test matrix.

Native implementation, exact local adoption, current composed acceptance and
publication remain separate. Completed implementation can close after the
current owner lifecycle's exact adoption; unrun integrated validation belongs
to #1254/#674. #801 remains held. No packed consumer, new renderer target,
registry publication, product push/PR/deploy/release or provider campaign.

## Evidence limits

This helper read current source and immutable input blobs, checked duplicates,
and wrote only private planning files. No CAD classifier/loader functional call,
NullEngine, build, server, browser, code edit, Issue/Wiki write or Planner
message occurred. Root owns creation and final execution selection.
