#1348 Qualified translated-strip Body mesh — frozen before-code contract

This is a selected native child of #535/#503 supplying the missing CAD geometry input for Loader #1325. Source-only all-state audit found no matching ready CAD leaf. Before-code scope is frozen; native packet, Loader integration and release acceptance remain unrun. Authority: `source-plan.md`, `domain-normal-plan.md`, and `math-oracle-plan.md` in this evidence directory. No product code precedes the primary's Issue/Wiki freeze.

## Parent, ownership, paths

Actual clean parent: `ed5084bcb443e4844524b21bb3ddd315366b2c97`, the local Integration #1328 adoption, verified read-only. Actual branch `codex/cad2-qualified-strip-body-mesh` reuses the original CAD2 checkout `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss` prepared clean from that exact parent. Prior qualified1316 branch2890765a and immutable runtime receipts remain preserved.

FIVE paths: public `packages/barocss-cad/src/qualified-translated-strip-body-mesh.ts` (cad_strip_volume ONLY); private `packages/barocss-cad/src/qualified-translated-strip-body-mesh-domain-internal.ts` (cad_next_scope ONLY); additive `src/index.ts` and `README.md` (primary); new `examples/cad-nurbs/qualified-translated-strip-body-mesh-demo.mjs` (cad_trim_math ONLY). No shared root/lock/dependency or other product edits. Helpers are not alone and must preserve others' changes. No private alternate public constructor.

## Exactly eight public names

Runtime: `tessellateQualifiedTranslatedStripBody(body,options):QualifiedTranslatedStripBodyMeshResult`; `validateQualifiedTranslatedStripBodyMesh(result):QualifiedTranslatedStripBodyMeshReport`; `QualifiedTranslatedStripBodyMeshError`; `QualifiedTranslatedStripBodyMeshDiagnosticCode`.

Types: `QualifiedTranslatedStripBodyMeshOptions`, `QualifiedTranslatedStripBodyMeshPacket`, `QualifiedTranslatedStripBodyMeshReport`, `QualifiedTranslatedStripBodyMeshResult`. All other record types are private. Error has `name`, `code`, bounded message, and optional preserved actual cause. DiagnosticCode has EXACT entries `INPUT`, `BUDGET`, `BODY`, `SOURCE`, `TOPOLOGY`, `UV`, `NATIVE`, `ORIENTATION`, `REPRESENTABILITY`, `FILE`, `OWNED`, each value the same string.

Options EXACT `{evaluationId:string,meshId:string,subdivisionsPerOriginalUSpan:4,subdivisionsT:4,subdivisionsW:4,maximumVertices:290,maximumTriangles:576,maximumNativeSamples:1104}`. Both new IDs match `[A-Za-z_][A-Za-z0-9_]*`, length1..48, and are distinct. Existing Body IDs/options remain unchanged. No arbitrary resolution, tolerance, adaptive refinement, normal override, transform, writer, or source reparameterization.

Result EXACT eight fields `{body,options,packet,edgePaths,faceSamples,renderChunks,proof,report}`. `body` is ONE complete defensive copy of the actual QualifiedTranslatedStripBodyResult, including every source/parent/model/material/native receipt; no stripping. No extra Body copy is placed in a proof or report. All new result data is independent plain CPU own data; no caller/result mutable aliases, transfer, GPU object, detached buffer, or foreign typed-array input. Canonical packet attributes use JSON-safe numeric arrays, with explicit scalar encoding below.

## Admission, caps, file authority

Snapshot unknown inputs before reading fields: own data descriptors only, dense arrays, plain records, no accessors, prototypes other than plain/Object-null, symbols, hidden fields, cycles, functions, foreign objects, typed arrays, or nonfinite numbers. Inspect descriptors without invoking getters. Shared input references may be copied per occurrence; result records/arrays do not alias caller data. Preserve Object.is numeric bits including -0 in copied sources, metadata, stored corners, and output arrays.

New root caps: ownValues4194304, ownDepth64, arrayElements8192, recordFields64, keyCharacters128, stringCharacters262144. Limits apply to complete request/result snapshots, not only leaf arrays. Old Body ownValues1048576, 2MiB UTF16/UTF8, Model16+2 and all old producer/Source caps remain unchanged inside actual Body validation. New cap is explicitly a larger envelope, not widened parent acceptance.

