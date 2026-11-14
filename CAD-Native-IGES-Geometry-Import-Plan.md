# Native IGES geometry import — bounded first product contract

PLANNED candidate under #503/#539 XCHG-05. Preserve active CAD2 #1395 and planned #1401. CAD2 selects its ready order; this is not a fixed assignment gate.

## Missing capability and real dependency

Existing #500 exports native selected Curves/Surfaces as IGES and #1121 reviews export in the editor. ALL-state IGES title searches found those two cards and no native importer. Inspected packages/barocss-cad/src/iges.ts at actual Integration d71c50f46b45c12d023df870228e7bf55b14df85 exports types126/128, printable ASCII, millimetres/scale1, open/nonperiodic flags and no geometry transforms. Native Surface grid is [u][v]; serialized weights/XYZ vary U fastest. Parsing external records and rebuilding native editable geometry is a product capability, distinct from another independent-reader validation campaign.

## Proposed scope and ownership

Execute CAD2 owns a new native IGES import/parser leaf and bounded source demo under packages/barocss-cad/** and examples/cad-nurbs/**, plus additive index exports and README. Freeze exact API/error/report/source module paths, clean immutable parent, grammar/budgets and observable CLI before code. Reuse actual validateCurve/validateSurface, source serialization and compileCadModel; do not change the exporter, compiler, math kernels, old schemas or package/root registrations. Integration alone reconciles shared changes and adopts the exact delta.

Proposed importIGES(text,options) is not an available API yet. First profile admits the actual writer's126 Curve and128 Surface geometry family: ASCII S/G/D/P/T records, supported delimiters and Hollerith fields, mm/scale1, open/nonperiodic flags, zero transform reference. Require genuine directory/parameter pointers, counts, section/order/continuation consistency and finite represented numeric tokens. Unsupported units/scales/transforms/periodic or closed flags/other entity kinds refuse explicitly. No string-search-only comma split, silent flag dropping or fabricated topology.

Copy and retain the original admitted file text and declared metadata. Explicit caller import namespace/model name plus deterministic directory-based native IDs distinguish entities, including duplicate eight-character labels. Keep directory-to-native/parameter mappings and original labels. Native writer truncates exported labels to8 characters and String serialization canonicalizes negative zero: importer cannot recover full original native IDs, original source spelling, features/history or exported signed-zero bits without external authority. Report losses honestly; retain supplied represented coefficients rather than guessing missing originals. No implicit use of an export sidecar as file geometry authority.

Freeze raw byte/UTF16/record/token/own/allocation/work/source-output caps before execution. Suggested first count is1..16 entities within current native Curve/Surface admission; measure actual generated Source0 and full result envelopes instead of inheriting another operation's budget. Admit degree/pole/knot/domain/weight/net constraints using current actual native providers; refuse over-cap data before allocation. Decode128 U-fastest arrays back to native [u][v] once. Reconstruct whole Model, emit complete literal Source0 and cold compile to verify actual coefficient/domain/identity mapping. Generated Source0 is imported geometry, not recovered original author intent.

## One actual completion flow

One affected CAD library build plus one genuine API/file/source flow at a fixed native SHA:

1. Use actual public exportIGES on an admitted weighted quintic Curve and nonplanar weighted Surface, including two labels with a common8-character prefix and negative-zero originals. Freeze concrete allowed degrees/net/data through actual provider readiness before code; do not invent exporter acceptance.
2. Import the actual file bytes through the new public entry, validate native Curves/Surfaces, directory references and grid orientation. Compare coefficients against what the file actually represents; report original-ID/source-history/sign loss separately.
3. Make a real imported native pole/weight edit through existing public source editing APIs, save complete imported Source0, fresh compile/reopen and re-edit. Retain unrelated imported objects and accepted state after refusal.
4. A few meaningful malformed references/counts/numeric tokens, unsupported units/flags/transforms/entity and generated-capacity controls refuse without partial accepted output.

Record exact parent→child, original file/source pins, actual API/limits/loss report/build+run exits and first failures. Native completion, local adoption, editor/Loader consumers and current #674/#1254 qualification remain separate.

This first importer is geometry-only, not trimmed Faces/B-Rep/Solid, STEP import, arbitrary IGES conformance, assemblies, manufacturing/global-error/device parity or complete commercial exchange. Those original targets remain open under #539/#503. No external CAD kernel, new permanent Work/model/schedule, product push/PR/npm/deploy/release or broad suites/readers/archive/parity campaigns.



# Issue1403 frozen implementation contract — 2026-10-11

Execute CAD2 owns this bounded importer. Immutable native parent: `6d60a50894660ea16aa90e9e669219633e370027`. Prepared branch: `codex/cad2-native-iges-import`, worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Parent1401 FIRST build/ONE flow passed0/0, then local adoption was verified at6ad37b27526ea7e755120dad3d968851f54c9caf. Preserve all prior native branches and evidence.

Freeze the exact four paths and eight public names in source/schema plans below. Options EXACT5 and Result EXACT6, typed metadata/entity/report interfaces, record grammar, full raw-file authority, native/source binding, ownership, counters and envelopes are normative. Provisional wording in retained plans is superseded by this freeze. No existing exporter, math, compiler, source editor, schema, private helper, package/root or lock changes.

First supported profile is the current untransformed open126/128 writer family only:80-column printable-ASCII records, LF and finalLF, ordered S/G/D/P/T with valid sequences/counts, exactly26 typed Global fields, comma/semicolon delimiters, full Hollerith payloads, exact Directory pairs and complete Parameter ownership partitions. Strict fixed numeric/precision/date/units metadata matches the actual writer. Opaque bounded metadata strings are retained. Bind declared maximumCoordinate to the actual maximum absolute Cartesian coordinate with Object.is; mismatch is GLOBAL. Reject unsupported references/forms/transforms/flags/entity types. Native domains and polynomial flags bind to actual parsed geometry.

Whole finite decimal tokens may use uppercaseE; no partial Number parsing, hex, D exponent, NaN or Infinity. Literal zero and negative zero remain valid. Reject a nonzero decimal mantissa that Number(token) rounds to zero as NUMBER; reject overflow/nonfinite. Other finite decimal rounding is the explicitly reported native binary64 interpretation. Ignore only ASCII padding outside a token, never Hollerith payload data. Raw numeric token provenance excludes surrounding padding.

Raw/request files each1MiB, complete result4MiB, both UTF16 and UTF8 with literal negative zero and one newline. Specific request.iges raw-string exception1MiB; all other own strings stay262144. Own1M/depth64/arrays8192/records64/keys128. Source262144 and native degree5/Curve64/Surface16×16/256/Model16 remain unchanged. Scan token and dimension limits before coefficient allocations; stream-check generated Source before each append. Whole-owned validator rebuilds once and returns Report only. File-size fixed point settles within8 passes. These are refusal envelopes, not a guarantee every native-valid file fits generated Source.

ONE CLI: `node examples/cad-nurbs/iges-import-demo.mjs --source <output-directory>`. ONE mixed MAIN actual export/import: weighted quintic6-pole Curve, asymmetric nonseparable U5/V4 6×5 Surface; duplicate8-character labels; export order differs from Model order; original authored negative zeros and about200-character opaque printable metadata with punctuation/trailing spaces crossing Global records. Caller supplies a separate valid imported Model identifier and source namespace; IDs derive actual odd Directory pointers. Independent file/pointer/Hollerith/U-fastest/source bits oracle. Actual1134 Curve edit, save/cold; actual1147 Wide Surface edit, save/cold; reopen and real Curve re-edit preserving the other changes. ONE MAIN public import/whole-owned replay with eight runtime/type exports. A small file negative-zero token control is allowed. No Fraction campaign or geometry sampler work.

One genuine Source-output-cap refusal uses actual export of two native-valid16×16 degree1 Surfaces with unit weights and XYZ Number.MIN_VALUE. Short IGES numbers expand beyond full Source262144; preserve the actual reached stage, accepted prior objects and all files. Bounded meaningful record/reference/units/flags/number/domain/cap/owned/getter0/atomic controls only. Original full IDs, authoring source/history and pre-export zero signs are unavailable; do not infer them from labels or exporter sidecars.

Primary owns index/README/commits/FIRST clean affected build+ONE fresh flow/gates/remotes. Source author owns only new iges-import.ts; flow author owns only new demo; reviewer writes external bounded findings. Workers are not alone and must preserve others. Review is not an approval or availability gate. Preserve first failures/logs/runtime/partial outputs and any exact repair. Native completion, local adoption and later editor/Loader/current-root/recovery/publication remain separate. No product push/PR/release or broad external-reader campaign.

# #1403 native IGES geometry import: source/API plan

Preparation only, 2026-10-11. Read cached existing Issue1403, writer note and actual local iges.ts/types.ts/math.ts/curve-source.ts/compiler. Active1401 source remains stopped and unchanged. No importer code, API/native call, build, syntax check, test, commit, remote query or Issue write occurred. Parent and final admission remain owner-freeze choices. Existing export500/editor1121 are not importer duplicates; cached1403 already tracks this gap.

## Smallest four-path API

New `packages/barocss-cad/src/iges-import.ts`, additive `src/index.ts` and package `README.md`, new `examples/cad-nurbs/iges-import-demo.mjs`. No new arithmetic kernel/private provider, exporter/parser/compiler/schema edit or external CAD library.

Proposed runtime4: `importIGES`, `validateIGESImport`, `IGESImportError`, `IGESImportDiagnosticCode`. Type4: `IGESImportOptions`, `IGESImportEntity`, `IGESImportReport`, `IGESImportResult`.

`importIGES(iges:string,options:IGESImportOptions):IGESImportResult`.
Options EXACT5 `{sourceId,modelName,idPrefix,maximumEntities:16,maximumRecords:8192}`. IDs sourceId/modelName are supported ASCII1..48; idPrefix ASCII1..32. Caller supplies actual import namespace/model, not an export sidecar/full-original-ID map. Derived native IDs `idPrefix+'_d'+oddDirectoryPointer` (1..31) are unique and≤37; label collisions do not become ID collisions. Do not require globally unique directory labels. Imported Model name is caller modelName, never a guessed exporter source identity.

Result EXACT6 `{request:{iges,options},source,model,metadata,entities,report}`. `source` is full newly generated literal Source0; sourceVersion0 belongs report. `metadata` retains start text plus decoded full26 Global fields/delimiters/date/units/scale and actual record counts. `entities` retains one bounded mapping per D pair, not duplicate full Curve/Surface geometry already in model. Whole-owned validator rebuilds ONCE from request, compares every field/bit, returns Report only. Original admitted file text remains verbatim authoritative in request.

Suggested Entity fields: `{index,entity:126|128,directoryPointer,parameterPointer,parameterRecords,label,nativeId,nativeObjectIndex,degrees,poleCounts,knotCounts,domain:{u,v:null|[min,max]},flags,parameterTokenCount}`. Curve degrees/poles/knots V component null; Surface both numeric. Flags retain actual decoded named 126/128 values and declared polynomial flag. Native mapping names refer actual imported Source model/object indices.

Diagnostics proposal INPUT/IDENTITY/FILE/RECORD/GLOBAL/DIRECTORY/PARAMETER/UNSUPPORTED/BUDGET/NUMBER/NATIVE/SOURCE/BINDING/OWNED. Every refusal keeps actual cause and no partial Model/source result. Raw record/token grammar failures differ from unsupported units/entity features and actual native admission failures.

## Exact actual writer envelope

`iges.ts::exportIGES(model,ids)` is current authority for this FIRST parser profile. It emits LF-terminated80-character records; columns1..72 body,73 section,74..80 sequence. S/G/D/P/T are grouped in that order; sequences start1 separately persection, no gaps/duplicates. S1 and T1, G supported26-token vector, D2 records/entity, P1+ records/entity. This first contract can intentionally require LF and final LF, refusing CRLF/missing final newline; supporting other endings requires an explicit freeze amendment. Record ASCII is printable0x20..0x7e apart from LF. Do not silently normalize caller bytes.

Global `pack(...,72)` and parameter `pack(...,64)` do NOT provide a CSV file. Keep full payloads across records. Padding occurs only BETWEEN complete tokens; long Hollerith text continues across records WITHOUT inserted padding. Scanner skips ASCII spaces only BETWEEN fields/after delimiter, never within a declared Hollerith payload. Parse length `nH` before consuming EXACT n following characters, then delimiter. `0H` is valid empty metadata. A comma/semicolon/space inside Hollerith is data. Do not trim each record or plain split on comma.

Bootstrap only the actual supported writer delimiters: first Global field1H, gives ',', second1H; gives ';'. Require comma parameter delimiter and semicolon record delimiter; other legitimate IGES delimiter profiles are UNSUPPORTED. Numeric data accepts full anchored finite decimal grammar with optional uppercase E exponent (actual writer), no Number-prefix parsing/hex/NaN/Infinity/Fortran D exponent. Integer counts/flags/pointers use nonnegative integer token grammar; check safe integers before dimensional allocation. Numeric token characters≤32 is a conservative bound for actual String(binary64) writer spellings; metadata Hollerith≤256. Semicolon ends the vector exactly once, with only padding afterward; refuse missing/extra vectors/tokens/trailing nonspaces.

Global vector EXACT26 tokens, typed number/string by actual writer positions. One-based scale13=1, unitsflag14=2, unitname15='MM'; required finite positive resolution19=1e-9; maximumCoordinate20 finite0..1e6; IGES-version23=11, drafting24=0. Delimiters1/2 as above. Positions7..11 retain writer numeric precision metadata32/38/6/308/17; position16=1,17=0; dates18/25 use the writer fixed '20000101.000000'; protocol26 empty. Bounded string metadata sender/file/native system/preprocessor/receiver/author/organization may be retained without becoming geometry/source authority; do not infer original Model name from filename. Freeze whether nonwriter precision/date values are UNSUPPORTED (smallest strict recommendation) rather than accepting arbitrary Global semantics.

The original writer canonicalizes authored -0 to+0 using `real()` and truncates IDs to8-byte labels. Report original full native IDs/authoring source/history/signed-zero recovery unavailable; actual file represented numeric bits are preserved. Do not assert a detected zero-sign loss from a file that cannot encode its original side. A hand-authored admitted numeric -0 remains -0 via Number token parsing and curveDecimal Source emission. Generated source is imported geometry, not recovered original author intent.

## Directory, ownership and parameter binding

Each D entry is actual odd/even consecutive pair. First72 bytes: type8, P pointer8, structure8,linefont8,level8,view8,transform8,label-associate8,status8. Writer supports ONLY126/128, all unsupported reference/style fields0 and status EXACT '00000000'. Second row: repeatedtype8,lineweight8=0,color8=0,Plinecount8,form8=0,16 RESERVED SPACES,label8,subscript8=0. Check repeated type, integer widths, reserved padding and explicit unsupported zero fields; never ignore transforms, type/form/closure flags or positive property references.

P record: data1..64, owning D pointer65..72; persection sequence74..80. D.first P pointer resolves actual first P sequence. D.second line count resolves consecutive run; EVERY P owner is that same odd D pointer. Runs follow directory order and partition ALL P records exactly once, with no overlap/gap/orphan/backwards/cross-owner record. Bound the full declared run BEFORE joining/scanning/allocating numeric coefficient arrays. T body includes exact S/G/D/P counts in four8-character fields then padding; validate against actual counted sections, not exporter report/sidecar.

Directory label is an original8-character field, trim only directory right-padding for a decoded label while retaining original field if provenance requires it. Labels can repeat. Actual Model object order follows directory order; source IDs derive directory pointers, never geometry equivalence or nearest-point welding.

126 token header EXACT7: entity126,K=N-1,M=p,planar0,closed0,polynomial0|1,periodic0. Native degree1..5,N2..64,KnotCount=N+p+1≤70. Tail EXACT5: domainU0/domainU1/normalXYZ0,0,0. Expected complete token count `5*N+p+13`≤338. Require declared domain endpoint bits equal actual parsed native knots[p]/knots[N], normal exactly supported zero, and polynomial flag matches actual equal positive weights. Open/nonperiodic/general flag profile only.

128 header EXACT10: entity128,K1=Nu-1,K2=Nv-1,pU,pV,closedU0,closedV0,polynomial0|1,periodicU0,periodicV0. Axis counts2..16,degree1..5<count,Nu*Nv≤256, each knotscountN+p+1≤22. Tail EXACT4 native Umin/Umax/Vmin/Vmax. Expected token count `4*Nu*Nv+Nu+Nv+pU+pV+16`≤1082. Exact dimensions/native knot/profile admission before allocating net. File weights thenXYZ poles are v-outer/u-inner (U fastest): flat index v*Nu+u becomes native `[u][v]` ONCE for BOTH weights andXYZ. Domain endpoints must bind parsed knot bits; polynomial flag must match actual whole flattened weight equality. Never transpose twice or discard independent weights.

## Actual native/source reuse and honest limits

- `math.ts::validateCurve/validateSurface` admit degree1..5, Curve64/knots70, Surface16×16/256/knots22, positive weights1e-6..1e6, Cartesian XYZ±1e6, clamped endpoints and interior multiplicity≤degree. Imported data may fail these existing providers. Do not widen them to fit external IGES.
- `math.ts::curveDomain/surfaceDomain` return actual domains and internally validate. Explicit imported-entity validation plus explicit domain query are real calls; count direct attempts separately from provider-internal/compiler validation. No Curve/Surface D0/D1 sampling is needed in the importer to assert coefficient/source reconstruction; native sampler calls0.
- `curve-source.ts::curveDecimal` is existing finite binary64-to-source-literal serializer, preserves represented -0, expands exponent into current decimal grammar, bound350 characters. Call once per emitted actual scalar and increment actual emission counter. Do not call compileCurveSource perentity: that fixes Model.name='profile' and emits onlyone Curve.
- `compileCadModel(fullGeneratedSource,{sourceVersion:0})` is ONE actual compiler after bounded fullModel source serialization. Require success and exact full Model coefficient/order/identity/metadata equality with the admitted imported DTO; every imported Surface/Curve remains literal editable geometry. No existing exported generic fullModel source serializer was found in the fixed examined modules. The new leaf needs a SMALL bounded serializer for both literal shapes plus one caller model header, delegating numerical spellings to curveDecimal; this is a real missing adapter, not a new numeric kernel.
- Genuine subsequent edit uses unchanged1134 `editSourceCurveControlPolygon` or1147 `editSourceSurfaceControlNetWide` on generated full Source0, actual deterministic imported ID. Those providers retain sibling objects and original scalar indices.

Proposed new caps, before code: raw IGES≤1MiB UTF16+UTF8, records≤8192, entities1..16, Globalrecords≤64, exact26Global tokens, total consumed tokens≤18000 (16max128 entities give17312geometry+26Global=17338), perentity≤1082, numeric token≤32, Hollerith≤256. Charge scanner reads/record count/tokens BEFORE each append/allocation. Internal flat token bound may be18000; DO NOT expose an18000element owned array under own-array8192. Retain perentity token/mapping structures only if required, not giant duplicated flat parser state.

Generated full Source0≤262144 UTF16 AND UTF8, Model16 unchanged. Individual numeric data may be valid IGES/native but decimal expansion can exceed the Source envelope; refuse atomically, do not omit entities/round coefficients. A stream/bounded fragment accumulator checks length before full join. Scalar count max per Surface:2degrees+44knots+1024net=1070; Curve1degree+70knots+256pole/weight=327. Whole16Surfaces max17120 numeric emissions plus Modelversion1 if counted as an actual decimal call; only measured increments are direct counts.

Proposed request file1MiB/result4MiB native compactJSON plus ONEnewline/literal-0, bothUTF16/UTF8. Own1,048,576/depth64/array8192/record64/key128. New import raw IGES string cap1MiB needs a SPECIFIC request.iges exception to old generic string262144, while source262144 and metadata256 remain bounded; do not claim existing operation string caps enlarged. Whole result fixedpoint≤8passes and final own count charge every rawfile/Model/source/provenance occurrence. These are refusal limits, not a promise every16entity valid native file produces fitting Source/result. An actual large-file output must measure fit after owner freeze.

Report proposed metadata/profile/recordcounts/entitycounts/source namespace/Model/source sizes/fileSizes/parameter mappings/actual directCounts/losses/quality/limits. Direct counts recordScanCount/tokenScanCount/numericParseCount/hollerithParseCount, explicitCurveValidationCount/explicitSurfaceValidationCount/curveDomainQueryCount/surfaceDomainQueryCount, fullSourceCompileCount1, actual decimalEmissionCount; CurveD0/D1/SurfaceD0/D1/rationalOperationCount0. Exclude inherited compiler/native internal work plainly. Quality native geometry/source coefficient reconstruction true only after actual compile binding; geometry-only, trimmed topology/solid/generalIGES conformance/originalauthoring recovery/manufacturing/global error/G1G2/editor/consumer flags false.

## ONE actual flow and scope exclusions

Use actual public exportIGES on a native admitted weighted quintic Curve and nonplanar weighted Surface. Distinct fullIDs with a common8-character prefix prove directory-label ambiguity is handled using actual pointers. Include original -0 and long printable Model name causing actual Hollerith continuation; exporter knows its own length256 metadata cap (filename model+'.igs'≤256), no fake record fixture. Preserve original export bytes/report and independently decode actualrepresented file coefficients. Import publictext/options, inspect native grid/order/pointers/flags/domains, save generated fullsource and cold actualcompiler exact Model equality. Then a REAL1134/1147 imported pole/weight edit, save/cold/re-edit, siblings retained. Exported oldIDs/sign/source loss versus imported file bits are separate receipts.

Meaningful malformed controls modify real record/pointer/count/owner/token/domain/polynomial/units/scale/transform/entity/periodic/closed fields and retain accepted prior file/object/source after refusal. Explicit numeric over-cap header refuses before coefficient allocation. Hollerith containing delimiter/spaces across record boundaries must be real scanner coverage. Whole-owned rawfile/metadata/native grid/ID mapping/source/Model/count/loss/size/falsequality non-noop mutations/getter0/sparse/cycle/prototype/hidden/symbol controls reconstruct once. No genericIGES, external kernel, Faces/BRep/Solid, assembly/transform/trim, originalauthoring/history/G1G2/manufacturing/globalerror or current editor/Loader acceptance claim. Actual bounded importer admission/firstsourcefit/runtime/build/cold/public/owned results remain UNRUN.


# #1403 stable schema proposal

Read-only before-code proposal, 2026-10-11. Proposed immutable parent `6d60a50894660ea16aa90e9e669219633e370027`, prepared branch `codex/cad2-native-iges-import`. Owner must publish final contract before product implementation. Only this external note is written. Existing1401/source/private helpers remain unchanged. No build/API/native/runtime/syntax/test/commit/remote operation occurred.

Names/four paths stay source-plan.md. Public runtime4: importIGES/validateIGESImport/IGESImportError/IGESImportDiagnosticCode. Public type4: Options/Entity/Report/Result under IGESImport prefix. Metadata/GlobalField/ranges are PRIVATE declaration types reachable through Result; do not add another barrel export. Full rawfile authority request.iges; all complete native geometry is present ONCE in Model. No entity Curve/Surface copy or duplicate source field.

```ts
type Size = { utf16: number; utf8: number };
type Span = [number, number]; // inclusive start, exclusive end token indices

type GlobalField =
  | { index: number; kind: 'number'; text: string; value: number }
  | { index: number; kind: 'hollerith'; text: string; value: string };
// index is ZERO-based vector position. text is the complete token, excluding
// delimiter/padding, with actual continued Hollerith data retained.
interface IGESImportMetadata { // PRIVATE, not barrel-exported
  startText: string; // original full72-column S body, including right padding
  globals: GlobalField[]; // exactly26, numeric13/Hollerith13
  parameterDelimiter: ',';
  recordDelimiter: ';';
  unitFlag: 2;
  lengthUnit: 'mm';
  modelScale: 1;
  declaredMaximumCoordinateMM: number;
  actualMaximumCoordinateMM: number;
  records: { S: 1; G: number; D: number; P: number; T: 1 };
}
export interface IGESImportOptions {
  sourceId: string; // explicit actual imported source namespace, ASCII1..48
  modelName: string; // compiler identifier, ASCII1..48
  idPrefix: string; // ASCII1..32; generated IDs prefix+'_d'+odd D pointer
  maximumEntities: 16;
  maximumRecords: 8192;
}
type ParameterMapping = {
  firstSequence: number;
  lastSequence: number;
  recordCount: number;
  tokenCount: number;
  header: Span;
  knotsU: Span;
  knotsV: Span | null;
  weights: Span;
  cartesian: Span; // flat scalar positions, not a duplicate point array
  domains: Span;
  normal: Span | null;
};
type CurveFlags = {
  planar: 0; closed: 0; polynomial: 0 | 1; periodic: 0;
  normal: [0, 0, 0];
};
type SurfaceFlags = {
  closedU: 0; closedV: 0; polynomial: 0 | 1; periodicU: 0; periodicV: 0;
};
export interface IGESImportEntity {
  index: number;
  entity: 126 | 128;
  directoryPointer: number; // actual odd D sequence =2*index+1
  parameterPointer: number;
  parameterRecords: number;
  label: string; // decoded label; duplicates permitted
  labelField: string; // original exact8-character field, including padding
  nativeId: string;
  nativeObjectIndex: number;
  degrees: { u: number; v: number | null };
  poleCounts: { u: number; v: number | null; total: number };
  knotCounts: { u: number; v: number | null };
  domain: { u: [number, number]; v: [number, number] | null };
  flags: CurveFlags | SurfaceFlags;
  coefficientOrder: 'curve-pole-order-xyz' | 'surface-u-fastest-to-native-u-v';
  parameterMapping: ParameterMapping;
}
export interface IGESImportReport {
  schema: 'barocss-native-iges-import-report';
  version: 0;
  profile: 'barocss-writer-iges53-untransformed-open-126-128';
  format: 'IGES 5.3 ASCII';
  sourceVersion: 0;
  sourceId: string;
  modelName: string;
  idPrefix: string;
  lengthUnit: 'mm';
  modelScale: 1;
  entityCount: number;
  curveCount: number;
  surfaceCount: number;
  records: { S: 1; G: number; D: number; P: number; T: 1 };
  inputSizes: Size;
  sourceSizes: Size;
  fileSizes: { request: Size; result: Size };
  directoryPointers: number[]; // directory order, at most16
  parameterPointers: number[];
  nativeIds: string[];
  duplicateDirectoryLabelCount: number; // entities minus distinct decoded labels
  fileNegativeZeroTokenCount: number; // Number(full numeric token) is Object.is(-0)
  declaredMaximumCoordinateMM: number;
  actualMaximumCoordinateMM: number;
  directCounts: {
    recordScanCount: number;
    integerFieldParseCount: number;
    tokenScanCount: number;
    numericParseCount: number;
    hollerithParseCount: number;
    nativeCurveValidationCount: number;
    nativeSurfaceValidationCount: number;
    curveDomainQueryCount: number;
    surfaceDomainQueryCount: number;
    fullSourceCompileCount: 1;
    decimalEmissionCount: number;
    curveD0Count: 0;
    curveD1AttemptCount: 0;
    surfaceD0Count: 0;
    surfaceD1AttemptCount: 0;
    rationalOperationCount: 0;
  };
  preservation: {
    completeInputFile: true;
    directoryOrderAndOwnership: true;
    directoryLabelFields: true;
    parsedCoefficientBits: true;
    parsedDomains: true;
    independentWeights: true;
    sourceModelCoefficientBinding: true;
    nativeIdsFromDirectoryPointers: true;
  };
  losses: {
    fileNumberPolicy: 'complete-decimal-token-to-finite-binary64';
    parsedNegativeZeroBitsPreserved: true;
    originalFullNativeIdsRecovered: false;
    originalAuthoredZeroSignsRecovered: false;
    originalSourceSpellingRecovered: false;
    originalFeaturesHistoryRecovered: false;
    originalSourceIncluded: false;
    directoryLabelsMayBeTruncated: true;
    geometryReparameterized: false;
    unitsConverted: false;
    transformsApplied: false;
    sourceMeaning: 'new-imported-geometry-not-original-author-intent';
  };
  quality: {
    nativeGeometryValidated: true;
    sourceCoefficientBinding: true;
    geometryOnly: true;
    generalIGESConformance: false;
    trimmedTopology: false;
    topologyCertified: false;
    solid: false;
    assembly: false;
    smoothnessCertified: false;
    g1g2Certified: false;
    globalBinary64ErrorCertified: false;
    manufacturingToleranceCertified: false;
    editorDisplayCertified: false;
    persistentTopologyBindingCertified: false;
    publication: false;
    ownership: 'independent-copied-cpu-data-gc';
  };
  limits: {
    maximumInputUTF16: 1048576;
    maximumInputUTF8: 1048576;
    maximumRecords: 8192;
    recordCharacters: 80;
    maximumEntities: 16;
    maximumGlobalRecords: 64;
    globalTokenCount: 26;
    maximumTokens: 18000;
    maximumEntityTokens: 1082;
    maximumNumericTokenCharacters: 32;
    maximumHollerithCharacters: 256;
    maximumDegree: 5;
    maximumCurvePoles: 64;
    maximumCurveKnots: 70;
    maximumSurfaceAxisPoles: 16;
    maximumSurfacePoles: 256;
    maximumSurfaceAxisKnots: 22;
    maximumModelObjects: 16;
    coordinateAbsMM: 1000000;
    minimumWeight: 0.000001;
    maximumWeight: 1000000;
    maximumNativeIdCharacters: 48;
    maximumModelNameCharacters: 48;
    maximumIdPrefixCharacters: 32;
    maximumDecimalEmissionCount: 17120;
    maximumSourceLiteralCharacters: 350;
    sourceUTF16: 262144;
    sourceUTF8: 262144;
    maximumRequestFileUTF16: 1048576;
    maximumRequestFileUTF8: 1048576;
    maximumResultFileUTF16: 4194304;
    maximumResultFileUTF8: 4194304;
    ownValues: 1048576;
    ownDepth: 64;
    arrayElements: 8192;
    recordFields: 64;
    keyCharacters: 128;
    stringCharacters: 262144;
    requestIGESStringCharacters: 1048576;
  };
  workScope: 'actual-parser-native-validation-domain-and-full-source-compile-calls-inherited-work-excluded';
  budgetFailure: 'atomic-no-partial-imported-model-or-source';
}
export interface IGESImportResult {
  request: { iges: string; options: IGESImportOptions };
  source: string;
  model: Model;
  metadata: IGESImportMetadata;
  entities: IGESImportEntity[];
  report: IGESImportReport;
}
```

## Normative parsing/binding choices for freeze

Strict current writer Global metadata: all fixed precision/numeric globals EXACT represented values from iges.ts (32/38/6/308/17,scale1,units2,'MM',lineweight1,gradation0,resolution1e-9,version11,draft0). Both fixed dates exactly20000101.000000 and last protocol empty. String metadata opaque printable ASCII≤256, not native identifiers or geometry authority. Only caller modelName is compiler ASCII1..48; actual exporter itself accepts long printable metadata Model.name via hollerith, so long-Hollerith flow must not claim validateModel accepted that name.

Bind declared Global maximumCoordinate to actual `Math.max(0,...abs(parsed Cartesian coordinates))` by Object.is after actual native admission; domain declarations likewise Object.is parsed native knot-domain values. This writer always computes maxcoordinate. Report carries both equal values. Mismatch GLOBAL/BINDING (choose one and freeze; GLOBAL preferred for metadata witness), never silently replace caller metadata.

80-character LF records plus finalLF only; ASCII printable body/section fields, strict S1/G1..64/D2e/Ppositive/T1 ordering/sequences. D style/reference/status/reserved/form fields exactly supported writer zeros/spaces. D/P runs partition all P records, ownership/matchingtype/sequence/count exact. Bootstrap and scan only ','/';' delimiters and fullnH payloads without trimming continuations. Numeric fulltokens support actualuppercaseE, no D/NaN/Infinity/hex/trailinggarbage. Safe integral headers/counts preflight before allocation;126/128 open/nonperiodic/general flags and polynomial-weight agreement compulsory. Entity types/flags/domains/other reference semantics are never dropped.

Parsed negativezeroTokenCount is evidence ABOUT supplied token Number values. Original authored signs BEFORE export remain unknown. Existing export canonicalization does not justify saying a particularfile lost a specific sign. Every parsed coefficient bit survives generated Source and compiler equality. No exact infinite-precision external decimal/shape guarantee: interpretation is native finite binary64 full-token parsing.

Parameter token ranges are ZERO-based exclusive; 126 header[0,7), knots[7,7+N+p+1),weights nextN,cartesian next3N,domains next2,normal final3. 128 header[0,10),knotsU nextNu+pU+1,knotsV nextNv+pV+1,weights nextNu*Nv,cartesian next3Nu*Nv,domains final4,normalnull. Totalmustmatch338/1082 maxima and actual no-extra terminator. Record mappings actualfirst/last Psequence andcount; Entity.domain values fromactual nativequeries plus originaldeclaredbinding. No numeric-array duplicate in Entity or Metadata. CurveVdegrees/poles/knots/domainnull consistently.

New rawrequest IGES string≤1MiB exception applies ONLY the typed request.iges path (publictext and wholeownedretainedrequest), not unknown arbitrarynestedstrings/source. Allotherownstrings≤262144, metadata≤256 (GlobalField.text allows nH prefix+payload≤261), generatedSource262144. Newrequest/result compactJSON literal-0+ONEnewline BOTHUTF16/UTF8 andresultfixedpoint≤8/finalowncount charge everyoccurrence. Rawrecordarraycap8192; scanner's private ≤18000 token work buffer is not a public owned18000 array. Perentity/private beforeallocationcap1082.

## Actual counter rules, not inferred fiction

Increment actualrecord scan once per physical80-columnline and once percheckedInteger conversion; numericParseCount increments ONLY Global/Pnumeric token Number conversions (geometryheaders count asnumeric tokens once; integersemanticchecks do notparseagain). Hollerith parse count increments each full nH field; tokenScanCount increments every acceptedGlobal/P token, excluding padding/delimiters. Bootstrap shouldreadfirsttwoGlobalHollerith ONCE thencontinue the same26-token scanner, not fictitious counts from a repeatedscan. If implementation deliberately repeatswork, countactualattempts honestly; budgets remain fixed.

For a one-pass parser, integerFieldParseCount=r+14e+P+4: sequencefields everyrecord, Dfirst8/Dsecond6 perentity, eachPowner, Tfourcounts. These are a static crosscheck only; actualincrements in integerfield helper remain reportauthority. Whole owned validator redoes parser/native/Source once; doesnotadd a hidden second import/perentitypublicreader.

ExplicitvalidateCurve/Surface onceperdecodedentity andactualcurveDomain/surfaceDomain onceperentity; domains internally validate (inherited). Sourcecompile once validateswholegeneratedmodelinternally (inherited). No explicitduplicatevalidateModel needed; compiler+wholeModelcomparison binds the new full Model. Generated source header version literal0 static, not a curveDecimal call. Count every actualcurveDecimal call for each selecteddegree/knots/XYZ/weights; exactupper16*1070=17120, curve≤327 each. D0/D1/rational counts0. Reportafterpass onlyactualcompletedreceiptcounts; no sampler/shape/smoothness/globalerror authority inferred.

Stable APIreturn: importIGES(text,options) returns exact6; validateIGESImport(result) returns Reportonly afteronerebuild/fullcompare. All metadata/nativepoint/controlarray/source/flags/pointers/domain/order/count/loss/file/quality mutations in ownflowmustchangeactualcurrentvalues. Request/result envelopes areatomicadmissionbounds, not a theorem that every individuallyvalid file/nativegeometry fitsgeneratedSource/result.

No product writes or nativeacceptance were made for this schema note. Remaining gap: source/flags/schema choices need ownerpublication beforeparser/demo code; first affectedbuild/ONEactualwriter→import→source→cold→edit/file/owned/publicflow is unrun.


# #1403 bounded native IGES import flow plan

Read-only preparation, 2026-10-11. Native parent `6d60a50894660ea16aa90e9e669219633e370027`; adopted local parent `6ad37b27`. This note defines one source/API/file flow. No product code, API, build, runtime, syntax check, test, commit, or remote operation was made. The final published contract must govern implementation.

## API and file expectations

Use the source-plan.md and schema-plan.md names: `importIGES`, `validateIGESImport`, `IGESImportError`, `IGESImportDiagnosticCode`, plus `IGESImportOptions`, `IGESImportEntity`, `IGESImportReport`, and `IGESImportResult`. Proposed product paths are new `packages/barocss-cad/src/iges-import.ts`, additive index/README, and new `examples/cad-nurbs/iges-import-demo.mjs`. The demo accepts `--source <output-directory>` for source-only bundling and the primary gate.

Options have exactly sourceId/modelName/idPrefix/maximumEntities16/maximumRecords8192. Result has exactly request/source/model/metadata/entities/report. Geometry occurs once in Model. Request retains the complete supplied IGES file. Entity ranges are zero-based and end-exclusive. Metadata retains all 26 typed Global fields and original padded Start/label fields. Native IDs come from actual odd Directory pointers. All snapshots and JSON files retain literal negative zero and one final newline.

Raw IGES is bounded at 1 MiB; request JSON at 1 MiB and result JSON at 4 MiB, each measured in UTF16 and UTF8. Generated Source remains 262144 characters/bytes; native Model16, Curve64/70 and Surface16-by-16 limits stay unchanged. Own1M applies to every retained occurrence. Request.iges has the specific 1 MiB string exception; it does not widen other strings. Measure real file sizes and direct counters. Do not claim every native-valid file fits generated Source.

## One mixed MAIN file

Author one native Model with a weighted quintic Curve and a weighted Surface. Model object order is Curve then Surface. Export selection order is Surface then Curve. Distinct IDs `same_lab_curve` and `same_lab_surface` have the same first eight characters. This tests duplicate labels without using exporter sidecar IDs to reconstruct identity. Expected imported order is Surface128 at odd Directory pointer1, then Curve126 at pointer3; caller prefix `imp` yields imp_d1/imp_d3.

Curve: degree5, six poles, knots [-3 repeated6,5 repeated6], weights alternating1/3. Pole i is [2i,(-1)^i(i+1),i²/4], with the first pole's three coordinates authored as -0. Surface: degreeU5/degreeV4, asymmetric 6-by-5 net; U knots [-0 repeated6,3 repeated6], V knots [-2 repeated5,2 repeated5]. At native [u][v], weight is 1+(u+2v)/8+uv/16 and Cartesian pole is [100u+v/8,200v+u/16,u²/4+v²/8+uv/32], with the first corner authored as -0. All values are finite dyadic values within unchanged native bounds. Nonseparable weights and distinct row/column coordinates expose transposition and weight broadcasting.

Use printable ASCII export Model.name of about200 characters with commas, semicolons, internal spaces, and trailing spaces. The filename remains below256 characters. It is opaque exporter metadata, not a valid compiler Model identifier. Caller import Model.name is the separate valid identifier imported_iges_model. Long Hollerith data must cross physical Global records; payload punctuation and spaces must remain data.

Predicted entity token counts are Surface156 and Curve48 plus Global26, total230. Curve decimal emissions are37 and Surface emissions144, total181. These are static predictions; the actual report and files decide admission and work. No native sampling or Fraction campaign is needed.

## Independent file and binding oracle

Read the actual exported text. Do not pass export report mapping to importIGES. Check final LF, ASCII, 80-character lines, section grouping and sequences; decode Directory integer fields, Parameter owners/runs, and Terminate counts. Reassemble Global72-column and Parameter64-column payloads. Use a small bounded Hollerith-aware scanner, not CSV splitting or whole-record trimming. Compare all 26 complete tokens and their exact payloads, including continued and trailing spaces.

Independently decode126/128 vectors, headers, flags, knot domains and complete coefficients. Surface flat index is v*Nu+u; convert U-fastest file coefficients to native [u][v] once. Check each entity's range endpoints, token count, Pfirst/last/count, Dpointer, label field, native object index and derived ID. Compare every parsed binary64 coefficient bit to imported Model. Compare Model with the generated Source's full cold compiler Model, including order, weights and siblings. Domain and maximum-coordinate declarations must bind to actual parsed geometry by Object.is. No second geometry copy in entity metadata is expected.

The known export input permits a separate oracle that records exporter -0-to+0 normalization. This is evidence about this known producer, not recovery of unknown original signs. A small same-file variant may replace one interior Cartesian `0.0` token with same-width `-0 `, without changing owners or record counts. If admitted, verify actual negative-zero token count and Source/compiler bits. Preserve any actual prior parser refusal. This variant is a token preservation control, not another geometry family.

## Real source edit, save, reopen, and re-edit

Save the exported IGES, full native input Model, export report, import request/result, generated Source, and full compiled Model. Edit imp_d3 with actual1134 CurveControlPolygonEdits at pole3, changing x by0.25. Save and cold reopen the entire resulting Source; imp_d1 remains bit-identical. Use actual1147 Wide Surface edit on the current full Source, at native pole[2][1], changing z by0.5. Save/reopen again; retain the earlier Curve edit. Re-edit the reopened Curve with actual1134, changing a real weight or coordinate. Keep all full requests, receipts, Models, sibling coefficients, sign bits, and Source text. Do not cast edited Source into an unchanged import receipt. Each edited Source is a separate actual source observation.

Run one compiled public MAIN import/owned replay and verify the eight runtime/type exports and source-only bundle metafile. Additional source edits, cold compiler calls and owned rebuilds are recorded separately from import direct counts. No repeated public campaign, producer demos, external IGES reader, renderer, or geometry sampling is required.

## One bounded Source-expansion refusal

Create one genuine native Model with two 16-by-16 degree1-by-1 Surfaces, unit weights, all XYZ Number.MIN_VALUE, and ordinary open knots on [0,15] in both axes. Use the actual exporter. It emits short 5E-324 tokens; each source decimal expands to about326 characters. The Cartesian literals alone require 2*256*3*326=500736 characters, above Source262144. Raw IGES and native geometry remain small and legal. Import must refuse atomically at the actual reached source/cap stage, retaining cause and prior successful files. If an earlier genuine provider guard wins, record that stage; do not fabricate a reached Source guard. This is a refusal control only, without a full capacity oracle family or D0/D1 work.

## Bounded parser, owned, and atomic controls

Derive a small set of malformed files from actual MAIN: bad section sequence/final LF, incorrect D/P ownership or count, unsupported transform/status/type, Global scale/units/max-coordinate mismatch, malformed Hollerith length/delimiter, unsupported open/periodic/polynomial flags, mismatched domain tail, invalid whole numeric token and unsafe pole-count header. Keep mutations structurally sufficient to reach the intended guard, or report the actual earlier guard honestly. Reflow payloads and update real pointer/count/T records when a length-changing mutation requires it. Never claim a malformed pointer file proves a later coefficient guard.

Whole-owned controls must change actual current values: retained raw IGES, generated Source, native geometry/weight bits, entity mapping/range/labels/IDs, metadata, direct counts, losses, quality or sizes. Include accessor input with zero getter calls, hidden/symbol/cycle/sparse/foreign input refusal and input immutability. Verify each refusal returns no partial imported Model/Source and leaves all prior files/results unchanged. Keep non-noop controls bounded and report actual codes/causes rather than predict a fixed error when an upstream provider may refuse first.

## Acceptance boundary

The flow checks actual writer-profile parsing, native coefficient ownership, generated full Source, cold editability and file replay. It does not certify general IGES conformance, infinite-precision decimal geometry, trimmed topology, a Solid, smoothness, manufacturing error, or display acceptance. Existing native operators remain unchanged. All counts, output sizes and admissions above are unrun predictions until the primary's first clean affected build and this one flow.


#1403 native completion: bounded IGES Curve and Surface import

Clean parent `6d60a50894660ea16aa90e9e669219633e370027` → `7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95` on `codex/cad2-native-iges-import`, worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths. The first affected CAD library build and ONE new source/API/file/cold/edit/owned/public flow both exit0. No native failure or retry. Command logs, full emitted runtime, output hashes and native-handoff.json are preserved in `/Users/user/.barocss-ai/v3/evidence-native-iges-import-cad2`.

The actual mixed writer file contains an asymmetric weighted U5/V4 6×5 Surface and a weighted quintic six-pole Curve. Export selection order differs from Model order. Two distinct original IDs share an eight-character label. Long opaque printable metadata with punctuation and trailing spaces crosses Global records. Import independently verifies all file sections, complete Hollerith payloads, Directory/Parameter references, U-fastest weights/XYZ, domains and maximum-coordinate binding. Imported IDs imp_d1/imp_d3 derive from actual pointers. MAIN has32 records,230 tokens,217 numeric conversions,13 Hollerith fields and181 actual scalar emissions; native validation/domain calls are1 Curve+1 Surface, whole Source compile1, importer samplers/Fraction operations0.

MAIN raw file is2592 bytes, generated full Source1207, request2773 and result12471. All eight public runtime/type names and one current MAIN public import/whole-owned replay pass. Real1134 Curve edit,1147 Wide Surface edit and reopened Curve re-edit preserve the other changes through save/cold compilation. Supplied file negative zero survives Source/compiler with actual token count1. Known fixture exporter normalization is recorded separately from unknown original-ID/source/history/sign recovery.

The genuine two-Surface MIN_VALUE export is17820 bytes. Its Cartesian decimal Source lower bound500736 exceeds Source262144; the actual BUDGET guard refuses before append. No rounding, entity omission or partial source is returned. There are40 actual refusals, including15 OWNED refusals (13 non-noop mutations plus cycle/sparse), and zero getter calls. Prior accepted caller data, results and files remain intact.50 outputs,192 source inputs and386 emitted runtime/type files are pinned. Existing exporter, math, source editors, compiler and native caps remain unchanged.

This qualifies the strict current writer profile: printable80-column LF/finalLF, untransformed open126/128, mm/scale1 and fixed metadata. It does not qualify general IGES, CRLF, other units/entities/transforms, trimmed topology, Solid, assemblies, original author history, manufacturing or current editor/Loader/recovery/display acceptance. Integration adoption remains separate. The sole serial writer may reconcile this exact native delta once and notify its local adoption SHA immediately; later integrated validation remains tracked.

[Native completion receipt](https://github.com/barocss/barocss/issues/1403#issuecomment-6101679186). Native handoff notices were tool-accepted by Integration and Planner. Recipient acknowledgement and local adoption remain separate.


#1403 local adoption verified

Integration adopted native `6d60a50894660ea16aa90e9e669219633e370027` → `7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95` at local develop `b63a851fb3aa3decb921ec6c80538d7c18d485d3`. Its actual acknowledgement was received. Fixed local Git inspection confirms both new files match the native bytes; the README 11-line and index 4-line suffixes are preserved alongside earlier additions. Seven inherited providers match the immutable native parent. All 11 checks are recorded in `/Users/user/.barocss-ai/v3/evidence-native-iges-import-cad2/adoption.json`.

The native first build and ONE source/API/file/cold/edit/owned/public flow passed 0/0 without retry. Actual 40 refusals, 15 OWNED controls (13 mutations plus cycle/sparse), zero getter calls, full file/Model/Source binding, parsed negative zero, Source-expansion refusal and genuine Curve/Surface edit/re-edit remain preserved. This closes only the bounded current-writer native import leaf. General IGES, editor/Loader/current-root, integrated UI/SaveOpen/recovery, topology/Solid/manufacturing and publication remain separate.

Next work is the user's straight-Line width→actual Face direction. A bounded existing-capability probe passed at native7ec31c6c: existing ruled and parametric-Face APIs create centered100×5 and100×8 Faces, with closed incidence and cold source equality. New public width-intent/source ownership remains separate and unimplemented. No child or product code is authorized for it yet.

[Verified local adoption receipt](https://github.com/barocss/barocss/issues/1403#issuecomment-6103340692). Both adoption notices were tool-accepted.
