# #1316 NURBS Source Loft Feature Graph — frozen before-code contract

Status: selected and frozen before any product code. Selected existing Planner #1316, no new Issue. Exact clean parent `ded1ef68b9877de2b487721bc7228e37daed2865`; checkout `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`; branch `codex/cad2-nurbs-source-loft-1316`. Qualified Body parent is independent of this feature's geometry claims. This exact contract is published before runtime/demo product writes.

FOUR paths only: NEW `packages/barocss-cad/src/nurbs-source-loft-feature-graph.ts`; ADDITIVE `packages/barocss-cad/src/index.ts`; ADDITIVE `packages/barocss-cad/README.md`; NEW `examples/cad-nurbs/nurbs-source-loft-feature-graph-demo.mjs`. cad_next_scope owns ONLY runtime leaf; cad_strip_volume owns ONLY new demo after completing1319 leaf; primary owns barrel/README and clean FIRST build/one flow/commits. cad_trim_math owns1319 demo in a different checkout. Not alone; no reverts or overlap. Existing #1134/#1139/old graphs/compiler/math/D1/document caps untouched. No root/lock/dependencies/consumer/archives/remote/product push/PR/release/new Work/agents/schedules. Helpers do not execute API/build/runtime/syntax or commits before the primary's gate.

## Stable public header

The leaf imports existing `CurveControlPolygonEdits`, `SourceCurveControlPolygonResult`, `PiecewiseRationalLoftOptions`, `PiecewiseRationalLoftResult`, and `Model` types. Exactly these new runtime exports: evaluate/update/validate/validateUpdate/serialize/parse below, plus named Error and DiagnosticCode. Exactly eight new exported interface/type names: V0/Options/Edits/Result/Report/Transaction/TransactionReport/UpdateResult. Nested source/node/ref/binding types below may remain local declarations in the emitted leaf.

