# CAD typed generation language: current support and next stages

Source-backed owner audit,2026-10-11. The coordinating voice chat reports a request for typed/unit parameters, expressions, reusable pure functions, conditional generation and bounded loops across language roadmaps. This page covers CAD in barocss only. It does not change Material/GPU ownership or resume barocss-editor. Current1437 native Split/publiccodec is qualified and adoptedc361993b;1446 real Editor/two-output presentation/history/files remains a named priority.1440/1442 keep their owner-selected order. No new grammar implementation or runtime execution occurs in this audit.

| Requested capability | Current actual support | Next scope and dependency |
|---|---|---|
| Typed parameters, units and expressions | Source2 length/scalar,mm/cm/m,arithmetic,forward refs,cycles,ranged diagnostics,IR2→Model0;543/545 CLOSED | Reuse. Angle/frame/vector/area/volume kinds need a separate dimensional contract. Parameter label/description/group/step/display units are additional metadata; display slider limits do not replace compiler admission |
| Reusable pure functions | No authored function/call/default-argument AST or public grammar | Proposed first child: pure length/scalar functions only, explicit signatures, named/default args, return checks, lexical/call-frame-aware evaluation, no recursion, bounded calls/expanded expressions and definition/call source mapping |
| Conditional generation | No typed boolean/comparison/conditional declaration lowering | Separate child after typed boolean/comparison contract. Parse/type-check both branches, lower only selected branch, retain branch ranges/decision and deterministic generated-ID policy |
| Bounded repetition | Native964 linear copies1..5 exist; no DSL for/while expansion | Reuse native pattern for equivalent use. Actual loop grammar requires compile-time integer range/step, nesting/total-expansion budgets, preflight Model16 and lexical origin+iteration-ID mapping. No unbounded while |
| Persistent editable dependencies | Restricted graph families exist;1442 width→Face→extrusion graph is prepared | Graph JSON is not Source grammar. Public graph codec/revisions/suppression/selective work and compiler-to-graph typed mapping are separate explicit contracts |

The current public compiler explicitly accepts sourceVersion0/1/2; source dialect,IR version and native Model version are distinct. Preserve all existing dialect behavior and source ranges. Do not assign a future sourceVersion/API until its child is frozen. Source0 literal geometry and Source1 open extrusion coexist with Source2 typed expressions; an operation that requires Source0 does not automatically accept Source2.

Current Source2 limits are64 parameters,256 nodes/depth32 per expression,32768 aggregate expression nodes,finite intermediates within1e12 and existing native Model16/kernel bounds. These are existing limits, not future-function/loop budgets. Each extension must freeze its own aggregate resource accounting BEFORE code. The current expression memo keys AST nodes in a global environment; reusable function bodies need call-frame-aware memoization, not reuse of the same cached value for different arguments.

Staging: reuse current543/545; then freeze a small pure quantity-function child under542, explicit additional types/metadata, conditional generation, bounded pattern/loop lowering, and finally an explicit compiler-to-feature-graph bridge under533. Geometry-returning functions, dynamic records/arrays/optional types,imports/remote packages and mutation/I/O stay deferred until a real use case and bounded native contract exists. These are planned stages, not public support or a fixed order overriding1437/1446.

Each selected child must freeze grammar/API/AST/IR/types/units/errors/limits, preserve complete source/comments/IDs and current native semantics, then execute ONE actual source→AST/IR→Model→saved source→fresh reopen/edit/recompile flow. Test meaningful call/arity/default/unit/return/cycle/branch/range/expansion refusals with source ranges and prior-source/result retention. Count evaluation/expansion/native work separately. No eval,text substitution,partial accepted Model or source protocol cast. Native completion,adoption and actual Editor/GPU/Viewer use remain separate. No new runtime,build/old campaign/release is claimed by this page.


# CAD language: current local source map and narrow next scope

Read-only audit, 2026-10-11. Local CAD source is authority. This note is the only write. No product changes, native calls, build, tests, commits, remote writes, new agents or editor changes occurred. Preserve1437/1446 and the current lane. The reported cross-language voice request supplies roadmap context; this audit covers CAD/barocss only.

Typed parameters and expressions are already implemented. They belong to Source2, not the literal Source0 dialect. Do not create a duplicate “add typed parameters” task or describe the entire native CAD language as literal-only.

## Verified existing checkpoints

