# Owner-selected #1485 contract header — selected before-code contract

Root selects exactly FOUR product paths: new packages/barocss-cad/src/source-line-width-material-body-graph.ts, new examples/cad-nurbs/source-line-width-material-body-graph-demo.mjs, additive packages/barocss-cad/src/index.ts and packages/barocss-cad/README.md. Immutable parent is #1474 native 2e85f26a8398ea2004df00b61b915811d212f89e in the active isolated checkout; exact local adoption is separately pending and not a code-readiness gate for this owned child. No old providers/graph/parser changes.

Choose direct public1417→1433→1474 composition, no old1442 updater/evaluator calls or new trusted exported seam. New independent authored Doc9/three fixed ordered nodes/two literalmm parameters, runtime8/type8 namespace SourceLineWidthMaterialBodyGraph, exact options5/edits4/current7/update2/transaction2. Height <=5000 always, including suppressed; width old positive <=10000 profile. Downstream geometric representability is delegated unchanged when active; suppressed intent is not a Body acceptance guarantee.

One prior full current-state reconstruction/comparison in the updater, then private selective request comparison; one prior authored rebuild plus same private selective step in update validator. Stable current Report equals fresh-current evaluation. Only Transaction describes actual changed calls/history. Complete native requests, Object.is comparison and actual call sites determine counts; prior validation,1474 direct14 delegations and descendants remain separately scoped. Native/whole owned validator once returns FULL Report.

Whole caps: authored/request2MiB, current16MiB, update32MiB UTF16 AND UTF8; current own4M/update own8M/depth64/array8192/record64/key128/string262144, fixedpoint<=8 with independent final check. Authored codec canonical fixed root keys, sorted nested keys, -0 and newline; unchanged strict parser depth12/values65536/record16/source string262144. Full source, ancestors and copied result occurrences count. Old native and perSource/Model/Body caps unchanged. Valid aggregate overflow may remain explicitly untested.

Always admit fixed options/refs/IDs and reserve actual width/extrusion269/material208 planned native roles against full original/derived contexts, including suppressed states. Intentional same-role/shared aliases count once, fixed Model names stay source-qualified. No parent certification cast, invented codec, stripping/normalization/healing or arbitrary external source capture.

ONE seven-revision actual flow 5/10→width8→height12→suppress→resume/freshpublicparse→width6→equal-value noop. Proposed certified volumes5000/8000/9600/null/9600/7200/7200 are UNRUN. Complete cold-current equality, prior/changed ledgers, emitted public16 names, fullsource/rawauthored save/hash/publicparse/owned/getter0/revision/ref/realchildmaterialfail/atomicdata/file retention required. Root soleFIRST cleancommit/affectedbuild+ONEflow; preserve first failure and artifacts, narrow disjoint repair distinctretry SAMEflow only.

No Viewer/Editor/generalfeaturegraph/Solid/kernel/Boolean/Source2or3/push/PR/release/dependency/active-worktree removal. Existing #1442/#1474 and all parent consumer claims remain distinct. Exact schema/safety/flow annexes will be selected before publication. Root publication of this contract authorizes implementation within the exact four paths. Root sole first committed build and flow after authors READY. Safety notes may clarify unchanged existing guards; they do not widen this contract.

## Selected exact schema and flow

# #1485 exact schema before-code proposal

Owner-selected scope: new independent format; direct public1417/1433/1474; old1442 untouched. Source0 literal-mm only. This note is not implementation authorization. Imported provider types retain their actual schemas/caps. Request/Bindings/nested aliases below are private; exact public types8/runtime8.

