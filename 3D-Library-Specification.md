## Latest confirmed owner decision — Motion retirement and own Physics

The human approved moving Viewer's required display-pose contract into Viewer [#749](https://github.com/barocss/barocss/issues/749), then retiring the independent Motion package [#750](https://github.com/barocss/barocss/issues/750), and implementing an independent own Physics prototype [#751](https://github.com/barocss/barocss/issues/751). [Current Physics manual](Physics-Manual) records its exact native scope and separate Integration stage. This supersedes the earlier Physics-deferred/Motion-core product direction. #749 is locally integrated, and the [#750 Integration receipt](https://github.com/barocss/barocss/issues/750#issuecomment-6058319316) records the separate Motion package retirement at `d57b2c23677d0e8f3a109873f4c070658eb3bf80`. Historical Motion manuals, Issues and Git receipts remain preserved. Neither local Integration proves npm publication.

The existing owner Work currently implements `packages/barocss-physics` and `examples/physics-scene`. First profile: caller-driven fixed-step translational 3D sphere dynamics with gravity and supported sphere/static-box contacts, SI metres/kg/seconds. Host rendering and collision proxies are separate from native CAD geometry; conversions to CAD/Viewer mm are explicit. Rotation, friction, joints, CCD, general CAD collision and numerical/commercial quality are not claimed by this first Issue. Planned, native, integrated, consumer and published stages remain distinct.

