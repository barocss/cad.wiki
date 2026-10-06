# CAD edges with shaded GPU geometry

[GPU manual](GPU-Manual) · [CAD preview](CAD-Manual-Preview-and-Workspace) · [Actual transfer](CAD-GPU-Manual-Transfer)

## Availability

**Prototype integrated locally.** [#560](https://github.com/barocss/barocss/issues/560) is closed at `ce436765107d8784e39ceaf81b84e67826217a28`. The actual affected CAD/GPU builds and short browser run passed on the committed task and merged head. Comprehensive validation is deferred by the owner; this is not fully validated or commercial parity.

## Use the visible Box tool

1. Open [the local Box workspace](http://127.0.0.1:51208/workspace.html#box).
2. Create a Box or use the initial 40 x 30 x 20 mm body. Shaded faces and edges are on by default.
3. Toggle Edges off/on and orbit the view. Display changes retain native intent and model revision.
4. Change dimensions. The host builds fresh native geometry and a newly bound edge overlay.

An already-open tab can retain old #546 screen code and lack the edge control. After the owner reported this, GPU inspected the actual IAB tab, preserved its53 x30 x36 mm body and original tab, and opened a fresh supported tab with current code. The actual fresh-tab screenshot showed outlines and the checked Original CAD edges control. Opening the supported version is required before using the new control. A Saved UI message did not prove a filesystem backup: download-event observation timed out, and no backup is claimed.

The supported Box supplies twelve actual global edges, sampled from canonical qualified FaceBundle/Curve references. Each shared edge appears once. Face-fill triangle diagonals are not supplied as CAD edges. The actual measured front-view patch showed a rear edge hidden by shaded faces. This is a bounded raster observation, not a complete hidden-line drawing system.

## Surface boundaries

Surface tools sample four actual natural boundaries through `extractSurfaceBoundary` and curve sampling, preserving original domains and IDs. The real quarter-cylinder run recorded boundaries v-min, u-max, v-max and u-min with the accepted grid-compatible sampling. These are untrimmed parameter boundaries; arbitrary trim topology remains planned.

## Renderer API

GPU imports no CAD code. The host supplies an existing PreviewPacket plus an additive `MeshEdgeOverlay` version 0:

```ts
const overlay: MeshEdgeOverlay = { version: 0, packet, paths, color: [0.1, 0.1, 0.1] };
const renderer = mountMesh(canvas, packet, options, overlay);
renderer.setEdgeOverlay(null); // display off
renderer.setEdgeOverlay(overlay); // display on for the same complete packet
renderer.update(nextPacket, options, nextOverlay);
```

Each path has a unique ASCII `id` and XYZ `points` in original mm coordinates. The complete packet is bound, including metadata, numeric arrays and bounds. IDs/revision alone do not establish freshness. The owned `edgeOverlay` getter returns current accepted data. An omitted overlay on update retains existing edges only for an exactly identical packet; a changed packet drops them unless the host passes fresh paths. Explicit null disables edges.

## Input limits and failure behavior

- 1..64 paths, 2..64 points per path, at most 4096 total points; unique ASCII IDs of length 1..128.
- Finite native coordinates within +/-1e6 mm, converted scene coordinates within +/-1000, noncollapsed consecutive double/Float32 positions and opaque RGB values in 0..1.
- Plain own JSON data and dense arrays only. A stale overlay or malformed candidate fails before adoption. The real same-ID/same-revision changed-packet run rejected it and retained prior document/frame.
- Shared candidate depth uses filled mesh polygon offset 1/1 followed by one-pixel unlit line strips with LEQUAL depth. Lines use the same placement, camera and projection as the mesh. [Khronos WebGL specification](https://registry.khronos.org/webgl/specs/1.0/) describes line/depth state; implementation evidence comes from the actual run below.

Source grammar, compiler IR, PreviewPacket, options and saved-file schemas are unchanged. Wide lines, dashed hidden edges, silhouettes, picking and selection highlighting are planned follow-ups. Resource-failure, numerical, compatibility and broader browser validation remain deferred.

## Reproduce the prototype run

```sh
pnpm --filter @barocss/cad build:library
pnpm --filter @barocss/gpu build:library
node examples/cad-preview/model-smoke.mjs --edges
```

[Integrated result](https://github.com/barocss/barocss/issues/560#issuecomment-6017415368): task `c345e90407e8c865513fb76cc6ef705eb10e6af2`; premerge `5f9ff0e89ed48cfc0b7c9a402c3886c6c92cd0c6`; merged head `ce436765107d8784e39ceaf81b84e67826217a28`. Pre/post runs exited 0 in 11.43/10.79 seconds. Local evidence: `/Users/user/.barocss-ai/v3/private-560-result.json`, `/Users/user/.barocss-ai/v3/prototype-560-post/index.json`, `box-workspace.png` and `box-front-edges.png`. Installed Chrome used software ANGLE; no physical-GPU performance claim.

## Assigned next: original trimmed shell and cutout examples

[578](https://github.com/barocss/barocss/issues/578) is ready/dispatched, not yet visible-complete. Its `cad-native-l-shell` uses actual integrated569 native cap/lateral Surface mesh and18 original global Curve paths. Its `cad-native-hole-face` uses actual integrated575 one-hole face packet and8 outer/inner native paths; the cutout must remain background and triangulation/slab seams must not appear. Existing complete-packet overlay binding, placement/camera/depth and resource rules apply. Actual source/native/packet/PNG lineage and one short browser run are required before prototype-integrated status. GPU578 does not wait for CAD577, whose through-hole shell display is a later separate consumer. Pointer selection remains planned after a bounded native ray/screen contract.
