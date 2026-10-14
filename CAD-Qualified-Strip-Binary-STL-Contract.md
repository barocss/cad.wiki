# #1559 author-selected source plan

CAD2 explicitly selects1559 as its next ready bounded stage, because real1348 fullmesh producer/validator is present at fixedparent86b1d7aeba0591eda0d09e79225af6ed20bdf9e8. Integration chooses source adoption order only.1559 is not mandatoryFIFO. Earlier1544variable-floorWorld-membership preparation is preserved under its external evidence and recorded as an unimplemented gap; no newIssue/code was created for it. Preserve all129 existingrequirements, original1544nativefailures/adoption48 and1512priority.

Five ownedpaths as baseline;47protectedsourceproviders from actualparent. OriginalSource/Body/fullMesh retained. No1528/1544cast into qualifiedtranslatedstrip packet. Root owns index/README/contract/affectedbuild/onefileflow/receipts. Three disjoint helpers own public wrapper, privateencoder, demo. They are not alone and preserve each other's work. No new dependency/kernel/oldcampaign/productpush/PR/release/sharedroot writes.

Actual source bounds (not1559observations): MeshOptions8/wholeResult8/taggedPacket15, packet schema barocss-qualified-translated-strip-body-mesh/version0/binary64 positions/uint32 indices/mm. Source has n1..4,k4n+1,V16k+18,T32k+32,E48k+48, strictbound290V/576T/1104 nativeattempts. API validates FULL result, rebuilding Body/nativecaches/proofs/display; not packetonly. Before newencoding call existing validateQualifiedTranslatedStripBodyMesh ONCE. Count inherited constructor/native/math separately.

Format source: https://www.loc.gov/preservation/digital/formats/fdd/fdd000505.shtml (80byteheader,4byteLEtrianglecount,50bytes/facet=12Float32LE+uint16attribute). Ownprofile fixes attribute0/no colors, exact84+50T bytes/max28884, fixedASCIIheader and preserved originaltriangle order. Header comment has no authoritative units; millimetres convention is explicit.

Public8 candidate: exportQualifiedTranslatedStripBodyBinaryStl, validateQualifiedTranslatedStripBodyBinaryStl, QualifiedTranslatedStripBodyBinaryStlError/DiagnosticCode; public Options/VertexLoss/Report/Result. No publicgenericSTLreader. Request2{mesh,options},Options4{evaluationId,maximumVertices:290,maximumTriangles:576,maximumBytes:28884},Result3{request,bytes,report}. Denseplain number[] bytes, uint8integer0..255/no-0, uniqueROOTbytes-field cap28884. All otherarrays8192 unchanged. Own4M/depth64/plain/getter0/cycle/sparse/record64/string262k/id48/-0JSON preserved; request4MiB/result8MiB UTF16andUTF8/newline fixedpoint8. Fullmesh near4MiB can be refused once wrapped; no fit guarantee. Existingparent/native/qcaps unchanged.

Nativepacket.positionsMM is authority; do not copy renderChunks, retessellate, rescale or weld. For each actualuniqueVertex calculate Math.fround of3 coordinates, refuse nonfinite, retain original/Float32 bits and exactq.from(original)-q.from(rounded) squared mm2 plus measuredMath.hypot componentloss. Compare allvertices. SAMEone newq200k/GCD200k/8192bits/Fractionchars5000, no qFloat conversion. DeliberateFloat32encoding counted separately.

For each originaltriangle validate exactindices/order, compute exactquantized(B-A)x(C-A) using sameq, refuse allzero COLLAPSE. Derive approximate geometricnormal using finitebinary64 arithmetic, round3Float32, check finiteunitresidual<=1e-5 and exactcross.dot(encodednormal)>0. Preserveattribute0/face/triangle metadata inreport. Encoding happens only afterallloss/facetguards. No partialpublicbytes/acceptedfile replacement afterfailure. SDK writes no file; one demo performsactualwrite andfreshread only aftersuccess.