```ts
import type { SourceLineWidthFaceOptions, SourceLineWidthFaceResult } from './source-line-width-face.js';
import type { ConvexPlanarFaceExtrusionResult } from './convex-planar-face-extrusion.js';
import type { RectangularFaceExtrusionBodyOptions, RectangularFaceExtrusionBodyResult } from './rectangular-face-extrusion-body.js';

type Size = { utf16: number; utf8: number };
type Parameter = { id: string; kind: 'length'; unit: 'mm'; valueMM: number };
type WidthNode = { id: string; kind: 'source-line-width-face'; sourceId: string;
  widthParameterId: string; options: SourceLineWidthFaceOptions };
type ExtrusionNode = { id: string; kind: 'convex-planar-face-extrusion'; faceNodeId: string;
  heightParameterId: string; suppressed: boolean;
  options: { evaluationId: string; resultIdPrefix: string; direction: 'positive-z' } };
type MaterialNode = { id: string; kind: 'rectangular-face-extrusion-body';
  extrusionNodeId: string; options: RectangularFaceExtrusionBodyOptions };
export interface SourceLineWidthMaterialBodyGraphV0 { // EXACT9
  format: 'barocss-source-line-width-material-body-graph'; version: 0;
  id: string; revision: number; lengthUnit: 'mm';
  sourceFrame: 'authored-xyz-no-axis-conversion';
  asset: { sourceId: string; sourceVersion: 0; source: string; curveId: string };
  parameters: [Parameter, Parameter];
  nodes: [WidthNode, ExtrusionNode, MaterialNode];
}
export interface SourceLineWidthMaterialBodyGraphOptions { // EXACT5
  maximumFeatureNodes: 3; maximumWidthEvaluations: 1;
  maximumExtrusionEvaluations: 1; maximumMaterialEvaluations: 1;
  maximumProducerEvaluations: 3;
}
type Request = { document: SourceLineWidthMaterialBodyGraphV0;
  options: SourceLineWidthMaterialBodyGraphOptions }; // EXACT2
export interface SourceLineWidthMaterialBodyGraphEdits { // EXACT4
  expectedRevision: number; revision: number;
  parameterEdits: { parameterId: string; valueMM: number }[];
  extrusionSuppressed: boolean | null;
}
type Dependency = { nodeId: string; dependencyNodeIds: string[];
  sourceIds: string[]; parameterIds: string[] };
type SourceContext = { context: 'original' | 'ruled' | 'face';
  authoredSourceId: string | null; sourceField: string; modelField: string;
  modelName: string; sourceVersion: 0 };
type Bindings = {
  graphId: string; revision: number;
  parameters: [
    { index: 0; parameterId: string; kind: 'length'; unit: 'mm'; valueMM: number; nodeId: string; role: 'width' },
    { index: 1; parameterId: string; kind: 'length'; unit: 'mm'; valueMM: number; nodeId: string; role: 'height' }
  ];
  sources: { original: SourceContext; ruled: SourceContext; face: SourceContext };
  width: { nodeId: string; sourceId: string; widthParameterId: string; curveId: string;
    modelName: string; selectedObjectIndex: number; faceId: string;
    provider: SourceLineWidthFaceResult['bindings'] };
  extrusion: { nodeId: string; inputNodeId: string; heightParameterId: string;
    status: 'active' | 'suppressed'; evaluationId: string; shellId: string | null;
    inputFaceId: string; provider: ConvexPlanarFaceExtrusionResult['bindings'] | null };
  material: { nodeId: string; inputNodeId: string; status: 'active' | 'suppressed';
    evaluationId: string; inputShellId: string | null; bodyId: string | null;
    shellId: string | null; materialCertificateId: string | null;
    provider: RectangularFaceExtrusionBodyResult['bindings'] | null };
  dependencies: [Dependency, Dependency, Dependency];
  plannedRoleIds: { width: string[]; extrusion: string[]; material: string[] };
  authority: 'complete-original-source-and-three-literal-mm-feature-recipes';
};
type RetainedProviderCounts = {
  width: SourceLineWidthFaceResult['report']['directCounts'];
  extrusion: ConvexPlanarFaceExtrusionResult['report']['directCounts'] | null;
  shellChildren: ConvexPlanarFaceExtrusionResult['report']['shellChildDirectCounts'] | null;
  material: RectangularFaceExtrusionBodyResult['report']['directCounts'] | null;
  materialRational: RectangularFaceExtrusionBodyResult['report']['rationalCounts'] | null;
  qualifiedBody: RectangularFaceExtrusionBodyResult['body']['report']['directCounts'] | null;
};
type ChangedProviderCounts = Omit<RetainedProviderCounts, 'width'> & {
  width: SourceLineWidthFaceResult['report']['directCounts'] | null;
};
type OperationCounts = {
  widthBuildCallCount: number; extrusionBuildCallCount: number;
  materialBuildCallCount: number; producerEvaluationCount: number;
  rootSourceCompilationCount: 0; rootCurveD0Count: 0; rootCurveD1AttemptCount: 0;
  rootSurfaceD0Count: 0; rootSurfaceD1AttemptCount: 0;
  rootRationalOperationCount: 0; oldGraphCallCount: 0;
};
export interface SourceLineWidthMaterialBodyGraphResult { // EXACT7
  document: SourceLineWidthMaterialBodyGraphV0; options: SourceLineWidthMaterialBodyGraphOptions;
  width: SourceLineWidthFaceResult; extrusion: ConvexPlanarFaceExtrusionResult | null;
  material: RectangularFaceExtrusionBodyResult | null;
  bindings: Bindings; report: SourceLineWidthMaterialBodyGraphReport;
}
export interface SourceLineWidthMaterialBodyGraphReport {
  schema: 'barocss-source-line-width-material-body-graph-report'; version: 0;
  graphId: string; revision: number; lengthUnit: 'mm'; sourceFrame: 'authored-xyz-no-axis-conversion';
  sourceId: string; originalModelName: string; originalCurveId: string; selectedObjectIndex: number;
  nodeOrder: [string, string, string]; parameterOrder: [string, string];
  dependencies: Bindings['dependencies']; widthMM: number; heightMM: number;
  extrusionStatus: 'active' | 'suppressed'; materialStatus: 'active' | 'suppressed';
  faceId: string; parentShellId: string | null; bodyId: string | null;
  materialShellId: string | null; materialCertificateId: string | null;
  exactVolumeMM3: RectangularFaceExtrusionBodyResult['report']['exactVolumeMM3'] | null;
  volumeMM3: number | null;
  conversionError: RectangularFaceExtrusionBodyResult['report']['conversionError'] | null;
  receiptCounts: { widthReceiptCount: 1; extrusionReceiptCount: 0 | 1;
    materialReceiptCount: 0 | 1; featureReceiptCount: 1 | 3 };
  retainedProviderCounts: RetainedProviderCounts;
  sourceSizes: { original: Size; ruled: Size; face: Size };
  fileSizes: { authored: Size; request: Size; result: Size }; ownValues: number;
  authority: 'complete-original-source-and-three-literal-mm-feature-recipes';
  reconstruction: 'whole-current-document-and-options-no-operation-history';
  workScope: 'retained-receipts-not-selective-constructor-call-counts';
  numericPolicy: { parameters: 'literal-finite-mm-values-not-source-expression-lowering';
    suppression: 'extrusion-and-material-suppressed-together-width-always-active';
    identity: 'qualified-source-contexts-and-explicit-current-recipe-roles';
    orientation: 'forward-natural-xy-positive-z-canonical-overshoot-material';
    comparison: 'object-is-semantic-values-and-complete-native-request-bits';
    noOp: 'new-revision-with-zero-changed-producer-calls';
    codec: 'small-authored-document-only-literal-negative-zero-and-one-newline' };
  quality: { completeOriginalSourceRetained: true; unrelatedOriginalGeometryPreserved: true;
    originalSelectedCurveBitsPreserved: true; sourceQualifiedBindings: true;
    fullWidthReceiptRetained: true; fullExtrusionReceiptWhenActive: true;
    fullMaterialReceiptWhenActive: true; parentFlagsUnchanged: true;
    affectedOnlyUpdates: true; ownedRebuild: true; faceIncidenceValid: true;
    closedAbstractShellProduced: boolean; freshRestrictedSolidProduced: boolean;
    sourceDefinedOccupiedRegion: boolean; wholeBoundaryImage: boolean;
    outwardMaterial: boolean; embeddedMaterialBody: boolean;
    geometricValidity: 'restricted-material-certified-when-active';
    genericSolid: false; genericBoolean: false; sourceExpressions: false;
    sourcePoleSubstitution: false; generalFeatureGraph: false;
    generalPersistentNaming: false; globalBinary64ErrorCertified: false;
    manufacturingToleranceCertified: false; editorDisplayCertified: false;
    publication: false; ownership: 'independent-copied-cpu-data-gc' };
  limits: Limits; budgetFailure: 'atomic-no-partial-width-extrusion-material-graph';
}
type Limits = {
  maximumFeatureNodes: 3; maximumParameters: 2; maximumWidthEvaluations: 1;
  maximumExtrusionEvaluations: 1; maximumMaterialEvaluations: 1; maximumProducerEvaluations: 3;
  maximumRevision: 1000000000; minimumLengthMM: 0.000001;
  maximumWidthMM: 10000; maximumHeightMM: 5000; maximumOriginalModelObjects: 16;
  sourceUTF16: 262144; sourceUTF8: 262144; identityCharacters: 48;
  maximumWidthRoleIds: 26; maximumExtrusionRoleIds: 269; maximumMaterialRoleIds: 208;
  maximumAuthoredUTF16: 2097152; maximumAuthoredUTF8: 2097152;
  maximumRequestUTF16: 2097152; maximumRequestUTF8: 2097152;
  maximumResultUTF16: 16777216; maximumResultUTF8: 16777216;
  maximumUpdateUTF16: 33554432; maximumUpdateUTF8: 33554432;
  ownValues: 4194304; updateOwnValues: 8388608; ownDepth: 64;
  arrayElements: 8192; recordFields: 64; keyCharacters: 128; stringCharacters: 262144;
  authoredParserDepth: 12; authoredParserValues: 65536; authoredParserRecordFields: 16;
  authoredParserStringCharacters: 262144;
  maximumSizeSettlePasses: 8;
  widthRequestUTF16: 1048576; widthRequestUTF8: 1048576;
  widthResultUTF16: 2097152; widthResultUTF8: 2097152;
  extrusionRequestUTF16: 2097152; extrusionRequestUTF8: 2097152;
  extrusionResultUTF16: 4194304; extrusionResultUTF8: 4194304;
  materialRequestUTF16: 4194304; materialRequestUTF8: 4194304;
  materialResultUTF16: 8388608; materialResultUTF8: 8388608;
};
export interface SourceLineWidthMaterialBodyGraphTransactionReport {
  schema: 'barocss-source-line-width-material-body-graph-transaction'; version: 0;
  graphId: string; previousRevision: number; revision: number; noOp: boolean;
  changedParameterIds: string[]; widthChanged: boolean; heightChanged: boolean;
  suppressionChanged: boolean; resumed: boolean;
  widthAction: 'rebuilt' | 'retained'; extrusionAction: 'rebuilt' | 'retained' | 'suppressed';
  materialAction: 'rebuilt' | 'retained' | 'suppressed';
  sourceEffectChanged: boolean; extrusionRequestChanged: boolean; materialRequestChanged: boolean;
  directCounts: OperationCounts; changedProviderCounts: ChangedProviderCounts;
  validationCounts: { previousGraphRebuildCount: 1; directCounts: OperationCounts;
    providers: RetainedProviderCounts };
  fileSizes: { update: Size }; ownValues: number;
  atomic: true; unchangedNativeReceiptsCopied: true;
  workScope: 'actual-selective-work-with-prior-cold-validation-reported-separately';
}
export interface SourceLineWidthMaterialBodyGraphTransaction { // EXACT2; no recursive previous Result
  request: { previousDocument: SourceLineWidthMaterialBodyGraphV0;
    options: SourceLineWidthMaterialBodyGraphOptions; edits: SourceLineWidthMaterialBodyGraphEdits };
  report: SourceLineWidthMaterialBodyGraphTransactionReport;
}
export interface SourceLineWidthMaterialBodyGraphUpdateResult { // EXACT2
  result: SourceLineWidthMaterialBodyGraphResult; transaction: SourceLineWidthMaterialBodyGraphTransaction;
}
type DiagnosticCode = 'INPUT' | 'VERSION' | 'IDENTITY' | 'REFERENCE' | 'REVISION' | 'PARAMETER'
  | 'PROFILE' | 'BUDGET' | 'SOURCE' | 'WIDTH' | 'EXTRUSION' | 'MATERIAL' | 'BINDING' | 'OWNED' | 'CODEC' | 'FILE';
export const SourceLineWidthMaterialBodyGraphDiagnosticCode: Readonly<{[K in DiagnosticCode]: K}>;
type ErrorContext = {
  stage: 'input' | 'width' | 'extrusion' | 'material' | 'update' | 'owned' | 'codec' | 'file';
  graphId: string | null; nodeId: string | null; revision: number | null;
  directCounts: OperationCounts;
};
export class SourceLineWidthMaterialBodyGraphError extends Error {
  readonly code: DiagnosticCode; readonly context: ErrorContext;
  constructor(code: DiagnosticCode, detail: string, context: ErrorContext, cause?: unknown);
}
export function evaluateSourceLineWidthMaterialBodyGraph(document: SourceLineWidthMaterialBodyGraphV0,
  options: SourceLineWidthMaterialBodyGraphOptions): SourceLineWidthMaterialBodyGraphResult;
export function updateSourceLineWidthMaterialBodyGraph(previous: SourceLineWidthMaterialBodyGraphResult,
  edits: SourceLineWidthMaterialBodyGraphEdits): SourceLineWidthMaterialBodyGraphUpdateResult;
export function validateSourceLineWidthMaterialBodyGraph(value: unknown): SourceLineWidthMaterialBodyGraphReport;
export function validateSourceLineWidthMaterialBodyGraphUpdate(value: unknown): SourceLineWidthMaterialBodyGraphTransactionReport;
export function serializeSourceLineWidthMaterialBodyGraph(document: SourceLineWidthMaterialBodyGraphV0,
  options: SourceLineWidthMaterialBodyGraphOptions): string;
export function parseSourceLineWidthMaterialBodyGraph(text: string,
  options: SourceLineWidthMaterialBodyGraphOptions): SourceLineWidthMaterialBodyGraphResult;
```

