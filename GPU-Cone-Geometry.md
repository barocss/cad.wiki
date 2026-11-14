# GPU Cone geometry — #1400

[Issue1400](https://github.com/barocss/barocss/issues/1400)

# Closed generic Cone CPU authoring — before-code contract

Owner: Execute GPU. Native dependency: completed #1396 `bef852311db5c7ba1b894ded68d8be546f892f75` (receipt6101046838), existing TriangleGeometry/EngineScene/ray providers at actual parent85cf445b. No Cylinder integration receipt is required to use this exact native source; adoption remains separate. Isolated checkout `/Users/user/.barocss-ai/v3/wt/gpu-cone-geometry`, branch `codex/gpu-cone-geometry`, clean parentbef85231. No new permanent Work.

## Need and existing-capability evidence

The general engine roadmap requires caller-authored generic primitives. Existing TriangleGeometry accepts the manually authored closed four-sector cone (15 vertices, 8 triangles, 528 bytes). Parameter-only Cone input refuses INPUT; actual emitted public namespace has no prepareConeGeometry. Cylinder has constant radius at each side row; rigid TRS preserves its two nonzero rings and cannot create an apex. Therefore the missing capability is only a bounded Cone parameter-to-existing-geometry authoring leaf. Existing arbitrary mesh rendering/Scene/rays stay authoritative. All-state 'gpu cone in:title' duplicate search returned no cards. SDF and native CAD profiles are separate. Actual probe and artifact digest are preserved in `existing-capability-probe.json`; no graphics test or availability is inferred.

## Owned files and parallel roles

Exactly new `packages/barocss-gpu/src/cone-geometry.ts`, `cone-geometry-build-internal.ts`, `examples/gpu-scene/cone-geometry-flow.mjs`; additive `packages/barocss-gpu/src/index.ts` and `README.md`. Root owns admission/public types/index/manual/final evidence. One worker owns only the builder; one worker owns only the flow; math helper owns only private observations. No concurrent same-file writes. GPU/CAD kernels, renderer, root/lock/policy/static and other examples excluded. Integration alone adopts the completed five-path delta.

## Frozen API, original source and compatibility

Public `prepareConeGeometry(input:unknown):PreparedConeGeometry`; public ConeGeometrySourceV0 and PreparedConeGeometry types. Exact nine own enumerable data fields:
`{format:'barocss-gpu-cone-geometry',version:0,id,coordinateSystem:'right-handed-y-up',positionUnit:'scene',radius,height,radialSegments:S,heightSegments:H}`.
Plain Object/null prototype only; no accessors, hidden/extra/symbol fields; actual reflection exceptions retain their cause. Existing ASCII geometry ID length1..64. Finite Number radius0<r<=1000 and height0<h<=2000 scene units. S integer3..128, H integer1..128. Types/nonfinite INPUT; unsupported metadata VERSION; dimension/minimum/noninteger GEOMETRY; segment value>128 BUDGET before generation. Reuse actual TriangleGeometryError and its existing codes; one prepareTriangleGeometry admission. Tiny original area/nonzero failures and Float32 underflow/collapse remain distinct. Before generation also require original h*.5>0, h/Math.hypot(h,r)>0 and r/Math.hypot(h,r)>0; otherwise GEOMETRY without an invented cause. This rejects original half-height or slope underflow that could otherwise flatten H1 Cone into two disks. These are original Number guards; nonzero Number coordinates that collapse in Float32 still use existing REPRESENTATION. No snapping, healing or silent coefficient edits.

Return exact frozen `{source,prepared}`. Copied frozen original scalar source and independent generated frozen Number geometry retain source0/right-handed-y-up/scene/CCW. Derived mutable independently owned Float32 position/normal/UV and Uint16 index buffers have no input/other-call aliases. Same-ID edit creates a new value and preserves old originals/buffers. No new public profile/schema/frame or existing exports changes beyond this additive leaf; no opaque renderer token.

## Exact geometry, work and apex choice

Always closed circular Cone along Y, origin-centred base at -h/2 and apex +h/2. No truncated/open/partial-arc cone. Side rows j0..H-1, columns i0..S. Let rho=r*(1-j/H), y=h*(j/H-.5), phi=(2*PI)*(i/S), L=Math.hypot(h,r). Positions `[rho*cosphi,y,rho*sinphi]`; normals `[(h*cosphi)/L,r/L,(h*sinphi)/L]`; UV `[i/S,j/H]`. Last column copies the first position/normal bits, with U1. This is explicit original Number operation order.

After all side rows append S distinct apex vertices `[0,h*.5,0]` in sector order. Sector midpoint phiMid=(2*PI)*((i+.5)/S), normal `[(h*cos(phiMid))/L,r/L,(h*sin(phiMid))/L]`, UV `[(i+.5)/S,1]`. Sector midpoint normals are a fixed authored shading choice at a nondifferentiable apex; no unique analytical normal claim. No degenerate top ring or apex quads.

Then append bottom rim S+1 vertices copying actual side row0 positions, normals[0,-1,0]. Disk UV `[(cosphi+1)/2,(sinphi+1)/2]` uses original angular cosine/sine, NOT scaled side normals. Last rim UV copies its first; centre position[0,actualRow0Y,0], normal[0,-1,0], UV[.5,.5]. This retains the hard cap edge.

Indices: between positive rows j0..H-2, `[a,d,b,a,c,d]` with a=j*(S+1)+i,b=a+1,c=a+S+1,d=c+1. Final top triangles `[a,apexStart+i,b]` from last positive row. Bottom fans `[centre,rim+i,rim+i+1]`. All CCW outward. V=(H+2)*(S+1), T=2*S*H. Max16770 vertices,32768 triangles,98304 index values,232464 aggregate numeric values,733248 typed bytes,Uint16 max index16769. Existing geometry/Scene/ray budgets unchanged; cardinality checks precede generation, all work bounded. Bounds describe sampled derived vertices, not outward-rounded ideal enclosure. No performance budget claim.

## ONE future actual acceptance flow

Node22 affected GPU build, first syntax, then one independently authored literal S4/H1/r1/h3 15V/8T/528B control. Check exact apex/rim/seam/UV splits and all indices with independent winding. Nonround source and H>1, max128/128, max dimensions, copies/frozen original versus mutable derived, same-ID edit. Two shared-geometry EngineScene instances and independent original mesh CPU rays: base from[0,-3,0] toward+Y distance1.5; side from[3,0,0] toward-X distance2.5 for the four-sector control. No seam/vertex triangle ordinal guarantee or SDF/raster picking claim. Save full original source/mesh/Scene/ray files; genuine cold Node22 rebuild through ordinary source and emitted public exports/actual DTS namespaces, exact originals/buffer digests/Scene/rays. Focus source type/range/metadata/segment/getter/reflection/hidden/foreign/extra/tiny original/F32 refusals, preserving prior state/files. No mock GL/browser/reader campaigns.

Record first failures and repairs, clean exact parent/head/five blobs/results/limits in Issue/Wiki, then immutable native handoff once to sole Integration and an actual dependent consumer if one exists. Native completion, code adoption, consumer/current Root validation and publication are separate. Existing actual GL policy refusal, user-owned port/server/tab and other blocked claims remain intact. No release or deployment authority.


## Native Cone CPU authoring complete — #1400

[Receipt6101117914](https://github.com/barocss/barocss/issues/1400#issuecomment-6101117914): clean bef852311db5c7ba1b894ded68d8be546f892f75 ->8dbbff137e461e8489e82e217723d4b3965a0d0b, five isolated GPU paths. Root public admission/manual/exports/final gates; parallel worker builder, worker one-flow and private math. FIRST affected build0/891.5KiB/syntax0/ONE actual source-emitted-DTS-Scene/ray-original-file-cold Node22 flow0:117 exports,14 admissions,48 refusals,get0/reflection2. No first failure or repair. SHA256fd7fdedd166200acc4b8c7e60b663e9f962a20c34adfd67874a3d4bd91336025.

Control15V/8tri/528B; maximum16770V/32768tri/733248B. Copied seams, split sector apex, hard base and angular full diskUV pass. Original half-height/slope guards precede generation; actual later original/F32 errors/copies retained. Shared Scene base ray1.5/side ray2.5, actual authored/interpolated normals, original source/mesh files and real cold providers pass. Generic always-closed Y Cone only; no nativeCAD/SDF/ideal enclosure/raster/GL/lifetime/performance/parity/publication. Immutable handoff delivered once to sole Integration; adoption/currentRoot/consumer/publication separate.

Next useful owned preparation reuses #1375 with actual Viewer #1369 CPU output adopted880e2373: exact complete-frame factory selection, visible/empty/material/accepted-state boundary. Original graphics denial and #1390 PLANNED raw-file contract remain genuine missing gates; no old flow replay or speculative new primitive/grammar cards.


## Code adoption reconciled

Sole Integration adopted native `8dbbff137e461e8489e82e217723d4b3965a0d0b` at `d71c50f46b45c12d023df870228e7bf55b14df85`, actual parent `ccc7eba04ea8612530a38d8abf23afa7918f051b`. Read-only fixed-SHA checks pass for exactly five paths: three exact new blobs and full actual index/README base plus exact native suffix, retaining Cylinder and earlier capabilities. Actual TriangleGeometry, Scene and ray files are unchanged. No inspection failure or old native gate replay. Native first build/syntax/ONE flow0 and14 admissions/48 refusals remain immutable. Code is adopted; current Root build/flow, renderer/GL/consumer/publication are separate pending stages. GPU did not merge or claim closure. Useful owned #1375 actual Viewer1369 boundary preparation is now recorded, without new speculative APIs or cards.
