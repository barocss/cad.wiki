## Current delivery status — #1414

Native74333e3d→8becc7e3 is actually adopted at d48d97282092c38b02724c2f6fd563651747e3f0. The bounded public CPU geometry/Scene/ray/source/file function is complete; actual graphics/Render documents/full validation are separate. [Current usage manual](GPU-RoundedBox-Geometry) supersedes planned status wording below while preserving the original contract and history. No new execution occurred in this update.

---

# Authored indexed RoundedBox geometry

PLANNED independent GPU capability under #660. Current GPU exposes seven generic indexed parameter factories. Existing #593 implements Source1/SDF RoundedBox; it is not an indexed TriangleGeometry factory. Canonical ALL-state GPU rounded title search found593 only. This work does not require unavailable raw readers or blocked first-mount graphics.

## Ready outcome and ownership

Proposed prepareRoundedBoxGeometry(input:unknown):PreparedRoundedBoxGeometry turns retained caller dimensions/radius into a closed sampled rounded cuboid usable by current public prepareEngineScene and raycastEngineScene. Use actual prepareTriangleGeometry once for staged generated Number geometry; preserve original source and independent F32/U16 execution buffers.

Execute GPU owns only two new files packages/barocss-gpu/src/rounded-box-geometry.ts and rounded-box-geometry-build-internal.ts, additive index.ts/README and one examples/gpu-scene/rounded-box-geometry-flow.mjs. Helpers have disjoint ownership; primary freezes API/admission/barrel/docs/build/one flow. Integration owns shared/root/lock/static/policy and exact adoption. No existing kernel, renderer, Scene/ray or Source1 grammar change.

## Proposed bounded contract — owner final freeze before code

Use source-v0 fields consistent with existing factories: format/version/id, right-handed-y-up coordinateSystem, scene positionUnit, original sizeXYZ, cornerRadius and integer segments. Exact discriminator/field order/diagnostics/types/result/topology and immutable parent must be fixed before implementation.

Suggested outer dimensions0<size≤2000, radius0<r<min(sizeXYZ)/2, segments2..64. All core dimensions must remain positive and represented. Radius0 or vanished core-face profiles are not silently converted to Box/Sphere. Keep existing TriangleGeometry limits131072vertices/triangles and5767168buffer bytes.

Six planar face patches, twelve sampled quarter-cylinder edges and eight triangular sampled spherical corner octants. Freeze actual sampling arithmetic, patch winding and UV chart rules; copy canonical boundary positions/normals into split UV vertices so incident patches share bit-identical geometric boundaries. Generated interior normalization/trig rounding and retained original scalar bits have different guarantees. Split UV vertices do not certify welded B-Rep topology or analytic collision/enclosure.

Proposed triangular corner-grid maximum18744vertices/34316triangles/805704typedbytes is a planning estimate, not an executed result. Owner measures actual counts and freezes them. Reject true original extent/core/seam arithmetic loss, nonfinite/unsafe normals and Float32 triangle collapse through actual diagnostics/causes. No clamp, healing, guessed normal or fallback geometry. Prior accepted source/geometry/caller arrays remain unchanged.

## ONE actual completion flow

After final code freeze, affected GPU library build plus one public source/emitted/declaration/API/source-file/cold flow:

- Asymmetric dimensions and positive radius produce genuine rounded edges/corners with observed patch seams, CCW, normals/UVs and unchanged outer dimensions.
- Two EngineScene nodes share actual geometry; triangle CPU ray checks use independent known face expectations. No analytic contact certificate is inferred.
- Real radius/dimension/subdivision edit preserves identity/original parameters and changes generated mesh.
- Meaningful unknown/getter/radius/representability/derived-admission refusals retain accepted copies, with getter0 and actual causes.
- Save original parameters, fresh reconstruction and source/emitted original/typed-file comparison. Preserve first build/runtime failures and any bounded repair.

Record exact clean parent→child, owned delta, actual APIs/limits/commands/build-run results and first failures. Native completion, local adoption, Render1236 file/session consumer, actual graphics and currentRoot1254/674 are separate.

No CAD Fillet/Chamfer/Solid/topology, SDF/CSS syntax addition, generic Physics collision, exact global geometry/error, GL/pixels/resources/parity/performance/publication is claimed. Original1375/1183/1184/1095denial remains. No broad suites/readers/archive campaign, productpush/PR/npm/deploy/release, new Work/model/schedule or Planner approval gate. GPU selects ready order independently.