Exact dependency tuple: width([],[asset.sourceId],[width.id]),extrusion([widthNode.id],[],[height.id]),material([extrusionNode.id],[],[]). Planned role arrays always fully reserved:26+269+208, intentional actual Model/source aliases deduplicated only inside their published inventories; unrelated native-role collisions against actual original/sibling/planned contexts refuse even suppressed. Graph/source/node/parameter IDs are metadata, not blanket aliases for native names. Recipe/Source0/options cannot be edited; only two existing literal setters and coupled suppression.

Current Report is cold-deterministic; active flags require complete1474/1301 certificates, suppressed flags false and null Body/volume. No direct operation counts in current Report. Transactions increment attempts at actual sites and disclose ONE previous cold phase separately; trusted replay avoids a second rebuild. Reuse unchanged full receipts iff complete actual provider requests are bit-identical; metadata revisions do not force geometry. Error context counts all attempted work in its actual phase, including an OWNED mismatch after a successful cold rebuild/replay.

Height1e−6..5000 ALWAYS including suppressed; width1e−6..10000; revision exact+1. Active-only native weight/zero-residual qualification can still refuse resume atomically. Source sizes/own snapshots/fullprefix limits precede delegates. Compact−0 JSON+newline and ownValues settle≤8 with independent final measurements. No parent stripping or aggregate-fit guarantee.