Measure exact complete request `{body,options}` and complete result as canonical JSON plus ONE final newline, preserving -0 as literal `-0` and intentional source strings. Limit BOTH UTF16 units and UTF8 bytes to4194304 each. Eight-attempt maximum fixed point for result `report.fileSizes.result`; refuse FILE if unstable/over cap. Do not omit sources, ancestors, proof, observations, arrays, or native refusal states to fit. Actual first flow must measure these frozen caps, not infer fit. Encoding is pure data work; no public codec names are added.

Validate the complete copied Body through `validateQualifiedTranslatedStripBody` exactly once before any new sampler; route actual refusal BODY with cause. Parent's delegated reconstruction/source/native work is inherited and excluded from direct new counts. Root invokes no compiler, Source writer, Curve/Surface producer, Body constructor, D2, rational-to-float conversion, root solver, or adaptive sampler. Resolve all6actual supports and12actual Curves against full Body Models16+2 and qualified source refs; `sourceModelId` is actual Model.name, not sourceId. Match material sixFaceImages by role/Face ID, never array position. Parents' exact material/volume flags remain unchanged.

## Grid, order, canonical cache, actual call schedule

Original U span count `n∈[1,4]`; `q=4n+1`. Retain and verify the actual original-span quartile stations from the qualified binding observations. No uniform whole-domain replacement. T/W grids are `[0,.25,.5,.75,1]`; endpoints are copied actual chart endpoints. U stations must strictly increase numerically and bind the actual original domains; original signed-zero metadata is retained separately. No clamp, snap to a knot, rounded endpoint fabrication, or coordinate nearest search.

Shared logical cube keys are integer `[iu,it,iw]`, `iu0..q-1`, `it,iw0..4`, with at least one coordinate on a boundary. Deterministic position order:8actual global corners in the qualified Body order; then canonical Edge interior slots in Body Edge order/native parameter order; then Face interiors in Body Face order/row-major `(i,j)`. Check actual endpoint-role incidence before accepting the order. Corner authority is copied stored Vertex.world, Edge interior authority is actual World Curve D0, Face interior authority is actual support Surface D0.

Twelve canonical World Edge caches: four long U Edges have q slots, eight short Edges have5. Evaluate native World Curve D0 ONCE per slot, endpoints included: `4q+40≤108`. Each endpoint aliases the actual stored global Vertex index while retaining separate native endpoint point/gap, yielding24actual endpoint witnesses. Cache key is actual global Edge ID and slot/parameter bits. Three stored short Curves descend logically: lowerLeft/upperLeft cut→bottom; capLeft upper→lower. Map slot association from actual global endpoint IDs. Never reverse Curve DTOs or conflate cache direction with effective Use orientation.

Every Edge's2actual Face Uses evaluate actual pcurve D0 at those same canonical Curve parameters, preserving each Use ID/sense/oriented interval/local origin: `8q+80≤216` calls. These slots include24duplicate local-corner UV witnesses beyond `8q+56` unique Face boundary occurrences. Do not delete them. A corner's chosen UV witness is the first incident Use in stored Face loop order; retain the alternative witness and measured UV discrepancy. Do not assert their evaluated bits equal or force common-U values equal. Choose only actual pcurve witnesses, never an average.

Reuse these pcurve caches for lower/upper roof and cap lower/upper PlaneUV values:4q slots already counted. No extra auxiliary Curve sampler. Per UNIQUE Face grid occurrence, evaluate actual Surface D0 and attempt actual Surface D1 exactly once: `20q+50≤390` each. No alternate-corner Surface evaluation is performed; alternate pcurve UV is retained as a separate observation against chosen UV, while parent exact incidence remains authority. Other schedules are outside this frozen first profile.

Direct total native attempts=`52q+220≤1104`; no CurveD1/pcurveD1. Actual attempt counters increment before the native call; accepted exact C0 derivative refusal still counts as one D1 attempt. A successful result must match every formula, not a claimed cache budget.

## Six occupied charts and orientation

Face/grid order EXACT lower,upper,cap,base,uMin,uMax. Four long grids q×5, two end grids5×5. Chart axes lower/upper `u,t`; cap/base `u,w`; ends `t,w`.

