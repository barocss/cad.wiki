# Generic indexed Sphere authoring

Owner: Execute GPU. READY CPU implementation. Independent sibling of Plane1376; no dependency on its uncommitted code or any graphics card. Parent618d9dca3ce5b87df6f3ca57ff33a37f3bbee9fb; checkout `/Users/user/.barocss-ai/v3/wt/gpu-sphere-geometry`, branch codex/gpu-sphere-geometry.

## Need and dependencies

The owner requests parallel general engine implementation. Actual ordinary source at618d9dca accepts independently authored six-vertex/eight-triangle sphere control (240 bytes), rejects parameter-only TriangleGeometryError INPUT and has no prepareSphereGeometry. Evidence is `/Users/user/.barocss-ai/v3/evidence-plane-geometry-gpu/next-sphere-existing-capability-probe.json`. All-state GPU sphere/indexed searches found no equivalent card. SDF Sphere emits distance shader text; normal generation1272 consumes existing triangles; native CAD Sphere has different authority. Reuse adopted TriangleGeometry1181 and EngineScene1182. No renderer, native CAD or Plane implementation dependency.

## Exact API and source

Add `prepareSphereGeometry(input:unknown):PreparedSphereGeometry` and types SphereGeometrySourceV0, PreparedSphereGeometry only. Exact eight-field source `{format:'barocss-gpu-sphere-geometry',version:0,id,coordinateSystem:'right-handed-y-up',positionUnit:'scene',radius,longitudeSegments,latitudeSegments}`. Root own enumerable data, Object/null prototype, no hidden/symbol/accessor/extra fields. ID existingASCII1..64. Finite scalar Numbers only; radius0<r<=1000, longitude integer3..128, latitude integer2..128. Zero/-0/negative radius GEOMETRY; nonfinite/type INPUT; invalid integer/lower bound GEOMETRY; any segment>128 BUDGET before generation. Metadata VERSION, reflection INPUT with actual cause. Reuse existing TriangleGeometryError/codes. No new budgets on old APIs.

Frozen exact return `{source,prepared}`. Copy and freeze original scalar source and independently generated Number geometry. Prepared mutable F32 attributes/U16 indices remain separate independent copies; no aliases to input/other call/EngineScene. Same-ID parameter edit is a fresh result, retaining previous originals/files/buffers.

## Deterministic lattice and work

Origin-centred Y-polar sphere in right-handed Y-up scene units. W=longitude, H=latitude. First all interior rings j=1..H-1, i=0..W; then W north-pole vertices; then W south-pole vertices. Ring offset=(j-1)*(W+1). theta=PI*(j/H), phi=(2*PI)*(i/W). q=[sin(theta)*cos(phi),cos(theta),sin(theta)*sin(phi)], original positions=radius*q, normals=q, UV[i/W,1-j/H]. Compute one theta sine/cosine per row. Last i=W copies first row position/normal values exactly while UV U=1. Poles literal positions[0,+/-radius,0], normals[0,+/-1,0], UV[(i+.5)/W,1 or0]. No trig snapping/normal renormalization/clamping/healing.

Triangle order: all top fans i0..W-1 `[north_i,ring1_i+1,ring1_i]`; all middle ring cells j1..H-2/i0..W-1, a=row+i,b=a+1,c=a+W+1,d=c+1, `[a,b,d,a,d,c]`; all bottom fans `[last_i,last_i+1,south_i]`. All outward CCW. Omit degenerate pole quads entirely. Pole sector UVs and seam copies are fixed authoring choices; radial smooth normals are distinct from triangle facet normals.

V=(H-1)*(W+1)+2W<=16639; T=2W*(H-1)<=32512; max referenced index16638/U16. Numeric values8V+3T<=230648; typed bytes32V+6T<=727520. All source admission precedes generation. Linear V+T work and one actual prepareTriangleGeometry call. Existing original range, area, normal and F32 nonzero/collapse checks may refuse tiny positive radii or executed trig coefficients; preserve exact error/cause and prior state. No guaranteed minimum radius or silent quality adjustment.

Bounds are actual sampled original Number vertex bounds, not analytical sphere bounds or outward rounding. Math.PI/trig/Number/F32 are executed approximations, not exact CAD/SDF coefficients or global mesh error/normal/pixel/performance certificates. Radial normals intended unit within existing1e-6 admission. Existing public profiles/kernels/renderer unchanged.