Serialize admits via one real current evaluation, rejects malformed decoded Unicode before escaping, writes ONLY canonical Doc9 (fixed root order, sorted nested keys) and exact newline. Parse uses unchanged strict JSON parser12/65536/16/262144 then real constructor. No full derived Body/report codec, private bridge or parser widening. No Source expression/parameter lowering. Own-only ordinary copied data/GC; getters/cycles/sparse/extra fields refuse.

READY. Before-code proposal; all writes stopped. Exact implementation parent/publication remains root-owned.

# Additive Line-width → extrusion → material Body graph: one flow

2026-10-11. Preparation only. #1474 serial adoption is pending in the coordinating task. Only this external file is written. No product changes, runs, commits, remote writes or new agents. Preserve #1442 format, APIs, caps and receipts unchanged.

## Smallest proposed public profile

Use one NEW authored format/version with fixed nodes `[width,extrusion,material]`, parameters `[width,height]`, one whole literal Source0 asset and explicit checked references. The material node retains immutable #1474 options/eleven-stage recipe and references the actual extrusion node. No general scheduler, reorder, Source replacement, Source2/3 formula lowering or independent Body suppression in this first profile. Body is active only when extrusion is active; otherwise both outputs are null.

Current result retains document/options/FULL width/FULL extrusion-or-null/FULL material-result-or-null/bindings/report. All ancestors, Body sources, exact material/cube proofs and child reports stay complete. Do not cast Shell into Body or promote its false flags. Source author proposes namespace `SourceLineWidthMaterialBodyGraph`, runtime8/type8, Doc9/current7/Options5/Edits4/update2/transaction2. Options bound featureNodes3/width1/extrusion1/material1/producers3. These are proposals, not implemented public names.