```ts
type Source = {sourceId:string;sourceVersion:0;source:string};
type SourceEditNode = {
  id:string;kind:'source-curve-edit';
  input:{sourceId:string;previousNodeId:string|null};
  curveId:string;edits:CurveControlPolygonEdits;
};
type SectionRef = {nodeId:string;sourceId:string;curveId:string};
type LoftNode = {
  id:string;kind:'piecewise-rational-loft';outputSourceId:string;
  sections:[SectionRef,SectionRef,SectionRef];
  parametersV:[number,number,number];suppressed:boolean;
  options:PiecewiseRationalLoftOptions;
};
export interface NurbsSourceLoftFeatureGraphV0 {
  format:'barocss-nurbs-source-loft-feature-graph';version:0;
  id:string;revision:number;lengthUnit:'mm';
  sourceFrame:'authored-xyz-no-axis-conversion';
  sources:Source[];nodes:(SourceEditNode|LoftNode)[];
}
export interface NurbsSourceLoftFeatureGraphOptions {
  maximumSources:3;maximumSourceEdits:3;
  maximumFeatureEvaluations:4;maximumLoftSections:3;
}
export interface NurbsSourceLoftFeatureGraphEdits {
  expectedRevision:number;revision:number;
  nodeEdits:{nodeId:string;edits:CurveControlPolygonEdits}[];
  loftSuppressed:boolean|null;
}
type CompiledSource={sourceId:string;sourceVersion:0;source:string;model:Model};
type EvaluatedNode={nodeId:string;sourceId:string;previousNodeId:string|null;
  curveId:string;evaluation:SourceCurveControlPolygonResult};
type LoftState={nodeId:string;outputSourceId:string;status:'active'|'suppressed';
  recipe:LoftNode;evaluation:PiecewiseRationalLoftResult|null};
type NodeBinding={graphId:string;revision:number;nodeId:string;sourceId:string;
  sourceModelName:string;curveId:string;previousNodeId:string|null};
type LoftBinding={graphId:string;revision:number;nodeId:string;outputSourceId:string;
  modelName:string;surfaceId:string;status:'active'|'suppressed';
  sections:NodeBinding[]};
export interface NurbsSourceLoftFeatureGraphResult {
  document:NurbsSourceLoftFeatureGraphV0;options:NurbsSourceLoftFeatureGraphOptions;
  originalSources:CompiledSource[];evaluatedNodes:EvaluatedNode[];
  loft:LoftState;bindings:{nodes:NodeBinding[];loft:LoftBinding};
  report:NurbsSourceLoftFeatureGraphReport;
}
export interface NurbsSourceLoftFeatureGraphReport {
  schema:'barocss-nurbs-source-loft-feature-graph';version:0;
  graphId:string;revision:number;sourceIds:string[];sourceModelNames:string[];
  nodeOrder:string[];
  dependencies:{nodeId:string;dependencyNodeIds:string[]}[];
  sourceNamespaces:{sourceId:string;modelName:string;objectIds:string[]}[];
  loftNodeId:string;loftOutputSourceId:string;loftSurfaceId:string;loftModelName:string;
  loftStatus:'active'|'suppressed';sectionRefs:SectionRef[];
  receiptCounts:{originalSourceModelCount:number;sourceEditReceiptCount:3;
    activeLoftReceiptCount:0|1;sourceEditPatchCount:number;
    sourceEditRequestedFieldCount:number};
  lengthUnit:'mm';sourceFrame:'authored-xyz-no-axis-conversion';
  authority:'complete-authored-source-and-explicit-source-node-qualified-recipes';
  reconstruction:'whole-current-document-and-options-no-operation-history';
  workScope:'retained-result-receipts-not-operation-constructor-call-counts';
  fileSizes:{authored:{utf16:number;utf8:number};result:{utf16:number;utf8:number}};
  quality:{completeOriginalSourcesRetained:true;unrelatedSourceGeometryPreserved:true;
    sourceQualifiedCurveBindings:true;independentWeightsPreserved:true;
    ownedRebuild:true;affectedOnlyUpdates:true;
    originalMixedSourceLoftOutput:false;smoothLoft:false;G1:false;G2:false;
    persistentTopologyBinding:false;topologyCertified:false;solid:false;
    globalBinary64ErrorCertified:false;manufacturing:false;editorDisplay:false;
    publication:false;ownership:'independent-copied-cpu-data-gc'};
  limits:{maximumSources:3;maximumSourceEdits:3;maximumNodes:4;maximumLoftSections:3;
    maximumSelectedUDegree:5;maximumSelectedUPoles:16;maximumRevision:1000000000;
    maximumAggregateOriginalSourceUTF16:262144;maximumAggregateOriginalSourceUTF8:262144;
    maximumSourceUTF16:262144;maximumSourceUTF8:262144;maximumModelObjects:16;
    maximumAuthoredFileUTF16:1048576;maximumAuthoredFileUTF8:1048576;
    maximumResultFileUTF16:2097152;maximumResultFileUTF8:2097152;
    maximumWrapperPoleEdits:192;maximumWrapperRequestedFields:768;
    ownValues:1048576;ownDepth:64;arrayElements:8192;recordFields:64;
    keyCharacters:128;stringCharacters:262144;
    authoredCodecDepth:12;authoredCodecValues:65536;
    authoredCodecRecordFields:16;authoredCodecDecodedStringCharacters:262144};
}
export interface NurbsSourceLoftFeatureGraphTransactionReport {
  schema:'barocss-nurbs-source-loft-feature-graph-transaction';version:0;
  graphId:string;previousRevision:number;revision:number;noOp:boolean;
  requestedNodeIds:string[];changedRecipeNodeIds:string[];
  affectedSourceEditNodeIds:string[];reusedSourceEditNodeIds:string[];
  loftNodeId:string;loftAffected:boolean;suppressionChanged:boolean;resumed:boolean;
  loftAction:'rebuilt'|'retained'|'suppressed';
  directCounts:{priorOwnedValidationCount:1;sourceCompilationCount:0;
    sourceEditEvaluationCount:number;loftEvaluationCount:0|1;
    curvePointEvaluationCount:0;curveDerivativeEvaluationCount:0;
    surfacePointEvaluationCount:0;surfaceDerivativeEvaluationCount:0};
  nativeCalls:'actual-selective-wrapper-producer-calls';
  workScope:'prior-owned-validation-and-producer-internal-work-excluded';
  fileSizes:{update:{utf16:number;utf8:number}};
  atomic:true;unchangedNativeReceiptsCopied:true;
}
export interface NurbsSourceLoftFeatureGraphTransaction {
  request:{previousDocument:NurbsSourceLoftFeatureGraphV0;
    options:NurbsSourceLoftFeatureGraphOptions;edits:NurbsSourceLoftFeatureGraphEdits};
  report:NurbsSourceLoftFeatureGraphTransactionReport;
}
export interface NurbsSourceLoftFeatureGraphUpdateResult {
  result:NurbsSourceLoftFeatureGraphResult;
  transaction:NurbsSourceLoftFeatureGraphTransaction;
}
// Runtime signatures:
evaluateNurbsSourceLoftFeatureGraph(document,options):NurbsSourceLoftFeatureGraphResult;
updateNurbsSourceLoftFeatureGraph(previousResult,edits):NurbsSourceLoftFeatureGraphUpdateResult;
validateNurbsSourceLoftFeatureGraph(result):NurbsSourceLoftFeatureGraphReport;
validateNurbsSourceLoftFeatureGraphUpdate(updateResult):NurbsSourceLoftFeatureGraphTransactionReport;
serializeNurbsSourceLoftFeatureGraph(document,options):string;
parseNurbsSourceLoftFeatureGraph(text,options):NurbsSourceLoftFeatureGraphResult;
```