Live issue reads: #542 is the OPEN compiler epic; #543 and #545 are CLOSED. The requested #545 comment6011912257 explicitly records local integration at a79f33c10e3c2c6f8808b7ca41de7ad73546ba4c, ranged AST→unit/reference/cycle analysis→IR2→Model0 and historical native/host verification. The local implementation below confirms its compiler capability. Historical test/browser/export results were not rerun by this audit, and they do not establish a current editor admission policy.

Live #964 is CLOSED. Its local linear pattern module is present and publicly exported. #533 remains OPEN for the full parameter/feature-graph goal. Existing OPEN #1442 is the prepared Line-width→Face→extrusion recipe graph; it has no current local provider/barrel export. No duplicate should be created for that graph.

Links: https://github.com/barocss/barocss/issues/545#issuecomment-6011912257 ; https://github.com/barocss/barocss/issues/964 ; https://github.com/barocss/barocss/issues/1442 . All-state title searches for function/language/expression/parameter found no matching native CAD child for authored pure functions, conditionals or repetition. Material/GPU/manual results are not CAD implementations and were not inspected as dependencies.

## Exact current pipeline

Base path: /Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss/packages/barocss-cad/src/ . These are actual source paths, not proposed replacements.

| Layer | Current source and support | Current limit or gap |
|---|---|---|
| Public compiler | model-compiler.ts: compileCadModel(source,{sourceVersion:0\|1\|2}); structured owned success AST/IR/Model/constructions or diagnostics, no partial model. index.ts exports the sole compiler and types. | Only explicit sourceVersion options. No authored IR ingestion, dynamic callbacks or mutable parameter override API. |
| Parser/AST | source-ast.ts:13 defines curve/surface/extrude/parameter declarations and actual UTF16 ranges. Source0 admits literal Curve/Surface; Source1 admits Curve/extrude; Source2 admits their union plus parameters and expression leaves. | Flat supported declaration kinds only. No function, call, comparison, conditional or repetition node. Native model header is mm; no import/module grammar. |
| Expressions | expression-parser.ts:3..8 defines number, parameter-reference, unary, binary and group. $parameter refs, unary±, +−×÷, precedence/left association, optional mm/cm/m suffixes. | No exponent notation, strings, members/indexing, function calls, built-in sin/min/etc, boolean/comparison/logical operators, or custom functions. |
| Types/units | parameter-semantics.ts:5 quantityKind length/scalar. Length normalized to mm, scalar to1. +/− require matching kinds; scalar×length and length÷scalar; length÷length→scalar. | Length×length and scalar÷length reject; no angle/area/volume/vector/point parameter type. Geometry coordinate/vector leaves require length; only a single plain/unary/group numeric literal keeps implicit mm shorthand. Scalar refs or compound scalars are not coerced to length. |
| References/evaluation | parameter-semantics.ts:39..97 validates all references and cycles before evaluation; deterministic source-order dependency traversal; WeakMap memo of expression nodes and resolved parameter values. | Global parameter environment only. No lexical function-call frame, named/default args, call graph or expansion provenance. |
| Semantic IR | semantic-model.ts:19..30 IR1 for Source0/1 and IR2 for Source2. IR2 retains parameters, field bindings, all parameter-reference occurrences/ranges and resolved numeric geometry. | Geometry nodes are still literal Curve/Surface or extrude. No function/conditional/pattern IR node or general feature registry. |
| Lowering | lower-model.ts:8 copies literal resolved geometry or calls actual extrudeCurve. Output stays native Model.version0/mm and construction provenance. | Source `@extrude` creates an OPEN Surface; it does not invoke width-Face1433 Shell or certified Body1437. No grammar-level closure/Boolean feature dispatch. |

Current bounds: source262144 UTF8/UTF16 policy in source-ast.ts;16 geometry declarations;64 parameters; AST values/nodes65536, tokens131072, array depth3; each expression≤256 nodes/depth32, aggregate32768; evaluated quantity finite and abs≤1e12. Native geometry remains Curve≤64 poles/degree≤5, Surface≤16×16/degree≤5, Model≤16 objects. Parameter nodes do not consume native Model objects. Finite binary64 evaluation is not an exact decimal or global error certificate; do not infer a universal nonzero-underflow guarantee from these checks.

## Existing bounded repetition, angles and frames are APIs, not Source syntax

linear-geometry-pattern.ts exports buildLinearGeometryPattern/validateLinearGeometryPattern. Options are patternId/idPrefix/count/spacingMM/maximumCopyObservations. Count1..5 includes the original seed; each copy delegates unchanged affine transformation from the ORIGINAL seed, never chains copies. It preflights all IDs/translations and observation budgets, retains full child results and emits one actual native Model. This is a real bounded geometric pattern; it is not absent. It is not arbitrary authored loop syntax, a Body pattern, Boolean union, assembly instancing or generic feature graph.