Directly call existing #1417, #1433 and #1474. Reuse #1442's fixed dependency and codec patterns without calling its updater after a new whole prior rebuild: that would repeat upstream validation. A new graph's private trusted apply step follows ONE full cold prior graph reconstruction/comparison, then selectively calls the actual providers. The old #1442 module need not accept a third node or a new cached certificate.

## Exact seven-revision lifecycle

Start from the complete100mm Line Source with weighted Curve/nonplanar Surface siblings, Unicode/CRLF/comments/odd literals and signed data. Source, explicit construction IDs and native options remain unchanged.

| Revision/action | Width/height | New width/extrusion/material calls | Current certified volume |
| --- | --- | --- | --- |
| 0 fresh |5/10|1/1/1|5000 |
| 1 width only |8/10|1/1/1|8000 |
| 2 height only |8/12|0/1/1|9600 |
| 3 suppress extrusion |8/12|0/0/0|null |
| 4 resume |8/12|0/1/1|9600 |
| 5 width on fresh reopen |6/12|1/1/1|7200 |
| 6 true equal-value no-op |6/12|0/0/0|7200 |

Every accepted update requires matching expectedRevision and exact previous+1, including no-op. Suppression retains the width Face and authored height; it does not expose a stale Shell/Body. Resume uses CURRENT inputs. Height-only retains the complete width receipt; no-op retains both complete native downstream receipts while graph revision/bindings/report change.