`NurbsSourceLoftFeatureGraphDiagnosticCode` frozen keys INPUT/VERSION/IDENTITY/REVISION/BUDGET/SOURCE/REFERENCE/DEPENDENCY/BASIS/STATIONS/NATIVE/REPRESENTABILITY/CODEC/OWNED. Error named `NurbsSourceLoftFeatureGraphError`, `code` from this union, message<=1024, actual cause retained. Exact fields throughout; no optional extra authority/cache fields. Root report is DETERMINISTIC for the current document/options regardless of evaluate versus selective update. Its receipt counts are NOT actual historical constructor calls. Honest actual selective calls exist only in the separately validated transaction.

## Admission, geometry reuse and namespaces

Exactly1..3 sources; exactly3 Source edit nodes plus1 Loft node; every source used by at least one edit node; Loft's three ordered section refs target all3 distinct edit nodes exactly once. Caller node/source arrays retained. Stable topological order picks the earliest ready node in authored array order. Missing/self/cyclic/type-invalid dependencies refuse before native writer/Loft calls; references checked even when Loft suppressed.

Source0 only, full source strings. IDs ASCII `[A-Za-z_][A-Za-z0-9_-]*`, length1..48. Revision integer0..1e9, no -0. Graph ID/source IDs/node IDs/Loft outputSourceId use distinct logical roles. Source-local object IDs/Model names need not be globally unique across original source namespaces; every resolution binds `sourceId` and actual `Model.name` separately. Within-source rules remain the compiler's rules. Selected three Curve IDs MUST be globally distinct because unchanged #1139 places them in a single construction Model; never relabel original geometry. Generated Loft Surface ID distinct from all selected Curve IDs. Preserve qualified source/model/native roles, including suppressed recipe IDs; never treat a sourceId as Model.name.

Own descriptors inspected BEFORE reads: finite own plain values, no getters/symbols/hidden/foreign prototypes/sparse/cycles; 1Mvalues/depth64/arrays8192/records64/keys128/strings262144. Copy independent occurrences. Source/graph/native binding compares `Object.is` numeric bits, including -0; no normalization or tolerance.

Compile each original COMPLETE Source once with `compileCadModel(source,{sourceVersion:0})`; retain its entire Model/order/IDs/siblings. Root original source strings aggregate<=262144 UTF16 AND UTF8, each unchanged provider source<=262144, Model<=16. Resolve original selected Curves. Selected Udegree1..5/count2..16; writer's Curve64 profile is not widened to Surface64. Three common degrees/counts/knots/domain bits and finite positive represented original U span required. Explicit finite Vstations length3, strictly increasing with finite positive adjacent/full differences. Admit these structural/basis/station facts even when suppressed. No root new native sampler.

Edit node input `{sourceId,previousNodeId:null}` consumes that full original source. Otherwise it consumes the predecessor edit node's FULL candidate source; predecessor must be another edit node resolving to the SAME root sourceId. No node consumes the generated Loft source. Each node's selected ID resolves to its original source Curve, and immutable basis/id/order guarantees from #1134 continue through the chain. Input roots cannot change during update. Caller recipe includes1..64 unique pole edits/nonempty scalar subsets per node; wrapper totals<=192 poles/768 requested scalar fields. Fields/index/poles/weights/coordinate limits remain #1134's exact policy.

