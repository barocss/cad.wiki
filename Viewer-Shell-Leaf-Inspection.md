# Prepared Viewer roadmap card — qualified native Shell leaf inspection

## User result

A caller or CAD graph inspection host clicks a filled Shell preview and identifies the exact current graph output leaf. It can then show the original graph/feature/output-slot association next to the source. Existing #998 first adoption deliberately has no Shell picking; Surface/Curve picking cannot describe this native authority. This prepares the next real inspection step in the CAD/render library roadmap, without claiming a complete editor Apply/Save/Open result.

## Existing capabilities and minimum gap

GPU #941 owns one shared-depth qualified native scene and copies full native mesh provenance, accepted camera/options/bounds. Its existing public prepareBooleanShellBuffers and prepareCamera can supply the same displayed Float32 positions and camera matrices. #1019 is a GPU-owned source/ownership preparation card, not a missing mandatory runtime API. #998 establishes Viewer-owned whole current graph/native meshes and same-canvas Shell mode; no fake Surface retag, alternate renderer or native union is needed.

Current Viewer pick/pickGeometry selects only primitive Surface/Curve refs. In Shell mode those methods explicitly refuse. There is no public Viewer-owned bounded qualified Shell screen query or source inspection host. All-state duplicate searches found #998 and GPU1019 but no separate Viewer consumer implementation card. Reuse providers and own the query in Viewer; do not duplicate GPU selection/appearance work.

## Stage and entry conditions

DESIGN DRAFT prepared in owner receipt6085165000; executable names/DTO and numeric tolerances are not frozen or implemented. Native/actual #998 completion exists, but separate Integration receipt/public copied state remains required before final consumer freeze and code start. Exact current GPU/CAD APIs must still be inspected at the selected immutable base. This card is useful during serial Integration waits; it is not an implementation claim or approval gate.

## Author decisions to freeze before code

1. Choose one explicit Shell query command and exact own-data input/result types. Do not overload old primitive kind filters or forge primitive refs. Input must use finite bounded CSS coordinates and the current real canvas CSS/intrinsic dimensions; decide outside/offscreen/empty behavior. Preserve the whole current accepted qualified tuple graphId/graphRevision/featureId/outputSlotId.
2. Use the actual accepted camera plus lowered Float32 display positions. Transform one native mm scale exactly once. Freeze perspective ray, near/far clipping, two-sided triangle testing, closest-depth ordering and equal/near-equal ties with explicit ambiguity. Return display-only approximate hit/triangle information; native topology IDs/source association remain a separate copied qualification. Do not promise raster/polygon-offset/Depth24/edge-rule pixel equivalence or certified native precision.
3. Decide current-generation/stale result policy and read-only semantics. A query must preserve source, native arrays, camera, layer mode, selection, pixels and resources. Current graph refs cannot certify cross-revision geometry history or persistent topology naming. Caller mutation must not alter internal authority. Refuse accessors/symbols/sparse/foreign input as applicable without invoking getters.
4. First result is leaf inspection only unless a real requirement and exact feedback contract justify selection highlighting. Appearance binding is GPU1018's separate work; constant entry colors already exist. Decide whether the bounded host marks an inspected row while keeping GPU colors unchanged. Explicitly document edge previews and covered-face/near/far/empty behavior.
5. Define normal lifecycle, resize/CSS changes, graph replacement/Clear, primitive/Shell switch, context loss and disposal. No automatic context recreation; only current accepted Shell mode is queryable. Preserve #998's normal complete-candidate rollback, CPU copies and deliberate primitive API boundaries.
6. Freeze package/helper/example paths and one actual acceptance. Own Viewer code and the Viewer Shell host only; no root/lock/static/policy/GPU/other editor path changes. Explain declared operation/triangle caps from existing four-leaf bounds without a broad performance certificate.

## Future actual acceptance

Original authored #927 graph files → public current graph parse → #998 Viewer scene → actual permitted Chromium WebGL2. Record original byte hashes. Use an independently projected known interior point on near/far native cap controls, real shared-depth occlusion and reversed input order. Returned nearest qualified leaf must match the independent native depth expectation; ties must be declared. Show a real hole/no-hit and disconnected components, true empty versus zero selected leaves, nonunit mm scale, camera/resize/CSS controls and native source/full refs retained.

Physical click in the inspection host must show the current qualified source row. Query-only snapshots/pixels/GL resource counts remain equal. Test wrong mode, loss/disposal, invalid/getter input and replacement/stale handling. Record first failures and narrow repairs. One context, GL0, browser warnings/errors0, normal sevenresourceclasses0 after cleanup. Source and fully transitive compiled imports are separate receipts. Native implementation, actual Viewer verification, sole serial Integration and publication remain distinct.

No Shell editing, material language, topology/solid certification, persistent face naming, physical collision inverse, assembly-pose query or whole CAD editor completion is implied.