- Walls: interiors `(u,Vmin+t*(actualRoofV(u)-Vmin))`, roofV from that wall's actual new SurfaceUV cut cache. Evaluate upper support independently; do not add rounded h to lower samples.
- Base: actual derived ruled support `(u,w)` in its true native U/V domains.
- Cap: original Plane support at BOTH-components interpolation between actual lower/upper PlaneUV cut values at original u. Original u is not Plane nativeU. Preserve native common-U last-bit differences and never invent a replacement Plane.
- Ends: actual corresponding end support `(Vmin+t*(actualEndCutV-Vmin),w)` with its actual native interval, resolved by end Face/support identity.
- All boundary occurrences: chosen actual Use pcurve UV overrides nominal chart UV; retain nominal separately, without claiming identical bits. At interior walls the original native u is the schedule u; actual boundary UV may differ. Native out-of-domain refusal is genuine; no clamp.

Canonical cache association table, where i follows the Face first axis and j its second:

| Face | j0 | j4 | i0 | iMax |
| --- | --- | --- | --- | --- |
| lower | lowerBottom[i] | lowerCut[i] | lowerLeft[4-j] | lowerRight[j] |
| upper | upperBottom[i] | upperCut[i] | upperLeft[4-j] | upperRight[j] |
| cap | lowerCut[i] | upperCut[i] | capLeft[4-j] | capRight[j] |
| base | lowerBottom[i] | upperBottom[i] | baseLeft[j] | baseRight[j] |
| uMin | lowerLeft[4-i] | upperLeft[4-i] | baseLeft[j] | capLeft[4-j] |
| uMax | lowerRight[i] | upperRight[i] | baseRight[j] | capRight[j] |

Cell diagonal is00→11; default triangles `(00,10,11)`, `(00,11,01)`. Reverse triangle winding ONCE for actual reverse Faces upper/base/uMax. Stored parent Uses already include reversal; use them to VERIFY directed boundary sequences, never flip them again. Native support normal independently uses actual Face orientation once on `du×dv`. Native normal principal outward role is lower−Y, upper+Y, base−Z, uMin−X, uMax+X, cap positive original Plane normal. Require finite nonzero normalization and correct role sign; this is sampled normal orientation, not a global new proof.

## Exact new record schemas

The definitions below are exact records. `Point=[number,number,number]`, `UV=[number,number]`, `Ref={sourceModelId:string,objectId:string}`. `Role`/orientation/local origins use the actual Body values. IDs/refs are qualified via Body, not synthesized source aliases.

Packet EXACT `{schema:'barocss-qualified-translated-strip-body-mesh',version:0,meshId,bodyId,shellId,materialCertificateId,lengthUnit:'mm',sourceFrame:'authored-xyz-no-axis-conversion',positionEncoding:'binary64-number',indexEncoding:'uint32-number',positionsMM:number[],indices:number[],vertices:Vertex[],triangles:Triangle[],bounds:{min:Point,max:Point}}`. Positions are flat3V, indices flat3F exact nonnegative uint32 integers. Bounds are actual sampled extrema, not CAD bounds/global enclosure.

Vertex EXACT `{index,key:[number,number,number],point:Point,kind:'stored-corner'|'native-edge'|'native-face',globalVertexId:string|null,globalEdgeId:string|null,faceId:string|null,sourceRef:Ref|null,edgeSampleIndex:number|null,faceSampleIndex:number|null}`. Corner sourceRef is null: stored Vertex with full retained members is authority. Other kinds resolve actual Curve/support refs; unused IDs/indices are null. `point` is a independent copy of its positionsMM triple. Every Face occurrence and render corner references its actual shared index.

Triangle EXACT `{index,faceId,role,cell:[number,number],withinCell:0|1,vertexIndices:[number,number,number],faceSampleIndices:[number,number,number]}`. Source/Use/native metadata resolves through proof.faceRanges and sample refs; do not repeat full ancestors in each triangle. Triangle arrays and flat indices agree exactly.

