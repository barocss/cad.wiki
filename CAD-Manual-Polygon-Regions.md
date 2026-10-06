# Closed XY polygon region prototype

[CAD manual](CAD-Manual) · [Profile builders](CAD-Manual-Profiles-and-Arcs)

## Availability

#561 native prototype `d8caaa09` is now locally prototype-integrated at `73a952a8e1ab9da105bd5cece890ef9a37d3900d` through task `7a807529e795164acc49b60050e1f2e750967df6`. Affected builds and short actual API/browser import runs passed on task and merged head; triangle area4.5, concave L area7 and bowtie rejection were checked. [Integrated result](https://github.com/barocss/barocss/issues/561#issuecomment-6017620226). Actual filled-L/prism raster remains queued in #565. Full/unit/packed/independent-reader/replay campaigns are deferred by owner.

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

[Native handoff](https://github.com/barocss/barocss/issues/562#issuecomment-6017096803). GPU raster/integration is queued, not yet proved by this native run. Broader validation remains deferred.

## Capped prism prototype #563 runs natively

`buildXYPolygonPrismPreview({bodyId,profile,distanceMM,revision})` uses the actual original region and #562 cap triangles, then adds outward side quads along +Z. Integer distance is 1..10000 mm. Authored CW/CCW order is retained; normals and triangle orientation face outward. The returned profile, region, packet, construction and report retain source IDs, original segment ranges and cap/side provenance.

Native SHA `32cc78832d6559ed4948085a801c47068a8bb68e` passed affected build and actual demo: concave L at distance 6 has 36 vertices/20 triangles, volume 42 mm3, area 110 mm2 and bounds [0,0,0]..[4,4,6]. Triangle at distance 6 has 20 vertices/12 triangles and volume 27 mm3. CW originals remain unchanged. Zero distance rejects.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-demo.mjs /tmp/barocss-polygon-prism-prototype
```

[Native handoff](https://github.com/barocss/barocss/issues/563#issuecomment-6017447056). `closedMesh:true` describes geometric closure of a display mesh with duplicated hard-normal vertices; `topologyCertified:false` and `solid:false` remain explicit. This is not a generic trimmed B-Rep cap, kernel solid, STEP or whole-solid IGES claim. Actual GPU raster and serial integration are queued in [#565](https://github.com/barocss/barocss/issues/565); native output files alone do not prove visible interoperability. Broader validation is deferred.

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

[Native handoff](https://github.com/barocss/barocss/issues/564#issuecomment-6017817527): actual build/demo passed. L height6 volume42/area110; height8 volume56/area142; replacement4x3 at height8 volume96/area136; saved/reopened then height10 volume120. Stable IDs and packet bounds update, old L remains intact, and bowtie/zero-height/mismatched references/duplicate JSON reject. GPU integration/editor and broader validation remain pending.

## Next original topology and visible authoring increments

[#566](https://github.com/barocss/barocss/issues/566) is assigned to CAD for an original Surface-backed polygon planar face with actual segment Curves, directed trim-loop/pcurve incidence and exact integer point classification. It is planned/dispatched, not yet available; existing four-natural-boundary FaceBundle remains unchanged. [#565](https://github.com/barocss/barocss/issues/565) is active for real filled-L and capped-prism Example choices and original packet/PNG lineage. Native #564 enables a later actual editor increment under #551. Existing Box workspace and CAD edge renderer remain integrated; an already-open older tab needs to load the current screen code to adopt the edge UI.

These bounded prototypes support the [commercial CAD roadmap](Commercial-CAD-Product-Vision). General feature graphs, B-Rep/intersections/trims/Boolean, freeform surfaces and assemblies remain tracked; integer preview families are not the final product ceiling.
