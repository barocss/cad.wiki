# Source Line width Face 사전 검증 초안

## 최신 준비 상태

현재 문서는 사전 계획이다. CAD #1417의 정확한 로컬 반영은 확인했다. #1427의 실행 부모와 최종 시작 계약은 아직 선정하지 않았다. 아래 실행 횟수와 오류는 예정 기준이며 실제 소비자 검증은 UNRUN이다.

독립 원본·계약 검토: 1427-line-width-face-plan-review.md SHA213de129c4633f7dfc2cbdbb8b406025d33b428c68b40a6fe19391a78bedb6ed; JSON SHAe46d0cb40fba368603b9d43ad936e715cbc06312bf107f27eec7d0a6b1efc910. 새 결함 없음.

## 검토한 원본 초안

원본 1427-private-readiness-draft.md: 14349B, SHA934320d7fd63117b412eca1aafc2419bcd0ad723e493add6a062a61eb0f0378e. 아래 원본을 변경하지 않고 보존했다. 최종 코드 시작 계약과 구분한다.

# #1427 private complete saved Source Line width Face readiness — draft

Status: STATIC PLAN ONLY. All #1427 codec/validator/consumer functions are UNRUN. Root must publish the exact private selection before any executable writer starts. This file does not authorize execution. Existing Issue1427 remains the card; no duplicate audit, creation, or remote write is performed.

## Availability versus execution author

Native1417: 7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95 → 6817bbaefc5eb9861206cce0c47f0ce07abbd948. Available adoption: 07dcddff5794734f37a2f5a1416c55ea860fba1a. Actual leaf packages/barocss-cad/src/source-line-width-face.ts: blob6ab8d35eb8f1ea06b7b67515d1b4e180586e1f17,32032B,SHA47fbc8afb33affa24e6cd83b452aeaa79d08aa0cde3e80038933a2dcbe904adc. The immutable native leaf was read as source, without importing or calling it. The existing availability audit confirms equal adopted bytes and all eight public runtime/type names.

Execution parent, managed path, branch, clean tracked-SHA baseline, current development/published map cardinality, identity, Node22 offline install, and own CAD/Interop DIST absence are ROOT_PENDING. Available adoption07dc is not a selected or measured execution author. No old11827/41 or12102/44 baseline is transplanted.

Root start conditions: select installed clean isolated author containing this leaf and public exports; pin all tracked files/current maps/oldcodec451ea4/nine donors; record Node22 install0 and both own DIST absent; publish private Issue+Wiki before assigning the five private executable/receipt paths. Independent static review precedes Root FIRST.

## Public authority and full supplied data

Consumer imports only validateSourceLineWidthFace and SourceLineWidthFaceError from ordinary public @barocss/cad, plus its one dedicated private codec. validateSourceLineWidthFace returns SourceLineWidthFaceReport ONLY. It snapshots supplied data, reconstructs once from the complete request, compares every value by Object.is, then returns a separate actual report snapshot. It does not return a replacement result. Retain supplied candidateA and independently copy the actual returned report. No consumer call to buildSourceLineWidthFace, compileCadModel, Ruled/Face/boundary/evaluator/child-validator or producer functions.

Native EXACT7, ordered: request/originalModel/originalCurve/ruled/face/bindings/report.
Request EXACT5: source/sourceVersion/curveId/widthMM/options.
Options EXACT6: lowerCurveId/upperCurveId/surfaceId/loopId/boundaryCurveIds/face.
Nested face options EXACT4: faceId/evaluationId/resultIdPrefix/orientation.
Report discriminator: barocss-source-line-width-face-report/version0.

OriginalModel3 selected object1; RuledModel3 lower0/upper1/support2; FaceModel5 support0/four actual WorldCurves1..4. Retain original siblings, complete Source0 texts/CRLF/Unicode/headers/IDs/object order/basis/weights/poles/signs. Supplied ruled EXACT8 and face EXACT10 remain complete, not narrowed support DTOs. Keep all actual coefficient/construction/report data and full Face topology, loop, edges, vertices, four pcurves, Uses, and twelve child World/UV/nativeD1 bindings.

Source qualification uses bindings.sources context/sourceField/modelField/actual Model.name. Original and Ruled may both be named width_surface. Do not invent UUID identity or conflate namespaces. Require both support references to resolve their actual retained Model members and exact support bits. Canonical boundary slots v-min/u-max/v-max/u-min are separate from traversal rank; natural upper/left Curve direction is unchanged. Forward ranks[0,1,2,3], reverse ranks[3,2,1,0]; full Use order/senses/orientation act once.

## Authentic donors: nine literal files75408B

Directory: /Users/user/.barocss-ai/v3/evidence-line-width-face-cad2/demo-output.retry1.
Only three result files are native admissions. Three request files and MAIN's three cold Model files are comparison DATA, not six additional admissions. Existing immutable pin audit is retained; no producer replay or donor rewrite.