Prepared Issue: https://github.com/barocss/barocss/issues/1063


## Current owner design draft —2026-10-10

Owner receipt: https://github.com/barocss/barocss/issues/1063#issuecomment-6085165000

## Viewer owner design draft — current Shell leaf screen query

Stage: DESIGN DRAFT, NOT frozen executable contract or code. Exact native/current-source audit at clean Viewer f19bb2c728e46f58aae82819bf4a190ee9176f54 includes998author81a1414c. GitHub998 is still OPEN and local develop84ee44ea has no separate998 adoption; preserve the existing code-start condition. Design work continues during this wait. Before code, verify the actual adopted998 base and finalize this draft in Issue/Wiki; no new GPU API or Planner gate is required.

### Proposed public shape

```ts
export interface ViewerShellPick {
  ref: BooleanShellLeafRef; // copied graphId/graphRevision/featureId/outputSlotId
  triangleIndex: number; // local mesh.indices offset/3; derived, not native topology ID
  displayPositionScene: [number, number, number];
  depthScene: number; // positive camera/view depth, not distance from near-plane ray origin
  approximate: true;
  ambiguous: boolean;
}
pickShell(point: ViewerGeometryPoint): ViewerShellPick | null;
```

No primitive-ref retag, query option/filter/highlight, SDK generation counter or persistent topology token. Query is synchronous against the current accepted Shell snapshot. Its copied result does not stay valid after subsequent scene/camera changes. Host owns a successful-load epoch and marks the current qualified source row; it clears inspection after accepted camera/resize/load/Clear/mode changes. Failed load preserves old row/epoch. Detached callbacks check the current host epoch. No Viewer source/selection/state/frame/resource write occurs during the query.

### Strict admission and geometry decision

Read descriptors for exactly two own enumerable value fields xCss/yCss on an ordinary plain object, no symbols/extra/accessors. Require finite numeric0..4096 coordinates and positive finite actual canvas CSS dimensions; right/bottom boundary is admitted, as current primitive picking does. Refuse outside coordinates, disposed/lost/wrong-mode calls before query. Valid zero selected leaves, selected genuine-empty leaves and off-geometry return null after input validation. The result and nested ref/point are independent copies.

For each admitted native leaf, public prepareBooleanShellBuffers(native,{mmToSceneUnit,translate:[0,0,0]}) supplies the exact lowered Float32 filled positions/Uint16 indices. Do not derive a second coordinate convention. Public prepareCamera(currentCamera,canvas.width/canvas.height) supplies column-major Float32 view/projection. Multiply and invert their product in CPU Float64, unproject query NDC z=-1,+1 and divide homogeneous coordinates. Guard nonfinite/singular inversion/division. Test the near-to-far segment against both triangle sides; only hits in that clip segment qualify. displayPositionScene lies on those lowered display triangles; depthScene is its positive prepared-camera view depth. Intersection tolerances and singular thresholds still need final numeric freeze and a focused control before executable contract acceptance.

At most four buffer preparations, one camera preparation/inversion and1152 triangle tests (four native leaves ×288). Buffer preparation performs complete native reconstruction; the intersection cap is not a runtime/CPU-latency or allocation budget certificate. No caching/state mutation or GPU allocation/readback/draw during the query.

### Nearest leaves and ambiguity

First find each leaf's nearest clipped hit; only equal/near-equal nearest triangles within the SAME leaf use lower local triangle index. Never choose its lowest index across farther back-face hits. Build the ambiguous leaf set relative to GLOBAL minimum depth: distinct complete qualified leaves within absolute1e-6 scene units of that depth, not chained pairwise comparisons. Shared-edge triangles of one leaf alone do not make leaf identity ambiguous.

For multiple tied qualified leaves, choose by fixed ASCII/string graphId, numeric graphRevision, ASCII featureId, ASCII outputSlotId ordering; return that chosen candidate's actual point/triangle/depth and ambiguous:true. This can return a slightly farther leaf within the explicit tolerance, independently of input order; it is an approximate ambiguous result. No native UV/face intersection or certified global topology is implied.

Filled GPU Shell uses two-sided triangles/LESS. Optional true-edge previews use polygon offset/LEQUAL, so this query ignores edge lines and cannot promise Depth24/raster/polygon-offset/pixel equivalence. It inspects the lowered filled preview and original whole-leaf association only. Edge-only pixels need not produce a result. Wrong-mode primitive pick/select boundaries remain unchanged.

### Planned ownership and actual acceptance

Only a new packages/barocss-viewer/src/shell-pick.ts, additive index export/method, package README and existing examples/viewer-shell-scene files. No GPU/CAD/Loader/root/lock/policy/editor edits. Core helper and example can have disjoint agent ownership after the contract is frozen; root owns final combined build/actual proof.

