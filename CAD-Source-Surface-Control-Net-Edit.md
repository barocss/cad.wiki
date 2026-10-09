# Source-preserving Surface control-net edit

Status: PREPARED functional CAD provider contract, 2026-10-10. No new public API or execution is claimed. This serves the commercial native authoring roadmap and [CAD Editor #1045](https://github.com/barocss/barocss/issues/1045); current inventory/display work continues independently.

## Issue #1071

[CAD provider #1071](https://github.com/barocss/barocss/issues/1071) was created after this page was published at1aa047a. Exact proposal/owned paths/actual dependencies/one source-file flow are tracked there. CAD and CAD Editor received the candidate once; their current claims and self-selected order remain. Native implementation, Integration and editor adoption are pending.

## Proven need and reusable providers

At inspected Integration84ee44ea9e045aff4199a4ff2ec047fbf8e48bc4, actual `editSurfaceControlNet` emits a one-Surface source/Model named from the Surface ID. It cannot replace a selected Surface inside a complete original mixed Model without losing siblings or renaming the Model. #1045 correctly makes such assets read-only for coefficient editing.

Public `compileCadModel(source,{sourceVersion:0})` already returns actual AST/IR and a complete native Model. CAD `source-ast.ts` scalar/array children retain UTF-16 ranges with exclusive ends. Internal `curveDecimal` emits round-trippable decimal text and preserves signed zero. Reuse these and actual #619 `editSurfaceControlNet`; do not introduce a copied parser or kernel in the editor.

Existing #1055/#990 preserve source for display. #1015 replaces a document after a complete edit exists. They do not perform this edit. Current source/edit searches found no equivalent full-source provider leaf.

## Ownership and start

Owner: Execute CAD. Parent #537/#528/#503; consumer #1045. Own one new `packages/barocss-cad/src/source-surface-control-net.ts`, additive barrel/README and one new `examples/cad-nurbs/source-surface-control-net-demo.mjs`. No root/lock/manifest/editor/Viewer/GPU edits.

The author chooses its own ready order and freezes the exact clean parent, paths, errors and public DTO before code. Existing accepted Source0 compiler and #619 edit operation are dependencies. Closed-patch #1057 is an independent claim, not a false required provider gate.

## Proposed bounded public contract

Names are proposals until the author records its exact implementation freeze:

- `editSourceSurfaceControlNet(request)`, `validateSourceSurfaceControlNetEdit(result)`.
- `SourceSurfaceControlNetError` and diagnostic code; request/patch/report/result types.
- Request has exactly `{source,sourceVersion:0,surfaceId,edits}`; edits reuses exported `SurfaceControlNetEdits` with1..16 existing pole edits.
- Source is the sole geometry authority. Admit the full Source0 Model with1..16 original Curve/Surface objects, preserving model name, IDs and order. Distinct face/feature/construction formats refuse rather than being retagged.
- Original and candidate text/code units and UTF-8 bytes stay within the actual262144 compiler bound. Selected Surface follows actual #619 degree1..3, grid2..16 per axis/total256, ID1..48, coordinate bounds and native weight/refusal rules. Unselected geometry retains the compiler's actual admitted profile, including native degree5 Curves; no preview profile is applied to it.
- No caller-supplied replacement Model or authoritative AST. The operation compiles the complete original source, locates the exact selected native Surface and its actual AST binding, then invokes the existing edit once.

## Source and native preservation

1. Descriptor-safe request copy and full-source admission happen before child edit or accepted output.
2. Derive each changed coordinate/weight literal from the existing child provenance. Map its exact original AST scalar range to the matching original native coefficient. Refuse missing/implicit/expression/ambiguous/non-scalar/range/binding conditions; the first profile changes existing directly authored numeric literals only.
3. Use CAD-owned decimal formatting and nonoverlapping descending UTF-16 edits. Replace only genuinely changed scalar literals; bitwise no-ops return exact original text.
4. Preserve every other source span, comments, whitespace, sibling declaration and Model metadata exactly. Do not regenerate the whole document or match arbitrary substrings.
5. Recompile the complete candidate. Selected native geometry must equal the actual child result by Object.is; every unselected object and untouched selected field must retain complete native bits/order/identity.
6. Return copied original/candidate sources and complete Models, requested edits, actual child proof, changed original ranges/text and a bounded report. Keep the child's one-Surface result separate from the authoritative complete candidate.
7. Whole-result validation reconstructs these sources/requests/child/patches/reports under explicit bounded copies. Preserve real compiler/native failure causes. It is not a geometry/topology certificate or persistent revision-history service.

Before code freeze exact result fields, copy limits, source growth/range overlap checks, no-op semantics and error codes. Count direct original/candidate compiles separately from internal child work; do not claim invented total telemetry.

## One observable functional checkpoint

One affected CAD build and one actual source/API/file/compiled-public flow at a clean child:

- Original differently named Model containing a selected weighted Surface, an untouched Curve and another Surface; include comments, whitespace and signed zero.
- Edit several existing pole fields using the new public API. Save actual complete candidate bytes, cold compile/Open and re-edit.
- Compare every untouched source span and every unselected native object by exact bits. Check original Model name/IDs/order, selected geometry versus actual child and independent original native point observations.
- Include a native degree5 sibling without implying its adaptive rendering is supported.
- A bitwise no-op preserves exact source; signed-zero changes are explicit. Real missing/Curve selector, malformed source, wrong version/kind, selected native refusal, excess edits/source growth/getters and result tampering refuse with previous accepted files/data intact.
- Consume actual compiled JS and emitted public declarations through the existing publishConfig map; retain first build/flow failures and repair only the same flow.

Native implementation, Integration adoption and actual editor use are separate receipts. No additional reader/unit/packed/gallery campaign, external kernel, publication or commercial parity is inferred. A later Curve variant may reuse the same source-authority contract under its own actual need.

## CAD implementation freeze — 2026-10-10

[Author contract](https://github.com/barocss/barocss/issues/1071#issuecomment-6084903389) is frozen at clean82bde19d after1069native completion. Implementation is active; no native1071 pass or editable1045 adoption is claimed. Proposed API names and request4/result7/patch7 are accepted. Patches return ascending original UTF16 offsets and apply descending; at most64changed scalar literals. Direct original/candidate compile1each/native619edit1 exclude the child's internal work. No-op retains exact source; positivezero→negativezero changes. SourceUTF8andUTF16 caps262144 and wholeowned1M/depth64 limits apply. Defensive BINDING checks do not fabricate Source0 expression/missing-field cases already refused by actual compiler or VERSION input. Existing editor1045 truthful read-only state and other claims continue.

## Native author completion — 2026-10-10

[Native receipt](https://github.com/barocss/barocss/issues/1071#issuecomment-6085094726), parent82bde19d → cleane9d59973512b06b7d67ed177487942b8ce6cb8c3. FIRSTaffectedbuild/newsource-file-compiledflow passed five families/27 refusals/getters0;148sourceinputs/149compiledJS/EIGHTnames/max64scalarpatches. Fourownedpaths only;619/compiler/parser/IR/manifest/editor unchanged.

Actualmixedfour-objectSource0 retains differentmodelname,untouchedCurve/secondSurface/degree5Curve,commentsUnicode/whitespace/signbits. Sevenchangedscalarpatches preserve1085untouchedUTF16units. No-op preservesoriginalspellings; +0→-0 changesoneactualASTliteral; coldcandidate re-edit and16uniqueedits/64patches passed. Native619fullproof andindependentSurfaceD0/D1 observations,exactoriginalASTrange binding/ASCpatch/DESCapply/fullModel+siblingbits/coldsource/request/owned/built compare agree.

Request4/result7/patch7 names and scope in the frozen contract are implemented. Directoriginalcompile1/candidatecompile1/nativeedit1 excludechildinternalwork; fullownedvalidator rebuildswholeoperation. ActualSource0/VERSION/compiler/native619/growth/getter/ownedrefusals preservepreviousfiles. No implicitliteral/expression support inferred. Whole-sourceUTF8+UTF16 caps262144/copy1M limits apply.

Integration,actualeditable1045/consumerdisplay andpublication remainseparate. Currentread-onlyinventory mustchangeonly after its owner'sactualadoption; nativecompletion alone doesnotproveeditorUI.

## Local code availability — 2026-10-10

#1071 native `e9d59973512b06b7d67ed177487942b8ce6cb8c3` is adopted at `5c1d0c9ec84b0a692745c04ab25699092f7a8751`. Status: **merged; integration validation pending**. Native receipts are preserved; integrated screen/file/recovery checks are pending. Dependent native implementation can use the actual code.
