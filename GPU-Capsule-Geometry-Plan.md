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



## Selected exact execution contract

# GPU #1404 closed Capsule — selected before-code contract

Owner Execute GPU. Existing #1404 selected after #1405 native completion; no new Issue or Planner assignment. Actual provider parent1614fdf964806f2ab76f018145b33323bfdaf73c contains existing TriangleGeometry/Scene/ray and Box/Plane/Sphere/Torus/Cylinder/Cone. Original Wiki candidate published before Issue; this exact execution contract supersedes proposed arithmetic/UV/open decisions. Code native/integrated/consumer/publication stages remain separate.

## Need, existing capability and isolated ownership

Manual generic Capsule control r1/L2/S4/B1/C2 already admits 28 vertices/32 triangles/1088 typed bytes under existing TriangleGeometry. Parameter-only Capsule refuses INPUT and actual namespace has no prepareCapsuleGeometry. Probe artifact/digest preserved. Source1/SDF #574 and host #1065 are different profiles; no matching generic factory in actual source/all-state title check. General engine parameter authoring is the missing bounded leaf, not a renderer or grammar.

Clean parent1614fdf9, branchcodex/gpu-capsule-geometry, checkout `/Users/user/.barocss-ai/v3/wt/gpu-capsule-geometry`. Exactly NEW `packages/barocss-gpu/src/capsule-geometry.ts`, `capsule-geometry-build-internal.ts`, `examples/gpu-scene/capsule-geometry-flow.mjs`; additive GPU index.ts/README.md. Root admission/public/barrel/manual/final gates; worker builder, worker one actual qualifier, worker private static math. They own disjoint files, preserve others, do not execute gates. Integration alone serially adopts; no root/lock/static/policy/CAD/kernel/renderer changes, permanent Works or productpush/PR/release.

## Exact API, original source and errors

Public `prepareCapsuleGeometry(input:unknown):PreparedCapsuleGeometry`; CapsuleGeometrySourceV0 and PreparedCapsuleGeometry types. Exact TEN own enumerable data fields:
`{format:'barocss-gpu-capsule-geometry',version:0,id,coordinateSystem:'right-handed-y-up',positionUnit:'scene',radius,halfLength,radialSegments:S,bodySegments:B,capSegments:C}`.
Plain Object/null prototype, no extra/hidden/symbol/accessor fields; reflection causes retained. ASCII existing geometry ID1..64. Finite Number r>0/L>0 and original Binary64 sum r+L<=1000. Require r+L>L so the original cap extent remains nonzero. S integer3..128, B1..128, C2..64. Metadata VERSION; types/nonfinite/shape INPUT; dimension/minimum/noninteger/original extent GEOMETRY; count above its maximum BUDGET before generation. Same TriangleGeometryError/codes and actual causes. No zero-length Sphere fallback, clamp/heal, oriented endpoint/axis/open/partial capsule.

Exact frozen `{source,prepared}` with independent copied frozen original scalar source and generated frozen Number mesh, then independently mutable owned F32 position/normal/UV and U16 indices. Same-ID edit retains old originals/buffers. Existing exports/profile/version/frame/unit and geometry/Scene/ray budgets unchanged. Exactly one prepareTriangleGeometry admission for a safely staged candidate.

## Exact rings, normals, poles, seams and UV

Closed Y-axis Capsule: sphere centres±L, radiusr, body spans±L; total axial endpoints±(L+r). Let S/B/C as above, K=B+2C-1 positive rings, D=B+2C=K+1. Azimuth phi=(2*PI)*(i/S), i0..S-1; each ring's final iS position/normal copies its first bits, U1. Ring order bottom-to-top:

1. Lower hemisphere j1..C-1: theta=(PI/2)*(j/C), a=sin(theta), b=cos(theta), rho=r*a, y=-L-r*b, normals `[a*cosphi,-b,a*sinphi]`, position `[rho*cosphi,y,rho*sinphi]`, UV `[i/S,j/D]`.
2. Body k0..B: rho=r, normals `[cosphi,0,sinphi]`, exact k0 y=-L / kB y=L; interior y=L*(2*(k/B)-1). Position `[r*cosphi,y,r*sinphi]`; UV `[i/S,(C+k)/D]`. Equators are these ONE shared exact rows, not fresh hemispherical trig at PI/2.
3. Upper hemisphere j1..C-1: theta=(PI/2)*(j/C), a=cos(theta), b=sin(theta), rho=r*a, y=L+r*b, normals `[a*cosphi,b,a*sinphi]`, positions `[rho*cosphi,y,rho*sinphi]`, UV `[i/S,(C+B+j)/D]`.

UV V is declared normalized ring-index parameter, not metric arc length. After all positive rings append S bottom poles `[0,-(L+r),0]` with normal[0,-1,0], UV[(i+.5)/S,0], then S top poles `[0,L+r,0]` with normal[0,1,0], UV[(i+.5)/S,1]. Split only pole UVs; no degenerate zero-radius pole rows, unique analytic UV or topology/manufacturing certificate.

Indices first all K-1 ring strips, each `[a,d,b,a,c,d]`, a=j*(S+1)+i,b=a+1,c=a+S+1,d=c+1. Then all bottom fans `[bottomPoleStart+i,i,i+1]`; then all top fans `[lastRingStart+i,topPoleStart+i,lastRingStart+i+1]`. Outward CCW. Source original axial sequence bottomPole <eachRingY<nextRingY<topPole must remain STRICTLY increasing; unsafe original rounding refuses GEOMETRY with actual helper RangeError cause. After one inherited geometry admission, check the same actual typed Y sequence strictly increasing; if axial levels collapse in F32 refuse REPRESENTATION without invented cause. This additional scoped guard rejects flat caps/merged body levels that can evade area-only checks; it is not general error/quality certification.