Each actual node evaluation calls `editSourceCurveControlPolygon({source:actualInputSource,sourceVersion:0,curveId,edits})` once and retains FULL eight-field receipt, actual provenance/patches/native D0/D1 states/full source/full Models. Do not use the standalone Curve editor or raw patch writes. A no-op retains original unusual literal spelling; +0/-0 is a real scalar edit. Caller full siblings/comments/Unicode/CRLF/Model order are preserved. Branch outputs are independent full candidate sources, not silently merged. Chained outputs retain exact predecessor candidate authority.

Loft refs exactly match node ID/root source ID/selected Curve ID and consume its actual edited Curve. Active Loft calls unchanged `buildPiecewiseRationalLoftSurface` once with caller section/station order and exact existing fixed options `{surfaceId,modelName,maximumSections:15,maximumUPoles:16,maximumPointObservations:87,maximumDerivativeObservations:87}`. No common-weight restriction, no sorting/reparameterization/healing. Full #1139 result/provenance/new Source0/Model4/native observations retained. Selected three sections give15point/D1 comparisons,21CurveD0calls,12basis calls inside the retained producer, not root counters. Generated Model4 contains three actual sections then new Surface; unrelated original Surface remains in complete original/source-edit receipts, not falsely injected into #1139 output. All inherited flags remain unchanged.

## Actual affected-only update and no-op/suppression lifecycle

`update` returns EXACT `{result,transaction}`. First validate complete prior owned GraphResult by full reconstruction ONCE. That work and all its producer/native calls are excluded from transaction direct counts. Do not reuse a caller cache without this check. Require expectedRevision==actual previous document revision and next revision==previous+1 within1e9. Reject stale/malformed input atomically. Snapshot transaction, 0..3 unique existing Source edit node recipe replacements and `loftSuppressed` boolean|null; require at least one explicit node replacement or non-null suppression request. Source strings, IDs, predecessor links, section refs, Vstations and options are immutable under this small updater; those belong to a separately authored document evaluation.

Compare entire edit recipe field/value bits to previous authored recipe. Changed requested field presence/index/value/order is a semantic recipe change even when #1134 later reports unchanged geometry/no patches. Equal recipe replacements are semantic no-ops. Different record property insertion order alone is not a change. Compute affected edit-node closure from ACTUALLY changed recipes through predecessor dependencies; do not compare sampled points to decide invalidation. Process all nodes in stable dependency order: real writer ONCE per affected node; copy the full actual receipt for every unaffected node. Do not invoke the writer then claim it was reused. Original compiled source receipts are copied; root candidate update compile count0.

The sole Loft is affected if any referenced edit node is in affected closure or its suppression flag changes. If next suppressed: zero Loft constructors, evaluation null, no Surface/source/model cache; recipe and reserved identities retained. If previously suppressed and now active: actual Loft constructor ONCE. If active and affected: actual Loft constructor ONCE. If active and unaffected: copy its complete unchanged actual #1139 receipt; zero constructors. Source edit nodes still perform/reuse their work when Loft suppressed. Native recipe result may be unchanged despite recomputation; actual transaction counters still record work.

Every accepted update advances the EXPLICIT revision once, even a semantic no-op. `transaction.report.noOp` means no recipe/suppression semantic changes, not unchanged revision. Such an update reuses all three native edit receipts and active Loft receipt, direct producer calls0, and refreshes all GRAPH-qualified bindings to the new revision. Native Curve/Surface/Model IDs and coefficients stay unchanged. Old-revision refs are stale by declared revision even when native IDs repeat. No incremental hidden history/cache authority.

Transaction request retains only nonrecursive `{previousDocument,options,edits}`, NOT prior full GraphResult. Report requested/changed/affected/reused IDs follow topological source-node order; dependencies/root order deterministic. Counts sourceEditEvaluationCount==affected closure size (0..3); loftEvaluationCount1 iff actual constructor invoked; direct root D0/D1/surface counts0. Source compilation count0 counts update root calls, while each invoked producer's internal compiler/native counts remain in its FULL receipt. `priorOwnedValidationCount:1` separately names the one actual public update validation call. LoftAction suppressed iff next suppressed; rebuilt iff constructor called; retained otherwise. File size covers the FULL update wrapper.

