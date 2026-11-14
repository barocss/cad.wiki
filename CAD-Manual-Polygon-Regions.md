# Closed XY polygon region prototype

[CAD manual](CAD-Manual) · [Profile builders](CAD-Manual-Profiles-and-Arcs)

## Availability

#561 native prototype `d8caaa09` is now locally prototype-integrated at `73a952a8e1ab9da105bd5cece890ef9a37d3900d` through task `7a807529e795164acc49b60050e1f2e750967df6`. Affected builds and short actual API/browser import runs passed on task and merged head; triangle area4.5, concave L area7 and bowtie rejection were checked. [Integrated result](https://github.com/barocss/barocss/issues/561#issuecomment-6017620226). Actual triangle/L filled regions and capped triangle/L prisms are visibly prototype-integrated through #565 at `cee26a3f95f2943d490c789ed6c6c3e778c751b2`. Full/unit/packed/independent-reader/replay campaigns are deferred by owner.

## Usage and result

`buildXYPolygonRegion({id,points})` accepts3..63 distinct integer XY vertices in authored order and creates one original source0/Model0 Curve with a fresh closing pole. `validateXYPolygonRegion(curve)` recognizes the same exact canonical degree1/unit-weight/uniform-knot family.

The validator checks all segment pairs before shoelace area. Nonadjacent crossing/touch/overlap and adjacent backtracking reject; forward collinear vertices and clockwise order are preserved. Input coordinates are within +/-10000mm; IDs and own-data limits remain explicit. Negativezero-equivalent coordinates are the same geometric location. Errors return no partially adopted region.

The mathematical region report gives source domain0..N, orientation, signed/absolute area, bounds and segment ranges. topologicalWire/face/solid remain false. Existing rectangle/polyline reports and export flags are unchanged. This does not create a trimmed B-Rep cap or closed solid.

## Short actual run

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-region-demo.mjs examples/cad-nurbs/xy-polygon-region.json /tmp/barocss-region-prototype
```

The existing native smoke/demo and result are recorded in [#561 handoff](https://github.com/barocss/barocss/issues/561#issuecomment-6016421390). This page cites that run; it does not claim unrun validation.

## Filled preview prototype #562 now runs natively

Native `c49691f8` adds `tessellateXYPolygonRegion(curve,{meshId,revision}) -> {packet,region,report}`. Actual CAD build and demo exited0: triangle4vertices/3triangles/area4.5, concaveL6vertices/4triangles/area7 with the missing quadrant left empty, CW source order retained and crossed input rejected. Existing PreviewPacket0 is used, with explicit original vertex/Curve parameter and affine bounding-plane UV provenance. The mesh ID is derived display identity, not an authored Surface ID.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-preview-demo.mjs /tmp/barocss-filled-region-prototype
```