EdgePath EXACT `{edgeId,role,curveId,curveRef:Ref,vertexIds:[string,string],parameterRange:[number,number],logicalDirection:'increasing'|'decreasing',samples:EdgeSample[],uses:UseSamples[]}`. EdgeSample EXACT `{index,parameter,vertexIndex,point:Point,endpointVertexId:string|null,storedCorner:Point|null,endpointGapMM:number|null}`; canonical actual D0 retained even at corners. UseSamples EXACT `{useId,faceId,loopId,sense,interval:[number,number],pcurveId,origin,samples:UseSample[]}`; actual origin copied unchanged. UseSample EXACT `{index,parameter,vertexIndex,uv:UV,curvePoint:Point}`; retain all actual3pcurve coordinates and first2UV, including third coordinate check required by parent pcurve schema.

FaceSample EXACT `{index,faceId,role,supportRef:Ref,grid:[number,number],vertexIndex,nominalUV:UV,uv:UV,boundaryUseSamples:{edgeId,useId,sampleIndex}[],chosenUseId:string|null,alternateUVGap:number|null,point:Point,anchorPoint:Point,anchorGapMM:number,d1:D1State}`. For interiors boundary refs empty/chosen/alternate null; point is authority and anchorGap0. Boundary refs one at Edge interior/two at Face corner; chosen ref is first stored Use. Gap=max-coordinate UV difference for alternate witness; native World gap uses Math.hypot of actual point−anchor. D0-to-stored/native anchor gaps≤1e-7mm, finite; preserve individual gaps. No nearest weld or global error inference.

D1State EXACT union: evaluated `{status:'evaluated',point:Point,du:Point,dv:Point,orientedNormal:Point,pointGapMM:number}`; refused `{status:'refused-c0',name:string,reason:string,point:null,du:null,dv:null,orientedNormal:null,pointGapMM:null}`. Only actual exact C0 interior-knot D1 refusal from unchanged provider is admissible. Keep actual bounded name/reason≤1024 characters, no guessed count. Any other native D1 refusal is NATIVE. Evaluated D1point-to-D0 gap≤1e-7mm; nonfinite/zero-cross/normalization failure REPRESENTABILITY, wrong outward sign ORIENTATION. No synthetic native zero/facet/one-sided normal.

RenderChunk EXACT `{faceId,role,orientation,normalSource:'approximate-triangle-geometry',positionEncoding:'float32-number',normalEncoding:'float32-number',uvEncoding:'binary64-number',indexEncoding:'uint32-number',positionsMM:number[],normals:number[],parametersUV:number[],indices:number[],authorityIndices:number[],faceSampleIndices:number[],triangleIndices:number[],quantizationGapsMM:number[]}`. Six chunks, Face order. Expand each triangle to3local vertices; total≤1728. Each local UV is its retained actual FaceSample UV. Each local normal is the oriented ACTUAL binary64 triangle cross product normalized, then each component converted with Math.fround; it remains approximate. Authority/sample remaps are per corner; triangleIndices is one per local triangle; local indices are sequential triples. quantizationGapsMM is per corner actual Euclidean binary64-to-Float32 point gap.

Validate all Float32 positions/normals are finite and exactly Object.is(Math.fround(value),value). Reject triangle collapse after quantization, nonfinite cross/norm, or nonpositive binary64/Float32 triangle-cross dot stored facet normal; Float32 normal unit residual≤1e-5. No coordinate perturbation, alternate diagonal, adaptive subdivision, C0-normal replacement, or geometry snapping. Quantization gaps are observations without a global threshold/error certification. Renderer/OwnNativeFaceMesh/Loader acceptance is false; this standalone chunk lacks caller document context. Retain binary64 packet authority unchanged even when display quantization differs; a required display failure refuses whole result atomically.

## Indexed topology proof schemas

proof EXACT `{sourceCatalog,faceRanges,edgeIncidence,vertexLinks,connectedTriangles:true,connectedVertices:true,eulerCharacteristic:2,parentMaterialCertificateId,parentFlagsUnchanged:true}`.

sourceCatalog EXACT18 records `{sourceId,sourceModelId,objectId,kind:'Curve'|'Surface',globalEdgeIds:string[],faceIds:string[]}` binding actual full Models16+2 geometry, unchanged bits. sourceId and Model.name both retained. Include6supports/12Curves once each, no fixed profile ID invention.