Private trusted seam exactly4 args(packet,q,counts,callbacks), returns bytes/vertexLosses/facets/maximumSquaredDisplacementMM2/maximumMeasuredDisplacementMM. Callbacks beginVertex/beginTriangle/beginEncoding/retainPhase/fail. Parentcalls/native/compiler/rootsolver0 inleaf. Fullprefix checks before/afterparent andloss/facet/encodingphase/final, fixedboundedinnerloops. Ownedvalidator rebuilds once, bitcompares everyfield/bytes and returnsindependentcopiedreport.

One actualsourceflow: freshlyconstruct full1348MAIN throughqualifiedBody/profile, tessellateactualfullmesh, export→physicalSTLwrite→freshread→everyLEheader/count/Float32normal/vertex/attribute0/exactbytelength/facetordering/fullvertexloss. Actualsource/Model/UV/mesh/export requests/results/bytes/sourcehashes/counts/fileboundaries saved. Onecurrentemittedpublic8 andfullowned replay/coldread/rawSource contexts included; no oldcampaign. HistoricalMAIN290/576/loss0 are UNRUN for1559 and must not be claimed current. Reportactualzeroifso.

Meaningfulrefusals: malformedfullmesh/nonfinite/collapsedfacet must retainactualfirstMESH validatorcause; accepted1348alreadychecksFloat32display collapse, so do notclaim these reached newencoder. One separatelylabelled PRIVATEencoding arithmetic witness may use a copiedpacket withcoherentnumericcoordinates to exercise nonzero loss/COLLAPSE guard; no acceptedpublicMesh/Body/file from it, no authoritybypass. Selected ownednonnoopbyte/header/count/loss/normal/counter/size/source mutations andgetter/cycle/sparse; savedacceptedfile/objects unchanged. Firstfailedcommands/artifacts preserved; narrowownedrepaironly/uniquecommit/outputretry.

Report distinguishes fullmesh admission, approximationuncertified, numericloss, serialization and demoactualwrite/read. STL loses nativeIDs/unitsmetadata/UVtrims/editabletopology, providestriangle soup. Neither writesuccess norparentclosedindexedmanifold certifiesSTLwatertightness/embeddedSolid/globalapproximation/manufacturing/renderer/loader/release. OriginalSourceauthority staysretained, no native reconstruction fromSTL.

Before-code clarification: INPUT may precedeMESH fornonfinite/invalid own-data; actualfirst refusal is retained, no forcedMESH code. Private encoder arithmetic probes countmeshValidation0 and produce no acceptedpublicMesh/Body/file.

# #1559 before-code exact schema

