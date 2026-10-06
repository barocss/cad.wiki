# Native cutout parts: create, view and edit intent

[CAD manual](CAD-Manual) · [Planar faces with holes](CAD-Manual-Planar-Holes) · [GPU CAD edges](GPU-Manual-CAD-Edges)

## Availability

Native one-hole face572, original shell576 and actual world Surface mesh577 are locally prototype-integrated. [Through-hole shell display580](https://github.com/barocss/barocss/issues/580#issuecomment-6021345263) is prototype-integrated at `089a39190d961e3ac47b165b0e55265cbd1f7d48`; actual affected build and mounted-gallery browser run passed at task/merged head (8.2s/8.5s). Actual supported IAB view was shown. Native intent/edit/Save/Open579 is implemented at `010e6219048712de05b8330a99f95c281b126e9d`, parent577 `120ed833e8a87e050c31501de9aa2c5f5a0d8f5f`, with actual API/file demo passed; GPU reconciled task `d37403133078ac1921090bd0ca95e9fdf139af09` and integrated at `5baa58a044d465f93da67e21e689023f4e6120de`. Affected CAD build, actual API/file demo and focused current-host API import passed on task/merged head (10.5s/6.8s), with42 served/41 runtime modules. [Integration receipt](https://github.com/barocss/barocss/issues/579#issuecomment-6021470911). Workspace editor582 is dispatched, not yet available. Native original face ray581 is implemented on immutable `70b7f4fe47ad994a96dd7c5270b346de5b840030`, with final affected build and actual20-query API demo passed; serial current-host integration is queued. All broader validation is deferred; private experimental.

## View the original part

Open [CAD · Through-hole shell + edges](http://127.0.0.1:51208/#cad-native-hole-shell), or choose it in the root Example menu. The actual square10x10mm with4x4mm hole and6mm +Z extrusion has two annular caps, four outer and four inner walls. Drag to orbit. Root contains canvas+Example; this gallery is read-only. An existing tab needs the supported current screen code; original owner Box/polygon intent tabs are preserved.

Actual577 mesh has64 face-local vertices/32 triangles and24 original global Curve paths. Native shell has10faces/16vertices/24edges/48opposite qualified uses, weightedEuler0. Both caps retain the empty cutout; inner wall normals face into the void. Display vertices/indices never define native topology. Original face/world Surface/Curve/source/packet/path/camera lineage is retained in owned snapshots; no slab seams or triangulation diagonals are CAD edges.

The actual top projection leaves hole-center[5,5,6] and outside[11,5,6] as background, while cap interior[1,1,6] is filled. Oblique native inner-left wall Surface/D1 midpoint[3,5,3] resolves its actual face range and visible wall shading. Actual edge off/on, stale complete-binding rejection, orbit with unchanged native data/packet/paths and existing hole-face reselect passed. Software Chrome WebGL2/SwiftShader GL error0 proves functional pixels, not physical GPU performance.

```sh
pnpm --filter @barocss/cad build:library
pnpm --filter @barocss/gpu build:library
node examples/cad-preview/native-hole-shell-gallery-smoke.mjs
```

Exact local evidence `/Users/user/.barocss-ai/v3/prototype-580-post/index.json` and actual top/oblique PNGs. Task `8217d76883964c76e7bc0b4278fc91325dccf4d8`; merged `089a39190d961e3ac47b165b0e55265cbd1f7d48`. The planar hole-face display578 remains separate from this real cap/wall part.

## Native editable intent579

A distinct `barocss-xy-polygon-prism-hole-feature` version0/mm document stores original outer/hole integer profiles and one extrusion feature, with six stable distinct document/outer/hole/feature/face/body IDs. The exact shape is in [579 contract](https://github.com/barocss/barocss/issues/579). Native data, display identity and camera are separate.

```ts
const initial = evaluateXYPolygonPrismHoleDocument(document, { revision: 1 });
const edited = updateXYPolygonPrismHoleDocument(initial.document,
  { holePoints: [[2,2],[8,2],[8,8],[2,8]], distanceMM: 8 }, { revision: 2 });
const text = serializeXYPolygonPrismHoleDocument(edited.document);
const reopened = parseXYPolygonPrismHoleDocument(text);
const rebuilt = evaluateXYPolygonPrismHoleDocument(reopened, { revision: 3 });
```

Evaluation returns owned document/evaluation/report with actual original profile sources/Models, actual572 face,576 shell and577 world SurfaceD1 mesh/original paths. Whole outer/hole/height candidate must execute before acceptance. Six IDs stay stable; both loops may translate together. Invalid intermediate loop geometry is not adopted. Initial net84/height6 gives referenceSweptVolumeMM3=504; height8 gives672; hole enlarged to6x6 yields net64/reference512; saved/reopened thenheight10 yields640. Actual top Surface/Curves, packet bounds and qualified native paths regenerate; initial result remains unchanged/reusable.

Save/Open execute the full native candidate at private display revision0. Saved JSON contains only authored intent, never compiled source/Model/topology/packet/metrics/camera/history/certificate/revision. Authored order/CW/CCW and negative-zero intent survive actual file round trip. Open requires UTF-8<=128KiB, bounded lexical duplicate-decoded-key rejection before JSON.parse, <=1024values/keys, depth6, arrays16, records12, strings128. Own dense plain data only. Unsupported format/version/units/fields/references or unusable native geometry rejects atomically.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/xy-polygon-prism-hole-document-demo.mjs /tmp/barocss-through-hole-document-prototype
```

[Actual579 handoff](https://github.com/barocss/barocss/issues/579#issuecomment-6020410719), evidence `/Users/user/.barocss-ai/v3/evidence-579-cad`. Native API/file availability is now prototype-integrated at `5baa58a044d465f93da67e21e689023f4e6120de`. Workspace controls remain assigned582; no general dependency graph is claimed.

## Supported limits and failures

Each authored loop>=3 vertices, combinedN<=12, integerXY within +/-10000mm atZ0; exactly one strict contained polygon hole. Crossing/touch/overlap/outside/bowtie profiles reject. Positive integer +Z height1..10000mm. Six authored IDs ASCII1..64, distinct and explicitly referenced; generated native/display IDs remain collision-checked. Display revision0..2147483647. Existing packet/snapshot/renderer budgets remain unchanged. Mesh max576vertices/288triangles/36two-point original paths; actual square is64/32/24. Generic curved/multiple trims, tolerances/healing/Boolean/manufacturing/exchange are not supported by this family.

geometricValidity:not-certified, topologyCertified:false and solid:false remain explicit. Native closed/incidence/Euler describe bounded oriented combinatorial completeness. Reference swept volume is a mathematical construction reference, not certified mass properties.

## Next assigned consumers

[582 workspace](https://github.com/barocss/barocss/issues/582) uses integrated579 and adds `/workspace.html#cutout-prism` for whole native outer/hole/height Apply, original edge view, actual Save/Open and atomic draw adoption. Pending drafts need Apply/Discard before Open; actual downloaded bytes/Open/native/frame must be observed. Assigned/dispatched only, not a working editor claim yet. Root stays canvas+Example.

[581 original hole-shell ray](https://github.com/barocss/barocss/issues/581) consumes actual annular caps/walls, excluding the hole and returning original face/Surface/edge identity plus conservative coplanar/co-nearest ambiguity. It changes no UI or integer-only572 admission. Actual screen-ray selection is a later separate contract. Broader unit/readers/packed/package/full/workspace/gallery/numerical/performance validation is deferred.

### Ray acceptance clarification (active581)

The original concave-L triangular hole has a natural wall support plane y20. Ray origin[20,20,8] down lies on that support plane outside the finite wall: require ambiguous-coplanar with zero finite hits under the inherited conservative policy. Adjacent notch[20,21,8] down is a no-hit/no-coplanar miss. Hole[3,23] remains miss; material[1,1] hits the top cap. The first conflicting expectation/demo exit1 remains recorded; revised final committed affected build/demo passed exit0 at `70b7f4fe47ad994a96dd7c5270b346de5b840030`. [Planner reconciliation](https://github.com/barocss/barocss/issues/581#issuecomment-6021514562). No native geometry, tolerances or query policy changed.

## Native original ray query581 (integration queued)

On the native581 checkout, call `queryXYPolygonPrismShellWithHoleRay(shell,{originMM,direction,maxDistanceMM})` on actual576/579 output. Origin is finiteXYZ±10000mm; direction must already have unit length within1e-9, maximum positive distance<=50000mm. It returns original native identity, SurfaceD1 point/UV/outward normal, co-nearest hits, all ordered finite candidates, separate coplanar supporting faces and explicit miss/unique-hit/ambiguous-nearest/ambiguous-coplanar status. Boundaries/co-nearest use1e-7mm and parallel cosine1e-12 as display classification policy, not manufacturing tolerance. Integer-only572 is unchanged; no display triangle intersections.

Actual square queries: [1,1,8] down→top t2/+Z; [5,5,8] down→miss through hole; [5,5,3]+X→inner-right x7/t2/normal-X, later outer wall t5. Diagonal [2,5,7] toward[3,5,6]→two co-nearest original faces at sqrt2, same top-hole edge. Rim [3,5,8] down→conservative coplanar ambiguity. Fractional material/hole rays and reversed original profiles ran.20 actual queries and6 invalid input families passed final native API smoke; first frozen fixture conflict is preserved. [Native handoff](https://github.com/barocss/barocss/issues/581#issuecomment-6021539807). Evidence `/Users/user/.barocss-ai/v3/evidence-581-cad`;43 native module records. GUI pointer selection and final current-host integration remain pending. Broader validation is deferred.