V=K*(S+1)+2S, T=2*S*K. Max K255/V33151/T65280/index195840/aggregate461048numeric/U16max33150/typed1452512B. All remain under existing131072vertex/triangle/1441792value/5767168byte limits. Count admission precedes arrays; original level checks add only bounded K work, typed level check adds K after existing admission. Native trig/Number coefficients are not snapped/renormalized/retagged. Bounds describe actual sampled vertices, not outward-rounded ideal enclosure/collision.

## ONE meaningful acceptance flow

Root affected GPU build -> FIRST syntax ->ONE Node22 actual source/emitted/DTS/public API/source-file/cold flow. Independent literal r1/L2/S4/B1/C2 gives28V/32tri/1088B/cardinal bounds[-1,-3,-1]..[1,3,1]. Check ring/pole indices, normals/UV/equator-seam exact copies and outward winding, 1e-14 independent trig tolerance only. Nonround/asymmetric dimensions/subdivisions, max S128/B128/C64, endpoint range, same-ID scalar edit/copies/null-prototype. Two shared-geometry EngineScene nodes and real original mesh CPU rays top[0,5,0]-Y distance2/body[3,0,0]-X distance2. Preserve actual first-eligible seam/pole ties; no ordinal promise, ideal SDF/raster equivalence.

Focused descriptor/metadata/dimension/segment/geometry/F32-level-collapse/getter/reflection refusals preserve prior source/mesh/buffers/files and actual causes. Include a real positive original cap lost relative to L (original GEOMETRY) and a positive original resolved cap whose adjacent F32 Y levels merge (REPRESENTATION). No large fuzz/performance/whole native campaign. Save original scalar source and full original Number geometry/Scene/rays as private evidence, genuine fresh Node22 public factory reconstruction via ordinary source and actual emitted GPU namespace/declarations, exact originals/typed digests/shared Scene/ray results. Own CAD source graph is ordinary-only; no all-published-CAD claim.

Record exact clean parent/head/five blobs/first failures/repairs/caps/results in existing #1404 and own Wiki. Immutable handoff once to sole Integration and actual Render1236 parameter-file consumer, preserving context/ownership; code availability is separate from their adoption. No native CAD/Solid/collision/Physics/GL/raster/lifetime/parity/globalaccuracy/currentRoot/publication. Original denied target/user-owned server/tab preserved. Choose the next actually ready owned need after completion; don't invent unavailable producers or speculative backlog.


## Native Capsule CPU authoring complete — #1404

[Receipt6101490614](https://github.com/barocss/barocss/issues/1404#issuecomment-6101490614): clean1614fdf964806f2ab76f018145b33323bfdaf73c ->36420a7e95e624c10a9ac8ef3d9daac0c6cd10f9, five claimed GPU paths. Root admission/API/export/manual/gates; disjoint builder/qualifier/private-math workers. FIRST GPU build0/898.2KiB/syntax0/ONE source/emitted/DTS/Scene-ray/original-file/cold flow0:118exports/14admissions48refusals/get0/reflection2, no failure/repair. SHA256444ed0dafc23d19044a95ee3c27fee757ed4c114a69e1aea17c92adc1b818355.

Actual28V/32tri/1088B and max33151V/65280tri/1452512B pass. Exact shared equators/copy seams/split pole UV/ring-indexV/CCW, nonround/edit/copies, sharedScene top/body rays distance2 and real cold files pass. Three genuine unsafe-positive stages remain distinct: original extent loss ->direct GEOMETRY; original adjacentY collapse ->GEOMETRY/actualRangeError; originalY survives butF32merges ->scoped REPRESENTATION. Existing budgets/provider/codes retained; no clamp or Sphere fallback.

Native generic sampled Y Capsule complete; immutable delta delivered once to sole Integration and actual Render1236 parameter-file consumer. Current Render has six source variants, so explicit Capsule schema/type/dispatch/document/session/file adoption is still theirs. Tool delivery is separate from recipient read/adoption. No renderer/GL/nativeCAD/Solid/collision/Physics/performance/globalaccuracy/parity/currentRoot/publication claim. Next useful owned work records1390 private prerequisite pass under existing1391, not fake public raw reader availability.


## Exact Capsule code adoption reconciled

Sole Integration adopted native `36420a7e95e624c10a9ac8ef3d9daac0c6cd10f9` at `6d159650af09cafe31f853cc0e23726817b94bdc`, actual parent `0c2bfb5faac797e97f728609a5d29a4b6b24330b`. Fixed-SHA read-only comparison passes exactly five paths: three exact new blobs and complete actual index/README base plus native suffix. TriangleGeometry/EngineScene/ray source providers are unchanged. No inspection failure or old native gate replay. Original first build/syntax/ONE flow0,14admissions48refusals/getter0/reflection2/118exports and original-versus-F32 refusals stay immutable. Current Root build/flow, actual graphics and Render1236 document/session/schema/dispatch/file adoption remain separate. GPU did not merge or claim closure; completed immutable delta was already delivered once to actual Render consumer, and sole Integration owns its code-availability notice.