The table is for these concrete values. Dependency invalidation compares the complete actual Face/extrusion requests with Object.is semantics, not intent hashes or revision metadata. Record real rebuilt/retained actions; never force downstream calls merely to match predicted counts if their actual inputs are unchanged.

Require real #1474/1301 material certificates and exact rational volume before claiming these integers. For each active state, check material.request.extrusion equals the current FULL extrusion, #1474's six whole Face/twelve Edge/eight corner maps and208 native roles, exact roofV1/2 and the actual section weights. Existing ancestors' Solid/embedding/volume flags stay false; the new Body has restricted material authority. Native/source/context IDs remain qualified, never flattened into one18-object Model.

## Validation, selective work and report authority

Fresh current construction is width1/extrusion1/material1 when active, or1/0/0 when suppressed. Prior whole validation records that phase separately. Thus height-only against an active prior state performs graph-level total1/2/2 although selective width is0; width-only totals2/2/2. Suppression still validates1/1/1. Resume from suppressed validates1/0/0 then builds0/1/1. Active no-op has validation1/1/1 and selective0/0/0.

These are proposed graph-level ledgers, not total native calls. #1474 itself validates its full #1433 parent and runs13 new factories; descendants perform actual native sampling, compilation and rational work. Retain those scopes independently. Current Report must describe retained complete receipts and equal a fresh current construction. Transaction Report alone records changed actions and performed phase counts. Update validator reconstructs the nonrecursive authored prior document once, applies the same trusted update and compares the WHOLE wrapper.

## Public authored Save/Open and second edit

At revision4 use the NEW public serializer, save/hash canonical authored intent and release the current handle. Public parse must decode the saved bytes and rebuild FULL current width/extrusion/Body; require whole cold equality and exact original Source bytes/IDs. Apply revision5 to this freshly reopened state, save/fresh-parse again, then perform revision6. Every revision0..6 also has a separate fresh-current equality oracle.

Reuse the unchanged internal strict JSON grammar inside the new product codec, without widening DirectCadDocument. Persist only source/parameters/fixed node references/native options/material recipe/revision; no derived caches. Root key order, nested key order, literal−0, one final newline and raw Unicode rules must be frozen. Cold compile all retained native sources to their actual Models. One current emitted-public MAIN replay plus actual lifecycle update/codec calls suffices. No private demo bridge or invented #1433 codec.

## Atomic controls and envelopes

Validate stale/non+1 revision, fixed order, self/missing/wrong-kind references, repeated parameter edits, units and logical/native-role collisions. Failed material qualification must not commit an otherwise accepted newly staged width/extrusion. A valid old extrusion may fail #1474 distance/weight/exact-source bounds; preserve the actual child stage/cause and prior CURRENT Body/source/files. Freeze whether unsafe height/weight intent is admitted while suppressed; never report a certificate then.

Whole-owned non-noop controls cover retained source/width, extrusion request, material source/certificate/full coefficient image/bindings, current counts and transaction phases. For an authored baseline mutation, change a retained value not overwritten by the setter; an overwritten width can describe another coherent valid transaction. Include getter0/cycle/sparse/hidden/symbol/prototype, duplicate decoded keys/version/truncation/raw Unicode, real string/work caps and atomic retention.

Proposed envelopes are authored/request2MiB/current16MiB/update32MiB, currentown4M/updateown8M. Freeze and measure complete duplicate occurrences before claiming fit. Preserve every old provider cap; full material repeats its full extrusion ancestor, so inherited individual limits do not guarantee aggregate fit. No stripped receipts, fabricated overflow or generic feature/persistent-name/Viewer/Editor/release acceptance.

READY. Planning writes stopped. Candidate only, not code authorization or execution evidence.

## Authority of annexes

The owner header and exact schema are authoritative. Annex words such as proposal/preparation/UNRUN describe before-code state and do not override root publication. No owner field choice remains. All state title audit and Wiki-first c7c89ab precede issue1485; #1474 native FIRST0/0 is preserved and local adoption remains separately pending.