circular-geometry-pattern.ts already has explicit angleStepDegrees plus axisOriginMM/axisDirection. xy-angle-arc.ts has explicit angleUnit:'rad', startAngleRad/sweepAngleRad. workplane-sketch-frame-internal.ts validates a real proper orthonormal frame with originMM/uAxis/vAxis/normalAxis. These establish reusable explicit API contracts. They do not add Source2 angle units, trigonometric expression calls or a Source frame type. Source2 coordinate fields still mean raw Cartesian mm; IR field types do not distinguish world/local/workplane frames.

Source parameter metadata is currently type/value plus ID/range/expression and resolved value/unit. source-ast.ts only allows parameter fields ['type','value']. Labels, descriptions, declared min/max/step, enum choices, groups, visibility, named defaults and explicit frame metadata are not Source parameter fields. Native field constraints and feature-document limits are not a unified authored parameter metadata schema.

## Missing dependencies for the reported language direction

1. Pure scalar/length functions need declaration/call/formal-argument/return AST and real typed symbol scopes. Freeze named/default argument binding, default evaluation order and diagnostics, call-site plus definition spans and complete dependency provenance. Ban direct/indirect recursion through a call-graph pass before evaluation. Bound declarations/args/call depth, actual evaluations and total expanded nodes before allocating or lowering.
2. Current expression memo is keyed only by AST node, which is valid in the current single environment. Reusing one function-body AST with different arguments needs call-frame-aware evaluation/memo keys; otherwise the first result can leak into a later call. Do not implement functions by text substitution or reuse that cache unchanged across invocations. First function subset can return existing scalar/length quantities and reuse native lowering without geometry-generation changes.
3. Conditional generation needs a boolean/comparison type and AST, then explicit branch typing/reference and inactive-branch policy. The current whole-reference/cycle pass cannot simply treat arbitrary absent geometry as resolved. Freeze output ID lineage and allocation count before lowering; no hidden callback, condition-evaluation side effect or partial native model.
4. Repetition needs a bounded declarative generation/expansion node and iteration/source maps. Reuse actual #964 for a seed-based linear pattern subset where appropriate; do not write a second transform kernel. Source integration must avoid duplicating the seed already in the native model, reserve all generated IDs, retain original template/iteration lineage, and keep final Model16. Arbitrary loops or repeated certified Bodies have additional APIs/material/aggregation requirements.
5. Explicit angle/frame and parameter metadata need a versioned unit/type contract. Reuse current rad/degree and workplane API semantics, but do not silently cast scalar to angle or mm triples between frames. Decide source-dialect/IR compatibility before adding syntax; compileCadModel currently accepts only0/1/2. Old Source0/1/2 and native Model0 remain controls, not automatically rewritten files.

## Smallest existing next child and readiness statement

#1442 is the smallest existing functional next candidate for authored dependency/selective width and height regeneration, suppression/resume, ownership and public codec. It can delegate actual1417→1433 and use #1395 transaction patterns without a geometry kernel. Its proposed named mm records are literals in a NEW authored graph format; they do not make new Source2 function/loop grammar. Whole prior validation and selective new work must be counted separately. The returned extrusion remains a closed ABSTRACT Shell with Solid/embedding/volumeCertifiedfalse.

#543/#545/#964 should be reused as foundations, not reopened or duplicated. No inspected Issue is currently an implementation-ready frozen native child for pure functions/named defaults/conditional or loop grammar. Thus no truthful “ready pure-function Issue” can be named from this audit. A bounded numeric pure-function child under existing542/533 requires a duplicate audit and owner freeze of syntax/types/version/scopes/budgets/provenance first; no new Issue or code is created here. #1442 itself remains an existing prepared candidate until its owner publishes the exact contract.

This source map is READY. All writes stop. No cross-language implementation, current editor acceptance, new native execution or release is claimed.


# CAD language roadmap: existing cards and bounded next scopes

Read-only audit, 2026-10-11. This note selects no new task. No product file, Issue, Wiki, build or native result was changed. Native #1437 and Editor #1446 remain priorities. The owner-selected #1440/#1442 order remains. `barocss-editor` stays stopped.

## Existing cards and current code

