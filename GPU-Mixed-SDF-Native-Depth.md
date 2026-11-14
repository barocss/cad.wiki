# Mixed SDF and native Surface depth — #1059

[Issue #1059](https://github.com/barocss/barocss/issues/1059). GPU owns this preparation.

## Status and product need

Native COMPLETE under the final before-code freeze and exact receipt below. Earlier proposals are preserved as dated preparation. Native completion, Integration, Viewer/editor adoption and publication are not yet claimed. [Render Editor Stage 5](https://github.com/barocss/barocss/wiki/Render-Editor-Product-Roadmap#10-stage-5--true-mixed-sdf-and-native-cad-depth) names the concrete future task: original SDF scene source and an original CAD asset must occlude each other in one view. Current editor startup [#1047](https://github.com/barocss/barocss/issues/1047) uses existing source1 rendering and does not depend on this provider. CAD Editor [#1043](https://github.com/barocss/barocss/issues/1043) also remains independently deliverable.

GPU owns a bounded common-depth provider contract and future isolated backend changes. Viewer owns any public mixed-mode facade. Render Editor owns authored documents, draft/apply/save/open and file references. Integration alone adopts provider changes and writes shared paths. This preparation transfers no paths and creates no editor or library Work.

## Existing capability and duplicate check

Fixed GPU source head `061adf54b07cd49d4bac0733321bdf26f1ca8087`:

- `renderer.ts` draws SDF into the default framebuffer and disables depth testing.
- `compiler.ts` generates an opaque hit color and an opaque background on a miss. It emits no projected `gl_FragDepth`. Existing distance kernels, 128 steps, maximum travel100 and hit epsilon0.001 remain the provider.
- `scene-view.ts` applies the public camera basis/FOV, but its near/far values bound radial travel. Native mesh clipping uses eye-space clip planes. Equal camera DTO values alone do not make these meanings equal.
- `primitive-scene-renderer.ts` stages native Surface triangles/Curve lines in a private RGBA8/DEPTH_COMPONENT24 framebuffer, uses LESS and depth writes, and presents color. It exposes no shared target for an SDF pass.
- `compileGpu` admits a scene OR an indexed mesh. Existing primitive entries do not admit SDF source. Current Viewer has no SDF source admission method.

Thus two ordinary public mounts, draw ordering, or a two-canvas overlay can display separate views, but cannot provide the required cross-pipeline depth. Opaque SDF misses also overwrite a prior native view. No replacement distance/native kernel is justified. The missing seam is one owned candidate target and a depth-aware lowering of the existing generated SDF pass.

Open and closed searches for SDF/CAD/shared depth found the product parent #503, proposal #1029, Render Editor #1047 and existing independent renderer/material cards. They found no bounded common-depth provider card. #1018 Shell materials and #1019 Shell selection have different contracts and remain reused for those needs. #1036/#1055 add native Curve admission, not SDF depth.

## Bounded first deliverable proposal

Use one original source1 Sphere plus one original rational native Surface in one WebGL2 candidate. No Curve, Shell, Body, material source, simulation, transparency, clipping tool or picking admission in this first profile. Existing source1 supports many shapes; this proposed mixed profile deliberately has a smaller supported subset. A future larger subset needs its own evidence and version decision.

The new profile must be additive and explicitly named. Existing SDF source1/schemaVersion2, independent SceneRenderer appearance/radial clipping, primitive Scene0/1/2, whole-frame0/1, adaptive and uniform Curve profiles remain unchanged. An old execution/DTO must never be retagged as a mixed frame.

Proposed public boundary: one caller canvas, one complete authored mixed-frame request, an explicit camera, a prepare/admit operation and one complete update transaction. Do not expose mutable WebGL handles or caller GLSL. Public names, exact own-field envelope, frame/version/profile discriminants, error DTO and return metadata are NOT yet frozen for implementation. The specification must decide whether native input is an existing qualified Surface packet with host-retained source authority or a source-reconstructed envelope. It must name the actual public validator and source/packet consistency rule; an unverified adapter is not availability.

## Required authority and compatibility decisions

| Field or behavior | Required contract before READY code |
| --- | --- |
| SDF authority | Byte-exact source1 text, copied actual AST/IR, original object ID and current compiler diagnostics. Generated GLSL is derived, never saved authority. |
| CAD authority | Original Source0/F64 Surface poles, weights, knot/UV definitions and qualified model/geometry IDs. Original native data remain independent of derived F32/indices/depth. Choose exact complete input/validator; no topology identity from pixels. |
| Coordinates/units | Right-handed Y-up view; SDF numeric scene coordinates. Native XYZ/mm uses declared pose and exactly one explicit mm-to-scene conversion. No inferred unit or frame conversion. |
| Camera/depth | One actual validated MeshCamera/view/projection, common aspect and viewport. Project SDF hit position through the same matrices to hardware depth; it is not radial travel written directly as depth. |
| Clip/inside/tie | Choose the first profile's near/far ray interval, camera-inside-Sphere refusal or exit policy, near-plane intersections, maximum travel, grazing epsilon and equal-depth winner. Record how this differs from legacy radial clipping. No exact CAD intersection claim. |
| Background/empty | One explicit clear authority. An SDF miss must preserve the candidate native color/depth; choose discard and common background clear rather than opaque miss overwrite. Decide empty/missing/duplicate/refusal input. |
| Copies/ownership | Bounded exact own-data admission, no invoked accessors/foreign/cyclic data; copied/frozen authored and native snapshots; private derived GL resources. Caller retains canvas/DOM and native source. |
| Transaction/errors | Stage source/native/camera/units/options together, then render/present/accept once. CPU compile, native validation, shader/link, framebuffer and late allocation refusals retain prior accepted CPU metadata/pixels/handles while context is live. Context loss preserves CPU authority, not old visible pixels. |
| Work/resources | Explicit source/AST/shader/ray-step/native-sample/array/F32/framebuffer and accepted-plus-candidate handle bounds. Enforce before allocation; no timing/FPS/physical-memory certificate from arithmetic. |
| Consumer | Name one real Render Editor/Viewer future request shape and lifecycle seam. Agreement records compatibility decisions, not Planner assignment permission. Startup #1047 has no new dependency. |

Proposed depth composition is native draw then SDF draw with a shared depth attachment, depth writes and LESS; an SDF hit uses projected depth and an SDF miss discards. This is a specification proposal, not an executed result. Preserve existing kernels and make any generated shader transformation fail explicitly if its expected source seam is absent.

## Capacity preparation, not measurement

A small first fixture can use17x17 native Surface observations:289 positions/normals and512 triangles. Position plus normal F32 arrays are6936 bytes;1536 U16 indices are3072 bytes; geometry arrays total10008 bytes, or20016 across accepted/candidate copies. Original Surface control grid limits remain2..16 per axis/256 poles; tessellation observations are a separate count. The current packet validator must confirm this admission before a code freeze.

A proposed1024-per-axis/1048576-pixel target with128 ray steps has a declared upper iteration count134217728 for a full framebuffer. This is shader work accounting, not successful maximum-device behavior or runtime duration. Exact program/VAO/buffer/attachment counts depend on the accepted allocation policy and must be reconciled with actual implementation before code. Do not import the larger existing primitive capacities as mixed-profile support.

## ONE future acceptance flow

Run the affected GPU build and one source/API/file/browser flow after implementation. Retain authentic Sphere source and rational native Surface source/coefficients/UV/IDs, exact compiled metadata, declared camera and one mm conversion.

1. Put the declared native Surface in front: its central pixels occlude the Sphere.
2. Put it behind: Sphere pixels occlude the Surface.
3. Outside the Sphere silhouette, native pixels remain visible, proving misses do not overwrite native color/depth.
4. Save both original sources and the admitted envelope through actual files; cold reconstruction retains authority without accepting serialized GLSL/F32 as native source.
5. Reject an invalid combined source/native/version/frame and a late allocation candidate, retaining prior complete metadata/pixels/handles. Check camera/resize, live console/GL and double disposal0 in this same flow.

This proves the declared local sampled/raymarched display and its transaction only. It does not prove exact CAD topology, approximation error, picking, all source shapes, every device/capacity, editor Save/Open adoption or publication. Browser access uses the existing authorized target and respects actual denial/port ownership.

## Readiness and stage ledger

- Specification/composition: current fixed-source incompatibilities and bounded first-profile proposal recorded; no runtime execution in this preparation.
- READY implementation gates: exact public envelope/validator/profile; common clip/inside/tie policy; resource/copy/error limits; named actual future consumer seam; clean isolated owned paths and one frozen acceptance.
- Native implementation: absent.
- Integration: absent.
- Viewer/Render Editor adoption: absent; first editor milestones remain independent.
- Publication: absent.

Next preparation resolves those existing decisions as real consumer requirements arrive. No additional speculative expansion card is needed. Continue a genuinely ready owned source/compiler/backend issue when available; pending unrelated consumers do not block independent GPU language work.


## Resolved provider choices and concrete public boundary proposal

The existing Surface packet is the minimum GPU seam. Public `validatePreviewPacket` proves only an approximate version0/mm/right-handed-Y-up/CCW packet, not original CAD source binding. The host retains byte-exact native Source0/full model/poles/weights/UV/qualified asset identity and regenerates its packet through actual public CAD `compileCadModel` and `tessellateSurface`. GPU owns copied SDF source and copied packet/ref; it must not label a packet a reconstructed native model. The future file acceptance checks both original host sources separately. A future getter containing and reconstructing complete CAD source would be an additional contract, not required by this seam.

Proposed exact `MixedDepthFrameV0` own fields: `{format:'barocss-gpu-mixed-depth-frame',version:0,profile:'sdf-sphere-native-surface-v0',sourceVersion:1,source,surface,camera,mmToSceneUnit,translate}`. Proposed `surface` fields: `{ref:{modelId,geometryId},packet,color}`. Mandatory camera is the real public MeshCamera; translate is a scene-unit XYZ vector and mmToSceneUnit is explicit positive finite. Native position conversion is exactly `nativeMM*mmToSceneUnit+translate` once. First profile has no optional pose or material binding. Source background owns the common clear; no second native background or camera is admitted. Namespace IDs are distinct: original SDF object id versus host-qualified model/geometry pair. Packet geometryId must equal packet.surfaceId; modelId is host qualification, not a certified CAD source name. Packet revision is preview revision, not document or native topology revision.

Proposed public operations: `prepareMixedDepthFrame(input:unknown)`, `mountMixedDepthScene(canvas,frame)` and complete `updateFrame(frame)`; immutable copied `getFrame`, `readPixels`, `resize`, `dispose` and actual UpdateResult semantics. The prepare path compiles original source1 through public compileGpu, requires exactly one Sphere, copies/validates the existing packet and common camera, enforces profile caps before GL and preserves actual nested diagnostics. No serialized caller IR/GLSL/GL target. Public names/types/error discriminants remain PROPOSED until the actual consumer seam is settled and one final before-code freeze names clean paths.

### Common clipping, hit and tie policy proposal

Use actual column-major Float32 view/projection from public prepareCamera for both passes. For normalized ray `p(t)=o+t*d`, define `b=[view[2],view[6],view[10]]`, `D0=-(dot(b,o)+view[14])`, `c=-dot(b,d)`. If c<=0 or nonfinite, discard. March only `tStart=max(0,(near-D0)/c)` to `tEnd=min(100,(far-D0)/c)`; an empty interval discards. Do not assume D0 is exactly0 under F32 rounding. Preserve the original distance kernel/128-step/hit epsilon0.001; this is approximate display, not exact intersection or a tolerance certificate.

First profile refuses a camera inside/on the Sphere and a Sphere intersecting either clip plane: require camera-to-centre distance>radius+0.001, centre forward depth minus `radius*length(b)`>near+0.001 and centre forward depth plus that extent<far-0.001. Also require centre distance+radius<100-0.001. These are explicit smaller-profile guards; they do not change or certify legacy SDF clipping. Future near-intersection/inside-camera behavior requires a separate profile decision.

For a hit, compute clip=projection*view*vec4(hit,1), require positive finite clip.w and admissible depth, then window depth `.5*(clip.z/clip.w)+.5`. SDF misses discard and preserve native candidate pixels/depth. Clear once using authored SDF background, draw native Surface then SDF with LESS/depth writes, no blend/cull/polygon offset. Native wins when hardware-quantized stored depths are equal; this is not a geometric coplanarity/precision guarantee. Apply existing SDF hit shading and existing native fixed RGB/lighting; no cross-profile material reinterpretation.

### Concrete work and ownership proposal

Enforce source65536 UTF8 bytes/code units and actual parser/shader limits; exactly1 Sphere and1 Surface packet. Cap Surface289 vertices/512 triangles, corresponding maximum F32 position+normal6936 bytes/U16 indices3072 bytes. Packet may be a valid bounded triangulation, not falsely certified as a17x17 control net. Original native axes2..16/256 poles are host CAD bounds, distinct from display vertices. Bound imported own-data reflection to16384 values/depth16/array1536/record16/key128; retain plain data/getter/symbol/foreign/sparse/cycle/nonfinite refusal. Actual packet validator's stricter prototypes/geometry rules still apply. Refuse converted positions outside±1000scene or invalid F32 geometry through existing prepareMesh.

Proposed backing target1..1024 per axis/<=1048576pixels, one RGBA8 color plus DEPTH_COMPONENT24 attachment set. Per accepted frame2 programs/2 VAOs/3 native buffers/1 framebuffer-texture-renderbuffer set; during full staging4 programs/4 VAOs/6 buffers/2 sets. Compile/link programs sequentially and delete their two temporary shaders before the next program, so peak live shaders2. Track each handle before further allocation; failed CPU/shader/link/FBO/draw candidate releases only candidate handles and retains accepted pixels/metadata/resources while context is live. Present color after all draws succeed, then swap. Complete frame includes source/native packet/ref/camera/conversion; resize stages dimensions separately with the same retained-input rule. Context loss retains CPU authority but never promises visible old pixels. Exact typed error/resize admission and GL state restoration are the final implementation freeze, not assumed from legacy hooks.

## Executed bounded CPU preparation — not a mixed-renderer receipt

One fresh public CPU control used current integrated compiled providers at ecad28578745a1299833b385c77c8dc181efd496, with no build or completed-preview replay. Actual source1 Sphere compilation/schemaVersion2 passed. A new authored rational2x2 Surface Source0 with nonunit weights compiled and tessellated17x17 through actual public CAD, then passed GPU validatePreviewPacket/prepareMesh:289 vertices/512 triangles/1280 report probes/10008 geometry bytes, copied frozen packet and unchanged native model. Report certified:false remains. Original source hashes: SDF `77f0792cd329b5c428ca6dadad22f1edc9a568be50c679c5940e084a33519ac4`; CAD `fd6cec1b4381f12fae271cff8260293beaf5d95ad5196dee370acd6008cade6d`.

For off-axis normalized ray[.8,0,-.6], eye[0,0,6], near1/far10, actual F32 camera gave c=.6 and D0=0. Common plane travel was1.6666666666666667..16.666666666666668; projected NDC near=-1.0000001192092896/far=.9999999761581421. Legacy radial near1 instead projected-2.481481671333315, outside the near clip. This confirms the existing semantic difference; no common GL depth/pixel behavior was executed.

First CPU preparation exit0, no repair. Evidence contract-probe/probe.mjs, first.log and result.json under the1059 evidence directory; providers CAD42884d3190ce2def3dbc4b22c386bbb804a28ba4d9eef2a345a7527ed96a1dbb/GPU8da5ae62af4658314695dd59cd1729491a2f7dc05b6555f2801169777cd47668. Root maps/hashes are recorded, not a counted transitive dependency graph or compiled-package release.

Operational reconciliation: the old native1055 worktree disappeared during a later source-read command (ENOENT). Its exact commit061adf54 remains present in Git and adopted ecad2857; fixed source was read through git show. No history loss, identity mismatch, overwrite, reset, recreation or runtime bypass was inferred. A future implementation records a new isolated clean claim; shared Integration dirty render/kiosk files remain untouched.

Remaining gate is the actual future consumer request/lifecycle compatibility plus final public/error/resize contract freeze. The proposal now resolves native authority, common ray/depth/inside/tie semantics and bounded staging instead of leaving generic questions. Runtime remains PLANNED. Editor startup1043/1047 and independent GPU grammar work retain their own ready gates.


## Before-code freeze — direct GPU source/packet route READY

Clean parent ecad28578745a1299833b385c77c8dc181efd496; isolated codex/gpu-mixed-depth-1059 at /Users/user/.codex/worktrees/gpu-mixed-depth-1059/barocss. Root owns new src/mixed-depth-frame.ts and additive src/index.ts exports. Renderer helper owns only new src/mixed-depth-renderer.ts. Flow helper owns only new examples/gpu-scene/mixed-depth-flow.mjs. All paths are GPU package/example; native/editor/Viewer/Loader/shared/root/lock/policy paths are unchanged. Local ignored dependency links reuse current freshly compiled unchanged CAD tooling/provider; no manifest/install/root mutation or CAD producer build replay.

The public direct GPU reference consumer is the actual acceptance below. Current public CAD packet/source producer and GPU compiler/camera are available and confirmed by the preceding executed CPU control. A missing Viewer public mixed facade is its own adoption task, not a universal GPU implementation dependency. This corrects the earlier broad consumer-agreement start gate for this direct route; Viewer/editor consumers remain pending and must never be fabricated. There is no Planner approval gate.

Freeze the proposed MixedDepthFrameV0 format/version/profile/sourceVersion1 fields, surface/ref/packet/color fields, mandatory camera, mmToSceneUnit and scene translate exactly as above. No optional pose/material/source-reconstructed native getter. Host alone retains/reconstructs original CAD source/model, GPU owns source1/packet/ref copies. Existing Source1 IR schemaVersion2 and all legacy renderer/primitive/adaptive/uniform schemas remain unchanged.

Public exports: prepareMixedDepthFrame(input:unknown):MixedDepthFrameV0; mountMixedDepthScene(canvas:HTMLCanvasElement,frame:MixedDepthFrameV0):MixedDepthRenderer; MixedDepthRenderer; types MixedDepthFrameV0/MixedDepthSurfaceV0/MixedDepthDiagnosticCode. Typed MixedDepthError.code in INPUT|VERSION|BUDGET|SOURCE|PROFILE|CAMERA|NATIVE|GPU|DISPOSED|CONTEXT, original actual failure retained as cause where applicable. Renderer updateFrame(frame):UpdateResult and resize(width,height):UpdateResult stage complete candidates; mount throws on refusal. getFrame():MixedDepthFrameV0 returns an independent frozen snapshot; readPixels():Uint8Array copies accepted target; dispose():void is idempotent. No WebGL target or caller GLSL export. Private resolveMixedDepthFrame returns validated frame/actual scene execution/preparedMesh for one source compile per candidate; no public alternate profile.

Own-data envelope/plain-object/reflection limits and source/native/camera bounds in the preceding concrete proposal are normative. One Sphere, packet4..289vertices/2..512triangles/max1536indices, refmodel/geometryASCII1..128, packet geometryId exact surfaceId. Source64KiB UTF8/code units; nativepacketexistingunitnormals/bounds/winding/geometry and F32 guard. Reflection16384values/depth16/array1536/record16/key128. All returned authored/packet arrays are copied and frozen; caller buffers/Source0 authority are untouched.

Common camera/c/frustum/inside/travel100/epsilon.001/128steps/hit-projection/miss/tie/single-clear rules above are normative. Native fixed default lighting reuses existing mesh shaders; SDF shading/distance equations remain existing generated kernel. Only an explicitly checked generated-source pass seam adapts ray interval, discard and projected depth; missing seam refuses. Mixed does not replace legacy lowerSceneShaders or sceneViewShaders behavior.

Framebuffer1..1024axis/<=1048576pixels. Normative per-frame2programs/2VAOs/3buffers/1RGBA8+DEPTH24attachment set; full staging4programs/4VAOs/6buffers/2sets and sequential temporaryshaders<=2. Geometry maximum10008GPUarraybytes, accepted+candidate20016, excludes JS/F64/driver memory. Context/canvas must be exclusive to this renderer; caller owns canvas/DOM. All CPU/compile/link/FBO/draw preparation happens before accepted swap. Present candidate color last. If presentation fails while context remains live, reblit prior target (and restore prior canvas size for failed resize); report actual failure. If context is lost or recovery fails, retain CPU authoring and report unavailable rather than promise old pixels. getFrame remains available after loss/dispose; mutations/readPixels refuse afterdispose/loss. Owned loss listener removed ondispose; no context recreation or loseContext call. Resize stages preserved frame at new dimensions and commits only on success; failure releases only candidate resources. Full new candidate rather than mutable old partial state.

ONE actual source/API/file/browser flow: original source1 Sphere plus new authored rational Source0 Surface with nonunitweights, actual public native compile/tessellation to packet, saved/reopened originals+frame. Native front blue central pixels, native behind Sphere red central pixels, native pixels outside Sphere silhouette prove miss preservation in one shared candidate. Verify actual F32positions/normals/U16uploads, exact original native/source/UV/ref/camera metadata, copies, samecamera plane clipping, one units conversion, camera/resize, malformed source/profile/frame/getters/foreignref/unsafeF32 and late third-buffer allocation refusal retaining complete acceptedframe/pixels/handles. Live console/GL and double disposal0. Same authorized52215; coordinate occupied port, no denial bypass. Affected GPU build once using actual current unchanged CAD provider, then ONE focused actual flow. First failures/repairs/support limits recorded. Native functional completion, serial Integration, Viewer/editor adoption and publication separate; no broad campaign/productpush/PR/merge/release.


## Native complete — 1059 direct common depth

Clean ecad28578745a1299833b385c77c8dc181efd496→249c0a6c9ec2b665dddd56f80ed0dcad1ff8415f; [native receipt6084434984](https://github.com/barocss/barocss/issues/1059#issuecomment-6084434984). Four claimed GPU/example paths only. First affected GPU build0, first actual source/API/file/browser flow PASS: five captures/eight expected refusals/getters0, actual native/Sphere both-way occlusion and native miss-region preservation, original Source0/Source1 and complete frozen frame copies, actual10008-byte F32/U16 uploads, common camera/resize/late-buffer rollback, two cold saved frames/native-source reconstruction. Live console/runtime/GL0/empty, all seven owned GL resource classes0 after double disposal; observed full-staging peaks4 programs/2 shaders/4 VAOs/6 buffers/2 attachment sets. No runtime/code/build/flow/file failure or repair. Own temporary tab/server closed; server SIGINT130 was teardown.

Unchanged current CAD provider was reused/snapshotted; no dependency build replay. GPU root b0025813ca3f53770b23b03bbfb6ec33f1a88446b08ea2af7e05f1e7eeefe152, CAD root42884d3190ce2def3dbc4b22c386bbb804a28ba4d9eef2a345a7527ed96a1dbb. Actual compiled JS/type maps, source hashes, accepted PNG and all first artifacts retained. No counted metafile graph, max-device capacity/timing, general SDF shapes/materials/inside-camera/clipped-Sphere/Shell/picking/global CAD accuracy/context-loss recovery certificate. Original CAD source equality remains host-proved, separate from GPU packet/ref validation.

The earlier broad consumer-agreement gate was corrected for the available direct GPU route before code. One immutable native delta was sent to sole Integration and actual Viewer/Render Editor consumers; no repeated handoff. Native stage COMPLETE; Integration/Viewer/editor/publication not inferred. Startup1043/1047 remains independent. Next actual source-qualified six-Face admission gap is being frozen from authentic1057 sources and old four-entry limit, without retagging closed incidence as Boolean/Solid or requiring a constructor that the source-only route does not invoke.


## Merged; integration validation pending — #1059

Exact native ecad2857→249c0a6c is present in local develop at `f043159f971644a0890bded899d092fed8568309`; [serial merge receipt6085656162](https://github.com/barocss/barocss/issues/1059#issuecomment-6085656162). Scope: one Sphere/one native Surface common depth; original CAD source remains host authority. GPU verified the exact Git merge parent/child/ancestry and easylogic author/committer, without editing Integration or replaying native flows. The immediate Integration notice was received and reconciled by GPU; this records agent receipt, not a human read or new verification.

Code is available for compatible downstream implementation with the preserved native build/actual-flow/first-failure evidence. Current integrated build/browser/Save/Open/recovery checks were NOT run in this merge-first step. Track those required follow-ups under existing #674/Integration queue; do not call them passed, fully adopted by a consumer or published. Real profile/ABI/build failures remain concrete gates. All old native/success/failure/denial receipts remain intact.
