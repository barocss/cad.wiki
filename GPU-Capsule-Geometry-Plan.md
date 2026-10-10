# Authored indexed Capsule geometry

PLANNED GPU-owned native function under #660 and existing engine authoring roadmap. Existing #574 is Source1/SDF Capsule rendering and #1065 is a controlled Physics/Viewer example; neither exposes this generic parameter-to-EngineScene geometry factory. Current public factories are Box/Plane/Sphere/Torus/Cylinder/Cone. ALL-state GPU Capsule title search found only574.

## Concrete outcome and ready providers

Proposed prepareCapsuleGeometry(input:unknown):PreparedCapsuleGeometry returns copied original Capsule parameters plus admitted Number geometry and independent F32/U16 execution, using actual public prepareTriangleGeometry. prepareEngineScene and raycastEngineScene are available at actual adopted Cone d71c50f4 and current Root; no new renderer, SDF kernel or Physics shape is required. A caller can author a rounded closed body, share it across nodes, edit its dimensions and cold-rebuild its geometry from original parameters.

Execute GPU owns two new files packages/barocss-gpu/src/capsule-geometry.ts and capsule-geometry-build-internal.ts, additive src/index.ts/README and one examples/gpu-scene/capsule-geometry-flow.mjs. Sole Integration owns shared/root/lock/static/policy and exact adoption. Root/helper ownership is disjoint; do not modify existing geometry/math/Scene/ray providers.

## Proposed bounded contract — owner final freeze before code

Use a source-v0 original record consistent with existing generic factory formats: qualified ID, right-handed Y-up, scene units, radius, segment half-length and radial/body/cap subdivisions. Freeze exact format/fields/error/result/types/clean parent/allowed paths and arithmetic before implementation.

One always closed Y capsule with a positive cylindrical middle segment; no automatic zero-segment Sphere substitute, arbitrary axis/oriented endpoint mode or open/partial arc. Suggested bounds radius>0/halfLength>0/sum≤1000; radial3..128/body1..128/cap2..64. These are proposed until GPU measures topology/generated counts against unchanged TriangleGeometry limits131072vertices/triangles and5767168buffer bytes. Do not widen inherited provider budgets.

Build sampled semicircular caps and body with copied azimuth seams, shared equator joins, split pole UV vertices and outward triangle winding. Freeze actual vertex/triangle/index counts, UV layout and seam/join/pole rules; normals are sampled shading data, not an analytic exact enclosure/collision certificate. Endpoint/equator copies and generated interior/trig rounding have different guarantees. Retain original parameter numbers; caller mutation cannot change retained source/geometry, and execution arrays are independent mutable views.

Use the existing geometry admission once for the staged generated Number geometry. Reject genuine unsafe arithmetic, zero/underflow/collapsed F32 triangles, invalid normal/index/coordinate or over-budget output with actual causes. No clamp/heal/fallback, hand-authored SDF proxy or native CAD identity is substituted. Original source versus derived Number geometry versus Float32 buffers remains explicit.

## ONE observable prototype completion

After final code freeze, affected GPU library build and ONE short source/emitted/declaration/API/source-file/cold flow using actual public entry maps:

- Asymmetric radius/segment Capsule with seam/equator/pole/normal/UV/winding observations from real geometry; maximum count within unchanged caps.
- Two EngineScene nodes sharing one geometry and real triangle CPU rays with independent expected hits; this is not raster or analytic collision proof.
- Real radius/half-length/subdivision edit, original ID/parameters retained, changed mesh and accepted prior result unchanged.
- A few meaningful unknown/getter/bounds/representability/derived-admission refusals preserve source and accepted copies; no broad fuzz or numerical campaign.
- Save original parameters, independent cold reconstruction and exact actual source/emitted results/types; build/runtime first failures remain recorded.

GPU freezes the actual command/environment and records exact immutable parent→child/API/limits/actual build-run result. Native completion, local adoption, Render1236 parameter-file consumption, current #674/#1254 qualification and publication are separate stages. Actual consumer adoption reaches the owning module once after code availability.

Keep the original #1375/#1183/#1184/#1095 target denial and graphics scope. This CPU factory neither bypasses that denial nor claims first mount/pixels/resources/lifetime. Source1/CSS Capsule already exists; this does not add language syntax. No external CAD kernel, native topology/Solid/manufacturing/Physics/general accuracy/performance/parity/publication, new Work/model/schedule, productpush/PR/npm/deploy/release or broad deferred checks.