faceRanges EXACT6 `{faceId,role,orientation,supportRef:Ref,origin,materialImageRole,chart:'u-t'|'u-w'|'t-w',gridSize:[number,number],sampleRange:[number,number],triangleRange:[number,number],vertexIndices:number[],storedUseIds:string[],boundaryPaths:{edgeId,useId,pcurveId,sense,interval:[number,number],vertexIndices:number[]}[]}`. Ranges are half-open. `vertexIndices` row-major local grid; paths follow effective stored Use traversal, and samples refer canonical caches via actual endpoint association. Retain parent origin; material image matched by actual role/ID/ref.

edgeIncidence EXACT `E` records `{vertexIndices:[number,number],uses:[{triangleIndex,side:0|1|2,from:number,to:number},{triangleIndex,side:0|1|2,from:number,to:number}],kind:'face-grid'|'face-diagonal'|'cad-edge',globalEdgeId:string|null}`. Unordered pair ascending; uses exactly2opposite. CAD Edge tag only canonical boundary segments; others null and same Face. No seam-crossing triangle, repeated triangle, orphan position, third Use, or fabricated geometric Edge.

vertexLinks EXACT `V` records `{vertexIndex,cycle:number[],triangleIndices:number[],globalVertexId:string|null,globalEdgeId:string|null}`. Derive oriented arcs from each actual incident triangle; each link node exactlyone incoming/outgoing, one connected cycle, no duplicate arc/multiple cycle. Deterministic cycle starts minimum neighbor and follows orientation. Cycle/triangle order correspond. Compare CAD corner/Edge incidence with retained parent links/Uses; no assumed uniform valence.

Require actual independent connected triangle/position graphs, all6Face ranges, counts `V=16q+18,F=32q+32,E=48q+48`, Euler2. Proven indexed closed manifold links are SEPARATE from parent exact Body embedding/material certificate. They do not prove geometric triangle embedding, global approximation error, self-intersection absence, or exact mesh volume.

## Report exact fields and counters

Report EXACT `{schema:'barocss-qualified-translated-strip-body-mesh-report',version:0,evaluationId,meshId,bodyId,shellId,materialCertificateId,spanCount,uStationCount,vertexCount,triangleCount,meshEdgeCount,faceCount:6,cadEdgeCount:12,cornerCount:8,edgeInteriorCount,faceInteriorCount,faceSampleCount,useSampleCount,renderVertexCount,nativeNormalEvaluatedCount,nativeNormalRefusedCount,maximumObservedEndpointGapMM,maximumObservedAnchorGapMM,maximumObservedD1PointGapMM,maximumObservedAlternateUVGap,maximumObservedFloat32QuantizationGapMM,fileSizes:{request:{utf16,utf8},result:{utf16,utf8}},directCounts,quality,limits,workScope:'new-root-native-attempts-parent-validation-work-retained-and-excluded',budgetFailure:'atomic-no-partial-mesh'}`.

directCounts EXACT `{bodyValidationCount:1,worldCurveD0Count:4q+40,usePCurveD0Count:8q+80,surfaceD0Count:20q+50,surfaceD1AttemptCount:20q+50,surfaceD1EvaluatedCount,surfaceD1RefusedCount,nativeAttemptCount:52q+220,curveD1Count:0,surfaceD2Count:0,sourceCompilationCount:0,sourceWriterCount:0,newBodyConstructionCount:0,rationalFloatConversionCount:0,rootSolverCount:0,refinementCount:0}`. Evaluated+refused equals attempts. Counts record actual calls via one shared attempt context, not formulas incremented without calls. Maxima for empty refused sets use0; no fabricated normal.

quality EXACT `{trimmedSixFaceSamples:true,sourceQualified:true,closedIndexedManifold:true,parentFlagsUnchanged:true,approximateTriangles:true,facetNormalsApproximate:true,float32DisplayValidated:true,storedCornerAuthority:true,welding:false,snapping:false,meshGeometricEmbedding:false,globalApproximationError:false,newSolidCertification:false,manufacturing:false,rendererAcceptance:false,loaderAcceptance:false,publication:false,ownership:'independent-copied-cpu-data-gc'}`. Parent exact restrictedSolid/volume claims remain only in full body.

