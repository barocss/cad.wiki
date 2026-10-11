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