| Card | Current remote state | Existing scope | Roadmap use |
| --- | --- | --- | --- |
| [#542](https://github.com/barocss/barocss/issues/542) | OPEN epic | Compiler front end, semantic IR, lowering, diagnostics and bounded language extensions | Parent for future language children; not one executable task |
| [#543](https://github.com/barocss/barocss/issues/543) | CLOSED | Ranged AST, symbols, native structural checks, IR1 and compatible lowering | Reuse the compiler pipeline |
| [#545](https://github.com/barocss/barocss/issues/545) | CLOSED | Source2 typed parameters, units, arithmetic, references and dependency cycles | Already supplies part of the human request; do not create a duplicate parameter/expression card |
| [#533](https://github.com/barocss/barocss/issues/533) | OPEN epic | Parameters, editable feature dependencies, suppression, selective rebuild and atomic updates | Parent for graph and configuration work; not proof of a general language |
| [#964](https://github.com/barocss/barocss/issues/964) | CLOSED | Atomic native linear Curve/Surface pattern with count 1..5, original-seed translations, complete source and owned result | Existing geometry repetition provider; not `for` syntax |
| [#1442](https://github.com/barocss/barocss/issues/1442) | OPEN candidate | Original Line Source → width Face → positive-Z extrusion Shell, persisted recipes and selective edits | Narrow graph protocol; not functions, conditional syntax or loops |

The [#545 integration receipt](https://github.com/barocss/barocss/issues/545#issuecomment-6011912257) records ranged AST → unit/reference/cycle checks → IR2 → native Model0, and actual width 10cm/12cm results. It also explicitly separates the Source2 compiler consumer from the then-current application/project format and parameter GUI. This audit did not rerun that receipt.

Local source agrees with that distinction. `model-compiler.ts:12–45` accepts only sourceVersion 0, 1 or 2 and calls parser → semantic analysis → lowering. `source-ast.ts:159` admits Curve/Surface literals for Source0, Curve/extrusion for Source1, and Curve/Surface/extrusion/parameter for Source2. `expression-parser.ts:3–9` contains number, parameter-reference, unary, binary and group AST nodes. It has no authored function call, conditional or loop node. `parameter-semantics.ts:5,102–154` supports length/scalar, mm/cm/m, typed field bindings, and finite intermediate values within 1e12. Existing expression limits are 256 nodes, depth32 and 32768 aggregate nodes; parameter count64 and native geometry object count16 remain bounded.

`index.ts:255–256` exports the actual #964 builder and validator. `linear-geometry-pattern.ts:129–225` reserves IDs and work before unchanged affine child calls, emits real native copies in one Model, and validates by whole rebuild. Reuse this operation where a bounded linear pattern meets the need. It does not establish arbitrary generation loops or persistent topological naming.

The [native Model Wiki](https://github.com/barocss/barocss/wiki/CAD-Native-Model-Spec) separates source dialect, IR version and native Model version. Native Cartesian millimetres and kernel limits remain authoritative. Its dated gateway snapshot is context, not a current-head execution receipt.

## Staged language work to freeze before code

1. **Reuse typed parameters and expressions.** Confirm current Source2 with one complete source → ranged AST/IR2 → actual Model/file → parameter edit → cold rebuild flow. Parameter label, description, group, step and display-unit metadata are possible additions. Slider range is UI metadata; it must not silently replace compiler admission. Angle/area/volume/vector kinds need a separate dimensional contract; they are not supported by current length/scalar types.
2. **Pure typed functions.** Freeze a future dialect/version, call AST and IR, parameter/return kinds, positional or named arguments, default argument order, lexical scope and source maps. Start with scalar/quantity functions, then separately admit geometry generation through existing native lowering. Reject recursion/call cycles in the first bounded profile. No `eval`, imports, remote packages, I/O or mutable callbacks. Freeze per-call depth and aggregate evaluation/expansion budgets before work. Do not copy another language's syntax as a product contract.
3. **Conditional generation.** Freeze typed booleans/comparisons and branch scope/ID rules. Recommended first policy: parse and type-check both branches; evaluate and lower only the chosen branch. Retain the decision and branch ranges in IR. A parameter edit must replace the actual emitted Model deterministically. A skipped branch is not an executed geometry operation or a retained feature-history receipt.
4. **Bounded generation loops.** Prefer the existing pattern provider where suitable. For actual language loops, freeze compile-time integer bounds/step, nesting, aggregate iterations, expanded IR and generated-object limits. Preflight before native allocation. Keep the current Model16 cap unless a separate operation changes it. Record lexical origin plus iteration path and deterministic generated IDs. No unbounded `while`, dynamic array growth or recursive expansion in this first profile.

General records, dynamic arrays, optional types and remote packages remain deferred proposals. These stages do not add them by implication. No new Issue number or future sourceVersion is assigned here.

## Acceptance required for each selected child

Freeze grammar, public exports/options, AST/IR schemas, errors and resource counters first. Preserve Source0/1/2 behavior and existing native bits. The current `compileCadModel` result already provides success AST/IR/Model/constructions or structured ranged failure; a new stage must retain that boundary. Diagnose arity, names, kinds, units, return mismatch, call cycle, invalid conditions/ranges/step and expansion limits before lower. Preserve actual native refusal causes after lower. Do not expose a partial adopted Model on failure.

Use one bounded complete-source flow per selected stage. Save authored source plus its explicit dialect and hash. Compile through actual public stages; inspect source ranges, dependencies, instantiation/branch/iteration provenance and real Curve/Surface coefficients. Edit one named value, save, reopen, cold compile and compare full native Model/IDs/file results. Check meaningful semantic/resource refusals and retention of the prior source/result. Count parser/evaluator/expansion/native work separately. A final combined functions/conditions/loops flow is appropriate only after those stages exist; it must not be the first monolithic implementation.

Graph recipes remain separate formats and APIs. #1395 and planned #1442 show persisted dependencies and selective rebuild; they do not make Source0 a functional language. Any later language-to-graph bridge needs explicit typed IR/qualified-source mapping, public authored codec and real update/cold-rebuild evidence. No text substitution, protocol cast or automatic Editor support is claimed.

READY. External planning writes stopped. Evidence is current source inspection and remote card/comment reads; no new runtime or release acceptance.


Planned native child: [1453 pure quantity functions with source mappings](https://github.com/barocss/barocss/issues/1453). Owner freeze and implementation are pending;1437/1446 and1440/1442 order are preserved.


## Selected bounded pure quantity functions — #1453

After native/adopted1442, CAD2 selects existing1453 with opt-in Source3 through the same compiler, named-only calls, lexical scalar/length formals, closed arithmetic defaults and no capture/recursion. Exact before-code selected contract: [CAD-Pure-Quantity-Functions-Selected-Contract](CAD-Pure-Quantity-Functions-Selected-Contract). Native Model0 and old Source0/1/2 remain unchanged. Runtime acceptance has not run. No Editor/DirectCadDocument/loop/conditional admission is claimed.


## #1453 native completion: Source3 pure quantity functions

#1453 native implementation complete; local integration pending

Immutable parent `fe946c36d33afcfdd9ef595cbd879b8d004f48a6` → FIRST `86eddbfa3feb1a5c5374be90b3ac58ab71ea2415` → narrow type-only repair/final `f2200371c36d51457d80f370cb49cfc1eeb51f7f`. Clean branch `codex/cad2-source3-quantity-functions` in `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly9 paths: six source files, one new demo, additive index/README. Same public compileCadModel now explicitly accepts Source3, with9 new exported AST/IR/function types. Exact owner freeze Wiki7944694 and root-compiler partitionc1dc336 preceded code.

FIRST build1 had four TS2322 literal/declaration-narrowing errors; flow was NOT RUN. Whole logs and398 observed failed-build artifacts are preserved and explicitly not accepted runtime evidence. The three-file repair only makes validated literal unions/ordinary-declaration predicates explicit. Runtime checks, grammar, schema, semantics and caps remain fixed. SAME affected build + ONE full flow at retry1 both exit0. [First checkpoint](https://github.com/barocss/barocss/issues/1453#issuecomment-6105501976).

Opt-in Source3 pure length/scalar functions use named-only calls, lexical formals, closed arithmetic defaults, forward acyclic calls and frame-local memo. Whole static checks cover unused definitions/defaults, typed arguments/returns, call recursion and eager-argument global parameter dependencies/cycles. Quantity normalization/arithmetic/finite limits are existing policy. No global capture, positional calls, geometry returns, conditionals, loops, imports or callbacks. Source0/1/2 small actual compatibility controls retain IR1/IR2/native Model0 and no functions/calls/work fields; old numerical providers and project codecs remain unchanged.

Actual complete Model4 source contains Line, native open extrusion Surface, weighted Curve and nonplanar Surface siblings with comments/Unicode/CRLF/odd signed literals. Raw Source+dialect/hash save/fresh public compilation fully equals original AST/IR/native/constructions. Original width literal10cm→12cm→8cm is patched only at its actual range; dimensions are100/25/100,120/30/120 and80/20/80mm. Each accepted main uses4 calls,7 formal bindings,1 default admission and1 runtime default,maximum active depth2 and88 predicted/actual runtime expression visits. Distinct same-body frames return50/100/25mm initially; original sibling−0 bits and all actual source ranges remain. Original/reopened/edited outputs are independently owned and all prior source/files remain unchanged.

Main complete success sizes59825/59825/59804 bytes (also UTF16); each4981 owned values. The Source3-only complete-success16MiB/own4M/depth128/array65536/record64 envelope measures every retained occurrence and settles private signed-zero JSON+newline metadata within8 passes before copying. It is not a public file codec. Valid success-envelope overflow remains explicitly untested; individual legal source/call caps do not promise every output fits. Existing Source262144/AST65536/expression256-depth32-aggregate32768/64parameters/Model16 stay unchanged. New caps8functions/4arguments/8frames/256entries/65536runtime visits and32 default admissions are refusal bounds.

27 actual refusals, getterCalls0; source/options/unit/arity/default/capture/recursion/parameter-cycle/division±0/magnitude controls preserve structured diagnostics and no partial Model. Real acyclic7-function/3-root381-call witness exceeds256 and refuses in saturating expansion preflight. Actual small native observations total9 CurveD0/9D1/12SurfaceD0/12D1, separate from compiler work and not a numerical-kernel campaign. Actual Source3 successful compiles are three mains, one forward-definition case, three cold reopens and one emitted-public MAIN; three old-dialect compiles are separate. Declaration/public9type checks pass; internal evaluator/settler remain unexported.

50 outputs, 198 actual CAD source inputs/no virtual bridge, 398 runtime/declaration files and 386 ACTUAL inherited hashes unchanged (384 required unchanged outside12 allowed files). All10 named inherited providers stay unchanged. Full checkpoint/logs/manifests/runtime/native handoff are under `/Users/user/.barocss-ai/v3/evidence-pure-quantity-functions-cad2`.

Native compiler scope is READY for exact TWO-commit serial Integration adoption. DirectCadDocument remains Source0-only; rawsource manifest is the demo file path. GUI/function presentation, project migration, Editor/Loader/current-root/release acceptance, captures/richer types/conditionals/loops remain separate. Parent542 and general533/551/503 stay open. Native readiness notices were tool-accepted by Integration/Planner; recipient read/adoption remain distinct. Existing1440 higher-degree mixed-source sampler is separate prepared next scope, no product code yet.

[Native completion](https://github.com/barocss/barocss/issues/1453#issuecomment-6105518941).


## #1453 local adoption independently verified

#1453 local adoption independently verified

Actual Integration acknowledgement identifies local develop `4f93558d77c980fcb4e04ea21d76589466839c47`, native `fe946c36d33afcfdd9ef595cbd879b8d004f48a6`→`f2200371c36d51457d80f370cb49cfc1eeb51f7f`. Fixed local Git confirms7 complete-file byte matches, exact additive index/README suffixes and all10 unchanged inherited providers. All19 checks pass in `/Users/user/.barocss-ai/v3/evidence-pure-quantity-functions-cad2/adoption.json`. No native execution was repeated.

FIRST86eddbfa build1/four TS narrowing errors/flowNOTRUN and398 observed failed-build artifacts are preserved. Runtime-equivalent three-file type repair passed SAME retry1 build0/ONEflow0. Native Source3 rawsource save/fresh compile/ranged10→12→8cm edit, full Model4/sibling/AST/IR/construction equality,4calls/7bindings/admission1-runtime1/depth2/88visits,27refusals/getter0/381call-preflight and old0/1/2/public consumer controls remain qualified.50outputs/198actualCADinputs/no bridge/398runtime/386actual unchanged and all10 providers are pinned. [Native receipt](https://github.com/barocss/barocss/issues/1453#issuecomment-6105518941).

The bounded opt-in native pure quantity-function scope is complete/adopted. Native Model0 and valid Source0/1/2 behavior are preserved. This does not complete Editor/GUI/project codec/conditions/loops/captures/richer types/Root integrated validation/release. Parents542/533/551/503 remain open. Valid success16MiB/own4M overflow remains untested. Native/verified-adoption notices were tool-accepted by Integration/Planner; actual Integration ack now received. Existing1440 full mixed-source higher-degree Curve sampling is the prepared next native scope; exact contract freeze precedes code.

[Verified adoption](https://github.com/barocss/barocss/issues/1453#issuecomment-6105568962).