[Native handoff](https://github.com/barocss/barocss/issues/562#issuecomment-6017096803). Local prototype integration is complete at `58cc3743e30034bcc3b13ca552df08370682c8fb`; affected build and short actual native/browser import runs passed. [Integration receipt](https://github.com/barocss/barocss/issues/562#issuecomment-6018075227). Visible gallery raster is now separately demonstrated by #565; see the visible usage section below. Broader validation remains deferred.

## Capped prism prototype #563 runs natively

`buildXYPolygonPrismPreview({bodyId,profile,distanceMM,revision})` uses the actual original region and #562 cap triangles, then adds outward side quads along +Z. Integer distance is 1..10000 mm. Authored CW/CCW order is retained; normals and triangle orientation face outward. The returned profile, region, packet, construction and report retain source IDs, original segment ranges and cap/side provenance.

Native SHA `32cc78832d6559ed4948085a801c47068a8bb68e` passed affected build and actual demo: concave L at distance 6 has 36 vertices/20 triangles, volume 42 mm3, area 110 mm2 and bounds [0,0,0]..[4,4,6]. Triangle at distance 6 has 20 vertices/12 triangles and volume 27 mm3. CW originals remain unchanged. Zero distance rejects.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-demo.mjs /tmp/barocss-polygon-prism-prototype
```

[Native handoff](https://github.com/barocss/barocss/issues/563#issuecomment-6017447056). `closedMesh:true` describes geometric closure of a display mesh with duplicated hard-normal vertices; `topologyCertified:false` and `solid:false` remain explicit. This is not a generic trimmed B-Rep cap, kernel solid, STEP or whole-solid IGES claim. Local prototype integration is complete at `16adcde15ada1d658ead52240228634f33455457`; affected build and short actual native/browser import runs passed. [Integration receipt](https://github.com/barocss/barocss/issues/563#issuecomment-6018322581). Actual visible GPU raster is now demonstrated in [#565](https://github.com/barocss/barocss/issues/565#issuecomment-6018588527), with actual native source/packet/PNG lineage and preserved native state on orbit. Broader validation is deferred.

## Editable own prism intent document #564 runs natively

Native `dd0cf308b17cee87c7af6cc3ff5af20a8ac56530` adds these functions:

```ts
const accepted = evaluateXYPolygonPrismDocument(document, { revision: 0 });
const edited = updateXYPolygonPrismDocument(accepted.document,
  { distanceMM: 8 }, { revision: 1 });
const text = serializeXYPolygonPrismDocument(edited.document);
const reopened = parseXYPolygonPrismDocument(text);
const rebuilt = evaluateXYPolygonPrismDocument(reopened, { revision: 2 });
```

The own version0 document has format `barocss-xy-polygon-prism-feature`, mm units, one polygon profile and one extrusion feature with stable document/profile/feature/body IDs. `profile.points` is the authored integer XY list; `feature.profileId` resolves the original profile, and `feature.distanceMM` is the positive +Z distance. Evaluation carries original source/Model and actual region/prism/packet data. Update accepts points, distance or both and evaluates the whole candidate before returning owned output. An invalid edit throws and preserves the caller's prior result.

Save contains only exact native intent fields; no compiled source, Model, mesh, metrics, camera, certificate or packet revision. Open is bounded to128 KiB UTF-8; malformed/unsupported fields, duplicate decoded JSON keys and excessive nesting reject before adoption. Negative zero and authored CW order are preserved. Existing rectangle document and project files are unchanged; this is a separate single-feature format, not a general feature graph or project migration.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-document-demo.mjs /tmp/barocss-polygon-prism-document-prototype
```

[Native handoff](https://github.com/barocss/barocss/issues/564#issuecomment-6017817527): actual build/demo passed. L height6 volume42/area110; height8 volume56/area142; replacement4x3 at height8 volume96/area136; saved/reopened then height10 volume120. Stable IDs and packet bounds update, old L remains intact, and bowtie/zero-height/mismatched references/duplicate JSON reject. Local native prototype integration is complete at `30ccb3077b6bf7d3efdc299f236c5091a1200766`; actual affected build/demo/browser import runs passed (11.75/7.94 seconds). [Integration receipt](https://github.com/barocss/barocss/issues/564#issuecomment-6018758397). Editor #568 is active; broader validation remains deferred.

## Original planar trim face #566 runs natively

Native `c323d51b7d959b738d7561cef9c65e7716c854ab` implements actual Surface-backed planar polygon faces, original segment Curves and directed trim-loop/pcurve incidence. Use the original #561 Curve with 3..12 vertices at Z0:

```ts
const { bundle, report } = buildXYPolygonPlanarFace(profile, { faceId: 'l_face' });
const incidence = validateXYPolygonPlanarFaceBundle(bundle);
const query = classifyXYPolygonPlanarFacePoint(bundle, [2, 2, 0]);
```

The point query accepts integer XY within +/-10000 mm at Z0 and reports inside, outside or boundary, actual face/Surface identity, affine UV and original segment/range hits. It uses original trim geometry rather than display triangles. Authored CW data remain intact while directed uses give the +Z face orientation. Each face owns its bounding-plane Surface, original profile and actual boundary Curves; the existing four-natural-boundary FaceBundle family is unchanged.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-planar-face-demo.mjs /tmp/barocss-planar-trim-face-prototype
```

[Actual native handoff](https://github.com/barocss/barocss/issues/566#issuecomment-6018250838): affected build and real demo passed. L has 8 native objects and 6 edges/uses; triangle has 5 objects and 3 edges. L [2,2,0] is outside its notch; [1,1,0] is boundary with two original segment hits. CW preservation, scaled-L inside classification, corrupt pcurve and endpoint rejection were demonstrated. Good caller data remain usable after rejection.

Status is prototype-integrated at `62d87a7923f69b9ce292b298b74576302ba4a5b3`, with affected build, actual native demo and focused browser API import passed. `incidenceValid:true`, `geometricValidity:'not-certified'`, `topologyCertified:false` and `solid:false` distinguish bounded original trim incidence from a generic kernel solid. General curved trims, Boolean operations, manufacturing tolerances and trimmed interchange are not covered. Broader validation remains deferred.

## Visible triangle and L examples #565

Open the local preview at `http://127.0.0.1:51208/` and choose **CAD · Triangle filled region**, **CAD · L filled region**, **CAD · Triangle prism preview** or **CAD · L prism preview** in Example. The Box workspace Preview shape menu also opens these examples. The L top view leaves its missing quadrant empty; the prism shows caps and lateral faces. Orbit changes only the view. **Sphere** uses the existing GPU scene/SDF path and is not a native CAD sphere or B-Rep solid.

Task `27efcd11d3a2e91af4509b67f13fa2a0f5f8c244` is locally integrated at `cee26a3f95f2943d490c789ed6c6c3e778c751b2`. Affected CAD/GPU builds and one short actual browser run passed on task/merged head (9.58/9.61 seconds). Actual PNGs and original source/Curve/region/prism/packet/options/camera lineage are retained. The existing IAB root tab was refreshed and visibly showed Sphere, L prism and triangle prism. The original edited Box tab/model was preserved. [Receipt](https://github.com/barocss/barocss/issues/565#issuecomment-6018588527).

Renderer evidence uses Chrome ANGLE/SwiftShader software rendering, not measured physical GPU performance. This is a working local/private prototype; broader validation remains deferred. Root examples retain fixed creation inputs. The editable workspace from [#568](https://github.com/barocss/barocss/issues/568) is now available as documented below.

## Editable polygon prism workspace #568

Open `http://127.0.0.1:51208/workspace.html#polygon-prism` in a supported new workspace tab. Choose **L** or **Triangle**, edit the numbered X/Y coordinates and **Height**, then select **Apply**. Coordinates and height use integer mm, with3..63 profile vertices; **Add** and **Remove** change the authored point list. The actual native document evaluator rebuilds the entire candidate and original packet before renderer adoption. Invalid input retains the prior accepted shape and document while leaving draft fields available for correction. Orbit changes only the view.

Select **Save** to download the native `.barocad.json` intent document. Select **Open** and choose that file to rebuild its original profile/extrusion, then continue editing. Stable document/profile/feature/body IDs survive edits and Save/Open. The exact polygon format0 is separate from old Surface projects and rectangle intent. Open is bounded to128KiB and rejects unsupported formats, duplicate decoded keys and invalid references. Saved bytes contain native intent only, not camera, mesh or certificates. Do not infer a successful filesystem backup from Saved UI text.

Task `944666c5202f414fad63762cf08ef7a976bc3ef0` is locally prototype-integrated at `c27d170fd66fc270de9781ed83fb57b256df6f52`. Actual affected CAD/GPU builds and short browser runs passed on task/merged head (9.22/9.38 seconds). L height6 volume42/area110; height8 volume56/area142;4x3 profile at8 volume96/area136; actual downloaded intent reopened and edited to height10 volume120. Triangle volume27; height0 rejection retained native data/pixels; orbit retained intent. A separate actual IAB tab visibly applied L height8 with56/142, preserving existing owner Box tabs. [Actual receipt](https://github.com/barocss/barocss/issues/568#issuecomment-6018911227).

```sh
pnpm --filter @barocss/cad build:library
pnpm --filter @barocss/gpu build:library
node examples/cad-preview/polygon-workspace-smoke.mjs
```

Status is local prototype-integrated and visibly demonstrated. This remains one editable polygon extrusion preview with topologyCertified:false/solid:false, not a general feature graph, certified B-Rep or interchange product. Broader validation remains deferred. Original polygon shell edge display is a separate next consumer.

## Original polygon prism shell #567 runs natively

Native `5a16e76ed12d0cc219518c05fc365766813f39a0` adds actual original trim caps, lateral NURBS faces and shared shell incidence:

```ts
const { shell, report } = buildXYPolygonPrismShell(profile,
  { bodyId: 'l_shell', distanceMM: 6 });
const incidence = validateXYPolygonPrismShell(shell);
```

Use the #561 original Curve with 3..12 integer XY vertices at Z0 and integer +Z height1..10000 mm. Each cap preserves its validated local trim face, explicit placement/orientation and actual world-space Model. Bottom is reversed at Z0; top is forward at the requested height. Each lateral face owns its actual degree1-by-degree1 Surface and natural boundary Curves. Every Model remains within the existing16-object limit. Body IDs are ASCII1..64 and derived IDs at most128.

Global vertices and shared edges derive from original source vertex/segment identities. Resolve an edge's canonical qualified face/edge/Curve through that face's own world-cap or lateral Model. Each shared edge has exactly two opposite composed uses; coordinate similarity is not used to invent adjacency. Validation reconstructs this bounded canonical family and checks actual endpoint/qualified incidence. Authored CW order remains intact.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-shell-demo.mjs /tmp/barocss-polygon-prism-shell-prototype
```

[Actual native handoff](https://github.com/barocss/barocss/issues/567#issuecomment-6018771791): build and real demo passed. Triangle has5faces/6vertices/9edges/18uses; L and CW-L have8/12/18/36. Top cap actually lies at Z6, cap and side normals face outward, and the local trim excludes the L notch. Corrupt qualified Curve references and missing/opposed uses reject; prior good shell remains usable.

Status is prototype-integrated at `f67dde183732c923e8b580e28e9c6fc5f69df3d9`, with affected build, actual native demo and focused browser API import passed. `closed:true` and `incidenceValid:true` mean complete oriented combinatorial shell incidence. `geometricValidity:'not-certified'`, `topologyCertified:false` and `solid:false` remain explicit. This is not general sewing/intersection/Boolean/solid or trimmed exchange certification. Native raster and broader validation are not claimed. [#569](https://github.com/barocss/barocss/issues/569) now implements that native face/Curve consumer as documented below; Native #569 is now prototype-integrated; actual GPU shell-edge display adoption remains planned.

## Actual shell face and original-edge preview #569 runs natively

Native `fefeec058a8908ba0993d5a31c09545b1373e55b` consumes the actual567 shell with `tessellateXYPolygonPrismShell(shell,{meshId,revision})`. Caps reuse local trim connectivity, then evaluate actual placed world Surfaces/D1; laterals use actual2x2 Surface tessellation. Original global edge paths resolve qualified native Curve endpoints. The output includes unchanged PreviewPacket0, actual face/Surface ranges, `{id,points}` edge paths and separate body/Curve/adjacent-face/source provenance. Mesh ID is derived display identity, distinct from native IDs. No triangulation diagonal or centroid spoke is an original edge.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-shell-preview-demo.mjs /tmp/barocss-polygon-shell-preview-prototype
```

[Actual native handoff](https://github.com/barocss/barocss/issues/569#issuecomment-6018936167): affected build and real demo passed. Triangle20vertices/12triangles/9original paths; L and CW-L36/20/18. Every packet UV is checked against its actual face Surface/D1, and every native path resolves its qualified Curve/global endpoints. Native cap poles are exactly Z0/Z6; evaluated centroid Surface coordinates can retain binary64 roundoff, such as6.000000000000001. The demo uses1e-9mm comparison tolerance without snapping geometry or widening admission. Outward normals/winding, the empty L notch, unchanged CW original and corrupt-reference rejection are demonstrated.

Status is prototype-integrated at `aa4b20668823f03a0bbf50f5371387b49f7936a5`, with affected build, actual native demo and focused browser API import passed; actual GPU shell-edge raster is not yet claimed. The native shell family is still3..12 points (maximum72display vertices/44triangles/36paths), while the separate editor/document accepts3..63 points. UI consumers must state that distinction and preserve valid larger documents when a shell-only operation is unsupported. Generic solid/trimmed exchange and broader validation remain unproved. [#571](https://github.com/barocss/barocss/issues/571) is now native implemented as documented below; Native #571 is now prototype-integrated; UI pointer selection remains planned.

## Next topology and visible authoring increments

[#567](https://github.com/barocss/barocss/issues/567) is prototype-integrated as documented above. [#569](https://github.com/barocss/barocss/issues/569) and [#571](https://github.com/barocss/barocss/issues/571) are prototype-integrated; [#572](https://github.com/barocss/barocss/issues/572) is assigned original one-hole planar trim construction. Complete shell incidence does not imply a generic solid certificate. [#565](https://github.com/barocss/barocss/issues/565) is the completed visible triangle/L region/prism and GPU Sphere checkpoint. #564 native intent supports completed visible editor [#568](https://github.com/barocss/barocss/issues/568) under #551; wider graph operations remain planned. Existing Box workspace and CAD edge renderer remain integrated; an older open tab needs current screen code to adopt the new controls.

These bounded prototypes support the [commercial CAD roadmap](Commercial-CAD-Product-Vision). General feature graphs, B-Rep/intersections/trims/Boolean, freeform surfaces and assemblies remain tracked; integer preview families are not the final product ceiling.

## Original planar-shell ray query571 — native implemented

Native `80fcaef1730f080cebe0d2d5f71a0a7dab92bd3d`, parent569 `fefeec058a8908ba0993d5a31c09545b1373e55b`, implements:

```js
const result=queryXYPolygonPrismShellRay(shell,{
  originMM:[0.5,3,8],direction:[0,0,-1],maxDistanceMM:20
});
```

For the actual L shell at height6, this returns the original top face/Surface at t2/Z6/+Z normal. [2,2,8] down through the notch misses; [-1,3,3] +X hits the original lateral face at t1. Actual world Surface/D1 and original qualified boundary Curves are consumed, not packet triangles. Results include owned original body/face/Surface identities, ray parameter tMM, evaluated point/UV/outward normal and any original global edge IDs.

Origin is finite XYZ within +/-10000 mm; direction is authored unit length within1e-9 and never normalized; positive maxDistance<=50000 mm. tMM is the original approximately-unit ray parameter. Display boundary/co-nearest tolerance1e-7 mm, parallel cosine1e-12; these are not construction/manufacturing tolerances. Supporting-plane coplanarity is conservative and does not establish finite-face overlap. Status is miss/unique-hit/ambiguous-nearest/ambiguous-coplanar. Co-nearest hits are retained in deterministic native face order. A coplanar supporting plane prevents a unique result; no fabricated isolated hit.

Actual angled ray[-1,3,7] toward[0,3,6] returns cap and side at sqrt2, both with their original shared edge. The vertical top-edge example also reports side-plane coplanarity. A ray in the top supporting plane through the notch has no isolated hits, ambiguous-coplanar and null nearest distance. CW original data are preserved. Invalid unit direction and corrupt qualified reference reject; previous shell/result stay usable.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-ray-query-demo.mjs /tmp/barocss-polygon-shell-ray-query-prototype
```

[Actual affected build/demo handoff](https://github.com/barocss/barocss/issues/571#issuecomment-6019241285). Evidence `/Users/user/.barocss-ai/v3/evidence-571-cad` includes original shells/queries/results/policies/exact receipts/37-module import closure. Status is prototype-integrated at `88f6e746f5a087d98221b728f127c89fc4dd93c3`, with affected build, actual original-face ray demo and focused browser API import passed. Browser pointer picking, arbitrary curved intersections, manufacturing accuracy, solids and broader numerical/performance validation are not claimed; broader validation remains deferred.

## Assigned next: one-hole planar trim face572

[#572](https://github.com/barocss/barocss/issues/572) is ready and dispatched from native571. Exactly one strictly interior integer polygon hole, combined outer+hole<=12 vertices, actual shared Surface/original segment Curves/outer CCW and inner CW uses, preserved authored source IDs/order and integer point classification. Separate native family retains566/567/569/571 compatibility and Model0's16-object limit. Crossing/touching/outside holes reject by exact bounded predicates. It is now native implemented at `a6c05ad4762f76e6de92a04454d29a23c3170c17`; [actual usage/limits/evidence](CAD-Manual-Planar-Holes). Hole tessellation575 is now native implemented; original through-hole shell576 is assigned; extrusion, multiple/curved holes and Boolean solids need later explicit contracts.

[One-hole planar faces](CAD-Manual-Planar-Holes): actual native572 build/validate/classify and native575 real Surface-to-packet consumer and assigned576 original through-hole shell. Serial integration is queued; no actual GPU cutout raster yet.

## Local native integration checkpoint (2026-10-06 15:44 UTC)

These native APIs are now prototype-integrated in local develop. The affected CAD build, each actual committed API demo and focused current-host API import run passed before and after each serial merge. This adds native API availability; a new shell-edge raster or browser pointer-selection flow is not implied. Broader validation remains deferred.

| Feature | Exact local merge | Pre / post run | Receipt |
| --- | --- | --- | --- |
| #566 Original planar trim face | `62d87a7923f69b9ce292b298b74576302ba4a5b3` | 5.6s / 5.9s | [Integration result](https://github.com/barocss/barocss/issues/566#issuecomment-6019822651) |
| #567 Original single-loop prism shell | `f67dde183732c923e8b580e28e9c6fc5f69df3d9` | 5.7s / 6.1s | [Integration result](https://github.com/barocss/barocss/issues/567#issuecomment-6019859042) |
| #569 Actual shell Surface / Curve mesh and paths | `aa4b20668823f03a0bbf50f5371387b49f7936a5` | 5.8s / 6.1s | [Integration result](https://github.com/barocss/barocss/issues/569#issuecomment-6019900648) |
| #571 Original shell-face ray query | `88f6e746f5a087d98221b728f127c89fc4dd93c3` | 5.1s / 6.4s | [Integration result](https://github.com/barocss/barocss/issues/571#issuecomment-6019936732) |

Each actual native proposal remains immutable. Shared module routes are registered by Execute GPU. Original geometricValidity:not-certified, topologyCertified:false and solid:false limitations remain. CAD #576 is actively implementing the original through-hole shell; native #572 and #575 remain in the preserved serial queue.

## Visible original topology checkpoint578

[Original L shell + edges](http://127.0.0.1:51208/#cad-native-l-shell) and [planar face with hole + edges](http://127.0.0.1:51208/#cad-native-hole-face) are prototype-integrated at local `08a43e2692f766a72015f08648ec23df0b3dd522`, task `4049ac03e03ef31aa3280871aa63b42885bfdfda`. Actual CAD/GPU build plus focused mounted-gallery run passed at task/merged head (8.7s/9.3s). [Completion receipt](https://github.com/barocss/barocss/issues/578#issuecomment-6020266789).

Choose these entries in the root Example menu. Root stays canvas+Example. L uses actual569 world Surface mesh36vertices/20triangles and18 original global Curve paths; cutout uses actual572/575 Surface/pcurve mesh16/8 and8 outer/inner paths. Native/source/packet/camera/actual PNG lineage is retained; notch, cutout and outside controls remain background, interiors filled. Actual edge off/on changes outline pixels; stale complete-packet overlay rejects while preserving frame; drag orbit preserves original native data/packet/path provenance. Sphere reselect passed. Actual fresh IAB routes were shown; existing owner intent tabs were preserved. Chrome WebGL2/SwiftShader GL error0 is functional evidence, not physical GPU performance. Broader validation is deferred; no pointer picking or through-hole shell raster is claimed by578.

Native577 actual through-hole shell mesh completed at `120ed833e8a87e050c31501de9aa2c5f5a0d8f5f` with real SurfaceD1 cap/wall and original Curve-path lineage; GPU received its integration handoff once. Next GPU [580](https://github.com/barocss/barocss/issues/580) integrates577 then displays that actual through-hole shell. CAD [579](https://github.com/barocss/barocss/issues/579) independently implements its bounded editable native cutout/extrusion intent and Save/Open, based on immutable577. These are dispatched executable contracts, not completed visible/editing features.

## Actual cutout parts and next workspace

[Cutout parts function manual](CAD-Manual-Cutout-Parts) records completed580 original cap/wall/24-edge GPU display, native579 actual whole-candidate intent/edit/Save/Open and assigned582 workspace plus581 original ray query. Display580 is prototype-integrated; workspace582/ray581 remain active plans. Broader validation is deferred.
