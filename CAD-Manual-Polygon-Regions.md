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

## Next authoring and display increments

[#564](https://github.com/barocss/barocss/issues/564) is assigned to CAD for an own intent document with editable polygon points and extrusion distance, stable references, atomic candidate evaluation and intent-only Save/Open. It is planned/dispatched, not yet available. [#565](https://github.com/barocss/barocss/issues/565) is assigned to GPU for real filled-L and capped-prism Example choices, original native packet/PNG lineage and a short actual browser run. Existing Box workspace and CAD edges remain available.

These bounded prototypes support the [commercial CAD roadmap](Commercial-CAD-Product-Vision). General feature graphs, B-Rep/intersections/trims/Boolean, freeform surfaces and assemblies remain tracked; integer preview families are not the final product ceiling.