Spatial/Interaction remain demand-based candidates. Shader [#744](https://github.com/barocss/barocss/issues/744) is a separate language/compiler assessment; existing GPU shader execution is retained. No Shader Work was created by that assessment.

---

# Own 3D library product specification

Specification revision: **1 — 2026-10-08**. Author: Execute GPU, directly assigned by the owner under [#699](https://github.com/barocss/barocss/issues/699). Product source snapshot: local integration `19ccd0748e48f461fa6414c28c0c6dbc8b135111`; Wiki base `addb4ec48e5b9ebb27dd2b0caf861238fbc08783`. Module-owned ledgers include independently recorded newer receipts. This revision defines current contracts and required product behavior. It does not publish packages or certify commercial CAD quality.

## Read this specification

1. [Module contracts and valid/invalid examples](3D-Library-Module-Contracts).
2. [CAD native data and source profiles](CAD-Native-Model-Spec).
3. [Canonical CAD document requirements](CAD-Document-Contract).
4. [NURBS authoring and boundary contract](CAD-NURBS-Authoring-Contract).
5. [Complete capability-to-Issue map](3D-Capability-Issue-Map).
6. [Executable backlog and selection rules](3D-Library-Backlog).
7. [Evidence-based Spatial/Interaction/Physics expansion](3D-Library-Expansion-Requirements).
8. [Compiled library quickstart](3D-Library-Quickstart).

Detailed current module ledgers: [Loader LDR-01..12](Loader-Manual), [Motion MOT-01..11](Motion-Manual), [Viewer v0](Viewer-v0-Contract), [Canvas2D product requirements](Canvas2D-Product-Specification). Their author-owned contracts are retained.

[The previous specification](3D-Library-Specification-History-2026-10-08) preserves all earlier receipts. Historical task order and old pending-status tables are not the current contract.

## Product and module responsibilities

The product is an independently usable family of our own GPU, CAD, Loader, Motion, Canvas2D and Viewer libraries under [#660](https://github.com/barocss/barocss/issues/660). Commercial CAD [#503](https://github.com/barocss/barocss/issues/503) includes general geometry, topology, features, constraints, documents, assemblies, drawings and interchange. Editors and demos consume these libraries.

| Module | Owns | Does not establish by itself |
|---|---|---|
| GPU | Rendering language/compiler/IR, display buffers, camera and owned rendering resources | Native CAD validity, certified boundaries or physics |
| CAD | Native source, geometry, topology, feature/parameter/constraint semantics and native queries | Display visibility, screen picking or universal renderer frames |
| Loader | Native source loading, qualified identity transport and explicit target/display adapters | A replacement CAD kernel or exact topology from GLB |
| Motion | Own pose sampling, explicit time/playback/event/transition semantics | CAD edits, renderer ownership or a hidden clock |
| Canvas2D | Own logical-pixel scene, vector/image/glyph display and hit/lifecycle behavior | A text shaping engine, CAD kernel or editor history by implication |
| Viewer | Camera/selection/inspection composition over actual GPU and native Loader | Exact NURBS picking, certified dimensions or implicit assembly transforms |

Integration alone adopts completed product deltas and writes shared root/lock/policy files. Each module selects one real ready task. The owner directly assigned this documentation transaction; it does not resume paused #629, alter another module's current claim, or create a release gate.

## Current contract versus product requirement

Every capability records these fields before implementation:

- Stable requirement ID, user/API scenario, owning module and linked Issue.
- Exact public input/output and format/profile/version.
- Native/source/display roles, identity and revision binding.
- Units, coordinate frame, axis mapping and transform order.
- Copied or borrowed data, resource ownership and disposal.
- Accepted input family, allocation/work limits and explicit exclusions.
- Invalid input, stale-reference and failed-candidate behavior.
- Compatibility/migration policy and one observable valid/invalid acceptance flow.

Current prototype caps are support profiles, not final commercial capacity targets. A future version or wider profile requires an explicit contract and reader refusal behavior. Requirements marked planned are not accepted runtime fields.

## Native, authored and display data

Native source, control coefficients, knots, weights, domains, qualified native IDs and topology are authoritative. Feature and constraint definitions are authored data. Evaluated geometry can be authoritative for a direct-geometry definition or derived from a feature; that role must be explicit.

Display triangles, line samples, Float32 positions, camera state, Motion poses, GLB and renderer resources are derived. Mesh diagonals are not native edges. A UV parameter curve is not automatically a trimmed B-Rep boundary. Cached validity reports cannot replace native validation.

Mutating one display pose must not mutate source, UV or coefficients. Native operations must retain unrequested authored values within their declared contract. Imported IDs and generated operation IDs are different namespaces. Stable IDs do not imply automatic persistent topology naming across arbitrary edits.

## Version, unit and frame compatibility

| Family | Current convention | Reader/conversion rule |
|---|---|---|
| CAD source0/1/2 and Model0 | Native authored XYZ; lengths mm, knots/weights/parameters dimensionless | Source version, IR version and Model version are separate |
| Surface PreviewPacket0 | mm, right-handed Y-up, CCW; authored XYZ preserved | No inferred axis conversion; native/source data remain separate |
| Native face-mesh0 | part XYZ/mm with contextual face/loop metadata | Its display bridge maps `(x,z,-y)` once; do not apply that rule to ordinary source0 packets |
| Curve samples0 | mm, authored XYZ without axis conversion; original parameter domain | Current adaptive sampler profile has at most 16 original poles; native64-pole support does not widen this reader |
| Motion clip0 / clip-file0 | part XYZ/mm, seconds, positive scale, XYZW quaternion | Host supplies explicit target basis and unit mapping once |
| Canvas2D Scene versions 0..4 | logical pixels, X-right/Y-down | Scene version distinguishes strokes/fills/images/glyphs; not a CAD length frame |
| Viewer source0 profile | Declared authored Y-up/mm; actual GPU scene scale | Screen hits and display poses do not redefine native measurement space |
| Future canonical CAD document | Explicit native frame, unit, document/profile version and qualified references | [#712–#715](3D-Library-Backlog) define missing document/bridge/compatibility/export contracts |

No universal CAD up-axis, unit scale, normalized UV or topology identity is inferred. A version or profile unsupported by a reader must be refused; it cannot be relabelled as an older DTO.

## Acceptance and completion stages

| Stage | Required evidence |
|---|---|
| Planned | Requirement/Issue exists; unresolved schema or policy choices are explicit |
| Contract ready | Input/output, owner, real dependencies and one acceptance flow are frozen |
| Native implemented | Clean author commit, affected build and actual bounded native/API/file/browser result |
| Locally integrated | Immutable delta adopted once; integration receipt states its actual checks |
| Consumer adopted | Named consumer actually exercised the compatible API/data/frame version |
| Fully validated | Separately defined representative accuracy, reliability, scale and interoperability requirements pass |
| Published | Explicitly authorized registry/release action and independent artifact verification |

A CLOSED Issue, public package flag, source export or successful prototype smoke does not substitute for another stage. Validation debt stays in Issues. No broad campaign or publication was run to write this specification.

## Material current support and gaps

- GPU #670 transform and Viewer #665/#670 composition have closed implementation/integration Issues. GPU #679 mixed native Curve/Surface primitives have [native WebGL completion](https://github.com/barocss/barocss/issues/679#issuecomment-6056059408), [Viewer dependency proof](https://github.com/barocss/barocss/issues/679#issuecomment-6055753847) and [local Integration](https://github.com/barocss/barocss/issues/679#issuecomment-6056147980). Viewer #688 adoption remains separate.
- Loader #656/#658/#663/#666/#671/#675/#682/#685 are closed with separate native/target/integration receipts. Pixi #690, model-set #693, own-GPU display projection #722, wide Curve v1 neutral/Three #728, Babylon v1 #733 and v1 display GLB/GLTFLoader #735 have local Integration receipts. The combined #680/#694 Loader Three consumer awaits Integration and GPU consumer adoption. Viewer native-measurement adoption remains separate. Their actual stages are recorded in [LDR-01..12](Loader-Manual).
- Motion MOT-01..11 has local Integration receipts, including #718 glTF TRS import, #721 bounded GLB container and #724 finite cubic bake. #724 approximates motion between baked keys without a uniform error guarantee; existing import APIs still refuse cubic channels. Viewer #719 has an actual integrated own-GPU transition flow with native source/measurement retained. [Current manual and exact stages](Motion-Manual) distinguish native browser proof, current integrated file/API checks and named consumer adoption.
- Canvas2D Scene versions 0..4 is represented in current source, including image assets and glyph runs. Scene assets are caller supplied; glyph display is not text shaping or editable text. Current full product/host backlog is separately documented in Canvas2D-Product-Specification.
- Native Surface/Curve measurement specializations and the common typed native-point API are locally integrated. [#697](https://github.com/barocss/barocss/issues/697) froze their compatibility contract; [#700](https://github.com/barocss/barocss/issues/700) integrated at `73e94266789ffe940946f8827d67455c87104ccb`. The three older methods and state fields remain callable. [#719](https://github.com/barocss/barocss/issues/719) Motion transition Viewer consumer is locally integrated at `ce44dd6bd83dbf3bd18b84f9b16e0a8af5180020` with a real browser flow.
- [#696](https://github.com/barocss/barocss/issues/696) is the wide-sampling contract gap; wider native refinement/reversal does not prove wider GPU/Loader display support.

The [capability map](3D-Capability-Issue-Map) records partial support and remaining planned groups. General Boolean/sewing, arbitrary trims, persistent topology naming, full assemblies/drawings and commercial quality are not complete.