limits EXACT `{maximumOriginalSpans:4,subdivisionsPerOriginalUSpan:4,subdivisionsT:4,subdivisionsW:4,maximumUStations:17,maximumVertices:290,maximumTriangles:576,maximumMeshEdges:864,maximumFaceSamples:390,maximumUseSamples:216,maximumNativeAttempts:1104,maximumRenderVertices:1728,maximumFileUTF16:4194304,maximumFileUTF8:4194304,parentBodyMaximumFileUTF16:2097152,parentBodyMaximumFileUTF8:2097152,ownValues:4194304,ownDepth:64,arrayElements:8192,recordFields:64,keyCharacters:128,stringCharacters:262144,identifierCharacters:48,maximumObservedGapMM:1e-7,normalUnitResidual:1e-5}`. No parent cap widening.

## Private helper and owned validator

Private helper operates only on main-owned already validated Body/cache data. It resolves actual six charts, chooses actual boundary UV, performs counted SurfaceD0/D1 calls through main's native-attempt context, and returns `{faceSamples,faceGrids}`. faceGrids EXACT6 `{faceId,role,orientation,gridSize,vertexIndices,sampleIndices}` before triangle construction; vertices resolved by logical-key main callbacks. Main creates World/pcurve caches and global index graph, calls helper once, adds Face interior positions from returned D0, then builds facets/Float32/proof/report. No helper compile/source sampler/root q or extra Curve evaluation. Private type names/signature may be shared internally; public DTO above is immutable. Error callback must preserve already-thrown main BUDGET/FILE/REPRESENTABILITY errors, not recast them as NATIVE.

Owned validator takes a complete getter-free result copy, rebuilds expected result from ONLY its full body/options via the public constructor, and compares every field/array/string/number with signed-zero-aware own equality. Rebuild uses one actual Body owned validation, all native attempts and all proofs; no alternate trusted public constructor/caller claim bypass. Catch underlying reconstruction as OWNED with actual cause. Return copied expected report. Genuine OWNED mutations include packet point/index/key/provenance, cache parameter/D0/UV/origin, normal status/vector/tag, actual source bit, parent/material ID, range/link/incidence, Float32 value/remap/gap, caps/counts/claims/size. Prove every mutation changes an actual value first.

Error routing: INPUT malformed/options; BUDGET owned/counter/profile limits; BODY actual parent refusal; SOURCE catalog/ref mismatch after valid parent; TOPOLOGY graph/identity/incidence/link failure; UV invalid chart/boundary incidence or sampled gap; NATIVE actual required sampler refusal; ORIENTATION wrong stored-directed/winding/outward sign; REPRESENTABILITY nonfinite/degenerate/underflow or Float32 collapse/normal arithmetic; FILE full envelope/fixedpoint; OWNED full rebuilt-result mismatch. Native cause/name/message and first partial demo output remain evidence. Never heal/refine/strip or emit a partial packet after refusal.

## ONE bounded first clean flow

Primary alone creates clean committed head, runs affected CAD build and ONE new source/API/file/cold/owned/public demo with bundled Node24.19.0 and Integration REPO_DEPS_ROOT. No helper API/runtime/build/syntax/commit execution. Preserve first failing command/runtime/source/error/partial output; repair only concrete fault at new clean commit and distinct output directory.

Fresh main warped4/Plane64 real sources→complete actual constructor chain→qualified Body h4/exact520→mesh290/576/864/390. Independently compute integer cube graph, boundary direction, caches,6nativeUV charts, indices/2oppositeUses/links/Euler/sourcecatalog/ranges, every actual D0/D1 state/gap, packet64 bits, Float32 fround values/finite triangle geometry/normals/remaps/quantization observations. Stored reverse Faces are already canonical; test one-orientation behavior rather than creating an unsupported Body reversal.

Actual UPPER18Y+1 source edit through `editSourceSurfaceControlNetWide` returned `.surface/.source/.model`, lower/Plane unchanged→fresh full h5/exact650Body→mesh with same counts but realchanged source/native points. Do not edit both sources or substitute old parents. Include ONE fresh single-span/linear profile Body (signed-zero/unrelated sibling source content permitted), verifying98/192/288/150 and480native attempts. These THREE families suffice; no seven-family/15Boolean-case or full old-producer retread. An actual #1328 output may replace one equivalent h4 construction if it adds useful source provenance within this bound; do not add a fourth family.

