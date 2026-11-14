# Generic indexed Plane authoring

Owner: Execute GPU. Status: READY CPU implementation. Parent: `618d9dca3ce5b87df6f3ca57ff33a37f3bbee9fb`. Checkout: `/Users/user/.barocss-ai/v3/wt/gpu-plane-geometry`, branch `codex/gpu-plane-geometry`.

## Need and dependencies

The owner's general engine goal needs original size and subdivision authoring for a flat indexed mesh. The actual ordinary source probe accepts a manually authored 2 by 1 cell plane (6 vertices, 4 triangles, 216 bytes), rejects the parameter record with existing TriangleGeometryError INPUT and finds no public preparePlaneGeometry. All-state GPU plane/grid/PlaneGeometry title searches find no equivalent card. Existing native CAD Plane, SDF Box, Box1359 and normal generation1272 have different authority or do not author a flat subdivided mesh. Reuse actual adopted TriangleGeometry1181, EngineScene1182 and raycast1187; no renderer or CAD dependency.

## Public contract

Add only `preparePlaneGeometry(input: unknown): PreparedPlaneGeometry`, plus types `PlaneGeometrySourceV0` and `PreparedPlaneGeometry`. Exact seven-field source: `{format:'barocss-gpu-plane-geometry',version:0,id,coordinateSystem:'right-handed-y-up',positionUnit:'scene',sizeXY:[width,height],segmentsXY:[nx,ny]}`. ID uses existing ASCII1..64 geometry grammar. Root plain Object/null prototype, own enumerable data only; reject extra, hidden, symbol and getter fields. Two current-realm dense ordinary arrays of exactly two finite Numbers, own data only. Length greater than2 is BUDGET before key enumeration; less than2 GEOMETRY. Sizes satisfy `0 < size <= 2000`; zero/-0/negative is GEOMETRY. Segments are integer1..128; >128 BUDGET, noninteger/<1 GEOMETRY; nonfinite/type INPUT. Metadata VERSION; record/reflection INPUT preserving actual cause. Reuse TriangleGeometryError and existing codes, no public error additions.

Return exact frozen `{source,prepared}`. Independently copy and freeze original parameters and original generated Number geometry. Independently owned mutable Float32 position/normal/UV and Uint16 indices remain separate execution buffers. No aliases to input, other calls or native data. Same ID edits produce replacements without mutating the prior result.

Plane lies in XY at z=+0, centred at origin, +Z flat normals. Row j runs bottom to top; column i left to right. Vertex index `j*(nx+1)+i`. Original Number operation order: `x=width*(i/nx-0.5)`, `y=height*(j/ny-0.5)`, z=+0; normals[0,0,1], UV[i/nx,j/ny]. For each row-major cell a=j*(nx+1)+i, b=a+1, c=a+(nx+1), d=c+1: CCW indices `[a,b,d,a,d,c]`. One actual existing prepareTriangleGeometry call performs all original/F32 admission. No clamp, enlargement, healing or alternative normals.

Work caps: V=(nx+1)(ny+1)<=16641, cells<=16384, triangles<=32768, index values<=98304, numeric values=8V+6cells<=231432, typed bytes=32V+12cells<=729120, max referenced index16640 (Uint16). All segment and size admission before attribute generation; linear V+cells work. Existing TriangleGeometry/EngineScene caps unchanged. Tiny positive values may refuse original zero area/underflow or F32 representation/collapse with the original code/cause. No rigorous rounding, native identity, topology, pixel, resource, performance or Three.js parity guarantee.

## Ownership

Root: new `packages/barocss-gpu/src/plane-geometry.ts`, additive index.ts and README.md; final gates/evidence/commit. Geometry worker: new `src/plane-geometry-build-internal.ts` only. Flow worker: new `examples/gpu-scene/plane-geometry-flow.mjs` only. Third worker: private math/budget observations only. Preserve all other edits; no overlapping writes, shared root/lock/manifest, old renderers or new permanent Works.

## One actual acceptance flow

Affected Node22 GPU build then one source/emitted/public-DTS/API/original-file/cold flow: literal2x1 grid, non-round subdivided sizes, maximum128x128 counts/index/winding/bytes, source/typed copy isolation, same-ID edit, null-prototype root, getter/reflection/early-array budget/segment budget/tiny geometry refusals retaining prior files and buffers. Compose two instances sharing one geometry, including X-90 ground orientation through existing EngineScene; run existing source-coordinate ray query with independently known point/distance/UV and +Z normal. Record actual namespace/providers/dependency graph and signed original files. No mocked DOM/GL, browser, renderer completion or broad tests. Preserve first failures/repairs. Commit exact clean parent/head and hand qualified CPU delta once to Integration; adoption/consumer/publication separate. Existing1119/1095/1297 graphics gates stay blocked and preserved.


## Native Plane CPU complete — #1376

[Receipt6100156165](https://github.com/barocss/barocss/issues/1376#issuecomment-6100156165): clean618d9dca ->c34c56ba, five frozen GPU/example paths. Root and three helpers kept disjoint implementation/flow/private math responsibilities. Firstbuild0; diagnostic wording refinement then finalbuild0/867.3KiB. Firstsyntax0. First ONEflow1: three non-round negativeX expected literals were incorrect; originaloperation .3*(1/3-.5) evaluates-.05. Qualifier-only correction, no product change. Same repairedflow/freshoutput0:112exports14accepted76refused/getter0/reflection4/earlyenum0. SHA25606d57b5417d9b2253ddfae874b263d7f5e6b3f2bc304be3ef2e7473b2ae84564.

Actual2x1/nonround/max128 geometry/UV/CCW/copies, two shared Scene instances withX-90ground, source-world raytriangle3/d3/UV[.5625,.25] and real Node22 coldsource/emitted files passed. No graphics/nativeCAD/parity claim. Immutable completed handoff delivered once to sole Integration, tool acceptance separate from adoption/read. No new actual external consumer invented. Next independent Sphere1379 implementation has its own firstbuild0; setupfullcheckout failedENOSPC, Git automatically removeditsincompletedirectory, exactsamepath/branch sparseownedpaths8.7MiB recoveredwithout other-lanecleanup. Actual source/file gate pending.


## Plane code adopted — exact reconciliation

Sole Integration adopted1376 at472429d3f3bcd6dfc264959d8bdc772a7a34988c from actualbase88f5c33a753f29f334fd3237251425521e23fe26. Read-only fixed-SHA checks confirm exactfivepaths, three native new blobs and complete actual index/manual base plus exact native suffix. No failed inspection or gate replay. Code availability is distinct from current1254/674/UI/GL/consumer/publication. Native c34c56ba and first qualifier failure/repair remain immutable. Sphere1379 separate native2449de36 awaits adoption receipt.