```ts
import type {QualifiedTranslatedStripBodyMeshResult as Mesh, QualifiedTranslatedStripBodyMeshPacket as Packet} from './qualified-translated-strip-body-mesh.js';
import type {SectionFraction as F, SectionRationalContext as Q} from './section-rational-internal.js';
import type {Point} from './types.js';
export interface QualifiedTranslatedStripBodyBinaryStlOptions {
 evaluationId:string;maximumVertices:290;maximumTriangles:576;maximumBytes:28884;
}
type Request={mesh:Mesh;options:QualifiedTranslatedStripBodyBinaryStlOptions};
export interface QualifiedTranslatedStripBodyBinaryStlVertexLoss {
 vertexIndex:number;sourcePointMM:Point;float32PointMM:Point;componentLossMM:Point;
 exactSquaredDisplacementMM2:F;measuredDisplacementMM:number;
}
type VertexLoss=QualifiedTranslatedStripBodyBinaryStlVertexLoss;
type Facet={triangleIndex:number;faceId:string;vertexIndices:[number,number,number];byteOffset:number;
 normal:Point;unitResidual:number;exactCross:[F,F,F];exactNormalDotCross:F;attributeByteCount:0};
type Counts={meshValidationCount:number;vertexCount:number;coordinateFloat32RoundCount:number;
 triangleCount:number;normalFloat32RoundCount:number;exactCrossCount:number;normalAlignmentCount:number;
 encodedFloat32Count:number;encodedAttributeCount:number;encodedByteCount:number;
 curveD0Count:0;curveD1Count:0;surfaceD0Count:0;surfaceD1Count:0;sourceCompilationCount:0;
 rootSolveCount:0;rationalFloatConversionCount:0;fileWriteCount:0;fileReadCount:0};
type Size={utf16:number;utf8:number};
type Limits={maximumVertices:290;maximumTriangles:576;maximumBinaryBytes:28884;
 requestBytes:4194304;resultBytes:8388608;ownValues:4194304;ownDepth:64;arrayElements:8192;
 byteArrayElements:28884;recordFields:64;keyCharacters:128;stringCharacters:262144;identifierCharacters:48;
 rationalOperations:200000;gcdSteps:200000;rationalIntegerBits:8192;fractionIntegerCharacters:5000;
 maximumRationalFloatConversions:0;normalUnitResidual:1e-5;maximumSettlePasses:8};
export interface QualifiedTranslatedStripBodyBinaryStlReport {
 schema:'barocss-qualified-translated-strip-body-binary-stl';version:0;evaluationId:string;
 meshId:string;bodyId:string;shellId:string;materialCertificateId:string;vertexCount:number;
 triangleCount:number;byteLength:number;headerASCII:'BaroCSS binary STL | mm convention | approximate facets';
 format:'binary-stl';byteOrder:'little-endian';lengthUnit:'mm';
 unitSource:'caller-convention-not-stl-metadata';sourceFrame:'authored-xyz-no-axis-conversion';
 positionEncoding:'float32';byteEncoding:'dense-uint8-number-array';attributePolicy:'zero-no-colors';
 normalSource:'approximate-quantized-triangle-geometry';vertexLosses:VertexLoss[];facets:Facet[];
 maximumSquaredDisplacementMM2:F;maximumMeasuredDisplacementMM:number;
 directCounts:Counts;inheritedMeshReport:Mesh['report'];rationalCounts:ReturnType<Q['counts']>;
 numericPolicy:{source:'whole-validated-binary64-packet-positions';coordinates:'Math.fround-no-transform';
 loss:'exact-rational-components-and-squared-distance-plus-measured-hypot';
 collapse:'exact-zero-cross-after-float32-quantization';normal:'approximate-unit-float32-with-exact-positive-cross-dot';
 originalTriangleOrderPreserved:true;originalIndexedVertexMappingRetained:true;nativeKernelQueries:false;
 resampling:false;rescaling:false;welding:false;snapPerformed:false;rootRationalFloatConversion:false};
 quality:{wholeNativeMeshValidated:true;originalMeshRetained:true;parentFlagsUnchanged:true;
 allOriginalVerticesCompared:true;float32LossMeasured:true;exactQuantizedCollapseChecked:true;
 serializationCertified:true;approximateFacets:true;approximateNormals:true;
 nativeIdentityEmbedded:false;nativeUnitsMetadataEmbedded:false;nativeUVTrimsEmbedded:false;
 editableTopologyEmbedded:false;stlWatertightnessCertified:false;stlManifoldCertified:false;
 stlEmbeddedSolidCertified:false;globalApproximationErrorCertified:false;manufacturingToleranceCertified:false;
 rendererAcceptance:false;loaderAcceptance:false;fileWrittenByAPI:false;fileReadByAPI:false;
 publication:false;ownership:'independent-copied-cpu-data-gc'};
 fileSizes:{request:Size;result:Size};ownValues:number;limits:Limits;
 workScope:'one-full-mesh-validation-and-new-binary-encoding-with-inherited-work-separated';
 budgetFailure:'atomic-no-partial-binary-stl';
}
export interface QualifiedTranslatedStripBodyBinaryStlResult {request:Request;bytes:number[];report:QualifiedTranslatedStripBodyBinaryStlReport}
type Code='INPUT'|'IDENTITY'|'MESH'|'BINDING'|'REPRESENTABILITY'|'COLLAPSE'|'NORMAL'|'BUDGET'|'FILE'|'OWNED';
type Context={phase:'input'|'mesh'|'loss'|'facet'|'encoding'|'file'|'owned';vertexIndex:number|null;triangleIndex:number|null;directCounts:Counts};
// Runtime companions: QualifiedTranslatedStripBodyBinaryStlError(code,detail,context,cause?) and frozen DiagnosticCode.
// exportQualifiedTranslatedStripBodyBinaryStl(mesh:Mesh,options:Options):Result
// validateQualifiedTranslatedStripBodyBinaryStl(input:unknown):Report (rebuild ONCE, copied report).
```

