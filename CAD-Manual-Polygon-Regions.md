# Closed XY polygon region prototype

[CAD manual](CAD-Manual) · [Profile builders](CAD-Manual-Profiles-and-Arcs)

## Availability

#561 native prototype at `d8caaa09` builds and runs; triangle area4.5, concaveL area7 and bowtie rejection were actually checked. Full/unit/packed/independent-reader/replay campaigns are deferred by owner. Prototype integration is queued to GPU.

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

## Next implementation

[#562](https://github.com/barocss/barocss/issues/562) actively triangulates these original regions into filled existing GPU preview packets, including concaveL. Source boundary order/collinear vertices remain, output triangles are CCW/+Z, and triangle3 gets one interior centroid to preserve packet0's four-vertex minimum. API output is display geometry with explicit source/affine UV provenance, not a trimmed face/solid or new source grammar. A working short run will update this page; no completed triangulation is claimed yet.