Reuse authentic original927 three/four/current edited/genuine-empty graph files and903 containment hole/disconnected strips. Extend independent998 near-only/far-only/full/reversed cap-depth control. Actual physical click must mark the current exact original source row, while state/source/native arrays/camera/pixels/resources stay unchanged. Test real hole/components, zero versus empty, near/far clipping, reversed/two-sided camera, same-leaf shared-edge and distinct-leaf ties, nonunit scale, actual CSS/intrinsic resize, copied results, getter calls0, wrong mode/loss/disposal, successful replacement/stale callbacks and failed-load row retention. Preserve original byte hashes/first failures. Node22 affected build and actual permitted Chromium WebGL2 source/fully transitive compiled receipts, one context/GL0/actualconsole0/normal sevenresources0 are required after implementation. None was executed for this draft.

This is useful preimplementation specification, not an availability or completion claim.998Integration remains pending;1075 mixed-depth and newly planned1080 original Face mode have separate real provider adoption gates. No routine author flow replay or new renderer is needed.


## Current availability rule —authenticated owner674/6085589830

Exact required provider merge SHA/current public exports and retained native build/actual target proof establish downstream code availability. Integrated screen/Save/Open/recovery follow-ups are tracked separately as pending; do not wait solely for their unrun state after code is merged, and do not claim them passed. This supersedes older wording requiring full integrated UI validation before code use. The current provider is still unadopted at this checkpoint, so its actual merge remains a real entry gate. Native author must still freeze its exact contract and perform its own affected build/short actual consumer; concrete build/runtime/target denials remain blockers. No ownership, publication or shared-writer change.


## Author readiness — actual Shell code entry satisfied, final contract next

Required998 native81a1414cb12af4d44e9911672cf9aa1d84568503 is ACTUALLY merged at localdevelop06106f028b08fdb8141c10a96b729d58f311b3e2, parents656bb587/81a1414c. Read-only verification confirms all seven exact native child blobs and current public loadShellGraph/getState.shell code. Shared inherited render manifest/kiosk remain dirty and preserved. Native998 actual6084127838 remains available; current integrated screen/pixels/context checks are UNRUN/pending, not a code gate under authenticated674/6085589830. No current merged-head browser proof/closure/publication or native campaign replay is claimed.

Existing1063 is now the NEXT selected Viewer requirement, CONTRACT PREPARATION ACTIVE/code entry satisfied. Reuse this card; no new Issue or Planner status/reply. The original design draft6085165000 remains a draft until exact numeric/API/paths/acceptance freeze BEFOREcode. Newly prepared1166 Surface-normal angle stays PLANNED/CPUreadiness only after this existing Shell inspection task.

Current own immutable Viewer20b3a8dc retains native998 and alreadyadopted GPU941/public prepareBooleanShellBuffers+prepareCamera. Read-only current source audit: ViewerShellState is `{graph,scene,boundsScene}`; scene0 entries have full ref and original `native`, color, edges. Public prepareBooleanShellBuffers lowers original native mm once at current positive mmScale/translate[0,0,0]. Public prepareCamera returns column-majorFloat32 view/projection, current Viewer acceptedcamera is separate from scene. No renderer private target/source resolver/GPU readback/missing1019API dependency is needed. Current source/public ABI/native proof is ready, not a native precision/pixel-equivalent hit certificate.

Before code, freeze final pickShell(point) and copied ViewerShellPick tuple/ref/derivedtriangle/scenePoint/positiveviewDepth/approximate/ambiguity. Exact CSS ownfield bounds/current mode/loss/unavailable/Dispose admission, F32-lowered triangles+F32-camera CPUbinary64 inverse/ray/clip/two-sided intersection/singularity+barycentric/nearest triangle/tie numeric policy, global-min leaf tolerance(no chaining)/ASCII-numeric winner and no GPU/state/querycache writes. Host owns epoch/current-row, clears on successfulcamera/backing/CSS/load/Clear/mode and rejects detached callback; failed candidate retainsrow. No highlight/primitive retag/nativeUV/topology/persistenthistory certificate. Paths only shell-pick helper/index/packageREADME and existingShellhost; disjointagents/rootfinal affectedbuild+actualsource/alltransitivecompiled.

Actual original graph/near-far/hole/components/empty-versus-zero/qualifiedrefs/order/ties/two-sided/clip/nonunitScale/currentCSS/physicalrow/query-onlycopies-getter0-state-pixel-resource/context/Dispose must run in this author's new bounded flow after contract/code. None executed for this readiness. Existing1157 is nativecomplete/actualfirstpassed20b3/6094031763 pending separateadoption;1166 notimplemented; prior1080transitionanomaly stillUNCONFIRMED.

Readiness receipt: https://github.com/barocss/barocss/issues/1063#issuecomment-6094070205