## Deterministic ownership, codec, envelopes and atomicity

Graph result EXACT seven fields in header. Whole Graph validator own-snapshots and fully evaluates solely `document/options`, compiling original sources, running all three writers and active Loft, then bitwise compares EVERYTHING. This reconstructs retained results without treating operation history as authority. Returns copied current GraphReport. No transaction/actual selective-call validation claim from GraphResult alone.

Update validator snapshots `{result,transaction}`; reconstructs prior GraphResult from transaction.request.previousDocument/options; calls the real selective `update` with request.edits; compares BOTH entire next GraphResult and complete transaction/actual counters/file sizes/ownership fields. Returns copied transaction report. Prior-root reconstruction and its validation work are validation-internal, outside the reconstructed transaction's direct counts. Nonrecursive authored baseline is sufficient because current native receipts depend on explicit source+recipe lineage, not earlier operation history. A separately validated GraphResult from another revision/recipe cannot substitute for this update result.

Authored codec serializes ONLY accepted current V0 document, never native evaluations/transaction receipts/caches/options/report. Use signed-zero-preserving finite JSON number encoding, JSON-escaped source strings, trailing newline. Serialization admission may perform full current graph evaluation; it does not claim selective update work. Parser uses existing `parseCadDocumentOwnJson` and `cadDocumentOwnUtf8Bytes` strict grammar/envelope, preserves complete original source text/numeric bits, then actual current evaluation with explicit caller options. Parser's UNCHANGED inherited grammar caps are depth12/values65536/recordFields16/decodedString262144, separately reported above; the wrapper's ownDepth64/recordFields64 applies to owned API data, NOT a widened authored JSON parser. The fixed authored four-node shape fits those inherited grammar limits. Call `cadDocumentOwnUtf8Bytes(text,'JSON')` with its accepted original CadDocument code, wrapping actual malformed-Unicode cause as root CODEC; do not pass the new root CODEC value as its code argument. Original -0 and duplicate DECODED-key refusal remain exact. Duplicate key/unknown field/invalid UTF8/budgets/source/native failures refuse. No legacy direct-geometry/coplanar/circle graph casts or schema extensions.

EXPLICIT NEW wrapper caps: authored file1048576UTF16 AND1048576UTF8; complete standalone GraphResult AND complete update wrapper2097152UTF16 AND2097152UTF8; aggregateoriginalSource262144UTF16/UTF8. Per-source/provider caps unchanged. Full result/transaction size includes source strings/full request/full Models/old parent reports; no receipt/source/proof stripping. Root canonical JSON uses finite `JSON.stringify` number spelling except -0 emitted literally `-0`, records/arrays recursively, newline included. Same encoding measures graph report.authored/current full result and transaction.full update size. Reach exact fixed point for their own numeric size metadata in<=8steps, then enforce both limits before return. Authored overflow/result expansion overflow atomic BUDGET, even if individual provider inputs fit. No blanket promise to accept every max-cap combination.

Copy caller/result/prior receipts independently, no mutable alias or repeated output occurrence. Failed source patch/dependency/basis/station/revision/budget/native/owned update publishes no partial graph/source/Loft/transaction and does not mutate prior accepted data or files. No product file I/O from APIs. Error routing: own/admission codes as header; source compiler/writer Source/TARGET/BINDING failure maps SOURCE/REFERENCE/SOURCE with actual cause; writer native failure NATIVE; Loft BASIS/STATIONS/BUDGET/REPRESENTABILITY map same root code with actual cause, native/source refusal NATIVE/SOURCE. Whole Graph/update owned reconstruction failure wraps OWNED with actual cause. Codes/counters/quality must be checked on actual reached branches.

GraphReport receiptCounts sourceEditReceiptCount3, originalSourceModelCount source count, activeLoftReceiptCount0/1, sum actual retained writer patches/requestedFields. It claims no original or update constructor-call total. Transaction counters are the separate actual operation evidence. Graph quality's originalMixedSourceLoftOutput/smoothLoft/G1/G2/topology/Solid/persistent topology/global binary64/manufacturing/editorDisplay/publication allfalse. Source-preserving edits and real independent-weight piecewise Surface only; no expanded topology/body/Boolean/membership/commercial parity claim.