| Filename | Role | Bytes | SHA256 |
| --- | --- | ---: | --- |
| main-width5-forward-face-model5-cold-model.json | DATA only | 740 | a2b44b4fcc7ca509c9116cc0a28408fe47eafa326e4c957b1296ed40cbac826a |
| main-width5-forward-original-cold-model.json | DATA only | 511 | 7d240936120b7ed313226333e693e1ebe15d067317e6343e530e29471384c326 |
| main-width5-forward-request.json | DATA only | 1026 | 2851478ca16cb6bc2beb425d073f38fc755da9ee17b4a06bf72464b11be54c5f |
| main-width5-forward-result.json | whole positive | 23653 | 0fdfa9a61f735a154f8d83b630199897ebdb378a0b644fdce0a4b3ab57d2bf36 |
| main-width5-forward-ruled-model3-cold-model.json | DATA only | 505 | 726016f9fa1bc5a5c617ca6205fb7411e65825778a2ed590c0f87a1af3ae944b |
| width8-forward-only-width-edit-request.json | DATA only | 1026 | ce9ed15202ca1e4dda3fd9014a4fe5ee025b7ec905c09c7ca9d58c01a898e6f7 |
| width8-forward-only-width-edit-result.json | whole positive | 23419 | 8f5381fca1429da5bd62824bf03426e99e7adaf05e24196abc33cfeeacd0264c |
| width8-reverse-separate-request.json | DATA only | 1026 | f156f3e77815c7090524a9d51ba83c32927c0f5713ae0a74d4bad1a7dd36b3be |
| width8-reverse-separate-result.json | whole positive | 23502 | 862c9fb8a000ca0677cf529c4f18b5222e5d3028394e46ccd8e8334c62049b4f |

Fixed positive order:
1. main-width5-forward-result.json, native numeric-0 count4.
2. width8-forward-only-width-edit-result.json, count4.
3. width8-reverse-separate-result.json, count76.

All three complete original Source strings are equal. First change widthMM5→8 with every options value unchanged; second change only options.face.orientation forward→reverse at width8. Compare each native.request to its whole request DATA. Compare MAIN originalModel, ruled.model and face.model to their three cold Model DATA files. Those files cannot replace complete Ruled/Face/topology authority. Preserve all nine original SHA/bytes after each refusal.

## One bounded Root private flow

For each of the three whole originals:
- Fatal UTF8 plus literal byte/SHA check; strict codec decode once; independently copy A and B once each. Retain original parse authority separately. Compare every complete value/key/array/sign; prove input/A/B/cross-case intersections0.
- Pure seven-field/schema/profile/source-qualification/Model3/3/5/Face association checks; no new compile or evaluator.
- ONE matching validateSourceLineWidthFace(A). Record actual attempt, raw outcome, time/RSS. Preserve A unchanged. Compare its actual returned report to original.report; copy that report once separately and prove report/native/input aliases0.
- Mutate one B-only existing coordinate, chosen and recorded from the original before execution. Do not submit B to native. Compare A/report/original unchanged, then preserve the actual B-isolation witness.
- Write nativeA only, compact numeric-0 JSON plus ONE LF. Exact original result bytes/SHA must match. Same-process decode+copy saved text once; full Object.is/sign/ref comparison adds0 native calls. This is not a public reader or fresh PID admission.

Then exactly three native controls and seven codec controls below. After EACH attempted refusal, preserve all accepted supplied candidates, actual/copied reports, original/cold values, raw Sources, Models, namespace/World/UV/Use bindings, quality/sign/ref sets, original9pins and saved3files. Capture actual error before assertion. Unexpected acceptance or phase stops FIRST; no alternate mutation or provider42-control campaign.

Expected successful pass arithmetic, not executed telemetry:
- Native positive3 + negative3 = maximum6 direct matching attempts.
- Successful strict decode6 = original3 + same-process cold3.
- Successful own copies15 = A/B6 + actual report3 + cold3 + negative preparation3.
- Codec decode attempts9 = successful6 + raw/duplicate3; copy attempts19 = successful15 + own controls4.
- Seven codec refusals; total ten refused controls/getterCalls0.
- No alias-positive population, child process, additional provider/codec matrices, byte/renderer/URL/emitted/type acceptance.

Each successful decode/copy records its actual returned perpass metrics. Failed traversals have raw receipts and no invented successful metrics. Native internal reconstruction does real compilation/provider work; the direct6 ledger is caller arithmetic, not hidden kernel telemetry. Stored producer7 delegations, child9 observations/12 bindings and Model3/5 counts remain native DATA.

## Three fixed native controls — SOURCE-derived, UNRUN

All mutants start from a new safe copy of MAIN; leave request unchanged and eligible:
1. $.ruled.source: append exactly one ASCII space.
2. $.bindings.boundaries[0].traversalIndex: assert original0 and replace with1.
3. $.report.quality.solid: assert originalfalse and replace withtrue.

Static predicted class SourceLineWidthFaceError/codeOWNED/message:
Source Line width Face: Owned original context, width, full real parents, sources, World/UV/Use bindings, counts, quality or sizes changed
Predicted cause undefined. This is an expected whole comparison failure, not a measured SOURCE-code refusal merely because derived source changed.

