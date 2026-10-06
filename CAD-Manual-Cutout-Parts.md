# Native cutout parts: create, view and edit intent

[CAD manual](CAD-Manual) · [Planar faces with holes](CAD-Manual-Planar-Holes) · [GPU CAD edges](GPU-Manual-CAD-Edges)

## Availability

**Prototype-integrated locally:** original face572, shell576, world Surface mesh577, read-only shell display580, native intent579, workspace editor582, native ray query581 and screen selection/highlight584. Workspace582 task `4d3a21d9329a335855042da70bdc8f8c38d30849` merged at `553c61cefdf5892ae24dfcac50e74d0840a5c784`; actual CAD/GPU build and focused editor/native-file/browser pre/post exit0 (12.3s/13.1s), actual supported IAB editor shown. [582 receipt](https://github.com/barocss/barocss/issues/582#issuecomment-6021660332). Native581 separately merged at `aa8d9d2debfef233c585917aaa5605622474f7f4`, affected CAD build/actual native demo/focused current-host API import pre/post exit0 (8.3s/9.6s),43 served/42 runtime modules. [581 receipt](https://github.com/barocss/barocss/issues/581#issuecomment-6021716098).

Native579 immutable `010e6219048712de05b8330a99f95c281b126e9d` (parent577 `120ed833e8a87e050c31501de9aa2c5f5a0d8f5f`) was reconciled at task `d37403133078ac1921090bd0ca95e9fdf139af09` and merged at `5baa58a044d465f93da67e21e689023f4e6120de`. Affected native build/API-file/current-host import pre/post exit0 (10.5s/6.8s),42 served/41 runtime. [579 receipt](https://github.com/barocss/barocss/issues/579#issuecomment-6021470911). Screen selection584 is prototype-integrated at `7ae8baec2b12cc13a5f3ccfcc12c8461714e975d`; exact affected CAD/GPU build and actual pointer/pixel smoke passed at pre checkpoint `0cf9165b` and integrated post `7ae8baec` (28.8s/36.9s). All broader validation is deferred; private experimental, not fully validated or commercial parity.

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

[Actual579 handoff](https://github.com/barocss/barocss/issues/579#issuecomment-6020410719), evidence `/Users/user/.barocss-ai/v3/evidence-579-cad`. Native API/file availability is now prototype-integrated at `5baa58a044d465f93da67e21e689023f4e6120de`. Workspace controls are prototype-integrated582; no general dependency graph is claimed.

## Supported limits and failures

Each authored loop>=3 vertices, combinedN<=12, integerXY within +/-10000mm atZ0; exactly one strict contained polygon hole. Crossing/touch/overlap/outside/bowtie profiles reject. Positive integer +Z height1..10000mm. Six authored IDs ASCII1..64, distinct and explicitly referenced; generated native/display IDs remain collision-checked. Display revision0..2147483647. Existing packet/snapshot/renderer budgets remain unchanged. Mesh max576vertices/288triangles/36two-point original paths; actual square is64/32/24. Generic curved/multiple trims, tolerances/healing/Boolean/manufacturing/exchange are not supported by this family.

geometricValidity:not-certified, topologyCertified:false and solid:false remain explicit. Native closed/incidence/Euler describe bounded oriented combinatorial completeness. Reference swept volume is a mathematical construction reference, not certified mass properties.

## Edit, save and open the part

1. Open [Cutout prism · Create / Edit](http://127.0.0.1:51208/workspace.html#cutout-prism), also in root Example. Root stays canvas+Example.
2. Enter Outer profile and Hole profile as JSON integerXY pairs, and Height in integer mm. Click Apply to rebuild the whole candidate from original native intent. Editing fields creates a draft; Discard draft restores the accepted values.
3. Both loops may be moved together in one Apply. Original IDs remain stable. Invalid/touching/outside/unsupported input retains accepted intent, original native geometry, camera and frame.
4. Save downloads only accepted native intent, even with pending field drafts. Apply or Discard before New square cutout/Open. Open reads actual chosen bytes, parses native intent and rebuilds original world shell/packet/edges with the accepted camera. Files are UTF-8<=128KiB in the distinct supported format; old Box/polygon files are rejected, not migrated.
5. Toggle Show original edges or drag to orbit. These change view only. Same-page Box/polygon/cutout navigation preserves each accepted state and draft. On context loss accepted intent stays available for Save; reload this tool to restore the view.

Actual sequence: initial net84/reference504→height8/reference672→hole[2,2]..[8,8]/net64/reference512→both loops+20X. Actual downloaded bytes excluded pending height9. Active height7/reference448→Open downloaded intent/reference512→height10/reference640. Height0, touching-hole, malformed profile JSON, duplicate decoded JSON key, bad reference and unsupported old format retained the old accepted state. Actual top projection preserves the open hole, edges/orbit preserve native revision and original packet/path identity. First smoke file-wait/duplicate-key fixture failure was preserved and corrected; final exact pre/post passed, no production failure claimed.

```sh
pnpm --filter @barocss/cad build:library
pnpm --filter @barocss/gpu build:library
node examples/cad-preview/cutout-workspace-smoke.mjs
```

Actual file/source/world-native/intent/packet/paths/overlay/camera/backend/PNG lineage: `/Users/user/.barocss-ai/v3/prototype-582-post/index.json`, `accepted-cutout.barocad.json`, `edited-opened-cutout.png` and exact private pre/post receipts. Chrome WebGL2/SwiftShader GL error0 is functional evidence, not physical GPU performance.

## Select an original face584

**Prototype-integrated locally; broader validation deferred.** Open [Cutout prism editor](http://127.0.0.1:51208/workspace.html#cutout-prism). Choose **Select face** in Mouse mode, then click visible material. The selected original CAD face becomes blue; the status shows its original face role/ID, Surface ID, native-mm point and outward normal. Click **Clear selection** to restore the fill. Choose **Orbit** to drag the camera, then return to Select face. Show original edges remains available; the24 original shared boundaries stay on top of the face fill.

Top material selects the original top cap; a visible hole wall selects the actual inner-wall Surface. Hole center and outside clicks clear selection. A rim/coplanar or equal-distance hit is explicitly ambiguous and produces no arbitrary chosen face. No triangle picking defines CAD identity. Native581 queries the accepted original shell with the actual current Float32 camera/view-projection and CSS-to-framebuffer pixel-center mapping, mapped back into native mm. Native range limits remain; unsupported rays report unavailable rather than clamp.

Create, successful Apply and Open clear selection after adopting the new geometry. Invalid edits retain accepted geometry/frame/selection; orbit and edge display preserve the face when geometry is unchanged. Selection/camera/highlight are not native intent and do not enter Save files. Pending drafts must first Apply or Discard.

Actual short browser run covered pointer-selected top and inner wall, hole/outside miss, conservative rim ambiguity, orbit and accepted resize, edited-height selection/reset, stale packet/range rejection, invalid-height retention, clear and actual saved-intent omission. Software Chrome WebGL2/SwiftShader GL error0, no browser errors. Hidden-bottom control changed296 pixels only within0.956px of the original visible boundary; no hidden face interior highlight was observed. This is raster visibility evidence, not numerical/performance qualification. Initial visibility/resize harness failures are retained; final pre/post receipts pass.

```sh
pnpm --filter @barocss/cad build:library
pnpm --filter @barocss/gpu build:library
node examples/cad-preview/cutout-face-selection-smoke.mjs
```

[584 completion receipt](https://github.com/barocss/barocss/issues/584#issuecomment-6022146010), CLOSED/v3:done. Exact integrated head `7ae8baec2b12cc13a5f3ccfcc12c8461714e975d`; private pre/post receipts and `prototype-584-post2/index.json`, actual top/inner-wall PNGs preserve original source/packet/face/range/Surface/camera/click/pixel lineage. Planner inspected the actual selected-top PNG. The supported interaction is the cutout workspace only; edge/vertex/marquee/touch/general feature selection and whole-CAD naming remain future work.

## Native original ray query581 (prototype-integrated)

On the native581 checkout, call `queryXYPolygonPrismShellWithHoleRay(shell,{originMM,direction,maxDistanceMM})` on actual576/579 output. Origin is finiteXYZ±10000mm; direction must already have unit length within1e-9, maximum positive distance<=50000mm. It returns original native identity, SurfaceD1 point/UV/outward normal, co-nearest hits, all ordered finite candidates, separate coplanar supporting faces and explicit miss/unique-hit/ambiguous-nearest/ambiguous-coplanar status. Boundaries/co-nearest use1e-7mm and parallel cosine1e-12 as display classification policy, not manufacturing tolerance. Integer-only572 is unchanged; no display triangle intersections.

Actual square queries: [1,1,8] down→top t2/+Z; [5,5,8] down→miss through hole; [5,5,3]+X→inner-right x7/t2/normal-X, later outer wall t5. Diagonal [2,5,7] toward[3,5,6]→two co-nearest original faces at sqrt2, same top-hole edge. Rim [3,5,8] down→conservative coplanar ambiguity. Fractional material/hole rays and reversed original profiles ran.20 actual queries and6 invalid input families passed final native API smoke; first frozen fixture conflict is preserved. [Native handoff](https://github.com/barocss/barocss/issues/581#issuecomment-6021539807). Evidence `/Users/user/.barocss-ai/v3/evidence-581-cad`;43 native module records. Final current-host integration passed at `aa8d9d2debfef233c585917aaa5605622474f7f4`; Bounded cutout-workspace pointer selection584 is now integrated as described above. Broader validation is deferred.