## One primary actual gate

At clean committed exact child HEAD from pinned parent, bundled Node24.19.0 + Integration REPO_DEPS_ROOT:

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/nurbs-source-loft-feature-graph-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-nurbs-source-loft-feature-cad2/demo-output
```

ONE new genuine source/API/file/cold/owned/public flow; no old producer replay/readers/broad suites/Node matrix/rootconsumer/Review/browser/publish gate. Preserve FIRST build/flow stdout/stderr/exits/emitted JS+d.ts hashes/partial outputs; concrete repairs use newcleanHEAD/distinct retry directory.

Main fixture complete original Source0 Model4: three ordered degree5/six-pole sections, exact common Uknots[-0,-0,-0,-0,-0,-0,2,2,2,2,2,2], independent positive weights, Vstations[2,4,8], one unrelated original Surface. Three real no-op/changed source edit recipes; update middle existing pole Z+weight. Verify full original/sibling/comment/Unicode/CRLF/lexemes and signed-zero, actual Surface rows/weights/knots/domains/new Model4, native rational station/midpoint oracle, all15actual D1 evaluated/refused states including V4 C0. No claim of global bound or all D1 success.

Lifecycle primary control: build revision0; update only middle recipe to1 -> one actual affected writer and one Loft rebuild, first/third COMPLETE receipts bit-identical; suppress2 -> zero writer/Loft calls, null derived geometry; edit middle while suppressed3 -> one writer/zero Loft; resume4 -> zero writer/one Loft; same-recipe explicit no-op5 -> zero writer/Loft but fresh revision bindings. Additional one chained same-source predecessor fixture proves downstream affected closure (e.g middle change recomputes middle+last, retains first) and full source-lineage preservation. One separate multiple-source fixture checks qualified duplicate unused IDs accepted, duplicate SELECTED IDs rejected without relabeling.

Save full actual request/GraphResult/update wrappers/authored JSON/all original+candidate+generated Source0 files and cold-compile their actual full Models; original/provider flags remain unchanged. Source-only bundle inputs+metafile; actual emitted public eight runtime/eight type names and cold public rebuild/Graph and update validation. Actual byte/unit sizes printed; accepted files/caller/prior result retained across failure controls. Deep-copy/no-alias and getter0 audits.

Negative controls: stale/overflow revision; real predecessor cycle/self/missing/wrong-type/wrong-root; mismatched node/source/Curve ref; actual selected Surface instead of Curve; degree/count/knot signed-bit BASIS; station duplicate/decreasing/nonfinite/difference overflow; Ucount17 (writer admitted, Loft cap refusal), fixed wrapper/provider budget mismatch, invalid literals/weights/source, unknown/sparse/getter/symbol/hidden/foreign input; authored JSON duplicate/unknown keys; owned source/patch/model/Loft coefficient/D1/binding/quality/counter/transaction affected-set/native-call tamper; a transaction from another previousDocument cannot validate with this next result; atomic prior retention. No-op negative mutations forbidden; genuine causes and prior producer refusal distinguished.

Scope satisfies existing #1316 Source writer plus dependent Loft feature lifecycle with honest affected-only updates. Actual native qualification/local adoption/current-root consumer/publication remain separate. No G1/G2/guide/transport/generalLoft/caps/Surface-Surface/topology rebinding/Solid/global numeric/manufacturing/renderer/Loader parity claim. Primary publishes final exact before-code contract before any runtime leaf writes.


## Native completion — #1316

Native completion: clean `ded1ef68b9877de2b487721bc7228e37daed2865 → 2890765ad18b871f9aa69a3f6106ac6e2617bb91`, branch `codex/cad2-nurbs-source-loft-1316`, owned checkout `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Two commits, exactly four frozen CAD package/example paths. Initialf31ea800 build0/flow1 preserved: demo sorted actual transaction keys but left the expected list unsorted.16 partial outputs, first emitted runtime360 files and exact logs retained. PRIMARY demo-only2890765a repaired that assertion. Final clean affected build and SAME meaningful flow in distinct retry1 directory both exit0. Kernel/source providers were not changed by the repair.