Private alias exports: `QualifiedStlCounts/Facet/VertexLoss/EncodingResult/EncodingCallbacks`.
Exactly4-argument runtime: `encodeQualifiedStripBinaryStlTrusted(packet:Packet,q:Q,counts:Counts,callbacks)`.
Return exactly5: `{bytes,vertexLosses,facets,maximumSquaredDisplacementMM2,maximumMeasuredDisplacementMM}`.
Callbacks exactly5: beginVertex(index),beginTriangle(index),beginEncoding(),retainPhase(data),fail(code,detail,cause?).
retainPhase data exactly3 `{vertexLosses,facets,bytes}`; bytes is null until finalencoding. Call aftercomplete loss andfacet phases andfinalencoding, neveran extra q or provider call. fail codes BINDING/REPRESENTABILITY/COLLAPSE/NORMAL/BUDGET only; rootwrapsactualphase/counters.

Success: meshValidationCount1,V vertexCount,3V coordinate round calls,T triangle/exactCross/normalAlignment count,3T normal round calls,12T Float32 field writes,T uint16attribute writes,84+50T actualbyteswritten. All7 new native/compiler/solver/qFloat counters andAPIfileRead/Write0. Parentfull work staysinherited; deliberateFloat32calls are NOT labelledqFloat/nativeSurface work.
Byte length mustequal84+50T. Fixed80byteASCIIheader, uint32LE count, eachfacetnormal+3vertices using roundeduniquevertex list, uint16LE0. DenseROOTbytes field alone hasmax28884; genericarrays8192 andparentcaps unchanged. No publicreaderorNodeFS import.

Demo encoder-private arithmetic coverage is separate from full publicMesh acceptance: one copied genuinepacket withcoherentpositions/vertexpoints canwitness nonzero measuredloss, anothercopiedpacket canwitnessCOLLAPSE beforebytes; these are unvalidated numeric controls, noacceptednativeMesh/Body/file orconsumer authority. The publicfull-input malformed/nonfinite/collapse controls report actualfirstMESH cause. Never retagSource or claimprivateprobe passedpublicBody admission.

## First-stage refusal clarification before code

Nonfinite or structurally malformed input can fail the new own-data INPUT guard before fullmesh validation. Coherent finite stale/collapsed packet fields may fail fullmesh admission and be wrapped as MESH. Preserve the actualfirst stage/cause/counts rather than forcing a code. Successful upstream1348 Float32display validation means public collapse controls cannot be claimed as newencoderguard reachability. Private arithmetic probes keep meshValidationCount0; never fabricate a parentvalidatorcount1 or acceptedBody/file. AllRoot-q/native/FS counters reflectactualcalls.

# #1559 qualified translated-strip mesh -> binary STL: one file flow