A real reconstruction refusal is Source Line width Face: Whole original source, width and real derived Face reconstruction refused with its original cause. Retain the complete actual cause chain/failed compiler result, stop FIRST, and do not relabel it OWNED-comparison success. Provider FILE/FACE/RULED/source exceptions and malformed profiles are not additional controls. Publish the exact three path/action/precondition records before first negative call.

## Dedicated private codec, unchanged2MiB/1M

Copy actual adopted qualified-body-json.ts SHA451ea4d17c7afce5adf9f5f81c33de3f96eafca297631cac2f73afd437ff1683 using ONLY selected family/type/function/context names. No quota change or shared-codec edit. Proposed private exports:
SOURCE_LINE_WIDTH_FACE_LIMITS;
BaroCadSourceLineWidthFaceReadError;
BaroCadSourceLineWidthFaceDiagnosticCode const/type;
parseSourceLineWidthFaceJson;
copySourceLineWidthFaceOwnData;
sourceLineWidthFaceUtf8Bytes.
Proposed types SourceLineWidthFaceJsonMetrics/OwnCopyMetrics/JsonDecoded/OwnDataCopy; parse/copy return exactly {value,metrics}. Six loader-codec categories INPUT/JSON/OWNED/BUDGET/SCHEMA/NATIVE are separate from actual native diagnostic codes. No public codec export is inferred from the native privateparser demo bridge.

Caps: raw and canonicalJSON+ONE LF UTF8/UTF16 each2097152; perpass values1048576/depth64/record64/array8192/string262144/key128. Keep strict scalar Unicode/decoded duplicates/standard finite binary64/numeric-0, own descriptors/getter0, plain/null prototype/dense arrays/symbol-hidden-foreign-cycle refusal, per-occurrence alias copies, raw guards before grammar, and cause/error ordering. No caller-tree stringify/toJSON as an admission strategy. Native request envelope1MiB and Source0 each262144 remain native guards, not widened to Loader2MiB.

Exactly seven small private codec controls:
1. ASCIIspaces2097153: raw UTF16 BUDGET.
2. é1048577: raw UTF8 BUDGET.
3. decoded escaped report duplicate: JSON.
4. small enumerable getter: OWNED/getter0.
5. small ancestor cycle: OWNED.
6. root Array1024 references SAME dense Array1024zeros: first actual BUDGET phase.
7. root Array8 references SAME ASCIIstring262144: canonicalJSON+LF2097178B BUDGET.

These top arrays are private codec controls; they are not proposed public owned-reader records. Preserve actual class/code/message/cause and earliest phase. Combined occurrence/canonical control cannot certify an isolated occurrence limit. Do not prescribe a measured canonical-first message until Root FIRST captures it. No malformed-Unicode/nonfinite/hidden-symbol/wider-budget campaign.

## Five external paths and disjoint ownership

Proposed selected directory: /Users/user/.barocss-ai/v3/evidence-loader-forward-plans/source-line-width-face-private-readiness.
Codec writer: private-json.ts + codec-static.json.
Consumer writer: consumer.mjs + run.mjs + static.json.
Reviewer: separately assigned read-only receipt. Root owns baseline/pins/setup/publication/actual FIRST. These are future private paths; this draft creates no executable or product file.

Runner: import-inert Node22 CLI --output ABS_FRESH; proposed heap4096MiB/watchdog120s/capture4MiB/output reserve128MiB. Ordinary public CAD source resolution, ABS virtual stdin label, esbuild.write:false, no aliases/old examples/Interop/engine peers/own DIST. Pin all source inputs and actual metafile. Before/after inspect full chosen tracked SHA baseline/current maps/identity/source leaf/old451/nine originals/DIST absence. Save raw FIRST argv/stdout/stderr/status/signal/error/source graph/partial failures/perpass metrics and actual runtime ledger. Code writers may use grammar checks only, then STATIC STOP; Root invokes FIRST after independent review.

## Completion and limits

Private readiness requires actual three complete accepted originals, three measured native-owned outcomes, seven measured codec outcomes/getter0, full supplied seven fields and separate real returned report, full source-qualified parents/World-UV-Use Face topology/sign/ref preservation, literal9pins/cold3 bytes/SHA, successful6decode15copy metrics and direct6 maximum, actual source-only/noDIST/peer graph and immutable before/after baseline.

Constructed Face/incidenceValid true is distinct from geometricValidity not-certified and topology/solid/global error/G1G2/manufacturing/editorDisplay/persistent binding/publication false. Diagnostic area500→800 is stored axis-product DATA; no Solid, general offset, arbitrary direction, trimmed renderer, GPU/normal or result-envelope overflow certificate. No math/oracle/editor/compiler/child-validator replay.

Future public optional parse/read/profile/sourceText, emitted JS/DTS, public early inputs and actual fresh PID3 need a separate Root final contract. Existing planned product arithmetic15paths (SDKcodec2/metadata2/verifytypes2/data9) remains prospective. No current map count or author selection is frozen from availability. No newIssue, release, #801 replacement, permanent chat, product push/PR/npm/deploy or provider kernel change.

STOP: prose and static evidence only. Root selects and publishes the final private execution contract later.