Actual new runtime eight: evaluate/update/validate/validateUpdate/serialize/parse NURBS Source Loft graph plus Error/codes; eight frozen exported interfaces. Three actual whole-source1134 Curve edit nodes feed the actual1139 independent-weight piecewise Loft. Full authored source/siblings/comments/Unicode/emoji/CRLF/unusual scalar lexemes/signed-zero and entire source-writer/Loft receipts remain owned. Source-qualified node/model/Curve references, stable dependency ordering, same-root predecessor chains, revision, suppression and authored-only cold codec are real. Derived Loft remains a NEW Model4; it does not falsely include unrelated original mixed-source Surface.

Eleven current Graph cases, eight actual selective updates and68 genuine refusals pass; getters0/atomic accepted data and byte retention. Main degree5/six-pole independent-weight lifecycle0→5: middle Z+weight update calls writer1/Loft1; suppress0/0/null geometry; edit while suppressed1/0; resume0/1; semantic property-order no-op0/0 with fresh revision bindings. First/last full receipts are bit-identical when reused. Genuine -0→+0 triggers rebuild. Chained middle edit recomputes middle+last (two writers) while first stays unchanged. Three original namespaces with equal unused object/Model names are accepted; duplicate USED section IDs refuse without renaming.

Deterministic GraphResult reports retained receipts, never operation history. Update returns{result,transaction} with nonrecursive previous authored document/options/edits and ACTUAL affected/reused/direct producer-call counts. Separate validateUpdate reconstructs both full next result and transaction. Prior-owned validation and invoked producer internal calls are retained/excluded from transaction direct counts. Root new Curve/Surface sampler calls0. Actual raw/edited/original Models, patches/provenance, homogeneous rational station/midpoint oracles, V4 exact C0 D1 refusal, original numeric bits and independent weights are checked. 9 active Loft witnesses give135point slots/27actual D1 refusals. The existing full-source writer genuinely admits17poles; the new Loft wrapper correctly refuses its distinct16-pole profile.

Full authored-only Save→coldOpen→re-evaluate, complete Graph/update owned reconstruction, actual emitted eight runtime/eight types and source API/metafile pass. Actual largest authored file4707, Graph52962, update56892UTF8 bytes; corresponding UTF16 units also meet frozen1MiB/2MiB caps. Largest output147656metafile. 146 final files/179source inputs/360JS+d.ts hashes and actual successful runtime/types are preserved. Existing writer/Loft/compiler/math/document/strictcodec caps remain unchanged.

Evidence `/Users/user/.barocss-ai/v3/evidence-nurbs-source-loft-feature-cad2` includes exact contract, checkpointsinitial/retry1, FIRST failure/partial/runtime, final logs/exits/runtime copy, native-handofffourblobs and output manifest. Scope is complete-source authoring and dependent piecewise rational Loft feature lifecycle. G1/G2/smoothLoft/topology/Solid/global numeric/manufacturing/editor/consumer/publication remain excluded. SoleIntegration adopts exact delta once and immediately sends merge; additive index/README must preserve already adopted1319 group. Deferred1254/674 checks do not gate author work. Planner owns once-only qualified GPU/Loader notice. Next common-map translated-strip Boolean remains source/math contract preparation until its before-code Issue freeze.

Completion: https://github.com/barocss/barocss/issues/1316#issuecomment-6098195675 . Integration/Planner delivery tools accepted, exact local merge/read acknowledgement separate.


## Exact local adoption — #1316

Integration adopted native `ded1ef68b9877de2b487721bc7228e37daed2865 → 2890765ad18b871f9aa69a3f6106ac6e2617bb91` once at local develop `7b4341ea6cc9d7959121dcd42bff99102141f9f1`. New leaf/demo blobs exactly match native; current index/README retain the exact1316 additions and existing1319/Body/base/end groups. Status: **merged; integration validation pending**. This receipt verifies local Git/source only. Initial demo failure and final qualified native source/update/cold/public flow remain preserved. Current-root Node22/consumer/editor/display/file checks remain pending#1254/#674 and do not gate independent author work.

The own independent-weight piecewise Loft feature and affected-only lifecycle are available from actual merged code. G1/G2/smoothLoft/topology/Solid/global numeric/manufacturing/publication remain open. Next native scope is a restricted common-source-map Y-interval Body Boolean; its contract is being corrected for source-qualified producer-fixed model names before Issue/code freeze. No new Boolean implementation pass is claimed.