READ ONLY proposal,2026-10-11. Routing selected existing1559. Immutable author parent86b1d7aeba0591eda0d09e79225af6ed20bdf9e8, branchcodex/cad2-qualified-strip-binary-stl, actual author/owned repository `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Root freezes names, own paths, public/private DTOs, actual aggregate/byte caps and commands in1559 before CODE. No new work, dependency, provider change or1544 cast.

This helper read current source/demo/README and old1348 saved receipts. It ran no geometry, native provider, build, test, syntax/type check, product edit, commit or remote write. Earlier moving Integration reads are reference context only; the fixed86b1 author now contains the actual1348 provider/demo. A guessed old `/Users/user/github/barocss/barocss` path was absent and was corrected; that was a read limitation, not a native failure. The prepared World-membership proposal remains preserved in its separate1544 evidence directory.

## Actual input and fixture authority

Existing provider: `tessellateQualifiedTranslatedStripBody(body,options)` and matching `validateQualifiedTranslatedStripBodyMesh(result):Report`, in `packages/barocss-cad/src/qualified-translated-strip-body-mesh.ts`. Full Result8 is `body/options/packet/edgePaths/faceSamples/renderChunks/proof/report`. Exporter input is this complete actual result, not a naked packet or unrelatedBody cast. Full matching validation reconstructs Body validation, actual native samples, all six charts, indexed graph, display projection and full own/file comparison. That inherited work is real.

Existing options8: evaluationId/meshId plus exact4 subdivisions per originalUspan/4T/4W, maximumVertices290, maximumTriangles576, maximumNativeSamples1104. Existing packet schema `barocss-qualified-translated-strip-body-mesh`, version0; positionsMM binary64-number, indices uint32-number, authoredXYZ/mm. Native quality copies remain unchanged: fullparent restrictedSolid/material authority; packet approximateTriangles and closedIndexedManifold; false meshGeometricEmbedding/globalApproximationError/newSolidCertification/manufacturing/renderer/Loader/publication claims.

Use only the genuine MAIN recipe from `examples/cad-nurbs/qualified-translated-strip-body-mesh-demo.mjs`:
- Lower native warped Surface degree2×1, four original spans breaks[0,1,2,3,4], uniform weights1, actual9×2 poles.
- Upper is the identical native translated Surface with Y+4, distinct source/model/support/section/binding/wall IDs.
- Actual plane is the shared authored support through Z=2 atX=0 andZ=6 atX=64, Y span64.
- Preserve the original Source0 Surface/Curve siblings. Build actual section→exactbinding→lower/uppertrimmedwalls+pairedplanecap→base/end/volume→fullqualifiedBody→mesh, using the current public factories. Complete Body retains its native Models16+2, Sources, originalUV, all ancestor/native/material/topology receipts.
- MAIN parent occupied volume expectation520mm3 is supporting Body DATA. It is not a mesh/STL volume certificate.

One current actual MAIN producer build is REQUIRED in the new1559 flow. Do not treat an old saved positive as this current build, or replay the old edited18pole/single/20owned-control campaign. Newly built full MAIN must be retained and independently copied before STL encoding.

Source-derived expectations, not current observed acceptance: n4, q=4n+1=17; shared vertices16q+18=290; triangles32q+32=576; meshedges864; Faceoccurrences20q+50=390; Useoccurrences8q+80=216; native attempts52q+220=1104; display corners3×576=1728. All existing caps remain unchanged. Actual result measurements decide the new flow.

Read-only historical artifact facts, separate from the new flow:
- `/Users/user/.barocss-ai/v3/evidence-qualified-strip-body-mesh-cad2/demo-output/main.mesh-request.json`:1997510B, SHA2566777a43586cfb0ef6df0f4979f83ec610e37223b98b6294f02cdb8372cb2ae09.
- `main.mesh-result.json`:2783390B, SHA25630013ca3ff2e04b77388a5c7d5ea2fe1f3ea97c6054089f7491e54ef7ffb2165.
- Saved MAIN reports290vertices/576triangles/864edges/390Face samples/1104attempts; boundsmin[0,0,0],max[40,45.5625,4.5]; native D1 evaluated345/refused45; measured Float32 coordinate gap0.
- First saved triangle indices[0,8,92], second[0,92,70]. These pin deterministic ordering for a same-recipe comparison, not a command to fabricate new output.

## STL byte and facet proposal

Use packet binary64 positions and stored triangle winding/order as authority. Do not serialize six displaychunks as six disconnected bodies. Resolve each facet through its three packet vertex indices, retaining Face/triangle/authority IDs in the companion receipt only.

Binary STL structure for N facets:
- Fixed80byte header. Root selects exact bytes; avoid an ASCII header beginning `solid`. It is descriptive, not authoritative native metadata or a declared format units field.
- At offset80: N as uint32 little-endian.
- Facet i starts at84+50i: approximate Float32 normal components at+0/+4/+8; three XYZ Float32 vertices at+12..+44; uint16 little-endian attribute-byte-count at+48, exactly0.
- Exact byte length84+50N, no final newline and no trailing data. With actual N576, expected28884bytes.576facet records contain1728vertex occurrences; all290 authority vertices must be represented by their original indices in the receipt. No invented indexed-STL field.

Compute a normalized approximate triangle normal from the original three binary64 positions and stored winding, then serialize its represented Float32 components. Validate finite normal/coordinates and nonzero cross product after coordinate rounding; check that binary64 and quantized triangle winding agree with that approximate normal. Never substitute unavailable native C0 D1 normals or erase refused/null states. Parent Face reversal is already applied in packet winding: do not apply it again.

Normal magnitude residual after Float32 is measured separately from coordinate loss. Root freezes its bound using the current1348 facet convention, not a new manufacturing/global error claim. The existing mesh uses1e-5 local normal residual and finite/noncollapsed winding checks; reusing those semantics does not certify approximation error over the source surface.

## Independent per-coordinate and per-vertex loss oracle

For every original shared vertex j and componentk, let x=packet.positionsMM[3j+k]. Independently round with Float32 write/read semantics; compare the fresh file's decoded Float32 number to that represented rounding. Measure absolute component loss|decoded-x| in mm, and vertex loss hypot(dx,dy,dz). Retain all290 triples and vertex gaps, maximum component loss, maximum vertex loss and the actual maximizing original index/component. Repeated facet occurrences must map to the same authority vertex and decoded coordinates; measure every occurrence too. Do not compare STL coordinates only to pre-rounded renderChunks.

The unchanged genuine MAIN's historical coordinate loss is0. A current result of0 is honest and must be measured, not replaced with a guessed positive value. Facet normal rounding can still be nonzero. If Root needs a nonzero coordinate-loss positive, it must explicitly select a new genuine source-backed fixture before freeze; no packet perturbation may be labelled a qualified positive. A second producer case is not required by this one-MAIN proposal.

No exact-STL volume, source embedding, welding, tolerance, native editability or generalSolid claim follows from coordinate loss measurements. Millimetres are the caller convention and companion receipt; STL itself lacks native IDs/UV/trims/editable topology and authoritative units metadata.

## One actual write/fresh-read flow

After all static writers STOP and Root's freeze:
1. Build only the actual native MAIN Body and mesh from authored complete sources. Save every original/full operand/Model/UV receipt, actual mesh Request/Result/Report and construction work. Mark native construction pass separately from exporter serialization.
2. Call the selected exporter once on complete mesh. It safely owns the input, validates the whole native mesh once, then encodes all facets and loss measurements. Count one actual matching-validator call separately from its inherited rebuild1104/nativeBody work. Save full export Request/Result/Report before independent oracle assertions.
3. Finish bytes in memory before touching the accepted destination. Verify exact size/count/field/finite/noncollapsed conditions. Demo writes a temporary file only after encoding succeeds, freshly reads that physical file, checks byte equality, and replaces the accepted `main.stl` only after successful complete verification. Root freezes this temp/rename policy and records actual write/read calls. No accepted destination is opened/truncated before admission/encoding succeeds.
4. Freshly read `main.stl` into a new Buffer. Independent fixed-format decoding checks all80header bytes, uint32LE count, exact84+50N length/no trailing bytes, every facet normal/three coordinates/uint16attribute0, facet order and stored vertex winding. It compares every decoded component to independently rounded original packet coordinates, all loss arrays/maxima, normals and actual index remaps. This is a binarySTL structural readback oracle, not a general STL-to-native importer.
5. Save binary raw SHA256/byte count, complete companion receipt, pervertex/perfacet losses, signed canonical native/query/export sizes and separate construction/whole-validation/encoding/write/read/decoder work. Keep source fixture and old1348 artifacts distinct from current output.
6. At most one owned/currentcompiledpublic replay is added if selected by Root's final family contract. Source code availability, current public serialization, physical file readback and Integration/consumer/release remain separate statuses. No old producer/codec/renderer/packed campaign follows.

## Malformed/collapse controls and actual first-stage boundary

Source fact:1348 already validates Float32 triangle noncollapse/winding inside `renderChunks` and its whole validator reconstructs that stage. Therefore a valid full1348mesh cannot pass the whole native validator with already collapsed Float32 coordinates. A malicious packet collapse/nonfinite mutation normally refuses during input/whole validation, BEFORE the new encoder guard. Record the actual first class/code/cause/stage; do not force it to become an exporter REPRESENTABILITY claim or skip whole native validation.

Select only bounded controls after fields freeze:
- Malformed whole input: out-of-range triangle index or unknown field. Ensure the actual mutation changes a stored value. Save raw request/error evidence and current attempted work before code assertions.
- Nonfinite coordinate: explicitly malformed source packet; do not encode NaN/Infinity into ordinary signed JSON as if accepted DATA. Record its mutation descriptor and actual early refusal.
- Collapsed facet: repeat two actual triangle indices or collapse one retained packet coordinate. This is a genuine malformed whole-result control, not an independently valid native mesh. It must leave accepted output object/input/full receipts, `main.stl` bytes/SHA and all accepted companion files unchanged after its actual refusal.
- If Root additionally selects an encoder-private guard witness, a complete small facet with distinct binary64 points whose Float32 values merge can directly test that private staged conversion without admitting a fake1348result. Label it privateguard evidence only. No new generic public mesh API/acceptednativeSolid claim follows. Without that selected seam, encoder guard reachability remains source-only and cannot be reported as runtime-tested.
- Optional readback-corruption controls on separate byte copies: truncated50byte record, mismatchedfacetcount, extra trailingbyte, nonzeroattribute. They test only the independent readback verifier; never replace accepted `main.stl` or claim native input qualification.

After every failed call/decoding/write attempt compare original complete mesh and accepted export object by bits/references, and freshly read accepted files for byte equality. Preserve FIRST actual failures, partial outputs and runtime before any narrow repair; Root retries only the SAME selected flow, using retained first-evidence directories.

## Resource contract choices needed before CODE

Native complete mesh request/result remains4MiB UTF16/UTF8+signed newline, parentBody2MiB, own4M/depth64, per-array8192, Models16+2 and Source256KiB. Do not widen old providers.

Maximum binarySTL candidate size is84+50×576=28884bytes. A plain numeric `bytes` array at that maximum EXCEEDS generic8192array-element snapshot guards. Root must freeze the exporter transport and an explicit family-specific bounded byte occurrence rule before code. Possible separate byte-vector ceiling28884 or32768 must not silently widen every native array; neither number is selected here. Returning a Uint8Array instead needs an explicitly owned typed-binary contract and cannot pretend to satisfy existing plain-JSON DTO rules.

New result/request aggregate own/file budgets must include the full repeated native mesh plus byte data/losses/report. Historical MAIN2783390B is not proof every legal old4MiBmesh fits the new envelope. Root selects actual mechanical limits and fixed-point metadata policy, measures the real selected result, preserves resource-refusal envelopes and records untested maxima. No stripping Body/source/proofs or fake0inherited work to fit caps.

READY. External plan saved. No product/remote writes or executable work performed. Root selects exact1559 contract next.