## Disjoint ownership and one flow

Root owns new src/sphere-geometry.ts, additive src/index.ts and README.md, final evidence/gates/commit. Geometry worker owns new src/sphere-geometry-build-internal.ts only. Flow worker owns new examples/gpu-scene/sphere-geometry-flow.mjs only. Separate checkout from Plane1376; no same-file writes. No shared root/lock/manifest/CAD/other owner files or permanent Works.

Node22 affected GPU build then ONE focused source/emitted/publicDTS/file/cold flow: W4/H2/radius2 literal cardinal control with predeclared absolute1e-14 tolerance for executed trig, original seam position/normal bits, pole UVs, winding and counts (13 vertices,8 triangles,464 bytes); maximum128x128 counts/all winding/U16/727520bytes, non-round radius .3, same-ID edit, independent mutable buffers/frozen originals, null-prototype root and actual accessor/reflection/segment-budget/tiny refusals retaining prior files. Two EngineScene instances share one geometry with separate translations; compare known sampled bounds through source-authoritative preparation. Files retain original scalar parameters separately from generated sampled geometry, cold process reproduces them through ordinary and emitted APIs. Dynamic actual namespace/provider/dependency hashes recorded. No fakeDOM/GL, rendered sphere or native identity claim. Record first failures/repairs/cleanparent/head and hand qualified immutable CPU delta once to Integration; adoption/consumer/publication separate.


## Scoped setup recovery and implementation stage

Fullcheckoutcreation failedENOSPC/exit128; incompletepath automaticallyremovedbyGit. Same exact branch/path sparsecheckout materializedonlyGPU,CAD,gpu-scene androotfiles,8.7MiB; no other-lane/native/evidencecleanup. BeforecodeIssue/Wiki contract retained. Root public source and separate helper nowimplemented; FIRST Node22GPUbuild0/867.1KiB. Actual source/emitted/DTS/API/file/cold qualification pending, no completedhandoff/adoption/graphics/nativeSphereclaim. [Setupreceipt](https://github.com/barocss/barocss/issues/1379).


## Native CPU Sphere authoring complete — #1379

[Receipt6100188184](https://github.com/barocss/barocss/issues/1379#issuecomment-6100188184): clean618d9dca ->2449de36, five owned GPU/example paths. Root and three helpers implemented public admission, lattice, qualifier and private math in separate responsibilities. FIRST Node22build0/867.1KiB/syntax0/ONE source-emitted-DTS-Scene-original-file-coldflow0:112exports12accepted40refused/getter0/reflection2. SHA2565afa16e059b2dbb0775afc2caecb5328bb4b31b2ecb6c8c5c0103265c9b739a8. No product gate failure or repair.

Actual low W4H2 radius2 control13V8tri464B, predeclared trig tolerance, seam bit copies, sector pole UVs, radial normals versus facets, all triangle winding, max16639V32512tri727520B/U16, nonround scalar/F32 distinction, copies/edit/nullroot/refusals/priorfiles and shared two-instance EngineScene/cold Node22 pass. Native generic sampled mesh and source params remain distinct from SDF/nativeCAD/pixels/analytic enclosure. Exact new leaf/helper/example blobs and additive index/manual handoff delivered once to sole Integration; delivery-tool acceptance is not adoption/read. Native COMPLETE; current1254/674/consumers/publication separate.

Setup failure remains separate: full checkout firstENOSPC/exit128, Git automatically removed incomplete new directory; exact branch/path restored with own sparse8.7MiB checkout, no other-lane/native/evidence cleanup. Actual free space537MiB afterflow; no global cleanup. Existing originalIAB policydenials and user-owned server/tab remain protected. Immediate next readiness assessment covers actual new knot provider composition and generic authoring contracts; no old gate replay or graphics availability invented.


## Sphere code adopted — exact reconciliation

Sole Integration adopted1379 at9e00c357559cf47abee5c0b5bd0da7c95565a960. GPU fixed-SHA check confirms five paths: three exact native new blobs and complete actual index/manual base plus exact native suffix, preserving Box/Plane. No old gate replay or inspection failure; code adopted, current1254/674/renderer/consumer/publication separate. Original native2449de36 and setupENOSPC/sparse recovery remain immutable; no GPU self-merge/closure claim.