Retain complete authored sources, all actual parent/request/result files, caps/UTF16UTF8/-0/newline receipts, source-only metafile and emitted JS/d.ts hashes, full original actual Models16+2, actual native states, atomic immutable caller/previous file data. Run meaningful but bounded getter0/invalid/nonnoop/owned controls; preserve actual prior producer refusal stage for thin invalid controls rather than reporting mesh refusal without a reached mesh root. Full owned validator on main plus selected genuine mutations remains necessary; avoid full successful callback replay for every family/negative. ONE current compiled public replay for this new branch checks8exports/types and one full same main request/cold source/owned result. No redundant public callback campaign, broad suites, renderer/Loader/browser/GPU/physics acceptance, publication, or release.


## FIRST native completion — 2026-10-11

[Native receipt](https://github.com/barocss/barocss/issues/1348#issuecomment-6099158478).

#1348 native CAD mesh complete — ready for serial adoption

Clean immutable parent `ed5084bcb443e4844524b21bb3ddd315366b2c97` → native `84b7389cad5b330917ef3c1560993977d6672a5f`, branch `codex/cad2-qualified-strip-body-mesh`, exactly five frozen CAD package/example paths. FIRST affected `pnpm --filter @barocss/cad build:library` and ONE `node examples/cad-nurbs/qualified-translated-strip-body-mesh-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-qualified-strip-body-mesh-cad2/demo-output` both exit0. No retry or first failure. Full runtime/logs/sources/output hashes are preserved at `/Users/user/.barocss-ai/v3/evidence-qualified-strip-body-mesh-cad2`; `native-handoff.json` records the five blob IDs and all commands.

The new public tessellator and full owned validator consume an actual complete qualified1301 Body, retain all original Models16+2/material/parents, sample the six OCCUPIED trimmed Faces with actual UV, and return one shared binary64 indexed packet plus six separately tagged approximate Float32 faceted chunks. Real native calls, canonical shared12Edge cache, duplicate local-corner UV witnesses, stored8corner authority, one Face orientation, genuine C0 D1 refusals/null normals, directed two-triangle incidence, connected vertex link cycles and Euler2 are independently checked. No CurveDTO reversal, UV snap, averaging, welding, source writer/compiler, new Body, rational-float conversion or root solver.

Three fresh source chains pass: main h4/exact520 →290 vertices/576 triangles/864 meshEdges/390 Face occurrences/1104 direct native attempts; real UPPER18Y+1 Wide source edit, lower and Plane unchanged, h5/exact650 →same counts; fresh single linear signed-zero case →98/192/288/150/480. Four-span D1 states345 evaluated +45 actual C0 refusals; single150 evaluated/0 refused. Six chunks expand main to1728 corners. Independent actual source/grid/chart/normal/Float32/counter/whole-file/cold Model and one current compiled same-MAIN replay pass. 31 genuine refusals include20 nonnoop owned mutations; getter calls0, prior producer refusals0. Largest full mesh request2011904 bytes/result2806407 bytes fit the explicit new4MiB envelope; old Body2MiB and all old provider/source/Model caps remain unchanged. 101 output files, 185 CAD source inputs and 372 emitted JS/d.ts hashes retained.

This certifies indexed closed manifold topology and sampled/display arithmetic only. Parent exact material flags stay in the retained Body. No geometric triangle embedding, exact mesh volume, global approximation error, new Solid/manufacturing, Renderer/Loader or publication acceptance. Actual consumer contracts remain Loader1325/GPU1351.

Sole Integration can adopt this exact delta once. The three new leaf/private/demo blobs must match; compose additive barrel/README groups if current base advanced. Notify the actual local merge immediately; current-root screen/file/recovery stay1254/674. Planner handles once-only qualified GPU/Loader availability. No product push/PR/npm/deploy/release or broad validation. Next source-only candidate: complete-source degree4/5 Curve knot insertion under537; duplicate audit/contract freeze underway, no code/pass claimed.


## Exact local adoption1348 — 2026-10-11

Sole Integration adopted native ed5084bc→84b7389c at `aa25a3653922cd50637d5564a7604b2e635a2b44`. All FIVE native blobs match exactly; no composition needed. Code is available to existing Loader1325/GPU1351. Native source/compiled/file/topology evidence is preserved above. Status: merged; integration validation pending. Consumer and current-root screen/file/recovery1254/674 remain separate.
